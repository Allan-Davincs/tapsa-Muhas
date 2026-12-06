'use client';

import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { ImagePlus } from 'lucide-react';
import { photoAccept, photoPreview } from '../../lib/portal/photos';
import { resourceTypes, years } from '../../lib/portal/resources';
import { newsCategories, states, type ContentItem, type ContentKind, type Submission } from '../../lib/portal/schema';

export const control = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50';
export const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-forest-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50';
export const panel = 'min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5';
export const human = (value: string) => value.replace(/[.-]/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
export const contentNames: Record<ContentKind, string> = { news: 'news article', event: 'event', resource: 'library resource', album: 'album', leader: 'leader' };
const portraitChoices = [
  ['chairperson.jpeg', 'Chairperson'],
  ['vicechairperson.jpeg', 'Vice chairperson'],
  ['generalsecretary.jpeg', 'General secretary'],
  ['treasurer.jpeg', 'Treasurer'],
];
const examples = { news: 'Call for pharmacy week volunteers', event: 'Pharmacy research seminar', resource: 'Pharmacology revision notes', album: 'TAPSA Day 2026', leader: 'Amina Hassan' };
const formClasses = panel + ' grid scroll-mt-5 gap-4 sm:grid-cols-2';
const fieldClasses = 'grid min-w-0 content-start gap-1.5 text-sm font-semibold';

type Photo = { url: string; caption: string };
type DriveEntry = { id: string; name: string };
type DriveResult = { files?: DriveEntry[]; nextPageToken?: string };

export function Field({ name, label, initial, placeholder, required, type = 'text', maxLength, readOnly }: {
  name: string; label: string; initial?: string; placeholder?: string; required?: boolean; type?: string; maxLength?: number; readOnly?: boolean;
}) {
  return <label className={fieldClasses}>{label}{required && <span className="sr-only"> (required)</span>}
    <input className="input-base read-only:bg-slate-50" name={name} type={type} defaultValue={initial} placeholder={placeholder} required={required} maxLength={maxLength} readOnly={readOnly} />
  </label>;
}

function Options({ name, label, values, initial, empty }: { name: string; label: string; values: readonly string[]; initial?: string; empty?: string }) {
  return <label className={fieldClasses}>{label}
    <select name={name} className="input-base" defaultValue={initial || (empty ? '' : values[0])} required={Boolean(empty)}>
      {empty && <option value="" disabled>{empty}</option>}
      {values.map(value => <option key={value} value={value}>{value}</option>)}
    </select>
  </label>;
}

function FormHeader({ title, guidance, onClose }: { title: string; guidance: string; onClose: () => void }) {
  return <div className="col-span-full flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
    <div><h2 className="font-display text-xl font-extrabold text-forest-950">{title}</h2><p className="mt-1 text-sm text-slate-600">{guidance}</p></div>
    <button type="button" className={control} onClick={onClose}>Cancel</button>
  </div>;
}

function FormActions({ busy, blocked, text }: { busy: boolean; blocked?: boolean; text: string }) {
  return <div className="col-span-full border-t border-slate-200 pt-4"><button className={primary + ' w-full sm:w-auto'} disabled={busy || blocked}>{busy ? 'Saving…' : text}</button></div>;
}

function Preview({ url, alt }: { url: string; alt: string }) {
  return <img src={photoPreview(url)} alt={alt} loading="lazy" referrerPolicy="no-referrer"
    className="size-20 rounded-lg bg-slate-100 object-cover" />;
}

async function resizePhoto(file: File) {
  if (file.size > 25 * 1024 * 1024 || !photoAccept.split(',').includes(file.type)) {
    throw Error('Choose a JPEG, PNG or WebP image up to 25 MB.');
  }
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw Error('Could not prepare the image.');
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/webp', 0.86));
    if (!blob) throw Error('Could not prepare the image.');
    return blob;
  } finally {
    bitmap.close();
  }
}

