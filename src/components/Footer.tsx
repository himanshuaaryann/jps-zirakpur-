import { motion } from 'framer-motion';
import { Building2, Phone, Mail, MapPin, Heart } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'EMI Calculator', href: '#emi' },
  { label: 'Buying Process', href: '#timeline' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const propertyTypes = [
  'Luxury Villas',
  '2 BHK Apartments',
  '3 BHK Apartments',
  'Penthouse',
  'Commercial Spaces',
  'Residential Plots',
  'Farmhouses',
  'Investment Properties',
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-[#060e2e] via-[#0a1650] to-[#0d1f6b] relative overflow-hidden">
      {/* Top glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
                <Building2 size={20} className="text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-base leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Jindal Property
                </div>
                <div className="text-blue-400 text-xs font-medium tracking-widest uppercase">Services</div>
              </div>
            </div>
            <p className="text-blue-200/60 text-sm leading-relaxed mb-6">
              Punjab's premier luxury real estate firm. Transforming property dreams into reality with transparency, expertise, and world-class service.
            </p>
            <div className="flex gap-3">
              {['FB', 'IG', 'YT', 'TW'].map((label, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-blue-300 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300 text-xs font-bold"
                >
                  {label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-blue-200/60 hover:text-blue-300 text-sm transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 group-hover:bg-blue-400 transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Properties</h4>
            <ul className="space-y-3">
              {propertyTypes.map((type) => (
                <li key={type}>
                  <button
                    onClick={() => handleNav('#properties')}
                    className="text-blue-200/60 hover:text-blue-300 text-sm transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 group-hover:bg-blue-400 transition-colors" />
                    {type}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} className="text-blue-400" />
                </div>
                <p className="text-blue-200/60 text-sm leading-relaxed">
                  First Floor, Bristol Homes,<br />
                  SCF 7, Peermuchalla, Dhakoli,<br />
                  Zirakpur, Punjab 140603
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/30 flex items-center justify-center flex-shrink-0">
                  <Phone size={14} className="text-blue-400" />
                </div>
                <a href="tel:+919888815655" className="text-blue-200/60 hover:text-blue-300 text-sm transition-colors">
                  +91 98888 15655
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/30 flex items-center justify-center flex-shrink-0">
                  <Mail size={14} className="text-blue-400" />
                </div>
                <span className="text-blue-200/60 text-sm">info@jindalpropertyservices.com</span>
              </div>
            </div>

            {/* RERA badge */}
            <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">RERA Verified</div>
              <div className="text-blue-200/50 text-xs">All listed properties comply with Punjab RERA regulations.</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-200/40 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Jindal Property Services. All rights reserved.
          </p>
          <p className="text-blue-200/40 text-xs flex items-center gap-1">
            Made with <Heart size={11} className="text-red-400 fill-red-400" /> in Punjab, India
          </p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service', 'Disclaimer'].map((item) => (
              <span key={item} className="text-blue-200/40 hover:text-blue-300 text-xs cursor-pointer transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
