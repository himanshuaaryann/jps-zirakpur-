import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { Home, Users, TrendingUp, Award, Star, MapPin } from 'lucide-react';

const stats = [
  { icon: Home, value: 500, suffix: '+', label: 'Properties Sold', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: Users, value: 1200, suffix: '+', label: 'Happy Families', color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { icon: TrendingUp, value: 15, suffix: '+', label: 'Years Experience', color: 'text-sky-600', bg: 'bg-sky-50' },
  { icon: Award, value: 98, suffix: '%', label: 'Client Satisfaction', color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: Star, value: 4.9, suffix: '', label: 'Average Rating', color: 'text-amber-600', bg: 'bg-amber-50', decimals: 1 },
  { icon: MapPin, value: 50, suffix: '+', label: 'Locations Covered', color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

export default function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-xs font-semibold tracking-widest uppercase mb-4">
            Our Achievements
          </div>
          <h2 className="text-4xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Numbers That Speak For Us
          </h2>
          <p className="text-blue-200/80 mt-3 max-w-xl mx-auto">
            Trusted by thousands of families across Punjab for premium real estate services
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass rounded-2xl p-6 text-center group cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon size={22} />
              </div>
              <div className="text-3xl font-bold text-white counter-number">
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2}
                    decimals={(stat as any).decimals || 0}
                    suffix={stat.suffix}
                  />
                ) : (
                  '0'
                )}
              </div>
              <div className="text-blue-200/80 text-xs font-medium mt-2 leading-snug">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
