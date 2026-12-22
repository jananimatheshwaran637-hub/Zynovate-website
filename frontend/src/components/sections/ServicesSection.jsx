import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, MessageCircle, ArrowUpRight, X, Sparkles, Cpu, ListChecks, PackageCheck, ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { ServiceIcon } from '../common/TechLogos';
import { resolveAssetUrl } from '../../services/api';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import useModalA11y from '../../hooks/useModalA11y';

// Show the first few services only; the rest open with one click (keeps the page short and clear).
const INITIAL_COUNT = 6;

export default function ServicesSection({ onRequestQuote }) {
  const { services, settings } = useSite();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const dialogRef = useModalA11y(Boolean(selectedService), () => setSelectedService(null));

  const categories = useMemo(() => {
    const cats = Array.from(new Set(services.map((s) => s.category || 'Web Development')));
    return ['All', ...cats];
  }, [services]);

  const filtered = activeCategory === 'All'
    ? services
    : services.filter((s) => (s.category || 'Web Development') === activeCategory);

  const waNumber = settings.whatsapp_number || settings.primary_phone || '9344603824';
  const generalWaUrl = buildWhatsAppUrl(waNumber, 'Hello Zynovate Technologies! I would like to discuss a project and get a quote.');
  const serviceWaUrl = (title) => buildWhatsAppUrl(waNumber, `Hello Zynovate Technologies! I need a quote for "${title}". Please connect with me.`);

  const canExpand = activeCategory === 'All' && filtered.length > INITIAL_COUNT;
  const visible = canExpand && !showAll ? filtered.slice(0, INITIAL_COUNT) : filtered;

  return (
    <section id="services" className="py-14 lg:py-20 bg-white">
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
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zyn-ink mt-2">
            Complete Web &amp; Software <span className="text-zyn-blue">Services</span>
          </h2>
          <p className="mt-3 text-zyn-body text-sm sm:text-base">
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
                  ? 'zyn-btn-primary text-white font-bold shadow-soft'
                  : 'zyn-card text-zyn-body hover:text-zyn-ink hover:border-zyn-blue/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service cards: one clear action per card (details open in a dialog) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((service, idx) => (
            <motion.article
              key={service.id || service.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 6) * 0.04 }}
              className="group relative zyn-card rounded-2xl p-6 flex flex-col gap-4 hover:border-zyn-blue/60 hover:-translate-y-1 hover:shadow-lift transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-zyn-blue"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-xl bg-zyn-cloud border border-zyn-blue/30 flex items-center justify-center overflow-hidden shrink-0">
                  {service.icon_url ? (
                    <img src={resolveAssetUrl(service.icon_url)} alt="" width="32" height="32" loading="lazy" decoding="async" className="w-8 h-8 object-contain" />
                  ) : (
                    <ServiceIcon iconKey={service.icon_key} className="w-6 h-6 text-zyn-blue" />
                  )}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-zyn-cloud text-zyn-blue border border-zyn-blue/25 text-right">
                  {service.category || 'Web Development'}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg leading-snug text-zyn-ink group-hover:text-zyn-blue transition-colors">
                {/* Stretched button: the whole card is clickable, but there is a single control for keyboards and screen readers */}
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="text-left focus:outline-none focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
                >
                  {service.title}
                </button>
              </h3>

              {(service.overview || service.description) && (
                <p className="text-sm text-zyn-body leading-relaxed line-clamp-3">{service.overview || service.description}</p>
              )}

              <span className="mt-auto pt-4 border-t border-zyn-line inline-flex items-center gap-1.5 text-sm font-semibold text-zyn-blue group-hover:gap-2.5 transition-all">
                View service details <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </motion.article>
          ))}
        </div>

        {canExpand && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="zyn-btn-outline inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold"
            >
              {showAll ? 'Show fewer services' : `Show all ${filtered.length} services`}
              <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* One section-level call to action instead of a button on every card */}
        <div className="mt-12 zyn-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 text-center md:text-left">
          <div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-zyn-ink">Have a project in mind?</h3>
            <p className="text-sm text-zyn-body mt-1">Share your requirements and our team will get back to you with a suitable solution and quote.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onRequestQuote?.('')}
              className="zyn-btn-primary px-6 py-3 rounded-xl text-sm font-bold text-white inline-flex items-center gap-2"
            >
              Request a Quote <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noreferrer"
              className="zyn-btn-outline px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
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
            className="fixed inset-0 z-50 bg-zyn-ink/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedService.title} — service details`}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="outline-none w-full max-w-4xl max-h-[90vh] overflow-y-auto zyn-card rounded-3xl p-6 sm:p-8 border border-zyn-green/35 shadow-soft space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-zyn-line">
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zyn-blue hover:text-zyn-ink mb-2"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
                  </button>
                  <div className="text-xs font-bold uppercase tracking-widest text-zyn-blue">{selectedService.category || 'Web Development'}</div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-zyn-ink mt-1">{selectedService.title}</h3>
                  <p className="text-sm text-zyn-green font-medium mt-1.5">{selectedService.overview}</p>
                  <p className="text-sm text-zyn-body mt-2 leading-relaxed">{selectedService.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="p-2 rounded-xl bg-zyn-mist hover:bg-zyn-cloud text-zyn-body hover:text-zyn-ink shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-5">
                  <div>
                    <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2 mb-2.5">
                      <ListChecks className="w-4 h-4 text-zyn-blue" /> Key Features
                    </h4>
                    <ul className="space-y-1.5">
                      {(selectedService.features || []).map((f, i) => (
                        <li key={i} className="text-xs sm:text-sm text-zyn-body flex items-start gap-2">
                          <Check className="w-4 h-4 text-zyn-green shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedService.benefits?.length > 0 && (
                    <div>
                      <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2 mb-2.5">
                        <Sparkles className="w-4 h-4 text-zyn-green" /> Business Benefits
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedService.benefits.map((b, i) => (
                          <li key={i} className="text-xs sm:text-sm text-zyn-body flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-zyn-blue mt-1.5 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="space-y-5">
                  <div>
                    <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2 mb-2.5">
                      <Cpu className="w-4 h-4 text-zyn-blue" /> Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(selectedService.technologies || []).map((t) => (
                        <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white border border-zyn-blue/30 text-zyn-blue">{t}</span>
                      ))}
                    </div>
                  </div>

                  {selectedService.process?.length > 0 && (
                    <div>
                      <h4 className="font-display font-bold text-base text-zyn-ink mb-2.5">Development Process</h4>
                      <div className="space-y-1.5">
                        {selectedService.process.map((step, i) => (
                          <div key={i} className="text-xs sm:text-sm text-zyn-body bg-zyn-mist border border-zyn-line px-3 py-2 rounded-xl">
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedService.deliverables?.length > 0 && (
                    <div>
                      <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2 mb-2">
                        <PackageCheck className="w-4 h-4 text-zyn-green" /> Deliverables
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedService.deliverables.map((d, i) => (
                          <li key={i} className="text-xs sm:text-sm text-zyn-body flex items-start gap-2">
                            <Check className="w-4 h-4 text-zyn-blue shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-zyn-line flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-zyn-body bg-zyn-mist hover:bg-zyn-cloud"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Services
                </button>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={serviceWaUrl(selectedService.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="zyn-btn-outline px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedService.title;
                      setSelectedService(null);
                      onRequestQuote?.(title);
                    }}
                    className="zyn-btn-primary px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-soft inline-flex items-center gap-2"
                  >
                    Request a Quote <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
