import React from 'react';
import { motion } from 'framer-motion';
import { TECH_BRAND_LOGOS } from '../common/TechLogos';

export default function TechStackSection() {
  return (
    <section id="technologies" className="py-16 lg:py-20 bg-zyn-deep/50 border-y border-zyn-cyan/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-cyan">
            Core Engineering &amp; Training Stack
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Technologies <span className="text-zyn-green">We Use &amp; Teach</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
          {TECH_BRAND_LOGOS.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
              whileHover={{ y: -6 }}
              className="zyn-glass rounded-2xl p-4 flex flex-col items-center justify-center gap-2.5 hover:border-zyn-cyan/60 transition"
            >
              {tech.svg}
              <span className="text-xs font-semibold text-slate-100 text-center">{tech.name}</span>
              <span className="text-[10px] text-zyn-cyan/80 uppercase tracking-wider">{tech.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
