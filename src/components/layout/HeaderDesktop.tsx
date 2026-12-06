"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu } from 'lucide-react';

interface HeaderDesktopProps {
  isHome?: boolean;
  onOpenMobileDrawer: () => void;
}

export const HeaderDesktop: React.FC<HeaderDesktopProps> = ({ isHome = false, onOpenMobileDrawer }) => {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [pubOpen, setPubOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  useEffect(() => {
    if (!isHome) return;
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [isHome]);

  const homeOverlay = isHome && !scrolled;
  const navHoverClass = isHome ? 'hover:text-lime-accent' : 'hover:text-primary';

  return (
    <header className={`site-chrome ${isHome ? 'fixed' : 'sticky'} top-0 z-40 hidden w-full transition-colors duration-200 lg:block ${homeOverlay ? 'border-b border-transparent bg-transparent shadow-none' : isHome ? 'border-b border-white/15 bg-forest-950 shadow-sm' : 'border-b border-outline bg-surface shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 min-h-[44px] pr-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
            <img src="/images/tapsa-day/tapsa-logo.jpeg" alt="TAPSA logo" className="w-10 h-10 object-contain rounded-full border border-outline" />
          <div className="flex flex-col">
            <span className={`text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0 font-display ${isHome ? 'text-white' : 'text-dark-green'}`}>
              TAPSA MUHAS
            </span>
            <span className={`text-[10px] tracking-wider uppercase font-semibold ${isHome ? 'text-white/75' : 'text-body-grey'}`}>
              RISE, SHINE
            </span>
          </div>
        </Link>

        {/* Zone 2: Navigation Links */}
        <nav className={`flex items-center gap-6 text-sm font-semibold ${isHome ? 'text-white' : 'text-on-surface'}`}>
          <Link href="/" className={`min-h-11 flex items-center ${navHoverClass} transition-colors whitespace-nowrap shrink-0 py-2`}>
            Home
          </Link>

          {/* About Dropdown */}
          <div className="relative" ref={aboutRef}>
            <button
              onClick={() => {
                setAboutOpen(!aboutOpen);
                setPubOpen(false);
              }}
              className={`flex items-center gap-1 ${navHoverClass} transition-colors whitespace-nowrap shrink-0 py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
            >
              <span>About</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${aboutOpen ? 'rotate-180' : ''}`} />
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
              onClick={() => {
                setPubOpen(!pubOpen);
                setAboutOpen(false);
              }}
              className={`flex items-center gap-1 ${navHoverClass} transition-colors whitespace-nowrap shrink-0 py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
            >
              <span>Publication</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${pubOpen ? 'rotate-180' : ''}`} />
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
            className="px-5 py-2.5 text-sm font-bold text-on-primary bg-primary rounded-lg hover:bg-primary-hover transition-colors whitespace-nowrap shadow-sm min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
