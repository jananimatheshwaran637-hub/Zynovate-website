import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, Wrench, FolderKanban, Trophy,
  Inbox, Film, Settings, LogOut, Menu, X, ExternalLink
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const MENU = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/achievements', label: 'Students & Stats', icon: Trophy },
  { to: '/admin/courses', label: 'Courses', icon: BookOpen },
  { to: '/admin/services', label: 'Services', icon: Wrench },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
  { to: '/admin/videos', label: 'Promo Videos', icon: Film },
  { to: '/admin/settings', label: 'Website & Media', icon: Settings },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-[#020924] text-white">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-zyn-deep border-r border-zyn-cyan/15 flex flex-col transition-transform lg:translate-x-0 lg:static ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/assets/zynovate-logo.png" alt="Zynovate" className="w-9 h-9 rounded-lg" />
            <div>
              <div className="font-display font-bold text-sm">ZYNOVATE</div>
              <div className="text-[10px] text-zyn-cyan uppercase tracking-widest">Admin CMS</div>
            </div>
          </div>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {MENU.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-zyn-cyan/20 text-zyn-cyan border border-zyn-cyan/35'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-zyn-cyan"
          >
            View Live Website <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-xs font-semibold text-red-300"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout ({admin?.name})
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-8 border-b border-white/10 flex items-center justify-between bg-zyn-navy/60 backdrop-blur">
          <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg border border-white/15">
            <Menu className="w-5 h-5" />
          </button>
          <div className="text-sm font-medium text-slate-300">
            Welcome back, <span className="text-white font-semibold">{admin?.name}</span>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-zyn-green/15 text-zyn-green font-semibold">
            {admin?.role}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
