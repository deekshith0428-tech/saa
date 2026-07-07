import { useState, useEffect } from 'react';
import { Menu, X, Pizza } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Menu', href: '#menu' },
  { label: 'Awards', href: '#awards' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0E0E0E]/95 backdrop-blur-xl shadow-2xl border-b border-[#FFB300]/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button onClick={() => handleNav('#home')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB300] to-[#FF5722] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(255,179,0,0.5)] transition-shadow duration-300">
              <Pizza className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <div className="font-bebas text-xl leading-tight tracking-widest gradient-text">SNOW FIELD</div>
              <div className="text-[10px] text-[#FFB300]/70 tracking-[3px] uppercase font-medium -mt-1">Pizza Point</div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button key={link.label} onClick={() => handleNav(link.href)} className="nav-link">
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+919700880266"
              className="hidden lg:inline-flex btn-primary text-sm py-2.5 px-6"
            >
              Order Now
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center text-white transition-all hover:text-[#FFB300]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-400 overflow-hidden ${
          mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0E0E0E]/98 backdrop-blur-xl border-t border-[#FFB300]/10 px-6 py-6 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="block w-full text-left px-4 py-3 text-white/80 hover:text-[#FFB300] hover:bg-[#FFB300]/5 rounded-xl transition-all duration-200 font-medium"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4">
            <a href="tel:+919700880266" className="btn-primary w-full justify-center text-sm">
              Order Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
