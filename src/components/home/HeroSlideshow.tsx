"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { homeHeroPhotos as slides } from '../../data/homeHeroPhotos';

const dnaSlide = {
  kind: 'science' as const,
  key: 'pharmacy-science',
  duration: 10500,
  video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_153246_e82ad014-d624-4cfb-8c32-fa968f07f47f.mp4',
  poster: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fadf7bc8c-e291-4faa-93f6-582944da24ee.png&w=1920&q=85',
};
const slideshow = [
  ...slides.slice(0, 2).map((slide) => ({ ...slide, kind: 'photo' as const, duration: 6000 })),
  dnaSlide,
  ...slides.slice(2).map((slide) => ({ ...slide, kind: 'photo' as const, duration: 6000 })),
];

export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const activeSlide = slideshow[active];

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % slideshow.length), activeSlide.duration);
    return () => window.clearTimeout(timer);
  }, [active, activeSlide.duration, reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (activeSlide.kind !== 'science' || reducedMotion) {
      video.pause();
      return;
    }
    video.currentTime = 0;
    void video.play().catch(() => {});
    return () => video.pause();
  }, [activeSlide.kind, active, reducedMotion]);

  return <section aria-label="TAPSA MUHAS introduction" className="relative isolate min-h-[680px] overflow-hidden bg-forest-950 text-white sm:min-h-[700px] lg:min-h-[740px]">
    <div className="absolute inset-0 -z-20" aria-hidden="true">
      {slideshow.map((slide, index) => (index === 0 || index === active || index === (active + 1) % slideshow.length) && (slide.kind === 'science' ? <video
        key={slide.key}
        ref={videoRef}
        src={slide.video}
        poster={slide.poster}
        muted
        playsInline
        preload="metadata"
        aria-label="Animated DNA helix representing pharmacy science"
        className={`hero-slide absolute inset-0 h-full w-full object-cover ${index === active ? 'is-active' : ''} ${index === active && !reducedMotion ? 'hero-kenburns' : ''}`}
        style={{ objectPosition: 'center' }}
      /> : <Image
        key={slide.src}
        src={slide.src}
        alt={slide.alt}
        fill
        priority={index === 0}
        loading={index === 0 ? 'eager' : 'lazy'}
        sizes="100vw"
        className={`hero-slide object-cover ${index === active ? 'is-active' : ''} ${index === active && !reducedMotion ? 'hero-kenburns' : ''}`}
        style={{ objectPosition: slide.position }}
      />))}
    </div>
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950 via-forest-950/90 to-forest-900/55" aria-hidden="true" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/65 via-transparent to-forest-950/20" aria-hidden="true" />

    <div className="mx-auto grid min-h-[680px] max-w-7xl content-center gap-12 px-5 pb-20 pt-24 sm:min-h-[700px] sm:px-8 lg:min-h-[740px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:pb-20 lg:pt-24">
      <div className="lg:col-span-8">
        <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.24em] text-lime-accent sm:text-base">TAPSA RISE, TAPSA SHINE</p>
        <h1 key={activeSlide.kind} className="max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">{activeSlide.kind === 'science' ? 'Advancing Pharmacy Science' : 'TAPSA MUHAS'}</h1>
        <p key={`${activeSlide.kind}-description`} className="mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">{activeSlide.kind === 'science' ? 'Explore pharmacy learning, student resources and ways to take part at MUHAS.' : 'The Muhimbili University of Health and Allied Sciences chapter of the Tanzania Pharmaceutical Students’ Association.'}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/membership" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950">
            Join TAPSA <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/publication/library" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/60 bg-forest-950/35 px-6 py-3 font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950">
            <BookOpen className="h-4 w-4" aria-hidden="true" /> Open Library
          </Link>
        </div>
      </div>
    </div>
  </section>;
}
