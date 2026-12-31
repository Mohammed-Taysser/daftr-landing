'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import type { Content } from '../content/types';
import { DayScene } from './DayScene';
import { Art, Pencil } from './StationeryArt';

const STAY_MS = 8000;

function scrollToSlip(row: HTMLElement | null, index: number, behavior: ScrollBehavior = 'auto') {
  const slip = row?.children[index] as HTMLElement | undefined;
  const first = row?.children[0] as HTMLElement | undefined;

  // Offsets run below zero in Arabic, and so does the scroll.
  if (slip && first) row?.scrollTo({ left: slip.offsetLeft - first.offsetLeft, behavior });
}

// The day along a ruler. The slips are a row that scrolls and snaps by itself, so a finger, a
// trackpad and a page without JavaScript all work; the script adds the stops, the pencil and the keys.
export function DaySlider({ c }: { c: Content }) {
  const { day, locale, dir, guideHref: guide } = c;
  const track = useRef<HTMLOListElement>(null);
  const slider = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHeld, setIsHeld] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const last = day.slips.length - 1;

  useEffect(() => {
    const row = track.current;

    if (!row) return;

    const slips = [...row.children];
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setOpen(slips.indexOf(entry.target));
      },
      { root: row, threshold: 0.6 },
    );

    for (const slip of slips) watch.observe(slip);

    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!slider.current) return;

    const watch = new IntersectionObserver(([entry]) => setIsInView(entry?.isIntersecting ?? false), { threshold: 0.5 });

    watch.observe(slider.current);

    return () => watch.disconnect();
  }, []);

  // Each stop stays long enough to be read. Under the pointer, a finger or the keyboard it waits.
  useEffect(() => {
    if (!isPlaying || isHeld || !isInView || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const turn = setTimeout(() => {
      if (open === last) scrollToSlip(track.current, 0, 'instant');
      else scrollToSlip(track.current, open + 1);
    }, STAY_MS);

    return () => clearTimeout(turn);
  }, [open, last, isPlaying, isHeld, isInView]);

  const pick = (index: number) => scrollToSlip(track.current, index);

  return (
    <div
      ref={slider}
      className="day-slider"
      role="group"
      aria-label={day.h2}
      style={{ '--open': open, '--stops': day.slips.length } as CSSProperties}
      onPointerEnter={() => setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      onFocus={(event) => setIsHeld(event.target.matches(':focus-visible'))}
      onBlur={() => setIsHeld(false)}
    >
      <div
        className="stops"
        onKeyDown={(event) => {
          const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
          const back = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';

          if (event.key !== forward && event.key !== back) return;

          const next = Math.min(last, Math.max(0, open + (event.key === forward ? 1 : -1)));

          event.preventDefault();
          pick(next);
          event.currentTarget.querySelectorAll('button')[next]?.focus();
        }}
      >
        {day.slips.map((slip, i) => (
          <button key={slip.id} type="button" aria-label={slip.title} aria-current={i === open ? 'step' : undefined} onClick={() => pick(i)}>
            <Art name={slip.icon} />
            <span>{slip.short}</span>
          </button>
        ))}
      </div>
      <div className="ruler" aria-hidden="true">
        {day.slips.map((slip) => (
          <span key={slip.id}>{slip.no}</span>
        ))}
        <Pencil />
      </div>
      <ol className="slips" ref={track} tabIndex={0} aria-label={day.eyebrow}>
        {day.slips.map((slip, i) => (
          <li key={slip.id} id={slip.id} data-open={i === open ? '' : undefined}>
            <article className="slip">
              <span className="note">{slip.note}</span>
              <div>
                <Art name={slip.icon} />
                <h3>{slip.title}</h3>
                <p>{slip.body}</p>
              </div>
              <figure>
                <DayScene icon={slip.icon} words={day.scenes} locale={locale} />
                <figcaption>
                  <a href={guide.replace('index', slip.guide)} tabIndex={i === open ? undefined : -1}>{day.real}</a>
                </figcaption>
              </figure>
              <i className="zz" />
            </article>
          </li>
        ))}
      </ol>
      <div className="day-turn">
        <button type="button" disabled={open === 0} onClick={() => pick(open - 1)}>{day.before}</button>
        <button className="day-play" type="button" aria-label={isPlaying ? day.pause : day.play} onClick={() => setIsPlaying(!isPlaying)}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d={isPlaying ? 'M8 5v14M16 5v14' : 'M8 5l11 7-11 7z'} />
          </svg>
        </button>
        <button type="button" disabled={open === last} onClick={() => pick(open + 1)}>{day.next}</button>
      </div>
    </div>
  );
}
