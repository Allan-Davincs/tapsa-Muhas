"use client";

import React, { useState } from 'react';
import { CalendarDays, Newspaper } from 'lucide-react';

type EventView = 'Upcoming' | 'Past';

export const NewsPage: React.FC = () => {
  const [eventView, setEventView] = useState<EventView>('Upcoming');
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');

  const prepareSubscription = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = 'TAPSA MUHAS updates';
    const body = `Please contact me about receiving official TAPSA MUHAS updates.\nEmail: ${email}`;
    window.location.href = `mailto:tapsamuhas2019@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice('An email draft is ready for you to review and send.');
  };

  return <div className="flex min-h-screen flex-col bg-surface">
    <div className="mx-auto w-full max-w-7xl px-6 pt-8 lg:px-8"><h1 className="font-display text-3xl font-semibold tracking-tight text-forest-950">News &amp; Events</h1></div>

    <section className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <section aria-labelledby="news-heading" className="rounded-2xl border border-outline bg-white p-8 text-center sm:p-12"><Newspaper className="mx-auto h-10 w-10 text-emerald-800" aria-hidden="true" /><h2 id="news-heading" className="mt-4 font-display text-2xl font-bold text-forest-950">No news posted yet</h2><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-body-grey">There are no current announcements or opportunities. Please check back for official updates.</p></section>

      <section aria-labelledby="events-heading" className="mt-8 rounded-2xl border border-outline bg-mint/35 p-5 sm:p-7"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Chapter calendar</p><h2 id="events-heading" className="mt-1 font-display text-2xl font-bold text-forest-950">Events</h2><p className="mt-2 text-sm text-body-grey">Only confirmed event dates are listed.</p></div><div role="group" aria-label="Choose event period" className="flex rounded-lg border border-outline bg-white p-1">{(['Upcoming', 'Past'] as const).map((view) => <button key={view} type="button" aria-pressed={eventView === view} onClick={() => setEventView(view)} className={`min-h-11 rounded-md px-4 text-sm font-bold ${eventView === view ? 'bg-forest-950 text-white' : 'text-body-grey'}`}>{view}</button>)}</div></div><div className="mt-5 rounded-xl border border-outline bg-white p-5"><CalendarDays className="h-6 w-6 text-emerald-800" aria-hidden="true" /><p className="mt-2 text-sm text-body-grey">No {eventView.toLowerCase()} events are currently listed.</p></div></section>

      <section className="mt-8 rounded-2xl bg-forest-950 p-6 text-white sm:p-8"><h2 className="font-display text-xl font-bold">Receive chapter updates</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">This prepares an email for you to review; it does not subscribe you automatically.</p><form onSubmit={prepareSubscription} className="mt-4 flex max-w-xl flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="min-h-11 flex-1 rounded-lg border border-white/30 bg-white px-4 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-lime-accent" /><button className="min-h-11 rounded-lg bg-lime-accent px-5 text-sm font-bold text-forest-950">Prepare email</button></form>{notice && <p role="status" className="mt-3 text-sm text-lime-accent">{notice}</p>}</section>
    </section>
  </div>;
};
