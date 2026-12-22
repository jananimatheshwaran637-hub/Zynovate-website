import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Lock, Search, ShoppingCart, Heart, Smartphone, ShieldCheck } from 'lucide-react';

/*
  Hero visual for visitors who want a website built: a browser window that "assembles" three
  kinds of sites in turn (business website, online store, web dashboard) with a phone showing
  the mobile version. Everything is drawn with HTML/CSS (no images, no third-party scripts).
  - The demo sites use generic placeholder branding ("YourBrand") - they are examples, not client claims.
  - One timer switches the demo; it pauses when off-screen / tab hidden and stops with prefers-reduced-motion.
  - Decorative: the mock-ups are aria-hidden; only the three small tab buttons are interactive.
*/

const CYCLE_MS = 6500;
const BASE_W = 640; // virtual canvas of the desktop mock-ups (scaled to fit)
const BASE_H = 400;
const PHONE_W = 150;
const PHONE_H = 300;

const TABS = [
  { label: 'Business Websites', url: 'yourbusiness.com' },
  { label: 'Online Stores', url: 'yourstore.com' },
  { label: 'Web Apps', url: 'app.yourcompany.com' },
];

/* ---------- helpers ---------- */

function useFitScale(baseW) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setScale(el.clientWidth / baseW || 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseW]);
  return [ref, scale];
}

function useAutoCycle(count) {
  const rootRef = useRef(null);
  const reduceMotion = useMemo(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    []
  );
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const el = rootRef.current;
    if (!el) return undefined;
    let inView = true;
    let tabVisible = !document.hidden;
    const sync = () => setRunning(inView && tabVisible);
    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: 0.15 });
    io.observe(el);
    const onVisibility = () => { tabVisible = !document.hidden; sync(); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !running) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), CYCLE_MS);
    return () => clearTimeout(id);
  }, [index, running, reduceMotion, count]);

  return { index, setIndex, rootRef, running, reduceMotion };
}

// "rise" = fade/slide in, staggered by --d. Only runs while its design is active (see index.css).
const rise = (d) => ({ '--d': `${d}s` });

/* ---------- desktop designs (640 x 400 virtual px) ---------- */

