"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Archive, BookOpen, Download, FileText, Filter, Grid2X2, List, LockKeyhole, Search, X } from 'lucide-react';
import type { ResourceItem } from '../types';
import { resourceTypes, years } from '../lib/portal/resources';
import { getResources } from '../lib/api';
import { BookmarkButton } from '../components/library/BookmarkButton';
import { ResourceRequestForm } from '../components/library/ResourceRequestForm';

type SortOption = 'latest' | 'title' | 'downloads';
type ViewOption = 'grid' | 'list';
const all = 'all';
const unspecified = '__unspecified';
const viewStorageKey = 'tapsa-library-view';
const mainTypes = resourceTypes.slice(0, 3);

function LoadingSkeleton({ view }: { view: ViewOption }) {
  return <div aria-label="Loading library resources" aria-busy="true" className={view === 'grid' ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}>
    {Array.from({ length: 4 }, (_, index) => <div key={index} className="animate-pulse rounded-xl border border-outline bg-white p-5">
      <div className="h-4 w-28 rounded bg-mint" />
      <div className="mt-5 h-5 w-4/5 rounded bg-mint" />
      <div className="mt-3 h-4 w-full rounded bg-mint" />
      <div className="mt-2 h-4 w-2/3 rounded bg-mint" />
      <div className="mt-6 h-10 w-40 rounded bg-mint" />
    </div>)}
  </div>;
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const term = query.trim();
  if (!term) return text;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'ig'));
  return <>{parts.map((part, index) => part.toLocaleLowerCase() === term.toLocaleLowerCase() ? <mark key={index} className="rounded-sm bg-mint px-0.5 text-forest-950">{part}</mark> : part)}</>;
}

