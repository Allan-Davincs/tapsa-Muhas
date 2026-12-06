"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Minus, Plus, Menu } from 'lucide-react';

interface HeaderDesktopProps {
  onOpenMobileDrawer: () => void;
}

export const HeaderDesktop: React.FC<HeaderDesktopProps> = ({ onOpenMobileDrawer }) => {
  const onHome = usePathname() === '/';
  const [aboutOpen, setAboutOpen] = useState(false);
  const [pubOpen, setPubOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const pubRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (aboutRef.current && !aboutRef.current.contains(event.target as Node)) {
        setAboutOpen(false);
      }
      if (pubRef.current && !pubRef.current.contains(event.target as Node)) {
        setPubOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navHoverClass = 'hover:text-emerald-800';

  return (
    <header className="site-chrome sticky top-0 z-40 hidden h-20 w-full border-b border-emerald-950/10 bg-white/95 shadow-sm backdrop-blur-md lg:block">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 min-h-[44px] pr-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
            <img src="/images/tapsa-day/tapsa-logo.jpeg" alt="TAPSA logo" className="w-10 h-10 object-contain rounded-full border border-outline" />
          <div className="flex flex-col">
            <span className={`nav-brand-name text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0 font-display text-dark-green`}>
              TAPSA MUHAS
            </span>
            <span className={`nav-brand-motto text-[10px] tracking-wider uppercase font-semibold text-body-grey`}>
              RISE, SHINE
            </span>
          </div>
        </Link>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Main navigation"
          className="site-navigation flex items-center gap-6 text-sm font-semibold text-on-surface"
          onKeyDown={(event) => {
            if (event.key !== 'Escape' || (!aboutOpen && !pubOpen)) return;
            const trigger = aboutOpen ? aboutRef.current : pubRef.current;
            setAboutOpen(false);
            setPubOpen(false);
            trigger?.querySelector('button')?.focus();
          }}
        >
          <Link href="/" aria-current={onHome ? 'page' : undefined} className={`min-h-11 flex items-center ${navHoverClass} transition-colors whitespace-nowrap shrink-0 py-2`}>
            Home
          </Link>

          {/* About Dropdown */}
          <div className="relative" ref={aboutRef}>
            <button
              type="button"
              aria-expanded={aboutOpen}
              onClick={() => {
                setAboutOpen(!aboutOpen);
                setPubOpen(false);
              }}
              className={`flex items-center gap-1 ${navHoverClass} transition-colors whitespace-nowrap shrink-0 py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
            >
              <span>About</span>
              {aboutOpen ? <Minus className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
            </button>
            {aboutOpen && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-surface border border-outline rounded-md shadow-md py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <Link
                  href="/about"
                  onClick={() => setAboutOpen(false)}
                  className="block px-4 py-2.5 text-sm text-on-surface hover:bg-mint hover:text-primary transition-colors"
                >
                  Who We Are
                </Link>
                <Link
                  href="/about/leadership"
                  onClick={() => setAboutOpen(false)}
                  className="block px-4 py-2.5 text-sm text-on-surface hover:bg-mint hover:text-primary transition-colors"
                >
                  Leadership
                </Link>
                <Link
                  href="/about/constitution"
                  onClick={() => setAboutOpen(false)}
                  className="block px-4 py-2.5 text-sm text-on-surface hover:bg-mint hover:text-primary transition-colors"
                >
                  Constitution
                </Link>
              </div>
            )}
          </div>

          {/* Publication Dropdown */}
          <div className="relative" ref={pubRef}>
            <button
              type="button"
              aria-expanded={pubOpen}
              onClick={() => {
                setPubOpen(!pubOpen);
                setAboutOpen(false);
              }}
              className={`flex items-center gap-1 ${navHoverClass} transition-colors whitespace-nowrap shrink-0 py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
            >
              <span>Publication</span>
              {pubOpen ? <Minus className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
            </button>
            {pubOpen && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-surface border border-outline rounded-md shadow-md py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <Link
                  href="/publication/library"
                  onClick={() => setPubOpen(false)}
                  className="block px-4 py-2.5 text-sm text-on-surface hover:bg-mint hover:text-primary transition-colors"
                >
                  Library & Resources
                </Link>
                <Link
                  href="/publication/gallery"
                  onClick={() => setPubOpen(false)}
                  className="block px-4 py-2.5 text-sm text-on-surface hover:bg-mint hover:text-primary transition-colors"
                >
                  Photo Gallery
                </Link>
              </div>
            )}
          </div>

          <Link href="/news" className={`min-h-11 flex items-center ${navHoverClass} transition-colors whitespace-nowrap shrink-0 py-2`}>
            News
          </Link>

          <Link href="/services" className={`min-h-11 flex items-center ${navHoverClass} transition-colors whitespace-nowrap shrink-0 py-2`}>
            Services
          </Link>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/membership"
            className="nav-join-button px-5 py-2.5 text-sm font-bold text-white bg-forest-950 rounded-md hover:bg-primary-hover transition-colors whitespace-nowrap shadow-sm min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Join TAPSA
          </Link>
          <button
            onClick={onOpenMobileDrawer}
            className="md:hidden p-2 text-on-surface hover:text-primary rounded-lg hover:bg-mint min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
