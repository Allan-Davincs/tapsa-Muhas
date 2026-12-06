"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { sampleEvents, sampleNews } from '../data/mockData';
import { ArrowRight, CalendarDays, Check, Clock3, Copy, Newspaper, Search } from 'lucide-react';

type NewsTab = 'All' | 'Announcements' | 'Opportunities' | 'Events';
type EventView = 'Upcoming' | 'Past';
const tabs: NewsTab[] = ['All', 'Announcements', 'Opportunities', 'Events'];
const eventDate = (value: string) => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export const NewsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NewsTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [eventView, setEventView] = useState<EventView>('Upcoming');
  const [notice, setNotice] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('category');
    if (tabs.includes(fromUrl as NewsTab)) setActiveTab(fromUrl as NewsTab);
    setSearchQuery(new URLSearchParams(window.location.search).get('q') ?? '');
    const onPopState = () => {
      const value = new URLSearchParams(window.location.search).get('category');
      setActiveTab(tabs.includes(value as NewsTab) ? value as NewsTab : 'All');
      setSearchQuery(new URLSearchParams(window.location.search).get('q') ?? '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const selectTab = (tab: NewsTab) => {
    setActiveTab(tab);
    const url = new URL(window.location.href);
    if (tab === 'All') url.searchParams.delete('category');
    else url.searchParams.set('category', tab);
    window.history.pushState(null, '', `${url.pathname}${url.search}${url.hash}`);
  };

  const filteredNews = useMemo(() => sampleNews.filter((item) => {
    const matchesTab = activeTab === 'All' || item.category === activeTab;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = !q || `${item.title} ${item.excerpt} ${item.category}`.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  }), [activeTab, searchQuery]);
  const featured = filteredNews[0];
  const events = useMemo(() => sampleEvents.map((event) => ({ ...event, parsedDate: eventDate(event.date) }))
    .filter((event) => eventView === 'Upcoming' ? Boolean(event.parsedDate && event.parsedDate >= new Date()) : Boolean(!event.parsedDate || event.parsedDate < new Date()))
    .sort((a, b) => (a.parsedDate?.getTime() ?? 0) - (b.parsedDate?.getTime() ?? 0)), [eventView]);
  const nextEvent = events.find((event) => event.parsedDate && event.parsedDate >= new Date());

  useEffect(() => {
    if (!nextEvent?.parsedDate) { setCountdown(''); return; }
    const updateCountdown = () => {
      const remaining = Math.max(0, nextEvent.parsedDate!.getTime() - Date.now());
      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor((remaining % 86400000) / 3600000);
      const minutes = Math.floor((remaining % 3600000) / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };
    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [nextEvent]);

  const copyLink = async (slug: string) => {
    const url = `${window.location.origin}/news/${slug}`;
    try { await navigator.clipboard.writeText(url); setNotice('Article link copied'); }
    catch { setNotice('Copy is unavailable in this browser'); }
  };

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = 'TAPSA MUHAS newsletter subscription';
    const body = `Please add ${newsletterEmail} to the TAPSA MUHAS newsletter list.`;
    window.location.href = `mailto:tapsamuhas2019@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNewsletterMessage('An email draft is ready for you to review and send.');
  };

  const downloadCalendar = (event: (typeof sampleEvents)[number]) => {
    const date = eventDate(event.date);
    if (!date) { setNotice('This event date is TBA; no calendar file is available yet.'); return; }
    const dateText = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
    const escapeIcs = (text: string) => text.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
    const contents = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TAPSA MUHAS//Events//EN', 'BEGIN:VEVENT', `UID:${event.id}@tapsa-muhas`, `DTSTART;VALUE=DATE:${dateText}`, `SUMMARY:${escapeIcs(event.title)} (SAMPLE)`, `DESCRIPTION:${escapeIcs(event.description)}\nSample event record; verify before attending.`, `LOCATION:${escapeIcs(event.location)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const blob = new Blob([contents], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`; anchor.click(); URL.revokeObjectURL(url);
  };

  return <div className="flex min-h-screen flex-col bg-surface">
    <section className="bg-forest-950 py-14 text-white lg:py-20"><div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 text-center"><span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider">Chapter bulletin · sample content</span><h1 className="font-display text-3xl font-extrabold sm:text-4xl">News, Events &amp; Opportunities</h1><p className="max-w-2xl text-sm leading-6 text-white/85">Updates shown here are sample records for layout preview. Confirm announcements with TAPSA before relying on dates or details.</p></div></section>

    <section className="border-b border-outline bg-mint/60 py-5"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:px-10">
      <div role="tablist" aria-label="News categories" className="flex w-full gap-1 overflow-x-auto rounded-xl border border-outline bg-white p-1 sm:w-auto">{tabs.map((tab) => <button role="tab" aria-selected={activeTab === tab} key={tab} onClick={() => selectTab(tab)} className={`min-h-11 whitespace-nowrap rounded-lg px-4 text-xs font-bold ${activeTab === tab ? 'bg-forest-950 text-white' : 'text-body-grey hover:text-forest-950'}`}>{tab}</button>)}</div>
      <label className="relative w-full sm:w-80"><Search aria-hidden="true" className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body-grey" /><span className="sr-only">Search news</span><input type="search" placeholder="Search news and events" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="min-h-11 w-full rounded-lg border border-outline bg-white pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" /></label>
    </div></section>

    <section className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      {featured ? <>
        <article className="mb-10 overflow-hidden rounded-2xl border border-outline bg-white lg:grid lg:grid-cols-[1.1fr_1fr]">
          <div className="flex min-h-56 items-center justify-center bg-mint p-8 text-center text-sm font-semibold text-forest-950">Sample story · image preview</div>
          <div className="flex flex-col items-start gap-4 p-6 sm:p-8"><span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-emerald-800">Featured · {featured.category} · Sample</span><h2 className="font-display text-2xl font-extrabold text-forest-950 sm:text-3xl">{featured.title}</h2><p className="text-sm leading-6 text-body-grey">{featured.excerpt}</p><div className="flex flex-wrap items-center gap-3 text-xs text-body-grey"><span>{featured.date}</span><span aria-hidden="true">·</span><span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{featured.readTime}</span></div><div className="mt-auto flex flex-wrap gap-3"><Link href={`/news/${featured.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest-950 px-4 text-sm font-bold text-white">Read story<ArrowRight className="h-4 w-4" /></Link><a target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${featured.title} ${typeof window !== 'undefined' ? `${window.location.origin}/news/${featured.slug}` : ''}`)}`} className="inline-flex min-h-11 items-center rounded-lg border border-outline px-4 text-sm font-bold text-forest-950">Share on WhatsApp</a><button type="button" onClick={() => void copyLink(featured.slug)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-outline px-4 text-sm font-bold text-forest-950"><Copy className="h-4 w-4" />Copy link</button></div></div>
        </article>
        <div className="mb-12"><h2 className="mb-5 font-display text-2xl font-bold text-forest-950">{activeTab === 'All' ? 'Latest stories' : activeTab}</h2><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filteredNews.map((item) => <article key={item.id} className="flex flex-col rounded-xl border border-outline bg-white p-5"><div className="mb-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-mint px-2.5 py-1 font-bold text-emerald-800">{item.category}</span><span className="rounded-full bg-surface px-2.5 py-1 font-semibold text-body-grey">Sample record</span></div><h3 className="font-display text-lg font-bold leading-snug text-forest-950">{item.title}</h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-body-grey">{item.excerpt}</p><div className="mt-4 flex items-center gap-2 text-xs text-body-grey"><CalendarDays className="h-4 w-4" />{item.date}<span>·</span>{item.readTime}</div><Link href={`/news/${item.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-1 pt-3 text-sm font-bold text-link-blue">Read article<ArrowRight className="h-4 w-4" /></Link></article>)}</div></div>
      </> : <div className="rounded-2xl border border-outline bg-mint/30 p-10 text-center"><Newspaper className="mx-auto mb-3 h-10 w-10 text-emerald-800" /><h2 className="font-display text-xl font-bold text-forest-950">No stories found</h2><p className="mt-2 text-sm text-body-grey">Try another category or search term.</p></div>}

      <section aria-labelledby="events-heading" className="mb-12 rounded-2xl border border-outline bg-mint/35 p-5 sm:p-7"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Events · sample records</p><h2 id="events-heading" className="mt-1 font-display text-2xl font-bold text-forest-950">Event calendar</h2><p className="mt-2 max-w-xl text-sm text-body-grey">Event entries are unverified sample data. Check with TAPSA before making plans.</p></div><div role="group" aria-label="Filter events" className="flex rounded-lg border border-outline bg-white p-1">{(['Upcoming', 'Past'] as const).map((view) => <button key={view} type="button" aria-pressed={eventView === view} onClick={() => setEventView(view)} className={`min-h-10 rounded-md px-4 text-sm font-bold ${eventView === view ? 'bg-forest-950 text-white' : 'text-body-grey'}`}>{view}</button>)}</div></div>
        {eventView === 'Upcoming' && !nextEvent && <p className="mt-6 rounded-lg bg-white p-5 text-sm text-body-grey">No upcoming events have been confirmed. Date: TBA.</p>}
        {events.length > 0 && <div className="mt-5 grid gap-4 md:grid-cols-2">{events.map((event) => <article key={event.id} className="rounded-xl border border-outline bg-white p-5"><div className="flex gap-4"><div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-forest-950 text-white"><span className="text-[10px] font-bold uppercase">{event.parsedDate?.toLocaleDateString('en', { month: 'short' }) ?? 'TBA'}</span><span className="text-2xl font-extrabold">{event.parsedDate?.getDate() ?? '—'}</span></div><div><span className="text-xs font-bold uppercase text-emerald-800">{event.category} · Sample</span><h3 className="mt-1 font-display text-lg font-bold text-forest-950">{event.title}</h3><p className="mt-1 text-xs text-body-grey">{event.parsedDate ? event.date : 'Date: TBA'} · {event.time || 'Time: TBA'} · {event.location || 'Location: TBA'}</p>{event.id === nextEvent?.id && countdown && <p className="mt-2 text-xs font-bold text-emerald-800" aria-live="off">Countdown: {countdown}</p>}</div></div><p className="mt-4 text-sm leading-6 text-body-grey">{event.description}</p><div className="mt-4 flex flex-wrap gap-2"><a href={`mailto:tapsamuhas2019@gmail.com?subject=${encodeURIComponent(`Register interest: ${event.title}`)}&body=${encodeURIComponent(`I am interested in ${event.title}. Please confirm whether this sample event is active.`)}`} className="inline-flex min-h-11 items-center rounded-lg bg-forest-950 px-4 text-xs font-bold text-white">Register interest (email draft)</a><button type="button" onClick={() => downloadCalendar(event)} className="inline-flex min-h-11 items-center rounded-lg border border-outline px-4 text-xs font-bold text-forest-950">Add to calendar</button></div></article>)}</div>}
      </section>

      <section className="rounded-2xl bg-forest-950 p-6 text-white sm:p-8"><h2 className="font-display text-xl font-bold">TAPSA bulletin</h2><p className="mt-2 max-w-2xl text-sm text-white/80">Subscribe by preparing an email request. Subscriptions are not stored by this demo.</p><form onSubmit={subscribe} className="mt-4 flex max-w-xl flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" required type="email" value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} placeholder="you@example.com" className="min-h-11 flex-1 rounded-lg border border-white/30 bg-white px-4 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-lime-accent" /><button className="min-h-11 rounded-lg bg-lime-accent px-5 text-sm font-bold text-forest-950">Prepare subscription email</button></form>{newsletterMessage && <p role="status" className="mt-3 text-sm text-lime-accent">{newsletterMessage}</p>}</section>
    </section>{notice && <div role="status" className="fixed bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-lg bg-forest-950 px-4 py-3 text-sm font-semibold text-white shadow-lg">{notice}<Check className="ml-2 inline h-4 w-4 text-lime-accent" /></div>}
  </div>;
};
