import React, { useState, useEffect } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const images = siteConfig.gallery;

  const openLightbox = (index) => {
    setActiveImageIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeImageIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex]);

  return (
    <section id="gallery" className="pt-5 pb-10 sm:py-16 lg:py-24 bg-transparent relative text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal & Staggered Letter Animation */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-14">
          <ScrollReveal direction="top" delay={80}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs sm:text-sm font-semibold mb-3 tracking-wide uppercase">
              <Camera className="w-3.5 h-3.5" />
              <span>Visual Stories</span>
            </div>
          </ScrollReveal>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3 sm:mb-4 break-words">
            <AnimatedText
              text="Travel Gallery"
              delay={100}
              stagger={25}
            />
          </h2>

          <ScrollReveal direction="bottom" delay={200}>
            <p className="text-sm sm:text-base lg:text-lg text-warmWhite/80 leading-relaxed px-2 sm:px-0">
              A glimpse into the remarkable vistas, tranquil retreats, and unforgettable horizons that await you.
            </p>
          </ScrollReveal>
        </div>

        {/* Gallery Grid with Staggered Zoom Scroll Reveal and Slow Continuous Image Zoom */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-6 auto-rows-[135px] xs:auto-rows-[155px] sm:auto-rows-[250px]">
          {images.map((item, index) => (
            <ScrollReveal
              key={item.id}
              direction="zoom"
              delay={(index % 4) * 80}
              duration={700}
              className={`h-full ${item.span || 'col-span-1'}`}
            >
              <div
                onClick={() => openLightbox(index)}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer border border-white/15 glass-card shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-sunset/40 w-full h-full"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover animate-slow-zoom group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Overlay with details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-6 text-white">
                  <div className="flex items-center gap-1 text-[10px] sm:text-xs text-[#FFD32A] mb-0.5 sm:mb-1 font-semibold">
                    <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sunset shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-xs sm:text-lg font-bold text-warmWhite truncate">
                      {item.title}
                    </h4>
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0 ml-1">
                      <Maximize2 className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous button */}
          <button
            type="button"
            onClick={prevImage}
            className="absolute left-4 sm:left-8 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={nextImage}
            className="absolute right-4 sm:right-8 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Active Image and Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center"
          >
            <img
              src={images[activeImageIndex].image}
              alt={images[activeImageIndex].title}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
            />

            <div className="mt-4 text-center text-white">
              <h3 className="font-serif text-xl sm:text-2xl font-bold">
                {images[activeImageIndex].title}
              </h3>
              <p className="text-sm text-softTeal mt-0.5">
                {images[activeImageIndex].location} • ({activeImageIndex + 1} of {images.length})
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
