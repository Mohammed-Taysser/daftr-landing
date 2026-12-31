import Image from 'next/image';
import { urls } from '../release';
import type { Content } from '../content/types';
import { guidePageCount } from '../guide';
import { Menu } from './Menu';

type Props = { c: Content; page?: 'whats-new' };

export function TopBar({ c, page }: Props) {
  const home = page ? c.home : '';
  const current = page ? 'page' : undefined;
  const switchHref = page ? `${c.switchTo.href}whats-new/` : c.switchTo.href;
  const brand = (
    <>
      <Image className="logo-mark" src="/icon.svg" alt="" width={40} height={40} unoptimized />
      <span style={{ fontSize: 30 }}>{c.brand}</span>
    </>
  );
  const wholeGuide = (
    <a className="menu-all" href={c.guideHref}>{c.guideMenu.all.replace('{n}', String(guidePageCount))}</a>
  );
  const brandStyle = { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' } as const;

  return (
    <div className="wrap b-top">
      {page ? (
        <a className="brandword" style={brandStyle} href={c.home}>{brand}</a>
      ) : (
        <span className="brandword" style={brandStyle}>{brand}</span>
      )}
      <div className="right">
        <nav className="wide" aria-label={c.brand}>
          <a href={`${home}#day`}>{c.nav.day}</a>
          <a href={`${home}#faq`}>{c.nav.faq}</a>
          <a href={c.whatsNewHref} aria-current={current}>{c.nav.whatsNew}</a>
          <Menu label={<>{c.nav.guide}<span className="count" aria-hidden="true">{guidePageCount}</span></>}>
            {c.guideMenu.topics.map(({ page: topic, label }) => (
              <a key={topic} href={c.guideHref.replace('index', topic)}>{label}</a>
            ))}
            {wholeGuide}
          </Menu>
          <a className="nav-dl" href={`${home}#download`}>{c.nav.download}</a>
        </nav>
        <nav className="narrow" aria-label={c.nav.menu}>
          <Menu label={c.nav.menu}>
            <a href={`${home}#download`}>{c.nav.download}</a>
            <a href={`${home}#day`}>{c.nav.day}</a>
            <a href={`${home}#safe`}>{c.nav.safe}</a>
            <a href={`${home}#faq`}>{c.nav.faq}</a>
            <a href={c.whatsNewHref} aria-current={current}>{c.nav.whatsNew}</a>
            {wholeGuide}
          </Menu>
        </nav>
        <a className="lang-switch" href={switchHref} hrefLang={c.switchTo.lang} lang={c.switchTo.lang}>
          {c.switchTo.label}
        </a>
      </div>
    </div>
  );
}

export function Footer({ c, page }: Props) {
  return (
    <footer className="b-foot">
      <div className="wrap">
        <span>{c.footer.line1}<br />{c.footer.line2}</span>
        <span className="links">
          <a href={c.guideHref}>{c.footer.guide}</a>
          <a href={c.whatsNewHref}>{c.footer.whatsNew}</a>
          <a href={urls.notes}>{c.footer.notes}</a>
          <a href={`${page ? c.home : ''}#download`}>{c.footer.download}</a>
        </span>
      </div>
    </footer>
  );
}
