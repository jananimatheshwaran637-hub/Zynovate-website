import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ShieldAlert, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_INTEGRATION_SERVICES } from '../../config/siteConfig';

export default function WhatsAppServicesSection({ onRequestQuote }) {
  return (
    <section id="whatsapp-services" className="py-20 lg:py-24 bg-zyn-deep/45 border-y border-zyn-green/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-zyn-green/15 border border-zyn-green/35 text-zyn-green text-xs font-bold uppercase tracking-widest mb-4">
            <MessageCircle className="w-4 h-4" />
            WhatsApp Business &amp; Automation Solutions
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            WhatsApp <span className="text-zyn-green">Integration Services</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Connect directly with customers on the messaging platform they trust—from instant click-to-chat buttons to structured enquiry routing and official WhatsApp Business Platform API workflows.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {WHATSAPP_INTEGRATION_SERVICES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              className="zyn-glass rounded-2xl p-6 hover:border-zyn-green/55 hover:-translate-y-1 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-zyn-green/15 border border-zyn-green/35 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-5 h-5 text-zyn-green" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Platform Compliance & CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="zyn-glass rounded-2xl p-6 sm:p-7 border border-zyn-green/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-3.5 max-w-3xl">
            <ShieldAlert className="w-6 h-6 text-zyn-cyan shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              <span className="font-bold text-white">Platform Approval Notice: </span>
              Standard floating WhatsApp chat buttons and Click-to-WhatsApp enquiry links work immediately with your business number. Official API automation features—such as automated customer notifications, order confirmation messages, and appointment notifications—depend on{' '}
              <span className="text-zyn-cyan font-semibold">WhatsApp Business Platform configuration, Meta account permissions, and required template approvals</span>.
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRequestQuote?.('WhatsApp Business Integration')}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-zyn-cyan to-zyn-green hover:opacity-95 shadow-glow-green transition"
          >
            Request WhatsApp Integration <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
