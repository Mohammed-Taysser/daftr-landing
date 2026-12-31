import { ART, type ArtName } from '../art';

/** One of Daftr's drawings (src/art.ts). */
export function Art({ name }: { name: ArtName }) {
  return <svg className={`art art-${name}`} viewBox="0 0 48 48" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART[name].join('') }} />;
}

/** The pencil that points at the open stop. */
export function Pencil() {
  return (
    <svg className="pencil" viewBox="0 0 24 60" width="24" height="60" aria-hidden="true">
      <path className="pencil-wood" d="M12 1 5 15h14z" />
      <path className="pencil-lead" d="M12 1 9.5 6h5z" />
      <path className="pencil-body" d="M5 15h14v34H5z" />
      <path className="pencil-edge" d="M9.7 15v34M14.3 15v34" />
      <path className="pencil-band" d="M5 46h14v5H5z" />
      <path className="pencil-rubber" d="M5 51h14v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
    </svg>
  );
}

/** The program's name on its keys, pressed one after the other. */
export function Keycaps({ letters }: { letters: readonly string[] }) {
  return (
    <span className="keycaps" aria-hidden="true">
      {letters.map((letter, i) => (
        <kbd key={letter} style={{ animationDelay: `${300 + i * 170}ms` }}>{letter}</kbd>
      ))}
    </span>
  );
}

/** A shelf price tag on its string, with the real price. */
export function PriceTag({ price, word }: { price: string; word: string }) {
  return (
    <svg className="price-tag" viewBox="0 0 240 262" aria-hidden="true">
      <g className="tag-behind">
        <path d="M120 0V70" stroke="var(--art-green)" strokeWidth="4" />
        <path d="M112 62a12 12 0 0 1 16 0l46 38a14 14 0 0 1 5 11v116a14 14 0 0 1-14 14H75a14 14 0 0 1-14-14V111a14 14 0 0 1 5-11z" fill="var(--art-green)" />
      </g>
      <path d="M120 0V84" stroke="var(--art-gold-deep)" strokeWidth="4" />
      <path d="M111 58a14 14 0 0 1 18 0l52 41a16 16 0 0 1 6 12v124a16 16 0 0 1-16 16H69a16 16 0 0 1-16-16V111a16 16 0 0 1 6-12z" fill="var(--art-gold)" />
      <circle cx="120" cy="88" r="11" fill="var(--art-paper)" />
      <circle cx="120" cy="88" r="5" fill="var(--art-gold-deep)" />
      <rect x="65" y="114" width="110" height="125" rx="9" fill="var(--art-paper)" />
      <text className="tag-price" x="120" y="163" textAnchor="middle">{price}</text>
      <text className="tag-word" x="120" y="188" textAnchor="middle">{word}</text>
      <path d="M80 202v24M90 202v24M103 202v24M116 202v24M126 202v24M139 202v24M150 202v24M160 202v24" stroke="var(--art-navy)" strokeWidth="4" />
      <path d="M85 202v24M109 202v24M132 202v24M155 202v24" stroke="var(--art-navy)" strokeWidth="2" />
    </svg>
  );
}
