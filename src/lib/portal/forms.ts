import type { SubmissionKind } from './schema';

export async function sendPortalForm(kind: SubmissionKind, payload: unknown) {
  const response=await fetch('/api/portal/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,payload})});
  const result=await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(typeof result.error==='string'?result.error:'Please try again.');
  return typeof result.reference==='string' ? result.reference as string : '';
}