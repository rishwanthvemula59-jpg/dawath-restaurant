import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { HiStar, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const testimonials = [
  {
    name: 'Farhan Ahmed',
    role: 'Food Blogger',
    text: 'The Mutton Mandi at Dawath is hands down the best I\'ve had in Hyderabad. The meat falls off the bone, and the rice is perfectly fragrant. A must-visit for anyone who loves authentic Arabian food!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    name: 'Priya Reddy',
    role: 'Regular Customer',
    text: 'We celebrate every family occasion at Dawath. The ambiance is warm, the staff is incredibly hospitable, and the Mixed Grill Platter is our absolute favorite. It truly feels like dining in the Middle East.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    name: 'Mohammed Irfan',
    role: 'Local Guide',
    text: 'As someone who\'s traveled across the Middle East, I can vouch that Dawath serves the most authentic Arabian cuisine in the city. Their Shawarma and Falafel are spot on!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
  {
    name: 'Ayesha Khan',
    role: 'Corporate Events',
    text: 'We hosted our company dinner at Dawath and the experience was phenomenal. The food was served fresh and hot, and our guests couldn\'t stop raving about the Kebabs and Hummus.',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
  {
    name: 'Rahul Sharma',
    role: 'Zomato Reviewer',
    text: 'If you\'re looking for the best biryani in town that\'s NOT the usual Hyderabadi style, try Dawath\'s Arabian Chicken Biryani. Unique spice blend, generous portions, great value!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const navigate = (dir) => {
    setDirection(dir);
    setCurrent((prev) => {
      if (dir === 1) return (prev + 1) % testimonials.length;
      return prev === 0 ? testimonials.length - 1 : prev - 1;
    });
  };

  const variants = {
    enter: (d) => ({ x: d > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -200 : 200, opacity: 0 }),
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-padding bg-brand-black relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold-400/[0.02] rounded-full blur-[120px]" />

      <div ref={ref} className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-brand-gold-400 text-sm font-medium tracking-[0.2em] uppercase">Loved By All</span>
          <h2 className="section-title mt-3 mb-4">
            What Our <span className="gold-text">Guests</span> Say
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p className="section-subtitle mx-auto">
            Real stories from real food lovers who&apos;ve experienced the Dawath difference
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="glass-card p-8 sm:p-12 min-h-[300px] flex flex-col items-center justify-center text-center relative overflow-hidden">
            {/* Quote mark */}
            <div className="absolute top-4 left-6 text-6xl sm:text-8xl font-display text-brand-gold-400/10 leading-none select-none">&ldquo;</div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="flex flex-col items-center"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <HiStar
                      key={i}
                      size={20}
                      className={i < t.rating ? 'text-brand-gold-400' : 'text-brand-gold-400/20'}
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-brand-cream-200/80 text-base sm:text-lg leading-relaxed max-w-2xl mb-8 italic">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Avatar + Name */}
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold-400/30"
                  />
                  <div className="text-left">
                    <p className="font-semibold text-brand-cream-100">{t.name}</p>
                    <p className="text-xs text-brand-gold-400/70">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Arrows */}
          <button
            onClick={() => navigate(-1)}
            className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center
                       rounded-full bg-brand-black-light/80 border border-brand-gold-400/20 text-brand-gold-300
                       hover:bg-brand-gold-400 hover:text-brand-black-deep transition-all backdrop-blur-sm"
            aria-label="Previous testimonial"
          >
            <HiChevronLeft size={20} />
          </button>
          <button
            onClick={() => navigate(1)}
            className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center
                       rounded-full bg-brand-black-light/80 border border-brand-gold-400/20 text-brand-gold-300
                       hover:bg-brand-gold-400 hover:text-brand-black-deep transition-all backdrop-blur-sm"
            aria-label="Next testimonial"
          >
            <HiChevronRight size={20} />
          </button>
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-6 bg-brand-gold-400'
                  : 'bg-brand-gold-400/20 hover:bg-brand-gold-400/40'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
