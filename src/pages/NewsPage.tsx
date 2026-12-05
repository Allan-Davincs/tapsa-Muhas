import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { sampleNews } from '../data/mockData';
import { Search, Calendar, ArrowRight, Newspaper } from 'lucide-react';

export const NewsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = ['All', 'Announcements', 'Opportunities', 'Events'];

  const filteredNews = useMemo(() => {
    return sampleNews.filter((item) => {
      const matchesTab = activeTab === 'All' || item.category === activeTab;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 items-center text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            Chapter Bulletin
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            News, Events & Opportunities
          </h1>
          <p className="text-base text-on-dark-green-muted max-w-2xl font-body">
            Stay informed with official announcements, clinical internship opportunities, and pharmacy week events.
          </p>
        </div>
      </section>

      {/* Tabs & Search Toolbar */}
      <section className="bg-mint/60 border-b border-outline py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface p-1 rounded-xl border border-outline shadow-xs w-full sm:w-auto overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap min-h-[38px] ${
                  activeTab === tab
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-body-grey hover:text-dark-green'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-body-grey" />
            <input
              type="text"
              placeholder="Search news & events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
            />
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full flex-1">
        {filteredNews.length === 0 ? (
          <div className="text-center py-20 bg-mint/30 rounded-2xl border border-outline p-8">
            <Newspaper className="w-12 h-12 text-primary mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-bold text-dark-green font-display mb-2">No articles found</h3>
            <p className="text-sm text-body-grey">Try selecting a different category tab or search keyword.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredNews.map((item) => (
              <article key={item.id} className="bg-surface border border-outline rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="h-48 overflow-hidden bg-outline/20">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <div className="flex items-center gap-2 text-xs text-body-grey">
                    <span className="font-semibold text-primary">{item.category}</span>
                    <span>·</span>
                    <span>{item.date}</span>
                    <span>·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-dark-green font-display leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-body-grey font-body line-clamp-3">
                    {item.excerpt}
                  </p>
                  <Link
                    to={`/news/${item.slug}`}
                    className="mt-auto pt-4 text-sm font-bold text-link-blue hover:underline flex items-center gap-1"
                  >
                    <span>Read full article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
