import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';

const LOGO_URL = 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweoOxLsstviEF_yEZKlDp1MMNgaJ8R1wuo9ogrJujkABMtfGUWDXX7usWcVM9Q4Xr3DEepbiK_Pb95Q2XiYfW8QHseKbBJMEv8BCjUbYe0j-u--Q-r_KWHhZ91ua0afXc7WCTrOW=s1360-w1360-h1020-rw';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Specials', href: '#specials' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-nav shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3">
            <img
              src={LOGO_URL}
              alt="Dawath Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-brand-gold-400/50"
            />
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold gold-text">
                Dawath
              </span>
              <span className="text-[0.6rem] sm:text-xs text-brand-gold-400/60 tracking-[0.2em] uppercase -mt-0.5">
                Arabian Restaurant
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="px-4 py-2 text-sm text-brand-cream-300/80 hover:text-brand-gold-300 
                          transition-colors duration-300 rounded-lg hover:bg-brand-gold-400/5
                          font-medium tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/919876543210?text=I'd like to place an order"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 btn-gold text-sm !px-5 !py-2"
            >
              Order Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-brand-gold-300 hover:text-brand-gold-200 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-nav border-t border-brand-gold-400/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className="block px-4 py-3 text-brand-cream-300/80 hover:text-brand-gold-300 
                            hover:bg-brand-gold-400/5 rounded-lg transition-all font-medium"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/919876543210?text=I'd like to place an order"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center btn-gold !mt-3"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
