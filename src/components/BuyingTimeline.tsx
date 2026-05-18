import { motion } from 'framer-motion';
import { Search, Calendar, FileText, CreditCard, Stamp, Key } from 'lucide-react';

const steps = [
  {
    step: 1,
    icon: Search,
    title: 'Search Property',
    description: 'Browse our curated portfolio of premium properties. Filter by location, budget, type, and BHK to find your perfect match.',
    color: 'from-blue-500 to-blue-600',
    lightColor: 'bg-blue-50',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-200',
    duration: '1–3 Days',
  },
  {
    step: 2,
    icon: Calendar,
    title: 'Schedule Site Visit',
    description: 'Book a personalized site visit with our expert property consultants. Experience the property in person with full guidance.',
    color: 'from-indigo-500 to-indigo-600',
    lightColor: 'bg-indigo-50',
    textColor: 'text-indigo-600',
    borderColor: 'border-indigo-200',
    duration: '1 Day',
  },
  {
    step: 3,
    icon: FileText,
    title: 'Documentation',
    description: 'Our team assists you with all legal documentation — title deed verification, NOC, sale agreement, and more.',
    color: 'from-sky-500 to-sky-600',
    lightColor: 'bg-sky-50',
    textColor: 'text-sky-600',
    borderColor: 'border-sky-200',
    duration: '7–14 Days',
  },
  {
    step: 4,
    icon: CreditCard,
    title: 'Loan Approval',
    description: 'We connect you with leading banks and NBFCs for the best home loan rates. Get pre-approved quickly with our assistance.',
    color: 'from-violet-500 to-violet-600',
    lightColor: 'bg-violet-50',
    textColor: 'text-violet-600',
    borderColor: 'border-violet-200',
    duration: '7–21 Days',
  },
  {
    step: 5,
    icon: Stamp,
    title: 'Registration',
    description: 'Complete the property registration at the sub-registrar office. We handle all stamp duty and registration formalities.',
    color: 'from-blue-600 to-indigo-600',
    lightColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-300',
    duration: '1–3 Days',
  },
  {
    step: 6,
    icon: Key,
    title: 'Get Keys 🎉',
    description: 'Congratulations! Receive the keys to your new dream property. Welcome to your new home with Jindal Property Services.',
    color: 'from-emerald-500 to-teal-600',
    lightColor: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    borderColor: 'border-emerald-200',
    duration: 'Move In!',
  },
];

export default function BuyingTimeline() {
  return (
    <section id="timeline" className="py-24 section-bg-2 relative overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-blue-100/80 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-indigo-100/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-widest uppercase mb-4"
          >
            Simple Process
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-blue-950 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Your Journey to{' '}
            <span className="text-gradient italic">Homeownership</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-slate-500 max-w-2xl mx-auto text-lg"
          >
            From search to keys — our expert team guides you through every step of the property buying process.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-0.5 bg-gradient-to-b from-blue-200 via-blue-400 to-emerald-400 -translate-x-1/2" />

          <div className="space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`flex gap-8 items-center ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                {/* Card */}
                <div className="flex-1">
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className={`glass-card rounded-3xl p-6 sm:p-8 border ${step.borderColor} shadow-xl shadow-slate-100 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-400 group`}
                  >
                    <div className="flex items-start gap-5">
                      <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                        <step.icon size={24} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className={`text-xs font-bold ${step.textColor} uppercase tracking-widest`}>Step {step.step}</div>
                          <span className={`text-xs px-3 py-1 rounded-full ${step.lightColor} ${step.textColor} font-semibold`}>
                            {step.duration}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-blue-950 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                          {step.title}
                        </h3>
                        <p className="text-slate-500 leading-relaxed text-sm">{step.description}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Center dot (desktop only) */}
                <div className="hidden lg:flex flex-shrink-0 w-14 h-14 items-center justify-center relative z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold text-sm shadow-xl ring-4 ring-white`}
                  >
                    {step.step}
                  </motion.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden lg:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
