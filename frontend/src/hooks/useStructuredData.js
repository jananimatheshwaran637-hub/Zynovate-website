import { useEffect } from 'react';
import { useSite } from '../context/SiteContext';
import { buildStructuredData } from '../seo/structuredData';
import { FAQ_ITEMS } from '../config/siteConfig';

/**
 * Keeps the homepage JSON-LD in sync with the live content (courses/services edited in the admin
 * CMS). index.html ships a static version generated at build time; this replaces it once the
 * data is loaded, so crawlers that run JavaScript (Googlebot) always see markup that matches
 * the visible page.
 */
export default function useStructuredData() {
  const { settings, courses, services } = useSite();

  useEffect(() => {
    const el = document.getElementById('zyn-jsonld');
    if (!el) return;
    el.textContent = JSON.stringify(buildStructuredData({ settings, courses, services, faqs: FAQ_ITEMS }));
  }, [settings, courses, services]);
}
