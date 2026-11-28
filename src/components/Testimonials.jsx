import React from 'react';
import { Star, MessageSquareQuote, Info, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

export default function Testimonials() {
  return (
    <section className="py-10 sm:py-16 lg:py-24 bg-transparent relative text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal & Staggered Letter Animation */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-14">
          <ScrollReveal direction="top" delay={80}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs sm:text-sm font-semibold mb-2.5 tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-sunset" />
              <span>Traveler Experiences</span>
            </div>
          </ScrollReveal>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-2.5 sm:mb-4 break-words">
            <AnimatedText
              text="What Our Travelers Say"
              delay={100}
              stagger={25}
            />
          </h2>

          <ScrollReveal direction="bottom" delay={200}>
            <p className="text-xs sm:text-base lg:text-lg text-warmWhite/80 leading-relaxed px-2 sm:px-0">
              Stories of memorable journeys, thoughtful planning, and dependable care across signature routes.
            </p>

            {/* Important Transparency Notice */}
            <div className="inline-flex items-center gap-2 mt-3 sm:mt-4 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full glass-subtle border border-white/10 text-[10px] sm:text-xs text-warmWhite/75 shadow-sm max-w-full">
              <Info className="w-3.5 h-3.5 text-sunset shrink-0" />
              <span className="truncate sm:whitespace-normal">
                <strong>Note:</strong> Sample placeholder reviews for demonstration.
              </span>
            </div>
          </ScrollReveal>
        </div>

        {/* Testimonials Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
          {siteConfig.testimonials.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              direction="bottom"
              delay={(idx % 3) * 90}
              duration={700}
              className="h-full"
            >
              <div
                className="relative p-4 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl glass-card border border-white/14 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between shadow-2xl h-full"
              >
                <div>
                  {/* Header with Star Rating and Placeholder Tag */}
                  <div className="flex items-center justify-between gap-2 mb-3 sm:mb-5">
                    <div className="flex items-center gap-1 text-[#FFD32A] shrink-0">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#FFD32A]" />
                      ))}
                    </div>

                    <span className="text-[9px] sm:text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 sm:py-1 rounded-full bg-white/10 text-warmWhite/80 border border-white/10 whitespace-nowrap shrink-0">
                      {item.tag}
                    </span>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm lg:text-base text-warmWhite/85 italic leading-relaxed mb-3 sm:mb-6 font-normal">
                    "{item.comment}"
                  </p>
                </div>

                {/* Reviewer Profile */}
                <div className="pt-3 sm:pt-4 border-t border-white/10 flex items-center gap-2.5 sm:gap-3.5">
                  <div
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shadow-sm shrink-0 ${item.avatarColor}`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-sans font-bold text-white text-xs sm:text-sm lg:text-base truncate">
                      {item.name}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-[#FFD32A] truncate">
                      {item.role}
                    </p>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
