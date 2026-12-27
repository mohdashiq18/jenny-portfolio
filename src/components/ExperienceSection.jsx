'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Sparkles } from 'lucide-react';

const typeBadge = {
  work: {
    label: 'Full-Time',
    icon: Briefcase,
    style: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
  },
  internship: {
    label: 'Internship',
    icon: Sparkles,
    style: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
  },
  education: {
    label: 'Education',
    icon: GraduationCap,
    style: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  },
};

export default function ExperienceSection({ experiences = [] }) {
  return (
    <section id="experience" className="py-14 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Career &amp; Academic Path
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Experience &amp; Education
          </h2>
        </div>

        {experiences.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500">
            No experience entries added yet.
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
            {experiences.map((item, idx) => {
              const badge = typeBadge[item.type] || typeBadge.work;
              const Icon = badge.icon;
              return (
                <motion.div
                  key={item._id || idx}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="relative glass-card rounded-2xl p-6 space-y-3"
                >
                  <span className="absolute -left-[25px] sm:-left-[29px] top-7 w-4 h-4 rounded-full bg-cyan-500 ring-4 ring-slate-50 dark:ring-slate-950" />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${badge.style}`}
                      >
                        <Icon className="w-3 h-3" />
                        {badge.label}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.startDate} — {item.current ? 'Present' : item.endDate}
                      </span>
                    </div>
                  </div>

                  {item.location && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </p>
                  )}

                  {item.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.highlights?.length > 0 && (
                    <ul className="space-y-1.5 pt-1 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                      {item.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

