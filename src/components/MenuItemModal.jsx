import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiStar, HiFire } from 'react-icons/hi';
import { useCart } from '../context/CartContext';

export default function MenuItemModal({ item, onClose }) {
  const { addItem } = useCart();

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg bg-brand-black border border-brand-gold-400/10 rounded-2xl
                     overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Image */}
          <div className="relative h-56 sm:h-72">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full
                         bg-brand-black-deep/80 backdrop-blur-sm border border-brand-gold-400/20
                         text-brand-cream-100 hover:bg-brand-gold-400 hover:text-brand-black-deep transition-all"
            >
              <HiX size={18} />
            </button>

            {/* Badges */}
            {item.bestseller && (
              <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5
                              rounded-full bg-brand-gold-400 text-brand-black-deep text-xs font-bold">
                <HiFire size={14} /> Best Seller
              </div>
            )}

            {/* Price */}
            <div className="absolute bottom-4 right-4 px-4 py-2 rounded-xl bg-brand-black-deep/80
                            backdrop-blur-sm border border-brand-gold-400/20">
              <span className="font-display text-2xl font-bold gold-text">₹{item.price}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-brand-gold-400 text-xs font-medium tracking-widest uppercase">{item.category}</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-brand-cream-100 mb-3">{item.name}</h3>
            <p className="text-brand-cream-300/60 text-sm leading-relaxed mb-5">{item.description}</p>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-5">
              {[...Array(5)].map((_, s) => (
                <HiStar key={s} size={16} className={s < 4 ? 'text-brand-gold-400' : 'text-brand-gold-400/20'} />
              ))}
              <span className="text-sm text-brand-cream-300/50 ml-1">4.0</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {(item.tags || ['Halal', 'Fresh', 'Chef Special']).map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs bg-brand-gold-400/10
                                           border border-brand-gold-400/10 text-brand-gold-300/70">
                  {tag}
                </span>
              ))}
            </div>

            {/* Add to cart */}
            <button
              onClick={() => { addItem(item); onClose(); }}
              className="btn-gold w-full !py-3.5 text-base"
            >
              Add to Order — ₹{item.price}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
