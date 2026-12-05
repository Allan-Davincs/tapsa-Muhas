import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { HeaderDesktop } from './HeaderDesktop';
import { HeaderDrawerMobile } from './HeaderDrawerMobile';
import { Footer } from './Footer';

export const RootLayout: React.FC = () => {
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body selection:bg-primary/20 selection:text-dark-green">
      <HeaderDesktop onOpenMobileDrawer={() => setIsMobileDrawerOpen(true)} />
      <HeaderDrawerMobile
        isDrawerOpen={isMobileDrawerOpen}
        onCloseDrawer={() => setIsMobileDrawerOpen(false)}
        onOpenDrawer={() => setIsMobileDrawerOpen(true)}
      />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
