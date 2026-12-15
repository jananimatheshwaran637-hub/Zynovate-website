import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, MessageCircle, Sparkles, GraduationCap, Briefcase } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { TECH_BRAND_LOGOS } from '../common/TechLogos';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const TYPING_PHRASES = [
  'Full Stack Development (Python • Java • MERN)',
  'Data Analytics & Power BI Dashboards',
  'AI & Machine Learning Engineering',
  'Custom Business & E-Commerce Websites',
  'WhatsApp Business & API Automation',
];

export default function HeroSection({ onOpenCourseEnquiry, onOpenServiceEnquiry }) {
  const { settings } = useSite();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPING_PHRASES[phraseIdx];
    const speed = deleting ? 30 : 58;
    const timer = setTimeout(() => {
      if (!deleting && text.length < current.length) {
        setText(current.slice(0, text.length + 1));
      } else if (!deleting && text.length === current.length) {
        setTimeout(() => setDeleting(true), 1400);
      } else if (deleting && text.length > 0) {
        setText(current.slice(0, text.length - 1));
      } else {
        setDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % TYPING_PHRASES.length);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, phraseIdx]);

  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number || settings.primary_phone || '9344603824',
    'Hello Zynovate Technologies! I would like to enquire about your training programs and web development services.'
  );

  return (
    <section id="home" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden zyn-grid-bg">
      <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-zyn-blue/25 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/5 w-80 h-80 bg-zyn-green/15 rounded-full blur-[110px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full zyn-glass text-xs font-semibold tracking-widest uppercase text-zyn-cyan">
              <Sparkles className="w-3.5 h-3.5 text-zyn-green" />
              <span>{settings.tagline || 'Learn • Build • Deploy'}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] tracking-tight">
              <span className="zyn-gradient-text">
                {settings.hero_heading || 'BUILD YOUR FUTURE WITH ZYNOVATE TECHNOLOGIES'}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {settings.hero_subtitle || 'Learn Practical Skills. Build Real-World Projects. Develop Your Future.'}
            </p>

            <div className="flex items-center gap-2.5 text-sm sm:text-base font-mono text-zyn-green bg-zyn-deep/80 border border-zyn-cyan/20 rounded-xl px-4 py-3 max-w-xl">
              <Code2 className="w-4 h-4 text-zyn-cyan shrink-0" />
              <span className="truncate">{text}</span>
              <span className="w-0.5 h-5 bg-zyn-green animate-pulse shrink-0" />
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenCourseEnquiry?.('')}
                className="zyn-btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white shadow-glow"
              >
                <GraduationCap className="w-4 h-4" />
                Enquire About Courses
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenServiceEnquiry?.('')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white zyn-glass hover:border-zyn-cyan/60 transition"
              >
                <Briefcase className="w-4 h-4 text-zyn-cyan" />
                Request a Service Quote
              </button>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-zyn-green border border-zyn-green/40 bg-zyn-green/10 hover:bg-zyn-green/20 transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-zyn-cyan/30 animate-[spin_28s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-zyn-green/25 animate-[spin_20s_linear_infinite_reverse]" />

              <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-[2rem] p-3 zyn-glass shadow-glow flex items-center justify-center animate-float">
                <img
                  src="/assets/zynovate-logo.png"
                  alt="Zynovate Technologies Official Logo"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>

              {TECH_BRAND_LOGOS.slice(0, 4).map((tech, idx) => {
                const positions = ['top-2 left-4', 'top-6 right-2', 'bottom-6 left-2', 'bottom-2 right-6'];
                return (
                  <motion.div
                    key={tech.name}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3.5 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                    className={`absolute ${positions[idx]} zyn-glass p-2.5 rounded-2xl shadow-lg flex items-center gap-2`}
                  >
                    <div className="w-7 h-7 flex items-center justify-center scale-75">{tech.svg}</div>
                    <span className="text-xs font-semibold text-white pr-1 hidden sm:inline">{tech.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
