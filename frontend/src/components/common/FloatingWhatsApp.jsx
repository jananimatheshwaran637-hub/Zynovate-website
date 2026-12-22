import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { websiteLabel } from '../../utils/siteUrl';

export default function FloatingWhatsApp() {
  const { settings } = useSite();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number || settings.primary_phone || '9344603824',
    `Hello Zynovate Technologies! I visited ${websiteLabel(settings.website_url)} and would like to know more about your courses and web development services.`
  );

  return (
    <aside aria-label="Quick contact">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="zyn-btn-green fixed bottom-6 right-6 z-40 flex items-center gap-2.5 font-bold px-4 py-3 rounded-full shadow-soft hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="hidden sm:inline text-sm">WhatsApp Us</span>
      </a>
    </aside>
  );
}
