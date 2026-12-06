import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { imageExtension } from '../../../../src/lib/portal/image-upload';
import { membershipReceiptBucket } from '../../../../src/lib/portal/membership-payment';
import { photoLimit } from '../../../../src/lib/portal/photos';
import { forms, submissionKinds } from '../../../../src/lib/portal/schema';
import { portalDb, rateKey } from '../../../../src/lib/portal/server';

const envelope = z.object({ kind: z.enum(submissionKinds), payload: z.unknown() });
const json = (payload: object, status: number) => NextResponse.json(payload, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: NextRequest) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return json({ error: 'Use the form on the TAPSA website.' }, 403);
  const contentType = request.headers.get('content-type');
  const isReceiptUpload = contentType?.startsWith('multipart/form-data');
  const length = Number(request.headers.get('content-length'));
  if (!isReceiptUpload && !contentType?.startsWith('application/json')) return json({ error: 'Expected a form submission.' }, 415);
  if (length > (isReceiptUpload ? photoLimit + 32768 : 22000)) return json({ error: 'This form is too large.' }, 413);

  try {
    let raw: string;
    let receipt: File | undefined;
    let receiptKey: string | undefined;
    if (isReceiptUpload) {
      const form = await request.formData();
      const payload = form.get('submission');
      const file = form.get('receipt');
      if (typeof payload !== 'string' || !(file instanceof File) || file.size < 12) return json({ error: 'Choose a payment screenshot and try again.' }, 422);
      if (file.size > photoLimit) return json({ error: 'Choose a screenshot up to 4 MB.' }, 413);
      const extension = imageExtension(Buffer.from(await file.slice(0, 12).arrayBuffer()), file.type);
      if (!extension) return json({ error: 'Upload a JPEG, PNG or WebP screenshot.' }, 422);
      raw = payload;
      receipt = file;
      receiptKey = crypto.randomUUID() + '.' + extension;
    } else {
      raw = await request.text();
    }

    if (raw.length > 22000) return json({ error: 'This form is too large.' }, 413);
    const input = envelope.safeParse(JSON.parse(raw));
    if (!input.success) return json({ error: 'Invalid form.' }, 400);
    const { kind, payload } = input.data;
    if (isReceiptUpload && kind !== 'membership') return json({ error: 'Receipt uploads are for membership applications.' }, 422);
    const details = forms[kind].safeParse(payload);
    if (!details.success) return json({ error: 'Check the form fields and try again.' }, 422);
    const { website: _, ...values } = details.data;
    const db = portalDb();
    const fingerprint = rateKey(request);

    if (receipt && receiptKey) {
      const { error } = await db.storage.from(membershipReceiptBucket).upload(receiptKey, receipt, { contentType: receipt.type, upsert: false });
      if (error) return json({ error: 'The screenshot could not be saved. Try again or send it via WhatsApp.' }, 503);
    }
    const record = kind === 'membership'
      ? { ...values, receiptChannel: receiptKey ? 'portal' : 'whatsapp', ...(receiptKey && { receiptKey }) }
      : values;
    const { data, error } = await db.rpc('portal_submit', { p_kind: kind, p_payload: record, p_fingerprint: fingerprint });
    if (error && receiptKey && (/^[0-9]{5}$/.test(error.code ?? '') || error.code === 'PT429')) {
      // These database errors roll back the insert. Keep the file if the result of the submission is uncertain.
      await db.storage.from(membershipReceiptBucket).remove([receiptKey]).catch(() => undefined);
    }
    if (error?.code === 'PT429') return json({ error: 'Too many submissions. Please wait and retry.' }, 429);
    if (error?.code === '23505' && kind === 'newsletter') return json({ ok: true }, 200);
    if (error?.code === '23505' && kind === 'membership') return json({ error: 'An application already exists. Contact TAPSA for help.' }, 409);
    if (error || typeof data !== 'string') throw Error('Storage unavailable');
    return json({ reference: data }, 201);
  } catch (error) {
    if (error instanceof SyntaxError) return json({ error: 'Invalid form.' }, 400);
    return json({ error: 'The form is temporarily unavailable. Please try again or contact TAPSA.' }, 503);
  }
}
