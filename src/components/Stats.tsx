import { useEffect, useRef, useState } from 'react';
import { useReveal } from './About';

interface Stat { value: number; suffix: string; label: string; }

const stats: Stat[] = [
  { value: 50000, suffix: '+', label: 'Orders Delivered' },
  { value: 100, suffix: '+', label: 'Menu Items' },
  { value: 1000, suffix: '+', label: 'Happy Customers' },
  { value: 5, suffix: '★', label: 'Customer Rating' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="font-bebas text-5xl sm:text-6xl gradient-text">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function Stats() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-dark rounded-3xl p-8 sm:p-12 glow-orange relative overflow-hidden fade-in-section">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FFB300]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#FF5722]/10 rounded-full blur-3xl" />

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <Counter value={s.value} suffix={s.suffix} />
                <div className="text-white/60 text-sm sm:text-base mt-2 font-medium tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
