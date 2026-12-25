# VeilAgent — private agent transactions on BNB Chain via Hinkal

![mobile](web/screenshots/mobile.png)

AI agents pay vendors, APIs and other agents on-chain — and publish their
whole payment graph doing it: strategy, suppliers, runway. VeilAgent routes
agent sends through **Hinkal shielded balances on BNB Chain (56)** with hard
guardrails in front, an MCP tool surface for agent frameworks, and
viewing-key selective disclosure for auditors.

**Honest status:** settlement in this build is simulated and labeled
`SIMULATED_SETTLEMENT_NOT_ONCHAIN` on every receipt (`txHash: null`).
The live path is real code against the real SDK —
`@hinkal/common@0.4.2` installed, `prepareEthersHinkal(signer)` adapter in
`src/backend.ts`, method signatures verified against the installed
`IHinkal` types. A live send needs a funded BNB wallet and owner approval;
that is a submission-phase step, not faked here.

## Architecture
```mermaid
flowchart LR
  A[AI agent] -->|MCP 5 tools / CLI| G[Guardrails<br/>caps · allowlist · kill switch]
  G -->|blocked = 0 backend calls| X[reject]
  G --> B[HinkalBackend]
  B --> S[SimulatedBackend<br/>labeled, local]
  B --> L[Live: prepareEthersHinkal<br/>depositAndWithdraw 56]
  L --> H[Hinkal shielded balances<br/>BNB Chain]
  A --> D[Disclosure commitment<br/>viewing key stays with owner]
```

## Quickstart
```bash
npm install
npm run demo   # one command: status, blocks, private send, balances, disclosure
npm test       # 10/10
npm run mcp    # MCP stdio server (5 tools)
```

## MCP tools
`veil_status` · `veil_balances` · `veil_private_send` · `veil_unshield` ·
`veil_disclosure` — guardrails run before any backend call; the agent never
exports viewing/nullifying keys.

## Why Hinkal fits agents
- Shielded balances + `depositAndWithdraw` public→public private send:
  sender, recipient, amount off the public graph (docs: hinkal.io).
- Compliance without transparency: deposits Chainalysis-screened;
  viewing keys give auditors read-only selective disclosure, cannot spend.
- BNB Chain is a supported SDK chain; session derives from wallet
  signature — no new custody, no seed handling by the agent.

## Above the judging bar
Reproducible one-command demo · evidence table in POC-REPORT · threat
model incl. relayer/enclave trust · comparison vs Privacy Pools/Tornado/
transparent · roadmap to live micro-send before 16 Jan 2027 06:59 WIB.

## Demo + submission package
- Video: `docs/demo.mp4` (English narration, burned captions;
  `docs/demo.srt` sidecar, frame PNGs alongside) — real demo output and
  web screenshots, simulated settlement labeled on screen.
- `SUBMISSION-DRAFT.md` — ≤300-char description, 4 link placeholders
  (repo/web/video/X, filled only after owner-approved publish), X thread
  draft (≤280 chars/post). Nothing published or submitted yet.
- `PITCH.md` · `POC-REPORT.md` · `DEMO-SCRIPT.md` ·
  `examples/demo-output.txt` · screenshots in `web/screenshots/`.

MIT. Built for BNB Privacy Hackathon — Hinkal track ($2,500).
