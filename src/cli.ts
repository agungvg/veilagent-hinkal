#!/usr/bin/env node
import { VeilAgent } from "./agent.js";
import { SimulatedBackend } from "./backend.js";
import { BSC_USDT } from "./config.js";
const cmd = process.argv[2] ?? "demo";
if (cmd === "demo") {
  const backend = new SimulatedBackend();
  backend.seed(BSC_USDT, 200_000_000_000_000_000n);
  const agent = new VeilAgent({ backend, allowlist: ["0x1111111111111111111111111111111111111111"] });
  console.log("status", JSON.stringify(agent.status()));
  try { await agent.privateSend("0x2222222222222222222222222222222222222222", 10_000_000_000_000_000n); }
  catch (e) { console.log("blocked (allowlist):", (e as Error).message); }
  try { await agent.privateSend("0x1111111111111111111111111111111111111111", 200_000_000_000_000_000n); }
  catch (e) { console.log("blocked (cap):", (e as Error).message); }
  console.log("private_send", JSON.stringify(await agent.privateSend("0x1111111111111111111111111111111111111111", 50_000_000_000_000_000n)));
  console.log("balances", JSON.stringify(await agent.balances()));
  console.log("disclosure", JSON.stringify(agent.disclosure("all")));
} else { console.error(`unknown command: ${cmd} (try: demo)`); process.exit(1); }
