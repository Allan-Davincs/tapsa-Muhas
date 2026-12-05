import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Download, FileText, Filter, BookOpen, ExternalLink, Check } from 'lucide-react';
import { sampleResources } from '../data/mockData';

export const LibraryPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  const categories = ['All', 'Lecture Notes', 'Textbooks', 'Past Papers', 'Constitution & Guides'];
  const years = ['All', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'All Years'];

  const filteredResources = useMemo(() => {
    return sampleResources.filter((res) => {
      const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            res.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || res.category === selectedCategory;
      const matchesYear = selectedYear === 'All' || res.yearOfStudy === selectedYear;
      return matchesSearch && matchesCategory && matchesYear;
    });
  }, [searchQuery, selectedCategory, selectedYear]);

  const handleDownload = (id: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      setDownloadedIds((prev) => [...prev, id]);
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 items-center text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            Digital Repository
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Library & Academic Resources
          </h1>
          <p className="text-base text-on-dark-green-muted max-w-2xl font-body">
            Access faculty lecture notes, textbooks, past examination papers, and official study guides curated for MUHAS pharmacy students.
          </p>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="bg-mint/60 border-b border-outline py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-body-grey" />
            <input
              type="text"
              placeholder="Search notes, textbooks, past papers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-surface border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2.5 bg-surface border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-3 py-2.5 bg-surface border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
            >
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Resource List / Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full flex-1">
        {filteredResources.length === 0 ? (
          <div className="text-center py-20 bg-mint/30 rounded-2xl border border-outline p-8">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-bold text-dark-green font-display mb-2">No resources found</h3>
            <p className="text-sm text-body-grey">Try adjusting your search query or filter options.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredResources.map((res) => {
              const isDownloaded = downloadedIds.includes(res.id);
              const isDownloading = downloadingId === res.id;

              return (
                <div
                  key={res.id}
                  className="bg-surface border border-outline rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs text-body-grey">
                      <span className="font-semibold text-primary px-2.5 py-0.5 bg-mint rounded-md">
                        {res.category}
                      </span>
                      <span>{res.yearOfStudy} · {res.fileSize} ({res.fileType})</span>
                    </div>
                    <Link to={`/publication/library/${res.id}`} className="hover:text-primary transition-colors">
                      <h3 className="text-lg font-bold text-dark-green font-display leading-snug">
                        {res.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-body-grey font-body line-clamp-2">
                      {res.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline/60 flex items-center justify-between">
                    <span className="text-xs text-body-grey">
                      {res.downloadsCount + (isDownloaded ? 1 : 0)} downloads · Uploaded {res.uploadedAt}
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/publication/library/${res.id}`}
                        className="px-3 py-2 bg-mint text-dark-green rounded-lg text-xs font-bold hover:bg-mint/80 transition-colors"
                      >
                        Details
                      </Link>
                      <button
                        onClick={() => handleDownload(res.id)}
                        disabled={isDownloading}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 min-h-[38px] ${
                          isDownloaded
                            ? 'bg-primary text-on-primary'
                            : 'bg-primary text-on-primary hover:bg-primary-hover'
                        }`}
                      >
                        {isDownloading ? (
                          <span>Downloading...</span>
                        ) : isDownloaded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Downloaded</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
