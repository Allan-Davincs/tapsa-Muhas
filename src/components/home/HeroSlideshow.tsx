"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, type CSSProperties } from 'react';
import { homeHeroPhotos as slides } from '../../data/homeHeroPhotos';

const dnaSlide = {
  kind: 'science' as const,
  key: 'pharmacy-science',
  duration: 10500,
  video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_153246_e82ad014-d624-4cfb-8c32-fa968f07f47f.mp4',
  poster: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fadf7bc8c-e291-4faa-93f6-582944da24ee.png&w=1920&q=85',
};
const headline = ['TAPSA', 'MUHAS'];

const slideshow = [
  ...slides.slice(0, 2).map((slide) => ({ ...slide, kind: 'photo' as const, duration: 6000 })),
  dnaSlide,
  ...slides.slice(2).map((slide) => ({ ...slide, kind: 'photo' as const, duration: 6000 })),
];

export function HeroSlideshow() {
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = frame % slideshow.length;
  const previous = frame > 0 ? (frame - 1) % slideshow.length : -1;
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const activeSlide = slideshow[active];

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(query.matches);
      if (query.matches) setFrame(0);
    };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setTimeout(() => setFrame((index) => index + 1), activeSlide.duration);
    return () => window.clearTimeout(timer);
  }, [frame, activeSlide.duration, paused, reducedMotion]);

  useEffect(() => {
    if (activeSlide.kind === 'science' && videoRef.current) videoRef.current.currentTime = 0;
  }, [frame, activeSlide.kind]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (activeSlide.kind !== 'science' || paused || reducedMotion) {
      video.pause();
      return;
    }
    void video.play().catch(() => {});
    return () => video.pause();
  }, [activeSlide.kind, paused, reducedMotion]);

  return <section aria-label="TAPSA MUHAS introduction" data-paused={paused} className="home-hero relative isolate overflow-hidden bg-forest-950 text-white">
    <div className="absolute inset-0 -z-20" aria-hidden="true">
      {slideshow.map((slide, index) => (index === active || index === previous || (!reducedMotion && index === (active + 1) % slideshow.length)) && (slide.kind === 'science' ? <video
        key={slide.key}
        ref={videoRef}
        src={slide.video}
        poster={slide.poster}
        muted
        playsInline
        preload="metadata"
        aria-label="Animated DNA helix representing pharmacy science"
        className={`hero-slide absolute inset-0 h-full w-full object-cover ${index === active ? 'is-active' : index === previous ? 'is-previous' : ''} ${(index === active || index === previous) && !reducedMotion ? 'hero-kenburns' : ''}`}
        style={{ objectPosition: 'center' }}
      /> : <Image
        key={slide.src}
        src={slide.src}
        alt={slide.alt}
        fill
        priority={index === 0}
        loading={index === 0 ? 'eager' : 'lazy'}
        sizes="100vw"
        className={`hero-slide object-cover ${index === active ? 'is-active' : index === previous ? 'is-previous' : ''} ${(index === active || index === previous) && !reducedMotion ? 'hero-kenburns' : ''}`}
        style={{ objectPosition: slide.position }}
      />))}
    </div>
    <div className="home-hero-scrim pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

    <div className="home-hero-content mx-auto grid max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="min-w-0">
        <p key={'motto-' + frame} className="home-hero-line mb-3 font-display text-xs font-bold uppercase tracking-[0.19em] text-lime-accent sm:text-base">
          TAPSA RISE, TAPSA SHINE
        </p>
        <h1 className="home-hero-title max-w-4xl font-display font-extrabold leading-[.98] tracking-[-.05em] text-white">
          <span className="sr-only">TAPSA MUHAS</span>
          <span aria-hidden="true">
            {headline.map((word, wordIndex) => (
              <React.Fragment key={word}>
                {wordIndex > 0 && ' '}
                <span className="inline-block whitespace-nowrap">
                  {Array.from(word, (letter, index) => (
                    <span
                      key={index}
                      className="home-hero-letter"
                      style={{ '--letter-index': wordIndex * (headline[0].length + 1) + index } as CSSProperties}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </React.Fragment>
            ))}
          </span>
        </h1>
        <p key={'intro-' + frame} className="home-hero-line home-hero-description mt-4 max-w-[36rem] text-base leading-relaxed text-white/90 sm:text-lg lg:mt-5 lg:text-xl">
          The Muhimbili University of Health and Allied Sciences chapter of the Tanzania Pharmaceutical Students’ Association.
        </p>
      </div>
      <div className="mt-5 sm:mt-7">
          <Link href="/membership" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950">
            Join TAPSA
          </Link>
      </div>
    </div>
    {!reducedMotion && (
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        className="home-hero-motion-control absolute right-4 bottom-2 min-h-11 px-1 text-xs font-medium text-white/80 underline decoration-white/45 underline-offset-4 hover:text-white focus-visible:outline-white sm:right-7 sm:bottom-4"
      >
        {paused ? 'Play animation' : 'Stop animation'}
      </button>
    )}
  </section>;
}
