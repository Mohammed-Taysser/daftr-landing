// node scripts/fill-release.mjs --sums <SHA256SUMS> --dir <folder with the files> --version x.y.z [--date YYYY-MM-DD]
// Rewrites src/release.ts from a release's SHA256SUMS and the files' sizes.
// The installers and the signed update file of each system are required, so a release never goes out
// without them; an AppImage is listed only if the release has one. SHA256SUMS is written before the
// update files are signed, so a hash it does not have for them is taken from the file itself.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};
const sums = opt('sums');
const dir = opt('dir');
const version = opt('version');
const date = opt('date') ?? new Date().toISOString().slice(0, 10);
const target = resolve(opt('release-file') ?? join(import.meta.dirname, '../src/release.ts'));

const fail = (msg) => {
  console.error(`fill-release: ${msg}`);
  process.exit(1);
};
if (!sums || !dir || !version) fail('usage: --sums <SHA256SUMS> --dir <folder> --version x.y.z [--date YYYY-MM-DD]');
if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`bad version: ${version}`);

const hashOf = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
const hashes = new Map();
for (const line of readFileSync(sums, 'utf8').split('\n')) {
  const m = line.match(/^([0-9a-f]{64}) [ *]?(.+)$/i);
  if (m) hashes.set(m[2].trim(), m[1].toLowerCase());
}

const appImage = `Daftr-${version}.AppImage`;
const names = {
  windows: `Daftr-Setup-${version}.exe`,
  deb: `daftr_${version}_amd64.deb`,
  windowsUpdate: `Daftr-${version}-windows.daftr-update`,
  debUpdate: `Daftr-${version}-linux.daftr-update`,
  ...(hashes.has(appImage) || existsSync(join(dir, appImage)) ? { appImage } : {}),
};

const entries = Object.entries(names).map(([key, name]) => {
  const file = join(dir, name);
  if (!existsSync(file)) fail(`${name} not found in ${dir}`);
  const size = statSync(file).size;
  const sha = hashes.get(name) ?? (name.endsWith('.daftr-update') ? hashOf(file) : undefined);
  if (!sha) fail(`${name} is not in ${sums}`);
  return `    ${key}: { name: '${name}', sizeBytes: ${size}, sha256: '${sha}' },`;
});

const src = readFileSync(target, 'utf8')
  .replace(/version: '[^']*'/, `version: '${version}'`)
  .replace(/date: [^,]*,/, `date: '${date}' as string | null,`)
  .replace(/files: \{[\s\S]*?\n  \} satisfies/, `files: {\n${entries.join('\n')}\n  } satisfies`);

writeFileSync(target, src);
console.log(`fill-release: ${target} now has version ${version}, date ${date}, ${entries.length} files`);
