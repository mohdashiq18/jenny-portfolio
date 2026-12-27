'use client';

import { useEffect, useState } from 'react';
import { FileText, Plus, Save, Trash2, Upload } from 'lucide-react';
import apiClient from '@/lib/apiClient';

export default function ProfileManager({ onNotify }) {
  const [profile, setProfile] = useState({
    name: '',
    headline: '',
    bio: '',
    aboutExtended: '',
    email: '',
    location: '',
    availability: '',
    profileImage: '',
    resumeUrl: '',
    socialLinks: { linkedin: '', github: '', email: '' },
    stats: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState('');

  useEffect(() => {
    apiClient
      .get('/profile')
      .then((res) => {
        setProfile({
          ...res.data,
          socialLinks: res.data.socialLinks || {
            linkedin: '',
            github: '',
            email: '',
          },
          stats: res.data.stats || [],
        });
      })
      .finally(() => setLoading(false));
  }, []);

  const handleUpload = async (e, field) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(field);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await apiClient.post('/upload', formData);
      const uploadedUrl = res.data.url;
      setProfile((prev) => ({ ...prev, [field]: uploadedUrl }));
      await apiClient.put('/profile', { [field]: uploadedUrl });
      onNotify?.(
        `${field === 'resumeUrl' ? 'Resume PDF' : 'Profile photo'} uploaded & saved!`
      );
    } catch (err) {
      onNotify?.(err.response?.data?.error || 'Upload failed', 'error');
    } finally {
      setUploading('');
    }
  };

  const normalizeExternalUrl = (val) => {
    if (!val) return '';
    const t = val.trim();
    if (/^https?:\/\//i.test(t)) return t;
    return `https://${t}`;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...profile,
        socialLinks: {
          linkedin: normalizeExternalUrl(profile.socialLinks?.linkedin),
          github: normalizeExternalUrl(profile.socialLinks?.github),
          email: profile.email ? `mailto:${profile.email.trim()}` : '',
        },
      };
      const res = await apiClient.put('/profile', payload);
      setProfile(res.data);
      onNotify?.('Profile saved successfully!');
    } catch (err) {
      onNotify?.(err.response?.data?.error || 'Failed to save profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateStat = (idx, key, value) => {
    const next = [...(profile.stats || [])];
    next[idx] = { ...next[idx], [key]: value };
    setProfile({ ...profile, stats: next });
  };

  if (loading) {
    return <p className="text-sm text-slate-500">Loading profile...</p>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Profile &amp; Customization</h2>
          <p className="text-xs text-slate-500">
            Update hero copy, social links, photo, KPI stats, and Resume PDF.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cyan-600 text-white hover:bg-cyan-500 disabled:opacity-60 transition"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <h3 className="font-semibold text-sm">Hero &amp; Identity</h3>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Display Name</label>
            <input
              type="text"
              value={profile.name || ''}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Headline</label>
            <input
              type="text"
              value={profile.headline || ''}
              onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Short Bio (Hero)</label>
            <textarea
              rows={3}
              value={profile.bio || ''}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">About &amp; Skills Intro</label>
            <textarea
              rows={3}
              value={profile.aboutExtended || ''}
              onChange={(e) =>
                setProfile({ ...profile, aboutExtended: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            />
          </div>
        </div>

        <div className="space-y-5">
          <div className="glass-card rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold text-sm">Media &amp; Resume PDF</h3>

            <div className="flex items-center gap-4">
              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt="Profile"
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-300 dark:border-slate-700"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs text-slate-500">
                  No Photo
                </div>
              )}
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white dark:bg-slate-800 cursor-pointer hover:opacity-90">
                <Upload className="w-3.5 h-3.5" />
                {uploading === 'profileImage' ? 'Uploading...' : 'Upload Photo'}
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleUpload(e, 'profileImage')}
                />
              </label>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs">
                <FileText className="w-4 h-4 text-cyan-500" />
                {profile.resumeUrl ? (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-500 hover:underline truncate max-w-[180px]"
                  >
                    Current Resume PDF
                  </a>
                ) : (
                  <span className="text-slate-500">No Resume uploaded</span>
                )}
              </div>
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-600 text-white cursor-pointer hover:bg-cyan-500">
                <Upload className="w-3.5 h-3.5" />
                {uploading === 'resumeUrl' ? 'Uploading...' : 'Upload PDF'}
                <input
                  type="file"
                  accept="application/pdf"
                  hidden
                  onChange={(e) => handleUpload(e, 'resumeUrl')}
                />
              </label>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 space-y-3">
            <h3 className="font-semibold text-sm">Availability &amp; Social Links</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Availability badge"
                value={profile.availability || ''}
                onChange={(e) =>
                  setProfile({ ...profile, availability: e.target.value })
                }
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
              <input
                type="text"
                placeholder="Location"
                value={profile.location || ''}
                onChange={(e) =>
                  setProfile({ ...profile, location: e.target.value })
                }
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
              <input
                type="text"
                placeholder="LinkedIn URL"
                value={profile.socialLinks?.linkedin || ''}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    socialLinks: {
                      ...profile.socialLinks,
                      linkedin: e.target.value,
                    },
                  })
                }
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
              <input
                type="text"
                placeholder="GitHub URL"
                value={profile.socialLinks?.github || ''}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    socialLinks: {
                      ...profile.socialLinks,
                      github: e.target.value,
                    },
                  })
                }
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
              <input
                type="email"
                placeholder="Public Email"
                value={profile.email || ''}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm">Hero KPI Stats</h3>
          <button
            type="button"
            onClick={() =>
              setProfile({
                ...profile,
                stats: [...(profile.stats || []), { label: '', value: '' }],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-500"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Stat
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          {(profile.stats || []).map((st, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Value (e.g. 35+)"
                value={st.value}
                onChange={(e) => updateStat(idx, 'value', e.target.value)}
                className="w-24 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
              <input
                type="text"
                placeholder="Label"
                value={st.label}
                onChange={(e) => updateStat(idx, 'label', e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  setProfile({
                    ...profile,
                    stats: profile.stats.filter((_, i) => i !== idx),
                  })
                }
                className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}

