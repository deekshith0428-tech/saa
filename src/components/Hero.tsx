import { useEffect, useState } from 'react';
import { ArrowRight, Phone, ChevronDown } from 'lucide-react';

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffsetY(window.scrollY * 0.5);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/gallery/Screenshot_2026-07-07_183408.png')`,
          transform: `translateY(${offsetY * 0.3}px) scale(1.1)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/80 via-[#0E0E0E]/70 to-[#0E0E0E]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0E]/70 to-transparent" />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Smoke particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="smoke-particle"
          style={{
            left: `${15 + i * 15}%`,
            bottom: '10%',
            width: `${80 + i * 20}px`,
            height: `${80 + i * 20}px`,
            animationDelay: `${i * 0.7}s`,
          }}
        />
      ))}

      {/* Floating graphics */}
      <div className="absolute top-32 left-10 text-6xl float-animation opacity-50 hidden md:block">🍕</div>
      <div className="absolute top-48 right-20 text-5xl float-slow opacity-40 hidden md:block">🍔</div>
      <div className="absolute bottom-40 left-20 text-4xl float-animation opacity-30 hidden md:block" style={{ animationDelay: '1.5s' }}>🍟</div>
      <div className="absolute bottom-60 right-16 text-5xl float-slow opacity-30 hidden md:block" style={{ animationDelay: '0.8s' }}>🥤</div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="fade-in-section visible" style={{ animation: 'fadeIn 1s ease' }}>
          <div className="inline-flex items-center gap-2 glass-dark px-5 py-2 rounded-full mb-6 text-sm text-[#FFB300] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-pulse" />
            Fresh • Delicious • Fast Delivery
          </div>
        </div>

        <h1
          className="hero-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-6 text-white"
          style={{ animation: 'slideInUp 1s ease 0.2s both' }}
        >
          <span className="text-glow block">SNOW FIELD</span>
          <span className="shimmer-text block">PIZZA POINT</span>
        </h1>

        <p
          className="text-base sm:text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light"
          style={{ animation: 'slideInUp 1s ease 0.5s both' }}
        >
          Pizza • Burgers • Sandwiches • Fries • Mojitos • Ice Cream • Shakes
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{ animation: 'slideInUp 1s ease 0.8s both' }}
        >
          <button onClick={() => scrollTo('#menu')} className="btn-primary text-base group">
            Explore Menu
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <a href="tel:+919700880266" className="btn-outline text-base">
            <Phone className="w-5 h-5" />
            Order Now
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 bounce-down">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
}
