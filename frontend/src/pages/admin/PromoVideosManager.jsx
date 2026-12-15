import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3, Star, Film, Youtube, Upload } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

const EMPTY = {
  title: '',
  description: '',
  category: 'AI Promo',
  video_type: 'youtube',
  video_url: '',
  thumbnail_url: '',
  duration_label: '',
  is_featured: false,
  is_active: true,
  display_order: 0,
  videoFile: null,
  thumbnailFile: null,
};

export default function PromoVideosManager() {
  const { refreshSiteData } = useSite();
  const [videos, setVideos] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => api.get('/admin/videos').then((r) => setVideos(r.data)).catch(() => setVideos([]));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('category', form.category);
      fd.append('video_type', form.video_type);
      fd.append('video_url', form.video_url);
      fd.append('thumbnail_url', form.thumbnail_url);
      fd.append('duration_label', form.duration_label);
      fd.append('is_featured', String(form.is_featured));
      fd.append('is_active', String(form.is_active));
      fd.append('display_order', String(form.display_order || 0));
      if (form.videoFile) fd.append('video', form.videoFile);
      if (form.thumbnailFile) fd.append('thumbnail', form.thumbnailFile);

      if (editingId) {
        await api.put(`/admin/videos/${editingId}`, fd);
        setMsg('Promotional video updated and published live.');
      } else {
        await api.post('/admin/videos', fd);
        setMsg('Promotional video added and published live.');
      }
      setForm(EMPTY);
      setEditingId(null);
      await refreshSiteData();
      load();
    } catch (error) {
      setErr(error.response?.data?.error || 'Failed to save promotional video.');
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (v) => {
    setEditingId(v.id);
    setForm({
      title: v.title || '',
      description: v.description || '',
      category: v.category || 'AI Promo',
      video_type: v.video_type || 'youtube',
      video_url: v.video_url || '',
      thumbnail_url: v.thumbnail_url || '',
      duration_label: v.duration_label || '',
      is_featured: Boolean(v.is_featured),
      is_active: Boolean(v.is_active),
      display_order: v.display_order || 0,
      videoFile: null,
      thumbnailFile: null,
    });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this promotional video?')) return;
    await api.delete(`/admin/videos/${id}`);
    await refreshSiteData();
    load();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-bold text-2xl">AI Promotional Video Showcase Manager</h1>
        <p className="text-xs text-slate-300 mt-1">
          Embed YouTube promotional videos or upload MP4/WebM files. Published videos appear automatically in the homepage showcase gallery.
        </p>
      </div>

      {msg && <div className="p-3 rounded-xl bg-zyn-green/15 border border-zyn-green/40 text-xs text-zyn-green">{msg}</div>}
      {err && <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-xs text-red-200">{err}</div>}

      <form onSubmit={handleSubmit} className="zyn-glass rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-zyn-cyan">{editingId ? 'Edit Promotional Video' : 'Add New Promotional Video'}</h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setForm({ ...form, video_type: 'youtube' })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                form.video_type === 'youtube' ? 'bg-zyn-cyan text-slate-950' : 'bg-white/5 text-slate-300'
              }`}
            >
              <Youtube className="w-3.5 h-3.5" /> YouTube Embed
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, video_type: 'upload' })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                form.video_type === 'upload' ? 'bg-zyn-green text-slate-950' : 'bg-white/5 text-slate-300'
              }`}
            >
              <Upload className="w-3.5 h-3.5" /> Upload Video File
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder="Video Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm text-white" />
          <input placeholder="Category (e.g., AI Promo, Course Spotlight)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm text-white" />
          <input placeholder="Duration (e.g., 01:15)" value={form.duration_label} onChange={(e) => setForm({ ...form, duration_label: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm text-white" />
        </div>

        <textarea rows={2} placeholder="Short description of this promotional video..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm text-white" />

        {form.video_type === 'youtube' ? (
          <input
            required={!editingId}
            placeholder="YouTube URL (e.g., https://www.youtube.com/watch?v=... or https://youtu.be/...)"
            value={form.video_url}
            onChange={(e) => setForm({ ...form, video_url: e.target.value })}
            className="w-full rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm text-white"
          />
        ) : (
          <div className="space-y-1">
            <label className="block text-xs text-slate-300">Upload Video File (MP4 / WebM / MOV, max 100MB)</label>
            <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={(e) => setForm({ ...form, videoFile: e.target.files[0] })} className="text-xs text-slate-300" />
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3 items-center">
          <div>
            <label className="block text-xs text-slate-300 mb-1">Optional Custom Thumbnail Image</label>
            <input type="file" accept="image/*" onChange={(e) => setForm({ ...form, thumbnailFile: e.target.files[0] })} className="text-xs text-slate-300" />
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-200">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} />
              Feature as Primary Video
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
              Visible on Website
            </label>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={saving} className="zyn-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-60">
            <Plus className="w-4 h-4" /> {saving ? 'Saving...' : editingId ? 'Update Video' : 'Add Promotional Video'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="text-xs text-slate-400">Cancel</button>
          )}
        </div>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {videos.length === 0 ? (
          <div className="md:col-span-2 zyn-glass rounded-2xl p-8 text-center text-sm text-slate-400">
            <Film className="w-8 h-8 text-zyn-cyan mx-auto mb-2" />
            No promotional videos added yet. Use the form above to embed a YouTube promo or upload a video file.
          </div>
        ) : (
          videos.map((v) => (
            <div key={v.id} className="zyn-glass rounded-2xl p-5 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-zyn-cyan/15 text-zyn-cyan">{v.category}</span>
                  {Boolean(v.is_featured) && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-zyn-green/20 text-zyn-green">
                      <Star className="w-3 h-3" /> Featured
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-white text-sm">{v.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{v.description || v.video_url}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => startEdit(v)} className="p-2 rounded-lg bg-zyn-cyan/15 text-zyn-cyan"><Edit3 className="w-4 h-4" /></button>
                <button type="button" onClick={() => remove(v.id)} className="p-2 rounded-lg bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
