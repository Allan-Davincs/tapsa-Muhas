"use client";

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { sampleNews } from '../data/mockData';
import { ArrowLeft, Calendar, User, Clock, Share2, Copy } from 'lucide-react';
import { useState } from 'react';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = sampleNews.find((n) => n.slug === slug);
  const [shareStatus, setShareStatus] = useState('');
  const related = article ? sampleNews.filter((item) => item.id !== article.id && item.category === article.category).slice(0, 2) : [];
  const shareArticle = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: article?.title, url });
      else { await navigator.clipboard.writeText(url); setShareStatus('Article link copied'); }
    } catch { setShareStatus('Sharing was cancelled or unavailable'); }
  };
  const copyArticleLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setShareStatus('Article link copied'); }
    catch { setShareStatus('Copy is unavailable in this browser'); }
  };

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-28 text-center flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold text-dark-green font-display">Article Not Found</h1>
        <p className="text-body-grey">The requested news article could not be found.</p>
        <Link href="/news" className="px-5 py-2.5 bg-primary text-on-primary rounded-lg text-sm font-bold">
          Back to News
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-6 items-start">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-on-dark-green-muted hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to News & Events</span>
          </Link>
          <div className="flex items-center gap-3 text-xs text-on-dark-green-muted">
            <span className="px-3 py-1 bg-primary/30 rounded-full border border-outline/30 font-semibold">
              Sample · {article.category}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white leading-tight">
            {article.title}
          </h1>
          <div className="flex items-center gap-2 text-xs text-on-dark-green-muted font-semibold pt-2 border-t border-outline/20 w-full">
            <User className="w-4 h-4" />
            <span>Sample author label: {article.author}</span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-16 max-w-4xl mx-auto px-6 w-full flex flex-col gap-10">
        <div className="flex h-48 items-center justify-center rounded-2xl border border-outline bg-mint text-sm font-semibold text-forest-950">
          Sample article · image not supplied
        </div>

        <div className="space-y-6 text-body-grey font-body leading-relaxed text-lg">
          <p className="font-semibold text-dark-green text-xl">
            {article.excerpt}
          </p>
          <p>
            {article.content}
          </p>
          <p className="rounded-lg border border-outline bg-mint/30 p-4 text-sm">This is sample article content for layout preview. Confirm facts, dates, author details, and opportunities with TAPSA before relying on them.</p>
        </div>

        <div className="pt-8 border-t border-outline flex items-center justify-between">
          <Link
            href="/news"
            className="px-5 py-2.5 bg-mint text-dark-green rounded-lg text-sm font-bold hover:bg-mint/80 transition-colors shadow-sm flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>More Articles</span>
          </Link>
          <div className="flex flex-wrap gap-2"><button type="button" onClick={() => void shareArticle()} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest-950 px-4 text-sm font-bold text-white"><Share2 className="h-4 w-4" />Share article</button><a target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${typeof window !== 'undefined' ? window.location.href : ''}`)}`} className="inline-flex min-h-11 items-center rounded-lg border border-outline px-4 text-sm font-bold text-forest-950">WhatsApp</a><button type="button" onClick={() => void copyArticleLink()} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-outline px-4 text-sm font-bold text-forest-950"><Copy className="h-4 w-4" />Copy link</button></div>
        </div>
        {shareStatus && <p role="status" className="text-right text-sm text-emerald-800">{shareStatus}</p>}
        {related.length > 0 && <aside aria-labelledby="related-title" className="border-t border-outline pt-8"><h2 id="related-title" className="font-display text-xl font-bold text-forest-950">Related sample articles</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">{related.map((item) => <Link key={item.id} href={`/news/${item.slug}`} className="rounded-xl border border-outline bg-mint/30 p-4 hover:bg-mint"><span className="text-xs font-bold text-emerald-800">{item.category} · Sample</span><span className="mt-2 block font-semibold text-forest-950">{item.title}</span></Link>)}</div></aside>}
      </section>
    </div>
  );
};
