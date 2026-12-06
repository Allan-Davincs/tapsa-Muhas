"use client";

import React, { useEffect, useState } from 'react';
import { StepStack, type Step } from '../components/ui/step-stack';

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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)');
    const updateViewport = () => setIsMobile(query.matches);
    updateViewport();
    query.addEventListener('change', updateViewport);
    return () => query.removeEventListener('change', updateViewport);
  }, []);

  const aboutSteps: Step[] = [
    {
      label: "Our Story",
      content: (
        <div className="h-full w-full overflow-hidden bg-[var(--step-bg,#fff)] px-[7%] py-[5%] text-[var(--step-ink,#052e16)] [container-type:size]">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--step-accent,#147a32)] sm:text-sm">National association history</span>
          <h2 id="story-title" className="mt-2 font-display text-[clamp(2rem,5cqw,3rem)] font-bold leading-tight">Our Story</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-3">
            {milestones.map((milestone, index) => (
              <li key={milestone.year} className="rounded-xl border border-[var(--step-track,#d1fae5)] p-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--step-accent,#147a32)] text-xs font-bold text-white">{index + 1}</span>
                <p className="mt-2 text-xs font-bold text-[var(--step-accent,#147a32)]">{milestone.year}</p>
                <p className="mt-1 text-sm font-bold leading-5">{milestone.title}</p>
                <p className="mt-2 text-xs leading-5 text-[var(--step-mute,#475569)]">{milestone.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[11px] leading-4 text-[var(--step-mute,#475569)]">MUHAS chapter history: chapter-specific milestones are to be provided by TAPSA MUHAS.</p>
        </div>
      ),
    },
    {
      label: "Vision and Mission",
      content: (
        <div className="h-full w-full overflow-hidden bg-[var(--step-bg,#fff)] px-[7%] py-[5%] text-[var(--step-ink,#052e16)] [container-type:size]">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--step-accent,#147a32)] sm:text-sm">From Article 1 of the constitution</span>
          <h2 id="vision-mission-title" className="mt-2 font-display text-[clamp(2rem,5cqw,3rem)] font-bold leading-tight">Vision &amp; Mission</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--step-track,#d1fae5)] p-4">
              <h3 className="font-display text-xl font-bold">Vision</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--step-mute,#475569)]">“To promote learning experience of pharmaceutical nature and hence forth provide the newly qualified Pharmacist with the basis of pharmaceutically oriented interactions amongst themselves, other members of health care and our clients, the patients.”</p>
            </div>
            <div className="rounded-xl border border-[var(--step-track,#d1fae5)] p-4">
              <h3 className="font-display text-xl font-bold">Mission</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--step-mute,#475569)]">“To promote love and respect for learning, the pursuit of truth, and to ensure that every student understands his/her responsibility to educate himself/herself to the best of his/her capabilities and to search knowledge for the betterment of mankind and in so doing cherish and promote academic freedom.”</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: "Objectives",
      content: (
        <div className="h-full w-full overflow-hidden bg-[var(--step-bg,#fff)] px-[6%] py-[4%] text-[var(--step-ink,#052e16)] [container-type:size]">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--step-accent,#147a32)] sm:text-sm">Article 4 · National constitution</span>
          <h2 id="objectives-title" className="mt-1 font-display text-[clamp(2rem,5cqw,3rem)] font-bold leading-tight">Objectives</h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {objectives.map((objective, index) => (
              <div key={objective} className="flex items-start gap-2 rounded-lg border border-[var(--step-track,#d1fae5)] p-2 text-[10px] font-medium leading-4">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--step-accent,#147a32)] text-[9px] font-bold text-white">{index + 1}</span>
                <span>{objective}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-transparent">
      <section aria-labelledby="who-we-are-title" className="relative grid min-h-[56svh] place-items-center overflow-hidden px-5 text-center sm:min-h-[62svh] lg:px-10">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_65%,rgba(163,230,53,.16),transparent_34%)]" />
        <div className="relative max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-[0.32em] text-lime-accent">Tanzania Pharmaceutical Students’ Association</p>
          <h1 id="who-we-are-title" className="mt-5 font-display text-[clamp(4rem,12vw,9rem)] font-extrabold leading-[0.82] tracking-[-0.07em] text-white drop-shadow-[0_12px_35px_rgba(5,46,22,.7)]">
            WHO ARE
            <span className="block text-lime-accent">WE?</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
            Learn about our story, vision, mission and national objectives.
          </p>
          <a href="#story" className="mx-auto mt-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition hover:translate-y-1 hover:border-lime-accent hover:text-lime-accent" aria-label="Scroll to Our Story">
            <span aria-hidden="true" className="block h-3 w-3 rotate-45 border-b-2 border-r-2" />
          </a>
        </div>
      </section>

      {isMobile ? (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 pb-12">
          <section id="story" aria-labelledby="mobile-story-title" className="scroll-mt-24 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-[0_16px_45px_rgba(5,46,22,.3)] backdrop-blur-md">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">National association history</p>
            <h2 id="mobile-story-title" className="mt-2 font-display text-2xl font-bold text-forest-950">Our Story</h2>
            <ol className="mt-5 space-y-4">
              {milestones.map((milestone, index) => (
                <li key={milestone.year} className="flex gap-3 rounded-xl border border-emerald-100 bg-white p-4 shadow-sm">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-950 text-xs font-bold text-lime-accent">{index + 1}</span>
                  <div>
                    <p className="text-sm font-bold text-emerald-700">{milestone.year}</p>
                    <h3 className="mt-1 font-display font-bold text-forest-950">{milestone.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-body-grey">{milestone.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-lg bg-mint p-4 text-sm leading-6 text-body-grey">
              MUHAS chapter history: chapter-specific milestones and dates are to be provided by TAPSA MUHAS.
            </p>
            <p className="mt-3 text-xs leading-5 text-body-grey">National milestones transcribed from the TAPSA Constitution (2021, revised 2025).</p>
          </section>

          <section id="vision-mission" aria-labelledby="mobile-vision-mission-title" className="scroll-mt-24 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-[0_16px_45px_rgba(5,46,22,.3)] backdrop-blur-md">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">From Article 1 of the constitution</p>
            <h2 id="mobile-vision-mission-title" className="mt-2 font-display text-2xl font-bold text-forest-950">Vision &amp; Mission</h2>
            <article className="mt-5 rounded-xl border border-emerald-100 bg-gradient-to-br from-white to-mint p-4 shadow-sm">
              <h3 className="font-display text-lg font-bold text-forest-950">Vision</h3>
              <p className="mt-2 text-sm leading-6 text-body-grey">“To promote learning experience of pharmaceutical nature and hence forth provide the newly qualified Pharmacist with the basis of pharmaceutically oriented interactions amongst themselves, other members of health care and our clients, the patients.”</p>
            </article>
            <article className="mt-4 rounded-xl border border-emerald-100 bg-gradient-to-br from-white to-mint p-4 shadow-sm">
              <h3 className="font-display text-lg font-bold text-forest-950">Mission</h3>
              <p className="mt-2 text-sm leading-6 text-body-grey">“To promote love and respect for learning, the pursuit of truth, and to ensure that every student understands his/her responsibility to educate himself/herself to the best of his/her capabilities and to search knowledge for the betterment of mankind and in so doing cherish and promote academic freedom.”</p>
            </article>
            <p className="mt-4 text-xs leading-5 text-body-grey">Source: national TAPSA Constitution, Article 1. A separate MUHAS chapter adaptation has not been supplied.</p>
          </section>

          <section id="objectives" aria-labelledby="mobile-objectives-title" className="scroll-mt-24 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-[0_16px_45px_rgba(5,46,22,.3)] backdrop-blur-md">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Article 4 · National constitution</p>
            <h2 id="mobile-objectives-title" className="mt-2 font-display text-2xl font-bold text-forest-950">Objectives</h2>
            <ol className="mt-5 space-y-3">
              {objectives.map((objective, index) => (
                <li key={objective} className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-white p-4 shadow-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-950 text-xs font-bold text-lime-accent">{index + 1}</span>
                  <p className="text-sm leading-6 text-body-grey">{objective}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      ) : (
        <div className="-mt-1">
          <StepStack
            steps={aboutSteps}
            marquee=""
            length={2.2}
            aspect={0.82}
            radius={24}
            tint="#147a32"
            tintInk="#ffffff"
            curl={100}
            bounce={0.58}
            marqueeClassName="text-[clamp(4.5rem,10vw,10rem)] leading-none font-light tracking-[-0.045em] text-white/25"
          >
            <div className="absolute inset-0 bg-forest-950/20" />
            <span id="story" className="absolute top-[8%]" aria-hidden="true" />
            <span id="vision-mission" className="absolute top-[38%]" aria-hidden="true" />
            <span id="objectives" className="absolute top-[68%]" aria-hidden="true" />
          </StepStack>
        </div>
      )}
    </div>
  );
};
