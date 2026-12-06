import { NextResponse } from 'next/server';
import { photoKeyPattern, photoPath } from '../../../../../src/lib/portal/photos';
import { portalDb, readPortalPhoto } from '../../../../../src/lib/portal/server';

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const missing = () => new NextResponse(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  if (!photoKeyPattern.test(key)) return missing();

  try {
    const db = portalDb();
    const url = photoPath + key;
    const [leaders, albums, events] = await Promise.all([
      db.from('portal_content').select('id').eq('status', 'published').eq('kind', 'leader').contains('data', { image: url }).limit(1),
      db.from('portal_content').select('id').eq('status', 'published').eq('kind', 'album').contains('data', { photos: [{ url }] }).limit(1),
      db.from('portal_content').select('id').eq('status', 'published').eq('kind', 'event').contains('data', { poster: url }).limit(1),
    ]);
    if (!leaders.data?.length && !albums.data?.length && !events.data?.length) return missing();
    return await readPortalPhoto(db, key);
  } catch {
    return missing();
  }
}
