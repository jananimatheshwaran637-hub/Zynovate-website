import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, GraduationCap, CheckCircle2, AlertCircle, MessageCircle, X, ShieldAlert } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';
import useModalA11y from '../../hooks/useModalA11y';
import {
  buildWhatsAppUrl,
  buildServiceEnquiryMessage,
  buildCourseEnquiryMessage,
} from '../../utils/whatsapp';

const inputClass =
  'w-full rounded-xl bg-zyn-mist border border-zyn-blue/25 px-4 py-2.5 text-sm text-zyn-ink placeholder-zyn-muted/60 focus:outline-none focus:border-zyn-blue focus:ring-1 focus:ring-zyn-blue';

const isValidPhoneDigits = (raw) => {
  const digits = String(raw || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
};

export function CourseEnquiryForm({ preselectedCourse = '', onSuccess }) {
  const { settings, courses } = useSite();
  const waNumber = settings.whatsapp_number || settings.primary_phone || '9344603824';
  const submittingRef = useRef(false);

  const courseOptions = useMemo(() => {
    const titles = courses.map((c) => c.title);
    return titles.length
      ? titles
      : [
          'Python Full Stack Development',
          'Java Full Stack Development',
          'MERN Full Stack Development',
          'Data Analytics',
          'AI & Machine Learning',
          'Programming Languages (Python, Java & C)',
          'Advanced Excel',
          'Python Development',
        ];
  }, [courses]);

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    whatsapp_number: '',
    city: '',
    qualification: '',
    interested_course: preselectedCourse || courseOptions[0],
    preferred_learning_mode: 'Online',
    duration_preference: 'Regular Track (Weekdays)',
    skill_level: 'Beginner',
    message: '',
    website_hp: '',
  });
  const [state, setState] = useState({ loading: false, error: '', duplicate: false, success: '', waLink: '' });

  useEffect(() => {
    if (preselectedCourse) {
      const match = courseOptions.find(
        (c) =>
          c.toLowerCase() === preselectedCourse.toLowerCase() ||
          c.toLowerCase().includes(preselectedCourse.toLowerCase())
      );
      setForm((prev) => ({ ...prev, interested_course: match || preselectedCourse }));
    }
  }, [preselectedCourse, courseOptions]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    if (
      !form.full_name.trim() ||
      !form.email.trim() ||
      !isValidPhoneDigits(form.whatsapp_number) ||
      !form.city.trim() ||
      !form.qualification.trim()
    ) {
      setState({
        loading: false,
        error: 'Please fill in all required fields with a valid 10–15 digit WhatsApp number and email address.',
        duplicate: false,
        success: '',
        waLink: '',
      });
      return;
    }

    submittingRef.current = true;
    setState({ loading: true, error: '', duplicate: false, success: '', waLink: '' });

    const waLink = buildWhatsAppUrl(waNumber, buildCourseEnquiryMessage(form));
    try {
      const res = await api.post('/enquiries/course', form);
      const refCode = res.data?.referenceCode || (res.data?.id ? `ZYN-CRS-${res.data.id}` : '');
      setState({
        loading: false,
        error: '',
        duplicate: false,
        success: `Thank you! Your course enquiry has been saved securely in our database${refCode ? ` (Ref #${refCode})` : ''}. Our training coordinator will reach out soon, or you can message us directly on WhatsApp below.`,
        waLink,
      });
      setForm({
        full_name: '',
        email: '',
        whatsapp_number: '',
        city: '',
        qualification: '',
        interested_course: courseOptions[0],
        preferred_learning_mode: 'Online',
        duration_preference: 'Regular Track (Weekdays)',
        skill_level: 'Beginner',
        message: '',
        website_hp: '',
      });
      onSuccess?.();
    } catch (err) {
      const status = err.response?.status;
      const serverMsg = err.response?.data?.error;
      const isDup = status === 409 || Boolean(err.response?.data?.duplicate);
      setState({
        loading: false,
        error:
          serverMsg ||
          'Unable to reach the backend server right now. Please verify the API and MySQL database are running, or send your enquiry via WhatsApp below.',
        duplicate: isDup,
        success: '',
        waLink,
      });
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-3 pb-3 border-b border-zyn-line">
        <div className="w-11 h-11 rounded-xl bg-zyn-mint border border-zyn-green/35 flex items-center justify-center shrink-0">
          <GraduationCap className="w-6 h-6 text-zyn-green" />
        </div>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-zyn-green">Course Enquiry Form</span>
          <h3 className="font-display font-bold text-xl text-zyn-ink">Enquire About Courses</h3>
        </div>
      </div>

      <input type="text" name="website_hp" value={form.website_hp} onChange={(e) => setForm({ ...form, website_hp: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="course-full_name" className="block text-xs font-semibold text-zyn-body mb-1">Full Name *</label>
          <input id="course-full_name" required type="text" placeholder="Your full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="course-email" className="block text-xs font-semibold text-zyn-body mb-1">Email *</label>
          <input id="course-email" required type="email" placeholder="you@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" className={inputClass} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="course-whatsapp_number" className="block text-xs font-semibold text-zyn-body mb-1">WhatsApp Number *</label>
          <input id="course-whatsapp_number" required type="tel" placeholder="10-digit WhatsApp number" value={form.whatsapp_number} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} autoComplete="tel" className={inputClass} />
        </div>
        <div>
          <label htmlFor="course-city" className="block text-xs font-semibold text-zyn-body mb-1">City *</label>
          <input id="course-city" required type="text" placeholder="e.g., Coimbatore / Tiruppur / Chennai" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} autoComplete="address-level2" className={inputClass} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="course-qualification" className="block text-xs font-semibold text-zyn-body mb-1">Qualification *</label>
          <input id="course-qualification" required type="text" placeholder="e.g., B.E CSE / B.Sc / BCA / Working" value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="course-interested_course" className="block text-xs font-semibold text-zyn-body mb-1">Interested Course *</label>
          <select id="course-interested_course" value={form.interested_course} onChange={(e) => setForm({ ...form, interested_course: e.target.value })} className={inputClass}>
            {courseOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-white">{opt}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3.5">
        <div>
          <label htmlFor="course-preferred_learning_mode" className="block text-xs font-semibold text-zyn-body mb-1">Preferred Learning Mode *</label>
          <select id="course-preferred_learning_mode" value={form.preferred_learning_mode} onChange={(e) => setForm({ ...form, preferred_learning_mode: e.target.value })} className={inputClass}>
            <option value="Online" className="bg-white">Online</option>
            <option value="Offline" className="bg-white">Offline (Classroom)</option>
            <option value="Hybrid" className="bg-white">Hybrid</option>
          </select>
        </div>
        <div>
          <label htmlFor="course-duration_preference" className="block text-xs font-semibold text-zyn-body mb-1">Duration Preference *</label>
          <select id="course-duration_preference" value={form.duration_preference} onChange={(e) => setForm({ ...form, duration_preference: e.target.value })} className={inputClass}>
            <option value="Fast Track" className="bg-white">Fast Track</option>
            <option value="Regular Track (Weekdays)" className="bg-white">Regular Track (Weekdays)</option>
            <option value="Weekend Batch" className="bg-white">Weekend Batch</option>
            <option value="Flexible / Need Guidance" className="bg-white">Flexible / Need Guidance</option>
          </select>
        </div>
        <div>
          <label htmlFor="course-skill_level" className="block text-xs font-semibold text-zyn-body mb-1">Skill Level *</label>
          <select id="course-skill_level" value={form.skill_level} onChange={(e) => setForm({ ...form, skill_level: e.target.value })} className={inputClass}>
            <option value="Beginner" className="bg-white">Beginner</option>
            <option value="Intermediate" className="bg-white">Intermediate</option>
            <option value="Advanced" className="bg-white">Advanced</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="course-message" className="block text-xs font-semibold text-zyn-body mb-1">Message (Optional)</label>
        <textarea id="course-message" rows={3} placeholder="Share your career goals, preferred start date, or questions..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass} />
      </div>

      {state.error && (
        <div
          className={`p-3 rounded-xl text-xs space-y-2 border ${
            state.duplicate
              ? 'bg-amber-50 border-amber-300 text-amber-900'
              : 'bg-red-50 border-red-300 text-red-800'
          }`}
        >
          <div className="flex items-start gap-2">
            {state.duplicate ? <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" /> : <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />}
            <span>{state.error}</span>
          </div>
          {state.waLink && (
            <a href={state.waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-zyn-green underline">
              <MessageCircle className="w-3.5 h-3.5" /> {state.duplicate ? 'Follow Up on WhatsApp' : 'Send Enquiry on WhatsApp Instead'}
            </a>
          )}
        </div>
      )}

      {state.success && (
        <div className="p-3.5 rounded-xl bg-zyn-mint border border-zyn-green/40 text-xs text-zyn-ink space-y-2">
          <div className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-zyn-green shrink-0 mt-0.5" /><span>{state.success}</span></div>
          {state.waLink && (
            <a href={state.waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-zyn-green underline">
              <MessageCircle className="w-3.5 h-3.5" /> Continue Chat on WhatsApp
            </a>
          )}
        </div>
      )}

      <button type="submit" disabled={state.loading} className="w-full py-3.5 rounded-xl font-bold text-white zyn-btn-green hover:opacity-95 shadow-soft transition disabled:opacity-60">
        {state.loading ? 'Submitting Enquiry...' : 'Submit Course Enquiry'}
      </button>
    </form>
  );
}

export function ServiceEnquiryForm({ preselectedService = '', onSuccess }) {
  const { settings, services } = useSite();
  const waNumber = settings.whatsapp_number || settings.primary_phone || '9344603824';
  const submittingRef = useRef(false);

  const serviceOptions = useMemo(() => {
    const titles = services.map((s) => s.title);
    return titles.length ? titles : ['Business Website Development', 'E-Commerce Website Development', 'Web Application Development', 'WhatsApp Business Integration'];
  }, [services]);

  const [form, setForm] = useState({
    full_name: '',
    company_name: '',
    email: '',
    whatsapp_number: '',
    service_required: preselectedService || serviceOptions[0],
    project_description: '',
    required_features: '',
    budget: '',
    timeline: '2 – 4 Weeks',
    reference_website: '',
    preferred_contact_method: 'WhatsApp',
    website_hp: '',
  });
  const [state, setState] = useState({ loading: false, error: '', duplicate: false, success: '', waLink: '' });

  useEffect(() => {
    if (preselectedService) {
      const match = serviceOptions.find(
        (s) =>
          s.toLowerCase() === preselectedService.toLowerCase() ||
          s.toLowerCase().includes(preselectedService.toLowerCase())
      );
      setForm((prev) => ({ ...prev, service_required: match || preselectedService }));
    }
  }, [preselectedService, serviceOptions]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    if (
      !form.full_name.trim() ||
      !form.company_name.trim() ||
      !form.email.trim() ||
      !isValidPhoneDigits(form.whatsapp_number) ||
      form.project_description.trim().length < 10
    ) {
      setState({
        loading: false,
        error: 'Please complete all required fields (valid 10–15 digit WhatsApp number and at least 10 characters describing your project).',
        duplicate: false,
        success: '',
        waLink: '',
      });
      return;
    }

    submittingRef.current = true;
    setState({ loading: true, error: '', duplicate: false, success: '', waLink: '' });

    const waLink = buildWhatsAppUrl(waNumber, buildServiceEnquiryMessage(form));
    try {
      const res = await api.post('/enquiries/service', form);
      const refCode = res.data?.referenceCode || (res.data?.id ? `ZYN-SRV-${res.data.id}` : '');
      setState({
        loading: false,
        error: '',
        duplicate: false,
        success: `Thank you! Your service quote request has been saved securely in our database${refCode ? ` (Ref #${refCode})` : ''}. Our development team will respond shortly, or you can connect on WhatsApp below.`,
        waLink,
      });
      setForm({
        full_name: '',
        company_name: '',
        email: '',
        whatsapp_number: '',
        service_required: serviceOptions[0],
        project_description: '',
        required_features: '',
        budget: '',
        timeline: '2 – 4 Weeks',
        reference_website: '',
        preferred_contact_method: 'WhatsApp',
        website_hp: '',
      });
      onSuccess?.();
    } catch (err) {
      const status = err.response?.status;
      const serverMsg = err.response?.data?.error;
      const isDup = status === 409 || Boolean(err.response?.data?.duplicate);
      setState({
        loading: false,
        error:
          serverMsg ||
          'Unable to reach the backend server right now. Please verify the API and MySQL database are running, or send your request via WhatsApp below.',
        duplicate: isDup,
        success: '',
        waLink,
      });
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-3 pb-3 border-b border-zyn-line">
        <div className="w-11 h-11 rounded-xl bg-zyn-cloud border border-zyn-blue/35 flex items-center justify-center shrink-0">
          <Code className="w-6 h-6 text-zyn-blue" />
        </div>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-zyn-blue">Service Enquiry Form</span>
          <h3 className="font-display font-bold text-xl text-zyn-ink">Request a Service Quote</h3>
        </div>
      </div>

      <input type="text" name="website_hp" value={form.website_hp} onChange={(e) => setForm({ ...form, website_hp: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="service-full_name" className="block text-xs font-semibold text-zyn-body mb-1">Full Name *</label>
          <input id="service-full_name" required type="text" placeholder="Your full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="service-company_name" className="block text-xs font-semibold text-zyn-body mb-1">Company Name *</label>
          <input id="service-company_name" required type="text" placeholder="Your business or brand name" value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} autoComplete="organization" className={inputClass} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="service-email" className="block text-xs font-semibold text-zyn-body mb-1">Email *</label>
          <input id="service-email" required type="email" placeholder="name@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" className={inputClass} />
        </div>
        <div>
          <label htmlFor="service-whatsapp_number" className="block text-xs font-semibold text-zyn-body mb-1">WhatsApp Number *</label>
          <input id="service-whatsapp_number" required type="tel" placeholder="10-digit WhatsApp number" value={form.whatsapp_number} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} autoComplete="tel" className={inputClass} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="service-service_required" className="block text-xs font-semibold text-zyn-body mb-1">Service Required *</label>
          <select id="service-service_required" value={form.service_required} onChange={(e) => setForm({ ...form, service_required: e.target.value })} className={inputClass}>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-white">{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="service-preferred_contact_method" className="block text-xs font-semibold text-zyn-body mb-1">Preferred Contact Method *</label>
          <select id="service-preferred_contact_method" value={form.preferred_contact_method} onChange={(e) => setForm({ ...form, preferred_contact_method: e.target.value })} className={inputClass}>
            <option value="WhatsApp" className="bg-white">WhatsApp</option>
            <option value="Phone Call" className="bg-white">Phone Call</option>
            <option value="Email" className="bg-white">Email</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="service-project_description" className="block text-xs font-semibold text-zyn-body mb-1">Project Description *</label>
        <textarea id="service-project_description" required rows={3} placeholder="Describe your business goals and what you want to build..." value={form.project_description} onChange={(e) => setForm({ ...form, project_description: e.target.value })} className={inputClass} />
      </div>

      <div>
        <label htmlFor="service-required_features" className="block text-xs font-semibold text-zyn-body mb-1">Required Features (Optional)</label>
        <input id="service-required_features" type="text" placeholder="e.g., Admin panel, Payment gateway, WhatsApp alerts, SEO" value={form.required_features} onChange={(e) => setForm({ ...form, required_features: e.target.value })} className={inputClass} />
      </div>

      <div className="grid sm:grid-cols-3 gap-3.5">
        <div>
          <label htmlFor="service-budget" className="block text-xs font-semibold text-zyn-body mb-1">Budget (Optional)</label>
          <input id="service-budget" type="text" placeholder="e.g., Flexible / Range" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="service-timeline" className="block text-xs font-semibold text-zyn-body mb-1">Timeline</label>
          <select id="service-timeline" value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })} className={inputClass}>
            <option value="Urgent (1 – 2 Weeks)" className="bg-white">Urgent (1 – 2 Weeks)</option>
            <option value="2 – 4 Weeks" className="bg-white">2 – 4 Weeks</option>
            <option value="1 – 2 Months" className="bg-white">1 – 2 Months</option>
            <option value="Flexible" className="bg-white">Flexible</option>
          </select>
        </div>
        <div>
          <label htmlFor="service-reference_website" className="block text-xs font-semibold text-zyn-body mb-1">Reference Website</label>
          <input id="service-reference_website" type="text" placeholder="https://example.com" value={form.reference_website} onChange={(e) => setForm({ ...form, reference_website: e.target.value })} className={inputClass} />
        </div>
      </div>

      {state.error && (
        <div
          className={`p-3 rounded-xl text-xs space-y-2 border ${
            state.duplicate
              ? 'bg-amber-50 border-amber-300 text-amber-900'
              : 'bg-red-50 border-red-300 text-red-800'
          }`}
        >
          <div className="flex items-start gap-2">
            {state.duplicate ? <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" /> : <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />}
            <span>{state.error}</span>
          </div>
          {state.waLink && (
            <a href={state.waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-zyn-green underline">
              <MessageCircle className="w-3.5 h-3.5" /> {state.duplicate ? 'Follow Up on WhatsApp' : 'Send Quote Request on WhatsApp Instead'}
            </a>
          )}
        </div>
      )}

      {state.success && (
        <div className="p-3.5 rounded-xl bg-zyn-mint border border-zyn-green/40 text-xs text-zyn-ink space-y-2">
          <div className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-zyn-green shrink-0 mt-0.5" /><span>{state.success}</span></div>
          {state.waLink && (
            <a href={state.waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-zyn-green underline">
              <MessageCircle className="w-3.5 h-3.5" /> Continue Chat on WhatsApp
            </a>
          )}
        </div>
      )}

      <button type="submit" disabled={state.loading} className="w-full zyn-btn-primary py-3.5 rounded-xl font-bold text-white shadow-soft disabled:opacity-60">
        {state.loading ? 'Submitting Quote Request...' : 'Request a Service Quote'}
      </button>
    </form>
  );
}

export function EnquiryModal({ modalType, preselectedValue, onClose }) {
  const dialogRef = useModalA11y(Boolean(modalType), onClose);

  return (
    <AnimatePresence>
      {modalType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-zyn-ink/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={modalType === 'course' ? 'Course enquiry form' : 'Service quote request form'}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="outline-none relative w-full max-w-2xl max-h-[90vh] overflow-y-auto zyn-card rounded-3xl p-6 sm:p-8 border border-zyn-blue/35 shadow-soft"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry modal"
              className="absolute top-5 right-5 p-2 rounded-xl bg-zyn-mist hover:bg-zyn-cloud text-zyn-body hover:text-zyn-ink"
            >
              <X className="w-5 h-5" />
            </button>

            {modalType === 'course' ? (
              <CourseEnquiryForm preselectedCourse={preselectedValue} />
            ) : (
              <ServiceEnquiryForm preselectedService={preselectedValue} />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
