import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Images } from 'lucide-react';

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=85', alt: 'Modern Villa Exterior', category: 'Villa' },
  { id: 2, src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=85', alt: 'Luxury Bedroom', category: 'Interior' },
  { id: 3, src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=85', alt: 'Premium Kitchen', category: 'Interior' },
  { id: 4, src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=85', alt: 'Modern Living Room', category: 'Interior' },
  { id: 5, src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=85', alt: 'Villa with Pool', category: 'Villa' },
  { id: 6, src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85', alt: 'Luxury Apartment Exterior', category: 'Apartment' },
  { id: 7, src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=85', alt: 'Modern Apartment Interior', category: 'Interior' },
  { id: 8, src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=85', alt: 'Kitchen Design', category: 'Interior' },
  { id: 9, src: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=85', alt: 'Modern Exterior Architecture', category: 'Architecture' },
];

const categories = ['All', 'Villa', 'Apartment', 'Interior', 'Architecture'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState('');

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-24 section-bg-1 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-widest uppercase mb-4"
          >
            <Images size={12} />
            Property Gallery
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-blue-950 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Visual Tour of{' '}
            <span className="text-gradient italic">Our Properties</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-xl mx-auto"
          >
            Explore our stunning portfolio of premium properties through our curated photo gallery.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <AnimatePresence mode="wait">
            {filtered.map((img, i) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className={`relative rounded-3xl overflow-hidden cursor-pointer group shadow-xl shadow-slate-200 ${
                  i === 0 ? 'row-span-2' : ''
                }`}
                style={{ height: i === 0 ? '460px' : '220px' }}
                onClick={() => { setLightboxSrc(img.src); setLightboxAlt(img.alt); }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl">
                    <ZoomIn size={20} className="text-blue-700" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold text-sm bg-blue-900/80 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                    {img.alt}
                  </span>
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-semibold text-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setLightboxSrc(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxSrc}
                alt={lightboxAlt}
                className="w-full max-h-[80vh] object-contain rounded-3xl shadow-2xl"
              />
              <button
                onClick={() => setLightboxSrc(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
              >
                <X size={18} className="text-slate-700" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm">
                {lightboxAlt}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
