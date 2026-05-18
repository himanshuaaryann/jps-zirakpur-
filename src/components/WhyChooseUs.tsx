import { motion } from 'framer-motion';
import { Shield, Headphones, TrendingUp, FileCheck, Users, Zap } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Verified Properties',
    description: 'Every property is thoroughly verified for clear title, approvals, and legal compliance before listing.',
    color: 'from-blue-500 to-blue-700',
    bg: 'from-blue-50 to-blue-100/50',
  },
  {
    icon: Headphones,
    title: '24/7 Expert Support',
    description: 'Our dedicated property consultants are available round the clock to answer all your queries.',
    color: 'from-indigo-500 to-indigo-700',
    bg: 'from-indigo-50 to-indigo-100/50',
  },
  {
    icon: TrendingUp,
    title: 'Best Market Price',
    description: 'Leveraging 15+ years of market expertise to ensure you get the best value for your investment.',
    color: 'from-sky-500 to-sky-700',
    bg: 'from-sky-50 to-sky-100/50',
  },
  {
    icon: FileCheck,
    title: 'End-to-End Assistance',
    description: 'From property search to registration and key handover — we handle everything for you.',
    color: 'from-violet-500 to-violet-700',
    bg: 'from-violet-50 to-violet-100/50',
  },
  {
    icon: Users,
    title: 'Trusted by 1200+ Clients',
    description: 'A proven track record of successfully helping over 1,200 families find their dream homes.',
    color: 'from-emerald-500 to-emerald-700',
    bg: 'from-emerald-50 to-emerald-100/50',
  },
  {
    icon: Zap,
    title: 'Fast Processing',
    description: 'Quick loan approvals, streamlined documentation, and expedited registration processes.',
    color: 'from-amber-500 to-orange-600',
    bg: 'from-amber-50 to-orange-50',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row gap-10 items-start mb-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-widest uppercase mb-4"
            >
              Why Jindal Property
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-bold text-blue-950 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              The Premium Choice for{' '}
              <span className="text-gradient italic">Real Estate</span>
              {' '}in Punjab
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:w-1/2 lg:pt-14"
          >
            <p className="text-slate-500 text-lg leading-relaxed mb-6">
              With over 15 years of trusted expertise in Punjab's real estate market, Jindal Property Services delivers unparalleled property consultancy with transparency, integrity, and results.
            </p>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(59,130,246,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-full shadow-xl shadow-blue-500/30 text-sm hover:from-blue-500 hover:to-blue-700 transition-all duration-300"
            >
              Schedule Free Consultation →
            </motion.button>
          </motion.div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative rounded-3xl p-7 overflow-hidden border border-slate-100 shadow-lg shadow-slate-100 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-400 bg-white"
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-3xl`} />

              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-blue-950 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 rounded-3xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-blue-500/30 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-20 w-48 h-48 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-2">Limited Offer</div>
            <h3 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              Free Property Consultation
            </h3>
            <p className="text-blue-100/80 text-sm max-w-md">
              Book a free 30-minute consultation with our senior property expert. Get personalized advice tailored to your needs.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 relative">
            <motion.a
              href="tel:+919888815655"
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 bg-white text-blue-700 font-bold rounded-full shadow-xl text-sm hover:bg-blue-50 transition-all whitespace-nowrap"
            >
              Call Now: +91 98888 15655
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/40 text-white font-bold rounded-full text-sm hover:bg-white/30 transition-all whitespace-nowrap"
            >
              Book Online →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
