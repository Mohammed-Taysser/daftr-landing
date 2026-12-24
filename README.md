# daftr-landing

The public landing page and downloads for [Daftr](https://github.com/Mohammed-Taysser/daftr-landing) (دَفتر), free during version 1. A Next.js static export (`output: 'export'`) with the `officehut` UI kit. Arabic is `/`, English is `/en/`, the user guide is `/guide/` and `/en/guide/`. The Daftr source repository is private; this one holds only the site.

## Build

Node 24 and pnpm 11.

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static files into out/
pnpm lint
pnpm typecheck
pnpm check        # reads out/: lang/dir, links, images, banned words, raw colours
```

`pnpm lint` runs ESLint with a TypeScript 6 copy through `scripts/use-ts6.cjs`, because typescript-eslint does not support TypeScript 7 yet; `tsc` and the build use TypeScript 7. Remove the shim when typescript-eslint catches up.

## The user guide

`public/guide`, `public/en/guide` and `public/assets` come from the Daftr repo's `pnpm guide:web` (task 10.7c). The builder writes `guide/` (Arabic), `en/guide/` (English) and `assets/`; they are copied to the matching places in `public/`. Rebuild them in the Daftr repo and copy them again when the guide changes.

## A release

Everything that changes per release is in `src/release.ts` (version, date, per file the name, size and SHA-256). Do not repeat these anywhere else.

1. Build the installers in the Daftr repo. Collect `Daftr-Setup-<v>.exe`, `daftr_<v>_amd64.deb`, `Daftr-<v>.AppImage`, `SHA256SUMS` and the release notes in one folder.
2. `pnpm fill-release --sums <folder>/SHA256SUMS --dir <folder> --version <v> --date <YYYY-MM-DD>`
3. `pnpm build && pnpm check --release`
4. Create the GitHub Release first: `gh release create v<v> <files> --repo Mohammed-Taysser/daftr-landing --notes-file <notes>`
5. Commit and push `main`; Vercel deploys.

The download links point to `https://github.com/Mohammed-Taysser/daftr-landing/releases/download/v<version>/<file>`. While `src/release.ts` holds placeholders the page shows a dash for sizes and "Shown with the release" for checksums.

## Vercel

Import the repository with the **Next.js** framework preset. The build command is `pnpm build` and the output directory is `out/` (set in `vercel.json`). `vercel.json` also sets the security headers: a CSP with `default-src 'self'` (plus inline scripts and styles, which Next's static export needs and cannot nonce), `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`. There is no analytics, no cookie and no third-party request.

## Working with AI agents

`AGENTS.md` (read by any agent; `CLAUDE.md` only points to it) holds the rules: owner requests are proposals, human copy with no invented claims, Arabic first, logical CSS, tokens only, release data only in `src/release.ts`, one-line commits, never push without the owner's yes. Rules are in `.claude/rules/` (`copy-and-tone`, `rtl-and-languages`, `design`, `release-data`). Skills in `.claude/skills/`: `landing-change` (start here), `landing-verify`, `landing-release`, `landing-commit`. The read-only `copy-reviewer` agent in `.claude/agents/` checks Arabic and English copy and its claims. `.claude/settings.json` runs subagents on Sonnet, turns attribution off, denies force pushes, `--no-verify` and reading `.env`, and asks before any push or release.

## Licences

Site code: all rights reserved by the owner. Fonts: IBM Plex Sans Arabic, SIL OFL 1.1 (`public/fonts/OFL-IBM-Plex-Sans-Arabic.txt`). `officehut`: MIT.
