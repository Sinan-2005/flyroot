import React from 'react';
import { Compass, Coins, Headphones, ShieldCheck, Sparkles, PlaneTakeoff, Check } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

const iconMap = {
  Compass: Compass,
  Coins: Coins,
  Headphones: Headphones,
  ShieldCheck: ShieldCheck,
  Sparkles: Sparkles,
  PlaneTakeoff: PlaneTakeoff,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="pt-10 pb-6 sm:py-16 lg:py-24 bg-transparent relative text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal & Staggered Letter Animation */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <ScrollReveal direction="top" delay={80}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs sm:text-sm font-semibold mb-2.5 tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-sunset" />
              <span>The Flyroot Advantage</span>
            </div>
          </ScrollReveal>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-2.5 sm:mb-4 break-words">
            <AnimatedText
              text="Why Choose Flyroot?"
              delay={100}
              stagger={25}
            />
          </h2>

          <ScrollReveal direction="bottom" delay={200}>
            <p className="text-xs sm:text-base lg:text-lg text-warmWhite/80 leading-relaxed px-2 sm:px-0">
              Every journey we plan is guided by authenticity, personalized care, and an unwavering commitment to seamless travel.
            </p>
          </ScrollReveal>
        </div>

        {/* 6 Feature Cards Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
          {siteConfig.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.iconName] || Sparkles;

            return (
              <ScrollReveal
                key={feature.id}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={(idx % 3) * 90}
                duration={700}
                className="h-full"
              >
                <div
                  className="group relative p-4 xs:p-5 sm:p-7 rounded-2xl sm:rounded-3xl glass-card border border-white/14 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between shadow-2xl h-full"
                >
                  {/* Accent top gradient line on hover */}
                  <div className="absolute top-0 left-6 right-6 sm:left-8 sm:right-8 h-1 bg-gradient-to-r from-sunset to-softTeal rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Card Header with Icon & Index */}
                    <div className="flex items-center justify-between mb-3.5 sm:mb-5">
                      <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/10 group-hover:bg-sunset text-sunset group-hover:text-[#002B1B] flex items-center justify-center transition-all duration-300 shadow-sm border border-white/10">
                        <IconComponent className="w-5 h-5 sm:w-7 sm:h-7 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      
                      <span className="font-serif text-xl sm:text-3xl font-bold text-white/20 group-hover:text-sunset/40 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Feature Title */}
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-sunset transition-colors">
                      {feature.title}
                    </h3>

                    {/* Feature Description */}
                    <p className="text-xs sm:text-sm text-warmWhite/75 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Bottom checkmark note */}
                  <div className="mt-3.5 sm:mt-6 pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-semibold text-softTeal">
                    <Check className="w-3.5 h-3.5 text-softTeal" />
                    <span>Flyroot Guarantee</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Trip Valley Banner with Zoom Scroll Reveal and Button Moving Shine Effect */}
        <ScrollReveal direction="zoom" delay={200}>
          <div className="mt-6 sm:mt-12 rounded-2xl sm:rounded-3xl ref-pv-banner text-warmWhite p-4 sm:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 shadow-2xl relative overflow-hidden">
            <div className="text-center md:text-left relative z-10">
              <span className="inline-block px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-sunset text-[#002B1B] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1.5 sm:mb-3">
                Consultation
              </span>
              <h4 className="font-serif text-base sm:text-2xl font-bold mb-1.5 sm:mb-2 text-white">
                Have a custom itinerary or specific date in mind?
              </h4>
              <p className="text-xs sm:text-sm text-warmWhite/80 max-w-xl">
                Talk directly with our trip specialists for personalized travel advice and route recommendations across domestic & global destinations.
              </p>
            </div>

            <a
              href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                "Hi Flyroot International! I would like to consult with your travel planners."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto shrink-0 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-sunset hover:bg-[#FFF7F0] text-[#002B1B] font-bold text-xs sm:text-sm shadow-lg hover:scale-105 active:scale-95 transition-all relative z-10 tracking-wide text-center"
            >
              Start Free Consultation
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
