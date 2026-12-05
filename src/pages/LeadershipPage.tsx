import React from 'react';
import { Link } from 'react-router-dom';
import { sampleLeaders } from '../data/mockData';
import { Users, ArrowLeft } from 'lucide-react';

export const LeadershipPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 items-center text-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-on-dark-green-muted hover:text-white mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Who We Are</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            Executive Committee
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Chapter Leadership 2026 / 2027
          </h1>
          <p className="text-base text-on-dark-green-muted max-w-2xl font-body">
            Meet the elected student leaders steering TAPSA MUHAS towards academic excellence and professional advocacy.
          </p>
        </div>
      </section>

      {/* Leadership Directory Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleLeaders.map((leader) => (
            <div
              key={leader.id}
              className="bg-mint/40 border border-outline rounded-2xl p-8 shadow-sm flex flex-col items-center text-center gap-6 hover:shadow-md transition-shadow"
            >
              <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-primary/40 shadow-inner">
                <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-dark-green font-display">{leader.name}</h3>
                <span className="px-3 py-1 bg-primary text-on-primary text-xs font-bold rounded-full w-max mx-auto">
                  {leader.role}
                </span>
                <span className="text-sm text-body-grey font-medium mt-1">
                  {leader.year} · Bachelor of Pharmacy
                </span>
              </div>
              <p className="text-xs text-body-grey font-body italic">
                "Committed to serving pharmacy students and uplifting health standards across MUHAS."
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
