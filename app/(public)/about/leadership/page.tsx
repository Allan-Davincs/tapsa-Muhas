import { LeadershipPage } from '../../../../src/views/LeadershipPage';
import { publicLeadership } from '../../../../src/lib/portal/public';

export const dynamic = 'force-dynamic';
export default async function Page() {
  return <LeadershipPage leaders={await publicLeadership()} />;
}