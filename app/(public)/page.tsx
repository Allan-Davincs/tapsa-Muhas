import { HomePage } from '../../src/views/HomePage';
import { publicEvents, publicLeadership, publicNews, publicResources } from '../../src/lib/portal/public';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const [news,events,resources,leaders]=await Promise.all([publicNews(),publicEvents(),publicResources(),publicLeadership()]);
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Dar_es_Salaam',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  return <HomePage news={news.slice(0,3)} events={events.filter(event=>event.date>=today).slice(0,3)} resources={resources.slice(0,4)} leaders={leaders.slice(0,4)} />;
}