import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiSparkles, HiGlobe, HiHeart } from 'react-icons/hi';

const highlights = [
  { icon: HiSparkles, title: 'Traditional Recipes', desc: 'Authentic dishes passed down through generations' },
  { icon: HiGlobe, title: 'Premium Spices', desc: 'Hand-picked spices sourced from the Middle East' },
  { icon: HiHeart, title: 'Family Dining', desc: 'Warm, welcoming ambiance for all occasions' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding bg-brand-black-deep relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold-400/[0.02] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-brown-500/[0.05] rounded-full blur-[100px]" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80"
                alt="Arabian dining experience"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black-deep/50 to-transparent" />
            </div>
            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 sm:right-6 glass-card px-5 py-4 animate-pulse-gold"
            >
              <p className="font-display text-2xl font-bold gold-text">15+</p>
              <p className="text-brand-cream-300/70 text-sm">Years of Excellence</p>
            </motion.div>
            {/* Corner gold accent */}
            <div className="absolute -top-3 -left-3 w-20 h-20 border-t-2 border-l-2 border-brand-gold-400/30 rounded-tl-2xl" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <span className="text-brand-gold-400 text-sm font-medium tracking-[0.2em] uppercase">Our Story</span>
            <h2 className="section-title mt-3 mb-6">
              A Legacy of <span className="gold-text">Authentic</span> Arabian Flavors
            </h2>
            <div className="gold-divider mb-6" />
            <p className="section-subtitle mb-4">
              For over 15 years, Dawath Arabian Restaurant has been serving the most authentic
              Middle Eastern cuisine. Our chefs bring recipes from the heart of Arabia — from
              slow-cooked Mandi to perfectly spiced Kebabs and creamy Hummus.
            </p>
            <p className="section-subtitle mb-8">
              Every ingredient is carefully selected to ensure an unforgettable dining experience
              that transports you to the vibrant streets of the Middle East.
            </p>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-brand-gold-400/[0.03] transition-colors"
                >
                  <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-brand-gold-400/10 
                                text-brand-gold-300 shrink-0">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-cream-100 mb-0.5">{item.title}</h4>
                    <p className="text-sm text-brand-cream-300/60">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
