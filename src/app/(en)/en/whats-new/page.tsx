import type { Metadata } from 'next';
import { WhatsNew } from '../../../../components/WhatsNew';
import { en } from '../../../../content/en';

export const metadata: Metadata = {
  title: en.whatsNew.title,
  description: en.whatsNew.description,
  alternates: { languages: { ar: '/whats-new/', en: '/en/whats-new/' } },
};

export default function Page() {
  return <WhatsNew c={en} />;
}
