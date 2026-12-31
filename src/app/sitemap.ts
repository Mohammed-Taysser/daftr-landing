import type { MetadataRoute } from 'next';
import data from '../data/whats-new.json';
import { guidePages } from '../guide';
import { site } from '../site';

export const dynamic = 'force-static';

/** Every page in both languages, each entry naming its twin. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = data.versions[0]?.date;
  const paths = ['', 'whats-new/', 'guide/', ...guidePages.map((page) => `guide/${page}.html`)];

  return paths.flatMap((path) => {
    const languages = { ar: `${site.url}/${path}`, en: `${site.url}/en/${path}` };

    return Object.values(languages).map((url) => ({ url, lastModified, alternates: { languages } }));
  });
}
