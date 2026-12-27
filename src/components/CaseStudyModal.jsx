'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  Wrench,
  X,
} from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  const [showEmbed, setShowEmbed] = useState(false);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                {project.category || 'Case Study'}
              </span>
              <h3 className="text-xl font-bold">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {project.thumbnail && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-80">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {project.metrics?.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-2xl p-4 bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60"
                  >
                    <p className="font-mono text-lg font-bold text-cyan-600 dark:text-cyan-400">
                      {m.value}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {(project.tools || []).map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl p-5 bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-sm flex items-center gap-2 text-rose-500">
                  <Target className="w-4 h-4" />
                  Problem Statement
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-2xl p-5 bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-sm flex items-center gap-2 text-indigo-500">
                  <Database className="w-4 h-4" />
                  Dataset Overview
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.datasetOverview}
                </p>
              </div>
            </div>

            <div className="rounded-2xl p-5 bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 space-y-2">
              <h4 className="font-bold text-sm flex items-center gap-2 text-cyan-500">
                <Wrench className="w-4 h-4" />
                Methodology &amp; Approach
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {project.methodology}
              </p>
            </div>

            {project.keyInsights?.length > 0 && (
              <div className="rounded-2xl p-5 bg-emerald-500/5 border border-emerald-500/20 space-y-3">
                <h4 className="font-bold text-sm flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <Lightbulb className="w-4 h-4" />
                  Key Business Insights
                </h4>
                <ul className="space-y-2">
                  {project.keyInsights.map((insight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.screenshots?.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-bold text-sm">Dashboard &amp; Analysis Screenshots</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.screenshots.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 w-full object-cover"
                    />
                  ))}
                </div>
              </div>
            )}

            {showEmbed && project.liveDashboardUrl && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 h-96">
                <iframe
                  src={project.liveDashboardUrl}
                  title={project.title}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white dark:bg-slate-800 hover:opacity-90 transition"
                >
                  <Github className="w-4 h-4" />
                  View GitHub Repo
                </a>
              )}
              {project.liveDashboardUrl && (
                <>
                  <a
                    href={project.liveDashboardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cyan-600 text-white hover:bg-cyan-500 transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open Live Dashboard
                  </a>
                  <button
                    onClick={() => setShowEmbed((v) => !v)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 hover:border-cyan-500 transition"
                  >
                    {showEmbed ? 'Hide Interactive Embed' : 'Preview Embedded Dashboard'}
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

