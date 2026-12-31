// `pnpm brand-guide`: gives every guide page the site's bar, its chapters as a course and the way to
// the next page, after the guide is copied in. Safe to run again. All of it sits outside #root,
// which the guide's own script hydrates; the guide's own list stays under it for its search.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ART } from '../src/art.ts';
import { site as SITE } from '../src/site.ts';

const PUBLIC = resolve(import.meta.dirname, '..', 'public');
const CHAPTERS = [
  { art: 'pc', ar: 'البداية والدخول', en: 'Getting started', pages: ['first-run', 'startup-passphrase', 'signing-in', 'pin', 'forgot-owner-password', 'recovery-key', 'getting-around'] },
  { art: 'till', ar: 'البيع والزبائن', en: 'Selling and customers', pages: ['selling-on-pos', 'returns-and-exchange', 'customers', 'book-requests', 'printed-papers'] },
  { art: 'stock', ar: 'الأصناف والمخزون', en: 'Products and stock', pages: ['products', 'labels', 'stock', 'stock-count', 'suppliers', 'purchases', 'purchase-returns'] },
  { art: 'drawer', ar: 'الدرج والورديات', en: 'The drawer and shifts', pages: ['shifts-and-day-close', 'cash-in-and-out', 'expenses'] },
  { art: 'numbers', ar: 'التقارير', en: 'Reports', pages: ['reports', 'inventory-valuation', 'purchases-and-expenses', 'payments-report', 'profit-report'] },
  { art: 'staff', ar: 'الموظفون والصلاحيات', en: 'Staff and permissions', pages: ['users-and-roles', 'roles-and-permissions', 'audit-log', 'notifications'] },
  { art: 'settings', ar: 'الإعدادات والحماية', en: 'Settings and safety', pages: ['settings-printers-scanner', 'settings-groups', 'backup-and-restore', 'updating-daftr', 'whats-new', 'troubleshooting'] },
];
const ORDER = CHAPTERS.flatMap(({ pages }) => pages);
const SITES = [
  {
    folder: 'guide', lang: 'ar', locale: 'ar_EG', other: 'en_US', home: '/', brand: 'دَفتر', label: 'الموقع', toHome: 'الصفحة الرئيسية', whatsNew: 'ما الجديد', download: 'التحميل',
    guide: 'دليل دفتر', indexTitle: 'دليل دفتر: برنامج كاشير للمكتبات خطوة بخطوة', about: 'دليل دفتر بالصور: أول تشغيل، والبيع، والمخزون، والورديات، والتقارير، والنسخ الاحتياطي، خطوة بخطوة.',
    chapters: 'فصول الدليل', read: 'قرأت {n} من {all}', done: 'قرأتها', previous: 'السابق', next: 'التالي',
  },
  {
    folder: 'en/guide', lang: 'en', locale: 'en_US', other: 'ar_EG', home: '/en/', brand: 'Daftr', label: 'Site', toHome: 'Home page', whatsNew: "What's new", download: 'Download',
    guide: 'Daftr guide', indexTitle: 'Daftr user guide: a bookshop POS, step by step', about: 'The Daftr guide in pictures: first run, selling, stock, shifts, reports and backups, step by step.',
    chapters: 'Chapters of the guide', read: '{n} of {all} read', done: 'Read', previous: 'Back', next: 'Next',
  },
];
const STYLES_AND_SCRIPT =
  '<link rel="stylesheet" href="/guide-art.css"><link rel="stylesheet" href="/guide-bar.css"><script src="/guide-bar.js" defer></script>';
