'use client';

import { useState, useSyncExternalStore } from 'react';
import type { ArtName } from '../art';
import data from '../data/whats-new.json';
import type { Content } from '../content/types';
import { Art } from './StationeryArt';

type Props = { brand: string; locale: Content['locale']; t: Content['whatsNew'] };

const total = data.versions.flatMap((v) => v.entries);
const none = { kind: '', area: '', version: '' };
const AREA_ART: Record<string, ArtName> = {
  sales: 'till',
  shifts: 'drawer',
  products: 'stock',
  stock: 'scanner',
  purchases: 'buy',
  customers: 'book',
  reports: 'numbers',
  backup: 'copies',
  users: 'staff',
  settings: 'settings',
  program: 'pc',
};

/** A change is written as "name: what it does", or its first clause is its name. */
function parts(text: string) {
  const [, name = '', body = ''] = text.match(/^([^(]{4,89}?): (.+)$/s) ?? text.match(/^([^(]{20,110}?)[،؛,;.] (.+)$/s) ?? [];

  return name ? { name, body: body.charAt(0).toUpperCase() + body.slice(1) } : { name: '', body: text };
}

export function ReleaseList({ brand, locale, t }: Props) {
  // Without JS the filters stay hidden and the full list shows.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [filter, setFilter] = useState(none);

  // Latin digits in both languages, like the versions.
  const day = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  const label = (list: typeof data.kinds, key: string) => list.find((i) => i.key === key)?.[locale] ?? key;
  const isShown = (e: (typeof total)[number]) => (!filter.kind || e.kind === filter.kind) && (!filter.area || e.area === filter.area);
  const count = (field: 'kind' | 'area', key: string) => total.filter((e) => !key || e[field] === key).length;

  const versions = data.versions
    .filter((v) => !filter.version || v.version === filter.version)
    .map((v) => ({
      ...v,
      areas: data.areas
        .map((a) => ({ ...a, entries: v.entries.filter((e) => e.area === a.key && isShown(e)) }))
        .filter((a) => a.entries.length),
    }))
    .filter((v) => v.areas.length);
  const shown = versions.flatMap((v) => v.areas.flatMap((a) => a.entries)).length;

  return (
    <div className="wn-layout">
      <div className="wn-side" role="group" aria-label={t.area} data-pending={ready ? undefined : ''}>
        <h2>{t.area}</h2>
        {[{ key: '', [locale]: t.all }, ...data.areas].map((a) => {
          const changes = count('area', a.key);

          return changes === 0 ? null : (
            <button key={a.key} type="button" aria-pressed={filter.area === a.key} onClick={() => setFilter({ ...filter, area: a.key })}>
              <Art name={AREA_ART[a.key] ?? 'system'} />
              <span>{a[locale]}</span>
              <b>{changes}</b>
            </button>
          );
        })}
      </div>

      <div className="wn-main">
        <div className="wn-bar" role="group" aria-label={t.filters} data-pending={ready ? undefined : ''}>
          {[{ key: '', [locale]: t.all }, ...data.kinds].map((k) => (
            <button
              key={k.key}
              type="button"
              className="wn-chip"
              data-kind={k.key || undefined}
              aria-pressed={filter.kind === k.key}
              onClick={() => setFilter({ ...filter, kind: k.key })}
            >
              {k[locale]} <b>{count('kind', k.key)}</b>
            </button>
          ))}
          {data.versions.length > 1 ? (
            <label className="wn-select">
              {t.version}
              <select value={filter.version} onChange={(e) => setFilter({ ...filter, version: e.target.value })}>
                <option value="">{t.all}</option>
                {data.versions.map((v) => <option key={v.version} value={v.version}>{v.version}</option>)}
              </select>
            </label>
          ) : null}
        </div>
        <p className="sr-only" role="status">{t.changes.replace('{n}', String(shown))}</p>

        {versions.map((v) => (
          <article className="wn-version" key={v.version} id={`v${v.version}`}>
            <header>
              <h2>{brand} <bdi dir="ltr">{v.version}</bdi></h2>
              <time dateTime={v.date}>{day.format(new Date(v.date))}</time>
            </header>
            {v.areas.map((a) => (
              <section key={a.key}>
                <h3><Art name={AREA_ART[a.key] ?? 'numbers'} />{a[locale]}</h3>
                <ul>
                  {a.entries.map((e) => {
                    const { name, body } = parts(e[locale]);

                    return (
                      <li key={e.en}>
                        <h4>
                          {name || body}
                          {e.kind === 'feature' ? null : <span className="wn-kind" data-kind={e.kind}>{label(data.kinds, e.kind)}</span>}
                        </h4>
                        {name ? <p>{body}</p> : null}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </article>
        ))}

        {shown === 0 ? (
          <div className="wn-empty">
            <h2>{t.emptyTitle}</h2>
            <p>
              {filter.kind && filter.area && !filter.version
                ? t.emptyKindArea.replace('{kind}', label(data.kinds, filter.kind)).replace('{area}', label(data.areas, filter.area))
                : t.emptyOther}
            </p>
            <button type="button" className="wn-clear" onClick={() => setFilter(none)}>{t.clear}</button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
