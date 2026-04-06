import { motion } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 transition-transform duration-[20000ms]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black-deep/70 via-brand-black-deep/50 to-brand-black-deep/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-brown-600/40 to-transparent" />
      </div>

      {/* Decorative floating elements */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-2 h-2 bg-brand-gold-300/30 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-3 h-3 bg-brand-gold-400/20 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-40 left-1/4 w-1.5 h-1.5 bg-brand-gold-200/25 rounded-full animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute top-1/3 right-1/3 w-2.5 h-2.5 bg-brand-gold-300/15 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-brand-gold-400/30 
                     bg-brand-gold-400/5 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 bg-brand-gold-300 rounded-full animate-pulse" />
          <span className="text-brand-gold-300 text-xs sm:text-sm font-medium tracking-widest uppercase">
            Since 2010 • Authentic Arabian Cuisine
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        >
          <span className="text-brand-cream-100">Authentic Arabian</span>
          <br />
          <span className="gold-text">Flavors, Crafted</span>
          <br />
          <span className="text-brand-cream-100">with Passion</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-brand-cream-300/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Experience the rich heritage of Middle Eastern cuisine at Dawath — 
          where every dish tells a story of tradition, spice, and love.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#menu" onClick={(e) => { e.preventDefault(); document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-gold text-base px-8 py-3.5 w-full sm:w-auto"
          >
            View Menu
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-outline text-base px-8 py-3.5 w-full sm:w-auto"
          >
            Visit Us
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="flex flex-col items-center gap-1 text-brand-gold-400/50 hover:text-brand-gold-300 transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Explore</span>
            <HiArrowDown className="animate-bounce" size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
