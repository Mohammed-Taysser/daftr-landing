import type { Content } from '../content/types';
import { Footer, TopBar } from './Chrome';
import { ReleaseList } from './ReleaseList';

export function WhatsNew({ c }: { c: Content }) {
  return (
    <>
      <header>
        <TopBar c={c} page="whats-new" />
      </header>
      <main className="wrap wn">
        <h1>{c.whatsNew.title}</h1>
        <ReleaseList brand={c.brand} locale={c.locale} t={c.whatsNew} />
      </main>
      <Footer c={c} page="whats-new" />
    </>
  );
}
