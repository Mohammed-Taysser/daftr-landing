---
name: landing-change
description: The orchestrator for any change to the Daftr landing site (copy, layout, styles, components, release data, dependencies). Restates the request, checks it against AGENTS.md and the rules, asks the owner about anything unclear, runs a design sheet first when the change is visual, implements in both languages, runs landing-verify, then proposes commits and waits. Use first for every change request.
---

# Change the landing site

1. **Restate** the request in two or three lines: what changes, where, in which languages.
2. **Check it** against `AGENTS.md` and `.claude/rules/` (`copy-and-tone`, `rtl-and-languages`, `design`, `release-data`). List what is missing: the other language, mobile, a claim that may not be true of the app, a banned word.
3. **Ask, don't guess.** Anything unclear goes to the owner through the question tool, never as plain text. Push back once, with a concrete alternative, if the request breaks a rule.
4. **Visual change?** A new look, section or palette needs a design review sheet in the Daftr repo (`docs/design-reviews/10.8-landing/` is the model) and the owner's pick before any code. Text-only fixes and restoring the chosen look are exempt. Stop and say so.
5. **Implement** in both languages in the same change: `src/content/ar.ts` and `en.ts`, then the component or CSS. Tokens only for colours (`src/styles/tokens.css`); officehut first; logical CSS only. Release facts only in `src/release.ts`. For copy, run the `copy-reviewer` agent on the diff.
6. **Verify** with the `landing-verify` skill. Fix what it finds.
7. **Propose** the commits with `landing-commit` and wait. Push only `dev`.
