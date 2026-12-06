"use client";

import React, { useState } from 'react';
import { sampleFeedback, sampleLeaders } from '../../data/mockData';
import { MessageSquare, Check, Trash2, Users } from 'lucide-react';
import { FeedbackItem } from '../../types';

export const AdminLeadershipFeedbackPage: React.FC = () => {
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>(sampleFeedback);

  const markReviewed = (id: string) => {
    setFeedbackList(
      feedbackList.map((f) => (f.id === id ? { ...f, status: 'Reviewed' } : f))
    );
  };

  const deleteFeedback = (id: string) => {
    setFeedbackList(feedbackList.filter((f) => f.id !== id));
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-dark-green font-display">Leadership & Student Feedback</h1>
        <p className="text-sm text-body-grey">Review anonymous student suggestions and manage leadership profiles.</p>
      </div>

      <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-6">
        <h3 className="text-lg font-bold text-dark-green font-display border-b border-outline pb-3">
          Student Feedback & Inquiries ({feedbackList.length})
        </h3>

        {feedbackList.length === 0 ? (
          <p className="text-sm text-body-grey py-8 text-center">No feedback submissions at this moment.</p>
        ) : (
          <div className="space-y-4">
            {feedbackList.map((f) => (
              <div key={f.id} className="p-5 bg-mint/30 border border-outline/70 rounded-xl flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-dark-green text-sm">{f.name}</span>
                    <span className="text-xs text-body-grey">({f.email})</span>
                  </div>
                  <span className="text-xs text-body-grey">{f.date}</span>
                </div>
                <h4 className="text-sm font-bold text-primary">{f.subject}</h4>
                <p className="text-sm text-on-surface font-body">{f.message}</p>
                <div className="pt-2 border-t border-outline/40 flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                    f.status === 'Reviewed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {f.status}
                  </span>
                  <div className="flex items-center gap-2">
                    {f.status !== 'Reviewed' && (
                      <button
                        onClick={() => markReviewed(f.id)}
                        className="px-3 py-1.5 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Mark Reviewed</span>
                      </button>
                    )}
                    <button
                      onClick={() => deleteFeedback(f.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Feedback"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-6">
        <h3 className="text-lg font-bold text-dark-green font-display border-b border-outline pb-3">
          Executive Leadership Summary ({sampleLeaders.length} active leaders)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {sampleLeaders.map((l) => (
            <div key={l.id} className="p-4 bg-mint/30 border border-outline/50 rounded-xl flex items-center gap-3">
              <img src={l.image} alt={l.name} className="w-12 h-12 rounded-full object-cover border border-primary/30" />
              <div>
                <h4 className="text-sm font-bold text-dark-green">{l.name}</h4>
                <p className="text-xs font-semibold text-primary">{l.role}</p>
                <span className="text-[10px] text-body-grey">{l.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
