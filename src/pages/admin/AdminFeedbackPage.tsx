import React, { useEffect, useState } from 'react';
import { sampleFeedback, sampleLeaders } from '../../data/mockData';
import { MessageSquare, Users, Check, Trash2 } from 'lucide-react';

export const AdminFeedbackPage: React.FC = () => {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');
  }, []);

  const [feedbackList, setFeedbackList] = useState(sampleFeedback);
  const [leaders, setLeaders] = useState(sampleLeaders);

  const markReviewed = (id: string) => {
    setFeedbackList(
      feedbackList.map((f) => (f.id === id ? { ...f, status: 'Reviewed' } : f))
    );
  };

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-bold text-dark-green font-display">Leadership & Anonymous Feedback</h1>
        <p className="text-sm text-body-grey">Review anonymous student suggestions and manage executive leaders directory.</p>
      </div>

      {/* Anonymous Feedback Section */}
      <div className="bg-surface border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-6">
        <h3 className="text-lg font-bold text-dark-green font-display flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          <span>Anonymous Student Feedback ({feedbackList.length})</span>
        </h3>

        <div className="space-y-4">
          {feedbackList.map((fb) => (
            <div key={fb.id} className="bg-mint/30 border border-outline rounded-xl p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-body-grey">
                <span className="font-semibold text-dark-green">{fb.name || 'Anonymous Student'} ({fb.email || 'No email'})</span>
                <span>{fb.date}</span>
              </div>
              <h4 className="font-bold text-dark-green text-base">{fb.subject}</h4>
              <p className="text-sm text-body-grey font-body">{fb.message}</p>
              <div className="pt-3 border-t border-outline/40 flex items-center justify-between">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  fb.status === 'Reviewed' ? 'bg-mint text-dark-green border border-outline' : 'bg-amber-50 text-amber-800'
                }`}>
                  {fb.status}
                </span>
                {fb.status !== 'Reviewed' && (
                  <button
                    onClick={() => markReviewed(fb.id)}
                    className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary-hover transition-colors"
                  >
                    Mark as Reviewed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership Directory Management */}
      <div className="bg-surface border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-6">
        <h3 className="text-lg font-bold text-dark-green font-display flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          <span>Executive Leadership Directory ({leaders.length})</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {leaders.map((lead) => (
            <div key={lead.id} className="bg-mint/30 border border-outline rounded-xl p-4 flex flex-col items-center text-center gap-3">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/40">
                <img src={lead.image} alt={lead.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="font-bold text-dark-green text-sm">{lead.name}</h4>
              <span className="text-xs font-semibold text-primary">{lead.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
