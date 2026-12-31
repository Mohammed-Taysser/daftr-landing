import type { Content } from '../content/types';
import { Footer, TopBar } from './Chrome';
import { ReleaseList } from './ReleaseList';

export function WhatsNew({ c }: { c: Content }) {
  return (
    <>
      <header>
        <TopBar c={c} page="whats-new" />
        <div className="wrap wn-hero">
          <h1>{c.whatsNew.title}</h1>
          <p>{c.whatsNew.description}</p>
        </div>
      </header>
      <main className="wn"><div className="wrap">
        <ReleaseList brand={c.brand} locale={c.locale} t={c.whatsNew} />
      </div></main>
      <Footer c={c} page="whats-new" />
    </>
  );
}
