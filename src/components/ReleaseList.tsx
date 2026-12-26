'use client';

import { useState, useSyncExternalStore } from 'react';
import data from '../data/whats-new.json';
import type { Content } from '../content/types';

type Props = { brand: string; locale: Content['locale']; t: Content['whatsNew'] };

const total = data.versions.flatMap((v) => v.entries);
const none = { kind: '', area: '', version: '' };

export function ReleaseList({ brand, locale, t }: Props) {
  // Without JS the filters stay hidden and the full list shows.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [filter, setFilter] = useState(none);

  const tag = locale === 'ar' ? 'ar-EG' : 'en-GB';
  const num = new Intl.NumberFormat(tag);
  const day = new Intl.DateTimeFormat(tag, { dateStyle: 'long', timeZone: 'UTC' });
  const label = (list: typeof data.kinds, key: string) => list.find((i) => i.key === key)?.[locale] ?? key;

  const versions = data.versions
    .filter((v) => !filter.version || v.version === filter.version)
    .map((v) => ({
      ...v,
      groups: data.kinds
        .map((k) => ({
          ...k,
          entries: v.entries.filter(
            (e) => e.kind === k.key && (!filter.kind || e.kind === filter.kind) && (!filter.area || e.area === filter.area),
          ),
        }))
        .filter((g) => g.entries.length),
    }))
    .filter((v) => v.groups.length);
  const shown = versions.flatMap((v) => v.groups.flatMap((g) => g.entries)).length;

  return (
    <>
      <div className="wn-bar" role="group" aria-label={t.filters} data-pending={ready ? undefined : ''}>
        {[{ key: '', [locale]: t.all }, ...data.kinds].map((k) => (
          <button
            key={k.key}
            type="button"
            className="wn-chip"
            aria-pressed={filter.kind === k.key}
            onClick={() => setFilter({ ...filter, kind: k.key })}
          >
            {k[locale]} {num.format(total.filter((e) => !k.key || e.kind === k.key).length)}
          </button>
        ))}
        <label className="wn-select">
          {t.area}
          <select value={filter.area} onChange={(e) => setFilter({ ...filter, area: e.target.value })}>
            <option value="">{t.all}</option>
            {data.areas.map((a) => <option key={a.key} value={a.key}>{a[locale]}</option>)}
          </select>
        </label>
        <label className="wn-select">
          {t.version}
          <select value={filter.version} onChange={(e) => setFilter({ ...filter, version: e.target.value })}>
            <option value="">{t.all}</option>
            {data.versions.map((v) => <option key={v.version} value={v.version}>{v.version}</option>)}
          </select>
        </label>
      </div>
      <p className="sr-only" role="status">{t.changes.replace('{n}', num.format(shown))}</p>

      {versions.map((v) => (
        <article className="wn-slip" key={v.version}>
          <div className="wn-head">
            <h2>{brand} <bdi dir="ltr">{v.version}</bdi></h2>
            <time dateTime={v.date}>{day.format(new Date(v.date))}</time>
          </div>
          {v.groups.map((g) => (
            <div className="wn-group" key={g.key}>
              <h3><span className="wn-kind" data-kind={g.key}>{g[locale]}</span></h3>
              <ul>
                {g.entries.map((e) => (
                  <li key={e.en}>
                    <p>{e[locale]}</p>
                    <span className="wn-area">{label(data.areas, e.area)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="wn-total">
            {v.groups.map((g) => <span key={g.key}>{g[locale]} <b>{num.format(g.entries.length)}</b></span>)}
          </p>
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
    </>
  );
}
