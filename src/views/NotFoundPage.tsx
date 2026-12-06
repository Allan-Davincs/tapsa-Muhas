"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, BookOpen, Home, Newspaper, Phone, Search } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();
  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const search = query.trim();
    if (search) router.push(`/news?q=${encodeURIComponent(search)}`);
  };

  return <div className="flex min-h-[65vh] flex-col items-center justify-center bg-surface px-5 py-20 text-center"><span className="mb-5 grid h-16 w-16 place-items-center rounded-full border border-outline bg-mint text-emerald-800"><AlertCircle className="h-8 w-8" /></span><h1 className="font-display text-4xl font-extrabold text-forest-950 sm:text-5xl">Page not found</h1><p className="mt-3 max-w-md text-sm leading-6 text-body-grey">That address may have changed. Search the bulletin or use one of these links to continue.</p>
    <form onSubmit={submitSearch} className="mt-6 flex w-full max-w-md gap-2"><label htmlFor="not-found-search" className="sr-only">Search TAPSA news</label><input id="not-found-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the site" className="min-h-12 min-w-0 flex-1 rounded-lg border border-outline px-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" /><button className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-forest-950 px-4 text-sm font-bold text-white"><Search className="h-4 w-4" />Search</button></form>
    <nav aria-label="Helpful links" className="mt-6 grid w-full max-w-md gap-3 sm:grid-cols-2">{[{ href: '/', label: 'Home', Icon: Home }, { href: '/publication/library', label: 'Library', Icon: BookOpen }, { href: '/news', label: 'News and events', Icon: Newspaper }, { href: '/contact', label: 'Contact', Icon: Phone }].map(({ href, label, Icon }) => <Link key={href} href={href} className="flex min-h-12 items-center gap-3 rounded-xl border border-outline bg-mint/50 p-4 text-left text-sm font-bold text-forest-950 hover:bg-mint"><Icon className="h-5 w-5 text-emerald-800" />{label}</Link>)}</nav>
  </div>;
};
