import { Sprout, Zap, Wallet, Star } from 'lucide-react';
import { useEffect, useRef } from 'react';

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    el.querySelectorAll('.fade-in-section, .slide-in-left, .slide-in-right, .scale-in').forEach((c) => observer.observe(c));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const aboutCards = [
  { icon: Sprout, title: 'Fresh Ingredients', desc: 'Hand-picked vegetables, premium cheese & farm-fresh produce every single day.', color: 'text-green-400' },
  { icon: Zap, title: 'Fast Service', desc: 'Quick preparation and prompt service so your food reaches you piping hot.', color: 'text-yellow-400' },
  { icon: Wallet, title: 'Affordable Prices', desc: 'Premium taste at prices that delight every member of the family.', color: 'text-orange-400' },
  { icon: Star, title: 'Premium Taste', desc: 'Recipes crafted by expert chefs to deliver unforgettable flavors.', color: 'text-amber-400' },
];

export default function About() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="about" ref={ref} className="relative overflow-hidden">
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-[#FFB300]/5 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <div className="slide-in-left order-2 lg:order-1">
            <div className="relative img-zoom rounded-3xl overflow-hidden glow-orange">
              <img
                src="/images/gallery/Screenshot_2026-07-07_183118.png"
                alt="Snow Field Pizza Point Interior"
                loading="lazy"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 glass-dark px-5 py-3 rounded-2xl">
                <div className="text-2xl font-bebas gradient-text tracking-wider">EST. KURNOOL</div>
                <div className="text-xs text-white/70">Family Friendly Dining</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="slide-in-right order-1 lg:order-2">
            <span className="section-tag">Our Story</span>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl mb-6 text-white tracking-wide">
              A Taste Of <span className="gradient-text">Kurnool's</span> Best
            </h2>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-6">
              Snow Field Pizza Point is one of Kurnool's most loved fast food destinations, serving delicious pizzas, burgers, sandwiches, mojitos, shakes, fries, ice creams and much more in a beautiful family-friendly ambience.
            </p>
            <p className="text-white/60 text-base leading-relaxed mb-8">
              From quick bites to full family meals, every dish is prepared with passion using the freshest ingredients and crafted to deliver a premium taste experience that keeps our customers coming back.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 stagger-children">
              {aboutCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="glass-dark rounded-2xl p-5 card-hover fade-in-section">
                    <Icon className={`w-8 h-8 mb-3 ${card.color}`} />
                    <h3 className="font-semibold text-white text-lg mb-1">{card.title}</h3>
                    <p className="text-white/60 text-sm leading-snug">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
