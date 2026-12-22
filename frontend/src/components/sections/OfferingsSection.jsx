import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Layers, Laptop, ArrowRight } from 'lucide-react';

// The three things a visitor can do here. Each card jumps to its section.
const OFFERINGS = [
  {
    title: 'Courses',
    desc: 'Industry-relevant courses with hands-on projects.',
    href: '#courses',
    icon: GraduationCap,
    tone: 'green',
  },
  {
    title: 'Services',
    desc: 'Custom software solutions for your business needs.',
    href: '#services',
    icon: Layers,
    tone: 'blue',
  },
  {
    title: 'Projects',
    desc: 'Real-world projects to build your portfolio.',
    href: '#projects',
    icon: Laptop,
    tone: 'green',
  },
];

const TONES = {
  green: {
    card: 'bg-zyn-mint/60 hover:border-zyn-green/50',
    circle: 'bg-zyn-mint border-zyn-leaf/40 text-zyn-green',
    arrow: 'border-zyn-green/50 text-zyn-green group-hover:bg-zyn-green group-hover:text-white',
  },
  blue: {
    card: 'bg-zyn-cloud/70 hover:border-zyn-blue/50',
    circle: 'bg-zyn-cloud border-zyn-sky/40 text-zyn-blue',
    arrow: 'border-zyn-blue/50 text-zyn-blue group-hover:bg-zyn-blue group-hover:text-white',
  },
};

export default function OfferingsSection() {
  return (
    <section id="offerings" className="py-14 lg:py-16 bg-white" aria-labelledby="offerings-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 id="offerings-heading" className="flex items-center justify-center gap-4 font-display font-bold text-3xl sm:text-4xl text-zyn-ink">
            <span className="hidden sm:block h-0.5 w-14 rounded-full bg-zyn-leaf" aria-hidden="true" />
            Our Offerings
            <span className="hidden sm:block h-0.5 w-14 rounded-full bg-zyn-leaf" aria-hidden="true" />
          </h2>
          <p className="mt-3 text-zyn-body">
            IT training courses, custom software services and real-world projects — everything you need to learn, build and grow in technology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {OFFERINGS.map(({ title, desc, href, icon: Icon, tone }, idx) => {
            const t = TONES[tone];
            return (
              <motion.a
                key={title}
                href={href}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className={`group zyn-card rounded-2xl p-5 sm:p-6 flex items-center gap-4 transition hover:-translate-y-1 hover:shadow-lift ${t.card}`}
                aria-label={`${title}: ${desc}`}
              >
                <span className={`w-16 h-16 shrink-0 rounded-full border flex items-center justify-center ${t.circle}`}>
                  <Icon className="w-8 h-8" aria-hidden="true" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-display font-bold text-xl text-zyn-ink">{title}</span>
                  <span className="block mt-1 text-sm text-zyn-body leading-snug">{desc}</span>
                </span>
                <span className={`w-10 h-10 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${t.arrow}`} aria-hidden="true">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
