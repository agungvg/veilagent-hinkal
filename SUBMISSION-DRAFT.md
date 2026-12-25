# VeilAgent — submission draft (DO NOT SUBMIT without Lyso review/tap)

Track: BNB Privacy Hackathon — Hinkal track ($2,500). Deadline per POC-REPORT:
16 Jan 2027 06:59 WIB. Status: repo published + web deployed 2026-12-25 (Lyso approved);
video/X/submit still pending his tap. Settlement in this build is simulated and labeled
`SIMULATED_SETTLEMENT_NOT_ONCHAIN` (`txHash: null`); no mainnet tx.

## Description (231/300 chars)

VeilAgent: private AI-agent payments on BNB Chain via Hinkal shielded balances — hard guardrails (caps, allowlist, kill switch), 5 MCP tools, viewing-key selective disclosure. Simulated settlement labeled; live SDK adapter ready.

## Links (repo + web live 2026-12-25; video + X placeholders remain)

1. Repo: https://github.com/agungvg/veilagent-hinkal (public, main, 33 files, secret-grep clean)
2. Live demo / web: https://veilagent-hinkal.vercel.app (Vercel production personal agungvg, deployment dpl_3UpaSm6bbYMQetwvXyx7WSao59MY READY, HTTP 200 + security headers verified, mobile screenshot viewed)
3. Demo video: [LINK: video — upload of docs/demo.mp4 pending Lyso tap]
4. X post/thread: [LINK: X — post pending Lyso tap]

## What was built

- Guardrails before any backend call: per-send cap, daily cap, recipient
  allowlist, kill switch; a blocked send makes zero backend calls.
- Private send via Hinkal `depositAndWithdraw(56, token, [amount],
  [recipient])` (public → public through shielded balances); BNB Chain
  (56) enforced, non-56 rejected and tested.
- 5 MCP tools: `veil_status`, `veil_balances`, `veil_private_send`,
  `veil_unshield`, `veil_disclosure`. Agent never exports viewing keys.
- Viewing-key selective disclosure: SHA-256 commitment over the scoped
  send log; key shared out-of-band by the wallet owner (read-only,
  cannot spend).
- Live adapter is real code against `@hinkal/common@0.4.2`
  (`prepareEthersHinkal(signer)` in `src/backend.ts`, signatures verified
  against installed types). Live send = funded wallet + owner approval,
  not faked here.

## Evidence

- `npm run demo` — status, allowlist block, cap block, private send
  `sim-1`, balances, disclosure commitment (see `examples/demo-output.txt`).
- `npm test` — 10/10 pass; `tsc --noEmit` clean (re-verified 2026-12-25).
- `docs/demo.mp4` (2–3 min, English narration + burned captions,
  `docs/demo.srt` sidecar) + frame PNGs in `docs/`.
- Mobile/desktop screenshots: `web/screenshots/mobile.png`,
  `web/screenshots/desktop.png`. Detail: `POC-REPORT.md`, `PITCH.md`.

## X thread draft (each post ≤280 chars; do not post without Lyso tap)

1/6 AI agents pay vendors, APIs & other agents on-chain — and publish their whole payment graph doing it. Suppliers, strategy, runway: all public. 🧵 VeilAgent fixes that on BNB Chain with Hinkal shielded balances. [LINK: demo video]

2/6 Guardrails first: per-send cap, daily cap, recipient allowlist, kill switch. A blocked send makes ZERO backend calls — a prompt-injected agent can't drain the wallet. Demo: allowlist block → cap block → allowed private send.

3/6 Private send = Hinkal depositAndWithdraw(56, token, [amount], [recipient]): public→public through shielded balances. Sender, recipient & amount stay off the public graph.

4/6 Compliance stays: deposits screened, auditors get read-only viewing-key selective disclosure from the wallet owner — never exported by the agent. Commitment binds the disclosed log.

5/6 Honest status: this build's settlement is SIMULATED_SETTLEMENT_NOT_ONCHAIN (txHash: null). Live adapter is real code vs @hinkal/common@0.4.2 prepareEthersHinkal; live send needs funded wallet + owner approval. 10/10 tests, tsc clean.

6/6 5 MCP tools any agent can call: veil_status, veil_balances, veil_private_send, veil_unshield, veil_disclosure. Repo: https://github.com/agungvg/veilagent-hinkal · Live demo: https://veilagent-hinkal.vercel.app · Built for BNB Privacy Hackathon, Hinkal track.

## Pre-submit checklist (Lyso tap each)

- [ ] Re-check signed-in HackQuest rubric/scope + exact link fields
- [ ] Capped live micro-send (funded wallet, owner approval) or submit simulated-labeled as-is
- [x] Publish repo + deploy web (2026-12-25)
- [ ] Upload video, post X thread → replace remaining 2 placeholders
- [ ] Final secret-grep + tests + tsc on the exact submitted tree
