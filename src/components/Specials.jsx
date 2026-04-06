import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiFire, HiClock, HiStar } from 'react-icons/hi';

const specials = [
  {
    name: 'Mutton Mandi',
    tagline: "Chef's Signature",
    description: 'Slow-cooked premium mutton over mesquite wood, served on fragrant Yemeni-spiced rice with dakkah sauce.',
    price: 499,
    badge: "🔥 Today's Special",
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',
    stats: [
      { icon: HiClock, value: '4 hrs', label: 'Slow Cooked' },
      { icon: HiStar, value: '4.9', label: 'Rating' },
    ],
  },
  {
    name: 'Mixed Grill Platter',
    tagline: 'For Sharing',
    description: 'A royal assortment of chicken tikka, lamb chops, seekh kebab & shami kebab with fresh salads.',
    price: 599,
    badge: '👑 Best Seller',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
    stats: [
      { icon: HiFire, value: 'Serves 2-3', label: 'Sharing' },
      { icon: HiStar, value: '4.8', label: 'Rating' },
    ],
  },
  {
    name: 'Chicken Shawarma',
    tagline: 'Street Favorite',
    description: 'Juicy marinated chicken shaved off the rotisserie, wrapped in warm pita with garlic toum & pickles.',
    price: 179,
    badge: '⭐ Fan Favorite',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=80',
    stats: [
      { icon: HiClock, value: 'Quick Bite', label: 'Ready Fast' },
      { icon: HiStar, value: '4.7', label: 'Rating' },
    ],
  },
];

export default function Specials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="specials" className="section-padding bg-brand-black-deep relative overflow-hidden">
      {/* Gold accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] 
                     bg-brand-gold-400/[0.02] rounded-full blur-[150px]" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-brand-gold-400 text-sm font-medium tracking-[0.2em] uppercase">Don't Miss</span>
          <h2 className="section-title mt-3 mb-4">
            Today's <span className="gold-text">Specials</span>
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p className="section-subtitle mx-auto">
            Hand-picked by our head chef — the most loved dishes of the season
          </p>
        </motion.div>

        {/* Special Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {specials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className="group relative glass-card overflow-hidden hover:border-brand-gold-400/30 
                         transition-all duration-500 hover:shadow-xl hover:shadow-brand-gold-400/[0.08]"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black-deep via-brand-black-deep/30 to-transparent" />

                {/* Badge */}
                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-brand-gold-400/90 backdrop-blur 
                              text-brand-black-deep text-xs font-bold">
                  {item.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-brand-gold-400 text-xs font-medium tracking-widest uppercase mb-1">{item.tagline}</p>
                <h3 className="font-display text-xl font-bold text-brand-cream-100 mb-2 group-hover:text-brand-gold-300 transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-brand-cream-300/50 leading-relaxed mb-4">{item.description}</p>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4">
                  {item.stats.map((stat) => (
                    <div key={stat.label} className="flex items-center gap-1.5 text-sm">
                      <stat.icon size={14} className="text-brand-gold-400" />
                      <span className="text-brand-cream-300/70">{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-brand-gold-400/10">
                  <span className="font-display text-2xl font-bold gold-text">₹{item.price}</span>
                  <a
                    href={`https://wa.me/919876543210?text=I'd like to order ${item.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-brand-gold-400/10 border border-brand-gold-400/20 
                              text-brand-gold-300 text-sm font-medium hover:bg-brand-gold-400 
                              hover:text-brand-black-deep transition-all duration-300"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
