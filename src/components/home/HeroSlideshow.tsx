"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, Pause, Play } from 'lucide-react';
import { tapsaDayPhotos as slides } from '../../data/tapsaDayPhotos';

export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [manualPause, setManualPause] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set());
  const pointerStart = useRef<number | null>(null);
  const paused = manualPause || hovered || focused || reducedMotion;

  const goTo = useCallback((index: number) => {
    setActive((index + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-label="TAPSA MUHAS introduction"
      className="relative isolate min-h-[680px] overflow-hidden bg-forest-950 text-white sm:min-h-[700px] lg:min-h-[740px]"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onPointerDown={(event) => { pointerStart.current = event.clientX; }}
      onPointerUp={(event) => {
        if (pointerStart.current === null) return;
        const distance = event.clientX - pointerStart.current;
        pointerStart.current = null;
        if (Math.abs(distance) > 55) goTo(active + (distance < 0 ? 1 : -1));
      }}
      style={{ touchAction: 'pan-y' }}
    >
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        {slides.map((slide, index) => (index === 0 || index === active || index === (active + 1) % slides.length) && (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            loading={index === 0 ? 'eager' : 'lazy'}
            sizes="100vw"
            className={`hero-slide object-cover ${index === active ? 'is-active' : ''} ${index === active && !reducedMotion ? 'hero-kenburns' : ''}`}
            style={{ objectPosition: slide.position }}
            onLoad={() => setLoadedSlides((current) => new Set(current).add(index))}
            onError={() => setLoadedSlides((current) => new Set(current).add(index))}
          />
        ))}
        {!loadedSlides.has(active) && <div className="absolute inset-0 animate-pulse bg-forest-900" aria-hidden="true" />}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950 via-forest-950/90 to-forest-900/55" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/65 via-transparent to-forest-950/20" aria-hidden="true" />

      <div className="mx-auto grid min-h-[680px] max-w-7xl content-center gap-12 px-5 pb-28 pt-32 sm:min-h-[700px] sm:px-8 lg:min-h-[740px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:pb-24 lg:pt-32">
        <div className="lg:col-span-8">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-forest-950/55 px-4 py-2 text-sm font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-lime-accent" aria-hidden="true" />
            Tanzania Pharmaceutical Students’ Association · MUHAS Chapter
          </p>
          <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.24em] text-lime-accent sm:text-base">TAPSA RISE, TAPSA SHINE</p>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
            TAPSA MUHAS
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
            The Muhimbili University of Health and Allied Sciences chapter of the Tanzania Pharmaceutical Students’ Association.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/membership" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950">
              Join TAPSA <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/publication/library" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/60 bg-forest-950/35 px-6 py-3 font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950">
              <BookOpen className="h-4 w-4" aria-hidden="true" /> Open Library
            </Link>
          </div>
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <div className="rounded-xl border border-white/25 bg-forest-950/75 p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">From the archive</p>
            <h2 className="mt-3 font-display text-2xl font-bold">TAPSA Day</h2>
            <p className="mt-2 text-sm leading-6 text-white/85">A selection of photos supplied for the MUHAS chapter website.</p>
            <Link href="/publication/gallery" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
              View the gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-5 right-5 flex flex-wrap items-center justify-between gap-4 sm:left-8 sm:right-8 lg:left-10 lg:right-10">
        <div className="flex items-center gap-2" aria-label={`Slide ${active + 1} of ${slides.length}`}>
          {!reducedMotion && <>
            <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous hero photo" className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/50 text-white hover:bg-white/15">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => goTo(active + 1)} aria-label="Next hero photo" className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/50 text-white hover:bg-white/15">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="mx-1 flex items-center gap-1.5">
              {slides.map((slide, index) => (
                <button key={slide.src} type="button" onClick={() => goTo(index)} aria-label={`Show photo ${index + 1}`} aria-current={index === active ? 'true' : undefined} className={`min-h-11 min-w-7 px-1.5 after:block after:h-1 after:rounded-full after:transition-all ${index === active ? 'after:w-5 after:bg-white' : 'after:w-2.5 after:bg-white/50 hover:after:bg-white/80'}`} />
              ))}
            </div>
            <button type="button" onClick={() => setManualPause((value) => !value)} aria-label={manualPause ? 'Resume hero slideshow' : 'Pause hero slideshow'} aria-pressed={manualPause} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/50 text-white hover:bg-white/15">
              {manualPause ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            </button>
            <span className="sr-only" aria-live="polite">Photo {active + 1} of {slides.length}{paused ? ', slideshow paused' : ''}</span>
          </>}
          {reducedMotion && <span className="text-xs text-white/85">Motion is reduced; showing a still photo.</span>}
        </div>
        <a href="#home-content" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
          Explore the portal <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
