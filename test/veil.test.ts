import { test } from "node:test";
import assert from "node:assert/strict";
import { VeilAgent } from "../src/agent.js";
import { SimulatedBackend } from "../src/backend.js";
import { TOOLS, runTool } from "../src/tools.js";
import { BSC_USDT, SIMULATION_LABEL } from "../src/config.js";
const A = "0x1111111111111111111111111111111111111111";
const B = "0x2222222222222222222222222222222222222222";
function seeded() { const b = new SimulatedBackend(); b.seed(BSC_USDT, 10n ** 18n); return new VeilAgent({ backend: b, allowlist: [A] }); }
test("private send succeeds within caps, labeled simulated, txHash null", async () => {
  const r = await seeded().privateSend(A, 50_000_000_000_000_000n);
  assert.equal(r.settlement, SIMULATION_LABEL); assert.equal(r.txHash, null);
});
test("allowlist blocks before backend", async () => { await assert.rejects(() => seeded().privateSend(B, 1n), /allowlist/); });
test("per-payment cap blocks", async () => { await assert.rejects(() => seeded().privateSend(A, 200_000_000_000_000_000n), /cap/); });
test("daily cap blocks after spends", async () => {
  const a = seeded();
  for (let i = 0; i < 5; i++) await a.privateSend(A, 100_000_000_000_000_000n);
  await assert.rejects(() => a.privateSend(A, 1n), /daily cap/);
});
test("kill switch blocks all", async () => { const a = seeded(); a.guardrails.kill(); await assert.rejects(() => a.privateSend(A, 1n), /kill switch/); });
test("invalid recipient rejected", async () => { await assert.rejects(() => seeded().privateSend("nope", 1n), /invalid recipient/); });
test("unshield insufficient shielded balance rejected", async () => {
  const a = new VeilAgent({ allowlist: [A] });
  await assert.rejects(() => a.unshield(A, 1n), /insufficient shielded/);
});
test("disclosure commitment binds log, no key exported", async () => {
  const a = seeded(); const d1 = a.disclosure();
  await a.privateSend(A, 1n); const d2 = a.disclosure();
  assert.notEqual(d1.commitment, d2.commitment); assert.match(d2.note, /never exports/);
});
test("tool surface = 5 tools, status via runTool", async () => {
  assert.equal(TOOLS.length, 5);
  const s = await runTool(seeded(), "veil_status", {}) as { chainId: number };
  assert.equal(s.chainId, 56);
});
test("non-BNB chain rejected by backend", async () => {
  await assert.rejects(() => new SimulatedBackend().depositAndWithdraw(1, BSC_USDT, [1n], [A]), /BNB Chain only/);
});
