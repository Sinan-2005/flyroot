import React from 'react';
import { Compass, Sparkles, CheckCircle2, Plane } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

export default function About() {
  return (
    <section id="about" className="pt-8 pb-5 sm:py-16 lg:py-24 bg-transparent relative overflow-hidden text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-16 items-center">
          
          {/* Left Column: Visual Image Frame with Scroll Reveal from Left */}
          <div className="lg:col-span-5 relative mb-4 lg:mb-0">
            <ScrollReveal direction="left" delay={100} duration={800}>
              <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
                
                {/* Subtle accent backdrop border */}
                <div className="absolute -inset-1.5 sm:-inset-3 rounded-3xl bg-gradient-to-tr from-softTeal/20 via-sunset/15 to-transparent blur-sm -z-10" />

                {/* Main Image Frame with Slow Continuous Image Zoom */}
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 aspect-[16/11] xs:aspect-[4/3] sm:aspect-[4/5] bg-black/40 group">
                  <img
                    src={siteConfig.about.image}
                    onError={(e) => {
                      if (siteConfig.about.fallbackImage && e.currentTarget.src !== siteConfig.about.fallbackImage) {
                        e.currentTarget.src = siteConfig.about.fallbackImage;
                      }
                    }}
                    alt="Traveler exploring scenic views with Flyroot International"
                    className="w-full h-full object-cover animate-slow-zoom transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/30 opacity-80" />
                  
                  {/* Image top badge */}
                  <div className="absolute top-3.5 sm:top-5 left-3.5 sm:left-5 z-10">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-sunset text-[#002B1B] text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-md">
                      <Plane className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#002B1B]" />
                      <span>Fly Your Route</span>
                    </div>
                  </div>

                  {/* Image caption quote */}
                  <div className="absolute bottom-14 sm:bottom-20 left-3.5 sm:left-6 right-3.5 sm:right-6 text-white z-10">
                    <p className="font-serif text-xs sm:text-base font-medium text-warmWhite drop-shadow-md">
                      "Find your journey across unforgettable landscapes."
                    </p>
                  </div>
                </div>

                {/* Floating Stat Card with Zoom Scroll Reveal */}
                <ScrollReveal
                  direction="zoom"
                  delay={300}
                  className="absolute -bottom-3 sm:-bottom-5 left-2.5 right-2.5 sm:left-4 sm:right-auto max-w-full sm:max-w-xs z-20"
                >
                  <div className="glass-card p-2.5 sm:p-4 rounded-xl sm:rounded-2xl shadow-2xl border border-white/20 flex items-center gap-2.5 sm:gap-4 text-white w-full">
                    <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-2xl bg-white/10 flex items-center justify-center text-sunset shrink-0">
                      <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-xl font-bold font-serif text-white tracking-[0.5px] sm:tracking-[1px]">
                        100%
                      </div>
                      <div className="text-[10px] sm:text-xs text-warmWhite/80 font-medium leading-tight truncate sm:whitespace-normal">
                        Personalized Journeys & Itineraries
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: About Content with Scroll Reveal from Right */}
          <div className="lg:col-span-7 mt-5 lg:mt-0">
            <ScrollReveal direction="right" delay={150} duration={800}>
              {/* Tag Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs sm:text-sm font-semibold mb-2.5 sm:mb-4 tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-sunset" />
                <span>{siteConfig.about.badge}</span>
              </div>

              {/* Heading with Staggered Letter Animation */}
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-2.5 sm:mb-5 break-words">
                <AnimatedText
                  text={siteConfig.about.title}
                  delay={100}
                  stagger={25}
                />
              </h2>

              {/* Lead text */}
              <p className="text-xs sm:text-lg text-sunset font-medium mb-3 sm:mb-5 leading-relaxed">
                {siteConfig.about.lead}
              </p>

              {/* Paragraphs */}
              <div className="space-y-2.5 sm:space-y-4 text-warmWhite/80 text-xs sm:text-base leading-relaxed mb-5 sm:mb-7">
                {siteConfig.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Core Values checklist (2x2 grid on mobile for compactness) */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3.5 mb-5 sm:mb-8 pt-2 border-t border-white/10">
                <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl glass-card border border-white/12 hover:border-sunset/40 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-sunset shrink-0" />
                  <span className="text-[10px] sm:text-sm font-medium text-white truncate sm:whitespace-normal">Tailored Travel Blueprints</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl glass-card border border-white/12 hover:border-sunset/40 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-sunset shrink-0" />
                  <span className="text-[10px] sm:text-sm font-medium text-white truncate sm:whitespace-normal">Direct On-Ground Support</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl glass-card border border-white/12 hover:border-sunset/40 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-sunset shrink-0" />
                  <span className="text-[10px] sm:text-sm font-medium text-white truncate sm:whitespace-normal">Transparent Recommendations</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl glass-card border border-white/12 hover:border-sunset/40 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-sunset shrink-0" />
                  <span className="text-[10px] sm:text-sm font-medium text-white truncate sm:whitespace-normal">Domestic & Global Reach</span>
                </div>
              </div>

              {/* Stats row (Transparent Glass Container) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 p-3 sm:p-5 rounded-xl sm:rounded-2xl glass-card border border-white/12">
                {siteConfig.about.stats.map((stat, i) => (
                  <div key={i} className="text-center sm:text-left">
                    <div className="font-serif text-lg sm:text-2xl lg:text-3xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-warmWhite/75 font-medium mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
