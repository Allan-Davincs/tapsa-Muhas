import React, { useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Newspaper, FolderOpen, Users, MessageSquare, LogOut, ShieldAlert } from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Add noindex meta tag dynamically for admin routes
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (metaRobots) {
        metaRobots.setAttribute('content', 'index, follow');
      }
    };
  }, []);

  const handleLogout = () => {
    navigate('/admin/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'News & Events', path: '/admin/news', icon: Newspaper },
    { label: 'Media & Library', path: '/admin/media', icon: FolderOpen },
    { label: 'Members', path: '/admin/members', icon: Users },
    { label: 'Leadership & Feedback', path: '/admin/leadership', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-surface text-on-surface font-body">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-dark-green text-on-dark-green flex flex-col border-r border-outline/30">
        <div className="p-6 border-b border-outline/20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg text-white">Admin Portal</span>
            <span className="text-[10px] text-on-dark-green-muted uppercase">TAPSA MUHAS Management</span>
          </div>
        </div>

        <div className="px-4 py-3 bg-amber-500/20 border-b border-amber-500/30 text-amber-200 text-xs flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 text-amber-400" />
          <span>TODO: /admin is currently unprotected until Supabase Auth is added.</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors min-h-[44px] ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-on-dark-green-muted hover:bg-surface/10 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-outline/20">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-3 bg-surface/10 hover:bg-surface/20 text-on-dark-green-muted hover:text-white rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors min-h-[44px]"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Admin Content Area */}
      <main className="flex-1 flex flex-col bg-mint/20 min-h-screen">
        <div className="p-8 max-w-7xl mx-auto w-full flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
