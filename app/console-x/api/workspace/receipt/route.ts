import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { noStoreConsole } from '../../../../../src/lib/adminAuthResponse';
import { portalOperator } from '../../../../../src/lib/portal/console';
import { membershipReceiptBucket } from '../../../../../src/lib/portal/membership-payment';
import { photoKeyPattern } from '../../../../../src/lib/portal/photos';
import { portalDb, readPortalPhoto } from '../../../../../src/lib/portal/server';

const fail = (text: string, status: number) => noStoreConsole(NextResponse.json({ error: text }, { status }));

export async function GET(request: NextRequest) {
  if (!await portalOperator()) return fail('Sign in again to view the screenshot.', 401);
  const id = z.string().uuid().safeParse(request.nextUrl.searchParams.get('id'));
  if (!id.success) return fail('Receipt not found.', 404);
  try {
    const db = portalDb();
    const { data, error } = await db.from('portal_submissions').select('payload').eq('kind', 'membership').eq('id', id.data).maybeSingle();
    if (error) return fail('Could not load the receipt.', 503);
    const key = data?.payload?.receiptKey;
    if (typeof key !== 'string' || !photoKeyPattern.test(key)) return fail('Receipt not found.', 404);
    return noStoreConsole(await readPortalPhoto(db, key, membershipReceiptBucket));
  } catch {
    return fail('Could not load the receipt.', 503);
  }
}
