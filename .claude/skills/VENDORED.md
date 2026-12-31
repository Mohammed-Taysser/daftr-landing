# Vendored UI skills

Copies of reviewed releases, never edited in place. Where one disagrees with `AGENTS.md` or `.claude/rules/design.md`, those win.

| Skill | Source | Version | Licence |
|---|---|---|---|
| `impeccable` | https://github.com/pbakaus/impeccable | `cli-v4.13.3`, commit `4618c769d873a87f3a3df5c82bb90db1a0aeb722` | Apache 2.0 |
| `make-interfaces-feel-better` | see its `LICENSE` | copied 2026-12-31 | see its `LICENSE` |

- Use them to judge (`critique`, `audit`) and to finish (`polish`, `clarify`, `harden`). `bolder`, `overdrive`, `colorize`, `animate` and any redesign change the chosen look: a design sheet and the owner's pick first.
- Telemetry is off (`.impeccable/config.json`), nobody signs in, and its design hook stays off.
- The detector hangs on `next dev`: point it at the built `out/` served by a plain file server.
- The engine is a binary downloaded once to `~/.impeccable/`, checked against `scripts/engine-checksums.txt`.
