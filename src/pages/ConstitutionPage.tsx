import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Download, FileText } from 'lucide-react';

export const ConstitutionPage: React.FC = () => {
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
            Governing Document
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            TAPSA MUHAS Constitution
          </h1>
          <p className="text-base text-on-dark-green-muted max-w-2xl font-body">
            The fundamental supreme law governing the operations, membership, executive elections, and duties of the Tanzania Pharmaceutical Students' Association - MUHAS Chapter.
          </p>
        </div>
      </section>

      {/* Constitution Content */}
      <section className="py-16 max-w-4xl mx-auto px-6 w-full flex flex-col gap-10">
        <div className="bg-mint/40 border border-outline rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-dark-green font-display">Official Constitution PDF</h3>
              <p className="text-xs text-body-grey">Download the complete signed PDF document for offline reference.</p>
            </div>
          </div>
          <Link
            to="/publication/library"
            className="px-4 py-2.5 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover transition-colors shadow-sm flex items-center gap-2 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF (1.8 MB)</span>
          </Link>
        </div>

        <div className="space-y-8 text-body-grey font-body leading-relaxed">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-dark-green font-display border-b border-outline pb-2">
              Article I: Name & Headquarters
            </h3>
            <p>
              1.1 The association shall be known as the **Tanzania Pharmaceutical Students' Association - MUHAS Chapter** (hereinafter referred to as "TAPSA MUHAS").
            </p>
            <p>
              1.2 The headquarters of the Chapter shall be at the Muhimbili University of Health and Allied Sciences (MUHAS) campus in Dar es Salaam, Tanzania.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-dark-green font-display border-b border-outline pb-2">
              Article II: Aims & Objectives
            </h3>
            <p>
              2.1 To unite all Bachelor of Pharmacy students at MUHAS under one professional umbrella.
            </p>
            <p>
              2.2 To promote high standards of academic performance, professional ethics, and pharmacy practice.
            </p>
            <p>
              2.3 To organize academic seminars, industrial visits, health screening camps, and sports events.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-dark-green font-display border-b border-outline pb-2">
              Article III: Membership & Annual Dues
            </h3>
            <p>
              3.1 Full membership shall be open to any registered student pursuing a Bachelor of Pharmacy degree at MUHAS upon payment of annual subscription fees (TSHS 5,000 per year).
            </p>
            <p>
              3.2 Honorary membership may be conferred upon faculty members and distinguished pharmacists.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-dark-green font-display border-b border-outline pb-2">
              Article IV: Executive Committee & Elections
            </h3>
            <p>
              4.1 The executive leadership shall consist of the Chairperson, Vice Chairperson, General Secretary, Treasurer, and Publication Secretary.
            </p>
            <p>
              4.2 Elections shall be held annually through a democratic secret ballot overseen by an independent electoral committee.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
