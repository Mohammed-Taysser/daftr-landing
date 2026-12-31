// `pnpm brand-guide`: puts the site's bar on every guide page, after the guide is copied in.
// Safe to run again. The bar sits outside #root, which the guide's own script hydrates.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const PUBLIC = resolve(import.meta.dirname, '..', 'public');
const SITES = [
  { folder: 'guide', home: '/', brand: 'دَفتر', label: 'الموقع', toHome: 'الصفحة الرئيسية', whatsNew: 'ما الجديد', download: 'التحميل' },
  { folder: 'en/guide', home: '/en/', brand: 'Daftr', label: 'Site', toHome: 'Home page', whatsNew: "What's new", download: 'Download' },
];
const STYLE = '<link rel="stylesheet" href="/guide-bar.css">';
const OLD_BAR = /<div class="site-bar">.*?<\/div><!--\/site-bar-->/s;
const LANGUAGE = /<a href="([^"]+)" hrefLang="(\w+)"[^>]*data-testid="guide-web-language"[^>]*>([^<]+)<\/a>/;
const TITLE = /data-testid="guide-web-title"[^>]*>([^<]+)</;

function barOf(html, site) {
  const [, href, lang, language] = html.match(LANGUAGE);
  const [, title] = html.match(TITLE);

  return (
    '<div class="site-bar">' +
    `<a class="site-brand" href="${site.home}"><img src="/icon.svg" alt="" width="32" height="32"><span>${site.brand}</span></a>` +
    `<a class="site-guide" href="index.html">${title}</a>` +
    `<nav aria-label="${site.label}"><a href="${site.home}">${site.toHome}</a>` +
    `<a class="site-wide" href="${site.home}whats-new/">${site.whatsNew}</a>` +
    `<a class="site-wide site-dl" href="${site.home}#download">${site.download}</a>` +
    `<a class="site-lang" href="${href}" hreflang="${lang}" lang="${lang}">${language}</a></nav>` +
    '</div><!--/site-bar-->'
  );
}

let count = 0;

for (const site of SITES) {
  const folder = join(PUBLIC, site.folder);

  for (const name of readdirSync(folder).filter((file) => file.endsWith('.html'))) {
    const file = join(folder, name);
    const html = readFileSync(file, 'utf8').replace(OLD_BAR, '').replace(STYLE, '');

    if (!LANGUAGE.test(html) || !TITLE.test(html) || !html.includes('<body><div id="root"')) {
      console.error(`${site.folder}/${name}: the guide's header changed, so this script must follow it.`);
      process.exit(1);
    }

    writeFileSync(file, html.replace('</head>', () => `${STYLE}</head>`).replace('<body>', () => `<body>${barOf(html, site)}`));
    count += 1;
  }
}

console.log(`brand-guide: ${count} pages`);
