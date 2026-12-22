import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Play, Briefcase, Rocket, Code2, ShieldCheck, Users, ArrowRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import HeroVisual from './HeroVisual';
import { resolveHero, splitBrand } from '../../utils/brand';

// Four short trust points shown under the headline (same as the approved design).
const FEATURES = [
  { icon: Code2, title: 'Modern', sub: 'Development', tone: 'blue' },
  { icon: Rocket, title: 'High', sub: 'Performance', tone: 'green' },
  { icon: ShieldCheck, title: 'Secure', sub: 'Solutions', tone: 'green' },
  { icon: Users, title: 'Expert', sub: 'Support', tone: 'blue' },
];

const HIGHLIGHT_WORDS = { ideas: 'text-zyn-blue', reality: 'text-zyn-green' };

function Highlighted({ text }) {
  return text.split(/(\s+)/).map((part, i) => {
    const color = HIGHLIGHT_WORDS[part.toLowerCase()];
    return color ? (
      <span key={i} className={`${color} font-bold`}>{part}</span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    );
  });
}

export default function HeroSection({ onOpenServiceEnquiry }) {
  const { settings, promotionalVideos = [] } = useSite();
  const [brandFirst, brandSecond] = splitBrand(settings.company_name);
  const hero = resolveHero(settings);
  const hasVideo = promotionalVideos.length > 0 || Boolean(settings.training_video_url);

  return (
    <section id="home" className="relative pt-28 pb-14 lg:pt-32 lg:pb-16 overflow-hidden bg-gradient-to-b from-white via-zyn-mist to-white">
      {/* Decorative corner shapes (match the approved design) */}
      <svg className="pointer-events-none absolute -top-1 -left-1 w-44 sm:w-56 h-auto" viewBox="0 0 220 170" aria-hidden="true">
        <defs>
          <linearGradient id="zynCornerGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#34B404" />
            <stop offset="1" stopColor="#34B404" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path d="M0 0H210C140 18 60 70 0 160Z" fill="url(#zynCornerGreen)" />
        <path d="M0 0H130C80 18 30 52 0 104Z" fill="#17800F" opacity="0.35" />
      </svg>
      <svg className="pointer-events-none absolute -bottom-1 -right-1 w-52 sm:w-72 h-auto" viewBox="0 0 300 150" aria-hidden="true">
        <defs>
          <linearGradient id="zynCornerBlue" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#0888D8" />
            <stop offset="1" stopColor="#0888D8" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path d="M300 150H0C90 130 190 90 300 10Z" fill="url(#zynCornerBlue)" />
        <path d="M300 150H120C190 138 250 108 300 60Z" fill="#34B404" opacity="0.55" />
      </svg>
      <div className="pointer-events-none absolute right-6 top-24 w-32 h-24 zyn-grid-bg hidden lg:block" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zyn-mint border border-zyn-green/40 text-sm font-semibold text-zyn-ink">
              <Rocket className="w-4 h-4 text-zyn-blue" aria-hidden="true" />
              <span>{settings.tagline || 'Learn • Build • Deploy'}</span>
            </div>

            <h1 aria-label={[brandFirst, brandSecond].filter(Boolean).join(' ')} className="leading-none">
              {/* Wordmark. "Technologies" is already shown in the header logo, so it is kept for screen readers only.
                  The real company name is always in the heading text (search engines / screen readers / copy-paste). */}
              {brandFirst.trim().toLowerCase() === 'zynovate' ? (
                /* Brand artwork: bold italic capitals with a glossy 3D bevel (pre-rendered image, so it looks identical in every browser).
                   All sizes below are in em so the artwork scales with the heading size set by .zyn-wm. */
                <span className="zyn-wm relative block" style={{ width: '5.33em', height: '0.84em' }}>
                  <img
                    src="/assets/zynovate-wordmark-1054.webp"
                    srcSet="/assets/zynovate-wordmark-640.webp 640w, /assets/zynovate-wordmark-1054.webp 1054w"
                    sizes="(min-width: 1024px) 511px, (min-width: 640px) 444px, 302px"
                    alt=""
                    aria-hidden="true"
                    width="1054"
                    height="195"
                    fetchpriority="high"
                    decoding="async"
                    className="absolute max-w-none select-none"
                    style={{ left: '-0.075em', top: '-0.0167em', width: '5.5474em', height: '1.0263em' }}
                  />
                  <span className="sr-only">{brandFirst}</span>
                </span>
              ) : (
                /* Any other company name (set in the admin panel): same style drawn with CSS text */
                <span className="zyn-wm zyn-wordmark-wrap block w-fit" data-text={brandFirst}>
                  <span className="zyn-wordmark">{brandFirst}</span>
                </span>
              )}
              {brandSecond && <span className="sr-only"> {brandSecond}</span>}
            </h1>

            <p className="font-display text-2xl sm:text-3xl font-semibold text-zyn-ink">
              <Highlighted text={hero.heading} />
            </p>

            <p className="text-base sm:text-lg text-zyn-body max-w-xl leading-relaxed">{hero.subtitle}</p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#courses"
                className="zyn-btn-green inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold shadow-soft"
              >
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
                Explore Courses
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              {hasVideo ? (
                <a
                  href="#promo-videos"
                  className="zyn-btn-outline inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  Watch Demo
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenServiceEnquiry?.('')}
                  className="zyn-btn-outline inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold"
                >
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  Request a Quote
                </button>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Trust points */}
        <ul className="mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {FEATURES.map(({ icon: Icon, title, sub, tone }) => (
            <li
              key={title}
              className="zyn-card rounded-2xl px-4 sm:px-6 py-4 flex items-center gap-3 sm:gap-4"
            >
              <Icon
                className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 ${tone === 'green' ? 'text-zyn-green' : 'text-zyn-sky'}`}
                aria-hidden="true"
              />
              <span className="font-display font-bold text-zyn-ink leading-tight text-sm sm:text-base">
                {title}
                <span className="block font-medium text-zyn-body">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
