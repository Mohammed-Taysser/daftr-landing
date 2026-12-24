---
name: landing-verify
description: Prove the Daftr landing site works before anyone says done or commits. Runs the build, lint, tsc and pnpm check, then screenshots both languages at 1366 and 390 px wide, and reports an evidence table. Use at the end of every change and when asked whether the site works.
---

# Verify the landing site

Rules for the look are in `.claude/rules/design.md`; for languages in `.claude/rules/rtl-and-languages.md`.

1. `pnpm build`, then `pnpm lint`, `pnpm typecheck` and `pnpm check`. Run `pnpm check --release` too when the change is a release.
2. Serve `out/` (`cd out && python3 -m http.server 8765`; it needs a root-relative server) and take four screenshots into the scratchpad folder:
   - `google-chrome --headless=new --no-sandbox --hide-scrollbars --virtual-time-budget=5000 --window-size=1366,10500 --screenshot=<file> http://localhost:8765/` and `.../en/`
   - the same at `--window-size=390,16000`.
   Stop the server you started, by its process id.
3. **Look at the images.** Check against the design rules: the receipt's stamp covers no line, no screenshot is stretched or cut oddly, no horizontal scroll at 390, Arabic reads right to left with Latin snippets in place, the SmartScreen picture is readable, the language switch is visible.
4. Report an evidence table: command or view, result, what you saw. Say "not run" for anything you did not run. Never claim a pass you did not see.
