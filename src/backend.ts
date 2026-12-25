import { BNB_CHAIN_ID, SIMULATION_LABEL } from "./config.js";
/** Subset of @hinkal/common IHinkal actually used (types verified in installed 0.4.2). */
export interface HinkalBackend {
  kind: "simulated" | "live";
  getTotalBalances(chainIds: number[]): Promise<Map<number, unknown[]>>;
  depositAndWithdraw(chainId: number, erc20: string, amounts: bigint[], recipients: string[]): Promise<unknown>;
  transfer(chainId: number, erc20s: string[], amounts: bigint[], recipient: string): Promise<unknown>;
  withdraw(chainId: number, erc20s: string[], amounts: bigint[], recipient: string, relayerOff: boolean): Promise<unknown>;
  getNullifyingKey(): string;
}
/** Local model: balances + sends simulated, every receipt labeled. No keys, no chain. */
export class SimulatedBackend implements HinkalBackend {
  kind = "simulated" as const;
  private shielded = new Map<string, bigint>();
  private seq = 0;
  seed(token: string, amount: bigint) { this.shielded.set(token.toLowerCase(), (this.shielded.get(token.toLowerCase()) ?? 0n) + amount); }
  async getTotalBalances(chainIds: number[]) {
    const m = new Map<number, unknown[]>();
    for (const id of chainIds) m.set(id, [...this.shielded].map(([erc20Address, balance]) =>
      ({ chainId: id, erc20Address, balance: balance.toString(), settlement: SIMULATION_LABEL })));
    return m;
  }
  private debit(token: string, amount: bigint) {
    const bal = this.shielded.get(token.toLowerCase()) ?? 0n;
    if (amount > bal) throw new Error(`insufficient shielded balance: have ${bal}, need ${amount}`);
    this.shielded.set(token.toLowerCase(), bal - amount);
  }
  async depositAndWithdraw(chainId: number, erc20: string, amounts: bigint[], recipients: string[]) {
    if (chainId !== BNB_CHAIN_ID) throw new Error(`VeilAgent is BNB Chain only (56), got ${chainId}`);
    const total = amounts.reduce((a, b) => a + b, 0n);
    // public->public private send: funds enter shielded then exit; model net-zero shielded
    this.seed(erc20, total); this.debit(erc20, total);
    return { settlement: SIMULATION_LABEL, scheduleId: `sim-${++this.seq}`, recipients, amounts: amounts.map(String), txHash: null };
  }
  async transfer(chainId: number, erc20s: string[], amounts: bigint[], recipient: string) {
    if (chainId !== BNB_CHAIN_ID) throw new Error(`VeilAgent is BNB Chain only (56), got ${chainId}`);
    amounts.forEach((a, i) => this.debit(erc20s[i], a));
    return { settlement: SIMULATION_LABEL, scheduleId: `sim-${++this.seq}`, recipient, txHash: null };
  }
  async withdraw(chainId: number, erc20s: string[], amounts: bigint[], recipient: string) {
    if (chainId !== BNB_CHAIN_ID) throw new Error(`VeilAgent is BNB Chain only (56), got ${chainId}`);
    amounts.forEach((a, i) => this.debit(erc20s[i], a));
    return { settlement: SIMULATION_LABEL, scheduleId: `sim-${++this.seq}`, recipient, txHash: null };
  }
  getNullifyingKey(): string { return "SIMULATED_VIEWING_KEY_NOT_REAL"; }
}
/** Live adapter: real @hinkal/common session. Requires funded signer + Lyso tap. Never constructed in demo/tests. */
export async function loadLiveBackend(signer: unknown, config?: unknown): Promise<HinkalBackend> {
  const mod = await import("@hinkal/common/providers/prepareEthersHinkal" as string) as
    { prepareEthersHinkal: (s: unknown, c?: unknown) => Promise<HinkalBackend> };
  const h = await mod.prepareEthersHinkal(signer, config);
  return Object.assign(h, { kind: "live" as const });
}
