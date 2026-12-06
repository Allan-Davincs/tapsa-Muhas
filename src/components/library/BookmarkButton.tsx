"use client";

import React, { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';

const storageKey = 'tapsa-library-bookmarks';

export function BookmarkButton({ resourceId }: { resourceId: string }) {
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]') as string[];
      setSaved(stored.includes(resourceId));
    } catch {
      setSaved(false);
    }
    setReady(true);
  }, [resourceId]);

  const toggle = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]') as string[];
      const next = stored.includes(resourceId) ? stored.filter((id) => id !== resourceId) : [...stored, resourceId];
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved(next.includes(resourceId));
    } catch {
      setSaved((value) => !value);
    }
  };

  return <button type="button" onClick={toggle} disabled={!ready} aria-pressed={saved} aria-label={saved ? 'Remove saved resource' : 'Save resource'} title={saved ? 'Remove saved resource' : 'Save resource'} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-outline bg-white text-emerald-800 hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60">
    {saved ? <BookmarkCheck className="h-5 w-5" aria-hidden="true" /> : <Bookmark className="h-5 w-5" aria-hidden="true" />}
  </button>;
}
