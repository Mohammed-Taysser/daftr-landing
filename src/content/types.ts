import type { ArtName } from '../art';

export type Shot = {
  file: string;
  alt: string;
  caption: string;
  w: number;
  h: number;
  /** The part of the picture that is shown, in its own pixels. */
  view: { x: number; y: number; w: number; h: number };
};

export type Slip = {
  icon: ArtName;
  /** The stop's name on the ruler. */
  short: string;
  id: string;
  no: string;
  note: string;
  title: string;
  body: string;
  shot: Shot;
};

export type Content = {
  locale: 'ar' | 'en';
  lang: string;
  dir: 'rtl' | 'ltr';
  title: string;
  description: string;
  home: string;
  switchTo: { href: string; label: string; lang: string };
  guideHref: string;
  whatsNewHref: string;
  brand: string;
  nav: { menu: string; day: string; safe: string; download: string; faq: string; guide: string; whatsNew: string };
  guideMenu: { topics: { page: string; label: string }[]; all: string }; // {n}
  hero: {
    eyebrow: string;
    h1a: string;
    h1mark: string;
    h1b: string;
    sub: string;
    cta: string;
    ctaSmall: string;
    linuxLine: [string, string, string]; // before .deb, between, AppImage tail
    orLinux: string;
  };
  receipt: {
    aria: string;
    head: string;
    sub: string;
    lines: string[];
    free: string;
    stamp: string;
    total: string;
    totalValue: string;
    foot: string;
  };
  day: { eyebrow: string; h2: string; lead: string; slips: Slip[]; before: string; next: string; pause: string; play: string };
  safe: {
    eyebrow: string;
    h2: string;
    lead: string;
    items: { h: string; p: string }[];
    shot: { file: string; alt: string; caption: string; w: number; h: number };
  };
  os: { eyebrow: string; h2: string; lead: string; chips: { text: string; lang?: string }[] };
  free: { eyebrow: string; mark: string; rest: string; lead: string; strong: string };
  download: {
    eyebrow: string;
    h2: string;
    lead: string;
    windows: { h: string; sub: string; btn: string };
    linux: { h: string; sub: string; deb: string; appImage: string };
    verify: string;
    copy: string;
    copied: string;
    pending: string;
    checksums: string;
    notes: string;
  };
  smart: {
    eyebrow: string;
    h2: string;
    lead: string;
    steps: [string, string];
    mini: string;
    winTitle: string;
    winBody: string;
    more: string;
    run: string;
    dont: string;
    ill: string;
  };
  req: {
    eyebrow: string;
    h2: string;
    rows: [string, string][];
    no: string;
  };
  faq: { eyebrow: string; h2: string; items: [string, string][] };
  help: {
    eyebrow: string;
    h2: string;
    guideH: string;
    guideP: string;
    guideBtn: string;
    mailH: string;
    mailP: string;
  };
  footer: { line1: string; line2: string; guide: string; whatsNew: string; notes: string; download: string };
  whatsNew: {
    title: string;
    description: string;
    all: string;
    filters: string;
    area: string;
    version: string;
    changes: string; // {n}
    emptyTitle: string;
    emptyKindArea: string; // {kind} {area}
    emptyOther: string;
    clear: string;
  };
};
