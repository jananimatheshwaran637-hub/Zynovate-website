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
    <a
      href={waHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold px-4 py-3 rounded-full shadow-glow-green transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 fill-slate-950" />
      <span className="hidden sm:inline text-sm">WhatsApp Us</span>
    </a>
  );
}
