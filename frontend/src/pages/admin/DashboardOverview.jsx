import React, { useEffect, useState } from 'react';
import { Users, BookOpen, FolderKanban, Inbox, Code, GraduationCap } from 'lucide-react';
import api from '../../services/api';

export default function DashboardOverview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/overview').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  if (!stats) return <div className="text-zyn-body">Loading dashboard metrics...</div>;

  const cards = [
    { label: 'Students Completed', value: stats.totalStudents, icon: Users, accent: 'text-zyn-green' },
    { label: 'Total Courses', value: stats.totalCourses, icon: BookOpen, accent: 'text-zyn-blue' },
    { label: 'Total Projects', value: stats.totalProjects, icon: FolderKanban, accent: 'text-zyn-blue' },
    { label: 'Total Enquiries', value: stats.totalEnquiries, icon: Inbox, accent: 'text-amber-600' },
    { label: 'Service Enquiries', value: stats.serviceEnquiries, icon: Code, accent: 'text-zyn-blue' },
    { label: 'Course Enquiries', value: stats.courseEnquiries, icon: GraduationCap, accent: 'text-zyn-green' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="font-display font-bold text-2xl">Dashboard Overview</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c) => (
          <div key={c.label} className="zyn-card rounded-2xl p-6 flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-zyn-muted">{c.label}</div>
              <div className="font-display font-bold text-3xl text-zyn-ink mt-1">{c.value}</div>
            </div>
            <c.icon className={`w-9 h-9 ${c.accent}`} />
          </div>
        ))}
      </div>

      <div className="zyn-card rounded-2xl p-6">
        <h2 className="font-display font-bold text-lg mb-4">Recent Enquiries</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase text-zyn-muted border-b border-zyn-line">
              <tr>
                <th className="py-3 pr-4">Type</th>
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Phone</th>
                <th className="py-3 pr-4">Topic</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zyn-line">
              {stats.recentEnquiries.length === 0 ? (
                <tr><td colSpan={6} className="py-6 text-center text-zyn-muted">No enquiries recorded yet.</td></tr>
              ) : (
                stats.recentEnquiries.map((e) => (
                  <tr key={`${e.type}-${e.id}`}>
                    <td className="py-3 pr-4">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${e.type === 'Service' ? 'bg-zyn-cloud text-zyn-blue' : 'bg-zyn-mint text-zyn-green'}`}>
                        {e.type}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-medium text-zyn-ink">{e.name}</td>
                    <td className="py-3 pr-4 text-zyn-body">{e.phone}</td>
                    <td className="py-3 pr-4 text-zyn-body">{e.topic}</td>
                    <td className="py-3 pr-4 text-xs">{e.status}</td>
                    <td className="py-3 text-xs text-zyn-muted">{new Date(e.created_at).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
