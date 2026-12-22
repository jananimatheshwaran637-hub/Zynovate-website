import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Globe, GraduationCap, Briefcase, ArrowRight, MessageCircle } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { resolveContactEmail, websiteHref, websiteLabel } from '../../utils/siteUrl';

export default function ContactSection({
  onOpenCourseEnquiry,
  onOpenServiceEnquiry,
}) {
  const { settings } = useSite();
  const email = resolveContactEmail(settings);
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number || settings.primary_phone || '9344603824',
    'Hello Zynovate Technologies! I would like to connect with your team.'
  );

  return (
    <section id="contact" className="py-14 lg:py-20 bg-zyn-mist">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zyn-blue">
            Get in Touch
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zyn-ink mt-2">
            Start a Project or <span className="text-zyn-green">Join a Course</span>
          </h2>
          <p className="mt-3 text-zyn-body text-sm sm:text-base">
            Choose an enquiry option below to open the dedicated form, or reach out directly via phone, email, or WhatsApp.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-zyn-body">
            <a href={`tel:+91${settings.primary_phone || '9344603824'}`} className="inline-flex items-center gap-1.5 hover:text-zyn-blue">
              <Phone className="w-4 h-4 text-zyn-green" /> +91 {settings.primary_phone || '9344603824'}
            </a>
            <a href={`tel:+91${settings.secondary_phone || '9360742844'}`} className="inline-flex items-center gap-1.5 hover:text-zyn-blue">
              <Phone className="w-4 h-4 text-zyn-blue" /> +91 {settings.secondary_phone || '9360742844'}
            </a>
            <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 hover:text-zyn-blue">
              <Mail className="w-4 h-4 text-zyn-blue" /> {email}
            </a>
            <a href={websiteHref(settings.website_url)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-zyn-green">
              <Globe className="w-4 h-4 text-zyn-green" /> {websiteLabel(settings.website_url)}
            </a>
          </div>
        </motion.div>

        {/* Two Separate Enquiry Trigger Cards (Forms open ONLY on button click) */}
        <div className="grid md:grid-cols-2 gap-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="zyn-card rounded-3xl p-7 sm:p-8 border-t-4 border-t-zyn-green flex flex-col justify-between gap-6 hover:border-zyn-green/60 transition"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-zyn-mint border border-zyn-green/35 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-zyn-green" />
              </div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-zyn-green">
                Training &amp; Admissions
              </span>
              <h3 className="font-display font-bold text-2xl text-zyn-ink">Course Enquiry</h3>
              <p className="text-sm text-zyn-body leading-relaxed">
                Interested in Full Stack Development, Data Analytics, AI &amp; Machine Learning, Python, or Advanced Excel? Open the course enquiry form for batch timings, syllabus, and fee details.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenCourseEnquiry?.('')}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white zyn-btn-green hover:opacity-95 shadow-soft transition"
            >
              <GraduationCap className="w-4 h-4" />
              Enquire About Courses
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="zyn-card rounded-3xl p-7 sm:p-8 border-t-4 border-t-zyn-blue flex flex-col justify-between gap-6 hover:border-zyn-blue/60 transition"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-zyn-cloud border border-zyn-blue/35 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-zyn-blue" />
              </div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-zyn-blue">
                Web, Apps &amp; Automation
              </span>
              <h3 className="font-display font-bold text-2xl text-zyn-ink">Service Enquiry</h3>
              <p className="text-sm text-zyn-body leading-relaxed">
                Need a business website, e-commerce store, custom web application, or WhatsApp Business integration? Open the service quote form to share your project goals and timeline.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenServiceEnquiry?.('')}
              className="w-full zyn-btn-primary inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white shadow-soft"
            >
              <Briefcase className="w-4 h-4" />
              Request a Service Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        <div className="mt-8 text-center">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-zyn-green border border-zyn-green/40 bg-zyn-mint hover:bg-white hover:border-zyn-green transition"
          >
            <MessageCircle className="w-4 h-4" />
            Prefer Instant Chat? Message Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
