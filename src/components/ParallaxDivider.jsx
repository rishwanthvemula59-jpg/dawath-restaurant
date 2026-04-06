import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ParallaxDivider({
  image = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80',
  quote = 'Where Every Meal Is a Celebration',
  height = 'h-64 sm:h-80',
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  return (
    <div ref={ref} className={`relative ${height} overflow-hidden`}>
      {/* Parallax image */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[140%] -top-[20%]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${image}')` }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-brand-black-deep/70 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <div className="gold-divider mx-auto mb-4" />
        <p className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-brand-cream-100/90 max-w-2xl leading-relaxed italic">
          &ldquo;{quote}&rdquo;
        </p>
        <div className="gold-divider mx-auto mt-4" />
      </div>
    </div>
  );
}
