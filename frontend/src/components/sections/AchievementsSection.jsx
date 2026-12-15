import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, IndianRupee, Rocket } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import AnimatedCounter from '../common/AnimatedCounter';

const ICON_MAP = {
  award: Award,
  users: Users,
  'indian-rupee': IndianRupee,
  rocket: Rocket,
};

export default function AchievementsSection() {
  const { achievements } = useSite();
  const visible = (achievements || []).filter((item) => item.metric_key !== 'teaching_experience');
  const gridCols = visible.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section id="achievements" className="py-20 lg:py-24 bg-gradient-to-b from-zyn-deep/70 to-zyn-navy border-y border-zyn-cyan/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-green">
            Live Database-Powered Milestones
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Our Growing <span className="text-zyn-cyan">Achievements</span>
          </h2>
        </div>

        <div className={`grid ${gridCols} gap-6`}>
          {visible.map((item, idx) => {
            const Icon = ICON_MAP[item.icon_key] || Award;
            return (
              <motion.div
                key={item.id || item.metric_key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="zyn-glass rounded-2xl p-7 text-center hover:border-zyn-green/50 transition"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-zyn-royal/30 border border-zyn-cyan/30 flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-zyn-cyan" />
                </div>
                <div className="font-display font-bold text-3xl sm:text-4xl zyn-gradient-text mb-2">
                  <AnimatedCounter
                    value={item.numeric_value}
                    prefix={item.prefix || ''}
                    suffix={item.suffix || ''}
                  />
                </div>
                <div className="font-semibold text-white text-base">{item.label}</div>
                {item.description && (
                  <p className="text-xs text-slate-300 mt-1.5">{item.description}</p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
