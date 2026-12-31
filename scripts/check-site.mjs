// `pnpm check [--release]`: reads out/ and fails on a broken page. Run `pnpm build` first.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'out');
const HOMES = ['index.html', 'en/index.html'];
const PAGES = [...HOMES, 'whats-new/index.html', 'en/whats-new/index.html'];
const BANNED = [
  'seamless', 'revolutionize', 'empower', 'unlock', 'effortless', 'elevate', 'cutting-edge',
  'next-generation', 'game-changer', 'supercharge', 'ثورة', 'الجيل القادم', 'حلول متكاملة',
];
const ORIGIN = readFileSync(join(ROOT, 'src/site.ts'), 'utf8').match(/url: '([^']+)'/)[1];
const EXTERNAL_LINK_HOSTS = ['github.com', 'wa.me'];

const problems = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);

if (!existsSync(OUT)) {
  console.error('out/ not found: run `pnpm build` first.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const files = walk(OUT);
const htmlFiles = files.filter((f) => f.endsWith('.html') && !/404(\.html|\/index\.html)$|_not-found/.test(f));
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'))?.[2] ?? tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'))?.[3];
const hasAttr = (tag, name) => new RegExp(`\\s${name}(\\s|=|/?>)`, 'i').test(tag);

function resolveTarget(fromFile, url) {
  const path = url.split('#')[0].split('?')[0];
  const base = path.startsWith('/') ? join(OUT, path) : resolve(dirname(fromFile), path);
  const candidates = [base, join(base, 'index.html'), `${base}.html`];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
}

function checkUrl(file, url, kind) {
  if (!url || /^(mailto:|tel:|data:|javascript:)/.test(url)) return;
  if (/^https?:\/\//.test(url) || url.startsWith('//')) {
    const host = new URL(url.startsWith('//') ? `https:${url}` : url).hostname;
    if (kind !== 'a' || !EXTERNAL_LINK_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) {
      fail(relative(OUT, file), `external ${kind} not allowed: ${url}`);
    }
    return;
  }
  if (url.startsWith('#')) return;
  if (!resolveTarget(file, url)) fail(relative(OUT, file), `broken ${kind}: ${url}`);
}

for (const file of htmlFiles) {
  const rel = relative(OUT, file);
  const html = readFileSync(file, 'utf8');
  if (/^(en\/)?guide\//.test(rel) && !html.includes('class="site-bar"')) fail(rel, 'no site bar: run `pnpm brand-guide`');
  const htmlTag = html.match(/<html[^>]*>/i)?.[0] ?? '';
  if (!attr(htmlTag, 'lang')) fail(rel, 'missing lang on <html>');
  if (!['rtl', 'ltr'].includes(attr(htmlTag, 'dir'))) fail(rel, 'missing dir on <html>');

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [tag] of html.matchAll(/<a\s[^>]*>/gi)) {
    const href = attr(tag, 'href');
    checkUrl(file, href, 'a');
    if (href?.startsWith('#') && href.length > 1 && !ids.has(href.slice(1))) fail(rel, `missing anchor target: ${href}`);
  }
  for (const [tag] of html.matchAll(/<(?:script|source|iframe|video|audio)\s[^>]*>/gi)) checkUrl(file, attr(tag, 'src'), 'asset');
  for (const [tag] of html.matchAll(/<link\s[^>]*>/gi)) {
    const href = attr(tag, 'href');
    const isAddress = /\srel="(canonical|alternate)"/.test(tag);
    if (isAddress && !href.startsWith(`${ORIGIN}/`)) fail(rel, `not an address of this site: ${href}`);
    checkUrl(file, isAddress ? href.slice(ORIGIN.length) : href, isAddress ? 'address' : 'asset');
  }
  const head = html.slice(0, html.indexOf('</head>'));
  const title = head.match(/<title>([^<]*)/)?.[1] ?? '';
  const about = head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (title.length < 8 || title.length > 75) fail(rel, `title of ${title.length} characters`);
  if (about.length < 50 || about.length > 170) fail(rel, `description of ${about.length} characters`);
  for (const [part, found] of [['canonical', /rel="canonical"/], ['ar', /hreflang="ar"/i], ['en', /hreflang="en"/i], ['x-default', /hreflang="x-default"/i], ['share picture', /property="og:image"/]]) {
    if (!found.test(head)) fail(rel, `head without ${part}`);
  }
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(rel, 'not exactly one h1');
  for (const [tag] of html.matchAll(/<img\s[^>]*>/gi)) {
    checkUrl(file, attr(tag, 'src'), 'image');
    if (!PAGES.includes(rel)) continue; // the guide is built by the Daftr repo
    if (!attr(tag, 'width') || !attr(tag, 'height')) fail(rel, `image without width/height: ${attr(tag, 'src')}`);
    if (!hasAttr(tag, 'alt')) fail(rel, `image without alt: ${attr(tag, 'src')}`);
  }
}

for (const css of files.filter((f) => f.endsWith('.css') && !f.includes(`${join(OUT, 'assets')}`))) {
  for (const [, , url] of readFileSync(css, 'utf8').matchAll(/url\((["']?)([^)"']+)\1\)/g)) {
    if (/^(data:|#)/.test(url)) continue;
    if (/^https?:/.test(url)) fail(relative(OUT, css), `external url(): ${url}`);
    else if (!resolveTarget(css, url.startsWith('/') ? url : join(dirname(css), url))) fail(relative(OUT, css), `broken url(): ${url}`);
  }
}

for (const page of PAGES) {
  const html = readFileSync(join(OUT, page), 'utf8');
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').toLowerCase();
  for (const word of BANNED) if (text.includes(word.toLowerCase())) fail(page, `banned word: ${word}`);
  if (HOMES.includes(page) && !html.includes('mailto:')) fail(page, 'no support email link');
}

if (!readFileSync(join(OUT, 'robots.txt'), 'utf8').includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail('robots.txt', 'no sitemap of this site');
for (const [, url] of readFileSync(join(OUT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)/g)) if (!resolveTarget(OUT, url.slice(ORIGIN.length))) fail('sitemap.xml', `no page: ${url}`);

const RAW_COLOUR = /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/i;
for (const f of walk(join(ROOT, 'src')).filter((p) => /\.(css|tsx?)$/.test(p) && !p.endsWith('tokens.css'))) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (RAW_COLOUR.test(line)) fail(`${relative(ROOT, f)}:${i + 1}`, 'raw colour outside src/styles/tokens.css');
  });
}

if (process.argv.includes('--release')) {
  const rel = readFileSync(join(ROOT, 'src/release.ts'), 'utf8');
  if (/:\s*null\b/.test(rel.replace(/\/\/.*$/gm, ''))) fail('src/release.ts', 'placeholders (null) left: run `pnpm fill-release`');
}

if (problems.length) {
  console.error(`check-site: ${problems.length} problem(s)\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`check-site: OK (${htmlFiles.length} pages, ${files.length} files)`);
