# Release data (load when touching src/release.ts, downloads or checksums)

- `src/release.ts` is the only place for the version, the date, the file names, sizes and SHA-256. No component, copy or README may repeat them.
- File names come from the Daftr repo's `electron-builder.config.ts`: `Daftr-Setup-<version>.exe`, `daftr_<version>_amd64.deb`, `Daftr-<version>.AppImage`, plus `SHA256SUMS`. Change them only if that config changes.
- Download URLs: `https://github.com/Mohammed-Taysser/daftr-landing/releases/download/v<version>/<file>`. The installers live on this repository's GitHub Release, never in git.
- Fill the file with `pnpm fill-release --sums <SHA256SUMS> --dir <folder> --version x.y.z`. Never type a hash by hand, never edit one "to fix" a mismatch.
- A `null` is a placeholder. `pnpm check --release` must pass before any deploy of a release.
- Pushing, `gh release create` and deploys need the owner's explicit yes.
