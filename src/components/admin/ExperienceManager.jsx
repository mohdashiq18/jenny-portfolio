'use client';

import { useEffect, useState } from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import apiClient from '@/lib/apiClient';

const emptyForm = {
  title: '',
  organization: '',
  type: 'work',
  location: '',
  startDate: '',
  endDate: 'Present',
  current: false,
  description: '',
  highlightsText: '',
};

export default function ExperienceManager({ onNotify }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    const res = await apiClient.get('/experiences');
    setItems(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      organization: form.organization,
      type: form.type,
      location: form.location,
      startDate: form.startDate,
      endDate: form.current ? 'Present' : form.endDate,
      current: form.current,
      description: form.description,
      highlights: form.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await apiClient.put(`/experiences/${editingId}`, payload);
        onNotify?.('Experience updated!');
      } else {
        await apiClient.post('/experiences', payload);
        onNotify?.('Experience added!');
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      onNotify?.(err.response?.data?.error || 'Failed to save experience', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiClient.delete(`/experiences/${id}`);
      onNotify?.('Entry deleted');
      load();
    } catch {
      onNotify?.('Failed to delete entry', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Experience &amp; Education Manager</h2>
        <p className="text-xs text-slate-500">
          Manage work history, internships, and academic degrees.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Role / Degree Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Organization / University"
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          >
            <option value="work">Full-Time Work</option>
            <option value="internship">Internship</option>
            <option value="education">Education</option>
          </select>
        </div>

        <div className="grid sm:grid-cols-4 gap-3 items-center">
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Start Date (e.g. Jan 2023)"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            disabled={form.current}
            placeholder="End Date"
            value={form.current ? 'Present' : form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm disabled:opacity-50"
          />
          <label className="inline-flex items-center gap-2 text-xs font-medium">
            <input
              type="checkbox"
              checked={form.current}
              onChange={(e) => setForm({ ...form, current: e.target.checked })}
            />
            Currently here
          </label>
        </div>

        <textarea
          rows={2}
          placeholder="Brief description..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
        />

        <textarea
          rows={2}
          placeholder="Key highlights (one per line)..."
          value={form.highlightsText}
          onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
          className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-cyan-600 text-white hover:bg-cyan-500"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update Entry' : 'Add Entry'}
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
        {items.map((item) => (
          <div
            key={item._id}
            className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-bold text-sm">
                {item.title}{' '}
                <span className="font-normal text-cyan-500">
                  @ {item.organization}
                </span>
              </p>
              <p className="text-xs text-slate-500">
                {item.type} • {item.startDate} — {item.current ? 'Present' : item.endDate}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setEditingId(item._id);
                  setForm({
                    title: item.title,
                    organization: item.organization,
                    type: item.type,
                    location: item.location || '',
                    startDate: item.startDate,
                    endDate: item.endDate || 'Present',
                    current: Boolean(item.current),
                    description: item.description || '',
                    highlightsText: (item.highlights || []).join('\n'),
                  });
                }}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-cyan-500"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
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

