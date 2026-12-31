import { readdirSync } from 'node:fs';
import { join } from 'node:path';

// Read while building, so the menu's number and the sitemap follow the guide when it is copied in again.
export const guidePages = readdirSync(join(process.cwd(), 'public', 'guide'))
  .filter((name) => name.endsWith('.html') && name !== 'index.html')
  .map((name) => name.replace('.html', ''));

export const guidePageCount = guidePages.length;
