import { useState, useEffect } from 'react';
import { Sofa, Users, Sparkles, Snowflake, UtensilsCrossed, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from './About';

const interiorImages = [
  '/images/gallery/Screenshot_2026-07-07_182944.png',
  '/images/gallery/Screenshot_2026-07-07_183359.png',
  '/images/gallery/Screenshot_2026-07-07_183118.png',
  '/images/gallery/Screenshot_2026-07-07_183240.png',
];

const features = [
  { icon: Sofa, label: 'Comfort Seating' },
  { icon: Users, label: 'Family Dining' },
  { icon: Sparkles, label: 'Premium Ambience' },
  { icon: Snowflake, label: 'Air Conditioned' },
  { icon: UtensilsCrossed, label: 'Hygienic Kitchen' },
];

export default function Interior() {
  const ref = useReveal<HTMLDivElement>();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % interiorImages.length), 4000);
    return () => clearInterval(t);
  }, []);

  const next = () => setIdx((i) => (i + 1) % interiorImages.length);
  const prev = () => setIdx((i) => (i - 1 + interiorImages.length) % interiorImages.length);

  return (
    <section ref={ref} className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Description */}
          <div className="slide-in-left">
            <span className="section-tag">Interior Experience</span>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide mb-6">
              Dine In <span className="gradient-text">Comfort</span>
            </h2>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-6">
              Step into a warm, inviting space designed for memorable dining. Our restaurant blends modern aesthetics with cozy seating, ambient lighting and a vibrant atmosphere perfect for family gatherings, casual hangouts and celebrations.
            </p>
            <p className="text-white/60 text-base leading-relaxed mb-8">
              Every corner is thoughtfully crafted — from the comfortable seating to the spotless, hygienic kitchen — to give you an experience that feels premium yet welcoming.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.label} className="glass-dark rounded-xl p-4 flex items-center gap-3 card-hover">
                    <Icon className="w-5 h-5 text-[#FFB300] shrink-0" />
                    <span className="text-white/80 text-xs sm:text-sm font-medium leading-tight">{f.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right - Slider */}
          <div className="slide-in-right relative">
            <div className="relative rounded-3xl overflow-hidden glow-orange h-[400px] sm:h-[500px]">
              {interiorImages.map((img, i) => (
                <img
                  key={img}
                  src={img}
                  alt={`Interior ${i + 1}`}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/60 to-transparent" />

              {/* Controls */}
              <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:text-[#FFB300] transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:text-[#FFB300] transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {interiorImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === idx ? 'w-8 bg-[#FFB300]' : 'w-2 bg-white/40'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
