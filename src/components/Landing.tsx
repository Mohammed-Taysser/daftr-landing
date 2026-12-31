import Image from 'next/image';
import type { ReactNode } from 'react';
import { release, urls } from '../release';
import { site } from '../site';
import type { Content } from '../content/types';
import { Footer, TopBar } from './Chrome';
import { DaySlider } from './DaySlider';
import { Download } from './Download';
import { HeroPaper } from './HeroPaper';
import { Marker } from './oh';
import { Seen } from './Seen';
import { Art, Face, PriceTag } from './StationeryArt';

const SAFE_ART = ['pc', 'copies', 'key', 'lock'] as const;
const REQ_ART = ['system', 'cpu', 'memory', 'disk', 'screen', 'scanner'] as const;

const fill = (s: string) => s.replaceAll('{v}', release.version);
function Ltr({ children }: { children: ReactNode }) {
  return <bdi dir="ltr">{children}</bdi>;
}

export function Landing({ c }: { c: Content }) {
  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(fill(c.help.hello))}`;
  const mailto = `mailto:${site.supportEmail}?subject=${encodeURIComponent(fill(c.help.hello))}`;
  const d = c.download;

  const home = new URL(c.home, site.url).href;
  // Only what the page says too. No ratings: there are none to give.
  const facts = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: c.brand,
        alternateName: c.locale === 'ar' ? 'Daftr' : 'دفتر',
        url: home,
        inLanguage: c.lang,
      },
      {
        '@type': 'SoftwareApplication',
        name: c.brand,
        alternateName: c.locale === 'ar' ? 'Daftr' : 'دفتر',
        description: c.description,
        url: home,
        image: new URL('/icon-256.png', site.url).href,
        screenshot: new URL(`/shots/${c.locale}/${c.safe.shot.file}.webp`, site.url).href,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Windows 10, Windows 11, Ubuntu 22.04, Ubuntu 24.04, Linux Mint 21, Linux Mint 22',
        softwareVersion: release.version,
        ...(release.date ? { datePublished: release.date } : {}),
        downloadUrl: urls.download(release.files.windows.name),
        inLanguage: ['ar', 'en'],
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'EGP' },
      },
      {
        '@type': 'FAQPage',
        inLanguage: c.lang,
        mainEntity: c.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts).replaceAll('<', '\\u003c') }} />
      <header className="home-head">
        <HeroPaper />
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
                {release.files.appImage ? (
                  <>
                    {c.hero.linuxLine[1]}
                    <Ltr>AppImage</Ltr>
                  </>
                ) : null}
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
            <DaySlider c={c} />
          </div>
        </div>

        <div className="band white" id="safe">
          <Seen className="wrap">
            <span className="eyebrow">{c.safe.eyebrow}</span>
            <h2>{c.safe.h2}</h2>
            <p className="lead">{c.safe.lead}</p>
            <div className="safe-row">
              <figure className="monitor">
                <span className="note">{c.safe.note}</span>
                <input className="sr-only" type="radio" name="tongue" id="tongue-ar" defaultChecked={c.locale === 'ar'} />
                <input className="sr-only" type="radio" name="tongue" id="tongue-en" defaultChecked={c.locale === 'en'} />
                <div className="monitor-screen">
                  {(['ar', 'en'] as const).map((tongue) => (
                    <Image
                      key={tongue}
                      className={`in-${tongue}`}
                      src={`/shots/${tongue}/${c.safe.shot.file}.webp`}
                      alt={tongue === c.locale ? c.safe.shot.alt : c.safe.other}
                      width={c.safe.shot.w}
                      height={c.safe.shot.h}
                      loading="lazy"
                      unoptimized
                    />
                  ))}
                </div>
                <i className="monitor-foot" />
                <figcaption>
                  <span className="os-tabs tongues">
                    <label htmlFor="tongue-ar" lang="ar">العربية</label>
                    <label htmlFor="tongue-en" lang="en">English</label>
                  </span>
                  <span className="mini">{c.safe.languages}</span>
                </figcaption>
              </figure>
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
              <Download c={c} />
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
          <Seen className="wrap">
            <section id="req" aria-labelledby="h-rq">
              <span className="eyebrow">{c.req.eyebrow}</span>
              <h2 id="h-rq">{c.req.h2}</h2>
              <p className="lead">{c.req.lead}</p>
              <dl className="specs">
                {c.req.rows.map(({ what, value, note }, n) => (
                  <div key={what}>
                    <Art name={REQ_ART[n % REQ_ART.length]!} />
                    <dt>{what}</dt>
                    <dd><b>{value}</b>{note}</dd>
                  </div>
                ))}
              </dl>
              <p className="not-for">{c.req.no}</p>
            </section>
          </Seen>
        </div>

        <div className="band warm">
          <Seen className="wrap">
            <section id="faq" className="chat" aria-labelledby="h-fq">
              <div className="chat-head">
                <Art name="question" />
                <span className="eyebrow">{c.faq.eyebrow}</span>
                <h2 id="h-fq">{c.faq.h2}</h2>
                <p>{c.faq.lead}</p>
                <a className="link-quiet" href="#help">{c.faq.ask}</a>
              </div>
              <div className="chat-talk">
                {c.faq.items.map(([q, a], i) => (
                  <details key={q} name="faq" open={i === 0}>
                    <summary><Face n={i} /><span>{q}</span></summary>
                    <div className="answer">
                      <p>{a}</p>
                      <Image src="/icon.svg" alt="" width={44} height={44} unoptimized />
                    </div>
                  </details>
                ))}
              </div>
            </section>
          </Seen>
        </div>

        <div className="band light">
          <Seen className="wrap">
            <section id="help" aria-labelledby="h-hp">
              <span className="eyebrow">{c.help.eyebrow}</span>
              <h2 id="h-hp" style={{ marginBlockEnd: 22 }}>{c.help.h2}</h2>
              <div className="help-desk">
                <div className="help-guide">
                  <Art name="book" />
                  <h3>{c.help.guideH}</h3>
                  <p>{c.help.guideP}</p>
                  <ul>
                    {c.help.quick.map(({ page, label }) => (
                      <li key={page}><a href={`${c.guideHref}${page}.html`}>{label}</a></li>
                    ))}
                  </ul>
                  <a className="btn-dl" href={c.guideHref}>{c.help.guideBtn}</a>
                </div>
                <div className="help-write">
                  <Art name="mail" />
                  <h3>{c.help.mailH}</h3>
                  <p>{c.help.mailP}</p>
                  <p className="ready">{c.help.ready}</p>
                  <ul>
                    {c.help.have.map((thing) => <li key={thing}>{thing}</li>)}
                  </ul>
                  <div className="help-ways">
                    <a className="btn-dl whatsapp" href={whatsapp}>
                      <span>{c.help.whatsapp}<small dir="ltr">{site.whatsapp.replace(/^2(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3')}</small></span>
                    </a>
                    <a className="btn-dl quiet" href={mailto}>
                      <span>{c.help.mailBtn}<small dir="ltr">{site.supportEmail}</small></span>
                    </a>
                  </div>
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
