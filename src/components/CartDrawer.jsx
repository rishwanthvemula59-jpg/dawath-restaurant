import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiPlus, HiMinus, HiTrash } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQty, removeItem, clearCart, totalItems, totalPrice, checkoutWhatsApp } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-md bg-brand-black-deep
                       border-l border-brand-gold-400/10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-brand-gold-400/10">
              <div>
                <h3 className="font-display text-lg font-bold text-brand-cream-100">Your Order</h3>
                <p className="text-xs text-brand-cream-300/40">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-400/60 hover:text-red-400 transition-colors px-2 py-1"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-brand-black-light
                             border border-brand-gold-400/10 text-brand-cream-300/60
                             hover:text-brand-cream-100 transition-colors"
                >
                  <HiX size={18} />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center"
                  >
                    <span className="text-5xl mb-4">🧺</span>
                    <p className="text-brand-cream-300/50 text-sm">Your cart is empty</p>
                    <p className="text-brand-cream-300/30 text-xs mt-1">Add items from the menu to get started</p>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex gap-3 p-3 rounded-xl bg-brand-black-light/50 border border-brand-gold-400/5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-brand-cream-100 truncate">{item.name}</h4>
                        <p className="text-brand-gold-300 text-sm font-display font-semibold mt-0.5">
                          ₹{item.price * item.qty}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-md bg-brand-black-deep
                                       border border-brand-gold-400/10 text-brand-cream-300/60
                                       hover:border-brand-gold-400/30 hover:text-brand-gold-300 transition-all"
                          >
                            <HiMinus size={12} />
                          </button>
                          <span className="text-sm text-brand-cream-100 font-medium w-6 text-center">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-md bg-brand-black-deep
                                       border border-brand-gold-400/10 text-brand-cream-300/60
                                       hover:border-brand-gold-400/30 hover:text-brand-gold-300 transition-all"
                          >
                            <HiPlus size={12} />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto w-7 h-7 flex items-center justify-center rounded-md
                                       text-red-400/40 hover:text-red-400 hover:bg-red-400/10 transition-all"
                          >
                            <HiTrash size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-brand-gold-400/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-brand-cream-300/60">Subtotal</span>
                  <span className="font-display text-xl font-bold gold-text">₹{totalPrice}</span>
                </div>
                <p className="text-xs text-brand-cream-300/30">Delivery charges calculated at checkout</p>
                <button
                  onClick={checkoutWhatsApp}
                  className="w-full py-3.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm
                             flex items-center justify-center gap-2 hover:bg-[#22c55e]
                             hover:shadow-lg hover:shadow-[#25D366]/20 transition-all duration-300"
                >
                  <FaWhatsapp size={18} />
                  Checkout via WhatsApp
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
