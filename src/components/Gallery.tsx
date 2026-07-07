import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from './About';

const galleryImages = [
  '/images/gallery/Screenshot_2026-07-07_182944.png',
  '/images/gallery/Screenshot_2026-07-07_183359.png',
  '/images/gallery/Screenshot_2026-07-07_183118.png',
  '/images/gallery/Screenshot_2026-07-07_183240.png',
  '/images/gallery/Screenshot_2026-07-07_183408.png',
];

export default function Gallery() {
  const ref = useReveal<HTMLDivElement>();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const nextImg = () => setLightboxIdx((i) => (i === null ? null : (i + 1) % galleryImages.length));
  const prevImg = () => setLightboxIdx((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length));

  return (
    <section id="gallery" ref={ref} className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 fade-in-section">
          <span className="section-tag">Gallery</span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide">
            Restaurant <span className="gradient-text">Moments</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Step inside Snow Field Pizza Point and experience the ambience.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {galleryImages.map((img, idx) => (
            <div
              key={img}
              className="break-inside-avoid img-zoom rounded-2xl overflow-hidden cursor-pointer glass-dark fade-in-section group relative"
              onClick={() => openLightbox(idx)}
            >
              <img src={img} alt={`Gallery ${idx + 1}`} loading="lazy" className="w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
                <span className="text-white text-sm font-medium tracking-wide">View Full Size</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-[#FFB300] transition-colors" onClick={closeLightbox}>
            <X className="w-6 h-6" />
          </button>
          <button
            className="absolute left-4 sm:left-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-[#FFB300] transition-colors"
            onClick={(e) => { e.stopPropagation(); prevImg(); }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <img src={galleryImages[lightboxIdx]} alt="Gallery full view" onClick={(e) => e.stopPropagation()} />
          <button
            className="absolute right-4 sm:right-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-[#FFB300] transition-colors"
            onClick={(e) => { e.stopPropagation(); nextImg(); }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
