import React, { useState, useEffect, useRef } from 'react';

// High-resolution cinematic landscape backgrounds from Trip Valley reference
const slideshowImages = [
  '/assets/images/backgrounds/bg-misty-lake.jpg',   // Trip Valley misty mountain lake
  '/assets/images/backgrounds/bg-red-canyon.jpg',   // Trip Valley red canyon mountain road
  '/assets/images/backgrounds/bg-asphalt-road.jpg',  // Trip Valley forest highway
  '/assets/images/backgrounds/bg-desert-road.jpg',   // Cinematic desert highway
  '/assets/images/hero.jpg',                         // Mountain valley traveler
];

export default function BackgroundSlideshow() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [nextIdx, setNextIdx] = useState(null);
  const [isFading, setIsFading] = useState(false);
  const timerRef = useRef(null);

  // Preload all images on initial mount
  useEffect(() => {
    slideshowImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Continuous automatic slideshow cycle every 6 seconds with smooth crossfade
  useEffect(() => {
    const triggerNext = () => {
      const incomingIdx = (currentIdx + 1) % slideshowImages.length;
      
      const img = new Image();
      img.src = slideshowImages[incomingIdx];
      img.onload = () => {
        setNextIdx(incomingIdx);
        // Allow DOM to register nextIdx before toggling opacity
        requestAnimationFrame(() => {
          setIsFading(true);
        });

        // After fade transition (1800ms), commit incomingIdx to base layer
        setTimeout(() => {
          setCurrentIdx(incomingIdx);
          setNextIdx(null);
          setIsFading(false);
        }, 1800);
      };
    };

    timerRef.current = setInterval(triggerNext, 6000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIdx]);

  return (
    <div
      className="fixed inset-0 pointer-events-none -z-20 overflow-hidden w-full h-full"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        minHeight: '100vh',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {/* Layer 1 (Base persistent layer - always 100% visible) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat kenburns-bg animate-slow-zoom"
        style={{
          backgroundImage: `url("${slideshowImages[currentIdx]}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'opacity, transform',
        }}
      />

      {/* Layer 2 (Crossfade overlay layer - fades in smoothly on top) */}
      {nextIdx !== null && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-[1800ms] ease-in-out kenburns-bg animate-slow-zoom"
          style={{
            backgroundImage: `url("${slideshowImages[nextIdx]}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: isFading ? 1 : 0,
            willChange: 'opacity, transform',
          }}
        />
      )}

      {/* Subtle Cinematic Dark Overlay in Deep Forest Green - matches FlyRoot logo theme while keeping scenic landscape photos clearly visible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0, 43, 27, 0.48) 0%, rgba(0, 59, 37, 0.55) 50%, rgba(0, 35, 20, 0.72) 100%)',
        }}
      />
    </div>
  );
}

