import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Trophy, Layers } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { resolveAssetUrl } from '../../services/api';
import { safeHttpUrl } from '../../utils/siteUrl';

export default function ProjectsSection() {
  const { projects, settings } = useSite();

  return (
    <section id="projects" className="py-14 lg:py-20 bg-zyn-mist">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-blue">
              Our Work
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-zyn-ink mt-2">
              Projects & <span className="text-zyn-green">Real-World Delivery</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-zyn-mint border border-zyn-green/45 shadow-soft">
            <Trophy className="w-6 h-6 text-zyn-green shrink-0" />
            <span className="text-sm sm:text-base font-bold text-zyn-ink">
              {settings.project_highlight_banner || 'Successfully Delivered a Project Worth ₹50,000+'}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="zyn-card rounded-2xl overflow-hidden flex flex-col justify-between hover:border-zyn-blue/60 transition"
            >
              <div>
                <div className="h-48 bg-gradient-to-br from-zyn-cloud via-white to-zyn-mint relative flex items-center justify-center overflow-hidden">
                  {project.image_url ? (
                    <img
                      src={resolveAssetUrl(project.image_url)}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-zyn-blue/70">
                      <Layers className="w-12 h-12" />
                      <span className="text-xs font-mono uppercase tracking-widest">{project.category}</span>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white border border-zyn-blue/35 text-zyn-blue shadow-card">
                    {project.category}
                  </span>
                  <span className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-zyn-mint border border-zyn-green/50 text-zyn-green shadow-card">
                    {project.status}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display font-bold text-xl text-zyn-ink mb-2">{project.title}</h3>
                  <p className="text-sm text-zyn-body leading-relaxed mb-4">{project.description}</p>

                  {Number(project.project_value_inr) > 0 && (
                    <div className="inline-block text-xs font-bold text-zyn-green bg-zyn-mint border border-zyn-green/30 px-3 py-1 rounded-lg mb-4">
                      Project Value: ₹{Number(project.project_value_inr).toLocaleString('en-IN')}+
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {(project.technologies || []).map((t) => (
                      <span key={t} className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-zyn-mist border border-zyn-blue/25 text-zyn-blue">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {safeHttpUrl(project.live_demo_url) && (
                <div className="px-6 pb-6">
                  <a
                    href={safeHttpUrl(project.live_demo_url)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zyn-blue hover:text-zyn-green transition"
                  >
                    View Live Demo
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
