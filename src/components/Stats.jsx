import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiClock, HiUserGroup, HiStar, HiShoppingBag } from 'react-icons/hi';

const stats = [
  { icon: HiClock, value: 15, suffix: '+', label: 'Years of Excellence', duration: 2000 },
  { icon: HiShoppingBag, value: 50, suffix: '+', label: 'Signature Dishes', duration: 2200 },
  { icon: HiUserGroup, value: 10, suffix: 'K+', label: 'Happy Customers', duration: 2500 },
  { icon: HiStar, value: 4.8, suffix: '', label: 'Average Rating', duration: 2000, decimal: true },
];

function AnimatedCounter({ value, suffix, duration, decimal, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime;
    let animFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(decimal ? parseFloat((value * eased).toFixed(1)) : Math.floor(value * eased));
      if (progress < 1) {
        animFrame = requestAnimationFrame(animate);
      }
    };
    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, [start, value, duration, decimal]);

  return (
    <span className="font-display text-4xl sm:text-5xl font-bold gold-text">
      {decimal ? count.toFixed(1) : count}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-16 sm:py-20 bg-brand-black-deep overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212,168,83,0.5) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Glow accents */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-brand-gold-400/[0.03] rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-brand-brown-500/[0.05] rounded-full blur-[100px]" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center group"
            >
              <div className="glass-card p-6 sm:p-8 hover:border-brand-gold-400/30 transition-all duration-500
                              hover:shadow-lg hover:shadow-brand-gold-400/[0.05]">
                <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-2xl
                                bg-brand-gold-400/10 text-brand-gold-300 group-hover:bg-brand-gold-400/20
                                transition-colors duration-300">
                  <stat.icon size={26} />
                </div>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  duration={stat.duration}
                  decimal={stat.decimal}
                  start={isInView}
                />
                <p className="mt-2 text-sm text-brand-cream-300/50 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
