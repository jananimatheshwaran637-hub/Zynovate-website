import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, Film, Youtube, Instagram, Clock, Tv } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { normalizeVideoItem } from '../../utils/videoUtils';
import { safeHttpUrl } from '../../utils/siteUrl';

export default function TrainingVideoSection() {
  const { settings, promotionalVideos = [] } = useSite();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(null);
  const [playing, setPlaying] = useState(false);

  const videos = useMemo(() => {
    if (promotionalVideos.length > 0) {
      return promotionalVideos.map(normalizeVideoItem);
    }
    if (settings.training_video_url) {
      return [
        normalizeVideoItem({
          id: 'legacy-training-video',
          title: settings.training_video_title || 'Inside Zynovate Technologies: Practical Industry Training',
          description:
            settings.training_video_description ||
            'Watch how our learners build real-world full-stack applications, data dashboards, and production deployments.',
          category: 'AI Promo',
          video_type: settings.training_video_url.includes('youtu') ? 'youtube' : 'upload',
          video_url: settings.training_video_url,
          thumbnail_url: settings.training_video_thumbnail || '',
          duration_label: '',
          is_featured: true,
        }),
      ];
    }
    return [];
  }, [promotionalVideos, settings]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(videos.map((v) => v.category).filter(Boolean)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [videos]);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return videos;
    return videos.filter((v) => v.category === activeCategory);
  }, [videos, activeCategory]);

  const activeVideo = useMemo(() => {
    if (!filteredVideos.length) return null;
    return filteredVideos.find((v) => v.id === selectedId) || filteredVideos[0];
  }, [filteredVideos, selectedId]);

  useEffect(() => {
    setPlaying(false);
  }, [activeVideo?.id]);

  const youtubeChannel =
    settings.social_youtube && settings.social_youtube !== 'https://youtube.com'
      ? safeHttpUrl(settings.social_youtube) || 'https://www.youtube.com/@zynovatetechnologies'
      : 'https://www.youtube.com/@zynovatetechnologies';
  const instagramUrl =
    settings.social_instagram && settings.social_instagram !== 'https://instagram.com'
      ? safeHttpUrl(settings.social_instagram) || 'https://www.instagram.com/zynovatetechnologies?hvrq=MnF4OGd3ZmdqdHg3'
      : 'https://www.instagram.com/zynovatetechnologies?hvrq=MnF4OGd3ZmdqdHg3';

  return (
    <section id="promo-videos" className="py-20 lg:py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zyn-cyan/10 border border-zyn-cyan/30 text-xs font-bold uppercase tracking-[0.18em] text-zyn-cyan">
            <Sparkles className="w-3.5 h-3.5 text-zyn-green" />
            AI-Powered Promotional Showcase
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">
            Experience <span className="zyn-gradient-text">Zynovate Technologies</span> in Motion
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Explore our AI-crafted brand films, course spotlights, and real-world software engineering showcases.
          </p>
        </motion.div>

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-zyn-cyan to-zyn-green text-slate-950 shadow-glow'
                    : 'zyn-glass text-slate-300 hover:text-white hover:border-zyn-cyan/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {activeVideo ? (
          <div className="space-y-8">
            <div className="rounded-3xl overflow-hidden zyn-glass border border-zyn-cyan/30 shadow-glow">
              <div className="relative aspect-video bg-zyn-navy flex items-center justify-center">
                {playing ? (
                  activeVideo.isYouTube ? (
                    <iframe
                      src={activeVideo.playableUrl}
                      title={activeVideo.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={activeVideo.playableUrl}
                      poster={activeVideo.resolvedThumbnail || undefined}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  )
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-zyn-royal/35 via-zyn-deep to-zyn-navy">
                    {activeVideo.resolvedThumbnail && (
                      <img
                        src={activeVideo.resolvedThumbnail}
                        alt={activeVideo.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-45"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-zyn-navy/90 via-zyn-navy/35 to-transparent" />
                    <div className="relative z-10 flex flex-col items-center gap-4 max-w-xl">
                      <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        aria-label={`Play ${activeVideo.title}`}
                        className="w-20 h-20 rounded-full zyn-btn-primary flex items-center justify-center shadow-glow hover:scale-105 transition-transform"
                      >
                        <Play className="w-9 h-9 text-white fill-white ml-1" />
                      </button>
                      <span className="text-xs font-semibold uppercase tracking-widest text-zyn-cyan">
                        Click to Play Promotional Video
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-zyn-cyan/15 text-zyn-cyan border border-zyn-cyan/30">
                      {activeVideo.category || 'AI Promo'}
                    </span>
                    {activeVideo.duration_label && (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="w-3.5 h-3.5" /> {activeVideo.duration_label}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white">{activeVideo.title}</h3>
                  {activeVideo.description && (
                    <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">{activeVideo.description}</p>
                  )}
                </div>
              </div>
            </div>

            {filteredVideos.length > 1 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredVideos.map((vid) => {
                  const isCurrent = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(vid.id);
                        setPlaying(true);
                      }}
                      className={`text-left rounded-2xl overflow-hidden zyn-glass transition group ${
                        isCurrent
                          ? 'border-zyn-green/70 ring-1 ring-zyn-green/40 shadow-glow-green'
                          : 'border-zyn-cyan/20 hover:border-zyn-cyan/60'
                      }`}
                    >
                      <div className="relative aspect-video bg-zyn-deep flex items-center justify-center overflow-hidden">
                        {vid.resolvedThumbnail ? (
                          <img
                            src={vid.resolvedThumbnail}
                            alt={vid.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-zyn-royal/30 to-zyn-navy flex items-center justify-center">
                            <Film className="w-10 h-10 text-zyn-cyan/60" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-zyn-navy/40 flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full zyn-btn-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                          </span>
                        </div>
                        {vid.duration_label && (
                          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-zyn-navy/85 text-[11px] font-mono text-white">
                            {vid.duration_label}
                          </span>
                        )}
                      </div>
                      <div className="p-4 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zyn-cyan">
                          {vid.category || 'AI Promo'}
                        </span>
                        <h4 className="font-display font-bold text-sm text-white line-clamp-1">{vid.title}</h4>
                        {vid.description && (
                          <p className="text-xs text-slate-400 line-clamp-2">{vid.description}</p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="relative rounded-3xl overflow-hidden zyn-glass border border-zyn-cyan/30 shadow-glow p-8 sm:p-12 text-center zyn-grid-bg">
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-zyn-cyan/15 border border-zyn-cyan/40 flex items-center justify-center shadow-glow">
                <Tv className="w-8 h-8 text-zyn-cyan" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                AI Promotional Video Gallery Ready
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Our AI-powered promotional videos and technical reels are published directly through our dynamic video showcase. Watch our latest updates on YouTube and Instagram, or add videos anytime from the Admin Dashboard.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zyn-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white shadow-glow"
                >
                  <Youtube className="w-4 h-4" /> Visit Our YouTube Channel
                </a>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-zyn-green border border-zyn-green/40 bg-zyn-green/10 hover:bg-zyn-green/20 transition"
                >
                  <Instagram className="w-4 h-4" /> Watch Reels on Instagram
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
