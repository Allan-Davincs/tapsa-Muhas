"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Compass, Target, BookOpen, Users, ShieldCheck, Award } from 'lucide-react';

const sections = [
  { id: 'story', label: 'Our Story' },
  { id: 'vision-mission', label: 'Vision & Mission' },
  { id: 'objectives', label: 'Objectives' },
  { id: 'values', label: 'Core Values' },
];

const objectives = [
  'To seek recognition of pharmaceutical students among fellow health professionals, students and the public at large.',
  'To promote, safeguard and maintain the honour of pharmaceutical education through communication with international pharmaceutical student affiliations.',
  'To foster active cooperation with health agencies, institutions, associations and societies in Africa and the wider world.',
  'To raise awareness among secondary school students about pharmaceutical education and pharmacy as a profession.',
  'To promote social activities, including sports and games.',
  'To promote drug compliance, rational drug use and provision of drug information to society.',
  'To raise public awareness of diseases, including malaria, HIV, tuberculosis, cholera and measles.',
  'To support communication between the association, institutions, authorities, students, staff and the community.',
  'To promote voluntary activities in life-saving and rescue operations, especially during epidemics.',
  'To provide scientific and up-to-date health information to members, students and society.',
  'To build relationships with student and youth organizations that share TAPSA objectives.',
  'To represent pharmaceutical students in discussions with professional, government and non-government organizations.',
  'To assist pharmaceutical students with issues related to pharmaceutical education.',
];

const milestones = [
  { year: 'Mid-August 1987', title: 'ADUPS founded', text: 'The national TAPSA Constitution records that the Association of Dar es Salaam University Pharmaceutical Students was founded by MUCHS pharmacy students.' },
  { year: '4 April 1990', title: 'Association registered', text: 'The constitution records ADUPS registration at the University of Dar es Salaam.' },
  { year: '2007', title: 'Name changed to TAPSA', text: 'Following MUHAS becoming a full-fledged university, the constitution records that ADUPS transformed its name to TAPSA.' },
];

