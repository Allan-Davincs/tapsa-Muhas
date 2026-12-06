import Link from 'next/link';
import type { PropsWithChildren } from 'react';
import { consolePath } from '../../lib/adminAuth';

const pages = [
  { path: '', label: 'Overview' },
  { path: '/news', label: 'News' },
  { path: '/media', label: 'Media' },
  { path: '/members', label: 'Members' },
  { path: '/leadership', label: 'Leadership & feedback' },
];

export function AdminLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-dvh bg-mint/35">
      <header className="border-b border-outline bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <Link href={consolePath} prefetch={false} className="inline-flex min-h-11 items-center font-display text-lg font-extrabold text-forest-950">TAPSA MUHAS Console</Link>
          <form action={`${consolePath}/auth/sign-out`} method="post">
            <button className="min-h-11 rounded-lg border border-outline px-4 text-sm font-bold text-forest-950 hover:bg-mint">Sign out</button>
          </form>
          <nav aria-label="Admin console" className="flex w-full flex-wrap gap-x-2 text-sm font-semibold text-forest-950">
            {pages.map(({ path, label }) => (
              <Link key={path} href={`${consolePath}${path}`} prefetch={false} className="inline-flex min-h-11 items-center rounded-lg px-3 hover:bg-mint">{label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-9">
        <p className="mb-6 rounded-lg border border-outline bg-white px-4 py-3 text-sm text-body-grey">This console uses sample data. Changes are limited to this preview.</p>
        {children}
      </main>
    </div>
  );
}