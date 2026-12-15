import React, { useEffect, useState, useCallback } from 'react';
import { Download, Search } from 'lucide-react';
import api from '../../services/api';

const STATUSES = ['New', 'Contacted', 'Converted', 'Closed'];

export default function EnquiriesManager() {
  const [tab, setTab] = useState('course');
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const load = useCallback(() => {
    const endpoint = tab === 'service' ? '/admin/enquiries/service' : '/admin/enquiries/course';
    api.get(endpoint, { params: { search, status, from, to } }).then((r) => setRows(r.data)).catch(() => setRows([]));
  }, [tab, search, status, from, to]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (id, nextStatus) => {
    const endpoint = tab === 'service' ? `/admin/enquiries/service/${id}/status` : `/admin/enquiries/course/${id}/status`;
    await api.patch(endpoint, { status: nextStatus });
    load();
  };

  const exportCsv = async () => {
    const endpoint = tab === 'service' ? '/admin/enquiries/service/export' : '/admin/enquiries/course/export';
    const res = await api.get(endpoint, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement('a');
    a.href = url;
    a.download = tab === 'service' ? 'zynovate-service-enquiries.csv' : 'zynovate-course-enquiries.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display font-bold text-2xl">Separate Enquiry Management</h1>
        <button type="button" onClick={exportCsv} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zyn-green text-slate-950 font-bold text-xs">
          <Download className="w-4 h-4" /> Export {tab === 'service' ? 'Service' : 'Course'} CSV
        </button>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={() => setTab('course')} className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${tab === 'course' ? 'bg-zyn-green text-slate-950' : 'zyn-glass text-slate-300'}`}>
          Course Enquiries
        </button>
        <button type="button" onClick={() => setTab('service')} className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${tab === 'service' ? 'bg-zyn-cyan text-slate-950' : 'zyn-glass text-slate-300'}`}>
          Service Enquiries
        </button>
      </div>

      <div className="zyn-glass rounded-2xl p-4 grid sm:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input placeholder="Search name, WhatsApp, email..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 rounded-lg bg-zyn-navy border border-white/15 text-xs" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-xs">
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-xs" />
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-xs" />
      </div>

      <div className="zyn-glass rounded-2xl p-4 overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="uppercase text-slate-400 border-b border-white/10">
            <tr>
              <th className="py-3 pr-4">Date</th>
              <th className="py-3 pr-4">{tab === 'service' ? 'Client / Company' : 'Student / City'}</th>
              <th className="py-3 pr-4">WhatsApp &amp; Email</th>
              <th className="py-3 pr-4">{tab === 'service' ? 'Service & Timeline' : 'Course & Mode'}</th>
              <th className="py-3 pr-4">Details</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.length === 0 ? (
              <tr><td colSpan={6} className="py-8 text-center text-slate-400">No enquiries match your filters.</td></tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id}>
                  <td className="py-3 pr-4 text-slate-400 whitespace-nowrap">{new Date(r.created_at).toLocaleDateString()}</td>
                  <td className="py-3 pr-4">
                    <div className="font-semibold text-white">{r.full_name}</div>
                    <div className="text-slate-400">{tab === 'service' ? r.company_name : `${r.city} • ${r.qualification}`}</div>
                  </td>
                  <td className="py-3 pr-4">
                    <div>{r.whatsapp_number}</div>
                    <div className="text-slate-400">{r.email}</div>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="text-zyn-cyan font-semibold">{tab === 'service' ? r.service_required : r.interested_course}</div>
                    <div className="text-slate-400">
                      {tab === 'service'
                        ? `${r.budget || 'Budget N/A'} • ${r.timeline || 'Flexible'} (${r.preferred_contact_method || 'WhatsApp'})`
                        : `${r.preferred_learning_mode} • ${r.duration_preference} • ${r.skill_level}`}
                    </div>
                  </td>
                  <td className="py-3 pr-4 max-w-xs text-slate-300">
                    {tab === 'service'
                      ? `${r.project_description}${r.required_features ? ` | Features: ${r.required_features}` : ''}`
                      : (r.message || '—')}
                  </td>
                  <td className="py-3">
                    <select value={r.status} onChange={(e) => updateStatus(r.id, e.target.value)} className="rounded-lg bg-zyn-navy border border-zyn-cyan/35 px-2.5 py-1.5 text-xs font-semibold text-white">
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
