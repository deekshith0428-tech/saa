import { Pizza, MapPin, Phone, Clock, Heart, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Menu', href: '#menu' },
  { label: 'Awards', href: '#awards' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleNav = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative bg-[#0a0a0a] border-t border-[#FFB300]/10 pt-16 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FFB300]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFB300] to-[#FF5722] flex items-center justify-center">
                <Pizza className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bebas text-xl tracking-widest gradient-text">SNOW FIELD</div>
                <div className="text-[10px] text-[#FFB300]/70 tracking-[3px] uppercase">Pizza Point</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Fresh • Delicious • Fast Delivery. Kurnool's most loved fast food destination.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full glass-dark flex items-center justify-center text-white/60 hover:text-[#FFB300] hover:scale-110 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bebas text-lg tracking-wider text-white mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <button onClick={() => handleNav(l.href)} className="text-white/55 text-sm hover:text-[#FFB300] transition-colors">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bebas text-lg tracking-wider text-white mb-5">Contact</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-white/55 text-sm">
                <MapPin className="w-4 h-4 text-[#FFB300] shrink-0 mt-0.5" />
                <span>Shop No. 13 & 14, First Floor, U Can Plaza, Park Road, Mohammed Khan Estates, Kurnool, Andhra Pradesh – 518001</span>
              </li>
              <li className="flex gap-3 text-white/55 text-sm">
                <Phone className="w-4 h-4 text-[#FFB300] shrink-0" />
                <a href="tel:+919700880266" className="hover:text-[#FFB300] transition-colors">+91 9700880266</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bebas text-lg tracking-wider text-white mb-5">Opening Hours</h3>
            <div className="glass-dark rounded-xl p-4 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#FFB300] shrink-0" />
              <div>
                <div className="text-white/80 text-sm font-medium">Every Day</div>
                <div className="text-white/50 text-xs">11:00 AM – 11:00 PM</div>
              </div>
            </div>
            <div className="mt-4">
              <a href="tel:+919700880266" className="btn-primary text-sm w-full justify-center">
                Order Now
              </a>
            </div>
          </div>
        </div>

        <div className="divider-gradient mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs sm:text-sm">
            © {new Date().getFullYear()} Snow Field Pizza Point. All rights reserved.
          </p>
          <p className="text-white/40 text-xs sm:text-sm flex items-center gap-1.5">
            Designed with <Heart className="w-3.5 h-3.5 text-[#FF5722] fill-current" /> for Kurnool
          </p>
        </div>
      </div>
    </footer>
  );
}
