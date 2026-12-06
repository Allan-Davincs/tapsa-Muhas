"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Download, Minus, Plus, Share2, X } from 'lucide-react';
import { galleryAlbums } from '../data/tapsaDayAlbum';
import type { PhotoItem } from '../types';

export const AlbumDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const album = galleryAlbums.find((item) => item.slug === slug);
  const photos: PhotoItem[] = album?.photos ?? [];
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [shareStatus, setShareStatus] = useState('');
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusIndex = useRef(0);
  const touchStart = useRef<{ x: number; y: number; distance?: number } | null>(null);

  const setPhoto = useCallback((index: number | null) => {
    setActivePhotoIndex(index);
    setZoom(1);
    const url = new URL(window.location.href);
    if (index === null) url.searchParams.delete('photo');
    else url.searchParams.set('photo', photos[index]?.id ?? '');
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }, [photos]);

  const movePhoto = useCallback((step: number) => {
    if (!photos.length) return;
    setPhoto((activePhotoIndex === null ? 0 : (activePhotoIndex + step + photos.length) % photos.length));
  }, [activePhotoIndex, photos.length, setPhoto]);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('photo');
    const index = photos.findIndex((photo) => photo.id === id);
    if (index >= 0) setActivePhotoIndex(index);
  }, [photos]);

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [activePhotoIndex]);

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setPhoto(null); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); movePhoto(1); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); movePhoto(-1); }
      else if (event.key === 'Tab') {
        const focusable = Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox-control]'));
        const first = focusable[0]; const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhotoIndex, movePhoto, setPhoto]);

  useEffect(() => {
    if (activePhotoIndex === null) {
      requestAnimationFrame(() => thumbRefs.current[returnFocusIndex.current]?.focus());
      return;
    }
    const neighbors = [photos[(activePhotoIndex + 1) % photos.length], photos[(activePhotoIndex - 1 + photos.length) % photos.length]].filter(Boolean);
    neighbors.forEach((photo) => {
      const preload = new window.Image();
      preload.src = `/_next/image?url=${encodeURIComponent(photo.url)}&w=1600&q=80`;
    });
  }, [activePhotoIndex, photos]);

  const close = () => {
    const previousIndex = activePhotoIndex;
    setPhoto(null);
    if (previousIndex !== null) returnFocusIndex.current = previousIndex;
  };

  const share = async () => {
    if (activePhotoIndex === null) return;
    const url = new URL(window.location.href);
    url.searchParams.set('photo', photos[activePhotoIndex].id);
    try {
      if (navigator.share) await navigator.share({ title: album?.title, url: url.toString() });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url.toString()); setShareStatus('Photo link copied'); }
      else { window.prompt('Copy this photo link', url.toString()); }
    } catch { setShareStatus('Sharing was cancelled'); }
  };

  if (!album) return <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center gap-4 px-6 text-center"><h1 className="font-display text-2xl font-bold text-forest-950">Album not found</h1><p className="text-body-grey">The requested photo album could not be found.</p><Link href="/publication/gallery" className="rounded-lg bg-forest-950 px-5 py-3 text-sm font-bold text-white">Back to Gallery</Link></div>;

  return <div className="flex min-h-screen flex-col bg-surface">
    <section className="bg-forest-950 py-12 text-white sm:py-16"><div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-5 sm:px-8 lg:px-10">
      <Link href="/publication/gallery" className="mb-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white/85 hover:text-white"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to Gallery</Link>
      <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider">{album.occasion} · {album.date}</span>
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{album.title}</h1>
      <p className="text-sm text-white/85">{photos.length} archive photos. Select a photo to view it full screen.</p>
    </div></section>

    <section aria-label="Album photos" className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">{photos.map((photo, index) => <button key={photo.id} ref={(node) => { thumbRefs.current[index] = node; }} type="button" onClick={() => { returnFocusIndex.current = index; setPhoto(index); }} aria-label={`Open photo ${index + 1} of ${photos.length}`} className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-outline bg-mint text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-700">
        <div className="relative w-full" style={{ aspectRatio: `${photo.width ?? 4} / ${photo.height ?? 3}` }}><Image src={photo.url} alt={photo.caption} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none" /></div>
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">{photo.caption}</span>
      </button>)}</div>
    </section>

    {activePhotoIndex !== null && <div role="dialog" aria-modal="true" aria-label={`${album.title} photo viewer`} className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white" onTouchStart={(event) => { const points = event.touches; const distance = points.length > 1 ? Math.hypot(points[0].clientX - points[1].clientX, points[0].clientY - points[1].clientY) : undefined; touchStart.current = { x: points[0].clientX, y: points[0].clientY, distance }; }} onTouchMove={(event) => { if (event.touches.length > 1 && touchStart.current?.distance) { event.preventDefault(); const distance = Math.hypot(event.touches[0].clientX - event.touches[1].clientX, event.touches[0].clientY - event.touches[1].clientY); setZoom(Math.min(3, Math.max(1, zoom * distance / touchStart.current.distance))); touchStart.current.distance = distance; } }} onTouchEnd={(event) => { const start = touchStart.current; const end = event.changedTouches[0]; if (start && !start.distance && Math.abs(end.clientX - start.x) > 60) movePhoto(end.clientX < start.x ? 1 : -1); touchStart.current = null; }}>
      <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-6"><p className="text-sm font-semibold" aria-live="polite">Photo {activePhotoIndex + 1} of {photos.length}</p><div className="flex items-center gap-1"><button data-lightbox-control type="button" onClick={() => setZoom(Math.max(1, zoom - .25))} aria-label="Zoom out" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10"><Minus className="h-5 w-5" /></button><span className="min-w-12 text-center text-xs tabular-nums">{Math.round(zoom * 100)}%</span><button data-lightbox-control type="button" onClick={() => setZoom(Math.min(3, zoom + .25))} aria-label="Zoom in" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10"><Plus className="h-5 w-5" /></button><a data-lightbox-control href={photos[activePhotoIndex].url} download className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10" aria-label="Download photo"><Download className="h-5 w-5" /></a><button data-lightbox-control type="button" onClick={share} aria-label="Share photo" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10"><Share2 className="h-5 w-5" /></button><button ref={closeRef} data-lightbox-control type="button" onClick={close} aria-label="Close photo viewer" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10"><X className="h-6 w-6" /></button></div></div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-14 sm:px-20" style={{ touchAction: 'none' }}><button data-lightbox-control type="button" onClick={() => movePhoto(-1)} aria-label="Previous photo" className="absolute left-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:left-5"><ChevronLeft className="h-7 w-7" /></button><div className="relative h-full w-full max-w-6xl"><Image key={photos[activePhotoIndex].id} src={photos[activePhotoIndex].url} alt={photos[activePhotoIndex].caption} fill priority sizes="100vw" className="object-contain" style={{ transform: `scale(${zoom})`, transition: 'transform 150ms ease-out' }} /></div><button data-lightbox-control type="button" onClick={() => movePhoto(1)} aria-label="Next photo" className="absolute right-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:right-5"><ChevronRight className="h-7 w-7" /></button></div>
      <div className="space-y-3 px-4 pb-3 text-center"><p className="text-sm text-white/90">{photos[activePhotoIndex].caption}</p>{shareStatus && <p role="status" className="text-xs text-lime-accent">{shareStatus}<Check className="ml-1 inline h-3.5 w-3.5" /></p>}<div className="mx-auto flex max-w-full gap-2 overflow-x-auto pb-1" aria-label="Photo thumbnails">{photos.map((photo, index) => <button data-lightbox-control key={photo.id} type="button" onClick={() => setPhoto(index)} aria-label={`Show photo ${index + 1}`} aria-current={index === activePhotoIndex ? 'true' : undefined} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded border-2 ${index === activePhotoIndex ? 'border-lime-accent' : 'border-white/20 opacity-70 hover:opacity-100'}`}><Image src={photo.url} alt="" fill sizes="80px" className="object-cover" /></button>)}</div></div>
    </div>}
  </div>;
};
