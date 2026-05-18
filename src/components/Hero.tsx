import { motion } from 'framer-motion';
import { Search, MapPin, Home, TrendingUp, Award, Users, ChevronDown, Star, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const stats = [
  { icon: Home, value: '500+', label: 'Properties Sold', color: 'from-blue-500 to-blue-600' },
  { icon: Users, value: '1200+', label: 'Happy Clients', color: 'from-indigo-500 to-indigo-600' },
  { icon: TrendingUp, value: '15+', label: 'Years Experience', color: 'from-sky-500 to-sky-600' },
  { icon: Award, value: '98%', label: 'Satisfaction', color: 'from-violet-500 to-violet-600' },
];

export default function Hero() {
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [listingType, setListingType] = useState('buy');

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Full background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=90&fit=crop"
          alt="Luxury Real Estate Zirakpur"
          className="w-full h-full object-cover object-center"
        />
        {/* Multi-layer overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050d3a]/95 via-[#0d2080]/82 to-[#1a52c9]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020820]/85 via-transparent to-[#020820]/30" />
      </div>

      {/* Animated bokeh dots */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none z-10"
          style={{
            width: [120, 80, 200, 60, 150, 90][i],
            height: [120, 80, 200, 60, 150, 90][i],
            left: [`8%`, `75%`, `20%`, `90%`, `55%`, `40%`][i],
            top: [`20%`, `60%`, `70%`, `15%`, `40%`, `80%`][i],
            background: `radial-gradient(circle, rgba(59,130,246,${[0.12, 0.08, 0.1, 0.06, 0.09, 0.07][i]}) 0%, transparent 70%)`,
            filter: 'blur(40px)',
          }}
          animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: [4, 5, 6, 4.5, 5.5, 3.5][i], repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: Main copy */}
          <div className="lg:col-span-7">
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white/90 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Punjab's #1 Premium Real Estate
              </div>
              <div className="flex items-center gap-1 px-3 py-2 rounded-full bg-amber-500/20 border border-amber-400/30">
                <Star size={12} className="text-amber-400 fill-amber-400" />
                <span className="text-amber-300 text-xs font-semibold">4.9 Rating</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1
                className="text-5xl sm:text-6xl lg:text-[68px] font-bold text-white leading-[1.03] mb-6 tracking-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Find Your{' '}
                <em className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-300 to-blue-400">
                  Dream
                </em>
                <br />
                Property in
                <br />
                <span
                  className="text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #93c5fd, #60a5fa, #3b82f6)' }}
                >
                  Zirakpur
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-blue-100/85 text-xl leading-relaxed mb-8 max-w-2xl font-light"
            >
              Premium homes, luxury villas, commercial spaces &amp; investment properties crafted for modern living.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <motion.button
                onClick={() => scrollTo('#properties')}
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(59,130,246,0.7)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold rounded-full shadow-2xl shadow-blue-600/50 hover:from-blue-400 hover:to-blue-600 transition-all duration-300 text-sm"
              >
                Explore Properties
                <ArrowRight size={16} />
              </motion.button>
              <motion.button
                onClick={() => scrollTo('#contact')}
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255,255,255,0.25)' }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 bg-white/15 backdrop-blur-lg border-2 border-white/40 text-white font-bold rounded-full hover:bg-white/25 transition-all duration-300 text-sm"
              >
                Book Site Visit
              </motion.button>
              <motion.button
                onClick={() => scrollTo('#contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 bg-transparent border border-white/25 text-white/80 font-semibold rounded-full hover:bg-white/10 transition-all duration-300 text-sm"
              >
                Contact Us
              </motion.button>
            </motion.div>

            {/* Location chip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex items-center gap-2 text-blue-200/70 text-sm"
            >
              <MapPin size={14} className="text-blue-400 flex-shrink-0" />
              <span>First Floor, Bristol Homes, SCF 7, Peermuchalla, Dhakoli, Zirakpur, Punjab 140603</span>
            </motion.div>
          </div>

          {/* Right: Floating cards */}
          <div className="hidden lg:flex lg:col-span-5 flex-col gap-4">
            {/* Stat cards grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.12 }}
                  className={`stat-card rounded-2xl p-5 text-white ${i % 2 === 0 ? 'float-animation' : 'float-animation-delay'}`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
                    <stat.icon size={18} />
                  </div>
                  <div className="text-2xl font-bold counter-number">{stat.value}</div>
                  <div className="text-blue-200/80 text-xs font-medium mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Featured property preview card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="glass rounded-3xl overflow-hidden"
            >
              <div className="relative h-36">
                <img
                  src="/WhatsApp Image 2026-05-18 at 11.08.48 AM.jpeg"
                  alt="Featured Property"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent" />
                <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  Featured
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-white font-bold text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>Hi Greens Villa</div>
                  <div className="text-blue-200 text-xs">Sanoli Road, Kishanpura</div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-blue-300 text-xs mb-0.5">Starting from</div>
                    <div className="text-white font-bold text-xl">₹95 Lakhs</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/60 text-xs">4 BHK • 3200 sq.ft</div>
                    <div className="mt-1 inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-400 text-xs px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Available Now
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-12 search-glass rounded-3xl p-3"
        >
          <div className="flex flex-col sm:flex-row gap-3 items-stretch">
            {/* Buy/Rent Toggle */}
            <div className="flex bg-white/10 rounded-2xl p-1 gap-1 flex-shrink-0 self-center sm:self-auto">
              {['buy', 'rent'].map((type) => (
                <button
                  key={type}
                  onClick={() => setListingType(type)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold capitalize transition-all duration-300 ${
                    listingType === type
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-700/50'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative">
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full h-full px-4 py-3.5 bg-white/10 border border-white/20 rounded-2xl text-white text-sm focus:outline-none focus:border-blue-300 focus:bg-white/20 transition-all appearance-none placeholder-white/50"
                >
                  <option value="" className="bg-[#0d2080]">🏠 Property Type</option>
                  <option value="villa" className="bg-[#0d2080]">Luxury Villa</option>
                  <option value="apartment" className="bg-[#0d2080]">Apartment</option>
                  <option value="plot" className="bg-[#0d2080]">Residential Plot</option>
                  <option value="commercial" className="bg-[#0d2080]">Commercial Space</option>
                  <option value="farmhouse" className="bg-[#0d2080]">Farmhouse</option>
                  <option value="penthouse" className="bg-[#0d2080]">Penthouse</option>
                </select>
              </div>
              <div className="relative">
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full h-full px-4 py-3.5 bg-white/10 border border-white/20 rounded-2xl text-white text-sm focus:outline-none focus:border-blue-300 focus:bg-white/20 transition-all appearance-none"
                >
                  <option value="" className="bg-[#0d2080]">📍 Location</option>
                  <option value="zirakpur" className="bg-[#0d2080]">Zirakpur</option>
                  <option value="peermuchalla" className="bg-[#0d2080]">Peermuchalla</option>
                  <option value="dhakoli" className="bg-[#0d2080]">Dhakoli</option>
                  <option value="aerocity" className="bg-[#0d2080]">Aerocity Road</option>
                  <option value="baltana" className="bg-[#0d2080]">Baltana</option>
                  <option value="landra" className="bg-[#0d2080]">Landra</option>
                </select>
              </div>
              <div className="relative">
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full h-full px-4 py-3.5 bg-white/10 border border-white/20 rounded-2xl text-white text-sm focus:outline-none focus:border-blue-300 focus:bg-white/20 transition-all appearance-none"
                >
                  <option value="" className="bg-[#0d2080]">💰 Budget Range</option>
                  <option value="50l" className="bg-[#0d2080]">Under ₹50 Lakhs</option>
                  <option value="1cr" className="bg-[#0d2080]">₹50L – ₹1 Crore</option>
                  <option value="2cr" className="bg-[#0d2080]">₹1Cr – ₹2 Crore</option>
                  <option value="5cr" className="bg-[#0d2080]">₹2Cr – ₹5 Crore</option>
                  <option value="5cr+" className="bg-[#0d2080]">₹5 Crore+</option>
                </select>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(59,130,246,0.7)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('#properties')}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold rounded-2xl shadow-2xl shadow-blue-700/50 hover:from-blue-400 hover:to-blue-600 transition-all duration-300 text-sm whitespace-nowrap"
            >
              <Search size={17} />
              Search Now
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="relative z-20 flex justify-center pb-6"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="text-white/50 cursor-pointer hover:text-white/80 transition-colors"
          onClick={() => scrollTo('#properties')}
        >
          <ChevronDown size={30} />
        </motion.div>
      </motion.div>
    </section>
  );
}
