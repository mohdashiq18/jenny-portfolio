'use client';

import { useEffect, useState } from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import apiClient from '@/lib/apiClient';

const categories = [
  'Agentic AI',
  'Data Visualization',
  'Programming',
  'Tools',
  'Core',
];

const emptyForm = {
  name: '',
  category: 'Agentic AI',
  proficiency: 85,
  order: 0,
};

export default function SkillsManager({ onNotify }) {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadSkills = async () => {
    const res = await apiClient.get('/skills');
    setSkills(res.data);
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiClient.put(`/skills/${editingId}`, form);
        onNotify?.('Skill updated!');
      } else {
        await apiClient.post('/skills', form);
        onNotify?.('Skill added!');
      }
      setForm(emptyForm);
      setEditingId(null);
      loadSkills();
    } catch (err) {
      onNotify?.(err.response?.data?.error || 'Failed to save skill', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiClient.delete(`/skills/${id}`);
      onNotify?.('Skill deleted');
      loadSkills();
    } catch {
      onNotify?.('Failed to delete skill', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Skills Manager</h2>
        <p className="text-xs text-slate-500">
          Add, update, or remove categorized technical skills and proficiency scores.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-card rounded-2xl p-5 grid sm:grid-cols-4 gap-3 items-end"
      >
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500">Skill Name</label>
          <input
            type="text"
            required
            placeholder="e.g. Power BI"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500">Category</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500">
            Proficiency ({form.proficiency}%)
          </label>
          <input
            type="range"
            min="10"
            max="100"
            value={form.proficiency}
            onChange={(e) =>
              setForm({ ...form, proficiency: Number(e.target.value) })
            }
            className="w-full accent-cyan-500"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-cyan-600 text-white hover:bg-cyan-500 transition"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update' : 'Add Skill'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="px-3 py-2 rounded-xl text-xs border border-slate-300 dark:border-slate-700"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {skills.map((skill) => (
          <div
            key={skill._id}
            className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3"
          >
            <div>
              <p className="font-semibold text-sm">{skill.name}</p>
              <p className="text-xs text-slate-500">
                {skill.category} •{' '}
                <span className="font-mono text-cyan-500">{skill.proficiency}%</span>
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setEditingId(skill._id);
                  setForm({
                    name: skill.name,
                    category: skill.category,
                    proficiency: skill.proficiency,
                    order: skill.order || 0,
                  });
                }}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-cyan-500"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(skill._id)}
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

