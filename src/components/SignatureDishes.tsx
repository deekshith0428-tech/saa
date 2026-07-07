import { ShoppingBag } from 'lucide-react';
import { useReveal } from './About';

const signature = [
  {
    name: 'Chicken Cheese Pizza',
    price: '₹160',
    desc: 'Cheesy chicken pizza topped with premium mozzarella and our secret house sauce.',
    image: 'https://images.pexels.com/photos/845811/pexels-photo-845811.jpeg?auto=compress&cs=tinysrgb&w=800',
    veg: false,
  },
  {
    name: 'Chicken Tikka Pizza',
    price: '₹200',
    desc: 'Tandoori-style chicken tikka with crisp onions, capsicum and melted cheese.',
    image: 'https://images.pexels.com/photos/3779566/pexels-photo-3779566.jpeg?auto=compress&cs=tinysrgb&w=800',
    veg: false,
  },
  {
    name: 'Paneer Tikka Pizza',
    price: '₹180',
    desc: 'Spiced paneer tikka cubes over a rich cheesy base with fresh herbs.',
    image: 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=800',
    veg: true,
  },
  {
    name: 'Special Chicken Pizza',
    price: '₹240',
    desc: 'Our signature loaded chicken pizza with extra cheese and premium toppings.',
    image: 'https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?auto=compress&cs=tinysrgb&w=800',
    veg: false,
  },
  {
    name: 'Peri Peri Fries',
    price: '₹80',
    desc: 'Spicy peri peri seasoned crispy potato fries with a smoky kick.',
    image: 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=800',
    veg: true,
  },
  {
    name: 'Blue Virgin Mojito',
    price: '₹70',
    desc: 'Refreshing blue curaçao mocktail with fresh mint, lime and soda.',
    image: 'https://images.pexels.com/photos/969679/pexels-photo-969679.jpeg?auto=compress&cs=tinysrgb&w=800',
    veg: true,
  },
  {
    name: 'Chocolate Thick Shake',
    price: '₹100',
    desc: 'Rich creamy chocolate shake topped with whipped cream and chocolate drizzle.',
    image: 'https://images.pexels.com/photos/8878518/pexels-photo-8878518.jpeg?auto=compress&cs=tinysrgb&w=800',
    veg: true,
  },
  {
    name: 'Chocolate Lava Cake',
    price: '₹90',
    desc: 'Warm cake with a molten chocolate centre. The perfect dessert indulgence.',
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=800',
    veg: true,
  },
];

export default function SignatureDishes() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#FFB300]/8 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#FF5722]/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-section">
          <span className="section-tag">Signature Dishes</span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide">
            Our <span className="gradient-text">Chef's Specials</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            The most loved dishes that define the Snow Field experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
          {signature.map((dish) => (
            <div key={dish.name} className="group glass-dark rounded-3xl overflow-hidden card-hover relative">
              <div className="relative img-zoom h-60 overflow-hidden">
                <img src={dish.image} alt={dish.name} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-[#1B1B1B]/30 to-transparent" />
                <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${dish.veg ? 'bg-green-500/90 text-white' : 'bg-red-500/90 text-white'}`}>
                  {dish.veg ? 'Veg' : 'Non Veg'}
                </div>
                <div className="absolute bottom-3 left-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FFB300] to-[#FF5722] text-white font-bold text-base shadow-lg">
                  {dish.price}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-white text-lg mb-2">{dish.name}</h3>
                <p className="text-white/55 text-sm leading-relaxed mb-4">{dish.desc}</p>
                <a
                  href="tel:+919700880266"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#FFB300]/15 to-[#FF5722]/15 border border-[#FFB300]/30 text-[#FFB300] font-semibold text-sm hover:from-[#FFB300] hover:to-[#FF5722] hover:text-white transition-all duration-300"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
