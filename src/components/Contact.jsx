import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiLocationMarker, HiPhone, HiClock, HiMail } from 'react-icons/hi';

const contactInfo = [
  {
    icon: HiLocationMarker,
    title: 'Visit Us',
    lines: ['123 Arabian Street', 'Hyderabad, Telangana 500001'],
  },
  {
    icon: HiPhone,
    title: 'Call Us',
    lines: ['+91 98765 43210', '+91 87654 32109'],
  },
  {
    icon: HiClock,
    title: 'Opening Hours',
    lines: ['Mon–Sat: 11:00 AM – 11:00 PM', 'Sunday: 12:00 PM – 10:30 PM'],
  },
  {
    icon: HiMail,
    title: 'Email Us',
    lines: ['info@dawathrestaurant.com'],
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="contact" className="section-padding bg-brand-black-deep relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-brown-500/[0.04] rounded-full blur-[120px]" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-brand-gold-400 text-sm font-medium tracking-[0.2em] uppercase">Find Us</span>
          <h2 className="section-title mt-3 mb-4">
            Get in <span className="gold-text">Touch</span>
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p className="section-subtitle mx-auto">
            We'd love to host you. Visit us or reach out — we're always ready to serve
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4 p-5 glass-card hover:border-brand-gold-400/20 
                          transition-all duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl 
                              bg-brand-gold-400/10 text-brand-gold-300 shrink-0">
                  <item.icon size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-cream-100 mb-1">{item.title}</h4>
                  {item.lines.map((line, j) => (
                    <p key={j} className="text-sm text-brand-cream-300/60">{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Get Directions button */}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              href="https://share.google/X1QgRl8eBziYbSABK"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full !justify-center text-base py-3.5"
            >
              <HiLocationMarker size={18} /> Get Directions on Google Maps
            </motion.a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass-card overflow-hidden min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.041!2d78.4867!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px', filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dawath Restaurant Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
