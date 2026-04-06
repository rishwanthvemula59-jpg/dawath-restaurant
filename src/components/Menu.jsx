import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiStar, HiFire } from 'react-icons/hi';

const categories = ['All', 'Starters', 'Main Course', 'Mandi', 'Grills', 'Beverages'];

const menuItems = [
  // Starters
  { id: 1, name: 'Hummus', price: 149, category: 'Starters', description: 'Creamy chickpea dip with tahini, olive oil & paprika', bestseller: false, image: 'https://i.pinimg.com/1200x/64/73/e4/6473e4f9c1816e86e69b148b2b59d255.jpg' },
  { id: 2, name: 'Falafel Platter', price: 199, category: 'Starters', description: 'Crispy chickpea fritters with tahini sauce & pickles', bestseller: true, image: 'https://i.pinimg.com/736x/67/6f/72/676f72a897aa70b4338eda2d0afcdefc.jpg' },
  { id: 3, name: 'Mutton Samosa', price: 129, category: 'Starters', description: 'Flaky pastry stuffed with spiced minced mutton', bestseller: false, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80' },
  { id: 4, name: 'Baba Ganoush', price: 169, category: 'Starters', description: 'Smoky roasted eggplant dip with garlic & lemon', bestseller: false, image: 'https://i.pinimg.com/1200x/10/b3/2f/10b32f228cf9c1f8c9a5543d16980dee.jpg' },
  { id: 5, name: 'Chicken Shawarma Roll', price: 179, category: 'Starters', description: 'Tender marinated chicken wrapped in warm bread with garlic sauce', bestseller: true, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80' },

  // Main Course
  { id: 6, name: 'Chicken Biryani', price: 299, category: 'Main Course', description: 'Aromatic basmati rice layered with tender chicken & saffron', bestseller: true, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80' },
  { id: 7, name: 'Mutton Rogan Josh', price: 399, category: 'Main Course', description: 'Slow-cooked mutton in rich Kashmiri spice gravy', bestseller: false, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=400&q=80' },
  { id: 8, name: 'Lamb Ouzi', price: 449, category: 'Main Course', description: 'Whole roasted lamb with spiced rice, nuts & raisins', bestseller: false, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80' },
  { id: 9, name: 'Grilled Fish', price: 349, category: 'Main Course', description: 'Fresh catch marinated in Arabian spices & grilled to perfection', bestseller: false, image: 'https://i.pinimg.com/736x/fb/e7/0a/fbe70a2d441d8e7d51314fb01d996afe.jpg' },

  // Mandi
  { id: 10, name: 'Chicken Mandi', price: 349, category: 'Mandi', description: 'Slow-cooked chicken over smoked wood with fragrant rice', bestseller: true, image: 'https://i.pinimg.com/736x/6e/8e/59/6e8e59b31500ec74df637457ae3d1181.jpg' },
  { id: 11, name: 'Mutton Mandi', price: 499, category: 'Mandi', description: 'Premium mutton mandi with traditional Yemeni spices', bestseller: true, image: 'https://i.pinimg.com/1200x/d8/a3/68/d8a368c2f9fe9a927a8412059857761f.jpg' },
  { id: 12, name: 'Mixed Mandi', price: 549, category: 'Mandi', description: 'Combination of chicken & mutton mandi for sharing', bestseller: false, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlOVIj4wiN6sElRTZf6xO4NftmXubXkElgIg&s' },

  // Grills
  { id: 13, name: 'Seekh Kebab', price: 249, category: 'Grills', description: 'Minced lamb kebabs grilled on charcoal with spices', bestseller: false, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80' },
  { id: 14, name: 'Mixed Grill Platter', price: 599, category: 'Grills', description: 'Assortment of chicken tikka, seekh kebab & lamb chops', bestseller: true, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80' },
  { id: 15, name: 'Chicken Tikka', price: 229, category: 'Grills', description: 'Boneless chicken marinated in yogurt & spices, chargrilled', bestseller: false, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80' },
  { id: 16, name: 'Lamb Chops', price: 449, category: 'Grills', description: 'Tender lamb chops marinated overnight, grilled to perfection', bestseller: false, image: 'https://i.pinimg.com/1200x/85/5b/32/855b32efa54bf29f2689e9684a53d48d.jpg' },

  // Beverages
  { id: 17, name: 'Arabian Kahwa', price: 99, category: 'Beverages', description: 'Traditional Arabic coffee with cardamom & saffron', bestseller: false, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80' },
  { id: 18, name: 'Fresh Lemon Mint', price: 89, category: 'Beverages', description: 'Refreshing lemonade with fresh mint leaves', bestseller: true, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80' },
  { id: 19, name: 'Mango Lassi', price: 119, category: 'Beverages', description: 'Thick mango yogurt smoothie', bestseller: false, image: 'https://i.pinimg.com/1200x/85/5b/32/855b32efa54bf29f2689e9684a53d48d.jpg' },
  { id: 20, name: 'Rose Sharbat', price: 79, category: 'Beverages', description: 'Chilled rose-flavored milk drink', bestseller: false, image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&q=80' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="section-padding bg-brand-black relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A853' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
      />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-brand-gold-400 text-sm font-medium tracking-[0.2em] uppercase">Discover</span>
          <h2 className="section-title mt-3 mb-4">
            Our <span className="gold-text">Menu</span>
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p className="section-subtitle mx-auto">
            Explore our curated selection of authentic Arabian dishes, each prepared with love and tradition
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-all duration-300 
                ${activeCategory === cat
                  ? 'bg-gradient-to-r from-brand-gold-400 to-brand-gold-300 text-brand-black-deep shadow-lg shadow-brand-gold-400/20'
                  : 'bg-brand-black-light/60 text-brand-cream-300/70 border border-brand-gold-400/10 hover:border-brand-gold-400/30 hover:text-brand-gold-300'
                }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
        >
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group glass-card overflow-hidden hover:border-brand-gold-400/30 
                         transition-all duration-500 hover:shadow-lg hover:shadow-brand-gold-400/[0.05]
                         hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black-deep/60 to-transparent" />

                {/* Badges */}
                {item.bestseller && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full 
                                bg-brand-gold-400 text-brand-black-deep text-xs font-bold shadow-lg">
                    <HiFire size={12} /> Best Seller
                  </div>
                )}

                {/* Price tag */}
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-brand-black-deep/80 
                              backdrop-blur-sm border border-brand-gold-400/20">
                  <span className="font-display font-bold text-brand-gold-300">₹{item.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-display font-semibold text-lg text-brand-cream-100 group-hover:text-brand-gold-300 transition-colors">
                    {item.name}
                  </h3>
                </div>
                <p className="text-sm text-brand-cream-300/50 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
                <div className="mt-3 flex items-center gap-1 text-brand-gold-400/40">
                  {[...Array(5)].map((_, s) => (
                    <HiStar key={s} size={12} className={s < 4 ? 'text-brand-gold-400' : ''} />
                  ))}
                  <span className="text-xs text-brand-cream-300/40 ml-1">4.0</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
