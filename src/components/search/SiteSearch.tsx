"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { BookOpen, CalendarDays, Newspaper, Search, X } from 'lucide-react';
import { sampleNews, sampleEvents, sampleResources } from '../../data/mockData';

type SearchResult = { title: string; detail: string; href: string; kind: string };

export const SiteSearch: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const q = query.trim().toLowerCase();

  const results = useMemo<SearchResult[]>(() => {
    if (!q) return [
      { title: 'Browse news and events', detail: 'Bulletin and event calendar', href: '/news', kind: 'News' },
      { title: 'Open the library', detail: 'Study resources and constitution', href: '/publication/library', kind: 'Library' },
      { title: 'Join TAPSA', detail: 'Membership information', href: '/membership', kind: 'Page' },
    ];
    const news: SearchResult[] = sampleNews.filter((item) => `${item.title} ${item.excerpt} ${item.category}`.toLowerCase().includes(q)).map((item) => ({ title: item.title, detail: `${item.category} · ${item.date} · Sample`, href: `/news/${item.slug}`, kind: 'News' }));
    const resources: SearchResult[] = sampleResources.filter((item) => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(q)).map((item) => ({ title: item.title, detail: `${item.category} · ${item.yearOfStudy}`, href: `/publication/library/${item.id}`, kind: 'Library' }));
    const events: SearchResult[] = sampleEvents.filter((item) => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(q)).map((item) => ({ title: item.title, detail: `${item.category} · ${item.date} · Sample event`, href: '/news?category=Events#events-heading', kind: 'Event' }));
    return [...news, ...resources, ...events].slice(0, 10);
  }, [q]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        returnFocus.current = document.activeElement as HTMLElement;
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setOpen(false); }
      else if (event.key === 'ArrowDown' && results.length) { event.preventDefault(); setSelected((value) => (value + 1) % results.length); }
      else if (event.key === 'ArrowUp' && results.length) { event.preventDefault(); setSelected((value) => (value - 1 + results.length) % results.length); }
      else if (event.key === 'Enter' && results[selected]) { event.preventDefault(); window.location.href = results[selected].href; }
      else if (event.key === 'Tab') {
        const focusable = Array.from(document.querySelectorAll<HTMLElement>('[data-site-search-control]'));
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); focusable[0]?.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('keydown', onKeyDown); };
  }, [open, results, selected]);

  useEffect(() => {
    if (!open) returnFocus.current?.focus();
  }, [open]);

  return <>
    <button type="button" onClick={(event) => { returnFocus.current = event.currentTarget; setOpen(true); }} aria-label="Search the site (Control or Command K)" className="no-print fixed bottom-20 right-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-forest-950 px-4 text-sm font-bold text-white shadow-lg hover:bg-forest-900"><Search className="h-4 w-4" />Search<span className="hidden rounded border border-white/30 px-1.5 py-0.5 text-[10px] sm:inline">⌘K</span></button>
    {open && <div className="no-print fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/50 p-4 pt-[12vh]" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><section role="dialog" aria-modal="true" aria-labelledby="site-search-title" className="w-full max-w-2xl overflow-hidden rounded-2xl border border-outline bg-white shadow-2xl"><h2 id="site-search-title" className="sr-only">Search TAPSA MUHAS</h2><div className="flex items-center gap-3 border-b border-outline px-4"><Search className="h-5 w-5 shrink-0 text-emerald-800" /><input ref={inputRef} data-site-search-control type="search" value={query} onChange={(event) => { setQuery(event.target.value); setSelected(0); }} placeholder="Search news, library, and events…" aria-label="Search news, library, and events" className="h-14 min-w-0 flex-1 bg-transparent text-sm text-forest-950 outline-none" /><button data-site-search-control type="button" onClick={() => setOpen(false)} aria-label="Close search" className="grid h-11 w-11 place-items-center rounded-lg text-body-grey hover:bg-mint"><X className="h-5 w-5" /></button></div><p className="px-4 pt-3 text-xs text-body-grey">Use ↑ and ↓ to move, Enter to open, Esc to close.</p><p className="sr-only" aria-live="polite">{results.length ? `${results.length} results. ${results[selected]?.title} selected.` : 'No results.'}</p><ul className="max-h-[55vh] overflow-y-auto p-2" aria-label="Search results">{results.map((result, index) => <li key={`${result.kind}-${result.href}-${result.title}`}><Link data-site-search-control href={result.href} onClick={() => setOpen(false)} onMouseEnter={() => setSelected(index)} aria-label={`${result.kind}: ${result.title}${selected === index ? ', selected' : ''}`} className={`flex min-h-14 items-center gap-3 rounded-lg px-3 py-2 ${selected === index ? 'bg-mint' : 'hover:bg-mint/60'}`}><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-forest-950 text-white">{result.kind === 'Library' ? <BookOpen className="h-4 w-4" /> : result.kind === 'Event' ? <CalendarDays className="h-4 w-4" /> : <Newspaper className="h-4 w-4" />}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-forest-950">{result.title}</span><span className="block truncate text-xs text-body-grey">{result.detail}</span></span><span className="text-[10px] font-bold uppercase text-emerald-800">{result.kind}</span></Link></li>)}</ul>{!results.length && <p className="p-8 text-center text-sm text-body-grey">No matching pages or records.</p>}<div className="border-t border-outline px-4 py-3 text-[11px] text-body-grey">Search uses the sample content currently available on this site.</div></section></div>}
  </>;
};
