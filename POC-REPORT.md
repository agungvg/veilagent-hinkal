# VeilAgent — POC report
Date: 2026-12-25. Local build only. Nothing registered/submitted/pushed/
deployed/posted. No mainnet tx, no keys, no signatures.

## 1. Track + SDK verification
- Hinkal track: $2,500 "Private Transactions" (BNB Privacy Hackathon,
  deadline 16 Jan 2027 06:59 WIB); private transaction flow at core,
  agent payments explicitly in scope (per PoolAgent delta analysis).
  Signed-in HackQuest rubric UNCHECKED from this lane — re-check before submit.
- `@hinkal/common@0.4.2` installed from npm 2026-12-25; docs
  (hinkal.io/docs/hinkal-sdk-sdk-description) list BNB Chain among
  supported chains; compliance page: Chainalysis deposit screening +
  viewing-key selective disclosure (read-only, cannot spend), org master
  viewing key hierarchy.
- Installed types verified: `prepareEthersHinkal(signer, config)`,
  `depositAndWithdraw(chainId, erc20, amounts[], recipients[])`,
  `transfer`, `withdraw`, `getTotalBalances(chainIds)`,
  `getNullifyingKey`, read-only nullifying-key sessions.
- Live BSC check 2026-12-25: block 141324004 via dataseed1; BSC USDT
  0x55d398326f99059ff775485246999027b3197955 has contract code.

## 2. Criteria coverage
| Criterion | Coverage | Evidence |
|---|---|---|
| Private tx at core | depositAndWithdraw private send + unshield | src/agent.ts, demo |
| On BNB Chain | chainId 56 enforced in backend, non-56 rejected (tested) | src/backend.ts |
| Uses Hinkal, not generic mixer | real SDK dep + adapter + viewing-key narrative | package.json, src/backend.ts |
| Agent fit | MCP 5 tools, guardrails before backend, kill switch | src/tools.ts, tests |
| Compliance | viewing-key disclosure commitment, key never exported | veil_disclosure |
| Honesty | SIMULATED label + txHash null everywhere | demo output |
| Working surface | CLI demo, MCP stdio, web mobile-first | screenshots |

## 3. Evidence (run 2026-12-25)
| Command | Result |
|---|---|
| npm install @hinkal/common@0.4.2 | installed, types inspected |
| npm test | 10/10 pass, tsc strict clean |
| npm run demo | allowlist+cap blocks, private send sim-1, disclosure commitment |
| MCP smoke | initialize + tools/list (5) + veil_status chainId 56 |
| cast block/code BSC | block 141324004, USDT code present |
Not run/claimed: live Hinkal session, shielded send, relayer fee, viewing-key export.

## 4. Threat model
| Risk | Mitigation / honest limit |
|---|---|
| Chain observer | Production Hinkal hides sender/recipient/amount; deposit/withdraw edges + timing correlation remain — round amounts, dwell |
| Hinkal relayer/enclave | Sees request metadata; trust explicit. Simulated build gives zero privacy |
| Viewing key leak | Read-only, cannot spend; agent tools never export it; owner shares out-of-band, scoped |
| Prompt-injected agent | Caps/allowlist/kill switch bound blast radius; blocked = 0 backend calls |
| Compromised host | Session keys = spending authority in live mode; keep float small, caps hard |
| SDK maturity | 0.4.2 pre-1.0; pin version, verify fee structure before funding |

## 5. Comparison
| | VeilAgent/Hinkal | PoolAgent/Privacy Pools | Transparent wallet |
|---|---|---|---|
| Compliance | Chainalysis screening + viewing keys | ASP association set + ragequit | full transparency |
| Agent surface | MCP + guardrails (this repo) | MCP + guardrails | trivial |
| BNB today | SDK supports 56 | v2 live mainnet | native |
| Trust added | Hinkal relayer/enclave | 0xbow ASP/relayer | RPC only |

## 6. Roadmap to deadline
1. Funded micro-send live (owner tap, capped) → real scheduleId/tx receipt.
2. Publish repo + deploy web + video + X post (4 submission links).
3. Fee-structure + relayer latency measurement; scoped disclosure UX.

## 7. Package update (2026-12-25, re-verified)
- `docs/demo.mp4` created: 2–3 min English narration + burned captions
  (`docs/demo.srt` sidecar), built from the real demo output above and
  the real web screenshots; simulated label shown on screen. Frame PNGs
  extracted and visually checked.
- `SUBMISSION-DRAFT.md` added: description ≤300 chars, 4 link
  placeholders, X thread ≤280 chars/post. No publish/deploy/post/submit.
- Re-run same day: `npm test` 10/10 pass, `tsc --noEmit` clean,
  secret-grep clean (only a code comment mentioning note secrets; no
  keys/seeds/tokens in tree), simulation labels unchanged.
