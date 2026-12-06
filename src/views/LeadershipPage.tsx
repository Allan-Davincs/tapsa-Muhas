"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { sampleLeaders } from '../data/mockData';
import { ArrowLeft, ArrowRight, Mail, Phone, Users } from 'lucide-react';
import type { Leader } from '../types';

const portraits: Record<string, string> = {
  Chairperson: '/images/leadership/chairperson.jpeg',
  'Vice Chairperson': '/images/leadership/vicechairperson.jpeg',
  'General Secretary': '/images/leadership/generalsecretary.jpeg',
  Treasurer: '/images/leadership/treasurer.jpeg',
};

function LeaderCard({ leader, featured = false }: { leader: Leader; featured?: boolean }) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const portrait = portraits[leader.role];
  const initials = leader.role.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('');

  return (
    <article className={`group relative flex flex-col overflow-hidden rounded-xl border border-outline bg-white ${featured ? 'md:flex-row' : ''}`}>
      <div className={`relative shrink-0 overflow-hidden bg-mint ${featured ? 'h-64 md:h-auto md:min-h-72 md:w-2/5' : 'h-56'}`}>
        {portrait && !portraitFailed ? <Image src={portrait} alt={`Supplied portrait for sample ${leader.role} record`} fill sizes={featured ? '(max-width: 768px) 100vw, 40vw' : '(max-width: 1024px) 50vw, 33vw'} className="object-cover object-top" onError={() => setPortraitFailed(true)} /> :
          <div className="flex h-full min-h-56 items-center justify-center" aria-label="Portrait unavailable">
            <span className="flex h-24 w-24 items-center justify-center rounded-full border border-outline bg-white font-display text-2xl font-bold text-forest-950" aria-hidden="true">{initials}</span>
          </div>}
        <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-forest-950/90 px-3 py-1.5 text-xs font-bold text-white">Sample record</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">{leader.role}</p>
          <h2 className={`mt-2 font-display font-bold text-forest-950 ${featured ? 'text-2xl' : 'text-xl'}`}>[Name to be confirmed]</h2>
          <p className="mt-1 text-sm text-body-grey">[Study year to be confirmed]</p>
        </div>

        <details
          className="mt-4 rounded-lg border border-outline bg-mint/45 open:bg-mint"
          onMouseEnter={(event) => { event.currentTarget.open = true; }}
          onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) event.currentTarget.open = false; }}
          onFocusCapture={(event) => { event.currentTarget.open = true; }}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false; }}
        >
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-3 text-sm font-semibold text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            Role information <span aria-hidden="true" className="text-emerald-800">+</span>
          </summary>
          <p className="px-3 pb-3 text-sm leading-6 text-body-grey">[Official duties for this role to be confirmed by TAPSA MUHAS.]</p>
        </details>

        {(leader.email || leader.phone) && <div className="mt-4 flex flex-wrap gap-2 border-t border-outline pt-3">
          {leader.email && <a href={`mailto:${leader.email}`} aria-label={`Email ${leader.role}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-link-blue hover:bg-mint"><Mail className="h-4 w-4" aria-hidden="true" />Email</a>}
          {leader.phone && <a href={`tel:${leader.phone}`} aria-label={`Call ${leader.role}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-link-blue hover:bg-mint"><Phone className="h-4 w-4" aria-hidden="true" />Phone</a>}
        </div>}
      </div>
    </article>
  );
}

export const LeadershipPage: React.FC = () => {
  const [term, setTerm] = useState('unverified');
  const chair = sampleLeaders.find((leader) => leader.role === 'Chairperson');
  const vice = sampleLeaders.find((leader) => leader.role === 'Vice Chairperson');
  const remaining = sampleLeaders.filter((leader) => !['Chairperson', 'Vice Chairperson'].includes(leader.role));

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <section className="border-b border-outline bg-mint/70 py-12 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-3xl">
            <Link href="/about" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />About TAPSA</Link>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">About · Executive leadership</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">Leadership</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-body-grey">Officer records currently available in the site are sample data. Names and committee term are withheld pending confirmation by TAPSA MUHAS.</p>
          </div>
          <div className="w-full max-w-xs">
            <label htmlFor="committee-term" className="mb-2 block text-sm font-semibold text-forest-950">Committee term</label>
            <select id="committee-term" value={term} onChange={(event) => setTerm(event.target.value)} disabled className="min-h-11 w-full rounded-lg border border-outline bg-white px-3 text-sm text-body-grey disabled:cursor-not-allowed disabled:opacity-80">
              <option value="unverified">No verified terms supplied</option>
            </select>
            <p className="mt-2 text-xs text-body-grey">Current and past committee lists have not been provided.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl flex-1 px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-dashed border-outline-strong bg-mint/40 p-4 text-sm leading-6 text-body-grey">
          <Users className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800" aria-hidden="true" />
          <p><strong className="text-forest-950">Sample roster.</strong> Names and study years are unverified and are not shown. Supplied portraits are shown without identifying the people pictured; missing portraits use role initials.</p>
        </div>

        {chair && vice && <div className="grid gap-5 lg:grid-cols-2">
          <LeaderCard leader={chair} featured />
          <LeaderCard leader={vice} featured />
        </div>}

        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold text-forest-950">Other sample officer records</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((leader) => <LeaderCard key={leader.id} leader={leader} />)}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-5 rounded-xl border border-outline bg-mint/45 p-6 sm:flex-row sm:items-center sm:p-8">
          <div><h2 className="font-display text-xl font-bold text-forest-950">Interested in a committee?</h2><p className="mt-2 text-sm leading-6 text-body-grey">[Committee participation information to be confirmed by TAPSA MUHAS.]</p></div>
          <Link href="/contact" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 font-bold text-white hover:bg-primary-hover">Contact TAPSA <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
};
