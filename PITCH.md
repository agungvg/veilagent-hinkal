# VeilAgent pitch — Hinkal track ($2,500)

**Problem:** autonomous agents transact in public. Every vendor payment,
API top-up and agent-to-agent settlement leaks strategy to competitors
and MEV/searchers, and a prompt-injected agent can drain an unguarded wallet.

**Product:** private agent transactions on BNB Chain via Hinkal shielded
balances, wrapped in deterministic guardrails (per-send/daily caps,
allowlist, kill switch) and exposed as 5 MCP tools any agent framework
can call. Auditors get viewing-key selective disclosure — compliance
without a public payment graph.

**Why now / GTM:** agent payments are the fastest-growing on-chain flow;
privacy middleware is the missing layer. Wedge: MCP-native (agents already
speak MCP), BNB-first, compliance story enterprises can approve.
Revenue path: hosted guardrail/policy service + per-send fee share.

**Deck outline:** 1 problem (public graph) 2 demo (blocked send → private
send → disclosure) 3 architecture 4 Hinkal fit 5 guardrails/threat model
6 comparison 7 roadmap to live send 8 ask.

**Proof, honestly labeled:** 10/10 tests, `tsc` clean, one-command demo
(`npm run demo`), 2–3 min captioned video (`docs/demo.mp4`), mobile-first
web walkthrough. Settlement in this build is simulated —
`SIMULATED_SETTLEMENT_NOT_ONCHAIN`, `txHash: null` on every receipt. The
live path is real code against `@hinkal/common@0.4.2`
(`prepareEthersHinkal`); a live send needs a funded wallet + owner
approval and is the pre-deadline roadmap step, not claimed as done.
Submission copy + link placeholders: `SUBMISSION-DRAFT.md`.
