import 'server-only';

import { createHmac } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import type { NextRequest } from 'next/server';
import type { ContentItem, ContentKind } from './schema';
import { photoBucket } from './photos';

export function portalDb() {
  const url=process.env.SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key=process.env.SUPABASE_SECRET_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) throw new Error('Database setup required');
  return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>fetch(input,{...init,cache:'no-store'})}});
}

export function rateKey(request: NextRequest) {
  const secret=process.env.TAPSA_ADMIN_SESSION_SECRET;
  if (!secret) throw new Error('Server secret missing');
  const address=(request.headers.get('x-vercel-forwarded-for') ?? request.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim().slice(0,64);
  return createHmac('sha256',secret).update('portal-submission:'+address).digest('hex');
}

export async function published(kind: ContentKind) {
  try {
    const {data,error}=await portalDb().from('portal_content').select('id,kind,slug,title,body,data,status,updated_at')
      .eq('kind',kind).eq('status','published').order('updated_at',{ascending:false}).limit(250);
    return !error&&data ? data as ContentItem[] : [];
  } catch {
    return [];
  }
}

export async function auditAuth(actor: string, action: string) {
  try {
    const { error }=await portalDb().from('portal_admin_audit').insert({actor_id:actor,action,target:'console'});
    if (error) console.error('Portal audit write failed:',error.code);
  } catch {
    console.error('Portal audit storage is unavailable.');
  }
}
export async function readPortalPhoto(db: ReturnType<typeof portalDb>, key: string, bucket = photoBucket) {
  const { data, error } = await db.storage.from(bucket).download(key);
  if (error || !data) return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  const contentType = key.endsWith('.jpg') ? 'image/jpeg' : key.endsWith('.png') ? 'image/png' : 'image/webp';
  return new Response(data, {
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
