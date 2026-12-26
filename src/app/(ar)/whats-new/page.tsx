import type { Metadata } from 'next';
import { WhatsNew } from '../../../components/WhatsNew';
import { ar } from '../../../content/ar';

export const metadata: Metadata = {
  title: ar.whatsNew.title,
  description: ar.whatsNew.description,
  alternates: { languages: { ar: '/whats-new/', en: '/en/whats-new/' } },
};

export default function Page() {
  return <WhatsNew c={ar} />;
}
