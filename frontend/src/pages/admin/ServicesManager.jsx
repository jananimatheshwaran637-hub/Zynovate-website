import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3 } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

const EMPTY = { title: '', description: '', featuresText: '', techText: '', icon: null };

export default function ServicesManager() {
  const { refreshSiteData } = useSite();
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);

  const load = () => api.get('/admin/services').then((r) => setServices(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('description', form.description);
    fd.append('features', JSON.stringify(form.featuresText.split('\n').map((s) => s.trim()).filter(Boolean)));
    fd.append('technologies', JSON.stringify(form.techText.split(',').map((s) => s.trim()).filter(Boolean)));
    if (form.icon) fd.append('icon', form.icon);

    if (editingId) await api.put(`/admin/services/${editingId}`, fd);
    else await api.post('/admin/services', fd);

    setForm(EMPTY);
    setEditingId(null);
    await refreshSiteData();
    load();
  };

  const startEdit = (s) => {
    setEditingId(s.id);
    setForm({
      title: s.title,
      description: s.description,
      featuresText: (s.features || []).join('\n'),
      techText: (s.technologies || []).join(', '),
      icon: null,
    });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    await api.delete(`/admin/services/${id}`);
    await refreshSiteData();
    load();
  };

  return (
    <div className="space-y-8">
      <h1 className="font-display font-bold text-2xl">Web Development Services Manager</h1>

      <form onSubmit={handleSubmit} className="zyn-glass rounded-2xl p-6 space-y-4">
        <input required placeholder="Service Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        <textarea required rows={2} placeholder="Service Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        <div className="grid sm:grid-cols-2 gap-3">
          <textarea rows={3} placeholder="Key Features (one per line)" value={form.featuresText} onChange={(e) => setForm({ ...form, featuresText: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input placeholder="Technologies (comma-separated: React, Python, MySQL)" value={form.techText} onChange={(e) => setForm({ ...form, techText: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <input type="file" accept="image/*" onChange={(e) => setForm({ ...form, icon: e.target.files[0] })} className="text-xs text-slate-300" />
          <button type="submit" className="zyn-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> {editingId ? 'Update Service' : 'Add Service'}
          </button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="text-xs text-slate-400">Cancel</button>}
        </div>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {services.map((s) => (
          <div key={s.id} className="zyn-glass rounded-2xl p-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-white">{s.title}</h3>
              <p className="text-xs text-slate-300 mt-1">{s.description}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={() => startEdit(s)} className="p-2 rounded-lg bg-zyn-cyan/15 text-zyn-cyan"><Edit3 className="w-4 h-4" /></button>
              <button type="button" onClick={() => remove(s.id)} className="p-2 rounded-lg bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
