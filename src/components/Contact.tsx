import { MapPin, Phone, Clock, Navigation, MessageCircle, Utensils, Bike } from 'lucide-react';
import { useReveal } from './About';

const services = ['Dine-In', 'Takeaway', 'Home Delivery', 'Online Ordering'];

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();

  const mapsEmbed = 'https://www.google.com/maps?q=U+Can+Plaza+Park+Road+Kurnool+Andhra+Pradesh&output=embed';
  const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=U+Can+Plaza+Park+Road+Kurnool+Andhra+Pradesh+518001';

  return (
    <section id="contact" ref={ref} className="relative bg-gradient-to-b from-transparent via-[#1B1B1B]/30 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-section">
          <span className="section-tag">Contact Us</span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide">
            Visit <span className="gradient-text">Snow Field</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            We'd love to serve you. Drop by, call us, or order online.
          </p>
        </div>

        {/* Split layout: info cards + map */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Info */}
          <div className="space-y-5 slide-in-left">
            {/* Address card */}
            <div className="glass-dark rounded-2xl p-6 card-hover flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFB300]/20 to-[#FF5722]/20 border border-[#FFB300]/30 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-[#FFB300]" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-1">Our Location</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Shop No. 13 & 14, First Floor, U Can Plaza, Park Road, Mohammed Khan Estates, Kurnool, Andhra Pradesh – 518001
                </p>
              </div>
            </div>

            {/* Phone card */}
            <div className="glass-dark rounded-2xl p-6 card-hover flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFB300]/20 to-[#FF5722]/20 border border-[#FFB300]/30 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-[#FFB300]" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-1">Call Us</h3>
                <a href="tel:+919700880266" className="text-white/60 text-sm hover:text-[#FFB300] transition-colors">+91 9700880266</a>
              </div>
            </div>

            {/* Hours card */}
            <div className="glass-dark rounded-2xl p-6 card-hover flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFB300]/20 to-[#FF5722]/20 border border-[#FFB300]/30 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-[#FFB300]" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-1">Opening Hours</h3>
                <p className="text-white/60 text-sm">Every Day: 11:00 AM – 11:00 PM</p>
              </div>
            </div>

            {/* Services */}
            <div className="glass-dark rounded-2xl p-6">
              <h3 className="font-semibold text-white text-lg mb-4">Our Services</h3>
              <div className="grid grid-cols-2 gap-3">
                {services.map((s) => (
                  <div key={s} className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#FFB300] to-[#FF5722] flex items-center justify-center text-[10px] text-white font-bold">✓</span>
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="grid sm:grid-cols-2 gap-3">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary justify-center text-sm w-full">
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a href="tel:+919700880266" className="btn-outline justify-center text-sm w-full">
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a href="https://www.zomato.com" target="_blank" rel="noopener noreferrer" className="zomato-btn btn-primary justify-center text-sm w-full">
                <Utensils className="w-4 h-4" />
                Order on Zomato
              </a>
              <a href="https://www.swiggy.com" target="_blank" rel="noopener noreferrer" className="swiggy-btn btn-primary justify-center text-sm w-full">
                <Bike className="w-4 h-4" />
                Order on Swiggy
              </a>
              <a href="https://wa.me/919700880266" target="_blank" rel="noopener noreferrer" className="whatsapp-btn btn-primary justify-center text-sm w-full sm:col-span-2">
                <MessageCircle className="w-4 h-4" />
                WhatsApp Order
              </a>
            </div>
          </div>

          {/* Right - Map */}
          <div className="slide-in-right">
            <div className="glass-dark rounded-3xl overflow-hidden h-full min-h-[450px] glow-orange relative">
              <iframe
                title="Snow Field Pizza Point Location"
                src={mapsEmbed}
                className="w-full h-full min-h-[450px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ filter: 'invert(0.9) hue-rotate(180deg) brightness(0.9) contrast(0.9)' }}
              />
              <div className="absolute top-4 left-4 glass-dark px-4 py-2 rounded-xl pointer-events-none">
                <div className="font-bebas text-lg tracking-wider gradient-text">SNOW FIELD PIZZA POINT</div>
                <div className="text-xs text-white/60">Kurnool, Andhra Pradesh</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
