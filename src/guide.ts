import { readdirSync } from 'node:fs';
import { join } from 'node:path';

// Counted while building, so the number follows the guide when it is copied in again.
export const guidePageCount = readdirSync(join(process.cwd(), 'public', 'guide')).filter(
  (name) => name.endsWith('.html') && name !== 'index.html',
).length;
