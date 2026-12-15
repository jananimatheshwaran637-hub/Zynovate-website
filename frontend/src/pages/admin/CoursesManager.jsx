import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3 } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

const EMPTY = { title: '', category: 'Full Stack', duration: '', fees: '', short_description: '', syllabusText: '', outcomesText: '', icon: null };

export default function CoursesManager() {
  const { refreshSiteData } = useSite();
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);

  const load = () => api.get('/admin/courses').then((r) => setCourses(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('category', form.category);
    fd.append('duration', form.duration);
    fd.append('fees', form.fees);
    fd.append('short_description', form.short_description);
    fd.append('syllabus', JSON.stringify(form.syllabusText.split('\n').map((s) => s.trim()).filter(Boolean)));
    fd.append('outcomes', JSON.stringify(form.outcomesText.split('\n').map((s) => s.trim()).filter(Boolean)));
    if (form.icon) fd.append('icon', form.icon);

    if (editingId) {
      await api.put(`/admin/courses/${editingId}`, fd);
    } else {
      await api.post('/admin/courses', fd);
    }
    setForm(EMPTY);
    setEditingId(null);
    await refreshSiteData();
    load();
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setForm({
      title: c.title,
      category: c.category,
      duration: c.duration,
      fees: c.fees || '',
      short_description: c.short_description,
      syllabusText: (c.syllabus || []).join('\n'),
      outcomesText: (c.outcomes || []).join('\n'),
      icon: null,
    });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    await api.delete(`/admin/courses/${id}`);
    await refreshSiteData();
    load();
  };

  return (
    <div className="space-y-8">
      <h1 className="font-display font-bold text-2xl">Course Management</h1>

      <form onSubmit={handleSubmit} className="zyn-glass rounded-2xl p-6 space-y-4">
        <h2 className="font-semibold text-zyn-cyan">{editingId ? 'Edit Course' : 'Add New Course'}</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder="Course Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input required placeholder="Duration (e.g., 3 Months)" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <input placeholder="Fees" value={form.fees} onChange={(e) => setForm({ ...form, fees: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        </div>
        <textarea required rows={2} placeholder="Course Description" value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} className="w-full rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        <div className="grid sm:grid-cols-2 gap-3">
          <textarea rows={4} placeholder="Syllabus Topics (one per line)" value={form.syllabusText} onChange={(e) => setForm({ ...form, syllabusText: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
          <textarea rows={4} placeholder="Learning Outcomes (one per line)" value={form.outcomesText} onChange={(e) => setForm({ ...form, outcomesText: e.target.value })} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm" />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <input type="file" accept="image/*" onChange={(e) => setForm({ ...form, icon: e.target.files[0] })} className="text-xs text-slate-300" />
          <button type="submit" className="zyn-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> {editingId ? 'Update Course' : 'Add Course'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="text-xs text-slate-400">Cancel</button>
          )}
        </div>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {courses.map((c) => (
          <div key={c.id} className="zyn-glass rounded-2xl p-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-white">{c.title}</h3>
              <p className="text-xs text-zyn-cyan mt-0.5">{c.duration} • {c.fees}</p>
              <p className="text-xs text-slate-300 mt-2 line-clamp-2">{c.short_description}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={() => startEdit(c)} className="p-2 rounded-lg bg-zyn-cyan/15 text-zyn-cyan"><Edit3 className="w-4 h-4" /></button>
              <button type="button" onClick={() => remove(c.id)} className="p-2 rounded-lg bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
