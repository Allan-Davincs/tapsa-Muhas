import { GalleryPage } from '../../../../src/views/GalleryPage';
import { publicAlbums } from '../../../../src/lib/portal/public';

export const dynamic = 'force-dynamic';
export default async function Page() {
  return <GalleryPage albums={await publicAlbums()} />;
}