import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, Wrench, FolderKanban, Trophy,
  Inbox, Film, Settings, LogOut, Menu, X, ExternalLink
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import usePageMeta from '../../hooks/usePageMeta';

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
  usePageMeta({ title: 'Admin | Zynovate Technologies', robots: 'noindex, nofollow' });
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-zyn-mist text-zyn-ink">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-zyn-blue/15 flex flex-col transition-transform lg:translate-x-0 lg:static ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-zyn-line flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/assets/logo-96.png" alt="Zynovate" className="w-9 h-9 rounded-lg" />
            <div>
              <div className="font-display font-bold text-sm">ZYNOVATE</div>
              <div className="text-[10px] text-zyn-blue uppercase tracking-widest">Admin CMS</div>
            </div>
          </div>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-zyn-body">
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
                    ? 'bg-zyn-cloud text-zyn-blue border border-zyn-blue/35'
                    : 'text-zyn-body hover:bg-zyn-cloud hover:text-zyn-ink'
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-zyn-line space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-zyn-mist hover:bg-zyn-cloud text-xs font-semibold text-zyn-blue"
          >
            View Live Website <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout ({admin?.name})
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-8 border-b border-zyn-line flex items-center justify-between bg-zyn-mist backdrop-blur">
          <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg border border-zyn-line">
            <Menu className="w-5 h-5" />
          </button>
          <div className="text-sm font-medium text-zyn-body">
            Welcome back, <span className="text-zyn-ink font-semibold">{admin?.name}</span>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-zyn-mint text-zyn-green font-semibold">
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
