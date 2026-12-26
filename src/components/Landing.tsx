import Image from 'next/image';
import type { ReactNode } from 'react';
import { release, urls, type ReleaseFile } from '../release';
import { site } from '../site';
import type { Content } from '../content/types';
import { CopyButton } from './CopyButton';
import { Marker } from './oh';

const fill = (s: string) => s.replaceAll('{v}', release.version);
const mb = (bytes: number | null, locale: 'ar' | 'en') =>
  bytes === null
    ? '—'
    : `≈ ${new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en').format(Math.round(bytes / 1_048_576))} ${locale === 'ar' ? 'ميجابايت' : 'MB'}`;

function Ltr({ children }: { children: ReactNode }) {
  return <bdi dir="ltr">{children}</bdi>;
}

function Sha({ c, file, label }: { c: Content; file: ReleaseFile; label: ReactNode }) {
  const { sha256 } = file;
  return (
    <>
      <span className="mini" style={{ display: 'block' }}>{label}</span>
      <div className="sha">
        <code>{sha256 ?? c.download.pending}</code>
        {sha256 ? <CopyButton text={sha256} label={c.download.copy} done={c.download.copied} /> : null}
      </div>
    </>
  );
}

function Shot({ c, shot, crop }: { c: Content; shot: { file: string; alt: string; w: number; h: number }; crop?: boolean }) {
  const src = `/shots/${c.locale}/${shot.file}.webp`;
  if (crop) {
    return (
      <div className="crop">
        <Image src={src} alt={shot.alt} width={shot.w} height={shot.h} unoptimized />
      </div>
    );
  }
  return (
    <div className="shot" style={{ maxInlineSize: shot.w }}>
      <Image src={src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" unoptimized />
    </div>
  );
}

export function Landing({ c }: { c: Content }) {
  const { files } = release;
  const mailto = `mailto:${site.supportEmail}`;
  const d = c.download;

  return (
    <>
      <header>
        <div className="wrap b-top">
          <span className="brandword" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Image className="logo-mark" src="/icon.svg" alt="" width={40} height={40} unoptimized />
            <span style={{ fontSize: 30 }}>{c.brand}</span>
          </span>
          <div className="right">
            <nav aria-label={c.brand}>
              <a href="#day">{c.nav.day}</a>
              <a href="#safe">{c.nav.safe}</a>
              <a href="#download">{c.nav.download}</a>
              <a href="#faq">{c.nav.faq}</a>
              <a href={c.guideHref}>{c.nav.guide}</a>
            </nav>
            <a className="lang-switch" href={c.switchTo.href} hrefLang={c.switchTo.lang} lang={c.switchTo.lang}>
              {c.switchTo.label}
            </a>
          </div>
        </div>
        <div className="wrap hero-b">
          <div>
            <span className="eyebrow">{c.hero.eyebrow}</span>
            <h1>
              {c.hero.h1a}
              <Marker className="highlight">{c.hero.h1mark}</Marker>
              {c.hero.h1b}
            </h1>
            <p className="sub">{c.hero.sub}</p>
            <div className="cta-row">
              <a className="btn-dl" href="#download">
                <span>
                  {c.hero.cta}
                  <br />
                  <small>{fill(c.hero.ctaSmall)}</small>
                </span>
              </a>
            </div>
            <p className="small">
              <a href="#download">
                {c.hero.orLinux}
                <Ltr>.deb</Ltr>
                {c.hero.linuxLine[1]}
                <Ltr>AppImage</Ltr>
              </a>
            </p>
          </div>
          <div className="receipt" role="img" aria-label={c.receipt.aria}>
            <div className="r-head">
              <b>{fill(c.receipt.head)}</b>
              <span>{fill(c.receipt.sub)}</span>
            </div>
            <ul>
              {c.receipt.lines.map((line) => (
                <li key={line}>
                  <span>{line}</span>
                  <i />
                  <b>{c.receipt.free}</b>
                </li>
              ))}
            </ul>
            <span className="stamp">{c.receipt.stamp}</span>
            <div className="tot">
              <span>{c.receipt.total}</span>
              <b>{c.receipt.totalValue}</b>
            </div>
            <div className="r-foot">{c.receipt.foot}</div>
          </div>
        </div>
      </header>

      <main>
        <div className="band navy" id="day">
          <div className="wrap">
            <span className="eyebrow">{c.day.eyebrow}</span>
            <h2>{c.day.h2}</h2>
            <p className="lead">{c.day.lead}</p>
            <ol className="timeline">
              {c.day.slips.map((s) => (
                <li key={s.id} id={s.id}>
                  <article className="slip">
                    <i className="zz" />
                    <span className="no" aria-hidden="true">{s.no}</span>
                    <span className="note">{s.note}</span>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <div className="shots">
                      {s.shots.map((shot) => (
                        <figure key={shot.file} style={{ margin: 0 }}>
                          <Shot c={c} shot={shot} crop={shot.crop} />
                          <figcaption>{shot.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="band light" id="safe">
          <div className="wrap b-two">
            <div>
              <span className="eyebrow">{c.safe.eyebrow}</span>
              <h2>{c.safe.h2}</h2>
              <p className="lead">{c.safe.lead}</p>
              <ul className="safe-list">
                {c.safe.items.map((i) => (
                  <li key={i.h}>
                    <h3>{i.h}</h3>
                    <p>{i.p}</p>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="shot" style={{ marginBlockStart: 60, maxInlineSize: c.safe.shot.w }}>
              <Image
                src={`/shots/${c.locale}/${c.safe.shot.file}.webp`}
                alt={c.safe.shot.alt}
                width={c.safe.shot.w}
                height={c.safe.shot.h}
                loading="lazy"
                unoptimized
              />
              <figcaption className="mini" style={{ padding: '10px 14px' }}>{c.safe.shot.caption}</figcaption>
            </figure>
          </div>
        </div>

        <div className="band white" id="os">
          <div className="wrap">
            <span className="eyebrow">{c.os.eyebrow}</span>
            <h2>{c.os.h2}</h2>
            <p className="lead" style={{ marginBlockEnd: 22 }}>{c.os.lead}</p>
            <div className="chips">
              {c.os.chips.map((chip) => (
                <span key={chip.text} className="chip" lang={chip.lang}>{chip.text}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="band warm" id="free">
          <div className="wrap">
            <span className="eyebrow">{c.free.eyebrow}</span>
            <div className="free-big">
              <Marker className="highlight">{c.free.mark}</Marker>
              {c.free.rest}
            </div>
            <p className="lead">{c.free.lead}</p>
            <p className="lead" style={{ marginBlockStart: 14, fontWeight: 700, color: 'var(--cover)' }}>{c.free.strong}</p>
          </div>
        </div>

        <div className="band light">
          <div className="wrap">
            <section id="download" aria-labelledby="h-dl">
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id="h-dl">{d.h2}</h2>
              <p className="lead">{fill(d.lead)}</p>
              <div className="dl-grid" style={{ marginBlockStart: 28 }}>
                <article className="dl-card">
                  <h3>{d.windows.h}</h3>
                  <p className="sub">{d.windows.sub}</p>
                  <dl className="card-kv" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(110px,1fr))' }}>
                    <div className="kv"><dt>{d.version}</dt><dd>{release.version}</dd></div>
                    <div className="kv"><dt>{d.size}</dt><dd>{mb(files.windows.sizeBytes, c.locale)}</dd></div>
                    {release.date ? <div className="kv"><dt>{d.date}</dt><dd>{release.date}</dd></div> : null}
                  </dl>
                  <div><Sha c={c} file={files.windows} label={d.sha} /></div>
                  <div className="btns">
                    <a className="btn-dl" href={urls.download(files.windows.name)}>
                      <span>{d.windows.btn}<br /><small>{files.windows.name}</small></span>
                    </a>
                  </div>
                </article>
                <article className="dl-card">
                  <h3>{d.linux.h}</h3>
                  <p className="sub">{d.linux.sub}</p>
                  <dl className="card-kv" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(110px,1fr))' }}>
                    <div className="kv"><dt>{d.version}</dt><dd>{release.version}</dd></div>
                    <div className="kv"><dt>.deb</dt><dd>{mb(files.deb.sizeBytes, c.locale)}</dd></div>
                    <div className="kv"><dt>AppImage</dt><dd>{mb(files.appImage.sizeBytes, c.locale)}</dd></div>
                  </dl>
                  <div>
                    <Sha c={c} file={files.deb} label={d.shaDeb} />
                    <div style={{ marginBlockStart: 8 }}><Sha c={c} file={files.appImage} label={d.shaAppImage} /></div>
                  </div>
                  <div className="btns">
                    <a className="btn-dl navy" href={urls.download(files.deb.name)}>{d.linux.deb}</a>
                    <a className="btn-dl quiet" href={urls.download(files.appImage.name)}>{d.linux.appImage}</a>
                  </div>
                </article>
              </div>
              <p style={{ marginBlockStart: 22 }}>
                <a className="notes-link" href={urls.notes}>{fill(d.notes)}</a>
                {' · '}
                <a className="notes-link" href={urls.checksums}>{d.checksums}</a>
              </p>
            </section>
          </div>
        </div>

        <div className="band warm" style={{ background: 'var(--tag-soft)' }}>
          <div className="wrap">
            <section id="smartscreen" aria-labelledby="h-sm">
              <span className="eyebrow">{c.smart.eyebrow}</span>
              <h2 id="h-sm">{c.smart.h2}</h2>
              <div className="sm-wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: '36px 56px', alignItems: 'center', marginBlockStart: 20 }}>
                <div style={{ display: 'grid', gap: 22 }}>
                  <p className="lead">{c.smart.lead}</p>
                  <ol className="steps2">
                    {c.smart.steps.map((s) => <li key={s}>{s}</li>)}
                  </ol>
                  <p className="mini">{c.smart.mini}</p>
                </div>
                <div style={{ paddingBlockEnd: 30 }}>
                  <div className="win" role="img" aria-label={c.smart.winTitle} lang={c.locale === 'ar' ? 'ar' : 'en'}>
                    <h4>{c.smart.winTitle}</h4>
                    <p>{c.smart.winBody}</p>
                    <span className="more">{c.smart.more}</span>
                    <div className="btnrow">
                      <span className="b hot">{c.smart.run}</span>
                      <span className="b">{c.smart.dont}</span>
                    </div>
                    <span className="ill">{c.smart.ill}</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="band white">
          <div className="wrap b-two">
            <div>
              <section id="req" className="req" aria-labelledby="h-rq">
                <span className="eyebrow">{c.req.eyebrow}</span>
                <h2 id="h-rq">{c.req.h2}</h2>
                <dl style={{ marginBlockStart: 18 }}>
                  {c.req.rows.map(([k, v]) => (
                    <div className="row" key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
                <p className="no">{c.req.no}</p>
              </section>
            </div>
            <div>
              <section id="faq" className="faq" aria-labelledby="h-fq">
                <span className="eyebrow">{c.faq.eyebrow}</span>
                <h2 id="h-fq" style={{ marginBlockEnd: 14 }}>{c.faq.h2}</h2>
                {c.faq.items.map(([q, a], i) => (
                  <details key={q} open={i === 0}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </section>
            </div>
          </div>
        </div>

        <div className="band light">
          <div className="wrap">
            <section id="help" aria-labelledby="h-hp">
              <span className="eyebrow">{c.help.eyebrow}</span>
              <h2 id="h-hp" style={{ marginBlockEnd: 22 }}>{c.help.h2}</h2>
              <div className="help-cards">
                <div>
                  <h3>{c.help.guideH}</h3>
                  <p>{c.help.guideP}</p>
                  <p style={{ marginBlockStart: 10 }}>
                    <a className="btn-dl navy" href={c.guideHref}>{c.help.guideBtn}</a>
                  </p>
                </div>
                <div>
                  <h3>{c.help.mailH}</h3>
                  <p>{c.help.mailP}</p>
                  <p style={{ marginBlockStart: 10 }}>
                    <a className="link-quiet" href={mailto} dir="ltr" style={{ unicodeBidi: 'isolate', fontSize: 20 }}>
                      {site.supportEmail}
                    </a>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="b-foot">
        <div className="wrap">
          <span>{c.footer.line1}<br />{c.footer.line2}</span>
          <span className="links">
            <a href={c.guideHref}>{c.footer.guide}</a>
            <a href={urls.notes}>{c.footer.notes}</a>
            <a href="#download">{c.footer.download}</a>
          </span>
        </div>
      </footer>
    </>
  );
}