function ResourceCard({ resource, view, query }: { resource: ResourceItem; view: ViewOption; query: string }) {
  const TypeIcon = resource.fileType.toUpperCase() === 'ZIP' ? Archive : FileText;
  const fileAvailable = Boolean(resource.fileUrl) && resource.access !== 'Members only';
  return <article className={`flex min-w-0 rounded-xl border border-outline bg-white p-4 sm:p-5 ${view === 'list' ? 'flex-col gap-4 sm:flex-row sm:items-center sm:justify-between' : 'h-full flex-col'}`}>
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest-950"><TypeIcon className="h-3.5 w-3.5" aria-hidden="true" />{resource.category}</span>
        {resource.access === 'Members only' ? <span className="inline-flex items-center gap-1 rounded-full border border-outline px-2.5 py-1 text-xs font-semibold text-body-grey"><LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />Members only</span> : resource.access === 'Public' ? <span className="rounded-full border border-outline px-2.5 py-1 text-xs font-semibold text-body-grey">Public</span> : <span className="rounded-full border border-dashed border-outline px-2.5 py-1 text-xs text-body-grey">Access not specified</span>}
      </div>
      <h2 className="mt-3 font-display text-lg font-bold leading-snug text-forest-950"><Link href={`/publication/library/${resource.id}`} className="rounded hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><HighlightedText text={resource.title} query={query} /></Link></h2>
      <p className="mt-2 text-sm leading-6 text-body-grey"><HighlightedText text={resource.description} query={query} /></p>
      <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-body-grey">
        {(resource.courseCode || resource.courseName) && <div><dt className="inline font-semibold">Course: </dt><dd className="inline">{[resource.courseCode, resource.courseName].filter(Boolean).join(' · ')}</dd></div>}
        <div><dt className="inline font-semibold">Year: </dt><dd className="inline">{resource.yearOfStudy}</dd></div>
        {resource.semester && <div><dt className="inline font-semibold">Semester: </dt><dd className="inline">{resource.semester}</dd></div>}
        {resource.academicYear && <div><dt className="inline font-semibold">Academic year: </dt><dd className="inline">{resource.academicYear}</dd></div>}
        <div><dt className="inline font-semibold">File: </dt><dd className="inline">{resource.fileType}{resource.fileSize && " · " + resource.fileSize}</dd></div>
        <div><dt className="inline font-semibold">Date: </dt><dd className="inline">{resource.uploadedAt}</dd></div>
      </dl>
    </div>
    <div className={`mt-5 flex flex-wrap items-center gap-2 border-t border-outline pt-4 ${view === 'list' ? 'sm:mt-0 sm:shrink-0 sm:border-0 sm:pt-0' : ''}`}>
      <Link href={`/publication/library/${resource.id}`} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-mint px-4 text-sm font-bold text-forest-950 hover:bg-mint-fresh focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Preview</Link>
      {fileAvailable && resource.fileUrl ? <a href={resource.fileUrl} download={resource.fileUrl.startsWith("/")||undefined} target={resource.fileUrl.startsWith("/")?undefined:"_blank"} rel={resource.fileUrl.startsWith("/")?undefined:"noopener noreferrer"} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"><Download className="h-4 w-4" aria-hidden="true" />{resource.fileUrl.startsWith("/")?"Download":"Open file"}</a> : <button type="button" disabled title={resource.access === 'Members only' ? 'Member access is not configured' : 'No downloadable file has been supplied'} className="inline-flex min-h-11 cursor-not-allowed items-center rounded-lg border border-outline bg-white px-4 text-sm font-bold text-body-grey opacity-70">{resource.access === 'Members only' ? 'Members only' : 'File unavailable'}</button>}
      <BookmarkButton resourceId={resource.id} />
    </div>
  </article>;
}

export const LibraryPage: React.FC = () => {
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [type, setType] = useState(all);
  const [year, setYear] = useState(all);
  const [semester, setSemester] = useState(all);
  const [course, setCourse] = useState(all);
  const [access, setAccess] = useState(all);
  const [sort, setSort] = useState<SortOption>('latest');
  const [view, setView] = useState<ViewOption>('grid');
  const [initialized, setInitialized] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    let current = true;
    getResources().then((items) => {
      if (current) setResources(items.filter((item) => Boolean(item.fileUrl)));
    }).catch(() => {
      if (current) setLoadError(true);
    }).finally(() => {
      if (current) setLoading(false);
    });
    return () => { current = false; };
  }, []);

  useEffect(() => {
    try {
      const savedView = localStorage.getItem(viewStorageKey);
      if (savedView === 'grid' || savedView === 'list') setView(savedView);
    } catch { /* Keep the default layout when storage is unavailable. */ }

    const readUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setSearchInput(params.get('q') || '');
      setType(params.get('type') || all);
      setYear(params.get('year') || all);
      setSemester(params.get('semester') || all);
      setCourse(params.get('course') || all);
      setAccess(params.get('access') || all);
      const querySort = params.get('sort');
      setSort(querySort === 'title' || querySort === 'downloads' ? querySort : 'latest');
      setInitialized(true);
    };
    readUrl();
    window.addEventListener('popstate', readUrl);
    return () => window.removeEventListener('popstate', readUrl);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(searchInput.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!initialized) return;
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (type !== all) params.set('type', type);
    if (year !== all) params.set('year', year);
    if (semester !== all) params.set('semester', semester);
    if (course !== all) params.set('course', course);
    if (access !== all) params.set('access', access);
    if (sort !== 'latest') params.set('sort', sort);
    const query = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}`);
  }, [initialized, search, type, year, semester, course, access, sort]);

  useEffect(() => {
    try { localStorage.setItem(viewStorageKey, view); } catch { /* Session still works without persistence. */ }
  }, [view]);

  useEffect(() => setVisibleCount(8), [search, type, year, semester, course, access, sort]);

  const filteredResources = useMemo(() => {
    const needle = search.toLocaleLowerCase();
    const filtered = resources.filter((resource) => {
      const matchesSearch = !needle || [resource.title, resource.description, resource.category, resource.courseCode, resource.courseName, resource.academicYear, resource.yearOfStudy].some((value) => value?.toLocaleLowerCase().includes(needle));
      const matchesType = type === all || resource.category === type;
      const matchesYear = year === all || resource.yearOfStudy === year;
      const matchesSemester = semester === all || (semester === unspecified ? !resource.semester : resource.semester === semester);
      const courseKey = resource.courseCode || resource.courseName;
      const matchesCourse = course === all || (course === unspecified ? !courseKey : courseKey === course);
      const matchesAccess = access === all || (access === unspecified ? !resource.access : resource.access?.toLocaleLowerCase().replaceAll(' ', '-') === access);
      return matchesSearch && matchesType && matchesYear && matchesSemester && matchesCourse && matchesAccess;
    });
    return filtered.sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title);
      if (sort === 'downloads') return b.downloadsCount - a.downloadsCount;
      return new Date(b.uploadedAt.replace('Revised ', 'January 1, ')).getTime() - new Date(a.uploadedAt.replace('Revised ', 'January 1, ')).getTime();
    });
  }, [resources, search, type, year, semester, course, access, sort]);

  const filterOptions = (key: 'semester' | 'course') => {
    const vals = resources.map((resource) => key === 'semester' ? resource.semester : resource.courseCode || resource.courseName).filter((value): value is string => Boolean(value));
    return Array.from(new Set(vals)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  };
  const semOptions = filterOptions('semester');
  const courseOptions = filterOptions('course');

  const clearFilter = (key: string) => {
    if (key === 'q') setSearchInput('');
    if (key === 'type') setType(all);
    if (key === 'year') setYear(all);
    if (key === 'semester') setSemester(all);
    if (key === 'course') setCourse(all);
    if (key === 'access') setAccess(all);
  };
  const clearAll = () => { setSearchInput(''); setType(all); setYear(all); setSemester(all); setCourse(all); setAccess(all); setSort('latest'); };

  const chips = [
    search && { key: 'q', label: `Search: ${search}` },
    type !== all && { key: 'type', label: type },
    year !== all && { key: 'year', label: year },
    semester !== all && { key: 'semester', label: `Semester: ${semester === unspecified ? 'Not specified' : semester}` },
    course !== all && { key: 'course', label: `Course: ${course === unspecified ? 'Not specified' : course}` },
    access !== all && { key: 'access', label: `Access: ${access === unspecified ? 'Not specified' : access.replaceAll('-', ' ')}` },
  ].filter((chip): chip is { key: string; label: string } => Boolean(chip));

  return <div className="flex min-h-screen flex-col bg-surface">
    <div className="mx-auto w-full max-w-7xl px-6 pt-8 lg:px-8"><h1 className="font-display text-3xl font-semibold tracking-tight text-forest-950">Library &amp; Academic Resources</h1></div>

    <section aria-label="Search and filter resources" className="border-b border-outline bg-mint/50 py-6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-3">
          <label className="block min-w-0">
            <span className="mb-1 block text-sm font-semibold">Search materials</span>
            <span className="relative block">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-body-grey" aria-hidden="true" />
              <input type="search" value={searchInput} onChange={event=>setSearchInput(event.target.value)} placeholder="E.g. Pharmacology, PH 201 or 2025/2026" className="input-base" style={{ paddingInlineStart: '2.5rem' }} />
            </span>
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Browse popular resource types">
            {[all, ...mainTypes].map(value => <button key={value} type="button" aria-pressed={type === value}
              onClick={() => setType(value)}
              className={'min-h-11 rounded-full border border-outline px-3.5 text-sm font-semibold ' + (type === value ? 'bg-forest-950 text-white' : 'bg-white text-forest-950 hover:bg-mint')}>
              {value === all ? 'All materials' : value}
            </button>)}
          </div>
          <details className="rounded-xl border border-outline bg-white px-3 sm:px-4">
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-semibold text-forest-950 [&::-webkit-details-marker]:hidden">
              <Filter className="size-4" aria-hidden="true" /> Filters and sorting
              {chips.some(chip=>chip.key!=='q')&&<span className="rounded-full bg-mint px-2 py-1 text-xs">{chips.filter(chip=>chip.key!=='q').length} active</span>}
            </summary>
            <div className="grid gap-3 border-t border-outline py-4 sm:grid-cols-2 lg:grid-cols-3">
          <label><span className="mb-1 block text-sm font-semibold">Resource type</span><select aria-label="Filter by type" value={type} onChange={(event) => setType(event.target.value)} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><option value={all}>All types</option>{resourceTypes.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label><span className="mb-1 block text-sm font-semibold">Year of study</span><select aria-label="Filter by year" value={year} onChange={(event) => setYear(event.target.value)} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><option value={all}>Any year</option>{years.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label><span className="mb-1 block text-sm font-semibold">Semester</span><select aria-label="Filter by semester" value={semester} onChange={(event) => setSemester(event.target.value)} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><option value={all}>All semesters</option>{semOptions.length ? semOptions.map((value) => <option key={value}>{value}</option>) : <option value={unspecified}>Not specified</option>}</select></label>
          <label><span className="mb-1 block text-sm font-semibold">Course</span><select aria-label="Filter by course" value={course} onChange={(event) => setCourse(event.target.value)} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><option value={all}>All courses</option>{courseOptions.length ? courseOptions.map((value) => <option key={value}>{value}</option>) : <option value={unspecified}>Not specified</option>}</select></label>
          <label><span className="mb-1 block text-sm font-semibold">Access</span><select aria-label="Filter by access" value={access} onChange={(event) => setAccess(event.target.value)} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><option value={all}>All access levels</option><option value="public">Public</option><option value="members-only">Members only</option><option value={unspecified}>Not specified</option></select></label>
          <label><span className="mb-1 block text-sm font-semibold">Sort by</span><select aria-label="Sort resources" value={sort} onChange={(event) => setSort(event.target.value as SortOption)} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><option value="latest">Sort: latest</option><option value="title">Sort: title</option></select></label>
            </div>
            <button type="button" onClick={clearAll} className="mb-3 min-h-11 text-sm font-bold text-emerald-800 underline">Reset filters</button>
          </details>
        </div>
      </div>
    </section>

    <section className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-body-grey" aria-live="polite">{loading ? 'Loading resources…' : `${filteredResources.length} ${filteredResources.length === 1 ? 'resource' : 'resources'}`}</p>
        <div role="group" aria-label="Resource layout" className="flex gap-2">
          <button type="button" onClick={() => setView('grid')} aria-label="Grid view" aria-pressed={view === 'grid'} className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-outline ${view === 'grid' ? 'bg-forest-950 text-white' : 'bg-white text-forest-950 hover:bg-mint'}`}><Grid2X2 className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" onClick={() => setView('list')} aria-label="List view" aria-pressed={view === 'list'} className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-outline ${view === 'list' ? 'bg-forest-950 text-white' : 'bg-white text-forest-950 hover:bg-mint'}`}><List className="h-4 w-4" aria-hidden="true" /></button>
        </div>
      </div>

      {chips.length > 0 && <div className="mb-5 flex flex-wrap items-center gap-2" aria-label="Active filters">
        {chips.map((chip) => <button type="button" key={chip.key} onClick={() => clearFilter(chip.key)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-outline bg-white px-3 text-xs font-semibold text-forest-950 hover:bg-mint">{chip.label}<X className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">Clear filter</span></button>)}
        <button type="button" onClick={clearAll} className="min-h-11 px-2 text-xs font-bold text-link-blue underline">Clear all</button>
      </div>}

      {loading ? <LoadingSkeleton view={view} /> : loadError ? <div role="alert" className="rounded-xl border border-outline bg-mint/40 p-8 text-center text-body-grey">Library resources could not be loaded. Please try again later.</div> : filteredResources.length === 0 ? <div className="rounded-xl border border-outline bg-mint/30 p-8 py-16 text-center">
        <BookOpen className="mx-auto mb-4 h-10 w-10 text-emerald-800" aria-hidden="true" /><h2 className="font-display text-lg font-bold text-forest-950">No resources found</h2><p className="mt-2 text-sm text-body-grey">Try another search or clear the active filters.</p><button type="button" onClick={clearAll} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-link-blue underline">Clear filters</button>
      </div> : <>
        <div className={view === 'grid' ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}>
          {filteredResources.slice(0, visibleCount).map((resource) => <ResourceCard key={resource.id} resource={resource} view={view} query={search} />)}
        </div>
        {filteredResources.length > visibleCount && <div className="mt-7 text-center"><button type="button" onClick={() => setVisibleCount((count) => count + 8)} className="inline-flex min-h-11 items-center rounded-lg border border-outline bg-white px-5 font-bold text-forest-950 hover:bg-mint">Load more resources</button></div>}
      </>}

      <ResourceRequestForm />
    </section>
  </div>;
};
