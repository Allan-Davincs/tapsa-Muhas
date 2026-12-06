"use client";

import React, { FormEvent, useState } from 'react';
import { ArrowRight, Send } from 'lucide-react';

export function ResourceRequestForm() {
  const [status, setStatus] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get('title') || '').trim();
    const course = String(form.get('course') || '').trim();
    const year = String(form.get('year') || '').trim();
    const email = String(form.get('email') || '').trim();
    const body = [`Material: ${title}`, `Course: ${course || 'Not specified'}`, `Year: ${year || 'Not specified'}`, `Reply email: ${email || 'Not provided'}`].join('\n');
    window.location.href = `mailto:tapsamuhas2019@gmail.com?subject=${encodeURIComponent('Library material request')}&body=${encodeURIComponent(body)}`;
    setStatus('Your email app should open with the request details. The request is sent only if you choose to send the email.');
  };

  return <section aria-labelledby="request-material-title" className="mt-12 rounded-xl border border-outline bg-mint/40 p-5 sm:p-7">
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Help grow the collection</p>
      <h2 id="request-material-title" className="mt-2 font-display text-2xl font-bold text-forest-950">Request a material</h2>
      <p className="mt-2 text-sm leading-6 text-body-grey">The site has no request database yet. This form prepares an email so you can review and send the request yourself.</p>
    </div>
    <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2"><label htmlFor="request-title" className="mb-1.5 block text-sm font-semibold text-forest-950">Material title <span aria-hidden="true">*</span></label><input id="request-title" name="title" required maxLength={160} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></div>
      <div><label htmlFor="request-course" className="mb-1.5 block text-sm font-semibold text-forest-950">Course or subject</label><input id="request-course" name="course" maxLength={100} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></div>
      <div><label htmlFor="request-year" className="mb-1.5 block text-sm font-semibold text-forest-950">Year of study</label><select id="request-year" name="year" defaultValue="" className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><option value="">Choose a year</option><option>Year 1</option><option>Year 2</option><option>Year 3</option><option>Year 4</option><option>Other / not specified</option></select></div>
      <div className="sm:col-span-2"><label htmlFor="request-email" className="mb-1.5 block text-sm font-semibold text-forest-950">Email for a reply (optional)</label><input id="request-email" name="email" type="email" autoComplete="email" maxLength={254} className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></div>
      <div className="sm:col-span-2"><button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 font-bold text-white hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"><Send className="h-4 w-4" aria-hidden="true" />Prepare email <ArrowRight className="h-4 w-4" aria-hidden="true" /></button><p className="mt-3 text-sm text-forest-950" role="status" aria-live="polite">{status}</p></div>
    </form>
  </section>;
}
