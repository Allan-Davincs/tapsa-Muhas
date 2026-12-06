import { NewsPage } from '../../../src/views/NewsPage';
import { publicNews, publicEvents } from '../../../src/lib/portal/public';

export const dynamic = 'force-dynamic';
export default async function Page() {
  const [news,events]=await Promise.all([publicNews(),publicEvents()]);
  return <NewsPage news={news} events={events} />;
}