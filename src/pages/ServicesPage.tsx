import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Printer, BookOpen, Users, Award, ShieldCheck, ArrowRight } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 items-center text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            Student Support & Chapter Services
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            What TAPSA Offers You
          </h1>
          <p className="text-base text-on-dark-green-muted max-w-2xl font-body">
            From academic stationery and lecture notes printing to mentorship and clinical placements, we empower your journey at MUHAS.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-mint/40 border border-outline rounded-xl p-8 shadow-sm flex flex-col gap-6">
            <div className="w-14 h-14 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-md">
              <Printer className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-dark-green font-display">Stationery & Printing Services</h3>
            <p className="text-sm text-body-grey font-body leading-relaxed">
              Affordable high-speed printing, binding, photocopying of lecture slides, practical manuals, and past papers right on campus.
            </p>
            <Link
              to="/contact"
              className="mt-auto text-sm font-bold text-link-blue hover:underline flex items-center gap-1"
            >
              <span>Inquire pricing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-mint/40 border border-outline rounded-xl p-8 shadow-sm flex flex-col gap-6">
            <div className="w-14 h-14 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-md">
              <BookOpen className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-dark-green font-display">Academic Mentorship & Notes</h3>
            <p className="text-sm text-body-grey font-body leading-relaxed">
              Peer-to-peer tutoring sessions, pharmacology review circles, and curated digital resource banks for all BPharm years.
            </p>
            <Link
              to="/publication/library"
              className="mt-auto text-sm font-bold text-link-blue hover:underline flex items-center gap-1"
            >
              <span>Browse library</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-mint/40 border border-outline rounded-xl p-8 shadow-sm flex flex-col gap-6">
            <div className="w-14 h-14 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-md">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-dark-green font-display">Clinical Placement & Career Guidance</h3>
            <p className="text-sm text-body-grey font-body leading-relaxed">
              Connecting students with hospital pharmacy attachments, industrial internships at pharmaceutical plants, and alumni career mentorship.
            </p>
            <Link
              to="/contact"
              className="mt-auto text-sm font-bold text-link-blue hover:underline flex items-center gap-1"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
