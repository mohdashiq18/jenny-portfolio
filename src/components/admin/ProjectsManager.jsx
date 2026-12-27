'use client';

import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Edit2,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import apiClient from '@/lib/apiClient';

const emptyForm = {
  title: '',
  category: 'Business Intelligence',
  summary: '',
  toolsText: 'SQL, Power BI',
  thumbnail: '',
  problemStatement: '',
  datasetOverview: '',
  methodology: '',
  keyInsightsText: '',
  metricsText: 'Revenue Lift | +18%\nAccuracy | 94.2%',
  githubUrl: '',
  liveDashboardUrl: '',
  featured: true,
};

export default function ProjectsManager({ onNotify }) {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    const res = await apiClient.get('/projects');
    setProjects(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleThumbUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await apiClient.post('/upload', fd);
      setForm((prev) => ({ ...prev, thumbnail: res.data.url }));
      onNotify?.('Thumbnail uploaded!');
    } catch {
      onNotify?.('Thumbnail upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      category: form.category,
      summary: form.summary,
      tools: form.toolsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      thumbnail: form.thumbnail,
      problemStatement: form.problemStatement,
      datasetOverview: form.datasetOverview,
      methodology: form.methodology,
      keyInsights: form.keyInsightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      metrics: form.metricsText
        .split('\n')
        .map((line) => {
          const [label, value] = line.split('|').map((s) => s?.trim());
          return label && value ? { label, value } : null;
        })
        .filter(Boolean),
      githubUrl: form.githubUrl,
      liveDashboardUrl: form.liveDashboardUrl,
      featured: form.featured,
    };

    try {
      if (editingId) {
        await apiClient.put(`/projects/${editingId}`, payload);
        onNotify?.('Project updated!');
      } else {
        await apiClient.post('/projects', payload);
        onNotify?.('Project created!');
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      onNotify?.(err.response?.data?.error || 'Failed to save project', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiClient.delete(`/projects/${id}`);
      onNotify?.('Project deleted');
      load();
    } catch {
      onNotify?.('Failed to delete project', 'error');
    }
  };

  const moveProject = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setProjects(copy);
    try {
      await apiClient.put('/projects/reorder', {
        orderedIds: copy.map((p) => p._id),
      });
      onNotify?.('Project order updated');
    } catch {
      onNotify?.('Failed to reorder projects', 'error');
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Projects &amp; Case Studies Manager</h2>
        <p className="text-xs text-slate-500">
          Add, edit, delete, upload thumbnails, and reorder case studies.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Project Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            placeholder="Category (e.g. Predictive Modeling)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            placeholder="Tools (comma-separated: SQL, Python, Power BI)"
            value={form.toolsText}
            onChange={(e) => setForm({ ...form, toolsText: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
        </div>

        <input
          type="text"
          required
          placeholder="Short 1-2 line summary for card"
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
        />

        <div className="grid sm:grid-cols-2 gap-3">
          <textarea
            rows={2}
            required
            placeholder="Problem Statement"
            value={form.problemStatement}
            onChange={(e) =>
              setForm({ ...form, problemStatement: e.target.value })
            }
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <textarea
            rows={2}
            required
            placeholder="Dataset Overview"
            value={form.datasetOverview}
            onChange={(e) =>
              setForm({ ...form, datasetOverview: e.target.value })
            }
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
        </div>

        <textarea
          rows={3}
          required
          placeholder="Methodology & Approach"
          value={form.methodology}
          onChange={(e) => setForm({ ...form, methodology: e.target.value })}
          className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
        />

        <div className="grid sm:grid-cols-2 gap-3">
          <textarea
            rows={3}
            placeholder="Key Business Insights (one per line)"
            value={form.keyInsightsText}
            onChange={(e) =>
              setForm({ ...form, keyInsightsText: e.target.value })
            }
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <textarea
            rows={3}
            placeholder="KPI Metrics (Label | Value, one per line)"
            value={form.metricsText}
            onChange={(e) => setForm({ ...form, metricsText: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-3 items-center">
          <input
            type="url"
            placeholder="GitHub Repo URL"
            value={form.githubUrl}
            onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="url"
            placeholder="Live Dashboard URL (optional)"
            value={form.liveDashboardUrl}
            onChange={(e) =>
              setForm({ ...form, liveDashboardUrl: e.target.value })
            }
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Thumbnail URL"
              value={form.thumbnail}
              onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
            />
            <label className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white dark:bg-slate-700 cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? '...' : 'Img'}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleThumbUpload}
              />
            </label>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-cyan-600 text-white hover:bg-cyan-500"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update Project' : 'Create Project'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="px-4 py-2 rounded-xl text-xs border border-slate-300 dark:border-slate-700"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {projects.map((p, idx) => (
          <div
            key={p._id}
            className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="font-bold text-sm truncate">{p.title}</p>
              <p className="text-xs text-slate-500 truncate">
                {p.category} • {(p.tools || []).join(', ')}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => moveProject(idx, -1)}
                disabled={idx === 0}
                title="Move up"
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => moveProject(idx, 1)}
                disabled={idx === projects.length - 1}
                title="Move down"
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  setEditingId(p._id);
                  setForm({
                    title: p.title,
                    category: p.category || '',
                    summary: p.summary,
                    toolsText: (p.tools || []).join(', '),
                    thumbnail: p.thumbnail || '',
                    problemStatement: p.problemStatement,
                    datasetOverview: p.datasetOverview,
                    methodology: p.methodology,
                    keyInsightsText: (p.keyInsights || []).join('\n'),
                    metricsText: (p.metrics || [])
                      .map((m) => `${m.label} | ${m.value}`)
                      .join('\n'),
                    githubUrl: p.githubUrl || '',
                    liveDashboardUrl: p.liveDashboardUrl || '',
                    featured: Boolean(p.featured),
                  });
                }}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-cyan-500"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(p._id)}
                className="p-2 rounded-lg hover:bg-rose-500/10 text-rose-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

