'use client';

import Link from 'next/link';
import { Archive, BookOpen, FileImage, History, Images, Inbox, Newspaper, Plus, Search, UserRound, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { resourceTypes, years } from '../../lib/portal/resources';
import { states, submissionKinds, submissionStates, workspacePageSize } from '../../lib/portal/schema';
import type { AuditEntry, ContentItem, ContentKind, Submission, SubmissionKind } from '../../lib/portal/schema';
import { ContentEditor, MemberEditor, contentNames, control, human, panel, primary } from './ConsoleEditor';

type Screen = 'overview' | 'news' | 'academics' | 'media' | 'members' | 'leadership' | 'inbox' | 'audit';
type Row = ContentItem | Submission | AuditEntry;
type WorkspaceResult = { rows?: Row[]; total?: number; counts?: number[] };
type Editor = { type: 'content'; item?: ContentItem } | { type: 'member'; item?: Submission };
type Notice = { text: string; error?: boolean };

const root = '/console-x';
const headings: Record<Screen, [string, string]> = {
  overview: ['Overview', 'Manage the chapter website and student applications.'],
  news: ['News & events', 'Create announcements, schedule events and manage what students see.'],
  academics: ['Academics', 'Organize the study materials students can find in the library.'],
  media: ['Media', 'Manage chapter photo albums and gallery images.'],
  members: ['Members', 'Add applications, correct member information and record review outcomes.'],
  leadership: ['Leadership', 'Manage officers, committee terms and portraits on the website.'],
  inbox: ['Student inbox', 'Review requests and messages submitted through the website.'],
  audit: ['Admin activity', 'Review the history of changes made through the console.'],
};
const overviewCards = [
  { text: 'New submissions', href: root + '/inbox', icon: Inbox },
  { text: 'Membership applications', href: root + '/members', icon: Users },
  { text: 'Published records', href: root + '/news', icon: Newspaper },
  { text: 'Admin activity', href: root + '/audit', icon: History },
];
const overviewActions = [
  { text: 'Manage news & events', href: root + '/news', icon: Newspaper },
  { text: 'Manage academic resources', href: root + '/academics', icon: BookOpen },
  { text: 'Manage photo albums', href: root + '/media', icon: Images },
  { text: 'Update leadership', href: root + '/leadership', icon: UserRound },
  { text: 'Review student inbox', href: root + '/inbox', icon: Inbox },
];
const auditTitles: Record<string, string> = {
  'content.save': 'Content saved', 'content.archive': 'Content archived', 'content.status.draft': 'Moved to draft',
  'content.status.published': 'Content published', 'content.status.archived': 'Content archived',
  'membership.added': 'Membership application added', 'membership.updated': 'Member details updated',
  'auth.sign-in': 'Signed in', 'auth.sign-out': 'Signed out',
};

function timestamp(value: string) {
  return new Date(value).toLocaleString('en-TZ', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Dar_es_Salaam' });
}

async function workspace(options: { params?: Record<string, string>; payload?: unknown; signal?: AbortSignal }): Promise<WorkspaceResult> {
  const { params, payload, signal } = options;
  const url = root + '/api/workspace' + (params ? '?' + new URLSearchParams(params) : '');
  const response = await fetch(url, payload
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }
    : { cache: 'no-store', signal });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(data.error || 'Could not connect to the console.');
  return data;
}

function Status({ value }: { value: string }) {
  const colors = value === 'approved' || value === 'published' ? 'bg-emerald-100 text-emerald-900'
    : value === 'new' || value === 'draft' ? 'bg-amber-100 text-amber-900'
    : value === 'rejected' ? 'bg-red-100 text-red-900' : 'bg-slate-100 text-slate-700';
  return <span className={'inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-bold capitalize ' + colors}>{human(value)}</span>;
}

function Feedback({ notice, inForm = false }: { notice: Notice; inForm?: boolean }) {
  return <p role={notice.error ? 'alert' : 'status'} className={'break-words rounded-lg border p-3 text-sm font-semibold ' +
    (notice.error ? 'border-red-200 bg-red-50 text-red-900' : 'border-emerald-200 bg-emerald-50 text-emerald-900') +
    (inForm ? ' col-span-full' : '')}>{notice.text}</p>;
}

export function AdminWorkspace({ screen, initialSubmission }: { screen: Screen; initialSubmission?: SubmissionKind }) {
  const [kind, setKind] = useState<ContentKind>(screen === 'academics' ? 'resource' : screen === 'media' ? 'album' : screen === 'leadership' ? 'leader' : 'news');
  const [submission, setSubmission] = useState<SubmissionKind | ''>(screen === 'members' ? 'membership' : initialSubmission ?? '');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<WorkspaceResult>({});
  const [editor, setEditor] = useState<Editor | null>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState<Notice | null>(null);
  const [revision, setRevision] = useState(0);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [year, setYear] = useState('');
  const editorRegion = useRef<HTMLDivElement>(null);
  const editorTrigger = useRef<HTMLElement | null>(null);
  const inFlight = useRef(false);

  const academics = screen === 'academics';
  const contentScreen = academics || screen === 'news' || screen === 'media' || screen === 'leadership';
  const inbox = screen === 'members' || screen === 'inbox';
  const tab = contentScreen ? 'content' : inbox ? 'inbox' : screen;

  useEffect(() => {
    const timer = setTimeout(() => { setFilter(search.trim()); setPage(0); }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const abort = new AbortController();
    setLoading(true);
    setLoadError('');
    const params = { tab, page: String(page), search: filter, status, category, year, ...(tab === 'content' ? { kind } : tab === 'inbox' && submission ? { kind: submission } : {}) };
    workspace({ params, signal: abort.signal })
      .then(result => {
        if (abort.signal.aborted) return;
        const last = Math.max(0, Math.ceil((result.total ?? 0) / workspacePageSize) - 1);
        if (page > last) setPage(last);
        else setData(result);
      })
      .catch((error: Error) => { if (!abort.signal.aborted) { setData({}); setLoadError(error.message); } })
      .finally(() => { if (!abort.signal.aborted) setLoading(false); });
    return () => abort.abort();
  }, [tab, kind, submission, page, revision, filter, status, category, year]);

  useEffect(() => {
    if (editor) {
      editorRegion.current?.focus({ preventScroll: true });
      editorRegion.current?.scrollIntoView({ block: 'start' });
    }
  }, [editor]);

  function openEditor(value: Editor, trigger: HTMLElement) {
    editorTrigger.current = trigger;
    setNotice(null);
    setEditor(value);
  }

  function closeEditor() {
    setEditor(null);
    setNotice(null);
    editorTrigger.current?.focus();
  }

  async function save(payload: unknown, text: string, close = false) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setNotice(null);
    try {
      await workspace({ payload });
      if (close) closeEditor();
      setNotice({ text });
      setRevision(value => value + 1);
    } catch (error) {
      setNotice({ text: error instanceof Error ? error.message : 'Could not save the update.', error: true });
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  function contentStatus(record: ContentItem, next: typeof states[number]) {
    if (next === 'archived' && !window.confirm('Archive “' + record.title + '”? It will be removed from the public website and can be restored as a draft.')) return;
    void save({ action: 'content.status', id: record.id, status: next }, next === 'published' ? 'Published to the website.' : next === 'draft' ? 'Saved as a draft.' : 'Archived. You can restore it as a draft.');
  }

  function review(row: Submission, next: string) {
    if (row.kind === 'membership' && next === 'approved' && !window.confirm('Confirm that you verified this membership payment before approving the application.')) return;
    if (next === 'archived' && !window.confirm('Archive this ' + human(row.kind) + ' record? You can reopen it from the Archived filter.')) return;
    void save({ action: 'submission.status', id: row.id, status: next }, next === 'archived' ? 'Submission archived.' : 'Review status updated.');
  }

  const rows = data.rows ?? [];
  const total = data.total ?? 0;
  const formFeedback = notice && <Feedback notice={notice} inForm />;
  const hasFilters = Boolean(filter || status || category || year || (screen === 'inbox' && submission));
  const tabs: ContentKind[] = ['news', 'event'];
  const captions: Partial<Record<ContentKind, string>> = { news: 'Articles', event: 'Events' };

  return <div className="space-y-5 sm:space-y-6">
    <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">{headings[screen][0]}</h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{headings[screen][1]}</p>
      </div>
      {(contentScreen || screen === 'members') && <button type="button" className={primary + ' w-full shrink-0 sm:w-auto'} disabled={busy || Boolean(editor)}
        onClick={event => openEditor({ type: contentScreen ? 'content' : 'member' }, event.currentTarget)}>
        <Plus size={18} aria-hidden="true" />{academics ? 'Add resource' : contentScreen ? 'Add ' + contentNames[kind] : 'Add application'}
      </button>}
    </header>

    {academics && <div className="flex flex-wrap gap-2">
      <Link className={control} href="/publication/library"><BookOpen size={17} aria-hidden="true" /> View student library</Link>
      <Link className={control} href={root + '/inbox?kind=resource-request'} prefetch={false}><Inbox size={17} aria-hidden="true" /> Student requests</Link>
    </div>}
    {screen === 'media' && <Link className={control} href={root + '/academics'} prefetch={false}><BookOpen size={17} aria-hidden="true" /> Manage academic resources</Link>}

    {notice && !editor && <Feedback notice={notice} />}
    {loadError && <div className={panel + ' flex flex-wrap items-center justify-between gap-2'}>
      <p role="alert" className="text-sm text-red-900">{loadError}</p>
      <button type="button" className={control} onClick={() => setRevision(value => value + 1)}>Retry</button>
    </div>}

    {screen === 'news' && <div aria-label="Content type" className="grid grid-cols-2 gap-2 sm:flex">
      {tabs.map(value => <button key={value} type="button" disabled={busy || Boolean(editor)} aria-pressed={kind === value}
        className={kind === value ? primary : control} onClick={() => { setKind(value); setStatus(''); setSearch(''); setPage(0); setNotice(null); }}>{captions[value]}</button>)}
    </div>}

    {editor && <div ref={editorRegion} tabIndex={-1} className="scroll-mt-4 outline-none">
      {editor.type === 'content' ? <ContentEditor key={editor.item?.id ?? kind} kind={kind} item={editor.item} busy={busy} message={formFeedback}
        onClose={closeEditor} onSave={item => void save({ action: 'content.save', item }, 'Record saved.', true)} />
        : <MemberEditor key={editor.item?.id ?? 'member'} item={editor.item} busy={busy} message={formFeedback}
          onClose={closeEditor} onSave={item => void save(item, 'Membership application saved.', true)} />}
    </div>}

    {screen === 'overview' ? <>
      <div className="grid gap-3 min-[460px]:grid-cols-2 xl:grid-cols-4" aria-busy={loading}>
        {overviewCards.map(({ text, href, icon: Icon }, index) => <Link href={href} key={text} prefetch={false} className={panel + ' transition-colors hover:border-emerald-400'}>
          <Icon size={20} aria-hidden="true" className="mb-3 text-emerald-800" />
          <p className="font-display text-3xl font-extrabold text-forest-950">{data.counts?.[index] ?? '—'}</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">{text}</p>
        </Link>)}
      </div>
      <section className={panel}>
        <h2 className="font-display text-lg font-extrabold text-forest-950">Quick actions</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {overviewActions.map(({ text, href, icon: Icon }) => <Link key={href} href={href} prefetch={false} className={control + ' justify-start'}><Icon size={17} aria-hidden="true" />{text}</Link>)}
        </div>
      </section>
    </> : <>
      <div className={panel + ' grid items-end gap-3 sm:grid-cols-2 ' + (academics ? 'xl:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]' : 'md:grid-cols-[minmax(0,2fr)_repeat(2,minmax(0,1fr))]')}>
        <label className="grid gap-1.5 text-sm font-semibold">Search records
          <span className="relative min-w-0">
            <Search size={17} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input className="input-base pl-9" style={{ paddingInlineStart: '2.25rem' }} type="search" maxLength={120} value={search}
              placeholder={inbox ? 'Name, email or reference' : screen === 'audit' ? 'Action or target type' : academics ? 'Title, course name, code or exam year' : 'Title or URL slug'}
              onChange={event => setSearch(event.target.value)} />
          </span>
        </label>
        {screen === 'inbox' && <label className="grid gap-1.5 text-sm font-semibold">Submission type
          <select className="input-base capitalize" value={submission} onChange={event => { setSubmission(event.target.value as SubmissionKind | ''); setPage(0); }}>
            <option value="">All types</option>{submissionKinds.map(value => <option key={value} value={value}>{human(value)}</option>)}
          </select>
        </label>}
        {academics && <>
          <label className="grid min-w-0 gap-1.5 text-sm font-semibold">Resource type
            <select className="input-base" value={category} onChange={event => { setCategory(event.target.value); setPage(0); }}>
              <option value="">All types</option>{resourceTypes.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label className="grid min-w-0 gap-1.5 text-sm font-semibold">Year of study
            <select className="input-base" value={year} onChange={event => { setYear(event.target.value); setPage(0); }}>
              <option value="">Any year</option>{years.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
        </>}
        {(contentScreen || inbox) && <label className="grid gap-1.5 text-sm font-semibold">{contentScreen ? 'Visibility' : 'Review status'}
          <select className="input-base capitalize" value={status} onChange={event => { setStatus(event.target.value); setPage(0); }}>
            <option value="">All statuses</option>{(contentScreen ? states : submissionStates).map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>}
      </div>

            <section aria-label="Records" aria-busy={loading} className="space-y-3">
        {loading && <p role="status" className={panel + ' text-sm text-slate-600'}>Loading records…</p>}
        {!loading && !loadError && <>
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <p role="status" className="text-sm font-semibold text-slate-600">{total.toLocaleString()} {academics ? total === 1 ? 'resource' : 'resources' : total === 1 ? 'record' : 'records'}</p>
            {hasFilters && <button type="button" className="min-h-11 rounded-lg px-2 text-sm font-bold text-emerald-800 hover:underline" onClick={() => {
              setSearch(''); setFilter(''); setStatus(''); setCategory(''); setYear(''); setPage(0);
              if (screen === 'inbox') setSubmission('');
            }}>Clear all filters</button>}
          </div>
          {rows.length === 0 && <div className={panel + ' py-8 text-center'}>
            <h2 className="font-display font-extrabold text-forest-950">{hasFilters ? 'No matching records' : 'No records yet'}</h2>
            <p className="mt-1 text-sm text-slate-600">{hasFilters ? 'Try a different search or filter.' : academics ? 'Add a book, set of notes or past paper to get started.' : contentScreen ? 'Use the Add button to create your first record.' : 'New entries will appear here.'}</p>
          </div>}
          {rows.map(row => {
            if ('title' in row) {
              const next = row.status === 'archived' || row.status === 'published' ? 'draft' : 'published';
              const action = row.status === 'archived' ? 'Restore to draft' : row.status === 'published' ? 'Unpublish' : 'Publish';
              return <article key={row.id} className={panel + ' flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between'}>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2"><h2 className="font-display text-lg font-bold break-words text-forest-950">{row.title}</h2><Status value={row.status} /></div>
                  <p className="mt-1 text-sm text-slate-600">Updated {timestamp(row.updated_at)}</p>
                  {row.kind === 'resource' && <div className="mt-2 space-y-1">
                    <p className="break-words text-sm font-semibold text-emerald-800">{[row.data.category, row.data.yearOfStudy, row.data.semester, row.data.academicYear, row.data.fileType].filter(Boolean).join(' · ')}</p>
                    {(row.data.courseCode || row.data.courseName) && <p className="break-words text-sm text-slate-700">{[row.data.courseCode, row.data.courseName].filter(Boolean).join(' · ')}</p>}
                  </div>}
                  {row.kind === 'leader' && <p className="mt-1 text-sm text-slate-700">{row.data.role}{row.data.term ? ' · ' + row.data.term : ''}</p>}
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button type="button" className={control} disabled={busy || Boolean(editor)} onClick={event => openEditor({ type: 'content', item: row }, event.currentTarget)}>Edit</button>
                  {row.kind === 'resource' && row.status === 'published' && <Link className={control} href={'/publication/library/' + (row.slug === 'tapsa-constitution' ? '4' : row.id)}>View in library</Link>}
                  <button type="button" className={next === 'published' ? primary : control} disabled={busy || Boolean(editor)} onClick={() => contentStatus(row, next)}>{action}</button>
                  {row.status !== 'archived' && <button type="button" className={control + ' text-red-800'} disabled={busy || Boolean(editor)} onClick={() => contentStatus(row, 'archived')}><Archive size={15} aria-hidden="true" /> Archive</button>}
                </div>
              </article>;
            }
            if ('payload' in row) {
              const title = row.payload.fullName || row.payload.subject || row.payload.title || row.payload.name || human(row.kind);
              return <details key={row.id} className={panel + ' group'}>
                <summary className="min-h-11 cursor-pointer break-words rounded-lg font-semibold text-forest-950">
                  <span className="ml-1 mr-2 capitalize">{title}</span><Status value={row.status} />
                  <span className="ml-5 mt-1 block text-sm font-normal text-slate-600">{timestamp(row.created_at)}{screen === 'inbox' ? ' · ' + human(row.kind) : ''}</span>
                </summary>
                <p className="mt-3 break-all font-mono text-xs text-slate-600">{row.reference}</p>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">{Object.entries(row.payload).filter(([key, value]) => key !== 'website' && value !== '' && value != null).map(([key, value]) =>
                  <div key={key} className="min-w-0 rounded-lg bg-slate-50 p-3">
                    <dt className="text-xs font-bold capitalize text-slate-700">{human(key)}</dt>
                    <dd className="mt-1 whitespace-pre-wrap break-words text-sm">{typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}</dd>
                  </div>)}</dl>
                {row.kind === 'membership' && <section aria-label="Payment receipt" className="mt-4 rounded-lg border border-slate-200 p-3">
                  <h3 className="text-sm font-bold text-forest-950">Payment receipt</h3>
                  {row.hasReceipt ? <a className={control + ' mt-2'} href={root + '/api/workspace/receipt?id=' + row.id} target="_blank" rel="noreferrer">
                    <FileImage size={16} aria-hidden="true" /> Open payment screenshot
                  </a> : <p className="mt-1 text-sm text-slate-600">{row.receiptChannel === 'whatsapp'
                    ? 'WhatsApp selected. Match the screenshot to the application reference in the TAPSA chat.'
                    : 'No screenshot is attached to this application.'}</p>}
                  {row.status === 'approved' && <p className="mt-2 text-sm font-semibold text-emerald-900">Payment verified. Share the community invite using the member’s contact details.</p>}
                </section>}
                <form className="mt-4 flex flex-wrap items-end gap-2 border-t border-slate-200 pt-4" onSubmit={event => {
                  event.preventDefault();
                  const next = String(new FormData(event.currentTarget).get('status'));
                  if (next !== row.status) review(row, next);
                }}>
                  <label className="min-w-40 grow text-sm font-semibold sm:grow-0">Review status
                    <select className="input-base mt-1 capitalize" name="status" key={row.status} defaultValue={row.status}>{submissionStates.map(value =>
                      <option key={value} value={value}>{row.kind === 'membership' && value === 'approved' ? 'Approved · payment verified' : value}</option>)}</select>
                  </label>
                  <button className={primary} disabled={busy || Boolean(editor)}>Save status</button>
                  {row.kind === 'membership' && <button type="button" className={control} disabled={busy || Boolean(editor)} onClick={event => openEditor({ type: 'member', item: row }, event.currentTarget)}>Edit details</button>}
                  {row.status !== 'archived' && <button type="button" className={control + ' text-red-800'} disabled={busy || Boolean(editor)} onClick={() => review(row, 'archived')}><Archive size={15} aria-hidden="true" /> Archive</button>}
                </form>
              </details>;
            }
            return <article key={row.id} className={panel}>
              <h2 className="font-display text-base font-bold text-forest-950">{auditTitles[row.action] ?? human(row.action)}</h2>
              <p className="mt-1 break-words text-sm text-slate-600">{timestamp(row.created_at)} · {human(row.target)}</p>
              <details className="mt-2">
                <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">View log details</summary>
                <dl className="grid gap-2 break-all text-xs text-slate-700 sm:grid-cols-2">
                  <div><dt className="font-bold">Operator ID</dt><dd>{row.actor_id}</dd></div>
                  {row.target_id && <div><dt className="font-bold">Record ID</dt><dd>{row.target_id}</dd></div>}
                </dl>
              </details>
            </article>;
          })}
        </>}
      </section>
      {total > workspacePageSize && <nav aria-label="Record pages" className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" className={control} disabled={page === 0 || loading} onClick={() => setPage(value => value - 1)}>Previous</button>
        <span className="text-sm text-slate-600">Page {page + 1} of {Math.ceil(total / workspacePageSize)}</span>
        <button type="button" className={control} disabled={loading || (page + 1) * workspacePageSize >= total} onClick={() => setPage(value => value + 1)}>Next</button>
      </nav>}
    </>}
  </div>;
}
