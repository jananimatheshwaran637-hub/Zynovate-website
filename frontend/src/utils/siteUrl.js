// Small helpers for URLs and contact details that come from the admin-editable settings.

export const DEFAULT_SITE_URL = 'https://zynovatetechnologies.com';
export const DEFAULT_CONTACT_EMAIL = 'zynovatetechnologys@gmail.com';

// The previous domain. Values stored in the database before the domain change may still
// point at it, so they are mapped to the current site instead of being rendered.
const LEGACY_DOMAIN = /(^|\.)zynovate\.in$/i;

const withProtocol = (value) => (/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);

/**
 * Returns a normalised absolute http(s) URL, or '' when the value is empty/invalid or uses
 * another scheme (javascript:, data:, ...). Use for every href built from editable data.
 */
export function safeHttpUrl(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return '';
  try {
    const url = new URL(withProtocol(raw));
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

/** Absolute URL of the company website (falls back to the production domain). */
export function websiteHref(value) {
  const href = safeHttpUrl(value);
  if (!href) return DEFAULT_SITE_URL;
  try {
    return LEGACY_DOMAIN.test(new URL(href).hostname) ? DEFAULT_SITE_URL : href;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

/** Human-readable form without scheme or trailing slash, e.g. "zynovatetechnologies.com". */
export function websiteLabel(value) {
  return websiteHref(value).replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

/** Contact e-mail from settings, ignoring unverified mailboxes on the retired domain. */
export function resolveContactEmail(settings = {}) {
  const email = String(settings.email || '').trim();
  if (!email || /@([a-z0-9-]+\.)*zynovate\.in$/i.test(email)) return DEFAULT_CONTACT_EMAIL;
  return email;
}
