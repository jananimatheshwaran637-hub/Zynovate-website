import React from 'react';
import { Phone, Globe, Mail, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { resolveContactEmail, safeHttpUrl, websiteHref, websiteLabel } from '../../utils/siteUrl';

const DEFAULT_INSTAGRAM = 'https://www.instagram.com/zynovatetechnologies?hvrq=MnF4OGd3ZmdqdHg3';
const DEFAULT_YOUTUBE = 'https://www.youtube.com/@zynovatetechnologies';

export default function Footer() {
  const { settings } = useSite();
  const year = new Date().getFullYear();

  const email = resolveContactEmail(settings);
  const siteHref = websiteHref(settings.website_url);
  const siteLabel = websiteLabel(settings.website_url);
  const instagramUrl =
    settings.social_instagram && settings.social_instagram !== 'https://instagram.com'
      ? safeHttpUrl(settings.social_instagram) || DEFAULT_INSTAGRAM
      : DEFAULT_INSTAGRAM;
  const youtubeUrl =
    settings.social_youtube && settings.social_youtube !== 'https://youtube.com'
      ? safeHttpUrl(settings.social_youtube) || DEFAULT_YOUTUBE
      : DEFAULT_YOUTUBE;
  const linkedinUrl =
    settings.social_linkedin && settings.social_linkedin !== 'https://linkedin.com'
      ? safeHttpUrl(settings.social_linkedin)
      : '';

  return (
    <footer className="bg-[#01071F] border-t border-zyn-cyan/15 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/assets/zynovate-logo.png" alt="Zynovate Technologies" className="w-11 h-11 rounded-xl shadow-glow" />
              <div>
                <h3 className="font-display font-bold text-lg text-white">{settings.company_name || 'ZYNOVATE TECHNOLOGIES'}</h3>
                <p className="text-xs text-zyn-cyan tracking-widest uppercase">{settings.tagline || 'Learn • Build • Deploy'}</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {settings.footer_description || 'Practical IT Training & Custom Software Development — Your Vision, Our Development.'}
            </p>
            <p className="text-xs font-semibold text-zyn-green">{settings.vision_motto || 'Your Vision, Our Development.'}</p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-slate-300">
              {[['Home', '#home'], ['About Us', '#about'], ['Courses', '#courses'], ['Services', '#services'], ['WhatsApp API', '#whatsapp-services'], ['Technologies', '#technologies'], ['Work Process', '#process'], ['Projects', '#projects'], ['Achievements', '#achievements'], ['Showcase', '#promo-videos'], ['FAQ', '#faq'], ['Contact', '#contact']].map(([label, href]) => (
                <li key={label}><a href={href} className="hover:text-zyn-cyan transition-colors">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-zyn-green shrink-0" />
                <a href={`tel:+91${settings.primary_phone || '9344603824'}`} className="hover:text-zyn-cyan">+91 {settings.primary_phone || '9344603824'}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-zyn-cyan shrink-0" />
                <a href={`tel:+91${settings.secondary_phone || '9360742844'}`} className="hover:text-zyn-cyan">+91 {settings.secondary_phone || '9360742844'}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-zyn-cyan shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-zyn-cyan break-all">{email}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-zyn-green shrink-0" />
                <a href={siteHref} target="_blank" rel="noopener noreferrer" className="hover:text-zyn-cyan">{siteLabel}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Follow &amp; Connect</h4>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Zynovate Technologies on Instagram"
                title="Instagram"
                className="w-11 h-11 rounded-xl zyn-glass flex items-center justify-center text-slate-200 hover:text-zyn-cyan hover:border-zyn-cyan/60 hover:shadow-glow transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to Zynovate Technologies on YouTube"
                title="YouTube"
                className="w-11 h-11 rounded-xl zyn-glass flex items-center justify-center text-slate-200 hover:text-zyn-green hover:border-zyn-green/60 hover:shadow-glow-green transition"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${email}`}
                aria-label="Email Zynovate Technologies"
                title={`Email: ${email}`}
                className="w-11 h-11 rounded-xl zyn-glass flex items-center justify-center text-slate-200 hover:text-zyn-cyan hover:border-zyn-cyan/60 hover:shadow-glow transition"
              >
                <Mail className="w-5 h-5" />
              </a>
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-11 h-11 rounded-xl zyn-glass flex items-center justify-center text-slate-200 hover:text-zyn-cyan hover:border-zyn-cyan/60 transition"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
            </div>
            <div className="mt-6">
              <a href="/admin/login" className="text-xs text-slate-500 hover:text-zyn-cyan transition-colors">Admin Portal Login →</a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {year} {settings.company_name || 'ZYNOVATE TECHNOLOGIES'}. All rights reserved.</p>
          <p>Learn • Build • Deploy | {siteLabel}</p>
        </div>
      </div>
    </footer>
  );
}
