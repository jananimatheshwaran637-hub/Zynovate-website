import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Code2, ShieldCheck, Rocket } from 'lucide-react';
import { WORK_PROCESS_STEPS } from '../../config/siteConfig';

const ICONS = [MessageSquare, PenTool, Code2, ShieldCheck, Rocket];

export default function WorkProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-cyan">
            Transparent 5-Step Delivery
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Our <span className="text-zyn-green">Work Process</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            From initial idea to production launch, every project follows a disciplined, transparent engineering workflow.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {WORK_PROCESS_STEPS.map((item, idx) => {
            const Icon = ICONS[idx] || Rocket;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="zyn-glass rounded-2xl p-6 relative flex flex-col items-start hover:border-zyn-cyan/60 hover:-translate-y-1 transition-all"
              >
                <span className="text-xs font-mono font-bold text-zyn-green bg-zyn-green/15 border border-zyn-green/35 px-2.5 py-1 rounded-lg mb-4">
                  Step {item.step}
                </span>
                <div className="w-12 h-12 rounded-xl bg-zyn-royal/30 border border-zyn-cyan/30 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-zyn-cyan" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
