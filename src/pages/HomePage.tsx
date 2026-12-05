import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, BookOpen, Newspaper, Award, Users, CheckCircle } from 'lucide-react';
import { sampleNews, sampleEvents, sampleLeaders } from '../data/mockData';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section using picture-outside-pharmacy-tapsa.jpg */}
      <section className="relative bg-dark-green text-on-dark-green py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="/images/picture-outside-pharmacy-tapsa.jpg"
            alt="TAPSA MUHAS Faculty"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-dark-green via-dark-green/90 to-dark-green/70 z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/30 border border-outline/40 rounded-full text-xs font-semibold text-on-dark-green-muted w-max">
              <Award className="w-3.5 h-3.5 text-on-dark-green-muted" />
              <span>MUHAS Chapter Official Portal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-white leading-tight">
              TAPSA RISE, TAPSA SHINE
            </h1>
            <p className="text-lg text-on-dark-green-muted font-body leading-relaxed max-w-2xl">
              Empowering future pharmaceutical scientists and clinical leaders at Muhimbili University of Health and Allied Sciences (MUHAS) with knowledge, community, and professional excellence.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/membership"
                className="px-6 py-3.5 text-sm font-bold text-on-primary bg-primary rounded-lg hover:bg-primary-hover transition-colors shadow-md flex items-center gap-2 min-h-[44px]"
              >
                <span>Join TAPSA Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/publication/library"
                className="px-6 py-3.5 text-sm font-bold text-on-dark-green bg-surface/10 hover:bg-surface/20 border border-outline/40 rounded-lg transition-colors flex items-center gap-2 min-h-[44px]"
              >
                <BookOpen className="w-4 h-4" />
                <span>Explore Library</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-surface/10 backdrop-blur-sm border border-outline/30 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
              <h3 className="text-lg font-bold text-white font-display border-b border-outline/20 pb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-on-dark-green-muted" />
                <span>Upcoming Events</span>
              </h3>
              <div className="space-y-4">
                {sampleEvents.slice(0, 2).map((ev) => (
                  <div key={ev.id} className="bg-dark-green/60 p-4 rounded-xl border border-outline/20 flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-on-dark-green-muted">{ev.date} · {ev.time}</span>
                    <h4 className="text-base font-bold text-white">{ev.title}</h4>
                    <p className="text-xs text-on-dark-green-muted">{ev.location}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/news"
                className="text-xs font-bold text-on-dark-green-muted hover:text-white flex items-center gap-1 transition-colors self-end"
              >
                <span>View all events & news</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Ticker Strip */}
      <section className="bg-mint border-y border-outline py-6">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-extrabold text-dark-green font-display">450+</span>
            <span className="text-sm font-medium text-body-grey">Pharmacy Students</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-extrabold text-dark-green font-display">50+</span>
            <span className="text-sm font-medium text-body-grey">Lecture Notes & Guides</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-extrabold text-dark-green font-display">12+</span>
            <span className="text-sm font-medium text-body-grey">Community Outreach Camps</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-extrabold text-dark-green font-display">100%</span>
            <span className="text-sm font-medium text-body-grey">Student Led & Dedicated</span>
          </div>
        </div>
      </section>

      {/* Featured News Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Latest Updates</span>
              <h2 className="text-3xl font-bold text-dark-green font-display mt-1">News & Announcements</h2>
            </div>
            <Link
              to="/news"
              className="text-sm font-semibold text-link-blue hover:underline flex items-center gap-1 w-max"
            >
              <span>View all articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sampleNews.map((item) => (
              <article key={item.id} className="bg-mint/40 border border-outline rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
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
        </div>
      </section>

      {/* Leadership Preview Section */}
      <section className="py-20 bg-mint border-t border-outline">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Chapter Leadership</span>
            <h2 className="text-3xl font-bold text-dark-green font-display">Meet Our Executive Committee</h2>
            <p className="text-body-grey text-sm">
              Dedicated student leaders elected to champion academic welfare, professional development, and unity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {sampleLeaders.map((leader) => (
              <div key={leader.id} className="bg-surface border border-outline rounded-xl p-5 shadow-sm flex flex-col items-center text-center gap-4">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary/40 shadow-inner">
                  <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-bold text-dark-green font-display">{leader.name}</h3>
                  <p className="text-xs font-semibold text-primary">{leader.role}</p>
                  <span className="text-[11px] text-body-grey">{leader.year}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Link
              to="/about/leadership"
              className="px-6 py-3 text-sm font-bold text-on-primary bg-dark-green rounded-lg hover:bg-dark-green/90 transition-colors shadow-sm"
            >
              View Full Leadership Directory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
