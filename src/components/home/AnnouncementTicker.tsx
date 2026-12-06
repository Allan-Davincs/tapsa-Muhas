"use client";

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { Pause, Play, Megaphone } from 'lucide-react';
import type { NewsArticle } from '../../types';

export function AnnouncementTicker({ items }: { items: NewsArticle[] }) {
  const [manualPause, setManualPause] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const paused = manualPause || hovered || focused || reducedMotion;

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  if (!items.length) return null;
  const repeated = [...items, ...items];

  return (
    <section aria-label="Announcements" className="border-b border-forest-900 bg-forest-950 text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-8 lg:px-10">
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white">
          <Megaphone className="h-4 w-4 text-lime-accent" aria-hidden="true" /> Sample updates
        </span>
        <div className="min-w-0 flex-1 overflow-hidden" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
        }}>
          {reducedMotion ? (
            <div className="flex gap-5 overflow-x-auto py-1">
              {items.map((item) => <Link key={item.id} href={`/news/${item.slug}`} className="min-h-8 shrink-0 py-1 text-sm text-white/90 hover:text-white">{item.title}</Link>)}
            </div>
          ) : (
            <div className="ticker-track" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
              {repeated.map((item, index) => (
                <Link key={`${item.id}-${index}`} href={`/news/${item.slug}`} tabIndex={index >= items.length ? -1 : undefined} aria-hidden={index >= items.length ? true : undefined} className="mx-5 inline-flex min-h-8 items-center gap-2 whitespace-nowrap py-1 text-sm text-white/90 hover:text-white">
                  <span className="h-1 w-1 rounded-full bg-lime-accent" aria-hidden="true" />{item.title}
                </Link>
              ))}
            </div>
          )}
        </div>
        {!reducedMotion && <button type="button" onClick={() => setManualPause((value) => !value)} aria-label={manualPause ? 'Resume announcements' : 'Pause announcements'} aria-pressed={manualPause} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
          {manualPause ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>}
        <span className="sr-only" aria-live="polite">These are sample announcements, not a live published feed.</span>
      </div>
    </section>
  );
}
