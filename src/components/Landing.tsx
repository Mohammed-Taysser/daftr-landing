import Image from 'next/image';
import type { ReactNode } from 'react';
import { release, urls, type ReleaseFile } from '../release';
import { site } from '../site';
import type { Content } from '../content/types';
import { CopyButton } from './CopyButton';
import { Footer, TopBar } from './Chrome';
import { DaySlider } from './DaySlider';
import { Marker } from './oh';
import { Seen } from './Seen';
import { Art, Keycaps, PriceTag } from './StationeryArt';

const SAFE_ART = ['pc', 'copies', 'key', 'lock'] as const;
const REQ_ART = ['system', 'cpu', 'memory', 'disk', 'screen', 'scanner'] as const;
const KEYS = { ar: ['د', 'ف', 'ت', 'ر'], en: ['D', 'a', 'f', 't', 'r'] };

const fill = (s: string) => s.replaceAll('{v}', release.version);
// Latin digits in both languages, like the version beside it.
const mb = (bytes: number | null, locale: 'ar' | 'en') =>
  bytes === null ? '—' : `${Math.round(bytes / 1_048_576)} ${locale === 'ar' ? 'ميجابايت' : 'MB'}`;

function Ltr({ children }: { children: ReactNode }) {
  return <bdi dir="ltr">{children}</bdi>;
}

/** Keeps `.exe` and `.deb` in one piece inside Arabic, the dot included. */
function Extensions({ children }: { children: string }) {
  return children.split(/(\.exe|\.deb)/).map((part, i) => (i % 2 ? <Ltr key={i}>{part}</Ltr> : part));
}

function Verify({ c, files }: { c: Content; files: ReleaseFile[] }) {
  return (
    <details className="verify">
      <summary>{c.download.verify}</summary>
      {files.map(({ name, sha256 }) => (
        <div key={name}>
          <span className="mini"><Ltr>{name}</Ltr></span>
          <div className="sha">
            <code>{sha256 ?? c.download.pending}</code>
            {sha256 ? <CopyButton text={sha256} label={c.download.copy} done={c.download.copied} /> : null}
          </div>
        </div>
      ))}
    </details>
  );
}

