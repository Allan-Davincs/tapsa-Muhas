import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { forms, submissionKinds } from '../../../../src/lib/portal/schema';
import { portalDb, rateKey } from '../../../../src/lib/portal/server';

const envelope=z.object({kind:z.enum(submissionKinds),payload:z.unknown()});
const json=(payload:object,status:number)=>NextResponse.json(payload,{status,headers:{'Cache-Control':'no-store'}});

export async function POST(request:NextRequest) {
  if(request.headers.get('sec-fetch-site')==='cross-site') return json({error:'Use the form on the TAPSA website.'},403);
  if(!request.headers.get('content-type')?.startsWith('application/json')) return json({error:'Expected a form submission.'},415);
  try {
    const raw=await request.text();
    if (raw.length>22000) return json({error:'This form is too large.'},413);
    const input=envelope.safeParse(JSON.parse(raw));
    if(!input.success) return json({error:'Invalid form.'},400);
    const {kind,payload}=input.data;
    const details=forms[kind].safeParse(payload);
    if(!details.success) return json({error:'Check the form fields and try again.'},422);
    const {website:_,...values}=details.data;
    const {data,error}=await portalDb().rpc('portal_submit',{p_kind:kind,p_payload:values,p_fingerprint:rateKey(request)});
    if(error?.code==='PT429') return json({error:'Too many submissions. Please wait and retry.'},429);
    if(error?.code==='23505'&&kind==='newsletter') return json({ok:true},200);
    if(error?.code==='23505'&&kind==='membership') return json({error:'An application already exists. Contact TAPSA for help.'},409);
    if(error||typeof data!=='string') throw Error('Storage unavailable');
    return json({reference:data},201);
  } catch(error) {
    if(error instanceof SyntaxError) return json({error:'Invalid form.'},400);
    return json({error:'The form is temporarily unavailable. Your submission was not saved.'},503);
  }
}