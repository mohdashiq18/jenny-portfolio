'use client';

import { useState } from 'react';
import { BarChart3, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const navLinks = [
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({
  brandName = 'Jenny.Data',
  profileImage = '',
  visibleSections = {
    skills: true,
    projects: true,
    experience: true,
    certifications: true,
    contact: true,
  },
}) {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const activeLinks = navLinks.filter(
    (item) => visibleSections[item.id] !== false
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-slate-800/70 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2.5 font-bold text-lg tracking-tight"
        >
          {profileImage ? (
            <img
              src={profileImage}
              alt={brandName}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-cyan-500/40 shadow-sm"
            />
          ) : (
            <span className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-sm">
              <BarChart3 className="w-4 h-4" />
            </span>
          )}
          <span>
            {brandName}
            <span className="text-cyan-500">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          {activeLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3">
          {activeLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-cyan-500"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

