import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { sampleNews } from '../data/mockData';
import { ArrowLeft, Calendar, User, Clock, Share2 } from 'lucide-react';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = sampleNews.find((n) => n.slug === slug);

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-28 text-center flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold text-dark-green font-display">Article Not Found</h1>
        <p className="text-body-grey">The requested news article could not be found.</p>
        <Link to="/news" className="px-5 py-2.5 bg-primary text-on-primary rounded-lg text-sm font-bold">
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
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-on-dark-green-muted hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to News & Events</span>
          </Link>
          <div className="flex items-center gap-3 text-xs text-on-dark-green-muted">
            <span className="px-3 py-1 bg-primary/30 rounded-full border border-outline/30 font-semibold">
              {article.category}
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
            <span>Authored by {article.author} (TAPSA Executive)</span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-16 max-w-4xl mx-auto px-6 w-full flex flex-col gap-10">
        <div className="rounded-2xl overflow-hidden border border-outline shadow-sm h-96 bg-outline/20">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-6 text-body-grey font-body leading-relaxed text-lg">
          <p className="font-semibold text-dark-green text-xl">
            {article.excerpt}
          </p>
          <p>
            {article.content}
          </p>
          <p>
            TAPSA MUHAS continues to champion student welfare, academic rigor, and professional integrity. All members are encouraged to participate actively in upcoming chapter initiatives and community health camps across Dar es Salaam.
          </p>
        </div>

        <div className="pt-8 border-t border-outline flex items-center justify-between">
          <Link
            to="/news"
            className="px-5 py-2.5 bg-mint text-dark-green rounded-lg text-sm font-bold hover:bg-mint/80 transition-colors shadow-sm flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>More Articles</span>
          </Link>
          <button
            onClick={() => alert('Article link copied to clipboard!')}
            className="px-5 py-2.5 bg-primary text-on-primary rounded-lg text-sm font-bold hover:bg-primary-hover transition-colors shadow-sm flex items-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Article</span>
          </button>
        </div>
      </section>
    </div>
  );
};
