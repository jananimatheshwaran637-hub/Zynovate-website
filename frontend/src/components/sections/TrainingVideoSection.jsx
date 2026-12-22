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
    <section id="promo-videos" className="py-14 lg:py-20 bg-zyn-mist relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zyn-cloud border border-zyn-blue/30 text-xs font-bold uppercase tracking-[0.18em] text-zyn-blue">
            <Sparkles className="w-3.5 h-3.5 text-zyn-green" />
            Watch &amp; Learn
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zyn-ink mt-3">
            See <span className="zyn-gradient-text">Zynovate</span> in Action
          </h2>
          <p className="mt-3 text-zyn-body text-sm sm:text-base">
            Brand films, course spotlights and real-world project showcases from our team.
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
                    ? 'zyn-btn-green text-white shadow-soft'
                    : 'zyn-card text-zyn-body hover:text-zyn-ink hover:border-zyn-blue/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {activeVideo ? (
          <div className="space-y-8">
            <div className="rounded-3xl overflow-hidden zyn-card border border-zyn-blue/30 shadow-soft">
              <div className="relative aspect-video bg-zyn-ink flex items-center justify-center">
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
                  <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-zyn-deep via-zyn-blue/80 to-zyn-ink">
                    {activeVideo.resolvedThumbnail && (
                      <img
                        src={activeVideo.resolvedThumbnail}
                        alt={activeVideo.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-45"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-zyn-ink/90 via-zyn-ink/35 to-transparent" />
                    <div className="relative z-10 flex flex-col items-center gap-4 max-w-xl">
                      <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        aria-label={`Play ${activeVideo.title}`}
                        className="w-20 h-20 rounded-full zyn-btn-primary flex items-center justify-center shadow-soft hover:scale-105 transition-transform"
                      >
                        <Play className="w-9 h-9 text-white fill-white ml-1" />
                      </button>
                      <span className="text-xs font-semibold uppercase tracking-widest text-white">
                        Click to Play Promotional Video
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zyn-line">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-zyn-cloud text-zyn-blue border border-zyn-blue/30">
                      {activeVideo.category || 'AI Promo'}
                    </span>
                    {activeVideo.duration_label && (
                      <span className="inline-flex items-center gap-1 text-xs text-zyn-muted">
                        <Clock className="w-3.5 h-3.5" /> {activeVideo.duration_label}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-zyn-ink">{activeVideo.title}</h3>
                  {activeVideo.description && (
                    <p className="text-sm text-zyn-body leading-relaxed max-w-3xl">{activeVideo.description}</p>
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
                      className={`text-left rounded-2xl overflow-hidden zyn-card transition group ${
                        isCurrent
                          ? 'border-zyn-green/70 ring-1 ring-zyn-green/40 shadow-soft'
                          : 'border-zyn-blue/20 hover:border-zyn-blue/60'
                      }`}
                    >
                      <div className="relative aspect-video bg-zyn-cloud flex items-center justify-center overflow-hidden">
                        {vid.resolvedThumbnail ? (
                          <img
                            src={vid.resolvedThumbnail}
                            alt={vid.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 "
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-zyn-cloud to-zyn-mint flex items-center justify-center">
                            <Film className="w-10 h-10 text-zyn-blue/60" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-zyn-ink/25 flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full zyn-btn-primary flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                          </span>
                        </div>
                        {vid.duration_label && (
                          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-zyn-ink/85 text-[11px] font-mono text-white">
                            {vid.duration_label}
                          </span>
                        )}
                      </div>
                      <div className="p-4 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zyn-blue">
                          {vid.category || 'AI Promo'}
                        </span>
                        <h4 className="font-display font-bold text-sm text-zyn-ink line-clamp-1">{vid.title}</h4>
                        {vid.description && (
                          <p className="text-xs text-zyn-muted line-clamp-2">{vid.description}</p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="relative rounded-3xl overflow-hidden zyn-card border border-zyn-blue/30 shadow-soft p-8 sm:p-12 text-center zyn-grid-bg">
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-zyn-cloud border border-zyn-blue/40 flex items-center justify-center shadow-soft">
                <Tv className="w-8 h-8 text-zyn-blue" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-zyn-ink">
                Follow Our Latest Videos
              </h3>
              <p className="text-sm sm:text-base text-zyn-body leading-relaxed">
                Watch course spotlights, project showcases and tech reels on our YouTube channel and Instagram.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zyn-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white shadow-soft"
                >
                  <Youtube className="w-4 h-4" /> Visit Our YouTube Channel
                </a>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-zyn-green border border-zyn-green/40 bg-zyn-mint hover:bg-white hover:border-zyn-green transition"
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
