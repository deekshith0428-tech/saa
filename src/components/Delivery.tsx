import { Phone, Bike, Store, ShoppingBag } from 'lucide-react';
import { useReveal } from './About';

const options = [
  {
    title: 'Zomato',
    desc: 'Order online for fast home delivery.',
    btnClass: 'zomato-btn',
    btnText: 'Order on Zomato',
    icon: ShoppingBag,
    href: 'https://www.zomato.com',
  },
  {
    title: 'Swiggy',
    desc: 'Quick delivery at your doorstep.',
    btnClass: 'swiggy-btn',
    btnText: 'Order on Swiggy',
    icon: Bike,
    href: 'https://www.swiggy.com',
  },
  {
    title: 'Call for Order',
    desc: 'Place your order directly with us.',
    btnClass: 'btn-primary',
    btnText: 'Call Now',
    icon: Phone,
    href: 'tel:+919700880266',
  },
  {
    title: 'Pickup Available',
    desc: 'Grab your food hot from our outlet.',
    btnClass: 'btn-outline',
    btnText: 'Get Directions',
    icon: Store,
    href: 'https://maps.google.com/?q=Snow+Field+Pizza+Point+Kurnool',
  },
];

export default function Delivery() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative bg-gradient-to-b from-transparent via-[#1B1B1B]/30 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-section">
          <span className="section-tag">Online Delivery</span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide">
            Order Your Way
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Dine in, take away, or get it delivered — your favourite food, your choice.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
          {options.map((o) => {
            const Icon = o.icon;
            return (
              <div key={o.title} className="glass-dark rounded-3xl p-8 text-center card-hover fade-in-section group">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFB300]/20 to-[#FF5722]/20 border border-[#FFB300]/30 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-[#FFB300]" />
                </div>
                <h3 className="font-bebas text-2xl tracking-wider text-white mb-2">{o.title}</h3>
                <p className="text-white/55 text-sm mb-6 leading-relaxed">{o.desc}</p>
                <a
                  href={o.href}
                  target={o.href.startsWith('http') ? '_blank' : undefined}
                  rel={o.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`${o.btnClass} w-full justify-center text-sm`}
                >
                  {o.btnText}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
