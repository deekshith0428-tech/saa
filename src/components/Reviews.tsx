import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from './About';

const reviews = [
  { name: 'Rajesh Kumar', title: 'Amazing Pizza', text: 'The best pizza in Kurnool! Fresh, cheesy and delivered piping hot. The Chicken Cheese Pizza is absolutely divine.', rating: 5 },
  { name: 'Sneha Reddy', title: 'Best Burgers', text: 'Their burgers are juicy and full of flavor. The Chicken Burger with the house sauce is a must-try!', rating: 5 },
  { name: 'Arun Prasad', title: 'Family Friendly', text: 'Perfect place for a family dinner. Great ambience, friendly staff and the kids loved the milkshakes.', rating: 5 },
  { name: 'Divya Sharma', title: 'Affordable Prices', text: 'Premium quality at such affordable prices. The portion sizes are generous and everything tastes fresh.', rating: 5 },
  { name: 'Karthik Naidu', title: 'Fast Delivery', text: 'Ordered via Swiggy and the food arrived in under 25 minutes. Still hot and perfectly packed!', rating: 5 },
  { name: 'Priya Lakshmi', title: 'Loved The Mojitos', text: 'The Blue Virgin Mojito and Chocolate Shake are the best I have had. A perfect hangout spot!', rating: 5 },
];

export default function Reviews() {
  const ref = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, []);

  const next = () => setActive((i) => (i + 1) % reviews.length);
  const prev = () => setActive((i) => (i - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" ref={ref} className="relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFB300]/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-section">
          <span className="section-tag">Customer Reviews</span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide">
            What Our <span className="gradient-text">Customers</span> Say
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative fade-in-section">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {reviews.map((r, i) => (
                <div key={i} className="min-w-full px-2 sm:px-4">
                  <div className="review-card max-w-2xl mx-auto text-center">
                    <Quote className="w-10 h-10 text-[#FFB300]/40 mx-auto mb-4" />
                    <div className="flex justify-center gap-1 mb-4">
                      {[...Array(r.rating)].map((_, s) => (
                        <Star key={s} className="w-5 h-5 star-filled fill-current" />
                      ))}
                    </div>
                    <h3 className="font-bebas text-2xl tracking-wider gradient-text mb-3">{r.title}</h3>
                    <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-6">{r.text}</p>
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFB300] to-[#FF5722] flex items-center justify-center text-white font-bold">
                        {r.name.charAt(0)}
                      </div>
                      <div className="text-left">
                        <div className="text-white font-semibold text-sm">{r.name}</div>
                        <div className="text-white/40 text-xs">Verified Customer</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <button onClick={prev} className="absolute top-1/2 -translate-y-1/2 -left-2 sm:left-0 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:text-[#FFB300] transition-colors z-10">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={next} className="absolute top-1/2 -translate-y-1/2 -right-2 sm:right-0 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:text-[#FFB300] transition-colors z-10">
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-[#FFB300]' : 'w-2 bg-white/30'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
