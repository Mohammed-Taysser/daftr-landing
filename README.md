# daftr-landing

The public landing page and downloads for [Daftr](https://github.com/Mohammed-Taysser/daftr-landing) (دَفتر), free during version 1. A Next.js static export (`output: 'export'`) with the `officehut` UI kit. Arabic is `/`, English is `/en/`, the user guide is `/guide/` and `/en/guide/`, what each version changed is `/whats-new/` and `/en/whats-new/`. The Daftr source repository is private; this one holds only the site.

## Build

Node 26 (`.nvmrc`) and pnpm 11.

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static files into out/
pnpm lint
pnpm typecheck
pnpm check        # reads out/: lang/dir, links, images, banned words, raw colours
```

TypeScript is 6.0.x, the newest version `eslint-config-next`'s TypeScript support accepts; move to 7 when it does.

## The user guide

`public/guide`, `public/en/guide` and `public/assets` come from the Daftr repo's `pnpm guide:web` (task 10.7c). The builder writes `guide/` (Arabic), `en/guide/` (English) and `assets/`; they are copied to the matching places in `public/`. Rebuild them in the Daftr repo and copy them again when the guide changes, then run `pnpm brand-guide`: it puts the site's bar, the chapters and the way to the next page on every page, and `pnpm check` fails on a page without them. The chapters are `CHAPTERS` in `scripts/brand-guide.mjs`: a new guide page has to be given one, or the script stops and names it. Which pages were read is kept in the reader's own browser.

## Search engines and shared links

`src/site.ts` holds the site's address. `src/app/layout-shared.ts` writes each page's title, description, canonical, twin language and share picture from it; `src/app/sitemap.ts` lists every page; `pnpm brand-guide` does the same for the guide's pages. **When the domain changes:** change `src/site.ts` and `public/robots.txt`, run `pnpm brand-guide`, build, and `pnpm check` fails on anything left behind. `public/share-ar.png` and `share-en.png` (1200×630) are pictures: make them again when the headline or the screen changes.

Each page has one address. A folder's page ends in `/` (`/guide/`), a guide page in `.html`; `vercel.json` sends the other spellings there. The guide's index shows its first page, so `first-run.html` names the index as its canonical address and is not in the sitemap. `pnpm check` fails on a wrong title, description, canonical, language pair, share picture, heading order, structured data, sitemap, or a link to a second address. To prove ownership to a search console, use its meta tag (`verification` in `metaFor`): a `.html` file in `public/` is not served at its own name on Vercel.

## What's new

`src/data/whats-new.json` comes from the Daftr repo: `node scripts/build-whats-new.mjs` gathers the released versions' notes into `out/whats-new/whats-new.json` (unreleased notes are never exported). Copy it over `src/data/whats-new.json`; `next build` renders both pages from it. Like the guide, do not edit it by hand: rebuild and copy it again with each release.

## A release

Everything that changes per release is in `src/release.ts` (version, date, per file the name, size and SHA-256). Do not repeat these anywhere else.

1. Build the installers in the Daftr repo. Collect `Daftr-Setup-<v>.exe`, `daftr_<v>_amd64.deb`, `SHA256SUMS` and the release notes in one folder. 1.0.0 also had an AppImage; later releases do not, and the page shows only what `src/release.ts` lists.
2. `pnpm fill-release --sums <folder>/SHA256SUMS --dir <folder> --version <v> --date <YYYY-MM-DD>`
3. Refresh `src/data/whats-new.json` (above); with the apt repository, replace `public/apt/` (below). Then `pnpm build && pnpm check --release`
4. Create the GitHub Release first: `gh release create v<v> <files> --repo Mohammed-Taysser/daftr-landing --notes-file <notes>`
5. Commit on `dev` and push it; with the owner's yes, merge it into `main` and push that. Vercel deploys `main`.

The download links point to `https://github.com/Mohammed-Taysser/daftr-landing/releases/download/v<version>/<file>`. While `src/release.ts` holds placeholders the page shows a dash for sizes and "Shown with the release" for checksums.

## The apt repository

Not published yet: it needs the real signing key. The Daftr repo signs the index (`docs/runbooks/linux-apt-publishing.md`), and this site serves it from `public/apt/`: `InRelease`, `Packages`, `Release`, `Release.gpg`, `daftr-archive-keyring.gpg` and `daftr.sources`, exactly these, replaced together at each release, never the `.deb`. `vercel.json` sends `/apt/daftr_<version>_amd64.deb` to the GitHub Release, answers `/apt/InRelease`, `/apt/Release` and `/apt/Packages` although `trailingSlash` adds a slash to them, and keeps all of `/apt/` from being cached. `pnpm check` compares the index with `src/release.ts`, and fails a page that speaks of the repository while there is no `public/apt/`. After the deploy, check the live files as the runbook says.

## Vercel

Vercel builds it with its Next.js preset and default settings; `vercel.json` holds the routing (the guide's pages and their other spellings, and `/apt/`), the cache times and the security headers: a CSP with `default-src 'self'` (plus inline scripts and styles, which Next's static export needs and cannot nonce), `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`. There is no cookie and no third-party request; Vercel Web Analytics counts visits anonymously through the site's own origin (owner, 2026-12-25).

## Working with AI agents

`AGENTS.md` (read by any agent) holds the rules: owner requests are proposals, human copy with no invented claims, Arabic first, logical CSS, tokens only, release data only in `src/release.ts`, one-line commits, work goes to `dev`, and `main` (the live site) changes only with the owner's yes. Rules are in `.claude/rules/` (`copy-and-tone`, `rtl-and-languages`, `design`, `release-data`). Skills in `.claude/skills/`: `landing-change` (start here), `landing-verify`, `landing-release`, `landing-commit`. The read-only `copy-reviewer` agent in `.claude/agents/` checks Arabic and English copy and its claims. `.claude/settings.json` runs subagents on Sonnet, turns attribution off, denies force pushes, `--no-verify` and reading `.env`, and asks before any push or release.

## Licences

Site code: all rights reserved by the owner. Fonts: IBM Plex Sans Arabic, SIL OFL 1.1 (`public/fonts/OFL-IBM-Plex-Sans-Arabic.txt`). `officehut`: MIT.
