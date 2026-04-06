import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaWhatsapp } from 'react-icons/fa';

const LOGO_URL = 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweoOxLsstviEF_yEZKlDp1MMNgaJ8R1wuo9ogrJujkABMtfGUWDXX7usWcVM9Q4Xr3DEepbiK_Pb95Q2XiYfW8QHseKbBJMEv8BCjUbYe0j-u--Q-r_KWHhZ91ua0afXc7WCTrOW=s1360-w1360-h1020-rw';

const quickLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Specials', href: '#specials' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

const socials = [
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaWhatsapp, href: 'https://wa.me/919876543210', label: 'WhatsApp' },
];

export default function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-black-deep border-t border-brand-gold-400/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={LOGO_URL} alt="Dawath Logo" className="w-10 h-10 rounded-full object-cover border border-brand-gold-400/30" />
              <div>
                <p className="font-display text-lg font-bold gold-text">Dawath</p>
                <p className="text-[0.6rem] text-brand-gold-400/50 tracking-[0.15em] uppercase">Arabian Restaurant</p>
              </div>
            </div>
            <p className="text-sm text-brand-cream-300/50 leading-relaxed mb-4">
              Authentic Arabian cuisine crafted with passion and tradition. 
              Experience the flavors of the Middle East.
            </p>
            {/* Social links */}
            <div className="flex gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-brand-black-light 
                           border border-brand-gold-400/10 text-brand-cream-300/50 
                           hover:border-brand-gold-400/30 hover:text-brand-gold-300 
                           hover:bg-brand-gold-400/10 transition-all duration-300"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-brand-cream-100 mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-sm text-brand-cream-300/50 hover:text-brand-gold-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-semibold text-brand-cream-100 mb-4">Opening Hours</h4>
            <div className="space-y-2 text-sm text-brand-cream-300/50">
              <div className="flex justify-between">
                <span>Mon – Thu</span>
                <span className="text-brand-cream-300/70">11AM – 11PM</span>
              </div>
              <div className="flex justify-between">
                <span>Fri – Sat</span>
                <span className="text-brand-cream-300/70">11AM – 12AM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-brand-cream-300/70">12PM – 10:30PM</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-brand-cream-100 mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-brand-cream-300/50">
              <p>123 Arabian Street</p>
              <p>Hyderabad, TS 500001</p>
              <p className="text-brand-gold-300/70">+91 98765 43210</p>
              <p className="text-brand-gold-300/70">info@dawathrestaurant.com</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-brand-gold-400/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-cream-300/30">
            © {new Date().getFullYear()} Dawath Arabian Restaurant. All rights reserved.
          </p>
          <p className="text-xs text-brand-cream-300/30">
            Crafted with ❤️ for authentic flavors
          </p>
        </div>
      </div>
    </footer>
  );
}
