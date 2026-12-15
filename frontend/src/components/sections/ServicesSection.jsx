import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, MessageCircle, ArrowUpRight, X, Sparkles, Cpu, ListChecks, PackageCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { ServiceIcon } from '../common/TechLogos';
import { resolveAssetUrl } from '../../services/api';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function ServicesSection({ onRequestQuote }) {
  const { services, settings } = useSite();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(services.map((s) => s.category || 'Web Development')));
    return ['All', ...cats];
  }, [services]);

  const filtered = activeCategory === 'All'
    ? services
    : services.filter((s) => (s.category || 'Web Development') === activeCategory);

  return (
    <section id="services" className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-green">
            Your Vision, Our Development
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Complete Web &amp; Software <span className="text-zyn-cyan">Services</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Click any service below to view its full overview, features, technologies, business benefits, development process, and deliverables.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-zyn-cyan to-zyn-green text-slate-950 font-bold shadow-glow-green'
                  : 'zyn-glass text-slate-300 hover:text-white hover:border-zyn-cyan/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean Compact Service Cards (Details hidden until clicked) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service, idx) => {
            const waUrl = buildWhatsAppUrl(
              settings.whatsapp_number || settings.primary_phone || '9344603824',
              `Hello Zynovate Technologies! I need a quote for "${service.title}". Please connect with me.`
            );

            return (
              <motion.div
                key={service.id || service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 6) * 0.04 }}
                className="zyn-glass rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-zyn-green/55 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-zyn-blue/20 border border-zyn-cyan/30 flex items-center justify-center overflow-hidden shrink-0">
                      {service.icon_url ? (
                        <img src={resolveAssetUrl(service.icon_url)} alt={service.title} className="w-8 h-8 object-contain" />
                      ) : (
                        <ServiceIcon iconKey={service.icon_key} className="w-6 h-6 text-zyn-cyan" />
                      )}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-zyn-cyan/10 text-zyn-cyan border border-zyn-cyan/25">
                      {service.category || 'Web Development'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-left group"
                  >
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-zyn-cyan transition-colors">
                      {service.title}
                    </h3>
                  </button>
                </div>

                <div className="pt-3 border-t border-white/10 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-zyn-cyan bg-zyn-cyan/10 hover:bg-zyn-cyan/20 border border-zyn-cyan/30 transition inline-flex items-center justify-center gap-1.5"
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onRequestQuote?.(service.title)}
                      className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl zyn-btn-primary text-xs font-semibold text-white transition"
                    >
                      Request a Quote <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`WhatsApp quote for ${service.title}`}
                      className="p-2.5 rounded-xl bg-zyn-green/15 border border-zyn-green/40 text-zyn-green hover:bg-zyn-green/25 transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detailed Service Modal (Shown ONLY on button click) */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto zyn-glass bg-zyn-deep/95 rounded-3xl p-6 sm:p-8 border border-zyn-green/35 shadow-glow space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zyn-cyan hover:text-white mb-2"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
                  </button>
                  <div className="text-xs font-bold uppercase tracking-widest text-zyn-cyan">{selectedService.category || 'Web Development'}</div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">{selectedService.title}</h3>
                  <p className="text-sm text-zyn-green font-medium mt-1.5">{selectedService.overview}</p>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{selectedService.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-5">
                  <div>
                    <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2.5">
                      <ListChecks className="w-4 h-4 text-zyn-cyan" /> Key Features
                    </h4>
                    <ul className="space-y-1.5">
                      {(selectedService.features || []).map((f, i) => (
                        <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                          <Check className="w-4 h-4 text-zyn-green shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedService.benefits?.length > 0 && (
                    <div>
                      <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2.5">
                        <Sparkles className="w-4 h-4 text-zyn-green" /> Business Benefits
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedService.benefits.map((b, i) => (
                          <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-zyn-cyan mt-1.5 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="space-y-5">
                  <div>
                    <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2.5">
                      <Cpu className="w-4 h-4 text-zyn-cyan" /> Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(selectedService.technologies || []).map((t) => (
                        <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-zyn-navy border border-zyn-cyan/30 text-zyn-cyan">{t}</span>
                      ))}
                    </div>
                  </div>

                  {selectedService.process?.length > 0 && (
                    <div>
                      <h4 className="font-display font-bold text-base text-white mb-2.5">Development Process</h4>
                      <div className="space-y-1.5">
                        {selectedService.process.map((step, i) => (
                          <div key={i} className="text-xs sm:text-sm text-slate-200 bg-zyn-navy/60 border border-white/5 px-3 py-2 rounded-xl">
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedService.deliverables?.length > 0 && (
                    <div>
                      <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2">
                        <PackageCheck className="w-4 h-4 text-zyn-green" /> Deliverables
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedService.deliverables.map((d, i) => (
                          <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                            <Check className="w-4 h-4 text-zyn-cyan shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 bg-white/5 hover:bg-white/10"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Services
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onRequestQuote?.(title);
                  }}
                  className="zyn-btn-primary px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-glow inline-flex items-center gap-2"
                >
                  Request a Quote for {selectedService.title} <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
