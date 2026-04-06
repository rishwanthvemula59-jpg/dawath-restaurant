import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', alt: 'Grilled meats', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', alt: 'Arabian platter', span: '' },
  { src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', alt: 'Mandi dish', span: '' },
  { src: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80', alt: 'Biryani', span: '' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80', alt: 'Mixed feast', span: 'col-span-2' },
  { src: 'https://i.pinimg.com/736x/67/6f/72/676f72a897aa70b4338eda2d0afcdefc.jpg', alt: 'Falafel', span: '' },
  { src: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', alt: 'Tikka', span: '' },
  { src: 'https://i.pinimg.com/1200x/64/73/e4/6473e4f9c1816e86e69b148b2b59d255.jpg', alt: 'Hummus', span: '' },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="section-padding bg-brand-black relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-brand-gold-400 text-sm font-medium tracking-[0.2em] uppercase">Visual Feast</span>
          <h2 className="section-title mt-3 mb-4">
            Our <span className="gold-text">Gallery</span>
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p className="section-subtitle mx-auto">
            A glimpse into the Dawath experience — from kitchen to table
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative rounded-xl overflow-hidden cursor-pointer ${img.span}`}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover min-h-[160px] sm:min-h-[200px] transition-transform duration-700 
                         group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brand-black-deep/0 group-hover:bg-brand-black-deep/40 
                            transition-all duration-500 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 
                               text-brand-cream-100 text-sm font-medium bg-brand-black-deep/60 px-4 py-2 rounded-full
                               backdrop-blur-sm border border-brand-gold-400/20">
                  View
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-brand-black-deep/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            />
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full 
                        bg-brand-black-light border border-brand-gold-400/20 text-brand-cream-100 
                        hover:bg-brand-gold-400 hover:text-brand-black-deep transition-all"
            >
              <HiX size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
