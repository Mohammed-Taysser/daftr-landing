import type { Metadata } from 'next';
import type { Content } from '../content/types';
import { site } from '../site';

type Page = { title: string; description: string; path: '' | 'whats-new/' };

/** What search engines and shared links read. Both languages name each other, and themselves. */
export const metaFor = (c: Content, { title, description, path }: Page = { title: c.title, description: c.description, path: '' }): Metadata => ({
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: c.brand,
  // Results may show the share picture large and the whole description.
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico' }], apple: '/icon-256.png' },
  alternates: {
    canonical: `${c.home}${path}`,
    languages: { ar: `/${path}`, en: `/en/${path}`, 'x-default': `/${path}` },
  },
  openGraph: {
    type: 'website',
    siteName: c.brand,
    title,
    description,
    url: `${c.home}${path}`,
    locale: c.locale === 'ar' ? 'ar_EG' : 'en_US',
    alternateLocale: c.locale === 'ar' ? 'en_US' : 'ar_EG',
    images: [{ url: `/share-${c.locale}.png`, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image' },
});
