'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  ExternalLink,
  Github,
  Sparkles,
  Workflow,
} from 'lucide-react';
import CaseStudyModal from './CaseStudyModal';

const defaultTags = [
  'All',
  'Agentic AI',
  'LangGraph',
  'Python',
  'Workflow Automation',
  'Voice-to-Text',
  'OCR',
];

const hiddenFilterTags = new Set([
  'sql',
  'power bi',
  'tableau',
  'scikit-learn',
  'dax',
  'postgresql',
  'excel',
  'prompt engineering',
]);

export default function ProjectsSection({ projects = [] }) {
  const [selectedTag, setSelectedTag] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const tags = useMemo(() => {
    const set = new Set(defaultTags);
    projects.forEach((p) =>
      (p.tools || []).forEach((t) => {
        if (!hiddenFilterTags.has(t.toLowerCase())) {
          set.add(t);
        }
      })
    );
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedTag === 'All') return projects;
    return projects.filter((p) =>
      (p.tools || []).some(
        (t) => t.toLowerCase() === selectedTag.toLowerCase()
      )
    );
  }, [projects, selectedTag]);

  return (
    <section
      id="projects"
      className="py-14 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Featured Case Studies
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Agentic AI &amp; Automation Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                  selectedTag === tag
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-sm'
                    : 'glass-card text-slate-600 dark:text-slate-300 hover:border-cyan-500/50'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500">
            No projects match &ldquo;{selectedTag}&rdquo;.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((project, idx) => {
              const isAutomation = (project.category || '')
                .toLowerCase()
                .includes('automation');
              const CategoryIcon = isAutomation ? Workflow : Bot;

              return (
                <motion.article
                  key={project._id || project.slug}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  onClick={() => setActiveProject(project)}
                  className="group cursor-pointer glass-card rounded-2xl overflow-hidden hover:border-cyan-500/60 transition-all duration-200 flex flex-col justify-between shadow-sm hover:shadow-lg"
                >
                  <div>
                    {project.thumbnail ? (
                      <div className="relative h-36 overflow-hidden border-b border-slate-200/70 dark:border-slate-800">
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-950/75 text-cyan-300 backdrop-blur-md">
                          {project.category || 'Agentic AI'}
                        </span>
                      </div>
                    ) : (
                      <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500" />
                    )}

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold ${
                            isAutomation
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                              : 'bg-violet-500/10 text-violet-600 dark:text-violet-400'
                          }`}
                        >
                          <CategoryIcon className="w-3 h-3" />
                          {project.category || 'Agentic AI'}
                        </span>

                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-500 transition-colors shrink-0" />
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-base font-bold leading-snug group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      {project.metrics?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.metrics.slice(0, 2).map((m, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/90 dark:bg-slate-800/70 text-[11px]"
                            >
                              <Sparkles className="w-2.5 h-2.5 text-cyan-500" />
                              <span className="text-slate-500 dark:text-slate-400">
                                {m.label}:
                              </span>
                              <span className="font-mono font-semibold text-slate-800 dark:text-slate-100">
                                {m.value}
                              </span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3 flex items-center justify-between gap-2 border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/40">
                    <div className="flex flex-wrap gap-1">
                      {(project.tools || []).slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center gap-1 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub Repo"
                          className="p-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-500 hover:text-cyan-500 transition"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.liveDashboardUrl && (
                        <a
                          href={project.liveDashboardUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Live Demo"
                          className="p-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-500 hover:text-cyan-500 transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {activeProject && (
        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
