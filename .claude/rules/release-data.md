# Release data (load when touching src/release.ts, downloads or checksums)

- `src/release.ts` is the only place for the version, the date, the file names, sizes and SHA-256. No component, copy or README may repeat them.
- File names come from the Daftr repo's `electron-builder.config.ts`: `Daftr-Setup-<version>.exe`, `daftr_<version>_amd64.deb`, plus `SHA256SUMS`. Change them only if that config changes. From 1.1.0 each system also has a signed update file, `Daftr-<version>-windows.daftr-update` and `Daftr-<version>-linux.daftr-update`, for shops that have Daftr. 1.0.0 also has `Daftr-<version>.AppImage`; 1.1.0 and later do not (Daftr's ADR-356), and `release.files` lists only what the release has.
- Download URLs: `https://github.com/Mohammed-Taysser/daftr-landing/releases/download/v<version>/<file>`. The installers live on this repository's GitHub Release, never in git.
- Fill the file with `pnpm fill-release --sums <SHA256SUMS> --dir <folder> --version x.y.z`. Never type a hash by hand, never edit one "to fix" a mismatch.
- `public/apt/`, when it exists, is the apt index the Daftr repo signs: exactly six files, never a `.deb`, never edited by hand. It is replaced with every release, and `pnpm check` fails when it does not match `src/release.ts`.
- A `null` is a placeholder. `pnpm check --release` must pass before any deploy of a release.
- Merging `dev` into `main` (the live site), `gh release create` and deploys need the owner's explicit yes. Pushing `dev` is asked for too (AGENTS.md §8).
