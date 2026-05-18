import { motion } from 'framer-motion';

const items = [
  '✦ Luxury Villas in Zirakpur',
  '✦ Premium 2BHK & 3BHK Apartments',
  '✦ Commercial Office Spaces',
  '✦ Residential Plots',
  '✦ Farmhouses & Penthouse',
  '✦ RERA Verified Properties',
  '✦ Home Loan Assistance',
  '✦ 15+ Years of Trust',
  '✦ 1200+ Happy Families',
];

export default function MarqueeBanner() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 py-3 overflow-hidden relative z-10">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="text-white/90 text-sm font-medium flex-shrink-0">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
