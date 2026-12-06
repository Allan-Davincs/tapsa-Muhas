'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { kinds, newsCategories, resourceTypes, states, submissionKinds, submissionStates, years } from '../../lib/portal/schema';
import type { AuditEntry, ContentItem, ContentKind, Submission, SubmissionKind } from '../../lib/portal/schema';

type Screen='overview'|'news'|'media'|'members'|'leadership'|'inbox'|'audit';
type DriveEntry={id:string;name:string;mimeType:string};
type WorkspaceResult={rows?:(ContentItem|Submission|AuditEntry)[];total?:number;counts?:number[];files?:DriveEntry[];nextPageToken?:string};

const headings:Record<Screen,string>={overview:'Console overview',news:'News and events',media:'Library and gallery',members:'Membership applications',leadership:'Leadership roster',inbox:'Student inbox',audit:'Admin activity'};
const button='inline-flex min-h-11 items-center justify-center rounded-lg border border-outline bg-white px-4 py-2 text-sm font-bold text-forest-950 hover:bg-mint disabled:opacity-55';
const primary='inline-flex min-h-11 items-center justify-center rounded-lg bg-forest-950 px-4 py-2 text-sm font-bold text-white hover:bg-forest-900 disabled:opacity-55';
const box='min-w-0 rounded-xl border border-outline bg-white p-4 sm:p-5';
const label=(value:string)=>value.replaceAll('-',' ').replace(/([a-z])([A-Z])/g,'$1 $2');
const date=(stamp:string)=>new Date(stamp).toLocaleString('en-TZ',{dateStyle:'medium',timeStyle:'short',timeZone:'Africa/Dar_es_Salaam'});

async function workspace(params?:Record<string,string>,payload?:unknown):Promise<WorkspaceResult>{
  const endpoint='/console-x/api/workspace'+(params?'?'+new URLSearchParams(params):'');
  const res=await fetch(endpoint,payload?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}:{cache:'no-store'});
  const data=await res.json().catch(()=>({}));
  if(!res.ok)throw Error(data.error||'Could not connect to the console.');
  return data;
}

