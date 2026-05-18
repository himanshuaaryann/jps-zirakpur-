import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Building2 } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'EMI Calculator', href: '#emi' },
  { label: 'Process', href: '#timeline' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-2xl shadow-lg shadow-blue-900/10 border-b border-blue-100/60'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => handleNav('#home')}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-lg ${scrolled ? 'bg-gradient-to-br from-blue-600 to-blue-800' : 'bg-white/20 backdrop-blur-md border border-white/40'}`}>
                <Building2 size={22} className={scrolled ? 'text-white' : 'text-white'} />
              </div>
              <div>
                <div className={`text-[15px] font-bold tracking-tight leading-none ${scrolled ? 'text-blue-900' : 'text-white'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
                  Jindal Property
                </div>
                <div className={`text-[10px] font-medium tracking-widest uppercase ${scrolled ? 'text-blue-500' : 'text-blue-200'}`}>
                  Services
                </div>
              </div>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className={`relative nav-link text-sm font-medium tracking-wide transition-colors duration-300 ${
                    scrolled ? 'text-slate-700 hover:text-blue-600' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+919888815655"
                className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 ${
                  scrolled
                    ? 'text-blue-600 hover:bg-blue-50'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Phone size={14} />
                +91 98888 15655
              </a>
              <motion.button
                onClick={() => handleNav('#contact')}
                whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(59,130,246,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-full shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-blue-700 transition-all duration-300"
              >
                Book Site Visit
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden p-2 rounded-xl transition-all duration-300 ${
                scrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-50 bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-blue-900/20 border border-blue-100/60 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="text-left px-4 py-3 rounded-xl text-slate-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition-all duration-200"
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="border-t border-slate-100 mt-2 pt-4 flex flex-col gap-3">
                <a
                  href="tel:+919888815655"
                  className="flex items-center gap-2 px-4 py-3 text-blue-600 font-semibold"
                >
                  <Phone size={16} />
                  +91 98888 15655
                </a>
                <button
                  onClick={() => handleNav('#contact')}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl shadow-lg"
                >
                  Book Site Visit
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
