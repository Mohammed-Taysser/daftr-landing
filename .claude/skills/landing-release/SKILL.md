---
name: landing-release
description: Publish a Daftr release on the landing site. Fills src/release.ts from the release's SHA256SUMS and file sizes with scripts/fill-release.mjs, builds and checks, then lists the steps the owner runs in order (gh release create on Mohammed-Taysser/daftr-landing, then push to deploy). Use when the owner says a new Daftr version is ready to publish.
---

# Release on the landing site

Rules: `.claude/rules/release-data.md`. Pushing and `gh release create` always need the owner's explicit yes; never run them on your own.

1. Ask the owner for the version and the folder holding the installers, `SHA256SUMS` and the release notes (from the Daftr repo's release build). Expect `Daftr-Setup-<v>.exe`, `daftr_<v>_amd64.deb`, `Daftr-<v>-windows.daftr-update` and `Daftr-<v>-linux.daftr-update` (1.0.0 also had an AppImage; later releases do not).
2. Fill the data: `pnpm fill-release --sums <folder>/SHA256SUMS --dir <folder> --version <v> --date <YYYY-MM-DD>`. It fails if a file or a hash is missing. Show `git diff src/release.ts` to the owner.
3. The apt repository, once the real key exists: the owner signs and checks it in the Daftr repo (`docs/runbooks/linux-apt-publishing.md`). Replace everything in `public/apt/` with the six files of `<folder>/apt/`, never the `.deb`. A `public/apt/` of the earlier version fails `pnpm check`.
4. Verify with `landing-verify`, and `pnpm check --release` must pass.
5. Show the owner these steps, in order, and wait for a yes before each one that publishes:
   1. Commit (`landing-commit`): `chore(release): <v>`.
   2. Create the GitHub Release first, so the download links work before the page changes:
      `gh release create v<v> <folder>/Daftr-Setup-<v>.exe <folder>/daftr_<v>_amd64.deb <folder>/Daftr-<v>-windows.daftr-update <folder>/Daftr-<v>-linux.daftr-update <folder>/SHA256SUMS --repo Mohammed-Taysser/daftr-landing --title "Daftr <v>" --notes-file <folder>/<release-notes>.md`
   3. Merge `dev` into `main` and push `main` (Vercel deploys on the push).
   4. Open the live page in both languages, click each download link, and compare one downloaded file's SHA-256 with the page.
   5. With `public/apt/`: do the runbook's "After the site has deployed". It downloads the index and the `.deb` through `/apt/` and checks them; the first time, and after any change to the routing in `vercel.json`, it also installs on clean Ubuntu and Linux Mint.
