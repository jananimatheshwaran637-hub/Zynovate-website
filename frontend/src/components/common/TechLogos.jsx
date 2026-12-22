import React from 'react';
import {
  Globe, ShoppingCart, AppWindow, RefreshCw, FileEdit, Rocket, Plug, ShieldCheck,
  Layers, BarChart3, BrainCircuit, Terminal, Table2, Code2, MessageCircle,
  Cpu, Smartphone, CreditCard, Workflow, Database, Server, Search, Gauge, Lock
} from 'lucide-react';

export const TECH_BRAND_LOGOS = [
  { name: 'HTML5', category: 'Frontend', color: '#E34F26', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="HTML5"><path fill="#E34F26" d="M8 6l4.4 49.4L32 61l19.6-5.6L56 6H8z"/><path fill="#EF652A" d="M32 10v46.8l15.8-4.5L51.4 10H32z"/><path fill="#FFF" d="M32 23H21.2l-.7-8H32V8H13.4l2.1 23H32v-8zm0 20.6l-9.2-2.5-.6-6.6h-7.8l1.1 12.8L32 52v-8.4z"/><path fill="#EBEBEB" d="M32 23v8h9.6l-.9 10.1L32 43.6V52l16.5-4.7L50.8 23H32zm0-15v7h17.8l.6-7H32z"/></svg>) },
  { name: 'CSS3', category: 'Frontend', color: '#1572B6', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="CSS3"><path fill="#1572B6" d="M8 6l4.4 49.4L32 61l19.6-5.6L56 6H8z"/><path fill="#33A9DC" d="M32 10v46.8l15.8-4.5L51.4 10H32z"/><path fill="#FFF" d="M32 23H16.2l.7 7.5H32V23zm0 20.6l-9.1-2.5-.6-6.6h-7.7l1.1 12.8L32 52v-8.4z"/><path fill="#EBEBEB" d="M32 23v7.5h9.5l-.9 10.6L32 43.6V52l16.5-4.7 2.2-24.3H32zm0-14v7h17.5l.6-7H32z"/></svg>) },
  { name: 'Bootstrap', category: 'UI Framework', color: '#7952B3', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="Bootstrap"><rect x="6" y="8" width="52" height="48" rx="12" fill="#7952B3"/><path fill="#FFF" d="M22 18h12.8c5.6 0 9.4 2.7 9.4 7.2 0 3.1-2 5.4-5 6.2v.2c3.8.7 6.3 3.4 6.3 7.2 0 5.3-4.2 8.2-10.7 8.2H22V18zm6.4 11.4h5.3c2.8 0 4.4-1.3 4.4-3.4 0-2.2-1.6-3.3-4.5-3.3h-5.2v6.7zm0 12.8h6c3.3 0 5.1-1.4 5.1-3.8 0-2.4-1.8-3.8-5.2-3.8h-5.9v7.6z"/></svg>) },
  { name: 'JavaScript', category: 'Language', color: '#F7DF1E', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="JavaScript"><rect x="6" y="6" width="52" height="52" rx="8" fill="#F7DF1E"/><path fill="#111" d="M35.5 46.8c1.1 1.9 2.6 3.3 5.2 3.3 2.2 0 3.6-1.1 3.6-2.6 0-1.8-1.4-2.5-3.8-3.5l-1.3-.6c-3.8-1.6-6.3-3.6-6.3-7.9 0-3.9 3-6.9 7.7-6.9 3.3 0 5.7 1.2 7.4 4.2l-4.1 2.6c-.9-1.6-1.9-2.2-3.3-2.2-1.5 0-2.5 1-2.5 2.2 0 1.6 1 2.2 3.2 3.2l1.3.6c4.5 1.9 7 3.9 7 8.3 0 4.7-3.7 7.3-8.7 7.3-4.9 0-8-2.3-9.6-5.4l4.2-2.6zM18.6 47.2c.8 1.4 1.6 2.7 3.4 2.7 1.7 0 2.8-.7 2.8-3.3V29h5.3v17.7c0 5.4-3.2 7.9-7.8 7.9-4.2 0-6.6-2.2-7.8-4.8l4.1-2.6z"/></svg>) },
  { name: 'React', category: 'Frontend', color: '#61DAFB', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="React"><circle cx="32" cy="32" r="5" fill="#61DAFB"/><g fill="none" stroke="#61DAFB" strokeWidth="2.8"><ellipse cx="32" cy="32" rx="24" ry="9.5"/><ellipse cx="32" cy="32" rx="24" ry="9.5" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="24" ry="9.5" transform="rotate(120 32 32)"/></g></svg>) },
  { name: 'Python', category: 'Backend & AI', color: '#3776AB', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="Python"><path fill="#3776AB" d="M31.7 8c-11.8 0-11.1 5.1-11.1 5.1v5.3h11.3v1.6H16.1S8.5 19.1 8.5 31c0 11.9 6.6 11.5 6.6 11.5h3.9v-5.5s-.2-6.6 6.5-6.6h11.2s6.3.1 6.3-6.1V14.1S44 8 31.7 8zm-6.2 3.5a2 2 0 110 4 2 2 0 010-4z"/><path fill="#FFD43B" d="M32.3 56c11.8 0 11.1-5.1 11.1-5.1v-5.3H32.1V44h15.8s7.6.9 7.6-11c0-11.9-6.6-11.5-6.6-11.5H45v5.5s.2 6.6-6.5 6.6H27.3s-6.3-.1-6.3 6.1v10.2S20 56 32.3 56zm6.2-3.5a2 2 0 110-4 2 2 0 010 4z"/></svg>) },
  { name: 'MySQL', category: 'Database', color: '#00758F', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="MySQL"><rect x="6" y="10" width="52" height="44" rx="10" fill="#00618A"/><path fill="#F29111" d="M16 40c5-12 14-19 24-19 4 0 7 2 8 5-3-1-6 0-8 2 4 1 6 4 7 8-4-3-8-4-13-3-6 1-11 4-14 9l-4-2z"/><text x="32" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">MySQL</text></svg>) },
  { name: 'Node.js', category: 'Backend', color: '#339933', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="Node.js"><polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="#1E4D2B" stroke="#3C873A" strokeWidth="3"/><text x="32" y="37" textAnchor="middle" fill="#8CC84B" fontSize="14" fontWeight="800" fontFamily="sans-serif">JS</text></svg>) },
  { name: 'Java', category: 'Enterprise', color: '#ED8B00', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="Java"><rect x="8" y="8" width="48" height="48" rx="12" fill="#1B2A4A" stroke="#ED8B00" strokeWidth="2.5"/><text x="32" y="38" textAnchor="middle" fill="#ED8B00" fontSize="15" fontWeight="800" fontFamily="sans-serif">JAVA</text></svg>) },
  { name: 'Django', category: 'Python Web', color: '#44B78B', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="Django"><rect x="8" y="8" width="48" height="48" rx="12" fill="#092E20" stroke="#44B78B" strokeWidth="2.5"/><text x="32" y="38" textAnchor="middle" fill="#44B78B" fontSize="16" fontWeight="800" fontFamily="sans-serif">dj</text></svg>) },
  { name: 'MongoDB', category: 'NoSQL DB', color: '#47A248', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="MongoDB"><rect x="8" y="8" width="48" height="48" rx="12" fill="#0E2E1C" stroke="#47A248" strokeWidth="2.5"/><path fill="#47A248" d="M32 14c7 8 10 16 10 23 0 6-4 10-10 13-6-3-10-7-10-13 0-7 3-15 10-23z"/><rect x="31" y="24" width="2" height="28" fill="#B8E994"/></svg>) },
  { name: 'Power BI', category: 'Analytics', color: '#F2C811', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="Power BI"><rect x="8" y="8" width="48" height="48" rx="12" fill="#2A2208" stroke="#F2C811" strokeWidth="2.5"/><rect x="18" y="34" width="6" height="14" rx="2" fill="#F2C811"/><rect x="29" y="26" width="6" height="22" rx="2" fill="#F5D742"/><rect x="40" y="18" width="6" height="30" rx="2" fill="#FFE875"/></svg>) },
  { name: 'Tailwind CSS', category: 'Styling', color: '#38BDF8', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="Tailwind CSS"><rect x="8" y="8" width="48" height="48" rx="12" fill="#082438" stroke="#38BDF8" strokeWidth="2.5"/><path fill="#38BDF8" d="M22 28c1.5-5 4.8-7.5 10-7.5 6 0 7.2 4.5 10.5 5.2 2.2.5 4.2-.2 6-2.2-1.5 5-4.8 7.5-10 7.5-6 0-7.2-4.5-10.5-5.2-2.2-.5-4.2.2-6 2.2zm-6 11c1.5-5 4.8-7.5 10-7.5 6 0 7.2 4.5 10.5 5.2 2.2.5 4.2-.2 6-2.2-1.5 5-4.8 7.5-10 7.5-6 0-7.2-4.5-10.5-5.2-2.2-.5-4.2.2-6 2.2z"/></svg>) },
  { name: 'Git & APIs', category: 'DevOps', color: '#00D4FF', svg: (<svg viewBox="0 0 64 64" className="w-11 h-11" aria-label="Git and APIs"><rect x="8" y="8" width="48" height="48" rx="12" fill="#07223B" stroke="#00D4FF" strokeWidth="2.5"/><text x="32" y="38" textAnchor="middle" fill="#00D4FF" fontSize="14" fontWeight="800" fontFamily="monospace">API</text></svg>) },
];

/** Finds a brand logo entry by its exact name (e.g. 'Python'). */
export const getTechLogo = (name) => TECH_BRAND_LOGOS.find((tech) => tech.name === name);

export function ServiceIcon({ iconKey, className = 'w-6 h-6 text-zyn-blue' }) {
  const map = {
    business: Globe, ecommerce: ShoppingCart, webapp: AppWindow, redesign: RefreshCw,
    cms: FileEdit, landing: Rocket, api: Plug, whatsapp: MessageCircle, software: Cpu,
    mobile: Smartphone, payment: CreditCard, automation: Workflow, database: Database,
    hosting: Server, seo: Search, performance: Gauge, security: Lock, maintenance: ShieldCheck,
  };
  const Icon = map[iconKey] || Globe;
  return <Icon className={className} />;
}

export function CourseIcon({ iconKey, className = 'w-6 h-6 text-zyn-blue' }) {
  const map = { fullstack: Layers, analytics: BarChart3, aiml: BrainCircuit, programming: Terminal, excel: Table2, python: Code2 };
  const Icon = map[iconKey] || Code2;
  return <Icon className={className} />;
}
