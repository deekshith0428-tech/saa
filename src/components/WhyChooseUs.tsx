import { Sprout, ChefHat, Users, Truck, MousePointerClick, BadgePercent } from 'lucide-react';
import { useReveal } from './About';

const features = [
  { icon: Sprout, title: 'Fresh Ingredients', desc: 'Quality produce sourced daily for maximum freshness.' },
  { icon: ChefHat, title: 'Expert Chefs', desc: 'Skilled chefs crafting each dish with precision.' },
  { icon: Users, title: 'Family Friendly', desc: 'A warm ambience perfect for all age groups.' },
  { icon: Truck, title: 'Quick Delivery', desc: 'Hot food delivered to your doorstep in minutes.' },
  { icon: MousePointerClick, title: 'Online Ordering', desc: 'Order easily via Zomato & Swiggy anytime.' },
  { icon: BadgePercent, title: 'Affordable Pricing', desc: 'Great value meals without compromising taste.' },
];

export default function WhyChooseUs() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative bg-gradient-to-b from-transparent via-[#1B1B1B]/30 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-section">
          <span className="section-tag">Why Choose Us</span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide">
            The <span className="gradient-text">Snow Field</span> Difference
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Six reasons why Kurnool loves dining with us, every single day.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="glass-dark rounded-2xl p-8 card-hover fade-in-section group relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-[#FFB300]/10 to-[#FF5722]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFB300]/20 to-[#FF5722]/20 border border-[#FFB300]/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-[#FFB300]" />
                  </div>
                  <h3 className="font-semibold text-white text-xl mb-2">{f.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
