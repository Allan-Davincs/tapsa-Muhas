"use client";

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { HeaderDesktop } from './HeaderDesktop';
import { HeaderDrawerMobile } from './HeaderDrawerMobile';
import { Footer } from './Footer';
import { HomeMotionProvider } from '../home/HomeMotion';

export const RootLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isAboutPage = pathname === '/about';
  const [heroBehindHeader, setHeroBehindHeader] = useState(true);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      document.getElementById('main-content')?.focus({ preventScroll: true });
      setIsMobileDrawerOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!isHome) return;
    const hero = document.querySelector('.home-hero');
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setHeroBehindHeader(entry.isIntersecting);
    }, { rootMargin: '-80px 0px 0px 0px' });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <HomeMotionProvider>
    <div data-home-navigation={isHome} data-hero-behind-header={isHome && heroBehindHeader} className={`relative isolate min-h-screen flex flex-col ${isAboutPage ? 'bg-transparent' : 'bg-surface'} text-on-surface font-body selection:bg-primary/20 selection:text-dark-green`}>
      {isAboutPage && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
          <video autoPlay loop muted playsInline preload="metadata" className="h-full w-full object-cover">
            <source src="/images/portal/about-motion.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-forest-950/72" />
        </div>
      )}
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <HeaderDesktop onOpenMobileDrawer={() => setIsMobileDrawerOpen(true)} />
      <HeaderDrawerMobile
        isDrawerOpen={isMobileDrawerOpen}
        onCloseDrawer={() => setIsMobileDrawerOpen(false)}
        onOpenDrawer={() => setIsMobileDrawerOpen(true)}
      />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 flex flex-col focus:outline-none">
        <div key={pathname} className="page-transition">{children}</div>
      </main>
      {!isAboutPage && <Footer showMotionSetting={isHome} />}
    </div>
    </HomeMotionProvider>
  );
};
