'use client';

import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';

function normalizeUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^(https?:\/\/|mailto:)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function HeroSection({ profile }) {
  const name = profile?.name || 'Jinita Ramchiary';
  const headline =
    profile?.headline || 'Agentic AI Engineer | AI Automation | Data & Reporting';
  const bio =
    profile?.bio ||
    'Designing autonomous multi-agent systems, LLM tool-use pipelines, and RAG workflows—backed by foundational Python & SQL data analysis.';
  const availability =
    profile?.availability || 'Open to Agentic AI & AI Automation Roles';
  const location = profile?.location || 'Guwahati, Assam';
  const stats = profile?.stats?.length
    ? profile.stats
    : [
        { label: 'Prod AI Role', value: 'DocKit Care' },
        { label: 'Core Focus', value: 'Agentic AI' },
        { label: 'Education', value: 'Delhi Univ.' },
      ];
  const social = profile?.socialLinks || {};

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 bg-data-grid">
      <div className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[260px] rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="pointer-events-none absolute top-10 right-1/4 w-[380px] h-[220px] rounded-full bg-cyan-500/15 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {availability}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                {location}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
                {name}
              </h1>
              <p className="text-base sm:text-lg font-semibold bg-gradient-to-r from-cyan-600 via-indigo-600 to-violet-600 dark:from-cyan-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                {headline}
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed pt-1">
                {bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20 hover:opacity-95 transition"
              >
                View Projects
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="/api/resume"
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm glass-card hover:border-cyan-500/50 transition"
              >
                <Download className="w-4 h-4 text-cyan-500" />
                Download Resume
              </a>

              {social.linkedin && (
                <a
                  href={normalizeUrl(social.linkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium glass-card hover:text-cyan-500 hover:border-cyan-500/40 transition"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              )}
              {social.github && (
                <a
                  href={normalizeUrl(social.github)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium glass-card hover:text-cyan-500 hover:border-cyan-500/40 transition"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
              {(profile?.email || social.email) && (
                <a
                  href={
                    (profile?.email || social.email).startsWith('mailto:')
                      ? profile?.email || social.email
                      : `mailto:${profile?.email || social.email}`
                  }
                  aria-label="Email"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium glass-card hover:text-cyan-500 hover:border-cyan-500/40 transition"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email
                </a>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 max-w-lg">
              {stats.slice(0, 3).map((stat, idx) => (
                <div key={idx}>
                  <p className="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[330px]">
              <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-cyan-500/40 via-indigo-500/30 to-violet-500/40 blur-lg opacity-60" />
              <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/70 bg-slate-900 shadow-2xl aspect-[4/4.3]">
                {profile?.profileImage ? (
                  <img
                    src={profile.profileImage}
                    alt={name}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-5xl font-bold text-cyan-400">
                    {name.charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>LangChain • LangGraph • RAG • OCR</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
