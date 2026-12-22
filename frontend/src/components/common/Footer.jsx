import React from 'react';
import { Phone, Globe, Mail, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { resolveContactEmail, safeHttpUrl, websiteHref, websiteLabel } from '../../utils/siteUrl';
import { displayName } from '../../utils/brand';

const DEFAULT_INSTAGRAM = 'https://www.instagram.com/zynovatetechnologies?hvrq=MnF4OGd3ZmdqdHg3';
const DEFAULT_YOUTUBE = 'https://www.youtube.com/@zynovatetechnologies';

const QUICK_LINKS = [
  ['Home', '#home'],
  ['Courses', '#courses'],
  ['Services', '#services'],
  ['WhatsApp API', '#whatsapp-services'],
  ['Projects', '#projects'],
  ['Work Process', '#process'],
  ['Technologies', '#technologies'],
  ['About Us', '#about'],
  ['Achievements', '#achievements'],
  ['Showcase', '#promo-videos'],
  ['FAQ', '#faq'],
  ['Contact', '#contact'],
];

const socialClass =
  'w-11 h-11 rounded-xl bg-white border border-zyn-line shadow-card flex items-center justify-center text-zyn-ink hover:text-white hover:bg-zyn-blue hover:border-zyn-blue transition';

export default function Footer() {
  const { settings } = useSite();
  const year = new Date().getFullYear();

  const name = displayName(settings.company_name);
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
    <footer className="bg-white border-t border-zyn-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/assets/logo-96.png" alt="" width="44" height="44" loading="lazy" className="w-11 h-11 rounded-xl shadow-card" />
              <div>
                <p className="font-display font-bold text-lg text-zyn-ink leading-tight">{name}</p>
                <p className="text-xs font-semibold text-zyn-green tracking-wide">{settings.tagline || 'Learn • Build • Deploy'}</p>
              </div>
            </div>
            <p className="text-sm text-zyn-body leading-relaxed">
              {settings.footer_description || 'Practical IT Training & Custom Software Development — Your Vision, Our Development.'}
            </p>
            <p className="text-sm font-semibold text-zyn-blue">{settings.vision_motto || 'Your Vision, Our Development.'}</p>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="font-display font-bold text-zyn-ink mb-4">Quick Links</h2>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-zyn-body">
              {QUICK_LINKS.map(([label, href]) => (
                <li key={label}><a href={href} className="hover:text-zyn-blue transition-colors">{label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display font-bold text-zyn-ink mb-4">Contact</h2>
            <ul className="space-y-3 text-sm text-zyn-body">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-zyn-green shrink-0" aria-hidden="true" />
                <a href={`tel:+91${settings.primary_phone || '9344603824'}`} className="hover:text-zyn-blue">+91 {settings.primary_phone || '9344603824'}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-zyn-green shrink-0" aria-hidden="true" />
                <a href={`tel:+91${settings.secondary_phone || '9360742844'}`} className="hover:text-zyn-blue">+91 {settings.secondary_phone || '9360742844'}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-zyn-blue shrink-0" aria-hidden="true" />
                <a href={`mailto:${email}`} className="hover:text-zyn-blue break-all">{email}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-zyn-blue shrink-0" aria-hidden="true" />
                <a href={siteHref} target="_blank" rel="noopener noreferrer" className="hover:text-zyn-blue">{siteLabel}</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display font-bold text-zyn-ink mb-4">Follow &amp; Connect</h2>
            <div className="flex flex-wrap items-center gap-3">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Follow ${name} on Instagram`} title="Instagram" className={socialClass}>
                <Instagram className="w-5 h-5" />
              </a>
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Subscribe to ${name} on YouTube`} title="YouTube" className={socialClass}>
                <Youtube className="w-5 h-5" />
              </a>
              <a href={`mailto:${email}`} aria-label={`Email ${name}`} title={`Email: ${email}`} className={socialClass}>
                <Mail className="w-5 h-5" />
              </a>
              {linkedinUrl && (
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`} title="LinkedIn" className={socialClass}>
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
            </div>
            <div className="mt-6">
              <a href="/admin/login" rel="nofollow" className="text-xs text-zyn-muted hover:text-zyn-blue transition-colors">Admin Portal Login →</a>
            </div>
          </div>
        </div>
      </div>

      <div className="zyn-band text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p>© {year} {name}. All rights reserved.</p>
          <p className="font-semibold">Learn • Build • Deploy | {siteLabel}</p>
        </div>
      </div>
    </footer>
  );
}
