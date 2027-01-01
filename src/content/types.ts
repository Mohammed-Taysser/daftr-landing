import type { SlipIcon } from '../art';

export type Slip = {
  icon: SlipIcon;
  /** The stop's name on the ruler. */
  short: string;
  id: string;
  no: string;
  note: string;
  title: string;
  body: string;
  guide: string; // the guide's page with the real screen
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
  day: { eyebrow: string; h2: string; lead: string; slips: Slip[]; before: string; next: string; pause: string; play: string;
    real: string;
    scenes: {
      currency: string;
      notebook: string;
      pen: string;
      till: { total: string; paid: string; change: string };
      receipt: { shop: string };
      stock: { stapler: string; ruler: string; gone: string; low: string; fine: string; draft: string };
      buy: { invoice: string; came: string; onShelf: string; received: string };
      book: { title: string; absent: string; asked: string; deposit: string; day: string; today: string; call: string; came: string };
      drawer: { expected: string; counted: string; match: string };
      numbers: { week: string; best: string; still: string };
    };
  };
  safe: {
    eyebrow: string;
    h2: string;
    lead: string;
    items: { h: string; p: string }[];
    note: string;
    languages: string;
    other: string;
    shot: { file: string; alt: string; w: number; h: number };
  };
  free: { eyebrow: string; mark: string; rest: string; lead: string; strong: string };
  download: {
    eyebrow: string;
    h2: string;
    lead: string;
    windows: { h: string; title: string; sub: string; btn: string; steps: [string, string]; see: string };
    linux: { h: string; title: string; sub: string; deb: string; steps: [string, string]; other: string; appImage: string };
    start: string; // the last step on both systems
    update: { title: string; btn: string; steps: [string, string, string] }; // for a PC that has Daftr
    stub: string;
    version: string;
    date: string;
    account: string;
    none: string;
    internet: string;
    once: string;
    phone: string;
    share: string;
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
    lead: string;
    rows: { what: string; value: string; note: string }[];
    no: string;
  };
  faq: { eyebrow: string; h2: string; lead: string; ask: string; items: [string, string][] };
  help: {
    eyebrow: string;
    h2: string;
    guideH: string;
    guideP: string;
    guideBtn: string;
    quick: { page: string; label: string }[];
    mailH: string;
    mailP: string;
    whatsapp: string;
    mailBtn: string;
    hello: string; // {v}: the message's first line, and the letter's subject
    ready: string;
    have: [string, string, string];
  };
  footer: { line1: string; guide: string; whatsNew: string; notes: string; download: string };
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
