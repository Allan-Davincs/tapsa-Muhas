import { NextResponse, type NextRequest } from 'next/server';
import { consoleOrigin, noStoreConsole } from '../../../../../src/lib/adminAuthResponse';
import { portalOperator } from '../../../../../src/lib/portal/console';
import { photoBucket, photoKeyPattern, photoLimit, photoPath } from '../../../../../src/lib/portal/photos';
import { portalDb, readPortalPhoto } from '../../../../../src/lib/portal/server';

const fail = (error: string, status: number) => noStoreConsole(NextResponse.json({ error }, { status }));

export async function GET(request: NextRequest) {
  if (!await portalOperator()) return fail('Sign in again to view the photo.', 401);
  const key = request.nextUrl.searchParams.get('key') ?? '';
  if (!photoKeyPattern.test(key)) return fail('Photo not found.', 404);
  return noStoreConsole(await readPortalPhoto(portalDb(), key));
}

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== consoleOrigin(request)) return fail('Forbidden.', 403);
  if (!await portalOperator()) return fail('Sign in again to upload a photo.', 401);

  const length = Number(request.headers.get('content-length'));
  if (length > photoLimit + 16384) return fail('Choose a photo up to 4 MB.', 413);

  try {
    const fields = await request.formData();
    const file = fields.get('photo');
    if (!(file instanceof File) || file.size < 12) return fail('Choose a JPEG, PNG or WebP photo.', 422);
    if (file.size > photoLimit) return fail('Choose a photo up to 4 MB.', 413);

    const header = Buffer.from(await file.slice(0, 12).arrayBuffer());
    const ext = file.type === 'image/jpeg' && header.subarray(0, 3).equals(Buffer.from([255,216,255])) ? 'jpg'
      : file.type === 'image/png' && header.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) ? 'png'
      : file.type === 'image/webp' && header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP' ? 'webp'
      : null;
    if (!ext) return fail('Choose a JPEG, PNG or WebP photo.', 422);

    const key = crypto.randomUUID() + '.' + ext;
    const { error } = await portalDb().storage.from(photoBucket).upload(key, file, { contentType: file.type, upsert: false });
    if (error) return fail('Photo storage is unavailable. Check the console storage migration.', 503);
    return noStoreConsole(NextResponse.json({ url: photoPath + key }, { status: 201 }));
  } catch {
    return fail('Could not upload the photo. Try again.', 400);
  }
}
