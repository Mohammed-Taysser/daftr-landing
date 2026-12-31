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

// The shops' owners who ask. One friendly head, dressed five ways.
const SKIN = 'var(--art-skin)';
const DEEP = 'var(--art-skin-deep)';
const HAIR = 'var(--art-hair)';

function Head({ ears = true }: { ears?: boolean }) {
  return (
    <>
      {ears ? <path d="M13.5 33a5 5 0 1 0 3 8.5M50.5 33a5 5 0 1 1-3 8.5" fill={SKIN} /> : null}
      <path d="M32 14c11 0 17.5 7.5 17.5 18.5C49.5 45 42 53 32 53s-17.5-8-17.5-20.5C14.5 21.5 21 14 32 14z" fill={SKIN} />
      <ellipse cx="21" cy="40.5" rx="3.6" ry="2.4" fill="var(--art-blush)" />
      <ellipse cx="43" cy="40.5" rx="3.6" ry="2.4" fill="var(--art-blush)" />
      <g className="eyes" fill={HAIR}>
        <ellipse cx="25" cy="34" rx="2.3" ry="3" />
        <ellipse cx="39" cy="34" rx="2.3" ry="3" />
        <circle cx="25.9" cy="32.8" r=".8" fill="var(--art-paper)" />
        <circle cx="39.9" cy="32.8" r=".8" fill="var(--art-paper)" />
      </g>
    </>
  );
}

const Smile = () => <path d="M26.5 42.5c1 3.6 3 5 5.5 5s4.5-1.4 5.5-5z" fill="var(--art-paper)" stroke={DEEP} strokeWidth="1.4" strokeLinejoin="round" />;
const Shoulders = ({ fill }: { fill: string }) => <path d="M6 72c0-13 11-19 26-19s26 6 26 19z" fill={fill} />;
const Brows = () => <path d="M21.5 28.2c2-1.5 4.5-1.7 6.5-.8M36 27.4c2-.9 4.5-.7 6.5.8" fill="none" stroke={HAIR} strokeWidth="2" strokeLinecap="round" />;

const FACES = [
  // A thick moustache and swept hair.
  { ground: 'var(--art-sky)', face: (
    <>
      <Shoulders fill="var(--art-blue)" />
      <path d="M25 52l7 8 7-8 4 3-7 11-4-5-4 5-7-11z" fill="var(--art-paper)" />
      <Head />
      <path d="M13.5 31C11 17 19 8.5 31 8.5c3-3.5 9-3 11-.5 7 2 10 11 8.5 23-2-3-3-6-3.5-9.5-7 1.5-17 .5-22-3.5-2 6-7 8-11.5 13z" fill={HAIR} />
      <Brows />
      <path d="M32 40.5c-2-2-5.5-1.6-7.5.4-1.3 1.3-3 1.7-4.5 1.2 1.5 3.5 8 4.6 12 1.9 4 2.7 10.5 1.6 12-1.9-1.5.5-3.2.1-4.5-1.2-2-2-5.5-2.4-7.5-.4z" fill={HAIR} />
    </>
  ) },
  // A gold headscarf.
  { ground: 'var(--art-mint)', face: (
    <>
      <Shoulders fill="var(--art-green)" />
      <path d="M32 7c15 0 23 11 22 26-.5 8 1 13 4 18-6 9-15 12-26 12S12 60 6 51c3-5 4.5-10 4-18C9 18 17 7 32 7z" fill="var(--art-gold)" />
      <g transform="translate(3.2 4.5) scale(.9)"><Head ears={false} /><Smile /></g>
      <path d="M14 34c-1-14 6-22 18-22s19 8 18 22c-2-10-8-16-18-16s-16 6-18 16z" fill="var(--art-gold)" />
      <path d="M13 47c9 9 29 9 38 0l3 8c-10 9-34 9-44 0z" fill="var(--art-gold-deep)" />
    </>
  ) },
  // Round glasses and a white beard.
  { ground: 'var(--art-gold-soft)', face: (
    <>
      <Shoulders fill="var(--art-navy)" />
      <Head />
      <path d="M13.5 33c2 3 3 5 6 6 3-1 5 1.5 12.5 1.5S41.5 38 44.5 39c3-1 4-3 6-6 2 14-6 25-18.5 25S11.5 47 13.5 33z" fill="var(--art-paper)" />
      <path d="M13 29c-1-8 2-13 6-15-1 5-2 10-6 15zM51 29c1-8-2-13-6-15 1 5 2 10 6 15z" fill="var(--art-paper)" />
      <path d="M27.5 45.5q4.5 3.5 9 0" fill="none" stroke={DEEP} strokeWidth="2.2" strokeLinecap="round" />
      <g fill="none" stroke="var(--art-navy)" strokeWidth="2.2"><circle cx="25" cy="33.5" r="6.3" /><circle cx="39" cy="33.5" r="6.3" /><path d="M31.3 32.5q.7-.6 1.4 0" /></g>
    </>
  ) },
  // A blue headscarf over a navy band.
  { ground: 'var(--tag)', face: (
    <>
      <Shoulders fill="var(--art-gold)" />
      <path d="M32 7c15 0 23 11 22 26-.5 8 1 13 4 18-6 9-15 12-26 12S12 60 6 51c3-5 4.5-10 4-18C9 18 17 7 32 7z" fill="var(--art-blue)" />
      <g transform="translate(3.2 4.5) scale(.9)"><Head ears={false} /><Smile /></g>
      <path d="M15 28c3-9 9-13 17-13s14 4 17 13c-4-5-10-7-17-7s-13 2-17 7z" fill="var(--art-navy)" />
      <path d="M14 34c-1-14 6-22 18-22s19 8 18 22c-1-11-7-18-18-18s-17 7-18 18z" fill="var(--art-blue)" />
      <path d="M12 48c10 8 26 9 40-1l4 6c-12 11-36 12-47 2z" fill="var(--art-sky)" />
    </>
  ) },
  // Curly hair, and young.
  { ground: 'var(--art-blue)', face: (
    <>
      <Shoulders fill="var(--art-paper)" />
      <path d="M24 53h16l-8 9z" fill={SKIN} />
      <Head />
      <path d="M14 30c-4-3-3.5-8 0-10-1-5 3-9 7.5-8.5C23 7 29 6 32 8.5 35 6 41 7 42.5 11.5 47 11 51 15 50 20c3.5 2 4 7 0 10-.5-4-2-6-5-7-4 1.5-8 .5-10-1.5-3 2.5-7 3-10 1.5-3 0-9 2-11 7z" fill={HAIR} />
      <Brows />
      <Smile />
    </>
  ) },
];

export function Face({ n }: { n: number }) {
  const { ground, face } = FACES[n % FACES.length]!;

  return (
    <svg className="face" viewBox="0 0 64 64" aria-hidden="true" style={{ background: ground }}>
      {face}
    </svg>
  );
}
