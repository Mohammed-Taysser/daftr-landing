// The ONLY place that changes at release time. Fill it with `pnpm fill-release`
// (scripts/fill-release.mjs) or by hand, then run `pnpm build && pnpm check --release`.
// A value of null means "not published yet" (TODO): the page shows a dash and
// `pnpm check --release` fails until every value is filled.

export type ReleaseFile = {
  name: string;
  sizeBytes: number | null; // TODO: bytes of the uploaded file
  sha256: string | null; // TODO: 64 hex characters, from SHA256SUMS
};

// A release lists only the files it has: 1.1.0 and later have no AppImage, and 1.0.0 has no update
// files, because there was nothing to update from.
export type ReleaseFiles = {
  windows: ReleaseFile;
  deb: ReleaseFile;
  appImage?: ReleaseFile;
  windowsUpdate?: ReleaseFile;
  debUpdate?: ReleaseFile;
};

export const release = {
  version: '1.0.0',
  date: '2026-12-25' as string | null, // TODO: ISO date of the release, e.g. '2026-12-30'
  files: {
    windows: { name: 'Daftr-Setup-1.0.0.exe', sizeBytes: 150342955, sha256: 'd6d77c7638b0ac0f374d15ed61d0413c31317068875e9ae8a9104230d89be7c7' },
    deb: { name: 'daftr_1.0.0_amd64.deb', sizeBytes: 122365956, sha256: '5a2bf4cbec5df76fba5785b4a5f79d24c97e0a469ff9615f7f1c966e00cd0f22' },
    appImage: { name: 'Daftr-1.0.0.AppImage', sizeBytes: 157665218, sha256: '4936cd7f445e50b03bfbd9edaf6b0273438c1d22b2c0ca09facc6105cf5b041b' },
  } satisfies ReleaseFiles as ReleaseFiles,
  checksumsFile: 'SHA256SUMS',
} as const;

const base = 'https://github.com/Mohammed-Taysser/daftr-landing/releases';

export const urls = {
  download: (name: string) => `${base}/download/v${release.version}/${name}`,
  notes: `${base}/tag/v${release.version}`,
  checksums: `${base}/download/v${release.version}/${release.checksumsFile}`,
};
