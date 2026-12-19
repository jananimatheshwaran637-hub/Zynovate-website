import { DEFAULT_SETTINGS } from '../config/siteConfig';
import { websiteLabel } from './siteUrl';

const SITE_LABEL = websiteLabel(DEFAULT_SETTINGS.website_url);

export function normalizeIndianWhatsApp(rawNumber) {
  const digits = String(rawNumber || '9344603824').replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) return digits;
  return `91${digits.slice(-10)}`;
}

export function buildWhatsAppUrl(phoneNumber, message) {
  const number = normalizeIndianWhatsApp(phoneNumber);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildServiceEnquiryMessage(form) {
  return [
    '*ZYNOVATE TECHNOLOGIES – Service Quote Request*',
    '----------------------------------------',
    `Full Name: ${form.full_name}`,
    `Company Name: ${form.company_name}`,
    `Email: ${form.email}`,
    `WhatsApp Number: ${form.whatsapp_number}`,
    `Service Required: ${form.service_required}`,
    `Project Description: ${form.project_description}`,
    `Required Features: ${form.required_features || 'Not specified'}`,
    `Budget: ${form.budget || 'Not specified'}`,
    `Timeline: ${form.timeline || 'Not specified'}`,
    `Reference Website: ${form.reference_website || 'None'}`,
    `Preferred Contact Method: ${form.preferred_contact_method || 'WhatsApp'}`,
    '----------------------------------------',
    `Sent via ${SITE_LABEL}`,
  ].join('\n');
}

export function buildCourseEnquiryMessage(form) {
  return [
    '*ZYNOVATE TECHNOLOGIES – Course Admission Enquiry*',
    '----------------------------------------',
    `Full Name: ${form.full_name}`,
    `Email: ${form.email}`,
    `WhatsApp Number: ${form.whatsapp_number}`,
    `City: ${form.city}`,
    `Qualification: ${form.qualification}`,
    `Interested Course: ${form.interested_course}`,
    `Preferred Learning Mode: ${form.preferred_learning_mode}`,
    `Duration Preference: ${form.duration_preference}`,
    `Skill Level: ${form.skill_level}`,
    `Message: ${form.message || 'None'}`,
    '----------------------------------------',
    `Sent via ${SITE_LABEL}`,
  ].join('\n');
}
