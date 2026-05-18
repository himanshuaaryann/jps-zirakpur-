import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    role: 'Purchased Luxury Villa',
    location: 'Sanoli Road, Kishanpura, Zirakpur',
    avatar: 'RS',
    avatarBg: 'from-blue-500 to-blue-700',
    rating: 5,
    text: "Jindal Property Services helped us find Hi Greens, the perfect luxury villa in Zirakpur. Their team was incredibly professional, transparent in every step, and found us the perfect property within our budget. Highly recommended!",
    property: 'Hi Greens Villa – ₹95 L',
  },
  {
    id: 2,
    name: 'Priya Mehta',
    role: 'Purchased 2BHK Apartment',
    location: 'Dhakoli, Zirakpur',
    avatar: 'PM',
    avatarBg: 'from-indigo-500 to-violet-600',
    rating: 5,
    text: "As a first-time homebuyer, I was nervous about the process. The Jindal team guided me through everything — from property selection to loan approval to registration. They made it completely stress-free. Exceptional service!",
    property: '2 BHK Apartment – ₹72 L',
  },
  {
    id: 3,
    name: 'Gurpreet Singh',
    role: 'Invested in Commercial Space',
    location: 'VIP Road, Zirakpur',
    avatar: 'GS',
    avatarBg: 'from-sky-500 to-blue-600',
    rating: 5,
    text: "I purchased a commercial office space as an investment property. Jindal's market insights were invaluable. The property has already appreciated 18% in value since I bought it. Their ROI projections were spot on!",
    property: 'Commercial Office – ₹1.5 Cr',
  },
  {
    id: 4,
    name: 'Anita Kapoor',
    role: 'Purchased Residential Plot',
    location: 'Baltana, Zirakpur',
    avatar: 'AK',
    avatarBg: 'from-emerald-500 to-teal-600',
    rating: 5,
    text: "Found the perfect residential plot through Jindal Property Services. The documentation process was handled seamlessly, and the team was available 24/7 to answer all our queries. True professionals!",
    property: 'Residential Plot – ₹48 L',
  },
  {
    id: 5,
    name: 'Vikram Bhatia',
    role: 'Purchased Penthouse',
    location: 'Aerocity Road, Zirakpur',
    avatar: 'VB',
    avatarBg: 'from-amber-500 to-orange-600',
    rating: 5,
    text: "The penthouse we purchased through Jindal is absolutely stunning. Their team has an eye for premium properties and understood exactly what we were looking for. The entire buying process was smooth and transparent.",
    property: 'Penthouse – ₹3.8 Cr',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible = [
    testimonials[(current) % testimonials.length],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-300 text-xs font-semibold tracking-widest uppercase mb-4"
          >
            <MessageSquare size={12} />
            Client Reviews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What Our Clients{' '}
            <span className="italic text-blue-300">Say</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-blue-200/70 max-w-xl mx-auto"
          >
            Real experiences from real clients who trusted us with their most important investment.
          </motion.p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <AnimatePresence mode="wait">
            {visible.map((testimonial, i) => (
              <motion.div
                key={`${testimonial.id}-${current}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`testimonial-card rounded-3xl p-7 ${i === 1 ? 'md:scale-105 md:-mt-4 md:shadow-2xl' : ''}`}
              >
                {/* Quote icon */}
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-5">
                  <Quote size={18} className="text-blue-600" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, si) => (
                    <Star key={si} size={14} className="text-amber-500 fill-amber-500" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-slate-600 leading-relaxed text-sm mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Property tag */}
                <div className="bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1.5 rounded-lg inline-block mb-5">
                  {testimonial.property}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 border-t border-slate-100 pt-5">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${testimonial.avatarBg} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-blue-950 text-sm">{testimonial.name}</div>
                    <div className="text-slate-400 text-xs">{testimonial.role}</div>
                    <div className="text-blue-400 text-xs">{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <motion.button
            onClick={prev}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current ? 'w-8 h-2 bg-blue-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <motion.button
            onClick={next}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
