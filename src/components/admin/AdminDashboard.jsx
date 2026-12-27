'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  Inbox,
  LogOut,
  Moon,
  Sun,
  UserCircle,
  Wrench,
} from 'lucide-react';
import apiClient from '@/lib/apiClient';
import { useTheme } from '@/components/ThemeProvider';
import AdminLogin from './AdminLogin';
import ProfileManager from './ProfileManager';
import ProjectsManager from './ProjectsManager';
import SkillsManager from './SkillsManager';
import ExperienceManager from './ExperienceManager';
import CertificationsManager from './CertificationsManager';
import MessagesInbox from './MessagesInbox';

const tabs = [
  { id: 'profile', label: 'Profile & Resume', icon: UserCircle },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'messages', label: 'Inbox', icon: Inbox },
];

export default function AdminDashboard() {
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const [unreadCount, setUnreadCount] = useState(0);
  const [toast, setToast] = useState(null);

  const notify = (text, type = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    apiClient
      .get('/auth/me')
      .then((res) => {
        setUser(res.data.user);
        apiClient
          .get('/messages')
          .then((mRes) =>
            setUnreadCount(mRes.data.filter((m) => !m.read).length)
          )
          .catch(() => {});
      })
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  const handleLogout = async () => {
    await apiClient.post('/auth/logout').catch(() => {});
    localStorage.removeItem('admin_token');
    setUser(null);
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <AdminLogin onSuccess={(u) => setUser(u)} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
              <BarChart3 className="w-4 h-4" />
            </span>
            <div>
              <p className="font-bold text-sm">Portfolio Admin CMS</p>
              <p className="text-[11px] text-slate-500">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 hover:border-cyan-500 transition"
            >
              View Site
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1 grid lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3">
          <nav className="glass-card rounded-2xl p-2 space-y-1 sticky top-24">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </span>
                  {tab.id === 'messages' && unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-500 text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="lg:col-span-9">
          {activeTab === 'profile' && <ProfileManager onNotify={notify} />}
          {activeTab === 'projects' && <ProjectsManager onNotify={notify} />}
          {activeTab === 'skills' && <SkillsManager onNotify={notify} />}
          {activeTab === 'experience' && <ExperienceManager onNotify={notify} />}
          {activeTab === 'certifications' && (
            <CertificationsManager onNotify={notify} />
          )}
          {activeTab === 'messages' && (
            <MessagesInbox
              onNotify={notify}
              onUnreadChange={setUnreadCount}
            />
          )}
        </main>
      </div>

      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl shadow-xl text-xs font-semibold border ${
            toast.type === 'error'
              ? 'bg-rose-950 text-rose-100 border-rose-500/40'
              : 'bg-emerald-950 text-emerald-100 border-emerald-500/40'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {toast.text}
        </div>
      )}
    </div>
  );
}

