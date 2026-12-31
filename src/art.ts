// Daftr's own drawings, 48 by 48: flat shapes in a light and a dark tone, round corners, no
// outlines, and one touch of gold in each, as in the logo. Written as markup because the site
// (StationeryArt.tsx) and the guide's pages (scripts/brand-guide.mjs) both use them.
// A part with a `go-…` class moves; the style sheet says how.

const box = (x: number, y: number, w: number, h: number, r: number, fill: string, more = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="var(--art-${fill})" ${more}/>`;
const shape = (d: string, fill: string, more = '') => `<path d="${d}" fill="var(--art-${fill})" ${more}/>`;
const line = (d: string, stroke: string, width: number, more = '') =>
  `<path d="${d}" fill="none" stroke="var(--art-${stroke})" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const dot = (x: number, y: number, r: number, fill: string, more = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--art-${fill})" ${more}/>`;

export const ART = {
  // A price label under the scanner's light.
  till: [
    box(5, 9, 38, 30, 7, 'blue'),
    box(9, 13, 30, 22, 4, 'paper'),
    [13, 17.5, 20, 25, 28, 32.5].map((x, i) => box(x, 17, i % 2 ? 1.6 : 2.8, 14, 0.8, 'navy')).join(''),
    box(2, 22.2, 44, 3.6, 1.8, 'gold', 'class="go-scan"'),
  ],
  // The small printer, and the receipt it gives.
  receipt: [
    box(9, 6, 30, 14, 5, 'sky'),
    box(4, 13, 40, 21, 7, 'blue'),
    box(10, 24, 28, 4, 2, 'navy'),
    `<g class="go-feed">${shape('M13 26h22v17l-3.7-2.6-3.6 2.6-3.7-2.6-3.7 2.6-3.6-2.6L13 43z', 'paper')}${line('M18 31h12M18 35.5h7', 'blue', 2)}</g>`,
    dot(37.5, 19, 2, 'gold'),
  ],
  // Books on the shelf, one of them leaning.
  stock: [
    box(6, 10, 9, 29, 2.5, 'blue'),
    box(8, 15, 5, 7, 1, 'sky'),
    box(16.5, 15, 8, 24, 2.5, 'green'),
    box(18.3, 32, 4.4, 2.4, 1, 'mint'),
    `<g class="go-lean">${shape('M27.3 16.2a2.2 2.2 0 0 1 1.7-2.6l4-.8a2.2 2.2 0 0 1 2.6 1.7l4.7 22.2a2 2 0 0 1-1.6 2.3l-4.7 1a2 2 0 0 1-2.3-1.6z', 'gold')}${line('m30.7 19.5 3.6-.8', 'gold-deep', 2)}</g>`,
    box(3, 39, 42, 5, 2.5, 'navy'),
  ],
  // A parcel from the supplier.
  buy: [
    box(6, 17, 36, 26, 5, 'gold-soft'),
    shape('M6 22a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v3H6z', 'gold'),
    box(20, 17, 8, 13, 1.5, 'paper'),
    box(11, 34, 9, 4, 1.5, 'gold-deep'),
    `<g class="go-drop">${dot(35, 12, 9, 'green')}${line('M35 7.5v8M31.5 12.5l3.5 3.5 3.5-3.5', 'paper', 2.6)}</g>`,
  ],
  // An open book with its ribbon.
  book: [
    shape('M3 13a4 4 0 0 1 4-4h34a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z', 'blue'),
    shape('M7 11c7-2 13-1 17 3v25c-4-4-10-5-17-3z', 'sky'),
    shape('M41 11c-7-2-13-1-17 3v25c4-4 10-5 17-3z', 'paper'),
    line('M11.5 18c3-.4 5.5 0 8 1.2M11.5 24c3-.4 5.5 0 8 1.2M28.5 25.2c2-1 4-1.4 6-1.3', 'blue', 2),
    shape('M31 8h7v14.5l-3.5-3-3.5 3z', 'gold', 'class="go-ribbon"'),
  ],
  // The drawer, open and counted.
  drawer: [
    `<g class="go-rise">${box(12, 6, 24, 16, 3, 'green')}${dot(24, 13, 4, 'mint')}</g>`,
    box(8, 16, 32, 12, 4, 'sky'),
    dot(15, 19, 4, 'gold'), dot(33, 19, 4, 'gold-deep'), dot(30, 18, 4, 'gold'),
    box(4, 22, 40, 20, 6, 'blue'),
    box(9, 27, 30, 10, 3, 'navy'),
    box(19, 30.3, 10, 3.4, 1.7, 'gold'),
  ],
  // Figures in the notebook.
  numbers: [
    box(9, 5, 32, 38, 6, 'blue'),
    box(14, 9, 23, 30, 3, 'paper'),
    `<g class="go-grow">${box(18, 25, 4, 10, 1.5, 'sky')}${box(23.5, 19, 4, 16, 1.5, 'green')}${box(29, 13, 4, 22, 1.5, 'gold')}</g>`,
    [11, 18.5, 26, 33.5].map((y) => box(5, y, 8, 3.4, 1.7, 'navy')).join(''),
  ],
  // The shop's own computer, and it is fine.
  pc: [
    box(19, 33, 10, 8, 1, 'navy'),
    box(13, 39, 22, 4, 2, 'navy'),
    box(3, 6, 42, 29, 6, 'blue'),
    box(7, 10, 34, 21, 3, 'sky'),
    box(11, 15, 11, 3, 1.5, 'blue'), box(11, 21, 16, 3, 1.5, 'paper'),
    `<g class="go-pop">${dot(37, 31, 8.5, 'gold')}${line('m33.3 31.2 2.7 2.7 4.8-5.3', 'navy', 2.8)}</g>`,
  ],
  // The stick that carries a copy home.
  copies: [
    box(17, 4, 14, 13, 2.5, 'sky'),
    box(20.3, 8, 2.8, 4, 0.8, 'navy'), box(25, 8, 2.8, 4, 0.8, 'navy'),
    box(12, 14, 24, 30, 7, 'blue'),
    box(16, 18, 16, 11, 3, 'paper'),
    line('M20 23.5h8', 'blue', 2.2),
    `<g class="go-drop">${dot(35, 36, 8.5, 'gold')}${line('M35 31.8v8M31.7 36.9l3.3 3.3 3.3-3.3', 'navy', 2.6)}</g>`,
  ],
  // The recovery key, on a labelled ring.
  key: [
    shape('M31.5 27.5 43 30.6a3 3 0 0 1 2.1 3.7l-1.5 5.8a3 3 0 0 1-3.7 2.1l-11.5-3.1z', 'blue'),
    line('m33.5 33 5.8 1.6', 'paper', 2.2),
    `<g class="go-turn">${shape('M20.5 19 41 19a2.5 2.5 0 0 1 2.5 2.5v2A1.5 1.5 0 0 1 42 25h-3v3.5a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5V25H20.5z', 'gold')}${dot(14, 22, 11, 'gold')}${dot(14, 22, 11, 'gold-deep', 'opacity=".25"')}${dot(12, 22, 4, 'navy')}</g>`,
  ],
  lock: [
    line('M15 23v-7a9 9 0 0 1 18 0v7', 'sky', 5, 'class="go-shut"'),
    box(7, 21, 34, 23, 7, 'blue'),
    shape('M7 34h34v3a7 7 0 0 1-7 7H14a7 7 0 0 1-7-7z', 'navy'),
    dot(24, 30, 4, 'gold'), box(22.5, 31, 3, 8, 1.5, 'gold'),
  ],
  // A window with four panes.
  system: [
    box(4, 6, 40, 36, 7, 'blue'),
    shape('M4 17h40v18a7 7 0 0 1-7 7H11a7 7 0 0 1-7-7z', 'sky'),
    dot(11, 11.5, 1.8, 'paper'), dot(17, 11.5, 1.8, 'paper'),
    box(14, 20.5, 9, 8, 1.5, 'blue'), box(25, 20.5, 9, 8, 1.5, 'navy'), box(14, 30.5, 9, 8, 1.5, 'navy'),
    box(25, 30.5, 9, 8, 1.5, 'gold', 'class="go-pop"'),
  ],
  cpu: [
    line('M17 5v38M24 5v38M31 5v38M5 17h38M5 24h38M5 31h38', 'sky', 3),
    box(10, 10, 28, 28, 6, 'blue'),
    box(16, 16, 16, 16, 4, 'navy'),
    box(20, 20, 8, 8, 2, 'gold', 'class="go-pop"'),
  ],
  memory: [
    shape('M3 17a4 4 0 0 1 4-4h34a4 4 0 0 1 4 4v14H3z', 'green'),
    [8, 18, 28].map((x) => box(x, 17, 8, 10, 1.8, 'navy')).join(''),
    [5, 11, 17, 26, 32, 38].map((x) => box(x, 31, 4.4, 6, 1, 'gold')).join(''),
    dot(40.5, 18, 1.9, 'mint', 'class="go-blink"'),
  ],
  disk: [
    box(7, 5, 34, 38, 6, 'blue'),
    box(11, 9, 26, 17, 3, 'paper'),
    line('M15.5 15h15M15.5 20h9', 'blue', 2.2),
    box(11, 31, 15, 7, 2, 'navy'),
    dot(34, 34.5, 2.8, 'gold', 'class="go-blink"'),
  ],
  screen: [
    box(19, 33, 10, 8, 1, 'navy'), box(13, 39, 22, 4, 2, 'navy'),
    box(3, 6, 42, 29, 6, 'blue'), box(7, 10, 34, 21, 3, 'sky'),
    line('M14 26v-5M14 26h5M14 26 34 15M34 15v5M34 15h-5', 'gold-deep', 2.8, 'class="go-pop"'),
  ],
  // A hand scanner, reading.
  scanner: [
    shape('M15 22h12l-3.5 18.5a3.5 3.5 0 0 1-3.4 2.8h-5a3.5 3.5 0 0 1-3.4-4.2z', 'navy'),
    box(4, 8, 28, 17, 7, 'blue'),
    box(26, 10, 7, 13, 2.5, 'sky'),
    box(9, 12, 11, 4, 2, 'sky'),
    line('M37 16.5h8M36.5 10.5l6-3.5M36.5 22.5l6 3.5', 'gold', 3, 'class="go-blink"'),
  ],
  mail: [
    box(4, 11, 40, 29, 6, 'sky'),
    shape('m5.5 37.5 14-12h9l14 12a6 6 0 0 1-4.5 2.5H10a6 6 0 0 1-4.5-2.5z', 'paper'),
    shape('M4.5 15A6 6 0 0 1 10 11h28a6 6 0 0 1 5.5 4L27.3 27.6a5.4 5.4 0 0 1-6.6 0z', 'blue'),
    dot(24, 26, 5, 'gold', 'class="go-pop"'),
  ],
  question: [
    shape('M20 18h18a7 7 0 0 1 7 7v8a7 7 0 0 1-7 7v4.5L31.5 40H20a7 7 0 0 1-7-7v-8a7 7 0 0 1 7-7z', 'sky'),
    shape('M10 4h20a7 7 0 0 1 7 7v11a7 7 0 0 1-7 7H17.5L9 35.5V29a7 7 0 0 1-6-7V11a7 7 0 0 1 7-7z', 'blue'),
    `<g class="go-pop">${line('M15.8 12.8a4.2 4.2 0 1 1 6.2 3.8c-1.5.8-2 1.6-2 3', 'paper', 3.2)}${dot(20, 24.3, 2, 'gold')}</g>`,
  ],
  // A badge on its cord.
  staff: [
    '<g class="go-swing">',
    line('M15 3l9 12 9-12', 'gold', 4),
    box(8, 13, 32, 31, 6, 'blue'),
    box(19, 16, 10, 3.4, 1.7, 'navy'),
    dot(24, 27, 5, 'sky'),
    shape('M14.5 39.5a9.5 7.5 0 0 1 19 0z', 'sky'),
    '</g>',
  ],
  settings: [
    box(4, 7, 40, 34, 7, 'blue'),
    line('M12 16h24M12 24h24M12 32h24', 'navy', 3.4),
    dot(19, 16, 4.2, 'paper'), dot(31, 24, 4.2, 'gold', 'class="go-pop"'), dot(16, 32, 4.2, 'paper'),
  ],
} satisfies Record<string, readonly string[]>;

export type ArtName = keyof typeof ART;
/** The stops of the shop's day. */
export type SlipIcon = 'till' | 'receipt' | 'stock' | 'buy' | 'book' | 'drawer' | 'numbers';
