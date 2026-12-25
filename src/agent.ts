import { createHash } from "node:crypto";
import { Guardrails } from "./guardrails.js";
import { SimulatedBackend, type HinkalBackend } from "./backend.js";
import { BNB_CHAIN_ID, BSC_USDT, DEFAULT_CAPS, SIMULATION_LABEL } from "./config.js";
export interface Disclosure { scope: string; commitment: string; settlement: string; note: string }
export class VeilAgent {
  readonly guardrails: Guardrails;
  readonly backend: HinkalBackend;
  private log: Array<Record<string, unknown>> = [];
  constructor(opts: { backend?: HinkalBackend; allowlist?: string[] } = {}) {
    this.backend = opts.backend ?? new SimulatedBackend();
    this.guardrails = new Guardrails({ ...DEFAULT_CAPS, allowlist: opts.allowlist ?? [] });
  }
  status() {
    return { chainId: BNB_CHAIN_ID, backend: this.backend.kind, settlement: this.backend.kind === "simulated" ? SIMULATION_LABEL : "live",
      guardrails: this.guardrails.describe(), sends: this.log.length };
  }
  async balances() {
    const m = await this.backend.getTotalBalances([BNB_CHAIN_ID]);
    return { chainId: BNB_CHAIN_ID, balances: m.get(BNB_CHAIN_ID) ?? [] };
  }
  /** Private send public->public via Hinkal depositAndWithdraw, guardrails first. */
  async privateSend(recipient: string, amountWei: bigint, token = BSC_USDT) {
    this.guardrails.check(recipient, amountWei); // block = zero backend calls
    const receipt = await this.backend.depositAndWithdraw(BNB_CHAIN_ID, token, [amountWei], [recipient]) as Record<string, unknown>;
    this.guardrails.record(amountWei);
    const entry: Record<string, unknown> = { recipient, amountWei: amountWei.toString(), token, ...receipt };
    this.log.push(entry); return entry;
  }
  async unshield(recipient: string, amountWei: bigint, token = BSC_USDT) {
    this.guardrails.check(recipient, amountWei);
    const receipt = await this.backend.withdraw(BNB_CHAIN_ID, [token], [amountWei], recipient, false) as Record<string, unknown>;
    this.guardrails.record(amountWei);
    const entry: Record<string, unknown> = { recipient, amountWei: amountWei.toString(), token, ...receipt };
    this.log.push(entry); return entry;
  }
  /** Viewing-key selective disclosure: commitment over scoped log; key itself never exported by agent tools. */
  disclosure(scope = "all"): Disclosure {
    const scoped = scope === "all" ? this.log : this.log.slice(-Number(scope) || 0);
    const commitment = createHash("sha256").update(JSON.stringify(scoped)).digest("hex");
    return { scope, commitment, settlement: this.backend.kind === "simulated" ? SIMULATION_LABEL : "live",
      note: "Auditor receives Hinkal viewing/nullifying key out-of-band from wallet owner (read-only, cannot spend); this commitment binds the disclosed set. Agent never exports the key." };
  }
}
