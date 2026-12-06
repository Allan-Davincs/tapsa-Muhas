"use client";

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 560);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  if (!visible) return null;
  return <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })} aria-label="Back to top" className="fixed bottom-5 right-5 z-30 flex min-h-12 min-w-12 items-center justify-center rounded-full border border-outline bg-white text-forest-950 shadow-sm transition-colors hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:bottom-7 sm:right-7">
    <ArrowUp className="h-5 w-5" aria-hidden="true" />
  </button>;
}
