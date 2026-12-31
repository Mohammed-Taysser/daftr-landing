import type { ReactNode } from 'react';
import type { SlipIcon } from '../art';
import type { Content } from '../content/types';

type Props = { icon: SlipIcon; words: Content['day']['scenes']; locale: Content['locale'] };

// Each stop of the day as a simple picture of what the program does there, with figures made up for
// the example. The real screens are in the guide, one link away. No drawing from src/art.ts here:
// the stop and the slip already show one.
export function DayScene({ icon, words: w, locale }: Props) {
  const number = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en', { minimumFractionDigits: 2 });
  const whole = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en');
  const money = (value: number) => (
    <span className="money">
      {number.format(value)} <small>{w.currency}</small>
    </span>
  );
  const scenes: Record<SlipIcon, ReactNode> = {
    till: (
      <div className="card bill">
        <div className="scanned"><i className="barcode" /><em /></div>
        <p><span>{w.notebook}</span>{money(30)}</p>
        <p><span>{w.pen}</span>{money(5)}</p>
        <div className="sums">
          <span>{w.till.total}<b>{number.format(35)}</b></span>
          <span>{w.till.paid}<b>{number.format(100)}</b></span>
          <span className="change">{w.till.change}<b>{number.format(65)}</b></span>
        </div>
      </div>
    ),
    receipt: (
      <>
        <div className="paper">
          <b>{w.receipt.shop}</b>
          <small><bdi dir="ltr">2026-000418</bdi></small>
          <p><span>{w.notebook}</span>{number.format(30)}</p>
          <p><span>{w.pen}</span>{number.format(5)}</p>
          <p className="sum"><span>{w.till.total}</span>{money(35)}</p>
          <i className="barcode" />
        </div>
        <div className="labels">
          {[w.notebook, w.pen, w.stock.ruler].map((name, i) => (
            <div className="label" key={name}>
              <span>{name}</span>
              <b>{number.format([30, 5, 12][i] ?? 0)}</b>
              <i className="barcode" />
            </div>
          ))}
        </div>
      </>
    ),
    stock: (
      <div className="card levels">
        {[
          { name: w.stock.stapler, left: 0, of: 10 },
          { name: w.stock.ruler, left: 3, of: 10 },
          { name: w.notebook, left: 46, of: 50 },
        ].map(({ name, left, of }) => (
          <div key={name} data-level={left === 0 ? 'gone' : left / of < 0.5 ? 'low' : 'fine'}>
            <span>{name}</span>
            <b>{whole.format(left)}</b>
            <i><em style={{ inlineSize: `${(left / of) * 100}%` }} /></i>
            <small>{left === 0 ? w.stock.gone : left / of < 0.5 ? w.stock.low : w.stock.fine}</small>
          </div>
        ))}
        <p className="press">{w.stock.draft}</p>
      </div>
    ),
    buy: (
      <div className="card delivery">
        <div className="head"><span>{w.buy.invoice}</span><span>{w.buy.came}</span><span>{w.buy.onShelf}</span></div>
        {[
          { name: w.notebook, came: 40, before: 6 },
          { name: w.pen, came: 100, before: 12 },
          { name: w.stock.ruler, came: 24, before: 3 },
        ].map(({ name, came, before }) => (
          <div key={name}>
            <span>{name}</span>
            <span className="came"><bdi>+{whole.format(came)}</bdi></span>
            <span className="now"><del>{whole.format(before)}</del><b>{whole.format(before + came)}</b></span>
          </div>
        ))}
        <p className="stamped">{w.buy.received}</p>
      </div>
    ),
    book: (
      <>
        <div className="missing">
          <span>{w.book.title}</span>
          <small>{w.book.absent}</small>
        </div>
        <ol className="promise">
          <li><b>{w.book.asked}</b><span>{w.book.deposit} {money(50)}</span></li>
          <li><b>{w.book.day}</b><span>{w.book.today}</span></li>
          <li><b>{w.book.call}</b><span>{w.book.came}</span></li>
        </ol>
      </>
    ),
    drawer: (
      <div className="card count">
        {[
          { note: 200, times: 4 },
          { note: 100, times: 3 },
          { note: 50, times: 3 },
        ].map(({ note, times }) => (
          <div key={note}>
            <span className="banknote" data-note={note}>{whole.format(note)}</span>
            <span>× {whole.format(times)}</span>
            {money(note * times)}
          </div>
        ))}
        <p className="agree">
          <span>{w.drawer.counted}<b>{number.format(1250)}</b></span>
          <i>=</i>
          <span>{w.drawer.expected}<b>{number.format(1250)}</b></span>
        </p>
        <p className="verdict">{w.drawer.match}</p>
      </div>
    ),
    numbers: (
      <>
        <div className="card chart">
          <b>{w.numbers.week}</b>
          <div>{[38, 55, 46, 72, 64, 92, 80].map((h, i) => <i key={i} style={{ blockSize: `${h}%` }} />)}</div>
        </div>
        <div className="card lines">
          <b>{w.numbers.best}</b>
          <p><span>{w.notebook}</span><span>{whole.format(128)}</span></p>
          <p><span>{w.pen}</span><span>{whole.format(96)}</span></p>
          <p className="still"><span>{w.stock.stapler}</span><span>{w.numbers.still}</span></p>
        </div>
      </>
    ),
  };

  return <div className="scene" data-scene={icon} aria-hidden="true">{scenes[icon]}</div>;
}