function PhotoUpload({ multiple, capacity, label, disabled, onAdd, onBusy }: { multiple?: boolean; capacity: number; label?: string; disabled?: boolean; onAdd: (url: string) => void; onBusy: (busy: boolean) => void }) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [failed, setFailed] = useState(false);

  async function upload(files: File[]) {
    if (!files.length) return;
    if (files.length > capacity) {
      setNote('There are ' + capacity + ' photo slots left in this album.');
      setFailed(true);
      return;
    }
    setBusy(true);
    onBusy(true);
    setFailed(false);
    let uploaded = 0;
    try {
      for (const [index, file] of files.entries()) {
        setNote('Uploading photo ' + (index + 1) + ' of ' + files.length + '…');
        const photo = await resizePhoto(file);
        const form = new FormData();
        form.set('photo', photo, 'photo');
        const response = await fetch('/console-x/api/workspace/photo', { method: 'POST', body: form });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || typeof result.url !== 'string') throw Error(result.error || 'Could not upload the photo.');
        onAdd(result.url);
        uploaded++;
      }
      setNote(uploaded === 1 ? 'Photo uploaded. Save to keep it on this record.' : uploaded + ' photos uploaded. Save to keep them on this album.');
    } catch (error) {
      setFailed(true);
      const message = error instanceof Error ? error.message : 'Could not upload the photo.';
      setNote(uploaded ? uploaded + ' uploaded before the error. ' + message : message);
    } finally {
      setBusy(false);
      onBusy(false);
    }
  }

  return <div>
    <label htmlFor={id} aria-disabled={disabled || busy || capacity < 1} className={control + ' w-fit max-w-full cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary aria-disabled:opacity-50'}>
      <ImagePlus size={17} aria-hidden="true" />
      {busy ? 'Uploading…' : multiple ? 'Upload photos from device' : label ?? 'Upload portrait from device'}
      <input id={id} className="sr-only" type="file" accept={photoAccept} multiple={multiple} disabled={disabled || busy || capacity < 1}
        onChange={event => { const files = Array.from(event.currentTarget.files ?? []); event.currentTarget.value = ''; void upload(files); }} />
    </label>
    <p className="mt-1 text-xs text-slate-600">JPEG, PNG or WebP. Images are resized for the web.</p>
    {note && <p role={failed ? 'alert' : 'status'} className={'mt-2 text-sm ' + (failed ? 'text-red-800' : 'text-emerald-800')}>{note}</p>}
  </div>;
}

function AlbumPhotos({ photos, setPhotos, onBusy, uploadBusy }: {
  photos: Photo[]; setPhotos: React.Dispatch<React.SetStateAction<Photo[]>>; onBusy: (busy: boolean) => void; uploadBusy: boolean;
}) {
  function edit(index: number, field: keyof Photo, value: string) {
    setPhotos(current => current.map((photo, position) => position === index ? { ...photo, [field]: value } : photo));
  }
  return <fieldset className="col-span-full min-w-0 space-y-3 rounded-xl border border-slate-200 p-3 sm:p-4">
    <legend className="px-1 text-sm font-bold">Album photos ({photos.length}/30)</legend>
    <p className="text-sm text-slate-600">Add captions that describe each photo. The first photo is the album cover.</p>
    <div className="flex flex-wrap items-start gap-3">
      <PhotoUpload multiple capacity={30 - photos.length} onBusy={onBusy} onAdd={url => setPhotos(current => [...current, { url, caption: '' }])} />
      <button type="button" className={control} disabled={uploadBusy || photos.length >= 30} onClick={() => setPhotos(current => [...current, { url: '', caption: '' }])}>Add image link</button>
    </div>
    <ol className="space-y-3">
      {photos.map((photo, index) => <li key={index} className="grid gap-3 rounded-lg bg-slate-50 p-3 sm:grid-cols-[auto_minmax(0,1fr)]">
        {photo.url && <Preview url={photo.url} alt={'Photo ' + (index + 1) + ' preview'} />}
        <div className="min-w-0 space-y-2">
          <label className={fieldClasses}>Photo {index + 1} link <input className="input-base" value={photo.url} onChange={event => edit(index, 'url', event.target.value)} placeholder="https://example.org/activity-photo.jpg" required maxLength={1000} /></label>
          <label className={fieldClasses}>Caption <input className="input-base" value={photo.caption} onChange={event => edit(index, 'caption', event.target.value)} placeholder="E.g. Pharmacy students at the outreach booth" required maxLength={250} /></label>
          <div className="flex flex-wrap gap-2">
            {index > 0 && <button type="button" disabled={uploadBusy} className={control} onClick={() => setPhotos(current => [current[index], ...current.filter((_, position) => position !== index)])}>Use as cover</button>}
            <button type="button" disabled={uploadBusy} className={control + ' text-red-800'} onClick={() => setPhotos(current => current.filter((_, position) => position !== index))}>Remove photo</button>
          </div>
        </div>
      </li>)}
    </ol>
  </fieldset>;
}

