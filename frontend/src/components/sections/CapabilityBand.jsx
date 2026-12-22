import React from 'react';
import { Code2, Cloud, Database, Infinity as InfinityIcon, AppWindow, Cpu } from 'lucide-react';

// What we can build / teach, in one glance.
const CAPABILITIES = [
  { icon: Code2, label: 'Full-Stack Development' },
  { icon: Cloud, label: 'Cloud & Deployment' },
  { icon: Database, label: 'Database & Data Engineering' },
  { icon: InfinityIcon, label: 'API & Integrations' },
  { icon: AppWindow, label: 'UI/UX Design' },
  { icon: Cpu, label: 'AI / GenAI Solutions' },
];

export default function CapabilityBand() {
  return (
    <section aria-label="Our capabilities" className="zyn-band text-white">
      <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-4">
        {CAPABILITIES.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3 lg:justify-center lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-white/25 lg:px-3">
            <Icon className="w-7 h-7 shrink-0" aria-hidden="true" />
            <span className="font-display font-semibold text-sm leading-tight">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