export function AdminWorkspace({screen}:{screen:Screen}){
  const [kind,setKind]=useState<ContentKind>(screen==='media'?'resource':screen==='leadership'?'leader':'news');
  const [submission,setSubmission]=useState<SubmissionKind|''>(screen==='members'?'membership':'');
  const [page,setPage]=useState(0);
  const [data,setData]=useState<WorkspaceResult>({});
  const [editing,setEditing]=useState<ContentItem|null>(null);
  const [showEditor,setShowEditor]=useState(false);
  const [busy,setBusy]=useState(false);
  const [loading,setLoading]=useState(true);
  const [message,setMessage]=useState('');
  const [revision,setRevision]=useState(0);
  const [search,setSearch]=useState('');
  const contentScreen=['news','media','leadership'].includes(screen);
  const inbox=screen==='members'||screen==='inbox';
  const tab=contentScreen?'content':inbox?'inbox':screen;

  useEffect(()=>{
    let current=true;
    setLoading(true);
    workspace({tab,page:String(page),...(tab==='content'?{kind}:tab==='inbox'&&submission?{kind:submission}:{})})
      .then(result=>{if(current)setData(result);})
      .catch(error=>{if(current){setData({});setMessage(error.message);}})
      .finally(()=>{if(current)setLoading(false);});
    return()=>{current=false;};
  },[tab,kind,submission,page,revision]);

  async function save(payload:unknown){
    setBusy(true);
    setMessage('');
    try{
      await workspace(undefined,payload);
      setMessage('Update saved.');
      setRevision(value=>value+1);
      return true;
    }catch(error){setMessage(error instanceof Error?error.message:'Could not save.');return false;}
    finally{setBusy(false);}
  }

  function changeKind(value:ContentKind){
    setKind(value);setPage(0);setEditing(null);setShowEditor(false);setSearch('');
  }

  const rows=(data.rows??[]).filter(item=>!search||JSON.stringify(item).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-extrabold text-forest-950 sm:text-3xl">{headings[screen]}</h1>
        {contentScreen&&<button type="button" className={primary} onClick={()=>{setEditing(null);setShowEditor(value=>!value);}}>{showEditor?'Close editor':'Add '+kind}</button>}
      </div>
      {message&&<p role="status" className="rounded-lg border border-outline bg-white p-3 text-sm font-semibold text-forest-950">{message}</p>}
      {contentScreen&&screen!=='leadership'&&<div className="flex flex-wrap gap-2" aria-label="Content type">
        {(screen==='news'?(['news','event'] as const):(['resource','album'] as const)).map(value=><button key={value} type="button" aria-pressed={kind===value} className={kind===value?primary:button} onClick={()=>changeKind(value)}>{label(value)}</button>)}
      </div>}
      {screen==='inbox'&&<label className="block max-w-sm space-y-1 text-sm font-bold">Submission type<select className="input-base" value={submission} onChange={e=>{setSubmission(e.target.value as SubmissionKind|'');setPage(0);setSearch('');}}><option value="">All submissions</option>{submissionKinds.map(value=><option key={value} value={value}>{label(value)}</option>)}</select></label>}
      {contentScreen&&showEditor&&<ContentEditor key={editing?.id??kind} item={editing} kind={kind} busy={busy} onSave={async item=>{if(await save({action:'content.save',item})){setShowEditor(false);setEditing(null);}}} />}
      {screen==='overview'&&data.counts&&<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {['New submissions','Membership applications','Published records','Audit entries'].map((text,index)=><div key={text} className={box}><p className="text-sm font-semibold">{text}</p><p className="mt-2 text-3xl font-extrabold">{data.counts?.[index]}</p></div>)}
        <Link className={button} href="/console-x/inbox">Open student inbox</Link>
      </div>}
      {screen!=='overview'&&<label className="block max-w-sm space-y-1 text-sm font-bold">Find on this page<input className="input-base" type="search" value={search} onChange={e=>setSearch(e.target.value)} /></label>}
      {loading?<p role="status" className="py-5 text-sm">Loading records…</p>:screen!=='overview'&&rows.length===0?<p className={box}>No matching records.</p>:null}
      {!loading&&screen!=='overview'&&<div className="grid gap-3">
        {rows.map(row=>{
          if(tab==='content'&&'title' in row) return <article key={row.id} className={box}><div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 break-words"><h2 className="font-display font-bold">{row.title}</h2><p className="text-sm">{row.status} · {date(row.updated_at)}</p></div>
            <div className="flex flex-wrap gap-2"><button type="button" className={button} onClick={()=>{setEditing(row);setShowEditor(true);window.scrollTo({top:0,behavior:'instant'});}}>Edit</button>{row.status!=='archived'&&<button type="button" disabled={busy} className={button} onClick={()=>{if(confirm('Archive this record and remove it from the public site?'))void save({action:'content.archive',id:row.id});}}>Archive</button>}</div></div>
          </article>;
          if(tab==='inbox'&&'payload' in row) return <details key={row.id} className={box}><summary className="cursor-pointer break-words font-bold">{label(row.kind)} · {label(row.status)}<span className="ml-2 text-xs font-normal">{date(row.created_at)}</span></summary>
            <p className="mt-3 break-all font-mono text-xs">{row.reference}</p>
            <dl className="mt-3 grid gap-2 sm:grid-cols-2">{Object.entries(row.payload).filter(([,value])=>value!==''&&value!=null).map(([key,value])=><div key={key} className="min-w-0"><dt className="text-xs font-bold capitalize">{label(key)}</dt><dd className="whitespace-pre-wrap break-words text-sm">{typeof value==='boolean'?(value?'Yes':'No'):value}</dd></div>)}</dl>
            <form className="mt-4 flex flex-wrap items-end gap-2 border-t border-outline pt-4" onSubmit={event=>{event.preventDefault();const fields=new FormData(event.currentTarget);void save({action:'submission.status',id:row.id,status:fields.get('status')});}}>
              <label className="text-xs font-bold">Review status<select className="input-base" name="status" defaultValue={row.status}>{submissionStates.map(value=><option key={value} value={value}>{row.kind==='membership'&&value==='approved'?'Approved · payment verified':label(value)}</option>)}</select></label>
              <button disabled={busy} className={primary}>Save status</button>
            </form>
          </details>;
          if(tab==='audit'&&'actor_id' in row) return <article key={row.id} className={box}><h2 className="font-bold">{row.action}</h2><p className="break-all text-sm">{date(row.created_at)} · {row.target}{row.target_id?' · '+row.target_id:''}</p><p className="break-all text-xs">Operator ID {row.actor_id}</p></article>;
          return null;
        })}
      </div>}
      {screen!=='overview'&&((data.total??0)>40||page>0)&&<nav aria-label="Record pages" className="flex items-center gap-3">
        <button type="button" className={button} disabled={page===0||loading} onClick={()=>setPage(x=>x-1)}>Previous</button><span className="text-sm">Page {page+1}</span>
        <button type="button" className={button} disabled={loading||(page+1)*40>=(data.total??0)} onClick={()=>setPage(x=>x+1)}>Next</button>
      </nav>}
    </div>
  );
}

