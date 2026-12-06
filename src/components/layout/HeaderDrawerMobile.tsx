"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Minus, Plus, BookOpen, Users, FileText, Image, Newspaper, Briefcase, Phone, Home, UserPlus } from 'lucide-react';

interface HeaderDrawerMobileProps {
  isDrawerOpen: boolean;
  onCloseDrawer: () => void;
  onOpenDrawer: () => void;
}

export const HeaderDrawerMobile: React.FC<HeaderDrawerMobileProps> = ({
  isDrawerOpen,
  onCloseDrawer,
  onOpenDrawer,
}) => {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [pubOpen, setPubOpen] = useState(false);
  return (
    <>
      {/* Mobile Top Header */}
      <header className="site-chrome sticky top-0 z-40 h-20 w-full border-b border-emerald-950/10 bg-white/95 shadow-sm backdrop-blur-md lg:hidden">
        <div className="flex h-20 items-center justify-between gap-2 px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <img src="/images/tapsa-day/tapsa-logo.jpeg" alt="TAPSA logo" className="w-9 h-9 object-contain rounded-full border border-outline" />
            <div className="flex flex-col">
              <span className="nav-brand-name font-display text-base font-extrabold tracking-tight text-dark-green">
                TAPSA MUHAS
              </span>
              <span className="nav-brand-motto text-[9px] font-semibold uppercase tracking-wider text-body-grey">
                RISE, SHINE
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/membership"
              className="nav-join-button flex min-h-[44px] items-center justify-center rounded-md bg-forest-950 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-forest-900"
            >
              Join
            </Link>
              <button
              onClick={onOpenDrawer}
                className="nav-mobile-toggle flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-on-surface hover:bg-mint hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Open Navigation Menu"
              aria-expanded={isDrawerOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay & Panel */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-dark-green/70 transition-opacity animate-in fade-in duration-200"
            onClick={onCloseDrawer}
          />

          {/* Drawer Sidebar */}
          <div className="relative ml-auto w-full max-w-xs bg-surface h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-200 border-l border-outline">
            {/* Drawer Header */}
            <div className="p-4 border-b border-outline flex items-center justify-between bg-mint/50">
              <div className="flex items-center gap-2.5">
                <img src="/images/tapsa-day/tapsa-logo.jpeg" alt="TAPSA logo" className="w-8 h-8 object-contain rounded-full border border-outline" />
                <span className="font-display font-bold text-dark-green text-base">Navigation</span>
              </div>
              <button
                onClick={onCloseDrawer}
                className="p-2 text-on-surface hover:text-primary rounded-lg hover:bg-mint min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
              <Link
                href="/"
                onClick={onCloseDrawer}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold text-on-surface hover:bg-mint hover:text-primary transition-colors min-h-[44px]"
              >
                <Home className="w-5 h-5 text-primary" />
                <span>Home</span>
              </Link>

              {/* About Accordion */}
              <div>
                <button
                  onClick={() => setAboutOpen(!aboutOpen)}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-semibold text-on-surface hover:bg-mint hover:text-primary transition-colors min-h-[44px]"
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    <span>About TAPSA</span>
                  </div>
                  {aboutOpen ? <Minus className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                </button>
                {aboutOpen && (
                  <div className="pl-11 space-y-1 mt-1">
                    <Link
                      href="/about"
                      onClick={onCloseDrawer}
                      className="block px-3 py-2 text-sm text-body-grey hover:text-primary rounded-md hover:bg-mint min-h-[40px]"
                    >
                      Who We Are
                    </Link>
                    <Link
                      href="/about/leadership"
                      onClick={onCloseDrawer}
                      className="block px-3 py-2 text-sm text-body-grey hover:text-primary rounded-md hover:bg-mint min-h-[40px]"
                    >
                      Leadership
                    </Link>
                    <Link
                      href="/about/constitution"
                      onClick={onCloseDrawer}
                      className="block px-3 py-2 text-sm text-body-grey hover:text-primary rounded-md hover:bg-mint min-h-[40px]"
                    >
                      Constitution
                    </Link>
                  </div>
                )}
              </div>

              {/* Publication Accordion */}
              <div>
                <button
                  onClick={() => setPubOpen(!pubOpen)}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-semibold text-on-surface hover:bg-mint hover:text-primary transition-colors min-h-[44px]"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span>Publication</span>
                  </div>
                  {pubOpen ? <Minus className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                </button>
                {pubOpen && (
                  <div className="pl-11 space-y-1 mt-1">
                    <Link
                      href="/publication/library"
                      onClick={onCloseDrawer}
                      className="block px-3 py-2 text-sm text-body-grey hover:text-primary rounded-md hover:bg-mint min-h-[40px]"
                    >
                      Library & Resources
                    </Link>
                    <Link
                      href="/publication/gallery"
                      onClick={onCloseDrawer}
                      className="block px-3 py-2 text-sm text-body-grey hover:text-primary rounded-md hover:bg-mint min-h-[40px]"
                    >
                      Photo Gallery
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/news"
                onClick={onCloseDrawer}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold text-on-surface hover:bg-mint hover:text-primary transition-colors min-h-[44px]"
              >
                <Newspaper className="w-5 h-5 text-primary" />
                <span>News & Events</span>
              </Link>

              <Link
                href="/services"
                onClick={onCloseDrawer}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold text-on-surface hover:bg-mint hover:text-primary transition-colors min-h-[44px]"
              >
                <Briefcase className="w-5 h-5 text-primary" />
                <span>Services</span>
              </Link>

              <Link
                href="/contact"
                onClick={onCloseDrawer}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold text-on-surface hover:bg-mint hover:text-primary transition-colors min-h-[44px]"
              >
                <Phone className="w-5 h-5 text-primary" />
                <span>Contact Us</span>
              </Link>
            </div>

            {/* Drawer Footer CTA */}
            <div className="p-4 border-t border-outline bg-mint/50 space-y-3">
              <Link
                href="/membership"
                onClick={onCloseDrawer}
                className="w-full py-3 bg-primary text-on-primary text-center font-bold rounded-lg hover:bg-primary-hover transition-colors shadow-sm flex items-center justify-center gap-2 min-h-[44px]"
              >
                <UserPlus className="w-5 h-5" />
                <span>Join TAPSA Now</span>
              </Link>
              <p className="text-xs text-center text-body-grey font-body">
                TAPSA RISE, TAPSA SHINE
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
