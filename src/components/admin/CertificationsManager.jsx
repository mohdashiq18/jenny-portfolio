'use client';

import { useEffect, useState } from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import apiClient from '@/lib/apiClient';

const emptyForm = {
  title: '',
  issuer: '',
  issueDate: '',
  credentialId: '',
  credentialUrl: '',
};

export default function CertificationsManager({ onNotify }) {
  const [certs, setCerts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    const res = await apiClient.get('/certifications');
    setCerts(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiClient.put(`/certifications/${editingId}`, form);
        onNotify?.('Certification updated!');
      } else {
        await apiClient.post('/certifications', form);
        onNotify?.('Certification added!');
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      onNotify?.(
        err.response?.data?.error || 'Failed to save certification',
        'error'
      );
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiClient.delete(`/certifications/${id}`);
      onNotify?.('Certification deleted');
      load();
    } catch {
      onNotify?.('Failed to delete certification', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Certifications Manager</h2>
        <p className="text-xs text-slate-500">
          Add, edit, or remove professional certifications and verification links.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Certificate Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Issuing Organization (e.g. Google, Microsoft)"
            value={form.issuer}
            onChange={(e) => setForm({ ...form, issuer: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Issue Date (e.g. Aug 2024)"
            value={form.issueDate}
            onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Credential ID (optional)"
            value={form.credentialId}
            onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="url"
            placeholder="Verification URL (https://...)"
            value={form.credentialUrl}
            onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-cyan-600 text-white hover:bg-cyan-500"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update Certification' : 'Add Certification'}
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

      <div className="grid sm:grid-cols-2 gap-3">
        {certs.map((c) => (
          <div
            key={c._id}
            className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3"
          >
            <div>
              <p className="font-bold text-sm">{c.title}</p>
              <p className="text-xs text-slate-500">
                {c.issuer} • {c.issueDate}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setEditingId(c._id);
                  setForm({
                    title: c.title,
                    issuer: c.issuer,
                    issueDate: c.issueDate,
                    credentialId: c.credentialId || '',
                    credentialUrl: c.credentialUrl || '',
                  });
                }}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-cyan-500"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(c._id)}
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

