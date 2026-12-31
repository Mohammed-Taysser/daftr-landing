import { WhatsNew } from '../../../components/WhatsNew';
import { ar } from '../../../content/ar';
import { metaFor } from '../../layout-shared';

export const metadata = metaFor(ar, { ...ar.whatsNew, path: 'whats-new/' });

export default function Page() {
  return <WhatsNew c={ar} />;
}
