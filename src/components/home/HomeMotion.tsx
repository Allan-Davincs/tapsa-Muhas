'use client';

import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';

const HomeMotionContext = createContext({
  paused: false,
  reducedMotion: false,
  toggleMotion: () => {},
});

export function HomeMotionProvider({ children }: PropsWithChildren) {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  return (
    <HomeMotionContext.Provider value={{ paused, reducedMotion, toggleMotion: () => setPaused((value) => !value) }}>
      {children}
    </HomeMotionContext.Provider>
  );
}

export function useHomeMotion() {
  return useContext(HomeMotionContext);
}

export function HomeMotionBackdrop() {
  const { paused, reducedMotion } = useHomeMotion();
  const backdrop = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const region = backdrop.current?.parentElement;
    if (!region) return;
    const threshold = 0.01;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= threshold);
    }, { threshold });
    observer.observe(region);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (visible && !paused && !reducedMotion && !connection?.saveData) setLoaded(true);
  }, [visible, paused, reducedMotion]);

  useEffect(() => {
    if (!video.current) return;
    if (visible && !paused && !reducedMotion) void video.current.play().catch(() => {});
    else video.current.pause();
  }, [visible, paused, reducedMotion, loaded]);

  return (
    <div ref={backdrop} className="home-motion-backdrop pointer-events-none" aria-hidden="true">
      {loaded && !reducedMotion && !failed && (
        <video
          ref={video}
          src="/images/portal/home-green-grid.webm"
          poster="/images/portal/home-green-grid.webp"
          className="absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="none"
          onError={() => setFailed(true)}
        />
      )}
      <div className="home-motion-scrim absolute inset-0" />
    </div>
  );
}