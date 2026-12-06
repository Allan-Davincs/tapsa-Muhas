import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { consoleOrigin, noStoreConsole } from '../../../../src/lib/adminAuthResponse';
import { portalOperator } from '../../../../src/lib/portal/console';
import { driveFiles, driveLink, isDriveConfigured } from '../../../../src/lib/portal/drive';
import { kinds, operation, submissionKinds } from '../../../../src/lib/portal/schema';
import { portalDb } from '../../../../src/lib/portal/server';

const respond=(data:object,status=200)=>noStoreConsole(NextResponse.json(data,{status}));
const PAGE=40;

export async function GET(request:NextRequest) {
  if(!await portalOperator()) return respond({error:'Sign in again to continue.'},401);
  const query=request.nextUrl.searchParams;
  const tab=query.get('tab');
  const start=Math.max(0,Math.min(100000,Math.floor(Number(query.get('page'))||0)*PAGE));
  try {
    if(tab==='drive') {
      if(!isDriveConfigured()) return respond({error:'Connect a Google Drive folder in the server environment.'},503);
      const token=query.get('cursor');
      return respond(await driveFiles(token?.slice(0,500) || undefined));
    }
    const db=portalDb();
    if(tab==='overview') {
      const counts=await Promise.all([
        db.from('portal_submissions').select('id',{count:'exact',head:true}).eq('status','new'),
        db.from('portal_submissions').select('id',{count:'exact',head:true}).eq('kind','membership'),
        db.from('portal_content').select('id',{count:'exact',head:true}).eq('status','published'),
        db.from('portal_admin_audit').select('id',{count:'exact',head:true}),
      ]);
      if(counts.some(x=>x.error)) throw Error('Portal data unavailable');
      return respond({counts:counts.map(x=>x.count ?? 0)});
    }
    if(tab==='content') {
      const kind=z.enum(kinds).parse(query.get('kind'));
      const {data,count,error}=await db.from('portal_content').select('id,kind,slug,title,body,data,status,updated_at',{count:'exact'})
        .eq('kind',kind).order('updated_at',{ascending:false}).range(start,start+PAGE-1);
      if(error) throw Error('Portal data unavailable');
      return respond({rows:data,total:count});
    }
    if(tab==='inbox') {
      const kind=query.get('kind');
      const parsed=kind ? z.enum(submissionKinds).parse(kind) : null;
      let results=db.from('portal_submissions').select('id,kind,reference,payload,status,created_at',{count:'exact'});
      if(parsed) results=results.eq('kind',parsed);
      const {data,count,error}=await results.order('created_at',{ascending:false}).range(start,start+PAGE-1);
      if(error) throw Error('Portal data unavailable');
      return respond({rows:data,total:count});
    }
    if(tab==='audit') {
      const {data,count,error}=await db.from('portal_admin_audit').select('id,actor_id,action,target,target_id,created_at',{count:'exact'})
        .order('id',{ascending:false}).range(start,start+PAGE-1);
      if(error) throw Error('Portal data unavailable');
      return respond({rows:data,total:count});
    }
    return respond({error:'Unknown admin section.'},400);
  } catch(error) {
    if(error instanceof z.ZodError) return respond({error:'Invalid filter.'},400);
    return respond({error:tab==='drive'?'Drive is unavailable. Check the folder and service account.':'Apply the portal migration and check the Supabase server key.'},503);
  }
}

export async function POST(request:NextRequest) {
  if(request.headers.get('origin')!==consoleOrigin(request)) return respond({error:'Forbidden.'},403);
  const actor=await portalOperator();
  if(!actor) return respond({error:'Sign in again to continue.'},401);
  try {
    const raw=await request.text();
    if(raw.length>80000) return respond({error:'The record is too large.'},413);
    const input=operation.safeParse(JSON.parse(raw));
    if(!input.success) return respond({error:input.error.issues[0].message},422);
    const change=input.data;
    const id=change.action==='content.save'?change.item.id:change.id;
    let item:unknown=change.action==='content.save'?change.item:change.action==='submission.status'?{status:change.status}:{};
    if(change.action==='content.save'&&change.item.kind==='resource'&&change.item.data.driveFileId) {
      const {data}=change.item;
      const fileUrl=await driveLink(data.driveFileId).catch(()=>null);
      if(!fileUrl) return respond({error:'Cannot verify that file in the configured Google Drive folder.'},422);
      item={...change.item,data:{...data,fileUrl}};
    }
    const {data,error}=await portalDb().rpc('portal_manage',{p_actor:actor.userId,p_action:change.action,p_id:id??null,p_item:item});
    if(error?.code==='PT404') return respond({error:'Record not found.'},404);
    if(error?.code==='23505') return respond({error:'That slug is already in use.'},409);
    if(error) throw Error('Save failed');
    return respond({id:data});
  } catch(error) {
    if(error instanceof SyntaxError) return respond({error:'Invalid request.'},400);
    return respond({error:'Could not save the update.'},503);
  }
}