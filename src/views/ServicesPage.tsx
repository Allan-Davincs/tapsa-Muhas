"use client";

import { sendPortalForm } from '../lib/portal/forms';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Printer } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const [sentDraft, setSentDraft] = useState('');
  const [sending, setSending] = useState(false);
  const prepareRequest = async (event: React.FormEvent<HTMLFormElement>, type: string) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const mentorship = type === 'Mentorship match';
    setSending(true);
    try {
      await sendPortalForm(mentorship ? 'mentorship' : 'outreach', { name: fields.get('Name'), email: fields.get('Email'), interests: fields.get(mentorship ? 'Study interests' : 'Areas of interest') });
      setSentDraft('Your request was received.');
      form.reset();
    } catch (error) { setSentDraft((error as Error).message); }
    finally { setSending(false); }
  };
  return <div className="flex min-h-screen flex-col bg-surface">
    <div className="mx-auto w-full max-w-7xl px-6 pt-8 lg:px-8"><h1 className="font-display text-3xl font-semibold tracking-tight text-forest-950">TAPSA Services</h1></div>

    <section aria-label="Services" className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <article className="grid overflow-hidden rounded-2xl border border-outline bg-white md:grid-cols-2"><div className="flex min-h-60 items-center justify-center bg-mint p-8 text-center"><Printer className="h-16 w-16 text-emerald-800" aria-hidden="true" /></div><div className="flex flex-col justify-center p-6 sm:p-9"><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">01 · Student resources</p><h2 className="mt-2 font-display text-2xl font-bold text-forest-950">Stationery and printing</h2><p className="mt-3 text-sm leading-6 text-body-grey">Ask about stationery and printing services. Pricing, items, and fulfillment are subject to confirmation.</p><a href={`https://wa.me/255761964341?text=${encodeURIComponent('Hello TAPSA MUHAS, please share current stationery availability and pricing.')}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-forest-950 px-4 text-sm font-bold text-white">Ask on WhatsApp</a></div></article>

      <article className="mt-6 grid overflow-hidden rounded-2xl border border-outline bg-white md:grid-cols-2"><div className="order-2 flex flex-col justify-center p-6 sm:p-9 md:order-1"><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">02 · Peer support</p><h2 className="mt-2 font-display text-2xl font-bold text-forest-950">Mentorship and academic support</h2><p className="mt-3 text-sm leading-6 text-body-grey">Share your study interests and preferred year pairing. A coordinator can follow up if a mentorship program is active.</p><form onSubmit={(e) => prepareRequest(e, 'Mentorship match')} className="mt-5 grid gap-3 sm:grid-cols-2"><label className="text-xs font-semibold text-forest-950">Your name<input name="Name" placeholder="Amina Hassan" required className="mt-1 min-h-11 w-full rounded-lg border border-outline px-3 text-sm" /></label><label className="text-xs font-semibold text-forest-950">Email<input name="Email" placeholder="student@example.com" required type="email" className="mt-1 min-h-11 w-full rounded-lg border border-outline px-3 text-sm" /></label><label className="text-xs font-semibold text-forest-950 sm:col-span-2">Study interests<textarea name="Study interests" placeholder="E.g. Year 2 pharmacology and exam preparation" required rows={3} className="mt-1 w-full rounded-lg border border-outline p-3 text-sm" /></label><button disabled={sending} className="min-h-11 rounded-lg bg-forest-950 px-4 text-sm font-bold text-white sm:col-span-2">Send mentorship request</button></form></div><div className="relative order-1 min-h-60 md:order-2"><Image src="/images/portal/students-activity.webp" alt="Students gathered during an activity in a supplied chapter photo" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div></article>

      <article className="mt-6 grid overflow-hidden rounded-2xl border border-outline bg-white md:grid-cols-2"><div className="relative min-h-60"><Image src="/images/portal/students-gathering.webp" alt="Students gathered around a table in a supplied chapter photo" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div><div className="flex flex-col justify-center p-6 sm:p-9"><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">03 · Community engagement</p><h2 className="mt-2 font-display text-2xl font-bold text-forest-950">Outreach volunteering</h2><p className="mt-3 text-sm leading-6 text-body-grey">Register interest in volunteering. The chapter can share verified opportunities and requirements when available.</p><form onSubmit={(e) => prepareRequest(e, 'Outreach volunteer')} className="mt-5 grid gap-3 sm:grid-cols-2"><label className="text-xs font-semibold text-forest-950">Your name<input name="Name" placeholder="Amina Hassan" required className="mt-1 min-h-11 w-full rounded-lg border border-outline px-3 text-sm" /></label><label className="text-xs font-semibold text-forest-950">Email<input name="Email" placeholder="student@example.com" required type="email" className="mt-1 min-h-11 w-full rounded-lg border border-outline px-3 text-sm" /></label><label className="text-xs font-semibold text-forest-950 sm:col-span-2">Areas of interest<textarea name="Areas of interest" placeholder="E.g. Community health education or event logistics" rows={3} required className="mt-1 w-full rounded-lg border border-outline p-3 text-sm" /></label><button disabled={sending} className="min-h-11 rounded-lg bg-forest-950 px-4 text-sm font-bold text-white sm:col-span-2">Send volunteer request</button></form></div></article>
      {sentDraft && <p role="status" className="mt-4 rounded-lg border border-emerald-800/20 bg-mint p-4 text-sm font-medium text-forest-950">{sentDraft}</p>}
    </section>

    <section className="border-y border-outline bg-mint/40 py-12"><div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-2 lg:px-10"><div><h2 className="font-display text-2xl font-bold text-forest-950">How to request support</h2><ol className="mt-5 space-y-4">{['Choose the service that fits your need.', 'Send a request or ask for current details.', 'Wait for TAPSA to confirm availability and next steps.'].map((step, index) => <li key={step} className="flex gap-3 text-sm text-body-grey"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-950 text-xs font-bold text-white">{index + 1}</span><span className="pt-1">{step}</span></li>)}</ol></div><div><h2 className="font-display text-2xl font-bold text-forest-950">Frequently asked questions</h2><div className="mt-4 space-y-3">{[
        ['Are these services currently available?', 'Availability can change. Contact TAPSA to confirm what is currently offered.'],
        ['How do I get the latest prices?', 'Use the WhatsApp inquiry button for stationery pricing and availability.'],
        ['Are these forms sent automatically?', 'Yes. Submitted requests go to the TAPSA admin inbox.'],
      ].map(([question, answer]) => <details key={question} className="rounded-lg border border-outline bg-white p-4"><summary className="min-h-8 cursor-pointer font-semibold text-forest-950">{question}</summary><p className="pt-2 text-sm leading-6 text-body-grey">{answer}</p></details>)}</div><Link href="/publication/library" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-link-blue">Browse library</Link></div></div></section>
  </div>;
};
