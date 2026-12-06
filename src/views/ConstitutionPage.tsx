"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Copy, Download, ExternalLink, FileText, Printer, Search } from 'lucide-react';

const constitutionPdf = '/files/constitution.pdf';
const articles = [
  { id: 'article-1', number: 1, title: 'The Identity' },
  { id: 'article-2', number: 2, title: 'Interpretation' },
  { id: 'article-3', number: 3, title: 'Status' },
  { id: 'article-4', number: 4, title: 'Objectives of the Association' },
  { id: 'article-5', number: 5, title: 'Functions' },
  { id: 'article-6', number: 6, title: 'Membership and Privileges' },
  { id: 'article-7', number: 7, title: 'Organs of the Association and Their Functions' },
  { id: 'article-8', number: 8, title: 'Duties of the Executive Officials' },
  { id: 'article-9', number: 9, title: 'Standing Committees' },
  { id: 'article-10', number: 10, title: 'Election' },
  { id: 'article-11', number: 11, title: 'Finance and Property' },
  { id: 'article-12', number: 12, title: 'Constitution Amendment' },
  { id: 'article-13', number: 13, title: 'TAPSA Chapters' },
  { id: 'article-14', number: 14, title: 'Miscellaneous Provisions' },
];

function ArticleCopyLink({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy this article link:', url);
    }
  };
  return <button type="button" onClick={copy} className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-link-blue hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label={`Copy link to article ${id.replace('article-', '')}`}>
    {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}{copied ? 'Copied' : 'Copy link'}
    <span className="sr-only" aria-live="polite">{copied ? 'Article link copied' : ''}</span>
  </button>;
}

export const ConstitutionPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(articles[0].id);
  const filteredArticles = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return articles.filter((article) => !needle || `article ${article.number} ${article.title}`.toLocaleLowerCase().includes(needle));
  }, [query]);

  useEffect(() => {
    const nodes = articles.map(({ id }) => document.getElementById(id)).filter((node): node is HTMLElement => Boolean(node));
    if (!('IntersectionObserver' in window) || !nodes.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveArticle(visible[0].target.id);
    }, { rootMargin: '-100px 0px -65% 0px', threshold: 0 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [filteredArticles]);

  const printDocument = () => window.print();

  return (
    <div className="constitution-page flex min-h-screen flex-col bg-surface">
      <section className="bg-forest-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-10">
          <Link href="/about" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/85 hover:text-white"><ArrowLeft className="h-4 w-4" aria-hidden="true" />About TAPSA</Link>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">Governing document</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">TAPSA Constitution</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85">The supplied national constitution, with the document’s article headings and an in-page PDF reader.</p>
        </div>
      </section>

      <section className="no-print border-b border-outline bg-mint/45">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-outline bg-white text-emerald-800"><FileText className="h-5 w-5" aria-hidden="true" /></span>
            <div>
              <h2 className="font-display font-bold text-forest-950">TAPSA Constitution 2021 · Revised 2025</h2>
              <p className="mt-1 text-xs text-body-grey">Revision year is shown in the supplied PDF; no exact amendment date is stated.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={constitutionPdf} download className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white hover:bg-primary-hover"><Download className="h-4 w-4" aria-hidden="true" />Download PDF</a>
            <a href={constitutionPdf} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-outline bg-white px-4 text-sm font-bold text-forest-950 hover:bg-mint"><ExternalLink className="h-4 w-4" aria-hidden="true" />Open PDF</a>
            <button type="button" onClick={printDocument} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-outline bg-white px-4 text-sm font-bold text-forest-950 hover:bg-mint"><Printer className="h-4 w-4" aria-hidden="true" />Print page</button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-10 lg:py-12">
        <aside className="constitution-toc no-print self-start lg:sticky lg:top-20">
          <label htmlFor="constitution-search" className="mb-2 block text-sm font-bold text-forest-950">Search articles</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-body-grey" aria-hidden="true" />
            <input id="constitution-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search article headings" className="min-h-11 w-full rounded-lg border border-outline bg-white py-2 pl-9 pr-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
          </div>
          <p className="mt-2 text-xs text-body-grey" aria-live="polite">{filteredArticles.length} of {articles.length} article headings</p>
          <nav aria-label="Constitution table of contents" className="mt-4 max-h-[55vh] space-y-1 overflow-y-auto border-l border-outline pl-2">
            {filteredArticles.map((article) => <a key={article.id} href={`#${article.id}`} aria-current={activeArticle === article.id ? 'location' : undefined} className={`flex min-h-10 items-center rounded-r-md px-3 py-2 text-sm leading-5 transition-colors hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${activeArticle === article.id ? 'border-l-2 border-emerald-700 bg-mint font-semibold text-forest-950' : 'text-body-grey'}`}>
              {article.number}. {article.title}
            </a>)}
          </nav>
        </aside>

        <div className="constitution-document min-w-0">
          <div className="mb-5 rounded-xl border border-dashed border-outline-strong bg-mint/40 p-4 text-sm leading-6 text-body-grey">
            Article headings below are taken from the supplied PDF. Expand an entry to jump to the official text in the PDF viewer. Use the PDF viewer’s search for full-text searches.
          </div>
          <div className="space-y-3">
            {filteredArticles.map((article) => <details key={article.id} id={article.id} className="constitution-article scroll-mt-24 rounded-xl border border-outline bg-white open:border-emerald-500 open:bg-mint/25">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-display font-bold text-forest-950 marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-5">
                <span>Article {article.number}: {article.title}</span><span aria-hidden="true" className="text-xl font-normal text-emerald-800">+</span>
              </summary>
              <div className="border-t border-outline px-4 py-4 sm:px-5">
                <p className="text-sm leading-6 text-body-grey">The full wording is in the official PDF. Open the document at its first page, then use the PDF viewer’s search to find “Article {article.number}”.</p>
                <a href={constitutionPdf} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Read in the PDF <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
                <ArticleCopyLink id={article.id} />
              </div>
            </details>)}
            {!filteredArticles.length && <div className="rounded-xl border border-outline bg-mint/40 p-8 text-center text-sm text-body-grey">No article headings match “{query}”. <button type="button" onClick={() => setQuery('')} className="font-bold text-link-blue underline">Clear search</button></div>}
          </div>

          <section className="pdf-viewer mt-10" aria-labelledby="pdf-title">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
              <div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Official document</p><h2 id="pdf-title" className="mt-1 font-display text-xl font-bold text-forest-950">Read the full constitution</h2></div>
              <a href={constitutionPdf} download className="no-print inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline"><Download className="h-4 w-4" aria-hidden="true" />Download for offline reading</a>
            </div>
            <iframe src={constitutionPdf} title="TAPSA Constitution 2021, revised 2025" loading="lazy" className="constitution-pdf h-[70vh] min-h-[520px] w-full rounded-xl border border-outline bg-white sm:h-[82vh]" />
            <p className="mt-2 text-xs text-body-grey">If your browser does not display PDFs, use the download link above.</p>
          </section>
        </div>
      </div>
    </div>
  );
};
