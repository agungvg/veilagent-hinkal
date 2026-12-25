import type { VeilAgent } from "./agent.js";
export const TOOLS = [
  { name: "veil_status", description: "Chain, backend kind (simulated/live), guardrail caps, kill switch.", inputSchema: { type: "object", properties: {} } },
  { name: "veil_balances", description: "Shielded balances on BNB Chain (simulated labeled).", inputSchema: { type: "object", properties: {} } },
  { name: "veil_private_send", description: "Private send via Hinkal depositAndWithdraw; guardrails enforced before any backend call.", inputSchema: { type: "object", required: ["recipient", "amountWei"], properties: { recipient: { type: "string" }, amountWei: { type: "string" }, token: { type: "string" } } } },
  { name: "veil_unshield", description: "Withdraw shielded balance to public address; guardrails enforced.", inputSchema: { type: "object", required: ["recipient", "amountWei"], properties: { recipient: { type: "string" }, amountWei: { type: "string" }, token: { type: "string" } } } },
  { name: "veil_disclosure", description: "Viewing-key selective-disclosure commitment over scoped send log. Never exports keys.", inputSchema: { type: "object", properties: { scope: { type: "string" } } } },
] as const;
export async function runTool(agent: VeilAgent, name: string, args: Record<string, unknown>) {
  switch (name) {
    case "veil_status": return agent.status();
    case "veil_balances": return agent.balances();
    case "veil_private_send": return agent.privateSend(String(args.recipient), BigInt(String(args.amountWei)), args.token ? String(args.token) : undefined);
    case "veil_unshield": return agent.unshield(String(args.recipient), BigInt(String(args.amountWei)), args.token ? String(args.token) : undefined);
    case "veil_disclosure": return agent.disclosure(args.scope ? String(args.scope) : "all");
    default: throw new Error(`unknown tool: ${name}`);
  }
}