export const AboutPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('story');

  useEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id)).filter((node): node is HTMLElement => Boolean(node));
    if (!('IntersectionObserver' in window) || !nodes.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: '-96px 0px -62% 0px', threshold: 0 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <section className="relative isolate flex min-h-[300px] items-center overflow-hidden bg-forest-950 py-16 text-white sm:min-h-[340px] lg:min-h-[380px]">
        <Image src="/images/tapsa-day/picture-outside.webp" alt="" fill sizes="100vw" priority className="-z-20 object-cover" style={{ objectPosition: '50% 48%' }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/90 to-forest-900/70" aria-hidden="true" />
        <div className="mx-auto w-full max-w-7xl px-5 text-center sm:px-8 lg:px-10">
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">Who We Are</span>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">Tanzania Pharmaceutical Students’ Association</h1>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-white/90">MUHAS Chapter · Dar es Salaam, Tanzania</p>
        </div>
      </section>

      <nav aria-label="About sections" className="sticky top-16 z-30 border-b border-outline bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2 sm:px-8 lg:px-10">
          {sections.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined} className={`inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 text-sm font-semibold transition-colors hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${activeSection === id ? 'bg-mint text-forest-950' : 'text-body-grey'}`}>{label}</a>)}
          <span className="mx-1 h-6 w-px shrink-0 bg-outline" aria-hidden="true" />
          <Link href="/about/leadership" className="inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 text-sm font-semibold text-body-grey hover:bg-mint hover:text-forest-950">Leadership</Link>
          <Link href="/about/constitution" className="inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 text-sm font-semibold text-body-grey hover:bg-mint hover:text-forest-950">Constitution</Link>
        </div>
      </nav>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-5 py-14 sm:px-8 sm:py-16">
        <section id="story" aria-labelledby="story-title" className="scroll-mt-32">
          <div className="mb-7 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-outline bg-mint text-emerald-800"><BookOpen className="h-5 w-5" aria-hidden="true" /></span>
            <div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">National association history</p><h2 id="story-title" className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">Our Story</h2></div>
          </div>
          <ol className="ml-5 border-l-2 border-outline pl-7">
            {milestones.map((milestone) => <li key={milestone.year} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[35px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-700 ring-2 ring-outline" aria-hidden="true" />
              <p className="text-sm font-bold text-emerald-800">{milestone.year}</p>
              <h3 className="mt-1 font-display text-lg font-bold text-forest-950">{milestone.title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-body-grey">{milestone.text}</p>
            </li>)}
          </ol>
          <div className="mt-7 rounded-xl border border-dashed border-outline-strong bg-mint/50 p-5">
            <p className="font-semibold text-forest-950">MUHAS chapter history</p>
            <p className="mt-1 text-sm leading-6 text-body-grey">[Chapter-specific milestones and dates to be provided by TAPSA MUHAS.]</p>
          </div>
          <p className="mt-4 text-xs text-body-grey">National milestones transcribed from the <Link href="/files/constitution.pdf" target="_blank" className="font-semibold text-link-blue underline">TAPSA Constitution (2021, revised 2025)</Link>.</p>
        </section>

        <section id="vision-mission" aria-labelledby="vision-mission-title" className="scroll-mt-32">
          <div className="mb-7"><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">From Article 1 of the constitution</p><h2 id="vision-mission-title" className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-3xl">Vision & Mission</h2></div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="flex flex-col gap-4 rounded-xl border border-outline bg-white p-6 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-emerald-800"><Compass className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="font-display text-xl font-bold text-forest-950">Vision</h3>
              <p className="text-sm leading-7 text-body-grey">“To promote learning experience of pharmaceutical nature and hence forth provide the newly qualified Pharmacist with the basis of pharmaceutically oriented interactions amongst themselves, other members of health care and our clients, the patients.”</p>
            </article>
            <article className="flex flex-col gap-4 rounded-xl border border-outline bg-white p-6 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-emerald-800"><Target className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="font-display text-xl font-bold text-forest-950">Mission</h3>
              <p className="text-sm leading-7 text-body-grey">“To promote love and respect for learning, the pursuit of truth, and to ensure that every student understands his/her responsibility to educate himself/herself to the best of his/her capabilities and to search knowledge for the betterment of mankind and in so doing cherish and promote academic freedom.”</p>
            </article>
          </div>
          <p className="mt-4 text-xs text-body-grey">Source: national TAPSA Constitution, Article 1. The constitution provides the association’s statements; a separate MUHAS chapter adaptation has not been supplied.</p>
        </section>

        <section id="objectives" aria-labelledby="objectives-title" className="scroll-mt-32">
          <div className="mb-7 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-outline bg-mint text-emerald-800"><Target className="h-5 w-5" aria-hidden="true" /></span>
            <div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Article 4 · National constitution</p><h2 id="objectives-title" className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">Objectives</h2></div>
          </div>
          <ol className="grid gap-3 md:grid-cols-2">
            {objectives.map((objective, index) => <li key={objective} className="flex items-start gap-3 rounded-xl border border-outline bg-white p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-bold text-forest-950">{index + 1}</span>
              <p className="text-sm leading-6 text-body-grey">{objective}</p>
            </li>)}
          </ol>
          <p className="mt-4 text-xs text-body-grey">These are national TAPSA objectives from the supplied constitution. Chapter-specific objectives can be added when confirmed.</p>
        </section>

        <section id="values" aria-labelledby="values-title" className="scroll-mt-32">
          <div className="mb-7 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-outline bg-mint text-emerald-800"><ShieldCheck className="h-5 w-5" aria-hidden="true" /></span>
            <div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Chapter guidance</p><h2 id="values-title" className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">Core Values</h2></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((index) => <article key={index} className="rounded-xl border border-dashed border-outline-strong bg-mint/40 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-800"><Award className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-4 font-display font-bold text-forest-950">[Core value {index} to be provided]</h3>
              <p className="mt-2 text-sm leading-6 text-body-grey">[Official value and description to be provided by TAPSA MUHAS.]</p>
            </article>)}
          </div>
        </section>

        <section className="flex flex-col justify-between gap-5 border-t border-outline pt-8 sm:flex-row sm:items-center">
          <div><h2 className="font-display text-xl font-bold text-forest-950">Explore the chapter</h2><p className="mt-1 text-sm text-body-grey">View the leadership directory or read the governing document.</p></div>
          <div className="flex flex-wrap gap-3">
            <Link href="/about/leadership" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 font-bold text-white hover:bg-primary-hover">Leadership <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/about/constitution" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-outline bg-white px-5 font-bold text-forest-950 hover:bg-mint">Constitution <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </section>
      </div>
    </div>
  );
};
