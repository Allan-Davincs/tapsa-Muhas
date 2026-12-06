import { ResourceDetailPage } from '../../../../../src/views/ResourceDetailPage';
import { publicResources } from '../../../../../src/lib/portal/public';

export const dynamic = 'force-dynamic';
export default async function Page({params}:{params:Promise<{id:string}>}) {
  const {id}=await params;
  return <ResourceDetailPage id={id} resources={await publicResources()} />;
}