import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Newspaper } from 'lucide-react';

export const ArticleDetailPage: React.FC = () => <div className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center px-5 py-20 text-center"><Newspaper className="h-10 w-10 text-emerald-800" aria-hidden="true" /><h1 className="mt-4 font-display text-2xl font-bold text-forest-950">Article unavailable</h1><p className="mt-2 max-w-lg text-sm leading-6 text-body-grey">This article is no longer available or has not been published.</p><Link href="/news" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest-950 px-5 text-sm font-bold text-white"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to news</Link></div>;
