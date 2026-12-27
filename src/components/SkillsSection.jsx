'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart2, Bot, Code2, Cpu, Layers, PieChart, Wrench } from 'lucide-react';

const categoryMeta = {
  'Agentic AI': {
    icon: Bot,
    color: 'text-violet-500',
    badge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
  },
  'Data Visualization': {
    icon: PieChart,
    color: 'text-cyan-500',
    badge: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
  },
  Programming: {
    icon: Code2,
    color: 'text-indigo-500',
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
  },
  Tools: {
    icon: Wrench,
    color: 'text-emerald-500',
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  },
  Core: {
    icon: Cpu,
    color: 'text-amber-500',
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  },
};

export default function SkillsSection({ skills = [], aboutExtended }) {
  const [viewMode, setViewMode] = useState('bars');

  const grouped = useMemo(() => {
    const map = {};
    for (const skill of skills) {
      const cat = skill.category || 'Core';
      if (!map[cat]) map[cat] = [];
      map[cat].push(skill);
    }
    return map;
  }, [skills]);

  const entries = useMemo(() => Object.entries(grouped), [grouped]);
  const primaryEntry = useMemo(
    () => entries.find(([cat]) => cat === 'Agentic AI') || entries[0],
    [entries]
  );
  const secondaryEntries = useMemo(
    () => entries.filter(([cat]) => cat !== primaryEntry?.[0]),
    [entries, primaryEntry]
  );

  const chartData = useMemo(
    () =>
      skills.slice(0, 10).map((s) => ({
        name: s.name,
        proficiency: s.proficiency,
        category: s.category,
      })),
    [skills]
  );

  return (
    <section id="skills" className="py-14 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              About &amp; Technical Stack
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Skills &amp; Proficiency
            </h2>
            {aboutExtended && (
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {aboutExtended}
              </p>
            )}
          </div>

          <div className="inline-flex p-1 rounded-xl glass-card self-start shrink-0">
            {[
              { id: 'bars', label: 'Skill Matrix', icon: Layers },
              { id: 'radar', label: 'Radar', icon: PieChart },
              { id: 'bar', label: 'Bar Chart', icon: BarChart2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setViewMode(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    active
                      ? 'bg-cyan-500 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-cyan-500'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {skills.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-500">
            No skills added yet.
          </div>
        ) : viewMode === 'bars' ? (
          <div className="space-y-5">
            {primaryEntry && (() => {
              const [category, items] = primaryEntry;
              const meta = categoryMeta[category] || categoryMeta.Core;
              const Icon = meta.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="glass-card rounded-2xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                        <Icon className={`w-4 h-4 ${meta.color}`} />
                      </span>
                      <h3 className="font-bold text-sm sm:text-base">{category}</h3>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${meta.badge}`}>
                      Primary Stack • {items.length}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {items.map((skill) => (
                      <div
                        key={skill._id || skill.name}
                        className="rounded-xl p-3 bg-slate-100/70 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                          <span className="font-medium truncate">{skill.name}</span>
                          <span className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400 shrink-0">
                            {skill.proficiency}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700/70 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.proficiency}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-500 to-indigo-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })()}

            {secondaryEntries.length > 0 && (
              <div className="grid md:grid-cols-3 gap-4">
                {secondaryEntries.map(([category, items], idx) => {
                  const meta = categoryMeta[category] || categoryMeta.Core;
                  const Icon = meta.icon;
                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="glass-card rounded-2xl p-5 space-y-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                          <Icon className={`w-4 h-4 ${meta.color}`} />
                        </span>
                        <h3 className="font-bold text-sm">{category}</h3>
                      </div>

                      <div className="space-y-3">
                        {items.map((skill) => (
                          <div key={skill._id || skill.name} className="space-y-1">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-medium truncate">{skill.name}</span>
                              <span className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400 shrink-0">
                                {skill.proficiency}%
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.proficiency}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: 'easeOut' }}
                                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-5 sm:p-6">
            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                {viewMode === 'radar' ? (
                  <RadarChart data={chartData}>
                    <PolarGrid stroke="#64748b" strokeOpacity={0.25} />
                    <PolarAngleAxis
                      dataKey="name"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 100]}
                      tick={{ fill: '#64748b', fontSize: 10 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#1e293b',
                        borderRadius: '12px',
                        color: '#f8fafc',
                      }}
                    />
                    <Radar
                      name="Proficiency"
                      dataKey="proficiency"
                      stroke="#06b6d4"
                      fill="#06b6d4"
                      fillOpacity={0.35}
                    />
                  </RadarChart>
                ) : (
                  <BarChart
                    data={chartData}
                    margin={{ top: 10, right: 20, left: 0, bottom: 30 }}
                  >
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      interval={0}
                      angle={-20}
                      textAnchor="end"
                    />
                    <YAxis domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#1e293b',
                        borderRadius: '12px',
                        color: '#f8fafc',
                      }}
                    />
                    <Bar
                      dataKey="proficiency"
                      fill="#06b6d4"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