function DrivePicker({ driveId, setDriveId }: { driveId: string; setDriveId: (id: string) => void }) {
  const [files, setFiles] = useState<DriveEntry[]>([]);
  const [next, setNext] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function browse(cursor = '') {
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/console-x/api/workspace?' + new URLSearchParams({ tab: 'drive', cursor }), { cache: 'no-store' });
      const result: DriveResult & { error?: string } = await response.json();
      if (!response.ok) throw Error(result.error || 'Drive is unavailable.');
      setFiles(previous => cursor ? [...previous, ...(result.files ?? [])] : (result.files ?? []));
      setNext(result.nextPageToken ?? '');
      if (!result.files?.length) setMessage('There are no selectable files in this folder.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Drive is unavailable.');
    } finally {
      setBusy(false);
    }
  }
  return <div className="col-span-full space-y-2 rounded-xl border border-slate-200 p-3">
    <button type="button" className={control} disabled={busy} onClick={() => void browse()}>{busy ? 'Loading Drive…' : 'Browse Google Drive'}</button>
    {(files.length > 0 || driveId) && <label className={fieldClasses}>Drive file
      <select className="input-base" value={driveId} onChange={event => setDriveId(event.target.value)}>
        <option value="">Use the file link instead</option>
        {driveId && !files.some(file => file.id === driveId) && <option value={driveId}>Current Drive file</option>}
        {files.map(file => <option key={file.id} value={file.id}>{file.name}</option>)}
      </select>
    </label>}
    {next && <button type="button" className={control} disabled={busy} onClick={() => void browse(next)}>Load more files</button>}
    {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
    <p className="text-xs text-slate-600">Check that readers can open the file using its existing Drive sharing settings.</p>
  </div>;
}

const readFields = (form: FormData) => (name: string) => String(form.get(name) ?? '').trim();