export function Landing({ c }: { c: Content }) {
  const { files } = release;
  const mailto = `mailto:${site.supportEmail}`;
  const d = c.download;

  return (
    <>
      <header>
        <TopBar c={c} />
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
        <div className="band light" id="day">
          <div className="wrap">
            <span className="eyebrow">{c.day.eyebrow}</span>
            <h2>{c.day.h2}</h2>
            <p className="lead">{c.day.lead}</p>
            <DaySlider day={c.day} locale={c.locale} dir={c.dir} />
          </div>
        </div>

        <div className="band white" id="safe">
          <Seen className="wrap b-two">
            <div>
              <span className="eyebrow">{c.safe.eyebrow}</span>
              <h2>{c.safe.h2}</h2>
              <p className="lead">{c.safe.lead}</p>
              <ul className="safe-list">
                {c.safe.items.map((i, n) => (
                  <li key={i.h}>
                    <Art name={SAFE_ART[n % SAFE_ART.length]!} />
                    <div>
                      <h3>{i.h}</h3>
                      <p>{i.p}</p>
                    </div>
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
          </Seen>
        </div>

        <div className="band light" id="os">
          <Seen className="wrap">
            <div className="head-row">
              <div>
                <span className="eyebrow">{c.os.eyebrow}</span>
                <h2>{c.os.h2}</h2>
                <p className="lead" style={{ marginBlockEnd: 22 }}>{c.os.lead}</p>
              </div>
              <Keycaps letters={KEYS[c.locale]} />
            </div>
            <div className="chips">
              {c.os.chips.map((chip) => (
                <span key={chip.text} className="chip" lang={chip.lang}>{chip.text}</span>
              ))}
            </div>
          </Seen>
        </div>

        <div className="band warm" id="free">
          <Seen className="wrap">
            <PriceTag price={c.receipt.totalValue.split(' ')[0]!} word={c.receipt.stamp} />
            <span className="eyebrow">{c.free.eyebrow}</span>
            <div className="free-big">
              <Marker className="highlight">{c.free.mark}</Marker>
              {c.free.rest}
            </div>
            <p className="lead">{c.free.lead}</p>
            <p className="lead" style={{ marginBlockStart: 14, fontWeight: 700, color: 'var(--cover)' }}>{c.free.strong}</p>
          </Seen>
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
                  <p className="sub"><Extensions>{d.windows.sub}</Extensions></p>
                  <div className="dl-files">
                    <div>
                      <a className="btn-dl" href={urls.download(files.windows.name)}>{d.windows.btn}</a>
                      <span className="mini">{release.version} · {mb(files.windows.sizeBytes, c.locale)}</span>
                    </div>
                  </div>
                  <Verify c={c} files={[files.windows]} />
                </article>
                <article className="dl-card">
                  <h3>{d.linux.h}</h3>
                  <p className="sub">{d.linux.sub}</p>
                  <div className="dl-files">
                    <div>
                      <a className="btn-dl navy" href={urls.download(files.deb.name)}><span><Extensions>{d.linux.deb}</Extensions></span></a>
                      <span className="mini">{release.version} · {mb(files.deb.sizeBytes, c.locale)}</span>
                    </div>
                    <div>
                      <a className="btn-dl quiet" href={urls.download(files.appImage.name)}>{d.linux.appImage}</a>
                      <span className="mini">{release.version} · {mb(files.appImage.sizeBytes, c.locale)}</span>
                    </div>
                  </div>
                  <Verify c={c} files={[files.deb, files.appImage]} />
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
                <Seen className="win-side">
                  <div className="win" role="img" aria-label={c.smart.winTitle} lang={c.locale === 'ar' ? 'ar' : 'en'}>
                    <p className="win-title">{c.smart.winTitle}</p>
                    <p>{c.smart.winBody}</p>
                    <span className="more">{c.smart.more}</span>
                    <div className="btnrow">
                      <span className="b hot">{c.smart.run}</span>
                      <span className="b">{c.smart.dont}</span>
                    </div>
                    <span className="ill">{c.smart.ill}</span>
                  </div>
                </Seen>
              </div>
            </section>
          </div>
        </div>

        <div className="band white">
          <Seen className="wrap b-two">
            <div>
              <section id="req" className="req" aria-labelledby="h-rq">
                <span className="eyebrow">{c.req.eyebrow}</span>
                <h2 id="h-rq">{c.req.h2}</h2>
                <dl style={{ marginBlockStart: 18 }}>
                  {c.req.rows.map(([k, v], n) => (
                    <div className="row" key={k}><dt><Art name={REQ_ART[n % REQ_ART.length]!} />{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
                <p className="no">{c.req.no}</p>
              </section>
            </div>
            <div>
              <section id="faq" className="faq" aria-labelledby="h-fq">
                <span className="eyebrow">{c.faq.eyebrow}</span>
                <h2 id="h-fq" style={{ marginBlockEnd: 14 }}><Art name="question" />{c.faq.h2}</h2>
                {c.faq.items.map(([q, a], i) => (
                  <details key={q} open={i === 0}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </section>
            </div>
          </Seen>
        </div>

        <div className="band light">
          <Seen className="wrap">
            <section id="help" aria-labelledby="h-hp">
              <span className="eyebrow">{c.help.eyebrow}</span>
              <h2 id="h-hp" style={{ marginBlockEnd: 22 }}>{c.help.h2}</h2>
              <div className="help-cards">
                <div>
                  <Art name="book" />
                  <h3>{c.help.guideH}</h3>
                  <p>{c.help.guideP}</p>
                  <p style={{ marginBlockStart: 10 }}>
                    <a className="btn-dl navy" href={c.guideHref}>{c.help.guideBtn}</a>
                  </p>
                </div>
                <div>
                  <Art name="mail" />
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
          </Seen>
        </div>
      </main>

      <Footer c={c} />
    </>
  );
}
