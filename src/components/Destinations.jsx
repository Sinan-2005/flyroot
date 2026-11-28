import React, { useState } from 'react';
import { MapPin, MessageCircle, Sparkles, Globe2, Compass, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

export default function Destinations() {
  const categories = ['South India', 'Other India', 'International'];
  const [filter, setFilter] = useState('South India');

  const filteredDestinations = siteConfig.destinations.filter((d) => d.category === filter);

  return (
    <section id="destinations" className="pt-10 pb-5 sm:py-16 lg:py-24 bg-transparent relative text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Scroll Reveal & Staggered Letter Animation */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16">
          <ScrollReveal direction="top" delay={80}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs sm:text-sm font-semibold mb-3 tracking-wide uppercase">
              <Compass className="w-3.5 h-3.5" />
              <span>Curated Escapes</span>
            </div>
          </ScrollReveal>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3 sm:mb-4 break-words">
            <AnimatedText
              text="Popular Destinations"
              delay={100}
              stagger={24}
            />
          </h2>
          
          <ScrollReveal direction="bottom" delay={200}>
            <p className="text-sm sm:text-base lg:text-lg text-warmWhite/80 leading-relaxed px-2 sm:px-0">
              From the snow-clad peaks of the north to sun-kissed tropical shores, explore handpicked destinations crafted for memorable journeys.
            </p>
          </ScrollReveal>

          {/* Trip Valley style Filter Tabs (Fully responsive for mobile & desktop) */}
          <ScrollReveal direction="zoom" delay={250}>
            <div className="w-full flex justify-center mt-6 sm:mt-8 px-1">
              <div className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center p-1 sm:p-1.5 glass-nav-ref rounded-full shadow-lg border border-white/15">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-2.5 sm:px-6 py-1.5 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 shrink-0 ${
                      filter === cat
                        ? 'bg-sunset text-[#002B1B] shadow-md font-bold'
                        : 'text-warmWhite/75 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Visual Destination Cards Grid (Transparent Glass Cards with Scroll Reveal & Slow Continuous Image Zoom) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {filteredDestinations.map((destination, idx) => {
            const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
              siteConfig.whatsapp.destinationMessage(destination.name)
            )}`;

            return (
              <ScrollReveal
                key={destination.id}
                direction="bottom"
                delay={(idx % 4) * 80}
                duration={700}
                className="h-full"
              >
                <div
                  className="group relative rounded-2xl sm:rounded-3xl overflow-hidden glass-card shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col h-[275px] xs:h-[300px] sm:h-[380px] lg:h-[400px] border border-white/15 hover:border-sunset/50"
                >
                  {/* Background Image with Slow Continuous Zoom */}
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="absolute inset-0 w-full h-full object-cover animate-slow-zoom group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Dark Gradient Overlays for Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20 transition-opacity duration-300" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />

                  {/* Top Badge: Category */}
                  <div className="relative z-10 p-3.5 sm:p-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-md text-white border border-white/25 shadow-sm">
                      <Globe2 className="w-3 h-3 text-sunset" />
                      {destination.category}
                    </span>
                  </div>

                  {/* Bottom Content Area */}
                  <div className="relative z-10 mt-auto p-3.5 sm:p-5 text-white flex flex-col justify-end">
                    <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#FFD32A] mb-0.5 sm:mb-1 font-semibold tracking-wide">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sunset" />
                      <span>{destination.region}</span>
                    </div>

                    <h3 className="font-serif text-lg xs:text-xl sm:text-2xl font-bold tracking-tight text-warmWhite group-hover:text-sunset transition-colors">
                      {destination.name}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-warmWhite/80 mt-0.5 line-clamp-1 sm:line-clamp-2 leading-relaxed">
                      {destination.tagline}
                    </p>

                    {/* Trip Valley style Inquire Action with Button Shine Effect */}
                    <div className="mt-2.5 pt-2 sm:mt-4 sm:pt-3.5 border-t border-white/15 flex items-center justify-between">
                      <span className="text-[10px] sm:text-[11px] text-warmWhite/70 uppercase tracking-widest font-semibold">
                        Explore Route
                      </span>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-sunset hover:bg-sunset-hover text-[#002B1B] text-[11px] sm:text-xs font-bold shadow-sm hover:scale-105 active:scale-95 transition-all"
                        aria-label={`Inquire about ${destination.name} on WhatsApp`}
                      >
                        <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#002B1B] text-[#002B1B]" />
                        <span>Inquire</span>
                      </a>
                    </div>
                  </div>

                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Note / Callout */}
        <div className="mt-6 sm:mt-12 text-center">
          <p className="text-xs sm:text-sm text-warmWhite/80">
            Looking for an unlisted destination or customized itinerary?{' '}
            <a
              href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                "Hello Flyroot International! I have a custom destination in mind and would like to talk."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sunset font-semibold underline underline-offset-4 hover:text-sunset-hover ml-1 inline-flex items-center gap-1"
            >
              <span>Ask our travel specialists on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
