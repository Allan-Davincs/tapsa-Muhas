import { AlbumDetailPage } from '../../../../../src/views/AlbumDetailPage';
import { publicAlbums } from '../../../../../src/lib/portal/public';

export const dynamic = 'force-dynamic';
export default async function Page({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  return <AlbumDetailPage album={(await publicAlbums()).find(item=>item.slug===slug)} />;
}