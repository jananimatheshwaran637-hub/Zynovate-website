import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { splitBrand } from '../../utils/brand';

// Keep the header short and clear: five links + one call-to-action.
const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'Courses', id: 'courses' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const { settings } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [first, second] = splitBrand(settings.company_name);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link of the section currently in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
      active === id ? 'bg-zyn-green text-white' : 'text-zyn-ink hover:text-zyn-blue hover:bg-zyn-cloud'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-white/95 backdrop-blur-md border-b border-zyn-line shadow-card' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 shrink-0" aria-label={`${settings.company_name || 'Zynovate Technologies'} — home`}>
          <img
            src="/assets/logo-96.png"
            alt=""
            width="44"
            height="44"
            className="w-11 h-11 rounded-xl shadow-card"
          />
          <span className="leading-none">
            <span className="block font-display font-bold text-xl text-zyn-ink">{first}</span>
            {second && <span className="block font-display font-medium text-lg text-zyn-body -mt-0.5">{second}</span>}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={linkClass(item.id)} aria-current={active === item.id ? 'true' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="zyn-btn-primary hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold shadow-soft"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2.5 rounded-xl border border-zyn-line bg-white text-zyn-ink"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="lg:hidden bg-white border-b border-zyn-line px-4 pb-5 pt-2">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`${linkClass(item.id)} text-base`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="zyn-btn-primary mt-3 flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
