import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, GraduationCap, Briefcase } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Services', href: '#services' },
  { label: 'WhatsApp', href: '#whatsapp-services' },
  { label: 'Process', href: '#process' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenCourseEnquiry, onOpenServiceEnquiry }) {
  const { settings } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-zyn-navy/90 backdrop-blur-xl border-b border-zyn-cyan/15 shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <img src="/assets/zynovate-logo.png" alt="Zynovate Technologies Official Logo" className="w-11 h-11 rounded-xl shadow-glow group-hover:scale-105 transition-transform" />
          <div>
            <div className="font-display font-bold text-sm sm:text-base tracking-wide text-white leading-tight">{settings.company_name || 'ZYNOVATE TECHNOLOGIES'}</div>
            <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.18em] text-zyn-cyan uppercase">{settings.tagline || 'Learn • Build • Deploy'}</div>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-5" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="text-xs font-medium text-slate-200 hover:text-zyn-cyan transition-colors">{item.label}</a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button type="button" onClick={() => onOpenCourseEnquiry?.('')} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zyn-green border border-zyn-green/40 bg-zyn-green/10 hover:bg-zyn-green/20 transition">
            <GraduationCap className="w-3.5 h-3.5" /> Enquire Courses
          </button>
          <button type="button" onClick={() => onOpenServiceEnquiry?.('')} className="zyn-btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-glow">
            Request Quote <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <button type="button" onClick={() => setOpen((v) => !v)} className="xl:hidden p-2 rounded-lg border border-zyn-cyan/25 text-white" aria-label="Toggle Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden bg-zyn-deep/95 backdrop-blur-xl border-b border-zyn-cyan/20 px-4 pb-5 pt-2 space-y-1.5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block py-2 px-3 rounded-lg text-sm font-medium text-slate-100 hover:bg-zyn-cyan/10 hover:text-zyn-cyan">{item.label}</a>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-2 pt-3 border-t border-white/10">
            <button type="button" onClick={() => { setOpen(false); onOpenCourseEnquiry?.(''); }} className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-zyn-cyan to-zyn-green">
              <GraduationCap className="w-4 h-4" /> Enquire About Courses
            </button>
            <button type="button" onClick={() => { setOpen(false); onOpenServiceEnquiry?.(''); }} className="zyn-btn-primary flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white">
              <Briefcase className="w-4 h-4" /> Request a Service Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
