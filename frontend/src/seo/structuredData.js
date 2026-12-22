// JSON-LD (schema.org) for the homepage. Pure data code with no React or browser APIs, so the
// SAME builder runs at build time (vite-plugin-seo.js, static fallback for crawlers that do not
// run JavaScript) and in the browser (hooks/useStructuredData.js, refreshed with the live
// courses/services from the admin CMS so the markup always matches what visitors see).

import { displayName } from '../utils/brand.js';
import { resolveContactEmail, safeHttpUrl, websiteHref } from '../utils/siteUrl.js';

export const SITE_DESCRIPTION =
  'Zynovate Technologies offers practical IT training (Full Stack, Python, Java, MERN, Data Analytics, AI/ML) and custom web & software development.';

const intlPhone = (digits) => `+91-${String(digits || '').replace(/\D/g, '').slice(-10)}`;
const stripQuery = (url) => String(url || '').split('?')[0];
const clip = (text, max = 500) => {
  const value = String(text || '').trim();
  return value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value;
};

export function buildStructuredData({ settings = {}, courses = [], services = [], faqs = [] }) {
  const site = websiteHref(settings.website_url).replace(/\/+$/, '');
  const name = displayName(settings.company_name);
  const orgId = `${site}/#organization`;
  const siteId = `${site}/#website`;
  const email = resolveContactEmail(settings);
  const sameAs = [
    stripQuery(safeHttpUrl(settings.social_instagram)),
    stripQuery(safeHttpUrl(settings.social_youtube)),
    stripQuery(safeHttpUrl(settings.social_linkedin)),
  ].filter((url) => url && !/^https?:\/\/(www\.)?(instagram|youtube|linkedin)\.com\/?$/i.test(url));

  const graph = [
    {
      '@type': ['Organization', 'EducationalOrganization'],
      '@id': orgId,
      name,
      url: `${site}/`,
      logo: { '@type': 'ImageObject', url: `${site}/assets/icon-512.png`, width: 512, height: 512 },
      image: `${site}/assets/og-image.png`,
      slogan: settings.tagline || 'Learn • Build • Deploy',
      description: SITE_DESCRIPTION,
      email,
      telephone: intlPhone(settings.primary_phone),
      contactPoint: [
        { '@type': 'ContactPoint', contactType: 'customer support', telephone: intlPhone(settings.primary_phone), email },
        { '@type': 'ContactPoint', contactType: 'admissions', telephone: intlPhone(settings.secondary_phone), email },
      ],
      sameAs,
    },
    {
      '@type': 'WebSite',
      '@id': siteId,
      url: `${site}/`,
      name,
      description: SITE_DESCRIPTION,
      inLanguage: 'en-IN',
      publisher: { '@id': orgId },
    },
    {
      '@type': 'WebPage',
      '@id': `${site}/#webpage`,
      url: `${site}/`,
      name: `${name} | IT Training & Software Development`,
      isPartOf: { '@id': siteId },
      about: { '@id': orgId },
      inLanguage: 'en-IN',
      primaryImageOfPage: { '@type': 'ImageObject', url: `${site}/assets/og-image.png`, width: 1200, height: 630 },
    },
  ];

  if (courses.length) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${site}/#courses`,
      name: `${name} training courses`,
      itemListElement: courses.map((course, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Course',
          name: course.title,
          description: clip(course.short_description || course.title),
          provider: { '@id': orgId },
        },
      })),
    });
  }

  if (services.length) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${site}/#services`,
      name: `${name} web & software services`,
      itemListElement: services.map((service, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: service.title,
          serviceType: service.category || 'Web Development',
          description: clip(service.description || service.overview || service.title),
          provider: { '@id': orgId },
        },
      })),
    });
  }

  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${site}/#faq`,
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
