import type { MetadataRoute } from 'next';
import data from '../data/whats-new.json';
import { guidePages } from '../guide';
import { site } from '../site';

export const dynamic = 'force-static';

/** Every page in both languages, each entry naming its twin. */
export default function sitemap(): MetadataRoute.Sitemap {
  // The guide's first page is what its index shows, so only the index is listed.
  const paths = ['', 'whats-new/', 'guide/', ...guidePages.filter((page) => page !== 'first-run').map((page) => `guide/${page}.html`)];

  return paths.flatMap((path) => {
    const languages = { ar: `${site.url}/${path}`, en: `${site.url}/en/${path}` };

    // A date only where it is true: What's new changes with a release. Google ignores dates it cannot trust.
    const lastModified = path === 'whats-new/' ? data.versions[0]?.date : undefined;

    return Object.values(languages).map((url) => ({ url, lastModified, alternates: { languages } }));
  });
}
