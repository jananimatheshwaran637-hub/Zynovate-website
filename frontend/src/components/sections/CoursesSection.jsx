import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock, BookOpen, CheckCircle2, MessageCircle, X, Layers, Briefcase,
  Cpu, Monitor, IndianRupee, Sparkles, ArrowRight, ArrowLeft, Laptop
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { CourseIcon } from '../common/TechLogos';
import { resolveAssetUrl } from '../../services/api';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function CoursesSection({ onEnquireCourse }) {
  const { courses, settings } = useSite();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(courses.map((c) => c.category).filter(Boolean)));
    return ['All', ...cats];
  }, [courses]);

  const filtered = activeCategory === 'All'
    ? courses
    : courses.filter((c) => c.category === activeCategory);

  return (
    <section id="courses" className="py-20 lg:py-24 bg-zyn-deep/40 border-y border-zyn-cyan/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-cyan">
            In-Demand Tech Courses • Learn • Build • Deploy
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Our Professional <span className="text-zyn-green">Training Courses</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Select any course below to explore its complete syllabus, technologies, hands-on projects, skills, and career paths.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-zyn-blue to-zyn-cyan text-white shadow-glow'
                  : 'zyn-glass text-slate-300 hover:text-white hover:border-zyn-cyan/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean Compact Course Cards (Details hidden until clicked) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((course, idx) => {
            const waUrl = buildWhatsAppUrl(
              settings.whatsapp_number || settings.primary_phone || '9344603824',
              `Hello Zynovate Technologies! I would like details for "${course.title}".`
            );

            return (
              <motion.div
                key={course.id || course.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.05 }}
                className="zyn-glass rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-zyn-cyan/60 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-zyn-royal/30 border border-zyn-cyan/30 flex items-center justify-center overflow-hidden shrink-0">
                      {course.icon_url ? (
                        <img src={resolveAssetUrl(course.icon_url)} alt={course.title} className="w-8 h-8 object-contain" />
                      ) : (
                        <CourseIcon iconKey={course.icon_key} className="w-6 h-6 text-zyn-cyan" />
                      )}
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-zyn-green/15 border border-zyn-green/35 text-zyn-green text-right">
                      {course.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="text-left group"
                  >
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-zyn-cyan transition-colors">
                      {course.title}
                    </h3>
                  </button>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-zyn-cyan bg-zyn-cyan/10 hover:bg-zyn-cyan/20 border border-zyn-cyan/35 transition inline-flex items-center justify-center gap-1.5"
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEnquireCourse?.(course.title)}
                      className="flex-1 zyn-btn-primary py-2.5 px-3 rounded-xl text-xs font-semibold text-white text-center"
                    >
                      Enquire Now
                    </button>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`WhatsApp about ${course.title}`}
                      className="p-2.5 rounded-xl bg-zyn-green/15 border border-zyn-green/40 text-zyn-green hover:bg-zyn-green/25 transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detailed Course Information Modal (Shown ONLY on button click) */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCourse(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto zyn-glass bg-zyn-deep/95 rounded-3xl p-6 sm:p-8 border border-zyn-cyan/35 shadow-glow space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zyn-cyan hover:text-white mb-2"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Courses
                  </button>
                  <div className="text-xs font-bold uppercase tracking-widest text-zyn-green">{selectedCourse.category}</div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">{selectedCourse.title}</h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{selectedCourse.short_description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  aria-label="Close course details"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Duration, Fees & Learning Mode */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-zyn-navy/80 border border-zyn-cyan/20 p-4">
                  <div className="flex items-center gap-2 text-xs text-zyn-cyan font-semibold mb-1"><Clock className="w-4 h-4" /> Duration</div>
                  <div className="text-xs sm:text-sm text-white font-medium">{selectedCourse.duration || 'Configurable — Contact Us'}</div>
                </div>
                <div className="rounded-2xl bg-zyn-navy/80 border border-zyn-green/25 p-4">
                  <div className="flex items-center gap-2 text-xs text-zyn-green font-semibold mb-1"><IndianRupee className="w-4 h-4" /> Course Fees</div>
                  <div className="text-xs sm:text-sm text-white font-medium">{selectedCourse.fees || 'Configurable — Contact Us'}</div>
                </div>
                <div className="rounded-2xl bg-zyn-navy/80 border border-zyn-cyan/20 p-4">
                  <div className="flex items-center gap-2 text-xs text-zyn-cyan font-semibold mb-1"><Monitor className="w-4 h-4" /> Learning Mode</div>
                  <div className="text-xs sm:text-sm text-white font-medium">{selectedCourse.learning_mode || 'Online & Classroom (Configurable)'}</div>
                </div>
              </div>

              {/* Practical Training Details */}
              <div className="rounded-2xl bg-zyn-navy/70 border border-zyn-green/25 p-4 flex items-start gap-3">
                <Laptop className="w-5 h-5 text-zyn-green shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-zyn-green mb-1">Practical Training Details</div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Hands-on coding lab sessions, live debugging walkthroughs, weekly practical tasks, code reviews, and guided project deployment—built around real industry workflows rather than theory slides.
                  </p>
                </div>
              </div>

              {/* Syllabus & Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-base text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-zyn-cyan" /> Detailed Syllabus
                  </h4>
                  <ul className="space-y-2">
                    {(selectedCourse.syllabus || []).map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2.5 bg-zyn-navy/50 p-2.5 rounded-xl border border-white/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-zyn-cyan mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  <div>
                    <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2.5">
                      <Cpu className="w-4 h-4 text-zyn-green" /> Technologies Covered
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(selectedCourse.technologies || []).map((tech) => (
                        <span key={tech} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-zyn-navy border border-zyn-cyan/30 text-zyn-cyan">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2.5">
                      <Layers className="w-4 h-4 text-zyn-cyan" /> Projects
                    </h4>
                    <ul className="space-y-1.5">
                      {(selectedCourse.projects || []).map((proj, i) => (
                        <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-zyn-green shrink-0 mt-0.5" />
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2.5">
                      <CheckCircle2 className="w-4 h-4 text-zyn-green" /> Skills Gained
                    </h4>
                    <ul className="space-y-1.5">
                      {(selectedCourse.skills || selectedCourse.outcomes || []).map((skill, i) => (
                        <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-zyn-cyan shrink-0 mt-0.5" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedCourse.career_opportunities?.length > 0 && (
                    <div>
                      <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2">
                        <Briefcase className="w-4 h-4 text-zyn-cyan" /> Career Opportunities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCourse.career_opportunities.map((role) => (
                          <span key={role} className="text-xs px-3 py-1 rounded-full bg-zyn-green/15 border border-zyn-green/35 text-zyn-green font-medium">
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 bg-white/5 hover:bg-white/10"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Courses
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedCourse.title;
                    setSelectedCourse(null);
                    onEnquireCourse?.(title);
                  }}
                  className="zyn-btn-primary px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-glow inline-flex items-center gap-2"
                >
                  Enquire About {selectedCourse.title} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
