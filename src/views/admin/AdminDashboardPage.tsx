import React from 'react';
import Link from 'next/link';
import { Users, Newspaper, FolderOpen, MessageSquare, ArrowUpRight, CheckCircle, Clock } from 'lucide-react';
import { sampleMembers, sampleNews, sampleResources, sampleFeedback } from '../../data/mockData';

export const AdminDashboardPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-dark-green font-display">Dashboard Overview</h1>
        <p className="text-sm text-body-grey">Welcome back, Administrator. Here is a summary of chapter portal activities.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between text-body-grey">
            <span className="text-xs font-bold uppercase tracking-wider">Total Members</span>
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-extrabold text-dark-green font-display">{sampleMembers.length}</div>
          <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +12% this month
          </span>
        </div>

        <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between text-body-grey">
            <span className="text-xs font-bold uppercase tracking-wider">Published Articles</span>
            <Newspaper className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-extrabold text-dark-green font-display">{sampleNews.length}</div>
          <span className="text-xs text-body-grey">Active in bulletin</span>
        </div>

        <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between text-body-grey">
            <span className="text-xs font-bold uppercase tracking-wider">Library Resources</span>
            <FolderOpen className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-extrabold text-dark-green font-display">{sampleResources.length}</div>
          <span className="text-xs text-body-grey">Notes & Past Papers</span>
        </div>

        <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between text-body-grey">
            <span className="text-xs font-bold uppercase tracking-wider">Feedback / Inquiries</span>
            <MessageSquare className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-extrabold text-dark-green font-display">{sampleFeedback.length}</div>
          <span className="text-xs text-amber-600 font-semibold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> 1 unread item
          </span>
        </div>
      </div>

      {/* Recent Members & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-outline pb-3">
            <h3 className="text-base font-bold text-dark-green font-display">Recent Members</h3>
            <Link href="/console-x/members" className="text-xs font-bold text-link-blue hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            {sampleMembers.map((m) => (
              <div key={m.id} className="flex items-center justify-between p-3 bg-mint/30 rounded-xl border border-outline/50">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-dark-green">{m.fullName}</span>
                  <span className="text-xs text-body-grey">{m.regNumber} · {m.yearOfStudy}</span>
                </div>
                <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full ${
                  m.paymentStatus === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {m.paymentStatus}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-outline pb-3">
            <h3 className="text-base font-bold text-dark-green font-display">Student Feedback & Inquiries</h3>
            <Link href="/console-x/leadership" className="text-xs font-bold text-link-blue hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            {sampleFeedback.map((f) => (
              <div key={f.id} className="p-4 bg-mint/30 rounded-xl border border-outline/50 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-dark-green">{f.name} ({f.email})</span>
                  <span className="text-xs text-body-grey">{f.date}</span>
                </div>
                <h4 className="text-xs font-bold text-primary">{f.subject}</h4>
                <p className="text-xs text-body-grey line-clamp-2">{f.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
