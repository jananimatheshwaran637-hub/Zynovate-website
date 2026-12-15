import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3 } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

const EMPTY = { title: '', category: 'Web Application', description: '', techText: 'React, Python, MySQL', live_demo_url: '', project_value_inr: 50000, status: 'Completed', image: null };

export default function ProjectsManager() {
  const { refreshSiteData } = useSite();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);

  const load = () => api.get('/admin/projects').then((r) => setProjects(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('category', form.category);
    fd.append('description', form.description);
    fd.append('technologies', JSON.stringify(form.techText.split(',').map((s) => s.trim()).filter(Boolean)));
    fd.append('live_demo_url', form.live_demo_url);
    fd.append('project_value_inr', form.project_value_inr);
    fd.append('status', form.status);
    if (form.image) fd.append('image', form.image);

    if (editingId) await api.put(`/admin/projects/${editingId}`, fd);
    else await api.post('/admin/projects', fd);

    setForm(EMPTY);
    setEditingId(null);
    await refreshSiteData();
    load();
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      category: p.category,
      description: p.description,
      techText: (p.technologies || []).join(', '),
      live_demo_url: p.live_demo_url || '',
      project_value_inr: p.project_value_inr || 0,
      status: p.status || 'Completed',
      image: null,
    });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await api.delete(`/admin/projects/${id}`);
    await refreshSiteData();
    load();
  };

  return (
    <div className="space-y-8">
      <h1 className="font-display font-bold text-2xl">Projects & Portfolio Manager</h1>

      <form onSubmit={handleSubmit} className="zyn-glass rounded-2xl p-6 space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder="Project Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input required placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input type="number" placeholder="Project Value (INR)" value={form.project_value_inr} onChange={(e) => setForm({ ...form, project_value_inr: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        </div>
        <textarea required rows={2} placeholder="Project Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        <div className="grid sm:grid-cols-3 gap-3">
          <input placeholder="Technologies (comma-separated)" value={form.techText} onChange={(e) => setForm({ ...form, techText: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input placeholder="Live Demo URL" value={form.live_demo_url} onChange={(e) => setForm({ ...form, live_demo_url: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm">
            <option value="Completed">Completed</option>
            <option value="Featured">Featured</option>
            <option value="In Progress">In Progress</option>
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <input type="file" accept="image/*" onChange={(e) => setForm({ ...form, image: e.target.files[0] })} className="text-xs text-slate-300" />
          <button type="submit" className="zyn-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> {editingId ? 'Update Project' : 'Add Project'}
          </button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="text-xs text-slate-400">Cancel</button>}
        </div>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="zyn-glass rounded-2xl p-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-white">{p.title}</h3>
              <p className="text-xs text-zyn-green mt-0.5">{p.category} • ₹{Number(p.project_value_inr).toLocaleString('en-IN')}+ • {p.status}</p>
              <p className="text-xs text-slate-300 mt-1">{p.description}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={() => startEdit(p)} className="p-2 rounded-lg bg-zyn-cyan/15 text-zyn-cyan"><Edit3 className="w-4 h-4" /></button>
              <button type="button" onClick={() => remove(p.id)} className="p-2 rounded-lg bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
