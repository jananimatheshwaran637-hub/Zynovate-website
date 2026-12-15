import React, { useEffect, useState } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

export default function AchievementsManager() {
  const { refreshSiteData } = useSite();
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState('');
  const [newItem, setNewItem] = useState({ label: '', numeric_value: 0, prefix: '', suffix: '+', description: '' });

  const load = () => api.get('/admin/achievements').then((r) => setItems(r.data));
  useEffect(() => { load(); }, []);

  const handleSave = async (item) => {
    await api.put(`/admin/achievements/${item.id}`, item);
    setMsg(`Updated "${item.label}" — live website automatically refreshed!`);
    await refreshSiteData();
    load();
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/admin/achievements', newItem);
    setNewItem({ label: '', numeric_value: 0, prefix: '', suffix: '+', description: '' });
    setMsg('New achievement added!');
    await refreshSiteData();
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this achievement?')) return;
    await api.delete(`/admin/achievements/${id}`);
    await refreshSiteData();
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl">Students & Achievements Manager</h1>
        <p className="text-sm text-slate-300 mt-1">
          Update Students Completed (e.g., 8 → 12 → 20), Project Value (₹50,000+), or Projects Delivered. Changes immediately appear on the public website.
        </p>
      </div>

      {msg && <div className="p-3 rounded-xl bg-zyn-green/15 border border-zyn-green/40 text-xs text-zyn-green">{msg}</div>}

      <div className="grid md:grid-cols-2 gap-5">
        {items.map((item) => (
          <div key={item.id} className="zyn-glass rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-zyn-cyan">{item.metric_key}</span>
              {!item.is_primary && (
                <button type="button" onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <input
              value={item.label}
              onChange={(e) => setItems(items.map((x) => (x.id === item.id ? { ...x, label: e.target.value } : x)))}
              className="w-full rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm"
              placeholder="Label"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                value={item.prefix || ''}
                onChange={(e) => setItems(items.map((x) => (x.id === item.id ? { ...x, prefix: e.target.value } : x)))}
                className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm"
                placeholder="Prefix (₹)"
              />
              <input
                type="number"
                step="0.1"
                value={item.numeric_value}
                onChange={(e) => setItems(items.map((x) => (x.id === item.id ? { ...x, numeric_value: e.target.value } : x)))}
                className="rounded-lg bg-zyn-navy border border-zyn-cyan/40 px-3 py-2 text-sm font-bold text-zyn-green"
              />
              <input
                value={item.suffix || ''}
                onChange={(e) => setItems(items.map((x) => (x.id === item.id ? { ...x, suffix: e.target.value } : x)))}
                className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm"
                placeholder="Suffix (+)"
              />
            </div>
            <button
              type="button"
              onClick={() => handleSave(item)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl zyn-btn-primary text-xs font-semibold"
            >
              <Save className="w-3.5 h-3.5" /> Save & Publish
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={handleCreate} className="zyn-glass rounded-2xl p-6 space-y-4">
        <h2 className="font-display font-bold text-lg flex items-center gap-2">
          <Plus className="w-5 h-5 text-zyn-green" /> Add New Achievement
        </h2>
        <div className="grid sm:grid-cols-4 gap-3">
          <input required placeholder="Label (e.g., Workshops Hosted)" value={newItem.label} onChange={(e) => setNewItem({ ...newItem, label: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input required type="number" step="0.1" placeholder="Value" value={newItem.numeric_value} onChange={(e) => setNewItem({ ...newItem, numeric_value: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input placeholder="Prefix" value={newItem.prefix} onChange={(e) => setNewItem({ ...newItem, prefix: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input placeholder="Suffix (e.g., +)" value={newItem.suffix} onChange={(e) => setNewItem({ ...newItem, suffix: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        </div>
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-zyn-green text-slate-950 font-bold text-xs">
          Add Achievement
        </button>
      </form>
    </div>
  );
}
