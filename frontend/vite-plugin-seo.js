// Build-time SEO for the single-page app.
//
// A React SPA ships an empty <div id="root">, so crawlers that do not run JavaScript (and the
// first moments of every crawl) see no content. This plugin fills index.html at build time with:
//   1. JSON-LD structured data (Organization, WebSite, Courses, Services, FAQ)
//   2. a <noscript> fallback with the headline, course/service names and contact details
//   3. sitemap.xml with the current build date as <lastmod>
//
// Everything is generated from src/config/siteConfig.js, the same data the page renders, so the
// markup always matches the visible content (a Google requirement for structured data).

import {
  DEFAULT_SETTINGS,
  DEFAULT_COURSES,
  DEFAULT_SERVICES,
  FAQ_ITEMS,
} from './src/config/siteConfig.js';
import { buildStructuredData, SITE_DESCRIPTION } from './src/seo/structuredData.js';
import { websiteHref } from './src/utils/siteUrl.js';

const SITE = websiteHref(DEFAULT_SETTINGS.website_url).replace(/\/+$/, '');
const NAME = 'Zynovate Technologies';
const DESCRIPTION = SITE_DESCRIPTION;

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Keeps the JSON inside <script> from ever closing the tag early.
const safeJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

function buildJsonLd() {
  const data = buildStructuredData({
    settings: DEFAULT_SETTINGS,
    courses: DEFAULT_COURSES,
    services: DEFAULT_SERVICES,
    faqs: FAQ_ITEMS,
  });
  // id lets the app refresh this block with live CMS data (src/hooks/useStructuredData.js)
  return `<script type="application/ld+json" id="zyn-jsonld">${safeJson(data)}</script>`;
}

function buildNoscript() {
  const courses = DEFAULT_COURSES.map((c) => `<li>${escapeHtml(c.title)}</li>`).join('');
  const services = DEFAULT_SERVICES.map((s) => `<li>${escapeHtml(s.title)}</li>`).join('');
  const phone1 = escapeHtml(DEFAULT_SETTINGS.primary_phone);
  const phone2 = escapeHtml(DEFAULT_SETTINGS.secondary_phone);
  const email = escapeHtml(DEFAULT_SETTINGS.email);

  return `<noscript>
      <main style="max-width:760px;margin:0 auto;padding:32px 20px;font-family:system-ui,sans-serif;color:#06193F;line-height:1.6">
        <h1>${NAME} — IT Training &amp; Software Development</h1>
        <p>${escapeHtml(DESCRIPTION)}</p>
        <h2>Training courses</h2>
        <ul>${courses}</ul>
        <h2>Web &amp; software services</h2>
        <ul>${services}</ul>
        <h2>Contact</h2>
        <p>Phone: <a href="tel:+91${phone1}">+91 ${phone1}</a>, <a href="tel:+91${phone2}">+91 ${phone2}</a><br />
        Email: <a href="mailto:${email}">${email}</a></p>
        <p>Please enable JavaScript to use this website and its enquiry forms.</p>
      </main>
    </noscript>`;
}

function buildSitemap() {
  const lastmod = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <!-- Single-page site: every section lives on the home page. /admin is intentionally excluded. -->
  <url>
    <loc>${SITE}/</loc>
    <lastmod>${lastmod}</lastmod>
    <image:image>
      <image:loc>${SITE}/assets/og-image.png</image:loc>
      <image:title>${NAME} — Learn, Build, Deploy</image:title>
    </image:image>
  </url>
</urlset>
`;
}

export default function seoPlugin() {
  return {
    name: 'zynovate-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace('<!--SEO_JSON_LD-->', buildJsonLd())
          .replace('<!--SEO_NOSCRIPT-->', buildNoscript());
      },
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap() });
    },
  };
}
