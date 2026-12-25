import 'officehut/css/min';
import '../../../styles/tokens.css';
import '../../../styles/fonts.css';
import '../../../styles/site.css';
import { Analytics } from '@vercel/analytics/next';
import type { ReactNode } from 'react';
import { en } from '../../../content/en';
import { metaFor } from '../../layout-shared';

export const metadata = metaFor(en);

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
