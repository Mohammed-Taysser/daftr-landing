import { WhatsNew } from '../../../../components/WhatsNew';
import { en } from '../../../../content/en';
import { metaFor } from '../../../layout-shared';

export const metadata = metaFor(en, { ...en.whatsNew, path: 'whats-new/' });

export default function Page() {
  return <WhatsNew c={en} />;
}
