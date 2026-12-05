import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ShieldAlert, ArrowRight, Home } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('password123');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-mint/50 px-4">
      <div className="max-w-md w-full bg-surface border border-outline rounded-2xl p-8 shadow-lg flex flex-col gap-6">
        <div className="text-center flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-mint flex items-center justify-center text-primary border border-outline">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-dark-green font-display">Admin Portal Login</h2>
          <p className="text-xs text-body-grey">TAPSA MUHAS Management Console</p>
        </div>

        <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-800 text-xs rounded-xl flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>TODO: /admin is currently unprotected until Supabase Auth is added. This is a visual mock login only.</span>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-dark-green">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-dark-green">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-3 bg-primary text-on-primary font-bold text-sm rounded-lg hover:bg-primary-hover transition-colors shadow-md flex items-center justify-center gap-2 min-h-[44px]"
          >
            <span>Access Admin Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-outline text-center">
          <Link to="/" className="text-xs text-link-blue hover:underline inline-flex items-center gap-1.5">
            <Home className="w-3.5 h-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
