import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { consoleOrigin, noStoreConsole } from '../../../../src/lib/adminAuthResponse';
import { portalOperator } from '../../../../src/lib/portal/console';
import { driveFiles, driveLink, isDriveConfigured } from '../../../../src/lib/portal/drive';
import { kinds, operation, states, submissionKinds, submissionStates, workspacePageSize } from '../../../../src/lib/portal/schema';
import { portalDb } from '../../../../src/lib/portal/server';

import { resourceTypes, years } from '../../../../src/lib/portal/resources';

const respond = (data: object, status = 200) => noStoreConsole(NextResponse.json(data, { status }));
const legacySlugs = { resource: 'tapsa-constitution', album: 'tapsa-day' };
const inboxFields = ['reference', 'payload->>fullName', 'payload->>name', 'payload->>email', 'payload->>regNumber', 'payload->>subject', 'payload->>title'];

function contains(query: string) {
  // Keep the search inside one quoted PostgREST value and treat SQL pattern symbols literally.
  const literal = query.replace(/\\/g, '\\\\').replace(/[%_]/g, '\\$&');
  return '"%' + literal.replace(/["\\]/g, '\\$&') + '%"';
}

export async function GET(request: NextRequest) {
  if (!await portalOperator()) return respond({ error: 'Sign in again to continue.' }, 401);
  const query = request.nextUrl.searchParams;
  const tab = query.get('tab');
  const page = Math.max(0, Math.min(2500, Math.floor(Number(query.get('page')) || 0)));
  const start = page * workspacePageSize;
  const end = start + workspacePageSize - 1;
  const search = query.get('search')?.trim().slice(0, 120) ?? '';
  const status = query.get('status');
  const pattern = contains(search);

  try {
    if (tab === 'drive') {
      if (!isDriveConfigured()) return respond({ error: 'Connect a Google Drive folder in the server environment.' }, 503);
      return respond(await driveFiles(query.get('cursor')?.slice(0, 500) || undefined));
    }

    const db = portalDb();
    if (tab === 'overview') {
      const counts = await Promise.all([
        db.from('portal_submissions').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        db.from('portal_submissions').select('id', { count: 'exact', head: true }).eq('kind', 'membership').neq('status', 'archived'),
        db.from('portal_content').select('id', { count: 'exact', head: true }).eq('status', 'published'),
        db.from('portal_admin_audit').select('id', { count: 'exact', head: true }),
      ]);
      if (counts.some(result => result.error)) throw Error('Portal data unavailable');
      return respond({ counts: counts.map(result => result.count ?? 0) });
    }

    if (tab === 'content') {
      const kind = z.enum(kinds).parse(query.get('kind'));
      let records = db.from('portal_content').select('id,kind,slug,title,body,data,status,updated_at', { count: 'exact' }).eq('kind', kind);
      if (status) records = records.eq('status', z.enum(states).parse(status));
      const searchFields = ['title', 'slug'];
      if (kind === 'resource') {
        const category = query.get('category');
        const year = query.get('year');
        if (category) records = records.eq('data->>category', z.enum(resourceTypes).parse(category));
        if (year) records = records.eq('data->>yearOfStudy', z.enum(years).parse(year));
        searchFields.push('data->>courseCode', 'data->>courseName', 'data->>academicYear');
      }
      if (search) records = records.or(searchFields.map(field => field + '.ilike.' + pattern).join(','));
      const { data, count, error } = await records.order('updated_at', { ascending: false }).order('id').range(start, end);
      if (error) throw Error('Portal data unavailable');
      return respond({ rows: data, total: count });
    }

    if (tab === 'inbox') {
      const kind = query.get('kind');
      let records = db.from('portal_submissions').select('id,kind,reference,payload,status,created_at', { count: 'exact' });
      if (kind) records = records.eq('kind', z.enum(submissionKinds).parse(kind));
      if (status) records = records.eq('status', z.enum(submissionStates).parse(status));
      if (search) records = records.or(inboxFields.map(field => field + '.ilike.' + pattern).join(','));
      const { data, count, error } = await records.order('created_at', { ascending: false }).order('id').range(start, end);
      if (error) throw Error('Portal data unavailable');
      const rows = data.map(record => {
        const { receiptKey, receiptChannel, ...payload } = record.payload;
        return { ...record, payload, receiptChannel, hasReceipt: typeof receiptKey === 'string' };
      });
      return respond({ rows, total: count });
    }

    if (tab === 'audit') {
      let records = db.from('portal_admin_audit').select('id,actor_id,action,target,target_id,created_at', { count: 'exact' });
      if (search) records = records.or(['action', 'target'].map(field => field + '.ilike.' + pattern).join(','));
      const { data, count, error } = await records.order('id', { ascending: false }).range(start, end);
      if (error) throw Error('Portal data unavailable');
      return respond({ rows: data, total: count });
    }

    return respond({ error: 'Unknown admin section.' }, 400);
  } catch (error) {
    if (error instanceof z.ZodError) return respond({ error: 'Invalid filter.' }, 400);
    return respond({ error: tab === 'drive' ? 'Drive is unavailable. Check the folder and service account.' : 'Portal data is unavailable. Check the Supabase server connection and migrations.' }, 503);
  }
}

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== consoleOrigin(request)) return respond({ error: 'Forbidden.' }, 403);
  const actor = await portalOperator();
  if (!actor) return respond({ error: 'Sign in again to continue.' }, 401);

  try {
    const raw = await request.text();
    if (raw.length > 80000) return respond({ error: 'The record is too large.' }, 413);
    const input = operation.safeParse(JSON.parse(raw));
    if (!input.success) {
      const issue = input.error.issues[0];
      const field = issue.path.filter(value => value !== 'item' && value !== 'data').join(' ');
      return respond({ error: field ? field + ': ' + issue.message : issue.message }, 422);
    }

    const db = portalDb();
    const change = input.data;
    const id = change.action === 'content.save' ? change.item.id : change.id;
    let item: unknown = {};
    if (change.action === 'submission.status' || change.action === 'content.status') item = { status: change.status };
    if (change.action === 'membership.save') item = change.item;
    if (change.action === 'content.save') {
      item = change.item;
      if (id && (change.item.kind === 'album' || change.item.kind === 'resource')) {
        const reserved = legacySlugs[change.item.kind];
        const previous = await db.from('portal_content').select('slug').eq('id', id).maybeSingle();
        if (previous.error) throw Error('Could not check slug');
        if (previous.data?.slug === reserved && change.item.slug !== reserved) {
          return respond({ error: 'Keep the existing URL slug for this archive or reference.' }, 422);
        }
      }
      if (change.item.kind === 'resource' && change.item.data.driveFileId) {
        const { data } = change.item;
        const fileUrl = await driveLink(data.driveFileId).catch(() => null);
        if (!fileUrl) return respond({ error: 'Check that the selected file is in the configured Google Drive folder.' }, 422);
        item = { ...change.item, data: { ...data, fileUrl } };
      }
    }

    const rpc = change.action === 'content.status' || change.action === 'membership.save' ? 'portal_console_change' : 'portal_manage';
    const { data, error } = await db.rpc(rpc, { p_actor: actor.userId, p_action: change.action, p_id: id ?? null, p_item: item });
    if (error?.code === 'PT404') return respond({ error: 'Record not found.' }, 404);
    if (error?.code === '23505') return respond({ error: change.action === 'membership.save' ? 'That student registration number is already in use.' : 'That URL slug is already in use.' }, 409);
    if (error?.code === 'PGRST202' && rpc === 'portal_console_change') return respond({ error: 'Apply the console management migration in Supabase, then try again.' }, 503);
    if (error) throw Error('Save failed');
    return respond({ id: data });
  } catch (error) {
    if (error instanceof SyntaxError) return respond({ error: 'Invalid request.' }, 400);
    return respond({ error: 'Could not save the update. Try again.' }, 503);
  }
}
