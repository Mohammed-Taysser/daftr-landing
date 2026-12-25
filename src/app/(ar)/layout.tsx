import 'officehut/css/min';
import '../../styles/tokens.css';
import '../../styles/fonts.css';
import '../../styles/site.css';
import { Analytics } from '@vercel/analytics/next';
import type { ReactNode } from 'react';
import { ar } from '../../content/ar';
import { metaFor } from '../layout-shared';

export const metadata = metaFor(ar);

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
