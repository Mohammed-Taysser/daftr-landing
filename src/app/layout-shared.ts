import type { Metadata } from 'next';
import type { Content } from '../content/types';

export const metaFor = (c: Content): Metadata => ({
  title: c.title,
  description: c.description,
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico' }] },
  alternates: { languages: { ar: '/', en: '/en/' } },
});
