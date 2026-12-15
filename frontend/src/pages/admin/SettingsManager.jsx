import React, { useEffect, useState } from 'react';
import { Save, Upload } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

const FIELDS = [
  ['hero_heading', 'Homepage Main Heading'],
  ['hero_subtitle', 'Homepage Subtitle'],
  ['project_highlight_banner', 'Project Highlight Banner (e.g., ₹50,000+)'],
  ['about_intro', 'About Us Introduction'],
  ['about_mission', 'Our Mission'],
  ['about_vision', 'Our Vision'],
  ['about_teaching_approach', 'Teaching Approach'],
  ['primary_phone', 'Primary Phone Number'],
  ['secondary_phone', 'Secondary Phone Number'],
  ['whatsapp_number', 'WhatsApp Contact Number (10 digits)'],
  ['email', 'Company Email Address'],
  ['address', 'Company Address'],
  ['social_instagram', 'Instagram URL'],
  ['social_linkedin', 'LinkedIn URL'],
  ['social_youtube', 'YouTube URL'],
  ['training_video_title', 'Training Video Title'],
  ['training_video_description', 'Training Video Description'],
  ['training_video_url', 'Training Video URL (or upload below)'],
  ['footer_description', 'Footer Description'],
];

export default function SettingsManager() {
  const { refreshSiteData } = useSite();
  const [settings, setSettings] = useState({});
  const [msg, setMsg] = useState('');
  const [videoFile, setVideoFile] = useState(null);

  useEffect(() => {
    api.get('/admin/settings').then((r) => setSettings(r.data.settings || {}));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    await api.put('/admin/settings', { settings });
    await refreshSiteData();
    setMsg('All website settings & content saved and published live!');
  };

  const handleVideoUpload = async () => {
    if (!videoFile) return;
    const fd = new FormData();
    fd.append('video', videoFile);
    const res = await api.post('/admin/media/video', fd);
    setSettings((s) => ({ ...s, training_video_url: res.data.url }));
    await refreshSiteData();
    setMsg('Training video uploaded and updated on public website!');
  };

  return (
    <div className="space-y-8">
      <h1 className="font-display font-bold text-2xl">Website Content, Contact & Media Manager</h1>
      {msg && <div className="p-3 rounded-xl bg-zyn-green/15 border border-zyn-green/40 text-xs text-zyn-green">{msg}</div>}

      {/* Upload Training Video */}
      <div className="zyn-glass rounded-2xl p-6 space-y-3">
        <h2 className="font-display font-bold text-lg text-zyn-cyan">Replace Training Video</h2>
        <p className="text-xs text-slate-300">Upload an MP4/WebM training showcase video (max 100MB) to display on the homepage.</p>
        <div className="flex flex-wrap items-center gap-3">
          <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={(e) => setVideoFile(e.target.files[0])} className="text-xs text-slate-200" />
          <button type="button" onClick={handleVideoUpload} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zyn-cyan text-slate-950 font-bold text-xs">
            <Upload className="w-4 h-4" /> Upload Video
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="zyn-glass rounded-2xl p-6 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          {FIELDS.map(([key, label]) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{label}</label>
              <input
                value={settings[key] || ''}
                onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                className="w-full rounded-lg bg-zyn-navy border border-white/15 px-3 py-2 text-sm text-white"
              />
            </div>
          ))}
        </div>
        <button type="submit" className="zyn-btn-primary px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2">
          <Save className="w-4 h-4" /> Save All Website Changes
        </button>
      </form>
    </div>
  );
}
