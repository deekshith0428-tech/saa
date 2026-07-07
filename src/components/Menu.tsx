import { useState } from 'react';
import { Leaf, Drumstick } from 'lucide-react';
import { useReveal } from './About';
import { menuCategories, MenuItem } from './menuData';

function VegBadge({ veg }: { veg: boolean }) {
  return (
    <div className={`absolute top-3 right-3 w-6 h-6 rounded border-2 flex items-center justify-center ${veg ? 'border-green-500' : 'border-red-500'} bg-black/60 backdrop-blur-sm`}>
      {veg ? <Leaf className="w-3 h-3 text-green-500" /> : <Drumstick className="w-3 h-3 text-red-500" />}
    </div>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group glass-dark rounded-2xl overflow-hidden card-hover flex flex-col">
      <div className="relative img-zoom h-48 sm:h-52">
        <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-transparent to-transparent" />
        <VegBadge veg={item.veg} />
        <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r from-[#FFB300] to-[#FF5722] text-white text-sm font-bold">
          {item.price}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-white text-lg mb-1.5">{item.name}</h3>
        <p className="text-white/55 text-sm leading-relaxed flex-1">{item.desc}</p>
        <a href="tel:+919700880266" className="mt-4 text-sm text-[#FFB300] font-semibold inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
          Order Now →
        </a>
      </div>
    </div>
  );
}

export default function Menu() {
  const ref = useReveal<HTMLDivElement>();
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

  const active = menuCategories.find((c) => c.id === activeCategory) ?? menuCategories[0];

  return (
    <section id="menu" ref={ref} className="relative bg-gradient-to-b from-transparent via-[#1B1B1B]/40 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 fade-in-section">
          <span className="section-tag">Our Menu</span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide">
            Explore Our <span className="gradient-text">Delicious</span> Menu
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            From wood-fired pizzas to chilled mojitos — every dish crafted with love.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10 fade-in-section">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold border border-[#FFB300]/20 bg-[#1B1B1B]/60 text-white/70 hover:text-white transition-all duration-300 ${
                activeCategory === cat.id ? 'tab-active' : ''
              }`}
            >
              <span className="mr-1.5">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Active category heading */}
        <div key={active.id} className="text-center mb-8" style={{ animation: 'fadeIn 0.4s ease' }}>
          <div className="text-5xl mb-2">{active.emoji}</div>
          <h3 className="font-bebas text-3xl tracking-wider gradient-text">{active.label}</h3>
          <div className="divider-gradient w-32 mx-auto mt-3" />
        </div>

        {/* Cards grid */}
        <div key={active.id + '-grid'} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" style={{ animation: 'fadeIn 0.5s ease' }}>
          {active.items.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