function ContentEditor({kind,item,busy,onSave}:{kind:ContentKind;item:ContentItem|null;busy:boolean;onSave:(data:unknown)=>Promise<void>}){
  const values=(item?.data??{}) as Record<string,unknown>;
  const existing=(key:string)=>typeof values[key]==='string'?values[key] as string:'';
  const [drive,setDrive]=useState<DriveEntry[]>([]);
  const [next,setNext]=useState('');
  const [driveId,setDriveId]=useState(existing('driveFileId'));
  const [driveStatus,setDriveStatus]=useState('');
  const [driveBusy,setDriveBusy]=useState(false);

  async function browse(cursor=''){
    setDriveBusy(true);setDriveStatus('');
    try{const result=await workspace({tab:'drive',cursor});setDrive(items=>cursor?[...items,...(result.files??[])]:result.files??[]);setNext(result.nextPageToken??'');if(!result.files?.length)setDriveStatus('The folder contains no selectable files.');}
    catch(error){setDriveStatus(error instanceof Error?error.message:'Drive unavailable.');}
    finally{setDriveBusy(false);}
  }

  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=new FormData(event.currentTarget);
    const value=(name:string)=>String(form.get(name)??'').trim();
    const title=value('title');
    const slug=value('slug')||title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
    const details:Record<string,unknown>={};
    if(kind==='news') details.category=value('category');
    if(kind==='event') Object.assign(details,{date:value('date'),time:value('time'),location:value('location')});
    if(kind==='leader') Object.assign(details,{role:value('role'),term:value('term'),image:value('image')});
    if(kind==='resource') Object.assign(details,{category:value('category'),yearOfStudy:value('yearOfStudy'),semester:value('semester'),courseCode:value('courseCode'),fileType:value('fileType'),fileUrl:value('fileUrl'),driveFileId:driveId});
    if(kind==='album') Object.assign(details,{date:value('date'),occasion:value('occasion'),photos:value('photos').split(/\r?\n/).filter(Boolean).map((line,index)=>{const at=line.indexOf('|');return {url:(at>=0?line.slice(0,at):line).trim(),caption:(at>=0?line.slice(at+1):'Photo '+(index+1)).trim()};})});
    void onSave({id:item?.id,kind,title,slug,body:value('body'),status:value('status'),data:details});
  }

  return <form onSubmit={submit} className={box+' grid gap-4 sm:grid-cols-2'}>
    <h2 className="col-span-full font-display text-lg font-bold">{item?'Edit':'New'} {kind}</h2>
    <Field name="title" text={kind==='leader'?'Officer name':'Title'} initial={item?.title} required />
    <Field name="slug" text="URL slug (optional)" initial={item?.slug} />
    <label className="col-span-full grid gap-1 text-sm font-semibold">Description or article text<textarea className="input-base" rows={4} name="body" maxLength={18000} defaultValue={item?.body} /></label>
    {kind==='news'&&<SelectField name="category" text="News category" options={newsCategories} initial={existing('category')} />}
    {(kind==='event'||kind==='album')&&<Field name="date" text="Date" type="date" initial={existing('date')} required={kind==='event'} />}
    {kind==='event'&&<><Field name="time" text="Time" initial={existing('time')} /><Field name="location" text="Location" initial={existing('location')} /></>}
    {kind==='leader'&&<><Field name="role" text="Role" initial={existing('role')} required /><Field name="term" text="Committee term" initial={existing('term')} /><Field name="image" text="Portrait URL or /images/leadership/… path" initial={existing('image')} required /></>}
    {kind==='album'&&<><Field name="occasion" text="Occasion" initial={existing('occasion')} /><label className="col-span-full grid gap-1 text-sm font-semibold">Photos, one URL | caption per line<textarea className="input-base" rows={5} name="photos" required defaultValue={Array.isArray(values.photos)?values.photos.map(photo=>photo.url+' | '+photo.caption).join('\n'):''} /></label></>}
    {kind==='resource'&&<>
      <SelectField name="category" text="Resource type" options={resourceTypes} initial={existing('category')} /><SelectField name="yearOfStudy" text="Year of study" options={years} initial={existing('yearOfStudy')} />
      <Field name="semester" text="Semester" initial={existing('semester')} /><Field name="courseCode" text="Course code" initial={existing('courseCode')} />
      <Field name="fileType" text="File format (e.g. PDF)" initial={existing('fileType')||'PDF'} required /><Field name="fileUrl" text="File URL (if not using Drive)" initial={existing('fileUrl')} />
      <div className="col-span-full space-y-2 rounded-lg border border-outline p-3">
        <button type="button" className={button} disabled={driveBusy} onClick={()=>void browse()}>{driveBusy?'Loading Drive…':'Browse Google Drive'}</button>
        {driveStatus&&<p role="status" className="text-sm">{driveStatus}</p>}
        {(drive.length>0||driveId)&&<label className="grid gap-1 text-sm font-semibold">Drive file<select className="input-base" value={driveId} onChange={e=>setDriveId(e.target.value)}><option value="">None</option>{driveId&&!drive.some(file=>file.id===driveId)&&<option value={driveId}>Current Drive file</option>}{drive.map(file=><option key={file.id} value={file.id}>{file.name}</option>)}</select></label>}
        {next&&<button type="button" className={button} disabled={driveBusy} onClick={()=>void browse(next)}>Load more files</button>}
        <p className="text-xs">Only attach files approved for the public. Publishing a record leaves its Drive sharing permissions as they are.</p>
      </div>
    </>}
    <SelectField name="status" text="Visibility" options={states} initial={item?.status||'draft'} />
    <div className="col-span-full"><button className={primary} disabled={busy}>{busy?'Saving…':'Save record'}</button></div>
  </form>;
}

function Field({name,text,initial,type='text',required=false}:{name:string;text:string;initial?:string;type?:string;required?:boolean}){
  return <label className="grid min-w-0 gap-1 text-sm font-semibold">{text}<input className="input-base" name={name} type={type} defaultValue={initial} required={required} /></label>;
}

function SelectField({name,text,options,initial}:{name:string;text:string;options:readonly string[];initial?:string}){
  return <label className="grid min-w-0 gap-1 text-sm font-semibold">{text}<select className="input-base" name={name} defaultValue={initial||options[0]}>{options.map(value=><option key={value} value={value}>{label(value)}</option>)}</select></label>;
}