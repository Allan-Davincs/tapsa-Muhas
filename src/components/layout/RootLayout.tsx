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
    <div data-home-navigation={isHome} data-hero-behind-header={isHome && heroBehindHeader} className="min-h-screen flex flex-col bg-surface text-on-surface font-body selection:bg-primary/20 selection:text-dark-green">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <HeaderDesktop onOpenMobileDrawer={() => setIsMobileDrawerOpen(true)} />
      <HeaderDrawerMobile
        isDrawerOpen={isMobileDrawerOpen}
        onCloseDrawer={() => setIsMobileDrawerOpen(false)}
        onOpenDrawer={() => setIsMobileDrawerOpen(true)}
      />
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
        <div key={pathname} className="page-transition">{children}</div>
      </main>
      <Footer showMotionSetting={isHome} />
    </div>
    </HomeMotionProvider>
  );
};
