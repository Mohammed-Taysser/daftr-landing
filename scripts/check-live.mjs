// Crawls a deployed site from its home pages and fails on any internal link that does not answer 200.
// The build check (check-site.mjs) reads files on disk; this one sees Vercel's routing.
//   node scripts/check-live.mjs https://daftr-landing.vercel.app
const base = (process.argv[2] ?? '').replace(/\/$/, '');

if (!/^https?:\/\//.test(base)) {
  console.error('Usage: node scripts/check-live.mjs <https://site>');
  process.exit(2);
}

const START = ['/', '/en/', '/guide/', '/en/guide/'];
const status = new Map();
const foundOn = new Map();
const queue = [...START];

while (queue.length > 0) {
  const path = queue.pop();

  if (status.has(path)) continue;

  const response = await fetch(base + path, { redirect: 'manual' });

  status.set(path, response.status);

  if (response.status !== 200 || !(response.headers.get('content-type') ?? '').includes('html')) continue;

  for (const [, href] of (await response.text()).matchAll(/(?:href|src)="([^"#]+)/g)) {
    if (/^(https?:|mailto:|data:|tel:)/.test(href)) continue;

    const target = new URL(href, base + path).pathname;

    if (!status.has(target) && !queue.includes(target)) {
      queue.push(target);
      foundOn.set(target, path);
    }
  }
}

const broken = [...status].filter(([, code]) => code !== 200);

for (const [path, code] of broken) console.error(`${code} ${path} (linked from ${foundOn.get(path) ?? 'start'})`);

console.log(`check-live: ${status.size} URLs, ${broken.length} broken`);
process.exit(broken.length > 0 ? 1 : 0);
