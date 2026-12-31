import '../styles/tokens.css';
import '../styles/fonts.css';
import '../styles/site.css';

export const metadata = { title: 'دفتر · 404', robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <main className="wrap" style={{ paddingBlock: 96 }}>
          <h1 style={{ color: 'var(--cover-ink)' }}>الصفحة غير موجودة</h1>
          <p style={{ marginBlockStart: 16 }}>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- global-not-found has no router */}
            <a href="/" style={{ color: 'var(--gold)' }}>الرئيسية</a>
            {' · '}
            <a href="/en/" lang="en" style={{ color: 'var(--gold)' }}>English</a>
          </p>
        </main>
      </body>
    </html>
  );
}
