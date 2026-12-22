import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, CheckCircle2, Laptop, Briefcase, Cpu } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export default function AboutSection() {
  const { settings } = useSite();

  const pillars = [
    {
      icon: Laptop,
      title: 'Practical Learning',
      desc: 'Hands-on coding from day one with live debugging, code reviews, and zero slide-reading monotony.',
    },
    {
      icon: Briefcase,
      title: 'Industry-Oriented Training',
      desc: 'Curricula aligned with current software engineering workflows, Git, SQL databases, and REST APIs.',
    },
    {
      icon: Cpu,
      title: 'Real-Time Project Development',
      desc: 'Every learner builds and deploys real production-style projects ready for portfolios and client delivery.',
    },
  ];

  const reasons = [
    'Direct mentorship from active Full-Stack Developers',
    'Small focused batches with personal code feedback',
    'Proven commercial web development delivery (₹50,000+ project)',
    'Both Online & Offline flexible training modes',
  ];

  return (
    <section id="about" className="py-14 lg:py-20 bg-zyn-mist relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-blue">
            Learn • Build • Deploy
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zyn-ink mt-2">
            About <span className="text-zyn-blue">Zynovate Technologies</span>
          </h2>
          <p className="mt-4 text-zyn-body leading-relaxed">
            {settings.about_intro ||
              'Zynovate Technologies is an IT Training & Software Development company built to help students master practical skills and businesses launch reliable web software.'}
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="zyn-card rounded-2xl p-7 hover:border-zyn-blue/50 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-zyn-cloud border border-zyn-blue/30 flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-zyn-blue" />
            </div>
            <h3 className="font-display font-bold text-xl text-zyn-ink mb-2">Our Mission</h3>
            <p className="text-sm sm:text-base text-zyn-body leading-relaxed">
              {settings.about_mission ||
                'To empower students and businesses through practical, hands-on technical training and scalable web solutions built with modern engineering standards.'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="zyn-card rounded-2xl p-7 hover:border-zyn-green/50 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-zyn-mint border border-zyn-green/35 flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-zyn-green" />
            </div>
            <h3 className="font-display font-bold text-xl text-zyn-ink mb-2">Our Vision</h3>
            <p className="text-sm sm:text-base text-zyn-body leading-relaxed">
              {settings.about_vision ||
                'Your Vision, Our Development — becoming a trusted international partner for career-ready developers and high-impact digital products.'}
            </p>
          </motion.div>
        </div>

        {/* Teaching Approach Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {pillars.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="zyn-card rounded-2xl p-6 hover:-translate-y-1 transition-transform"
            >
              <p.icon className="w-8 h-8 text-zyn-blue mb-4" />
              <h4 className="font-display font-bold text-lg text-zyn-ink mb-2">{p.title}</h4>
              <p className="text-sm text-zyn-body leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Zynovate */}
        <div className="zyn-card rounded-2xl p-7 sm:p-9 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-display font-bold text-2xl text-zyn-ink mb-3">
              Why Choose Zynovate Technologies?
            </h3>
            <p className="text-sm sm:text-base text-zyn-body leading-relaxed">
              {settings.about_teaching_approach ||
                'Every session focuses on writing real code, solving practical business problems, and deploying live projects rather than memorizing slides.'}
            </p>
          </div>
          <ul className="space-y-3">
            {reasons.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-zyn-body">
                <CheckCircle2 className="w-5 h-5 text-zyn-green shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
