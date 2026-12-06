'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, History, Images, Inbox, LayoutDashboard, LogOut, Newspaper, UserRound, Users } from 'lucide-react';
import type { PropsWithChildren } from 'react';

const root = '/console-x';
const pages = [
  { path: '', label: 'Overview', icon: LayoutDashboard },
  { path: '/news', label: 'News & events', icon: Newspaper },
  { path: '/academics', label: 'Academics', icon: BookOpen },
  { path: '/media', label: 'Media', icon: Images },
  { path: '/members', label: 'Members', icon: Users },
  { path: '/leadership', label: 'Leadership', icon: UserRound },
  { path: '/inbox', label: 'Student inbox', icon: Inbox },
  { path: '/audit', label: 'Admin activity', icon: History },
];

export function AdminLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh bg-[#f5f8f6] text-slate-900 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <a href="#console-main" className="skip-link">Skip to workspace</a>
      <aside className="bg-forest-950 px-3.5 py-3 text-white sm:px-5 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto lg:p-5">
        <div className="flex items-center justify-between gap-2 lg:block">
          <Link href={root} prefetch={false} className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-lime-accent">
            <Image src="/images/tapsa-day/tapsa-logo.jpeg" alt="" width={40} height={40} className="size-10 shrink-0 rounded-lg bg-white object-contain" />
            <span className="min-w-0">
              <span className="block font-display text-sm font-extrabold">TAPSA MUHAS</span>
              <span className="block text-xs text-emerald-100/80">Admin console</span>
            </span>
          </Link>
          <form action={root + '/auth/sign-out'} method="post" className="shrink-0 lg:hidden">
            <button className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline-lime-accent">
              <LogOut size={16} aria-hidden="true" /> Sign out
            </button>
          </form>
        </div>
        <nav aria-label="Admin console" className="mt-4 grid grid-cols-2 gap-1 min-[430px]:grid-cols-3 sm:grid-cols-4 lg:mt-9 lg:grid-cols-1">
          {pages.map(({ path, label, icon: Icon }) => {
            const href = root + path;
            const active = pathname === href;
            return (
              <Link key={href} href={href} prefetch={false} aria-current={active ? 'page' : undefined}
                className={'flex min-h-11 items-center gap-2 rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-lime-accent lg:gap-3 lg:px-3 ' + (active ? 'bg-emerald-100 text-forest-950' : 'text-emerald-50 hover:bg-white/10')}>
                <Icon size={17} className="shrink-0" aria-hidden="true" /> <span>{label}</span>
              </Link>
            );
          })}
        </nav>
        <form action={root + '/auth/sign-out'} method="post" className="mt-auto hidden pt-6 lg:block">
          <button className="inline-flex min-h-11 w-full items-center gap-3 rounded-lg border border-white/20 px-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline-lime-accent">
            <LogOut size={17} aria-hidden="true" /> Sign out
          </button>
        </form>
      </aside>
      <main id="console-main" tabIndex={-1} className="mx-auto w-full min-w-0 max-w-7xl px-3.5 py-5 sm:px-6 sm:py-7 xl:px-10 xl:py-9">
        {children}
      </main>
    </div>
  );
}
