'use client';

import Link from 'next/link';
import { EventPoster } from '../components/events/EventPoster';
import { useState, type FormEvent } from 'react';
import type { PublicEvent, PublicNews } from '../lib/portal/public';
import { sendPortalForm } from '../lib/portal/forms';

export function NewsPage({news,events}:{news:PublicNews[];events:PublicEvent[]}) {
  const [upcoming,setUpcoming]=useState(true);
  const [sending,setSending]=useState(false);
  const [notice,setNotice]=useState('');
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Dar_es_Salaam',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const visibleEvents=events.filter(item=>upcoming?item.date>=today:item.date<today);

  async function subscribe(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=event.currentTarget;
    setSending(true);
    try { await sendPortalForm('newsletter',Object.fromEntries(new FormData(form))); form.reset(); setNotice('Your request for updates was received.'); }
    catch(error){setNotice((error as Error).message);}
    finally{setSending(false);}
  }

  return <div className="mx-auto w-full max-w-7xl space-y-8 px-5 py-10 sm:px-8">
    <h1 className="font-display text-3xl font-extrabold text-forest-950">News &amp; Events</h1>
    <section aria-labelledby="news-heading">
      <h2 id="news-heading" className="mb-4 font-display text-2xl font-bold">Chapter news</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {news.length ? news.map(article=><article key={article.slug} className="rounded-xl border border-outline p-5">
          <p className="text-sm font-semibold text-emerald-800">{article.category}</p>
          <h3 className="mt-2 font-display text-xl font-bold"><Link href={'/news/'+article.slug} className="hover:underline">{article.title}</Link></h3>
          {article.body&&<p className="mt-2 line-clamp-3 text-sm leading-6 text-body-grey">{article.body}</p>}
        </article>) : <p className="text-body-grey">No news has been published.</p>}
      </div>
    </section>
    <section aria-labelledby="events-heading" className="rounded-xl border border-outline bg-mint/35 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="events-heading" className="font-display text-2xl font-bold">Events</h2>
        <div className="flex gap-2" role="group" aria-label="Event period">{[true,false].map(value=><button type="button" key={String(value)} aria-pressed={upcoming===value} onClick={()=>setUpcoming(value)} className={upcoming===value?'min-h-11 rounded-lg bg-forest-950 px-4 font-semibold text-white':'min-h-11 rounded-lg border border-outline px-4 font-semibold'}>{value?'Upcoming':'Past'}</button>)}</div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{visibleEvents.length?visibleEvents.map(item=><article key={item.id} className="min-w-0 rounded-xl border border-outline bg-white">
        {item.poster && <EventPoster poster={item.poster} title={item.title} sizes="(min-width: 640px) 50vw, 100vw" />}
        <div className="p-4">
        <h3 className="font-bold">{item.title}</h3><p className="mt-1 text-sm text-body-grey"><time dateTime={item.date}>{item.date}</time>{item.time?' · '+item.time:''}{item.location?' · '+item.location:''}</p>
        {item.body&&<p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-body-grey">{item.body}</p>}
        </div>
      </article>):<p aria-live="polite" className="text-sm text-body-grey">No {upcoming?'upcoming':'past'} events are listed.</p>}</div>
    </section>
    <section className="rounded-xl bg-forest-950 p-5 text-white sm:p-7">
      <h2 className="font-display text-xl font-bold">Receive chapter updates</h2>
      <form onSubmit={subscribe} className="mt-3 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end">
        <label className="grid min-w-0 flex-1 gap-1 text-sm font-semibold">Email address<input className="input-base" name="email" type="email" autoComplete="email" required /></label>
        <button className="min-h-11 rounded-lg bg-lime-accent px-4 font-bold text-forest-950" disabled={sending}>{sending?'Sending…':'Request updates'}</button>
      </form>
      {notice&&<p role="status" className="mt-3 text-sm">{notice}</p>}
    </section>
  </div>;
}