const OLD_HEAD = /(<link rel="stylesheet" href="\/guide-art\.css">)?<link rel="stylesheet" href="\/guide-bar\.css">(<script src="\/guide-bar\.js" defer><\/script>)?/;
const OLD_FOUND = /<!--found-->.*?<!--\/found-->/s;
const OLD_BAR = /<div class="site-bar">.*?<!--\/site-bar-->/s;
const LANGUAGE = /<a href="([^"]+)" hrefLang="(\w+)"[^>]*data-testid="guide-web-language"[^>]*>([^<]+)<\/a>/;
const TITLE = /data-testid="guide-web-title"[^>]*>([^<]+)</;
const PAGE = /<a href="[^"]+" data-testid="user-guide-toc-([\w-]+)"[^>]*>([^<]+)<\/a>/g;
const SECTION = /<a href="([^"]+)" data-testid="user-guide-section-link-[^"]*"[^>]*>([^<]+)<\/a>/g;

const drawing = (name) => `<svg class="art" viewBox="0 0 48 48" aria-hidden="true">${ART[name].join('')}</svg>`;

function barOf(html, site) {
  const [, href, lang, language] = html.match(LANGUAGE);
  const [, title] = html.match(TITLE);

  return (
    '<div class="site-bar">' +
    `<a class="site-brand" href="${site.home}"><img src="/icon.svg" alt="" width="32" height="32"><span>${site.brand}</span></a>` +
    `<a class="site-guide" href="./">${title}</a>` +
    `<nav aria-label="${site.label}"><a href="${site.home}">${site.toHome}</a>` +
    `<a class="site-wide" href="${site.home}whats-new/">${site.whatsNew}</a>` +
    `<a class="site-wide site-dl" href="${site.home}#download">${site.download}</a>` +
    `<a class="site-lang" href="${href}" hreflang="${lang}" lang="${lang}">${language}</a></nav></div>`
  );
}

function courseOf(html, site, open, titles) {
  const sections = [...html.matchAll(SECTION)].map(([, href, name]) => `<li><a href="${href}">${name}</a></li>`).join('');
  const lesson = (page) =>
    `<li data-page="${page}"><a href="${page}.html"${page === open ? ' aria-current="page"' : ''}><i aria-hidden="true"></i>${titles.get(page)}</a>` +
    `${page === open && sections ? `<ul>${sections}</ul>` : ''}</li>`;
  const chapter = ({ art, pages, [site.lang]: name }) =>
    `<details${pages.includes(open) ? ' open' : ''}><summary>${drawing(art)}<span>${name}</span><b>${pages.length}</b></summary><ol>${pages.map(lesson).join('')}</ol></details>`;

  return (
    `<nav class="course" aria-label="${site.chapters}" data-open="${open}" data-done="${site.done}">` +
    `<p class="course-read" data-read="${site.read}" hidden><span></span><progress max="${ORDER.length}" value="0" aria-hidden="true"></progress></p>` +
    `${CHAPTERS.map(chapter).join('')}</nav>`
  );
}

function turnOf(site, open, titles) {
  const at = ORDER.indexOf(open);
  const side = (page, word, name) =>
    page ? `<a class="${name}" href="${page}.html"><small>${word}</small><span>${titles.get(page)}</span></a>` : '<span></span>';

  return `<nav class="lesson-turn" aria-label="${site.previous} / ${site.next}">${side(ORDER[at - 1], site.previous, 'back')}${side(ORDER[at + 1], site.next, 'next')}</nav>`;
}

/** What search engines read: the page's name, its first paragraph, its address, its twin and its place. */
function foundBy(html, site, name, titles) {
  const page = name.replace('.html', '');
  // The index shows the first page, so both name the index as their one address.
  const isHome = page === 'index' || page === ORDER[0];
  const path = `guide/${isHome ? '' : name}`;
  const first = [...html.slice(html.indexOf('<article')).matchAll(/<p(?:\s[^>]*)?>(.*?)<\/p>/gs)]
    .map(([, text]) => text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
    .find((text) => text.length > 60 && !text.includes('"'));
  const about = page === 'index' || !first ? site.about : first.length > 158 ? `${first.slice(0, 157).replace(/\s\S*$/, '')}…` : first;
  const title = page === 'index' ? site.indexTitle : `${titles.get(page)} - ${site.guide}`;
  const url = `${SITE.url}${site.home}${path}`;
  const image = `${SITE.url}/share-${site.lang}.png`;

  return {
    title,
    tags:
      '<!--found-->' +
      `<meta name="description" content="${about}"><link rel="canonical" href="${url}">` +
      `<link rel="alternate" hreflang="ar" href="${SITE.url}/${path}"><link rel="alternate" hreflang="en" href="${SITE.url}/en/${path}"><link rel="alternate" hreflang="x-default" href="${SITE.url}/${path}">` +
      `<link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" href="/icon-256.png">` +
      `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">` +
      `<meta property="og:type" content="article"><meta property="og:site_name" content="${site.brand}"><meta property="og:locale" content="${site.locale}"><meta property="og:locale:alternate" content="${site.other}">` +
      `<meta property="og:title" content="${title}"><meta property="og:description" content="${about}"><meta property="og:url" content="${url}">` +
      `<meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${title}">` +
      `<meta name="twitter:card" content="summary_large_image">` +
      factsOf({ site, url, about, isHome, name: isHome ? site.guide : titles.get(page), image }) +
      '<!--/found-->',
  };
}

/** The page and the way down to it, for search engines. */
function factsOf({ site, url, about, isHome, name, image }) {
  const trail = [
    [site.brand, `${SITE.url}${site.home}`],
    [site.guide, `${SITE.url}${site.home}guide/`],
    ...(isHome ? [] : [[name, url]]),
  ];
  const facts = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: trail.map(([step, item], at) => ({ '@type': 'ListItem', position: at + 1, name: step, item })) },
      { '@type': 'TechArticle', headline: name, description: about, url, image, inLanguage: site.lang },
    ],
  };

  return `<script type="application/ld+json">${JSON.stringify(facts).replaceAll('<', '\\u003c')}</script>`;
}

