import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'What areas does Jindal Property Services cover?',
    a: 'We primarily specialize in properties across Zirakpur, Peermuchalla, Dhakoli, Baltana, Aerocity Road, Landra, and surrounding areas in Punjab. We also have listings across Mohali, Chandigarh tricity, and Panchkula.',
  },
  {
    q: 'How do I schedule a site visit for a property?',
    a: 'You can schedule a site visit by calling us at +91 98888 15655, filling out our contact form, or clicking the "Book Site Visit" button. Our team will confirm your appointment within 2–4 hours and arrange a guided visit.',
  },
  {
    q: 'Do you assist with home loan processing?',
    a: 'Yes! We have strong partnerships with leading banks (SBI, HDFC, ICICI, Axis) and NBFCs offering competitive interest rates starting from 8.5% p.a. Our loan advisory team will help you get pre-approved quickly with minimal documentation.',
  },
  {
    q: 'What are the typical charges involved in buying a property?',
    a: 'In Punjab, the typical charges include: Stamp Duty (5–7% of property value), Registration Charges (1%), legal fees, society maintenance deposits, and our service fee. We provide a complete cost breakdown upfront with no hidden charges.',
  },
  {
    q: 'Are the listed properties RERA registered?',
    a: 'Yes, all projects we list comply with RERA (Real Estate Regulatory Authority) Punjab guidelines. We verify all documentation, title deeds, approvals, and builder credentials before listing any property on our platform.',
  },
  {
    q: 'Can NRIs buy property through Jindal Property Services?',
    a: 'Absolutely! We have a dedicated NRI desk to assist Indian diaspora with property purchase, documentation, power of attorney, FEMA compliance, and repatriation of funds. We offer virtual tours and online processing for convenience.',
  },
  {
    q: 'What is the minimum budget for properties in Zirakpur?',
    a: 'Properties in Zirakpur range from affordable residential plots starting at ₹25–40 Lakhs to ultra-luxury villas at ₹3–6 Crore. We have options across all budget segments. Our consultants will help match the best properties to your budget.',
  },
  {
    q: 'Do you offer property management services?',
    a: 'Yes, we offer comprehensive property management services including rental management, tenant sourcing, maintenance coordination, rent collection, and property inspection — ideal for investors and NRI property owners.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 section-bg-2 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-100/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-widest uppercase mb-4"
          >
            <HelpCircle size={12} />
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-blue-950 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Frequently Asked{' '}
            <span className="text-gradient italic">Questions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-xl mx-auto"
          >
            Everything you need to know about buying or renting property with Jindal Property Services.
          </motion.p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card rounded-2xl border border-slate-100 overflow-hidden shadow-md shadow-slate-100 hover:shadow-lg hover:border-blue-100 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <span className="font-semibold text-blue-950 text-base pr-4 group-hover:text-blue-700 transition-colors">
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === i
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-blue-50 text-blue-600'
                  }`}
                >
                  <Plus size={16} />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-slate-500 leading-relaxed text-sm border-t border-slate-100 pt-4">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
