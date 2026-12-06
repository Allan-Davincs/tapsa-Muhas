import React from 'react';
import Link from 'next/link';
import { Users } from 'lucide-react';

export const LeadershipPage: React.FC = () => <div className="flex min-h-[65vh] flex-col bg-surface"><div className="mx-auto w-full max-w-7xl px-6 pt-8 lg:px-8"><h1 className="font-display text-3xl font-semibold tracking-tight text-forest-950">Leadership</h1></div><section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-16 text-center"><Users className="h-10 w-10 text-emerald-800" aria-hidden="true" /><h2 className="mt-4 font-display text-2xl font-bold text-forest-950">Committee details are being updated</h2><p className="mt-2 max-w-xl text-sm leading-6 text-body-grey">The current committee roster will be published after TAPSA MUHAS confirms the names, roles, and term.</p><Link href="/contact" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-forest-950 px-5 text-sm font-bold text-white">Contact TAPSA</Link></section></div>;