function BusinessSite() {
  return (
    <div className="w-[640px] h-[400px] bg-white text-zyn-ink font-sans overflow-hidden">
      <div className="sc-rise flex items-center justify-between px-8 h-14 border-b border-zyn-line" style={rise(0.1)}>
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-md bg-gradient-to-br from-zyn-blue to-zyn-leaf" />
          <span className="font-display font-bold text-sm">YourBrand</span>
        </div>
        <div className="flex items-center gap-5 text-[11px] font-medium text-zyn-body">
          <span>Home</span><span>Services</span><span>About</span><span>Contact</span>
          <span className="px-3 py-1.5 rounded-full bg-zyn-blue text-white font-semibold">Get a Quote</span>
        </div>
      </div>
      <div className="flex gap-6 px-8 pt-7">
        <div className="w-[290px]">
          <span className="sc-rise inline-block px-2.5 py-1 rounded-full bg-zyn-mint text-zyn-green text-[10px] font-bold" style={rise(0.25)}>Welcome to YourBrand</span>
          <h3 className="sc-rise mt-3 font-display font-bold text-[31px] leading-[1.1]" style={rise(0.35)}>
            Grow your business <span className="text-zyn-blue">online</span>
          </h3>
          <p className="sc-rise mt-3 text-[12px] leading-relaxed text-zyn-body" style={rise(0.45)}>
            A fast, modern website that builds trust and turns visitors into customers.
          </p>
          <div className="sc-rise mt-4 flex gap-2.5" style={rise(0.55)}>
            <span className="px-4 py-2 rounded-lg bg-zyn-blue text-white text-[11px] font-semibold">Book a Consultation</span>
            <span className="px-4 py-2 rounded-lg border border-zyn-line text-[11px] font-semibold">Our Work</span>
          </div>
        </div>
        <div className="sc-rise relative flex-1" style={rise(0.45)}>
          <div className="h-[172px] rounded-2xl bg-gradient-to-br from-zyn-deep via-zyn-blue to-zyn-sky overflow-hidden relative">
            <span className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
            <span className="absolute right-10 bottom-[-30px] w-28 h-28 rounded-full bg-zyn-leaf/40" />
            <div className="absolute left-4 top-4 right-4 flex items-end gap-1.5 h-[70px]">
              {[38, 55, 46, 70, 62, 88].map((h, i) => (
                <span key={i} className="flex-1 rounded-t bg-white/35" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="sc-rise absolute -left-5 bottom-3 bg-white rounded-xl shadow-lift border border-zyn-line px-3 py-2 flex items-center gap-2" style={rise(0.85)}>
            <span className="w-6 h-6 rounded-full bg-zyn-mint text-zyn-green flex items-center justify-center text-[11px] font-bold">✓</span>
            <div className="leading-tight"><div className="text-[10px] font-bold">New enquiry</div><div className="text-[9px] text-zyn-muted">via your website</div></div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 px-8 mt-6">
        {['Fast loading', 'Mobile friendly', 'Search ready'].map((t, i) => (
          <div key={t} className="sc-rise rounded-xl border border-zyn-line p-3.5" style={rise(0.65 + i * 0.1)}>
            <span className={`block w-7 h-7 rounded-lg ${i === 1 ? 'bg-zyn-mint' : 'bg-zyn-cloud'}`} />
            <div className="mt-2 text-[12px] font-bold">{t}</div>
            <div className="mt-1.5 h-1.5 w-4/5 rounded bg-zyn-line" />
            <div className="mt-1 h-1.5 w-3/5 rounded bg-zyn-line" />
          </div>
        ))}
      </div>
    </div>
  );
}

const PRODUCTS = [
  { name: 'Classic Sneakers', price: '₹2,499', tone: 'from-zyn-blue to-zyn-sky' },
  { name: 'Smart Watch', price: '₹4,999', tone: 'from-zyn-green to-zyn-leaf' },
  { name: 'Travel Backpack', price: '₹1,799', tone: 'from-zyn-deep to-zyn-blue' },
  { name: 'Headphones', price: '₹3,299', tone: 'from-zyn-sky to-zyn-leaf' },
];

function StoreSite() {
  return (
    <div className="w-[640px] h-[400px] bg-white text-zyn-ink font-sans overflow-hidden">
      <div className="sc-rise h-7 bg-gradient-to-r from-zyn-blue to-zyn-green text-white text-[10px] font-semibold flex items-center justify-center" style={rise(0.05)}>
        Free delivery on orders above ₹999
      </div>
      <div className="sc-rise flex items-center gap-4 px-6 h-14 border-b border-zyn-line" style={rise(0.15)}>
        <span className="flex items-center gap-2"><span className="w-6 h-6 rounded-md bg-gradient-to-br from-zyn-blue to-zyn-leaf" /><span className="font-display font-bold text-sm">YourStore</span></span>
        <span className="flex-1 h-8 rounded-full bg-zyn-mist border border-zyn-line flex items-center gap-2 px-3 text-[11px] text-zyn-muted"><Search className="w-3.5 h-3.5" />Search products…</span>
        <Heart className="w-4 h-4 text-zyn-body" />
        <span className="relative"><ShoppingCart className="w-[18px] h-[18px] text-zyn-ink" /><span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-zyn-green text-white text-[9px] font-bold flex items-center justify-center">3</span></span>
      </div>
      <div className="sc-rise flex items-center gap-2 px-6 pt-4" style={rise(0.3)}>
        {['All', 'New', 'Popular', 'Offers'].map((c, i) => (
          <span key={c} className={`px-3 py-1 rounded-full text-[10px] font-semibold ${i === 0 ? 'bg-zyn-blue text-white' : 'bg-zyn-mist text-zyn-body border border-zyn-line'}`}>{c}</span>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-4 px-6 pt-4">
        {PRODUCTS.map((p, i) => (
          <div key={p.name} className="sc-rise rounded-xl border border-zyn-line overflow-hidden bg-white" style={rise(0.45 + i * 0.12)}>
            <div className={`h-[108px] bg-gradient-to-br ${p.tone} relative`}>
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl bg-white/30 rotate-12" />
              <span className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-white text-[8px] font-bold text-zyn-ink">NEW</span>
            </div>
            <div className="p-2.5">
              <div className="text-[11px] font-bold leading-tight">{p.name}</div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[11px] font-bold text-zyn-blue">{p.price}</span>
                <span className="px-2 py-1 rounded-md bg-zyn-green text-white text-[8px] font-bold">Add</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="sc-rise mx-6 mt-4 rounded-xl bg-gradient-to-r from-zyn-cloud to-zyn-mint border border-zyn-line px-4 py-3 flex items-center justify-between" style={rise(1)}>
        <div><div className="text-[12px] font-bold">New season collection</div><div className="text-[10px] text-zyn-body">Up to 30% off on selected items</div></div>
        <span className="px-3 py-1.5 rounded-lg bg-zyn-blue text-white text-[10px] font-semibold">Shop Now</span>
      </div>
    </div>
  );
}

const BARS = [38, 58, 46, 72, 56, 86, 66, 94, 62, 80, 100, 76];

function DashboardSite() {
  return (
    <div className="w-[640px] h-[400px] bg-zyn-mist text-zyn-ink font-sans overflow-hidden flex">
      <div className="sc-rise w-[130px] bg-zyn-ink p-4 shrink-0" style={rise(0.05)}>
        <div className="flex items-center gap-2"><span className="w-6 h-6 rounded-md bg-gradient-to-br from-zyn-sky to-zyn-leaf" /><span className="font-display font-bold text-[12px] text-white">YourApp</span></div>
        <div className="mt-6 space-y-1.5">
          {['Overview', 'Customers', 'Orders', 'Reports', 'Settings'].map((m, i) => (
            <div key={m} className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] font-semibold ${i === 0 ? 'bg-white/10 text-white' : 'text-[#8FA3C8]'}`}>
              <span className={`w-3 h-3 rounded ${i === 0 ? 'bg-zyn-leaf' : 'bg-[#34466f]'}`} />{m}
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 p-5">
        <div className="sc-rise flex items-center justify-between" style={rise(0.15)}>
          <div><div className="font-display font-bold text-[16px]">Overview</div><div className="text-[10px] text-zyn-muted">Your business at a glance</div></div>
          <div className="flex items-center gap-2"><span className="h-7 w-28 rounded-full bg-white border border-zyn-line" /><span className="w-7 h-7 rounded-full bg-gradient-to-br from-zyn-blue to-zyn-leaf" /></div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[['Visitors', '12.4k', '+18%'], ['Orders', '1,280', '+9%'], ['Revenue', '₹4.2L', '+24%']].map(([l, v, d], i) => (
            <div key={l} className="sc-rise rounded-xl bg-white border border-zyn-line p-3" style={rise(0.3 + i * 0.1)}>
              <div className="text-[10px] text-zyn-muted font-medium">{l}</div>
              <div className="mt-1 font-display font-bold text-[20px] leading-none">{v}</div>
              <div className="mt-1.5 text-[10px] font-bold text-zyn-green">{d} this month</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-3">
          <div className="sc-rise flex-1 rounded-xl bg-white border border-zyn-line p-3.5" style={rise(0.6)}>
            <div className="flex items-center justify-between text-[11px] font-bold"><span>Sales growth</span><span className="text-[9px] font-semibold text-zyn-muted">Last 12 months</span></div>
            <div className="mt-3 flex items-end gap-1.5 h-[118px]">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className={`sc-grow flex-1 rounded-t ${i === BARS.length - 2 ? 'bg-gradient-to-t from-zyn-green to-zyn-leaf' : 'bg-gradient-to-t from-zyn-blue to-zyn-sky'}`}
                  style={{ height: `${h}%`, ...rise(0.8 + i * 0.05) }}
                />
              ))}
            </div>
          </div>
          <div className="sc-rise w-[150px] rounded-xl bg-white border border-zyn-line p-3.5" style={rise(0.75)}>
            <div className="text-[11px] font-bold">Recent orders</div>
            <div className="mt-2.5 space-y-2.5">
              {[['#1042', 'Paid'], ['#1041', 'Shipped'], ['#1040', 'Paid']].map(([id, s]) => (
                <div key={id} className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-zyn-cloud" />
                  <div className="flex-1 leading-tight"><div className="text-[10px] font-bold">{id}</div><div className="text-[9px] text-zyn-muted">YourCustomer</div></div>
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${s === 'Paid' ? 'bg-zyn-mint text-zyn-green' : 'bg-zyn-cloud text-zyn-blue'}`}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const DESKTOP = [BusinessSite, StoreSite, DashboardSite];

const BENEFITS = [
  { icon: Smartphone, label: 'Mobile responsive' },
  { icon: Search, label: 'SEO-ready' },
  { icon: ShieldCheck, label: 'Fast & secure' },
];

/* ---------- phone designs (150 x 300 virtual px) ---------- */

function PhoneBusiness() {
  return (
    <div className="w-[150px] h-[300px] bg-white overflow-hidden text-zyn-ink">
      <div className="sc-rise flex items-center justify-between px-3 h-9 border-b border-zyn-line" style={rise(0.3)}>
        <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-gradient-to-br from-zyn-blue to-zyn-leaf" /><span className="font-display font-bold text-[9px]">YourBrand</span></span>
        <span className="space-y-[2px]"><span className="block w-3 h-[2px] bg-zyn-ink" /><span className="block w-3 h-[2px] bg-zyn-ink" /><span className="block w-3 h-[2px] bg-zyn-ink" /></span>
      </div>
      <div className="px-3 pt-4">
        <div className="sc-rise font-display font-bold text-[17px] leading-[1.1]" style={rise(0.45)}>Grow your business <span className="text-zyn-blue">online</span></div>
        <div className="sc-rise mt-2 h-1.5 w-full rounded bg-zyn-line" style={rise(0.55)} />
        <div className="sc-rise mt-1 h-1.5 w-4/5 rounded bg-zyn-line" style={rise(0.6)} />
        <div className="sc-rise mt-3 inline-block px-3 py-1.5 rounded-lg bg-zyn-blue text-white text-[8px] font-semibold" style={rise(0.7)}>Get a Quote</div>
        <div className="sc-rise mt-4 h-[78px] rounded-xl bg-gradient-to-br from-zyn-deep via-zyn-blue to-zyn-sky" style={rise(0.8)} />
        <div className="sc-rise mt-3 grid grid-cols-2 gap-2" style={rise(0.95)}>
          <span className="h-9 rounded-lg border border-zyn-line" /><span className="h-9 rounded-lg border border-zyn-line" />
        </div>
      </div>
    </div>
  );
}

function PhoneStore() {
  return (
    <div className="w-[150px] h-[300px] bg-white overflow-hidden text-zyn-ink">
      <div className="sc-rise flex items-center justify-between px-3 h-9 border-b border-zyn-line" style={rise(0.3)}>
        <span className="font-display font-bold text-[9px]">YourStore</span>
        <span className="relative"><ShoppingCart className="w-3.5 h-3.5" /><span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-zyn-green text-white text-[7px] font-bold flex items-center justify-center">3</span></span>
      </div>
      <div className="px-3 pt-3">
        <div className="sc-rise h-6 rounded-full bg-zyn-mist border border-zyn-line" style={rise(0.45)} />
        <div className="mt-3 grid grid-cols-2 gap-2">
          {PRODUCTS.map((p, i) => (
            <div key={p.name} className="sc-rise rounded-lg border border-zyn-line overflow-hidden" style={rise(0.55 + i * 0.12)}>
              <div className={`h-[52px] bg-gradient-to-br ${p.tone}`} />
              <div className="p-1.5"><div className="text-[7px] font-bold leading-tight">{p.name}</div><div className="text-[8px] font-bold text-zyn-blue">{p.price}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhoneApp() {
  return (
    <div className="w-[150px] h-[300px] bg-zyn-mist overflow-hidden text-zyn-ink">
      <div className="sc-rise flex items-center justify-between px-3 h-9 bg-zyn-ink" style={rise(0.3)}>
        <span className="font-display font-bold text-[9px] text-white">YourApp</span>
        <span className="w-4 h-4 rounded-full bg-gradient-to-br from-zyn-sky to-zyn-leaf" />
      </div>
      <div className="px-3 pt-3">
        <div className="sc-rise font-display font-bold text-[12px]" style={rise(0.45)}>Overview</div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[['Visitors', '12.4k'], ['Revenue', '₹4.2L']].map(([l, v], i) => (
            <div key={l} className="sc-rise rounded-lg bg-white border border-zyn-line p-2" style={rise(0.55 + i * 0.1)}>
              <div className="text-[7px] text-zyn-muted">{l}</div><div className="font-display font-bold text-[12px] leading-tight">{v}</div><div className="text-[7px] font-bold text-zyn-green">+18%</div>
            </div>
          ))}
        </div>
        <div className="sc-rise mt-2 rounded-lg bg-white border border-zyn-line p-2" style={rise(0.8)}>
          <div className="text-[8px] font-bold">Sales growth</div>
          <div className="mt-2 flex items-end gap-1 h-[64px]">
            {BARS.slice(0, 9).map((h, i) => (
              <span key={i} className="sc-grow flex-1 rounded-t bg-gradient-to-t from-zyn-blue to-zyn-sky" style={{ height: `${h}%`, ...rise(0.95 + i * 0.05) }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const PHONE = [PhoneBusiness, PhoneStore, PhoneApp];

/* ---------- main component ---------- */

export default function HeroVisual() {
  const { index, setIndex, rootRef, running, reduceMotion } = useAutoCycle(TABS.length);
  const [deskRef, deskScale] = useFitScale(BASE_W);
  const [phoneRef, phoneScale] = useFitScale(PHONE_W);

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-[540px] pt-4 pb-4 lg:ml-auto">
      {/* soft colour wash behind the window (plain gradients, no filters) */}
      <div
        className="absolute -inset-8 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(55% 45% at 70% 30%, rgba(8,136,216,0.16), transparent 70%), radial-gradient(45% 40% at 15% 85%, rgba(52,180,4,0.14), transparent 70%)',
        }}
      />

      <div className="relative">
        {/* browser window */}
        <div className="relative rounded-2xl bg-white border border-zyn-line shadow-lift overflow-hidden" aria-hidden="true">
          <div className="flex items-center gap-2 px-4 h-9 border-b border-zyn-line bg-zyn-mist">
            <span className="w-2.5 h-2.5 rounded-full bg-zyn-line" />
            <span className="w-2.5 h-2.5 rounded-full bg-zyn-line" />
            <span className="w-2.5 h-2.5 rounded-full bg-zyn-line" />
            <span className="ml-3 flex-1 max-w-[260px] h-6 rounded-md bg-white border border-zyn-line flex items-center gap-1.5 px-2 text-[11px] text-zyn-muted">
              <Lock className="w-3 h-3 text-zyn-green shrink-0" />
              <span key={index} className="hv-pop truncate">{TABS[index].url}</span>
            </span>
          </div>
          <div ref={deskRef} className="relative overflow-hidden" style={{ height: BASE_H * deskScale }}>
            {/* page-load bar, restarts for every site */}
            <span key={index} className="sc-load absolute top-0 left-0 h-[3px] z-10 bg-gradient-to-r from-zyn-blue to-zyn-leaf" />
            <div className="absolute left-0 top-0 origin-top-left" style={{ width: BASE_W, height: BASE_H, transform: `scale(${deskScale})` }}>
              {DESKTOP.map((Site, i) => (
                <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100 is-active' : 'opacity-0'}`}>
                  <Site />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* phone: the same site on mobile */}
        <div className="absolute -right-2 sm:-right-5 -bottom-7 w-[24%] z-20" aria-hidden="true">
          <div className="rounded-[18px] border-[4px] border-zyn-ink bg-zyn-ink shadow-lift overflow-hidden">
            <div ref={phoneRef} className="relative overflow-hidden rounded-[13px]" style={{ height: PHONE_H * phoneScale }}>
              <div className="absolute left-0 top-0 origin-top-left" style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${phoneScale})` }}>
                {PHONE.map((Screen, i) => (
                  <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100 is-active' : 'opacity-0'}`}>
                    <Screen />
                  </div>
                ))}
              </div>
              <span className="absolute left-1/2 top-1 -translate-x-1/2 w-8 h-1 rounded-full bg-zyn-ink/80" />
            </div>
          </div>
        </div>

      </div>

      {/* switch between the demo sites */}
      <div className="relative mt-9 flex items-center justify-center gap-1.5 flex-wrap" role="group" aria-label="Types of websites we build">
        {TABS.map((tab, i) => {
          const active = i === index;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={active}
              className={`relative overflow-hidden rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                active ? 'bg-white text-zyn-ink shadow-card border border-zyn-line' : 'text-zyn-muted hover:text-zyn-ink border border-transparent'
              }`}
            >
              {tab.label}
              {active && !reduceMotion && (
                <span
                  key={index}
                  className="sc-progress absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-zyn-blue to-zyn-leaf"
                  style={{ animationDuration: `${CYCLE_MS}ms`, animationPlayState: running ? 'running' : 'paused' }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* what every site includes */}
      <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-semibold text-zyn-body">
        {BENEFITS.map(({ icon: Icon, label }) => (
          <li key={label} className="inline-flex items-center gap-1.5">
            <Icon className="w-3.5 h-3.5 text-zyn-green" aria-hidden="true" />{label}
          </li>
        ))}
      </ul>
    </div>
  );
}
