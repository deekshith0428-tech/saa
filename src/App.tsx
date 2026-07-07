import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Awards from './components/Awards';
import Menu from './components/Menu';
import SignatureDishes from './components/SignatureDishes';
import Interior from './components/Interior';
import Delivery from './components/Delivery';
import Reviews from './components/Reviews';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#0E0E0E] text-white min-h-screen">
      {/* Loading screen */}
      {loading && (
        <div className="loader-screen">
          <div className="loader-pizza" />
          <div className="loader-text">SNOW FIELD PIZZA POINT</div>
        </div>
      )}

      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Gallery />
        <Awards />
        <Menu />
        <SignatureDishes />
        <Interior />
        <Delivery />
        <Reviews />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