export function ContentEditor({ kind, item, busy, message, onSave, onClose }: {
  kind: ContentKind; item?: ContentItem; busy: boolean; message?: ReactNode; onSave: (data: unknown) => void; onClose: () => void;
}) {
  const data = (item?.data ?? {}) as Record<string, unknown>;
  const old = (key: string) => typeof data[key] === 'string' ? data[key] as string : '';
  const [image, setImage] = useState(old('image'));
  const [poster, setPoster] = useState(old('poster'));
  const [photos, setPhotos] = useState<Photo[]>(Array.isArray(data.photos) ? data.photos : []);
  const [driveId, setDriveId] = useState(old('driveFileId'));
  const [fileError, setFileError] = useState('');
  const [uploadBusy, setUploadBusy] = useState(false);
  const [error, setError] = useState('');
  const seededLeader = item?.kind === 'leader' && item.title === item.data.role;
  const fixedSlug = item?.slug === (kind === 'resource' ? 'tapsa-constitution' : kind === 'album' ? 'tapsa-day' : undefined) && Boolean(item);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (uploadBusy || busy) return;
    setError('');
    setFileError('');
    const value = readFields(new FormData(event.currentTarget));
    const title = value('title');
    const slug = value('slug') || (kind === 'resource' ? item?.slug : '') || title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 100).replace(/^-+|-+$/g, '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setError('Use lowercase letters, numbers and single hyphens in the URL slug.');
      return;
    }
    if (kind === 'album' && !photos.length) {
      setError('Add at least one photo to the album.');
      return;
    }
    if (kind === 'resource' && !driveId && !value('fileUrl')) {
      setFileError('Paste a file link or choose a file from Google Drive.');
      return;
    }
    const keys: Record<ContentKind, string[]> = {
      news: ['category'], event: ['date', 'time', 'location'], leader: ['role', 'term'],
      resource: ['category', 'yearOfStudy', 'semester', 'courseCode', 'courseName', 'academicYear', 'fileType', 'fileUrl'], album: ['date', 'occasion'],
    };
    const details = Object.fromEntries(keys[kind].map(key => [key, value(key)]));
    onSave({ id: item?.id, kind, title, slug, body: value('body'), status: value('status'),
      data: { ...details, ...(kind === 'resource' && { driveFileId: driveId }), ...(kind === 'event' && { poster }), ...(kind === 'leader' && { image: image.trim() }), ...(kind === 'album' && { photos }) } });
  }

  return <form className={formClasses} onSubmit={submit} aria-busy={busy || uploadBusy}>
    <FormHeader title={(item ? 'Edit ' : 'Add ') + contentNames[kind]} guidance="Fields marked with an asterisk are required." onClose={onClose} />
    <Field name="title" label={kind === 'leader' ? 'Full name *' : 'Title *'} initial={seededLeader ? '' : item?.title} placeholder={examples[kind]} maxLength={160} required />
    {kind === 'leader' && <p className="col-span-full text-sm text-slate-600">Enter the officer’s full name as it should appear on the public directory.</p>}
    {kind !== 'resource' && <Field name="slug" label={fixedSlug ? 'Existing URL slug' : 'URL slug (optional)'} initial={item?.slug} placeholder="Generated from the title if left empty" maxLength={100} readOnly={fixedSlug} />}
    {kind === 'resource' && <Options name="category" label="Resource type *" values={resourceTypes} initial={old('category')} empty="Choose a resource type" />}
    <label className={fieldClasses + ' col-span-full'}>
      {kind === 'news' ? 'Article text' : 'Description'}
      <textarea className="input-base" rows={kind === 'news' ? 7 : 4} name="body" maxLength={18000} defaultValue={item?.body}
        placeholder={kind === 'news' ? 'Start with the key update, then add dates and contact details.' : 'Describe what students should know about this record.'} />
    </label>
    {kind === 'news' && <Options name="category" label="News category *" values={newsCategories} initial={old('category')} />}
    {(kind === 'event' || kind === 'album') && <Field name="date" label={kind === 'event' ? 'Event date *' : 'Album date'} type="date" initial={old('date')} required={kind === 'event'} />}
    {kind === 'event' && <>
      <Field name="time" label="Time" initial={old('time')} placeholder="14:30 EAT" maxLength={40} />
      <Field name="location" label="Location" initial={old('location')} placeholder="MUHAS, Lecture Theatre 2" maxLength={180} />
      <fieldset className="col-span-full min-w-0 space-y-3 rounded-xl border border-slate-200 p-3 sm:p-4">
        <legend className="px-1 text-sm font-bold">Event poster (optional)</legend>
        <PhotoUpload capacity={1} label={poster ? 'Replace poster from device' : 'Upload poster from device'} disabled={busy} onAdd={setPoster} onBusy={setUploadBusy} />
        {poster && <div className="space-y-2">
          <img src={photoPreview(poster)} alt="Current event poster" referrerPolicy="no-referrer"
            className="max-h-72 w-full rounded-lg bg-slate-50 object-contain sm:w-auto" />
          <button type="button" className={control + ' text-red-800'} disabled={busy || uploadBusy} onClick={() => setPoster('')}>Remove poster</button>
        </div>}
      </fieldset>
    </>}
    {kind === 'leader' && <>
      <Field name="role" label="Role *" initial={old('role')} placeholder="General Secretary" required maxLength={100} />
      <Field name="term" label="Committee term" initial={old('term')} placeholder="2026–2027" maxLength={80} />
      <div className="col-span-full space-y-3 rounded-xl border border-slate-200 p-3">
        <PhotoUpload capacity={1} onAdd={setImage} onBusy={setUploadBusy} />
        <label className={fieldClasses}>Portrait link *
          <input className="input-base" value={image} onChange={event => setImage(event.target.value)} required maxLength={1000} placeholder="Upload a portrait or paste an HTTPS image link" />
        </label>
        <label className={fieldClasses}>Use an existing chapter portrait
          <select className="input-base" value="" onChange={event => { if (event.target.value) setImage(event.target.value); }}>
            <option value="">Choose a supplied portrait</option>
            {portraitChoices.map(([file, role]) => <option key={file} value={'/images/leadership/' + file}>{role}</option>)}
          </select>
        </label>
        {image && <Preview url={image} alt="Portrait preview" />}
      </div>
    </>}
    {kind === 'album' && <>
      <Field name="occasion" label="Occasion" initial={old('occasion')} placeholder="Community outreach" maxLength={80} />
      <AlbumPhotos photos={photos} setPhotos={setPhotos} onBusy={setUploadBusy} uploadBusy={uploadBusy} />
    </>}
    {kind === 'resource' && <>
      <fieldset className="col-span-full grid min-w-0 gap-4 rounded-xl border border-slate-200 p-3 sm:grid-cols-2 sm:p-4">
        <legend className="px-1 text-sm font-bold">Course details</legend>
        <Options name="yearOfStudy" label="Year of study *" values={years} initial={old('yearOfStudy')} empty="Choose a year" />
        <Field name="semester" label="Semester" initial={old('semester')} placeholder="Semester 1" maxLength={50} />
        <Field name="courseName" label="Course name" initial={old('courseName')} placeholder="Pharmacology II" maxLength={120} />
        <Field name="courseCode" label="Course code" initial={old('courseCode')} placeholder="PH 201" maxLength={50} />
        <Field name="academicYear" label="Academic or exam year" initial={old('academicYear')} placeholder="2025/2026" maxLength={32} />
      </fieldset>
      <fieldset className="col-span-full grid min-w-0 gap-4 rounded-xl border border-slate-200 p-3 sm:grid-cols-2 sm:p-4">
        <legend className="px-1 text-sm font-bold">Resource file</legend>
        <label className={fieldClasses}>File link
          <input name="fileUrl" className="input-base" defaultValue={old('fileUrl')} maxLength={1000}
            placeholder="https://example.org/revision-notes.pdf" aria-invalid={Boolean(fileError)} aria-describedby={fileError ? 'resource-file-error' : undefined}
            onChange={() => setFileError('')} />
        </label>
        <Field name="fileType" label="File format *" initial={old('fileType') || 'PDF'} placeholder="PDF, DOCX or PPTX" required maxLength={25} />
        <DrivePicker driveId={driveId} setDriveId={value => { setDriveId(value); setFileError(''); }} />
        {fileError && <p id="resource-file-error" role="alert" className="col-span-full text-sm text-red-800">{fileError}</p>}
      </fieldset>
    </>}
    <Options name="status" label="Visibility" values={states} initial={item?.status || 'draft'} />
    {error && <p role="alert" className="col-span-full text-sm text-red-800">{error}</p>}
    {message}
    <FormActions busy={busy} blocked={uploadBusy} text="Save record" />
  </form>;
}

