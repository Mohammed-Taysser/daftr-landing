import Image from 'next/image';
import { urls } from '../release';
import type { Content } from '../content/types';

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
  const brandStyle = { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' } as const;

  return (
    <div className="wrap b-top">
      {page ? (
        <a className="brandword" style={brandStyle} href={c.home}>{brand}</a>
      ) : (
        <span className="brandword" style={brandStyle}>{brand}</span>
      )}
      <div className="right">
        <nav aria-label={c.brand}>
          <a href={`${home}#day`}>{c.nav.day}</a>
          <a href={`${home}#safe`}>{c.nav.safe}</a>
          <a href={`${home}#download`}>{c.nav.download}</a>
          <a href={`${home}#faq`}>{c.nav.faq}</a>
          <a href={c.guideHref}>{c.nav.guide}</a>
          <a href={c.whatsNewHref} aria-current={current}>{c.nav.whatsNew}</a>
        </nav>
        <a className="m-link" href={c.whatsNewHref} aria-current={current}>{c.nav.whatsNew}</a>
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
