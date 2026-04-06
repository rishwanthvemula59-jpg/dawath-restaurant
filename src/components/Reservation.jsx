import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { HiCalendar, HiClock, HiUserGroup, HiPhone, HiUser, HiCheck } from 'react-icons/hi';

export default function Reservation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', date: '', time: '', guests: '2', occasion: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Valid 10-digit number required';
    if (!form.date) e.date = 'Date is required';
    if (!form.time) e.time = 'Time is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const msg = `Hi! I'd like to reserve a table at Dawath:\n` +
      `👤 ${form.name}\n📞 ${form.phone}\n📅 ${form.date}\n🕐 ${form.time}\n` +
      `👥 ${form.guests} guests${form.occasion ? `\n🎉 ${form.occasion}` : ''}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl bg-brand-black-light/60 border text-brand-cream-100 text-sm
     placeholder:text-brand-cream-300/30 outline-none transition-all duration-300
     focus:border-brand-gold-400/60 focus:shadow-[0_0_15px_rgba(212,168,83,0.1)]
     ${errors[field] ? 'border-red-500/50' : 'border-brand-gold-400/10'}`;

  // Get tomorrow's date as min date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <section id="reservation" className="section-padding bg-brand-black relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-brand-gold-400/[0.02] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-10 w-60 h-60 bg-brand-brown-500/[0.04] rounded-full blur-[100px]" />

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-brand-gold-400 text-sm font-medium tracking-[0.2em] uppercase">Reserve</span>
          <h2 className="section-title mt-3 mb-4">
            Book a <span className="gold-text">Table</span>
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p className="section-subtitle mx-auto">
            Secure your spot for an unforgettable Arabian dining experience
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card p-6">
              <h3 className="font-display text-lg font-semibold text-brand-cream-100 mb-4">Why Reserve?</h3>
              <ul className="space-y-3 text-sm text-brand-cream-300/60">
                {[
                  'Guaranteed seating — no waiting',
                  'Special table arrangements on request',
                  'Complimentary welcome drink for reservations',
                  'Priority service for large groups',
                  'Birthday & anniversary special setups',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <HiCheck className="text-brand-gold-400 mt-0.5 shrink-0" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-display text-lg font-semibold text-brand-cream-100 mb-3">Seating Hours</h3>
              <div className="space-y-2 text-sm text-brand-cream-300/60">
                <div className="flex justify-between">
                  <span>Lunch</span>
                  <span className="text-brand-gold-300/70">12:00 PM – 3:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Dinner</span>
                  <span className="text-brand-gold-300/70">7:00 PM – 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Weekend Brunch</span>
                  <span className="text-brand-gold-300/70">11:00 AM – 2:00 PM</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass-card p-10 text-center min-h-[400px] flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-gold-400/20 flex items-center justify-center mb-4 mx-auto">
                    <HiCheck size={32} className="text-brand-gold-300" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-brand-cream-100 mb-2">Reservation Sent!</h3>
                  <p className="text-brand-cream-300/60 text-sm max-w-sm">
                    Your booking request has been sent via WhatsApp. We&apos;ll confirm your table shortly!
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="glass-card p-6 sm:p-8 space-y-5"
                >
                  {/* Name & Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs text-brand-cream-300/50 mb-1.5 font-medium">
                        <HiUser size={14} /> Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className={inputClass('name')}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="flex items-center gap-1.5 text-xs text-brand-cream-300/50 mb-1.5 font-medium">
                        <HiPhone size={14} /> Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={inputClass('phone')}
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs text-brand-cream-300/50 mb-1.5 font-medium">
                        <HiCalendar size={14} /> Date
                      </label>
                      <input
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        className={inputClass('date')}
                      />
                      {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                    </div>
                    <div>
                      <label className="flex items-center gap-1.5 text-xs text-brand-cream-300/50 mb-1.5 font-medium">
                        <HiClock size={14} /> Time
                      </label>
                      <input
                        type="time"
                        value={form.time}
                        onChange={(e) => handleChange('time', e.target.value)}
                        className={inputClass('time')}
                      />
                      {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                    </div>
                  </div>

                  {/* Guests & Occasion */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs text-brand-cream-300/50 mb-1.5 font-medium">
                        <HiUserGroup size={14} /> Number of Guests
                      </label>
                      <select
                        value={form.guests}
                        onChange={(e) => handleChange('guests', e.target.value)}
                        className={inputClass('guests')}
                      >
                        {[1,2,3,4,5,6,7,8,'9+'].map((n) => (
                          <option key={n} value={n} className="bg-brand-black-deep">{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-brand-cream-300/50 mb-1.5 font-medium block">
                        Occasion (Optional)
                      </label>
                      <select
                        value={form.occasion}
                        onChange={(e) => handleChange('occasion', e.target.value)}
                        className={inputClass('occasion')}
                      >
                        <option value="" className="bg-brand-black-deep">Select an occasion</option>
                        {['Birthday', 'Anniversary', 'Business Dinner', 'Family Gathering', 'Date Night', 'Other'].map((o) => (
                          <option key={o} value={o} className="bg-brand-black-deep">{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn-gold w-full !py-3.5 text-base mt-2">
                    <HiCalendar size={18} />
                    Reserve via WhatsApp
                  </button>
                  <p className="text-xs text-center text-brand-cream-300/30">
                    Your reservation request will be sent via WhatsApp for instant confirmation
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
