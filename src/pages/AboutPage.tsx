import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Compass, BookOpen, Users, ArrowRight, ShieldCheck, Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Page Header with Photo */}
      <section className="relative bg-dark-green text-on-dark-green py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="/images/picture-outside-pharmacy-tapsa.jpg" alt="MUHAS Campus" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-dark-green via-dark-green/90 to-dark-green/80 z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 flex flex-col gap-4 text-center items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            Who We Are
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white">
            Tanzania Pharmaceutical Students' Association
          </h1>
          <p className="text-lg text-on-dark-green-muted max-w-3xl font-body">
            MUHAS Chapter (Dar es Salaam) — The premier professional home for future pharmacists dedicated to academic rigor and community healthcare transformation.
          </p>
        </div>
      </section>

      {/* Sticky Section Nav */}
      <div className="sticky top-[69px] z-30 bg-mint border-b border-outline shadow-xs">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-8 overflow-x-auto py-3 text-sm font-semibold text-dark-green">
          <a href="#story" className="hover:text-primary whitespace-nowrap">Our Story</a>
          <a href="#vision-mission" className="hover:text-primary whitespace-nowrap">Vision & Mission</a>
          <a href="#objectives" className="hover:text-primary whitespace-nowrap">Objectives</a>
          <a href="#values" className="hover:text-primary whitespace-nowrap">Core Values</a>
          <Link to="/about/leadership" className="hover:text-primary whitespace-nowrap">Leadership</Link>
          <Link to="/about/constitution" className="hover:text-primary whitespace-nowrap">Constitution</Link>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-6 py-16 flex flex-col gap-16">
        {/* Our Story */}
        <section id="story" className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-mint border border-outline flex items-center justify-center text-primary font-bold">
              01
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-dark-green font-display">Our Story</h2>
          </div>
          <div className="bg-mint/40 border border-outline rounded-xl p-8 text-body-grey font-body leading-relaxed space-y-4">
            <p>
              [TAPSA MUHAS Chapter was established under the umbrella of the Tanzania Pharmaceutical Students' Association to unite Bachelor of Pharmacy students at Muhimbili University of Health and Allied Sciences. We serve as a dynamic bridge between classroom learning and clinical practice across Dar es Salaam and Tanzania.]
            </p>
            <p>
              [Through annual health camps, scientific symposiums, publication of academic notes, and inter-professional collaborations, our members cultivate leadership and unwavering ethical standards in pharmaceutical care.]
            </p>
          </div>
        </section>

        {/* Vision & Mission */}
        <section id="vision-mission" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-surface border border-outline rounded-xl p-8 shadow-sm flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-mint flex items-center justify-center text-primary">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-dark-green font-display">Our Vision</h3>
            <p className="text-body-grey font-body leading-relaxed">
              "To be the leading student association that shapes confident, ethical and innovative pharmacists ready to transform healthcare in Tanzania and beyond."
            </p>
          </div>

          <div className="bg-surface border border-outline rounded-xl p-8 shadow-sm flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-mint flex items-center justify-center text-primary">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-dark-green font-display">Our Mission</h3>
            <p className="text-body-grey font-body leading-relaxed">
              [To foster academic excellence, promote pharmaceutical research, advocate for rational drug use, and empower pharmacy students through holistic professional development and community engagement.]
            </p>
          </div>
        </section>

        {/* Objectives */}
        <section id="objectives" className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-mint border border-outline flex items-center justify-center text-primary font-bold">
              03
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-dark-green font-display">Key Objectives</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              '[To promote high academic standards and mutual assistance among pharmacy students at MUHAS.]',
              '[To organize professional workshops, pharmacy week exhibitions, and clinical mentorship programs.]',
              '[To conduct community health outreach campaigns and public education on medication safety.]',
              '[To collaborate with national and international health bodies, including the Pharmaceutical Society of Tanzania (PST) and IPSF.]'
            ].map((obj, idx) => (
              <div key={idx} className="bg-surface border border-outline rounded-xl p-6 flex items-start gap-3 shadow-sm">
                <span className="w-6 h-6 rounded-full bg-mint text-primary font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-sm text-body-grey font-body leading-relaxed">{obj}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values */}
        <section id="values" className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-mint border border-outline flex items-center justify-center text-primary font-bold">
              04
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-dark-green font-display">Core Values</h2>
          </div>
          <div className="bg-mint/40 border border-outline rounded-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold text-dark-green font-display">1. Professional Integrity</h3>
              <p className="text-xs text-body-grey font-body">[Adhering strictly to pharmaceutical ethics and patient confidentiality.]</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold text-dark-green font-display">2. Academic Excellence</h3>
              <p className="text-xs text-body-grey font-body">[Pursuing rigorous scientific understanding and continuous pharmacy education.]</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold text-dark-green font-display">3. Community Service</h3>
              <p className="text-xs text-body-grey font-body">[Dedicated to improving health outcomes and medicine accessibility for all Tanzanians.]</p>
            </div>
          </div>
        </section>

        {/* Links to Leadership and Constitution */}
        <section className="border-t border-outline pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold text-dark-green font-display">Explore Further</h3>
            <p className="text-sm text-body-grey font-body">Learn about our executive leaders or read our governing rules.</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/about/leadership"
              className="px-5 py-2.5 bg-primary text-on-primary rounded-lg text-sm font-bold hover:bg-primary-hover transition-colors shadow-sm"
            >
              Leadership Directory
            </Link>
            <Link
              to="/about/constitution"
              className="px-5 py-2.5 bg-mint text-dark-green border border-outline rounded-lg text-sm font-bold hover:bg-mint/80 transition-colors shadow-sm"
            >
              Read Constitution
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