export function MemberEditor({ item, busy, message, onSave, onClose }: {
  item?: Submission; busy: boolean; message?: ReactNode; onSave: (data: unknown) => void; onClose: () => void;
}) {
  const old = (name: string) => String(item?.payload?.[name] ?? '');
  return <form className={formClasses} aria-busy={busy} onSubmit={event => {
    event.preventDefault();
    if (busy) return;
    const value = readFields(new FormData(event.currentTarget));
    const details = Object.fromEntries(['fullName', 'regNumber', 'email', 'phone', 'yearOfStudy', 'gender'].map(key => [key, value(key)]));
    onSave({ action: 'membership.save', id: item?.id, item: details });
  }}>
    <FormHeader title={item ? 'Edit member details' : 'Add membership application'} guidance="Fields marked with an asterisk are required." onClose={onClose} />
    <Field name="fullName" label="Full name *" placeholder="Amina Hassan" initial={old('fullName')} required maxLength={120} />
    <Field name="regNumber" label="MUHAS registration number *" placeholder="MUHAS/2026/01234" initial={old('regNumber')} required maxLength={64} />
    <Field name="email" label="Email address *" placeholder="student@example.com" initial={old('email')} type="email" required maxLength={254} />
    <Field name="phone" label="Phone number *" placeholder="+255 700 000 000" initial={old('phone')} type="tel" required maxLength={32} />
    <Options name="yearOfStudy" label="Year of study *" values={years.filter(year => year !== 'All Years')} initial={old('yearOfStudy')} empty="Choose a year" />
    <Field name="gender" label="Gender (optional)" placeholder="Student’s self-described gender" initial={old('gender')} maxLength={50} />
    {message}
    <FormActions busy={busy} text={item ? 'Save member details' : 'Add application'} />
  </form>;
}
