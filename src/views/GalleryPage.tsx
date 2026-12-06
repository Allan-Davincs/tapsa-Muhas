"use client";

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Album, CalendarDays, Image as ImageIcon } from 'lucide-react';
import { galleryAlbums } from '../data/tapsaDayAlbum';

const all = 'all';
const unspecified = 'unspecified';

export const GalleryPage: React.FC = () => {
  const [year, setYear] = useState(all);
  const [occasion, setOccasion] = useState(all);
  const availableYears = Array.from(new Set(galleryAlbums.map((item) => item.year).filter((value): value is number => Boolean(value))));
  const availableOccasions = Array.from(new Set(galleryAlbums.map((item) => item.occasion)));
  const filteredAlbums = useMemo(() => galleryAlbums.filter((item) => {
    const matchesYear = year === all || (year === unspecified ? !item.year : String(item.year) === year);
    const matchesOccasion = occasion === all || item.occasion === occasion;
    return matchesYear && matchesOccasion;
  }), [year, occasion]);

  const chips = [
    year !== all && { key: 'year', text: `Year: ${year === unspecified ? 'Not provided' : year}` },
    occasion !== all && { key: 'occasion', text: `Occasion: ${occasion}` },
  ].filter((item): item is { key: string; text: string } => Boolean(item));
  const clearChip = (key: string) => key === 'year' ? setYear(all) : setOccasion(all);

  return <div className="flex min-h-screen flex-col bg-surface">
    <section className="bg-forest-950 py-12 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider"><ImageIcon className="h-4 w-4 text-lime-accent" aria-hidden="true" />Photo archive</span>
        <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">TAPSA MUHAS Gallery</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85">Albums are shown from the photos currently supplied to the portal. Dates and occasions are only shown when provided.</p>
      </div>
    </section>

    <section aria-label="Filter photo albums" className="border-b border-outline bg-mint/45 py-5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 sm:px-8 lg:px-10">
        <span className="mr-1 text-sm font-semibold text-forest-950">Filter albums</span>
        <div role="group" aria-label="Filter by year" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={year === all} onClick={() => setYear(all)} className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${year === all ? 'border-forest-950 bg-forest-950 text-white' : 'border-outline bg-white text-forest-950 hover:bg-mint'}`}>All years</button>
          {availableYears.map((value) => <button key={value} type="button" aria-pressed={year === String(value)} onClick={() => setYear(String(value))} className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${year === String(value) ? 'border-forest-950 bg-forest-950 text-white' : 'border-outline bg-white text-forest-950 hover:bg-mint'}`}>{value}</button>)}
          {!availableYears.length && <button type="button" aria-pressed={year === unspecified} onClick={() => setYear(unspecified)} className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${year === unspecified ? 'border-forest-950 bg-forest-950 text-white' : 'border-outline bg-white text-forest-950 hover:bg-mint'}`}>Year not provided</button>}
        </div>
        <div role="group" aria-label="Filter by occasion" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={occasion === all} onClick={() => setOccasion(all)} className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${occasion === all ? 'border-forest-950 bg-forest-950 text-white' : 'border-outline bg-white text-forest-950 hover:bg-mint'}`}>All occasions</button>
          {availableOccasions.map((value) => <button key={value} type="button" aria-pressed={occasion === value} onClick={() => setOccasion(value)} className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${occasion === value ? 'border-forest-950 bg-forest-950 text-white' : 'border-outline bg-white text-forest-950 hover:bg-mint'}`}>{value}</button>)}
        </div>
      </div>
    </section>

    <section className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      {chips.length > 0 && <div className="mb-5 flex flex-wrap items-center gap-2" aria-label="Active filters">{chips.map((chip) => <button type="button" key={chip.key} onClick={() => clearChip(chip.key)} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-outline bg-white px-3 text-xs font-semibold text-forest-950 hover:bg-mint">{chip.text}<span aria-hidden="true">×</span><span className="sr-only">Clear filter</span></button>)}<button type="button" onClick={() => { setYear(all); setOccasion(all); }} className="min-h-9 px-2 text-xs font-bold text-link-blue underline">Clear all</button></div>}
      <p className="mb-5 text-sm text-body-grey" aria-live="polite">{filteredAlbums.length} {filteredAlbums.length === 1 ? 'album' : 'albums'}</p>
      {filteredAlbums.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredAlbums.map((item) => <article key={item.id} className="overflow-hidden rounded-xl border border-outline bg-white">
          <Link href={`/publication/gallery/${item.slug}`} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <div className="relative aspect-[16/10] overflow-hidden bg-mint">
              <Image src={item.coverImage} alt="TAPSA Day archive cover photograph" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-forest-950/90 px-3 py-1.5 text-xs font-bold text-white"><Album className="h-3.5 w-3.5" aria-hidden="true" />{item.photosCount} photos</span>
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">{item.occasion}</p>
              <h2 className="mt-2 font-display text-xl font-bold text-forest-950">{item.title}</h2>
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-body-grey"><CalendarDays className="h-4 w-4 text-emerald-800" aria-hidden="true" />{item.date}</p>
            </div>
          </Link>
        </article>)}
      </div> : <div className="rounded-xl border border-outline bg-mint/40 p-10 text-center text-sm text-body-grey">No albums match those filters. <button type="button" onClick={() => { setYear(all); setOccasion(all); }} className="font-bold text-link-blue underline">Clear filters</button></div>}
    </section>
  </div>;
};
