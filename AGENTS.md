# AGENTS.md: rules for AI agents (and humans) working on daftr-landing

This repository is the public landing page and download site for **Daftr (دَفتر)**, an offline POS and shop-management app for bookshops and stationery shops in Egypt. It is Daftr's free v1 site (ADR-308, task 10.8). The Daftr source repository is **private and separate** (`Mohammed-Taysser/daftr`, cloned beside this one as `../daftr`): this repo holds only the site. The decisions live in the Daftr repo (`docs/spec/21-decision-log.md`, ADR-308; the design sheet in `docs/design-reviews/10.8-landing/`).

## 1. Owner requests are proposals: ask, don't guess

1. Restate what you understood and what you plan to do.
2. Check it against this file and `.claude/rules/`. List what is missing: edge cases, Arabic and English, mobile, accessibility.
3. Anything unclear goes to the owner through the **question tool** (AskUserQuestion), never as plain text in a reply, and is settled before acting.
4. If you see a better way, say so plainly, once. If the owner pushes back with good reasons, change your mind.
5. Never silently do something different from the request, and never silently skip part of it.

## 2. Stack and commands

Next.js (App Router, `output: 'export'`, static files only), React 19, TypeScript, the owner's `officehut` UI kit, plain CSS from `src/styles/`. Node 26, pnpm 11. Deployed on Vercel with its Next.js preset and default settings.

| Command | What it does |
|---|---|
| `pnpm dev` / `pnpm build` | Dev server / static export into `out/` |
| `pnpm lint` / `pnpm typecheck` | ESLint with `eslint-config-next` / `tsc --noEmit` |
| `pnpm check` | `scripts/check-site.mjs` on `out/`: lang and dir, title, description, canonical, the other language and the share picture on every page, the sitemap, broken links and assets, image size and alt, banned words, raw colours. `--release` also fails on release placeholders |
| `pnpm brand-guide` | Put the site's bar, chapters and page turner (`public/guide-bar.css`, `guide-bar.js`) on the guide's pages, after they are copied in |
| `pnpm fill-release` | Fill `src/release.ts` from a release's `SHA256SUMS` |

Layout: `src/app/(ar)/` is `/` (`lang="ar" dir="rtl"`), `src/app/(en)/en/` is `/en/`, each with its own root layout. Copy lives in `src/content/ar.ts` and `en.ts`; one component, `src/components/Landing.tsx`, renders both. `public/guide`, `public/en/guide` and `public/assets` are the user guide built by the Daftr repo (`pnpm guide:web`); do not edit them by hand. `pnpm brand-guide` puts the site's bar and chapters on them after each copy. The drawings are Daftr's own, in `src/art.ts` ([drawings](.claude/rules/drawings.md)). The same goes for `src/data/whats-new.json`, built by the Daftr repo's `scripts/build-whats-new.mjs`.

## 3. Copy: human, true, Arabic first

Full rules in `.claude/rules/copy-and-tone.md`.

- Plain, warm, concrete. No marketing buzzwords. `pnpm check` fails on: seamless, revolutionize, empower, unlock, effortless, elevate, cutting-edge, next-generation, game-changer, supercharge, ثورة, الجيل القادم, حلول متكاملة.
- **No invented testimonials, numbers, logos, ratings or claims.** Every claim must be true of the app today (check the Daftr docs or ask).
- Arabic is written natively, not translated from English. Both languages change in the same change.

## 4. Look and RTL

Full rules in `.claude/rules/design.md` and `.claude/rules/rtl-and-languages.md`.

- The look is direction B, "the receipt". A change to the look needs a new design review sheet in the Daftr repo first, and the owner picks.
- Tokens only (`src/styles/tokens.css`); officehut first, page CSS second; no other UI library.
- Logical CSS only (`margin-inline`, `inset-inline-start`, `inline-size`). Real screenshots only, with width, height and alt in the page's language.
- WCAG AA contrast, visible focus, keyboard-reachable controls.

## 5. Privacy and hosting

No cookies, no consent banner, no external CDNs, fonts or scripts. The one exception to "no analytics" is Vercel Web Analytics (owner, 2026-12-25): cookieless, served and sent through the site's own origin (`/_vercel/insights`), so the CSP stays on `default-src 'self'`. The page does not mention it (owner, 2026-12-31). Everything is self-hosted. `vercel.json` carries the security headers; keep the CSP on `default-src 'self'`.

## 6. Release data

Version, date, file sizes and SHA-256 live **only** in `src/release.ts` (`.claude/rules/release-data.md`). Never hard-code them in a component or in copy. A release follows the `landing-release` skill.

## 7. Verification before "done"

Run the `landing-verify` skill: `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm check`, then screenshots of both languages at 1366 and 390 px wide, with an evidence table. Report only what you saw pass.

## 8. Git

- Commit only when the owner asks, after verification, with the `landing-commit` skill: category commits, one line each, the owner approves the grouping first.
- Conventional Commits: `type(scope): summary`. No body, no `Co-Authored-By`, no AI attribution.
- **Work on `dev`, and never push without asking** (owner, 2027-01-01): ask with AskUserQuestion before every push. While other work is still to come, the recommended choice is "commit only, and push everything once at the end", to save GitHub's quota. Vercel builds a preview of each push. The live site is `main`: merge `dev` into it only with the owner's explicit yes.
- **Never force-push, create a release or rewrite history without the owner's explicit yes.** Never bypass hooks (`--no-verify`). Never commit `.env` or secrets.

## 9. Dependencies

A new dependency needs a licence check (MIT, Apache-2.0 or OFL only) and its newest stable version (`npm view <pkg> version`, installed exactly). Keep the list minimal. Report new packages to the owner. No deprecated packages.

## 10. Agents and skills

Subagents run on Sonnet (`.claude/settings.json`). Skills: `landing-change` (start here for any change), `landing-verify`, `landing-release`, `landing-commit`, and two vendored for UI work, `impeccable` and `make-interfaces-feel-better` ([VENDORED](.claude/skills/VENDORED.md)). Agent: `copy-reviewer` (read-only review of Arabic and English copy and of claims).

## 11. Precedence

The owner's explicit decision, after discussion; then the Daftr decision log (ADR-308); then this file; then `.claude/rules/`; then skills.
