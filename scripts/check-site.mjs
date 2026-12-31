// `pnpm check [--release]`: reads out/ and fails on a broken page. Run `pnpm build` first.
import { createHash } from 'node:crypto';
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

// What search engines read. Limits: Google cuts a longer title or description to fit the screen.
const pages = new Map(htmlFiles.map((f) => [relative(OUT, f).replaceAll('\\', '/'), f]));
const addressOf = (rel) => `${ORIGIN}/${rel.replace(/(^|\/)index\.html$/, '$1')}`;
// The guide's index shows its first page, so that page names the index as its address.
const canonicalOf = (rel) => addressOf(rel.replace(/guide\/first-run\.html$/, 'guide/index.html'));
const twinOf = (rel) => (rel.startsWith('en/') ? rel.slice(3) : `en/${rel}`);
const seen = { title: new Map(), description: new Map() };
const linked = new Set();

const metaOf = (head, key) => head.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1] ?? '';

function sizeOfPng(path) {
  const bytes = readFileSync(path);
  return `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`;
}

function checkFound(rel, html) {
  const head = html.slice(0, html.indexOf('</head>'));
  const english = rel.startsWith('en/');
  const title = head.match(/<title>([^<]*)/)?.[1] ?? '';
  const description = metaOf(head, 'description');
  if (title.length < 8 || title.length > 65) fail(rel, `title of ${title.length} characters`);
  if (description.length < 50 || description.length > 160) fail(rel, `description of ${description.length} characters`);
  const canonical = head.match(/rel="canonical" href="([^"]*)"/)?.[1];
  if (canonical !== canonicalOf(rel)) fail(rel, `canonical is ${canonical}, not ${canonicalOf(rel)}`);
  for (const [kind, text] of Object.entries({ title, description })) {
    const arabic = text.match(/[\u0621-\u064a]/g)?.length ?? 0;
    const latin = text.match(/[a-z]/gi)?.length ?? 0;
    if (english ? arabic > latin : latin > arabic) fail(rel, `${kind} is not in the page's language`);
    const twin = seen[kind].get(text);
    if (twin && twin !== canonical) fail(rel, `same ${kind} as ${twin}`);
    seen[kind].set(text, canonical);
  }

  const ar = english ? twinOf(rel) : rel;
  const expected = { ar: canonicalOf(ar), en: canonicalOf(twinOf(ar)), 'x-default': canonicalOf(ar) };
  for (const [lang, url] of Object.entries(expected)) {
    const found = head.match(new RegExp(`rel="alternate" hreflang="${lang}" href="([^"]*)"`, 'i'))?.[1];
    if (found !== url) fail(rel, `hreflang ${lang} is ${found}, not ${url}`);
  }
  if (!pages.has(twinOf(rel))) fail(rel, `no page in the other language: ${twinOf(rel)}`);
  const robotsTag = metaOf(head, 'robots');
  if (/noindex/.test(robotsTag)) fail(rel, 'noindex');
  if (!robotsTag.includes('max-image-preview:large')) fail(rel, 'no large picture preview allowed');
  if (!/rel="apple-touch-icon"/.test(head) || !/href="\/favicon\.ico"/.test(head)) fail(rel, 'icons missing');

  for (const key of ['og:type', 'og:title', 'og:description', 'og:url', 'og:site_name', 'og:locale', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt', 'twitter:card']) {
    if (!metaOf(head, key)) fail(rel, `head without ${key}`);
  }
  if (metaOf(head, 'og:url') !== canonical) fail(rel, 'og:url is not the canonical address');
  const picture = join(OUT, metaOf(head, 'og:image').slice(ORIGIN.length));
  const declared = `${metaOf(head, 'og:image:width')}x${metaOf(head, 'og:image:height')}`;
  if (!existsSync(picture)) fail(rel, 'the share picture does not exist');
  else if (sizeOfPng(picture) !== declared) fail(rel, `share picture is ${sizeOfPng(picture)}, the page says ${declared}`);

  const levels = [...html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  if (levels.filter((l) => l === 1).length !== 1) fail(rel, 'not exactly one h1');
  if (levels[0] !== 1 || levels.some((l, i) => i > 0 && l > levels[i - 1] + 1)) fail(rel, `headings out of order: ${levels.join(' ')}`);
  if (/(^|\/)guide\//.test(rel) && !/<article[\s\S]*?<h1[\s\S]*?<p[\s>]/.test(html)) fail(rel, "the guide's words are not in the HTML");

  const facts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!facts.length && !rel.endsWith('whats-new/index.html')) fail(rel, 'no structured data');
  for (const [, json] of facts) {
    try {
      JSON.parse(json);
    } catch {
      fail(rel, 'structured data is not valid JSON');
    }
    // Daftr has no ratings or reviews to give.
    if (/"(aggregateRating|review|ratingValue)"/.test(json)) fail(rel, 'structured data claims a rating or a review');
  }
}

// Internal links name the one address of a page: nothing that redirects.
function checkLink(file, href) {
  if (!href || /^([a-z]+:|#|\/\/)/i.test(href)) return;
  const path = href.split(/[?#]/)[0];
  if (!path) return;
  const rel = relative(OUT, file);
  if (/(^|\/)index\.html$/.test(path)) fail(rel, `link to index.html, not to its folder: ${href}`);
  const target = resolveTarget(file, path);
  if (!target) return;
  if (target.endsWith('index.html') && !/(\/|^\.\.?|index\.html)$/.test(path)) fail(rel, `link without its slash: ${href}`);
  if (target !== file) linked.add(relative(OUT, target).replaceAll('\\', '/'));
}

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
    checkLink(file, href);
    if (href?.startsWith('#') && href.length > 1 && !ids.has(href.slice(1))) fail(rel, `missing anchor target: ${href}`);
  }
  for (const [tag] of html.matchAll(/<(?:script|source|iframe|video|audio)\s[^>]*>/gi)) checkUrl(file, attr(tag, 'src'), 'asset');
  for (const [tag] of html.matchAll(/<link\s[^>]*>/gi)) {
    const href = attr(tag, 'href');
    const isAddress = /\srel="(canonical|alternate)"/.test(tag);
    if (isAddress && !href.startsWith(`${ORIGIN}/`)) fail(rel, `not an address of this site: ${href}`);
    checkUrl(file, isAddress ? href.slice(ORIGIN.length) : href, isAddress ? 'address' : 'asset');
  }
  checkFound(rel, html);
  for (const [tag] of html.matchAll(/<img\s[^>]*>/gi)) {
    checkUrl(file, attr(tag, 'src'), 'image');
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

const robots = readFileSync(join(OUT, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail('robots.txt', 'no sitemap of this site');
if (/^Disallow:\s*\S/m.test(robots)) fail('robots.txt', 'blocks a part of the site');

const listed = [...readFileSync(join(OUT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
const canonicals = new Set([...pages.keys()].map(canonicalOf));
for (const url of listed) if (!canonicals.has(url)) fail('sitemap.xml', `not the address of a page: ${url}`);
for (const url of canonicals) if (!listed.includes(url)) fail('sitemap.xml', `missing: ${url}`);
for (const rel of pages.keys()) if (!linked.has(rel)) fail(rel, 'no page links to it');

const notFound = join(OUT, '404.html');
if (!existsSync(notFound) || !/noindex/.test(readFileSync(notFound, 'utf8'))) fail('404.html', 'missing, or not marked noindex');

// Guide addresses without .html would be served without their styles and pictures.
const redirects = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8')).redirects.map((r) => r.source);
for (const folder of ['/guide', '/en/guide']) {
  for (const source of [`${folder}/index.html`, `${folder}/:page([^/.]+)/`]) {
    if (!redirects.includes(source)) fail('vercel.json', `no redirect for ${source}`);
  }
}

const RAW_COLOUR = /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/i;
for (const f of walk(join(ROOT, 'src')).filter((p) => /\.(css|tsx?)$/.test(p) && !p.endsWith('tokens.css'))) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (RAW_COLOUR.test(line)) fail(`${relative(ROOT, f)}:${i + 1}`, 'raw colour outside src/styles/tokens.css');
  });
}

// Our apt repository (public/apt, signed in the Daftr repo) must describe the .deb that src/release.ts links.
const APT = join(ROOT, 'public/apt');
const APT_FILES = ['InRelease', 'Packages', 'Release', 'Release.gpg', 'daftr-archive-keyring.gpg', 'daftr.sources'];

function checkApt() {
  const found = readdirSync(APT);
  for (const name of APT_FILES) if (!found.includes(name)) fail('public/apt', `missing ${name}`);
  for (const name of found) if (!APT_FILES.includes(name)) fail('public/apt', `must not be published: ${name}`);
  if (!APT_FILES.every((name) => found.includes(name))) return;

  const source = readFileSync(join(ROOT, 'src/release.ts'), 'utf8');
  const deb = source.match(/\bdeb: \{ name: '([^']+)', sizeBytes: (\d+), sha256: '([0-9a-f]{64})'/);
  if (!deb) return fail('src/release.ts', 'no filled .deb to compare public/apt with');
  const version = source.match(/version: '([^']+)'/)[1];

  const packages = readFileSync(join(APT, 'Packages'));
  const stanzas = packages.toString().split('\n\n').filter((s) => s.trim());
  if (stanzas.length !== 1) return fail('public/apt/Packages', `${stanzas.length} packages, not one`);
  const fields = Object.fromEntries(stanzas[0].split('\n').map((line) => line.split(': ')));
  for (const [field, value] of Object.entries({ Version: version, Filename: deb[1], Size: deb[2], SHA256: deb[3] })) {
    if (fields[field] !== value) fail('public/apt/Packages', `${field} is ${fields[field]}, src/release.ts has ${value}`);
  }

  const inRelease = readFileSync(join(APT, 'InRelease'), 'utf8');
  if (!/^NotAutomatic: yes$/m.test(inRelease)) fail('public/apt/InRelease', 'no "NotAutomatic: yes": apt upgrade would replace Daftr');
  const listed = ` ${createHash('sha256').update(packages).digest('hex')} +${packages.length} Packages$`;
  if (!new RegExp(listed, 'm').test(inRelease)) fail('public/apt/InRelease', 'signed for another Packages file');
}

// Until the repository is published, no page may send a shop to it.
const APT_REPOSITORY_WORDS = /apt(-get)? install daftr(?![_\w-])|daftr\.sources|daftr-archive-keyring/;

if (existsSync(APT)) checkApt();
else for (const f of htmlFiles) if (APT_REPOSITORY_WORDS.test(readFileSync(f, 'utf8'))) fail(relative(OUT, f), 'speaks of the apt repository, but there is no public/apt');

if (process.argv.includes('--release')) {
  const rel = readFileSync(join(ROOT, 'src/release.ts'), 'utf8');
  if (/:\s*null\b/.test(rel.replace(/\/\/.*$/gm, ''))) fail('src/release.ts', 'placeholders (null) left: run `pnpm fill-release`');
}

if (problems.length) {
  console.error(`check-site: ${problems.length} problem(s)\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`check-site: OK (${htmlFiles.length} pages, ${files.length} files)`);
