'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { release, urls, type ReleaseFile } from '../release';
import type { Content } from '../content/types';
import { CopyButton } from './CopyButton';
import { ShareButton } from './ShareButton';

// Latin digits in both languages, like the version beside them.
const mb = (bytes: number | null, locale: Content['locale']) =>
  bytes === null ? '—' : `${Math.round(bytes / 1_048_576)} ${locale === 'ar' ? 'ميجابايت' : 'MB'}`;

const listed = (...files: (ReleaseFile | undefined)[]) => files.filter((file) => file !== undefined);

/** Keeps `.exe` and `.deb` in one piece inside Arabic, the dot included. */
function Extensions({ children }: { children: string }) {
  return children.split(/(\.exe|\.deb)/).map((part, i) => (i % 2 ? <bdi key={i} dir="ltr">{part}</bdi> : part));
}

function Verify({ c, files }: { c: Content; files: ReleaseFile[] }) {
  return (
    <details className="verify">
      <summary>{c.download.verify}</summary>
      {files.map(({ name, sha256 }) => (
        <div key={name}>
          <span className="mini"><bdi dir="ltr">{name}</bdi></span>
          <div className="sha">
            <code>{sha256 ?? c.download.pending}</code>
            {sha256 ? <CopyButton text={sha256} label={c.download.copy} done={c.download.copied} /> : null}
          </div>
        </div>
      ))}
    </details>
  );
}

/** For a PC that already has Daftr; a release with no update file shows nothing. */
function Update({ c, file }: { c: Content; file: ReleaseFile | undefined }) {
  if (!file) return null;
  const { title, btn, steps } = c.download.update;

  return (
    <details className="verify update">
      <summary>{title}</summary>
      <div>
        <a className="btn-dl quiet" href={urls.download(file.name)}>
          {btn}
          <small>{mb(file.sizeBytes, c.locale)}</small>
        </a>
        <ol className="after">
          {steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </div>
    </details>
  );
}

function Panel({ os, title, sub, children }: { os: 'windows' | 'linux'; title: string; sub: string; children: ReactNode }) {
  return (
    <div className={`os-panel for-${os}`}>
      <h3>{title}</h3>
      <p className="sub"><Extensions>{sub}</Extensions></p>
      {children}
    </div>
  );
}

// Two radio buttons and a style sheet do the switching, so it works without JavaScript; the script
// only turns to Linux for a visitor on Linux.
export function Download({ c }: { c: Content }) {
  const linux = useRef<HTMLInputElement>(null);
  const d = c.download;
  const { files } = release;
  const command = `sudo apt install ./${files.deb.name}`;

  useEffect(() => {
    if (linux.current && /linux/i.test(navigator.userAgent) && !/android/i.test(navigator.userAgent)) linux.current.checked = true;
  }, []);

  return (
    <>
      <div className="ticket">
        <input className="sr-only" type="radio" name="os" id="os-windows" defaultChecked />
        <input className="sr-only" type="radio" name="os" id="os-linux" ref={linux} />
        <div className="ticket-main">
          <div className="os-tabs">
            <label htmlFor="os-windows">{d.windows.h}</label>
            <label htmlFor="os-linux">{d.linux.h}</label>
          </div>
          <Panel os="windows" title={d.windows.title} sub={d.windows.sub}>
            <a className="btn-dl" href={urls.download(files.windows.name)}>
              {d.windows.btn}
              <small>{mb(files.windows.sizeBytes, c.locale)}</small>
            </a>
            <ol className="after">
              <li>{d.windows.steps[0]}</li>
              <li>{d.windows.steps[1]} <a href="#smartscreen">{d.windows.see}</a></li>
              <li>{d.start}</li>
            </ol>
            <Update c={c} file={files.windowsUpdate} />
            <Verify c={c} files={listed(files.windows, files.windowsUpdate)} />
          </Panel>
          <Panel os="linux" title={d.linux.title} sub={d.linux.sub}>
            <a className="btn-dl" href={urls.download(files.deb.name)}>
              <span><Extensions>{d.linux.deb}</Extensions></span>
              <small>{mb(files.deb.sizeBytes, c.locale)}</small>
            </a>
            <ol className="after">
              <li>{d.linux.steps[0]}</li>
              <li>
                {d.linux.steps[1]}
                <div className="sha">
                  <code>{command}</code>
                  <CopyButton text={command} label={d.copy} done={d.copied} />
                </div>
              </li>
              <li>{d.start}</li>
            </ol>
            {files.appImage ? (
              <p className="mini">
                {d.linux.other} <a href={urls.download(files.appImage.name)}>{d.linux.appImage}</a> ({mb(files.appImage.sizeBytes, c.locale)})
              </p>
            ) : null}
            <Update c={c} file={files.debUpdate} />
            <Verify c={c} files={listed(files.deb, files.appImage, files.debUpdate)} />
          </Panel>
        </div>
        <aside className="ticket-stub" aria-label={d.stub}>
          <dl>
            <div><dt>{d.version}</dt><dd>{release.version}</dd></div>
            {release.date ? <div><dt>{d.date}</dt><dd><bdi dir="ltr">{release.date}</bdi></dd></div> : null}
            <div><dt>{d.account}</dt><dd>{d.none}</dd></div>
            <div><dt>{d.internet}</dt><dd>{d.once}</dd></div>
          </dl>
          <p className="ticket-total"><span>{c.receipt.total}</span><b>{c.receipt.totalValue}</b></p>
          <a className="notes-link" href={c.whatsNewHref}>{d.notes.replaceAll('{v}', release.version)}</a>
          <a className="notes-link" href={urls.checksums}>{d.checksums}</a>
        </aside>
      </div>
      <p className="on-phone">
        <span>{d.phone}</span>
        <ShareButton title={c.title} path={`${c.home}#download`} label={d.share} done={d.copied} />
      </p>
    </>
  );
}
