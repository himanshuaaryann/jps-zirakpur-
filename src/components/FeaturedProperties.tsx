import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MapPin, BedDouble, Maximize2, ArrowRight, Tag, Star } from 'lucide-react';

const properties = [
  {
    id: 1,
    title: 'Hi Greens',
    subtitle: 'Luxury Apartment',
    price: '₹95 Lakhs (Contact for price)',
    priceShort: '95 L',
    location: 'Sanoli Road, Kishanpura, Zirakpur, Punjab 160104',
    area: '3200 sq.ft',
    bhk: '3 & 4 BHK',
    type: 'Apartment',
    badge: 'Featured',
    badgeColor: 'bg-amber-500',
    rating: 4.9,
    image: '/WhatsApp Image 2026-05-18 at 11.08.48 AM.jpeg',
    tag: 'buy',
    amenities: ['Pool', 'Gym', 'Clubhouse'],
  },
  {
    id: 2,
    title: '2 BHK Apartment',
    subtitle: 'Modern Urban Living',
    price: '₹68 Lakhs',
    priceShort: '68 L',
    location: 'Dhakoli, Zirakpur',
    area: '1150 sq.ft',
    bhk: '2 BHK',
    type: 'Apartment',
    badge: 'Ready to Move',
    badgeColor: 'bg-green-500',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=85',
    tag: 'buy',
    amenities: ['Parking', 'Lift', 'Security'],
  },
  {
    id: 3,
    title: 'Commercial Office Space',
    subtitle: 'Premium Business Hub',
    price: '₹1.2 Crore',
    priceShort: '1.2 Cr',
    location: 'Aerocity Road, Zirakpur',
    area: '2100 sq.ft',
    bhk: 'Open Plan',
    type: 'Commercial',
    badge: 'High ROI',
    badgeColor: 'bg-blue-600',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=85',
    tag: 'buy',
    amenities: ['Conf Room', 'Parking', 'AC'],
  },
  {
    id: 4,
    title: 'Farmhouse Property',
    subtitle: 'Serene Green Retreat',
    price: '₹3.5 Crore',
    priceShort: '3.5 Cr',
    location: 'Baltana, Zirakpur',
    area: '5000 sq.ft',
    bhk: '5 BHK',
    type: 'Farmhouse',
    badge: 'Exclusive',
    badgeColor: 'bg-emerald-600',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=85',
    tag: 'buy',
    amenities: ['Lawn', 'Pool', 'Barn'],
  },
  {
    id: 5,
    title: 'Penthouse Apartment',
    subtitle: 'Sky-High Luxury Living',
    price: '₹4.2 Crore',
    priceShort: '4.2 Cr',
    location: 'VIP Road, Zirakpur',
    area: '4500 sq.ft',
    bhk: '5 BHK',
    type: 'Penthouse',
    badge: 'Ultra Premium',
    badgeColor: 'bg-violet-600',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=85',
    tag: 'buy',
    amenities: ['Terrace', 'Pool', 'Gym'],
  },
  {
    id: 6,
    title: 'Residential Plot',
    subtitle: 'Prime Investment Land',
    price: '₹45 Lakhs',
    priceShort: '45 L',
    location: 'Landra, Zirakpur',
    area: '200 sq.yds',
    bhk: 'Plot',
    type: 'Plot',
    badge: 'Best Value',
    badgeColor: 'bg-sky-600',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=85',
    tag: 'buy',
    amenities: ['Corner', 'Road Facing', 'Approved'],
  },
];

const filters = ['All', 'Villa', 'Apartment', 'Commercial', 'Farmhouse', 'Penthouse', 'Plot'];

export default function FeaturedProperties() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [wishlist, setWishlist] = useState<number[]>([]);

  const filtered = activeFilter === 'All'
    ? properties
    : properties.filter(p => p.type === activeFilter);

  const toggleWishlist = (id: number) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <section id="properties" className="py-24 section-bg-1 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-100/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-widest uppercase mb-4"
          >
            <Tag size={12} />
            Featured Listings
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-blue-950 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Curated Premium{' '}
            <span className="text-gradient">Properties</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-slate-500 max-w-2xl mx-auto text-lg"
          >
            Hand-picked luxury properties across Zirakpur's most desirable locations,
            offering the finest in modern living.
          </motion.p>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 hover:border-blue-200'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="wait">
            {filtered.map((property, i) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="property-card group bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/80 border border-slate-100 hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="property-image w-full h-full object-cover transition-transform duration-700"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  {/* Badge */}
                  <div className={`absolute top-4 left-4 ${property.badgeColor} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg`}>
                    {property.badge}
                  </div>

                  {/* Wishlist */}
                  <motion.button
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(property.id); }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                  >
                    <Heart
                      size={16}
                      className={wishlist.includes(property.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}
                    />
                  </motion.button>

                  {/* Price tag */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg">
                    <div className="text-blue-700 font-bold text-lg leading-none">{property.price}</div>
                    <div className="text-slate-400 text-xs">Starting price</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-blue-950 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {property.title}
                      </h3>
                      <p className="text-slate-400 text-sm mt-0.5">{property.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1.5 rounded-lg">
                      <Star size={12} className="text-amber-500 fill-amber-500" />
                      <span className="text-amber-700 text-xs font-bold">{property.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-4">
                    <MapPin size={13} className="text-blue-400 flex-shrink-0" />
                    <span className="truncate">{property.location}</span>
                  </div>

                  {/* Details row */}
                  <div className="flex items-center gap-4 py-4 border-y border-slate-100 mb-4">
                    <div className="flex items-center gap-1.5 text-slate-600 text-sm">
                      <BedDouble size={15} className="text-blue-500" />
                      <span className="font-medium">{property.bhk}</span>
                    </div>
                    <div className="w-px h-4 bg-slate-200" />
                    <div className="flex items-center gap-1.5 text-slate-600 text-sm">
                      <Maximize2 size={14} className="text-blue-500" />
                      <span className="font-medium">{property.area}</span>
                    </div>
                    <div className="w-px h-4 bg-slate-200" />
                    <div className="text-slate-500 text-sm font-medium">{property.type}</div>
                  </div>

                  {/* Amenities */}
                  <div className="flex gap-2 mb-5">
                    {property.amenities.map((a) => (
                      <span key={a} className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg font-medium">
                        {a}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(59,130,246,0.35)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      const el = document.querySelector('#contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-2xl flex items-center justify-center gap-2 hover:from-blue-500 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/20"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(59,130,246,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-full shadow-xl shadow-blue-500/30 text-base hover:from-blue-500 hover:to-indigo-500 transition-all duration-300"
          >
            View All Properties →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