function stop(message) {
  console.error(message);
  process.exit(1);
}

// The drawings' colours and motion, from the site's own files.
const STYLES = resolve(import.meta.dirname, '..', 'src', 'styles');
const colours = readFileSync(join(STYLES, 'tokens.css'), 'utf8').match(/--art-[\w-]+: *[^;]+;/g).join('');

writeFileSync(
  join(PUBLIC, 'guide-art.css'),
  `/* Written by scripts/brand-guide.mjs from src/styles/. */\n:root{${colours}}\n${readFileSync(join(STYLES, 'art.css'), 'utf8')}`,
);

let count = 0;

for (const site of SITES) {
  const folder = join(PUBLIC, site.folder);

  for (const name of readdirSync(folder).filter((file) => file.endsWith('.html'))) {
    const file = join(folder, name);
    const html = readFileSync(file, 'utf8').replace(OLD_BAR, '').replace(OLD_HEAD, '').replace(OLD_FOUND, '');

    if (!LANGUAGE.test(html) || !TITLE.test(html) || !html.includes('<body><div id="root"')) {
      stop(`${site.folder}/${name}: the guide's header changed, so this script must follow it.`);
    }

    const titles = new Map([...html.matchAll(PAGE)].map(([, page, title]) => [page, title]));
    const lost = [...titles.keys()].filter((page) => !ORDER.includes(page));
    const gone = ORDER.filter((page) => !titles.has(page));

    if (lost.length + gone.length > 0) {
      stop(`${site.folder}/${name}: put in a chapter: ${lost.join(', ') || 'none'}; take out: ${gone.join(', ') || 'none'} (CHAPTERS).`);
    }

    const open = name === 'index.html' ? ORDER[0] : name.replace('.html', '');
    const added = `${barOf(html, site)}${courseOf(html, site, open, titles)}${turnOf(site, open, titles)}<!--/site-bar-->`;

    const { title, tags } = foundBy(html, site, name, titles);

    writeFileSync(file, html.replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`).replace('</head>', () => `${tags}${STYLES_AND_SCRIPT}</head>`).replace('<body>', () => `<body>${added}`));
    count += 1;
  }
}

console.log(`brand-guide: ${count} pages`);
