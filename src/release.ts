// The ONLY place that changes at release time. Fill it with `pnpm fill-release`
// (scripts/fill-release.mjs) or by hand, then run `pnpm build && pnpm check --release`.
// A value of null means "not published yet" (TODO): the page shows a dash and
// `pnpm check --release` fails until every value is filled.

export type ReleaseFile = {
  name: string;
  sizeBytes: number | null; // TODO: bytes of the uploaded file
  sha256: string | null; // TODO: 64 hex characters, from SHA256SUMS
};

export const release = {
  version: '1.0.0',
  date: null as string | null, // TODO: ISO date of the release, e.g. '2026-12-30'
  files: {
    windows: { name: 'Daftr-Setup-1.0.0.exe', sizeBytes: null, sha256: null },
    deb: { name: 'daftr_1.0.0_amd64.deb', sizeBytes: null, sha256: null },
    appImage: { name: 'Daftr-1.0.0.AppImage', sizeBytes: null, sha256: null },
  } satisfies Record<string, ReleaseFile>,
  checksumsFile: 'SHA256SUMS',
} as const;

const base = 'https://github.com/Mohammed-Taysser/daftr-landing/releases';

export const urls = {
  download: (name: string) => `${base}/download/v${release.version}/${name}`,
  notes: `${base}/tag/v${release.version}`,
  checksums: `${base}/download/v${release.version}/${release.checksumsFile}`,
};
