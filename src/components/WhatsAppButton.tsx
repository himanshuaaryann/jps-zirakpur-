import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = 'https://wa.me/919888815655?text=Hi%20Jindal%20Property%20Services%2C%20I%27m%20interested%20in%20a%20property%20consultation.%20Please%20get%20in%20touch.';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            className="relative bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 p-4 max-w-[220px]"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={14} />
            </button>
            <div className="text-xs font-bold text-slate-800 mb-1">Chat with us! 👋</div>
            <div className="text-xs text-slate-500">Hi! How can we help you find your dream property?</div>
            {/* Arrow */}
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r border-b border-slate-100 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl whatsapp-pulse"
        style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
        onClick={() => setShowTooltip(false)}
      >
        {/* WhatsApp SVG icon */}
        <svg viewBox="0 0 32 32" className="w-8 h-8 fill-white" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.004 2.667C8.637 2.667 2.667 8.637 2.667 16c0 2.34.61 4.63 1.77 6.65L2.667 29.333l6.876-1.748A13.254 13.254 0 0016.004 29.333c7.367 0 13.33-5.97 13.33-13.333 0-7.363-5.963-13.333-13.33-13.333zm0 24.333c-2.01 0-3.977-.54-5.697-1.56l-.41-.243-4.08 1.037 1.063-3.97-.267-.42A10.986 10.986 0 015.003 16c0-6.066 4.935-11 11.001-11C22.07 5 27 9.934 27 16c0 6.065-4.93 11-10.996 11zm6.03-8.24c-.33-.165-1.95-.96-2.252-1.07-.303-.11-.524-.166-.745.166-.22.33-.855 1.07-.047 1.208.33.138.66.22 1.65.055-.605-.33-1.21-.66-1.65-.88l1.65.055c-.33-.165-.66-.33-1.38-.716-.72-.386-.99-1.04-.825-1.348.165-.31.33-.44.66-.44.22 0 .44.11.603.275.467.467 1.016 1.32 1.732 2.31-.605.935-1.38 1.265-1.815 1.43-.44.165-1.016.247-1.567.22-.88-.055-1.567-.33-2.14-.66-.575-.33-1.155-.716-1.595-1.1.46.22 1.044.44 1.677.44h.55c.33 0 .66-.055.99-.165.33-.11.66-.275.88-.55.22-.275.165-.605-.055-.825-.22-.22-.47-.33-.77-.33z" />
        </svg>
      </motion.a>
    </div>
  );
}
