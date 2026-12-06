"use client";

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { sampleResources } from '../data/mockData';
import { ArrowLeft, BookOpen, Calendar, Download, ExternalLink, FileText, HardDrive, LockKeyhole, Share2 } from 'lucide-react';
import { BookmarkButton } from '../components/library/BookmarkButton';

export const ResourceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const resource = sampleResources.find((item) => item.id === id);

  if (!resource) return <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center gap-4 px-5 py-28 text-center">
    <BookOpen className="h-10 w-10 text-emerald-800" aria-hidden="true" /><h1 className="font-display text-2xl font-bold text-forest-950">Resource not found</h1><p className="text-body-grey">The requested sample record does not exist.</p><Link href="/publication/library" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 font-bold text-white">Back to library</Link>
  </div>;

  const shareWhatsApp = () => {
    const message = encodeURIComponent(`${resource.title} — ${window.location.href}`);
    window.open(`https://wa.me/?text=${message}`, '_blank', 'noopener,noreferrer');
  };
  const related = sampleResources.filter((item) => item.id !== resource.id && (item.category === resource.category || item.yearOfStudy === resource.yearOfStudy)).slice(0, 3);
  const fileAvailable = Boolean(resource.fileUrl) && resource.access !== 'Members only';

  return <div className="flex min-h-screen flex-col bg-surface">
    <section className="bg-forest-950 py-10 text-white sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Link href="/publication/library" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/85 hover:text-white"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to library</Link>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85"><span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5">{resource.category}</span><span className="rounded-full border border-white/25 px-3 py-1.5">{resource.yearOfStudy}</span><span className="rounded-full bg-white/10 px-3 py-1.5">Sample record</span></div>
        <h1 className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">{resource.title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-white/85">{resource.description}</p>
      </div>
    </section>

    <div className="mx-auto grid w-full max-w-7xl flex-1 gap-8 px-5 py-9 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-10 lg:py-12">
      <div className="min-w-0">
        <section aria-labelledby="preview-heading">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Document preview</p><h2 id="preview-heading" className="mt-1 font-display text-xl font-bold text-forest-950">{resource.fileUrl ? 'In-browser PDF preview' : 'Preview unavailable'}</h2></div>
            {fileAvailable && resource.fileUrl && <a href={resource.fileUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline"><ExternalLink className="h-4 w-4" aria-hidden="true" />Open PDF separately</a>}
          </div>
          {fileAvailable && resource.fileUrl ? <iframe src={resource.fileUrl} title={`${resource.title} PDF preview`} loading="lazy" className="h-[70vh] min-h-[460px] w-full rounded-xl border border-outline bg-white sm:h-[78vh]" /> : <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-dashed border-outline-strong bg-mint/40 p-8 text-center"><FileText className="h-10 w-10 text-emerald-800" aria-hidden="true" /><p className="mt-3 font-display font-bold text-forest-950">{resource.access === 'Members only' ? 'Member preview is unavailable' : 'No file was supplied for this sample record.'}</p><p className="mt-2 max-w-md text-sm leading-6 text-body-grey">{resource.access === 'Members only' ? 'Member access is not configured in this app.' : 'The record can be previewed as metadata only. A real document must be provided before preview or download is available.'}</p></div>}
        </section>

        <section aria-labelledby="related-title" className="mt-10">
          <div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Continue exploring</p><h2 id="related-title" className="mt-1 font-display text-xl font-bold text-forest-950">Related materials</h2></div><Link href="/publication/library" className="text-sm font-semibold text-link-blue hover:underline">All resources</Link></div>
          {related.length ? <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((item) => <Link key={item.id} href={`/publication/library/${item.id}`} className="rounded-xl border border-outline bg-white p-4 hover:bg-mint/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><span className="text-xs font-semibold text-emerald-800">{item.category} · Sample</span><span className="mt-2 block font-display font-bold leading-snug text-forest-950">{item.title}</span></Link>)}
          </div> : <p className="mt-4 rounded-xl border border-outline bg-mint/30 p-4 text-sm text-body-grey">No related materials are available in the current sample set.</p>}
        </section>
      </div>

      <aside className="self-start lg:sticky lg:top-20">
        <section aria-labelledby="details-heading" className="rounded-xl border border-outline bg-white p-5">
          <h2 id="details-heading" className="font-display text-lg font-bold text-forest-950">Resource details</h2>
          <dl className="mt-4 divide-y divide-outline/70">
            <div className="flex justify-between gap-3 py-3 text-sm"><dt className="text-body-grey">Course</dt><dd className="text-right font-semibold text-forest-950">{resource.courseCode || 'Not specified'}</dd></div>
            <div className="flex justify-between gap-3 py-3 text-sm"><dt className="text-body-grey">Year</dt><dd className="text-right font-semibold text-forest-950">{resource.yearOfStudy}</dd></div>
            <div className="flex justify-between gap-3 py-3 text-sm"><dt className="text-body-grey">Semester</dt><dd className="text-right font-semibold text-forest-950">{resource.semester || 'Not specified'}</dd></div>
            <div className="flex justify-between gap-3 py-3 text-sm"><dt className="text-body-grey">File type</dt><dd className="flex items-center gap-1.5 text-right font-semibold text-forest-950"><FileText className="h-4 w-4 text-emerald-800" aria-hidden="true" />{resource.fileType}</dd></div>
            <div className="flex justify-between gap-3 py-3 text-sm"><dt className="text-body-grey">File size</dt><dd className="flex items-center gap-1.5 text-right font-semibold text-forest-950"><HardDrive className="h-4 w-4 text-emerald-800" aria-hidden="true" />{resource.fileSize}</dd></div>
            <div className="flex justify-between gap-3 py-3 text-sm"><dt className="text-body-grey">Date</dt><dd className="flex items-center gap-1.5 text-right font-semibold text-forest-950"><Calendar className="h-4 w-4 text-emerald-800" aria-hidden="true" />{resource.uploadedAt}</dd></div>
            <div className="flex justify-between gap-3 py-3 text-sm"><dt className="text-body-grey">Access</dt><dd className="flex items-center gap-1.5 text-right font-semibold text-forest-950">{resource.access === 'Members only' && <LockKeyhole className="h-4 w-4" aria-hidden="true" />}{resource.access || 'Not specified'}</dd></div>
          </dl>
          <p className="mt-2 border-t border-outline pt-3 text-xs leading-5 text-body-grey">Sample download count: {resource.downloadsCount}. Live download totals are not connected.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {fileAvailable && resource.fileUrl ? <a href={resource.fileUrl} download className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-bold text-white hover:bg-primary-hover"><Download className="h-4 w-4" aria-hidden="true" />Download</a> : <button type="button" disabled className="inline-flex min-h-11 flex-1 cursor-not-allowed items-center justify-center rounded-lg border border-outline px-3 text-sm font-semibold text-body-grey opacity-70">{resource.access === 'Members only' ? 'Members only' : 'File unavailable'}</button>}
            <BookmarkButton resourceId={resource.id} />
          </div>
          <button type="button" onClick={shareWhatsApp} className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-outline px-3 text-sm font-semibold text-forest-950 hover:bg-mint"><Share2 className="h-4 w-4" aria-hidden="true" />Share with WhatsApp</button>
          <a href={`mailto:tapsamuhas2019@gmail.com?subject=${encodeURIComponent(`Resource report: ${resource.title}`)}`} className="mt-3 inline-flex min-h-10 items-center text-xs font-semibold text-link-blue underline">Report a problem</a>
        </section>
        <p className="mt-3 text-xs leading-5 text-body-grey">Sample metadata is shown for demonstration. Verify the material and access rules with TAPSA before relying on this record.</p>
        <Link href="/publication/library#request-material-title" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-link-blue hover:underline">Request a different material <ArrowLeft className="h-4 w-4 rotate-180" aria-hidden="true" /></Link>
      </aside>
    </div>
  </div>;
};
