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
import useModalA11y from '../../hooks/useModalA11y';

export default function CoursesSection({ onEnquireCourse }) {
  const { courses, settings } = useSite();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const dialogRef = useModalA11y(Boolean(selectedCourse), () => setSelectedCourse(null));

  const categories = useMemo(() => {
    const cats = Array.from(new Set(courses.map((c) => c.category).filter(Boolean)));
    return ['All', ...cats];
  }, [courses]);

  const filtered = activeCategory === 'All'
    ? courses
    : courses.filter((c) => c.category === activeCategory);

  const waNumber = settings.whatsapp_number || settings.primary_phone || '9344603824';
  const generalWaUrl = buildWhatsAppUrl(waNumber, 'Hello Zynovate Technologies! I would like help choosing the right course.');
  const courseWaUrl = (title) => buildWhatsAppUrl(waNumber, `Hello Zynovate Technologies! I would like details for "${title}".`);

  return (
    <section id="courses" className="py-14 lg:py-20 bg-zyn-mist">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-blue">
            In-Demand Tech Courses
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zyn-ink mt-2">
            Our Professional <span className="text-zyn-green">Training Courses</span>
          </h2>
          <p className="mt-3 text-zyn-body text-sm sm:text-base">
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
                  ? 'zyn-btn-green text-white shadow-soft'
                  : 'zyn-card text-zyn-body hover:text-zyn-ink hover:border-zyn-blue/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course cards: one clear action per card (details open in a dialog) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((course, idx) => (
            <motion.article
              key={course.id || course.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 4) * 0.05 }}
              className="group relative zyn-card rounded-2xl p-6 flex flex-col gap-4 hover:border-zyn-blue/60 hover:-translate-y-1 hover:shadow-lift transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-zyn-blue"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-xl bg-zyn-cloud border border-zyn-blue/30 flex items-center justify-center overflow-hidden shrink-0">
                  {course.icon_url ? (
                    <img src={resolveAssetUrl(course.icon_url)} alt="" width="32" height="32" loading="lazy" decoding="async" className="w-8 h-8 object-contain" />
                  ) : (
                    <CourseIcon iconKey={course.icon_key} className="w-6 h-6 text-zyn-blue" />
                  )}
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-zyn-mint border border-zyn-green/35 text-zyn-green text-right">
                  {course.category}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg leading-snug text-zyn-ink group-hover:text-zyn-blue transition-colors">
                {/* Stretched button: the whole card is clickable, but there is a single control for keyboards and screen readers */}
                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="text-left focus:outline-none focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
                >
                  {course.title}
                </button>
              </h3>

              {course.short_description && (
                <p className="text-sm text-zyn-body leading-relaxed line-clamp-3">{course.short_description}</p>
              )}

              <span className="mt-auto pt-4 border-t border-zyn-line inline-flex items-center gap-1.5 text-sm font-semibold text-zyn-blue group-hover:gap-2.5 transition-all">
                View syllabus &amp; details <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </motion.article>
          ))}
        </div>

        {/* One section-level call to action instead of a button on every card */}
        <div className="mt-12 zyn-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 text-center md:text-left">
          <div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-zyn-ink">Not sure which course is right for you?</h3>
            <p className="text-sm text-zyn-body mt-1">Tell us your background and career goals, and our team will suggest the right learning path.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onEnquireCourse?.('')}
              className="zyn-btn-green px-6 py-3 rounded-xl text-sm font-bold text-white inline-flex items-center gap-2"
            >
              Speak to an Advisor <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noreferrer"
              className="zyn-btn-outline px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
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
            className="fixed inset-0 z-50 bg-zyn-ink/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedCourse.title} — course details`}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="outline-none w-full max-w-4xl max-h-[90vh] overflow-y-auto zyn-card rounded-3xl p-6 sm:p-8 border border-zyn-blue/35 shadow-soft space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-zyn-line">
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zyn-blue hover:text-zyn-ink mb-2"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Courses
                  </button>
                  <div className="text-xs font-bold uppercase tracking-widest text-zyn-green">{selectedCourse.category}</div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-zyn-ink mt-1">{selectedCourse.title}</h3>
                  <p className="text-sm text-zyn-body mt-2 leading-relaxed">{selectedCourse.short_description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  aria-label="Close course details"
                  className="p-2 rounded-xl bg-zyn-mist hover:bg-zyn-cloud text-zyn-body hover:text-zyn-ink shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Duration, Fees & Learning Mode */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-zyn-mist border border-zyn-blue/20 p-4">
                  <div className="flex items-center gap-2 text-xs text-zyn-blue font-semibold mb-1"><Clock className="w-4 h-4" /> Duration</div>
                  <div className="text-xs sm:text-sm text-zyn-ink font-medium">{selectedCourse.duration || 'Configurable — Contact Us'}</div>
                </div>
                <div className="rounded-2xl bg-zyn-mist border border-zyn-green/25 p-4">
                  <div className="flex items-center gap-2 text-xs text-zyn-green font-semibold mb-1"><IndianRupee className="w-4 h-4" /> Course Fees</div>
                  <div className="text-xs sm:text-sm text-zyn-ink font-medium">{selectedCourse.fees || 'Configurable — Contact Us'}</div>
                </div>
                <div className="rounded-2xl bg-zyn-mist border border-zyn-blue/20 p-4">
                  <div className="flex items-center gap-2 text-xs text-zyn-blue font-semibold mb-1"><Monitor className="w-4 h-4" /> Learning Mode</div>
                  <div className="text-xs sm:text-sm text-zyn-ink font-medium">{selectedCourse.learning_mode || 'Online & Classroom (Configurable)'}</div>
                </div>
              </div>

              {/* Practical Training Details */}
              <div className="rounded-2xl bg-zyn-mist border border-zyn-green/25 p-4 flex items-start gap-3">
                <Laptop className="w-5 h-5 text-zyn-green shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-zyn-green mb-1">Practical Training Details</div>
                  <p className="text-xs sm:text-sm text-zyn-body leading-relaxed">
                    Hands-on coding lab sessions, live debugging walkthroughs, weekly practical tasks, code reviews, and guided project deployment—built around real industry workflows rather than theory slides.
                  </p>
                </div>
              </div>

              {/* Syllabus & Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-zyn-blue" /> Detailed Syllabus
                  </h4>
                  <ul className="space-y-2">
                    {(selectedCourse.syllabus || []).map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm text-zyn-body flex items-start gap-2.5 bg-zyn-mist p-2.5 rounded-xl border border-zyn-line">
                        <span className="w-1.5 h-1.5 rounded-full bg-zyn-blue mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  <div>
                    <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2 mb-2.5">
                      <Cpu className="w-4 h-4 text-zyn-green" /> Technologies Covered
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(selectedCourse.technologies || []).map((tech) => (
                        <span key={tech} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white border border-zyn-blue/30 text-zyn-blue">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2 mb-2.5">
                      <Layers className="w-4 h-4 text-zyn-blue" /> Projects
                    </h4>
                    <ul className="space-y-1.5">
                      {(selectedCourse.projects || []).map((proj, i) => (
                        <li key={i} className="text-xs sm:text-sm text-zyn-body flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-zyn-green shrink-0 mt-0.5" />
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2 mb-2.5">
                      <CheckCircle2 className="w-4 h-4 text-zyn-green" /> Skills Gained
                    </h4>
                    <ul className="space-y-1.5">
                      {(selectedCourse.skills || selectedCourse.outcomes || []).map((skill, i) => (
                        <li key={i} className="text-xs sm:text-sm text-zyn-body flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-zyn-blue shrink-0 mt-0.5" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedCourse.career_opportunities?.length > 0 && (
                    <div>
                      <h4 className="font-display font-bold text-base text-zyn-ink flex items-center gap-2 mb-2">
                        <Briefcase className="w-4 h-4 text-zyn-blue" /> Career Opportunities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCourse.career_opportunities.map((role) => (
                          <span key={role} className="text-xs px-3 py-1 rounded-full bg-zyn-mint border border-zyn-green/35 text-zyn-green font-medium">
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-zyn-line flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-zyn-body bg-zyn-mist hover:bg-zyn-cloud"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Courses
                </button>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={courseWaUrl(selectedCourse.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="zyn-btn-outline px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedCourse.title;
                      setSelectedCourse(null);
                      onEnquireCourse?.(title);
                    }}
                    className="zyn-btn-green px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-soft inline-flex items-center gap-2"
                  >
                    Request Course Details <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
