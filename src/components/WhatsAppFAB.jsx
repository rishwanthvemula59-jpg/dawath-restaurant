import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppFAB() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    // Show after scrolling 300px
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Show tooltip briefly
    const timer = setTimeout(() => {
      setTooltip(true);
      setTimeout(() => setTooltip(false), 4000);
    }, 3000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {tooltip && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="hidden sm:block px-3 py-1.5 rounded-lg bg-brand-black-light text-brand-cream-100 text-sm 
                          border border-brand-gold-400/20 shadow-lg whitespace-nowrap"
              >
                Order on WhatsApp! 🍽️
              </motion.span>
            )}
          </AnimatePresence>

          {/* Button */}
          <a
            href="https://wa.me/919876543210?text=Hi! I'd like to place an order from Dawath Arabian Restaurant"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 flex items-center justify-center rounded-full 
                       bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30
                       hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/40
                       transition-all duration-300 animate-pulse-gold"
            aria-label="Order on WhatsApp"
          >
            <FaWhatsapp size={26} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
