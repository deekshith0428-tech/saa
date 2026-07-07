import { Trophy, Star, Award, ThumbsUp, Pizza } from 'lucide-react';
import { useReveal } from './About';

const awards = [
  {
    icon: Trophy,
    title: 'Zomato Milestone Award',
    subtitle: '50,000+ Orders',
    desc: 'Successfully completed more than 50,000 online orders — a testament to the love and trust of our customers across Kurnool.',
    highlight: true,
  },
  {
    icon: Award,
    title: 'Swiggy Recognition',
    subtitle: 'Top Rated Partner',
    desc: 'Recognized as one of Swiggy\u2019s top performing restaurants for consistent quality and timely deliveries.',
    highlight: false,
  },
  {
    icon: Star,
    title: 'Google Reviews',
    subtitle: '4.5+ Star Rating',
    desc: 'Hundreds of happy diners have shared their five-star experiences on Google, making us a local favourite.',
    highlight: false,
  },
  {
    icon: ThumbsUp,
    title: 'Customer Favourite',
    subtitle: 'Most Loved in Kurnool',
    desc: 'Voted by our patrons as the go-to spot for pizzas, burgers and quick bites in the city.',
    highlight: false,
  },
  {
    icon: Pizza,
    title: 'Best Pizza in Kurnool',
    subtitle: 'City Wide Acclaim',
    desc: 'Awarded for serving the most authentic, cheesy and flavourful pizzas that keep customers coming back.',
    highlight: false,
  },
];

export default function Awards() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="awards" ref={ref} className="relative overflow-hidden">
      {/* Gold glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#FFD700]/10 via-[#FFB300]/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-[#FFB300]/8 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-[#FF5722]/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-section">
          <span className="section-tag">Awards & Achievements</span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide">
            Celebrating <span className="gradient-text-gold">Excellence</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Milestones that reflect our commitment to quality and customer love.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {/* Featured Zomato award - spans 2 cols on large */}
          <div className={`fade-in-section award-glow rounded-3xl p-8 lg:col-span-3 sm:col-span-2 card-hover relative overflow-hidden ${awards[0].highlight ? 'gradient-border' : 'glass-dark'}`}>
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#FFD700]/15 rounded-full blur-3xl" />
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FFD700] to-[#FF8C00] flex items-center justify-center shrink-0 glow-gold">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-bebas text-3xl tracking-wider text-white">{awards[0].title}</h3>
                </div>
                <div className="text-2xl gradient-text-gold font-bold mb-3">{awards[0].subtitle}</div>
                <p className="text-white/70 leading-relaxed max-w-2xl">{awards[0].desc}</p>
              </div>
              <div className="hidden sm:flex flex-col items-center gap-1">
                <div className="font-bebas text-5xl gradient-text-gold">50K+</div>
                <div className="text-xs text-white/50 tracking-widest uppercase">Orders</div>
              </div>
            </div>
          </div>

          {awards.slice(1).map((a) => {
            const Icon = a.icon;
            return (
              <div key={a.title} className="fade-in-section glass-dark rounded-3xl p-8 card-hover relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-[#FFD700]/10 to-[#FFB300]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFD700]/20 to-[#FFB300]/20 border border-[#FFD700]/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-[#FFD700]" />
                  </div>
                  <h3 className="font-bebas text-2xl tracking-wider text-white mb-1">{a.title}</h3>
                  <div className="text-lg gradient-text-gold font-semibold mb-3">{a.subtitle}</div>
                  <p className="text-white/60 text-sm leading-relaxed">{a.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
