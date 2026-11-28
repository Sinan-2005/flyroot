import React from 'react';
import { Compass, MessageCircle, Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Star, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

export default function Hero() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`;

  const scrollToDestinations = (e) => {
    e.preventDefault();
    const elem = document.querySelector('#destinations');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative bg-transparent min-h-0 sm:min-h-[88vh] lg:min-h-screen flex flex-col justify-between overflow-hidden pt-20 sm:pt-28 lg:pt-36 pb-4 sm:pb-10 lg:pb-14 w-full">
      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white my-auto py-3 sm:py-8 lg:py-16 w-full">
        
        {/* Trip Valley inspired pill badge with Scroll Reveal */}
        <ScrollReveal direction="top" delay={80}>
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-warmWhite mb-3 sm:mb-6 shadow-sm max-w-full">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sunset shrink-0" />
            <span className="text-[10px] sm:text-xs sm:text-sm font-semibold tracking-wide uppercase truncate">
              {siteConfig.hero.badge}
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-softTeal animate-pulse shrink-0" />
          </div>
        </ScrollReveal>

        {/* Main Heading with Staggered Letter Movement, Rotation & Fade-in */}
        <h1 className="font-serif text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.18] sm:leading-[1.14] mb-3 sm:mb-6 drop-shadow-md break-words">
          <AnimatedText
            text={"Discover the World,\nOne Journey at a Time."}
            highlightWords={['One', 'Journey']}
            delay={80}
            stagger={24}
          />
        </h1>

        {/* Supporting Subtext with Scroll Reveal */}
        <ScrollReveal direction="bottom" delay={320}>
          <p className="font-sans text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl text-warmWhite/90 max-w-2xl mx-auto leading-relaxed mb-5 sm:mb-8 font-normal px-2 sm:px-0">
            {siteConfig.hero.subtitle}
          </p>
        </ScrollReveal>

        {/* Action Buttons with Button Moving Shine Animation */}
        <ScrollReveal direction="bottom" delay={450}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 w-full max-w-md mx-auto mb-4 sm:mb-7 px-2 sm:px-0">
            <a
              href="#destinations"
              onClick={scrollToDestinations}
              className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full bg-sunset hover:bg-sunset-hover text-[#002B1B] font-bold text-xs xs:text-sm sm:text-base shadow-lg shadow-sunset/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 tracking-wide whitespace-nowrap"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#FFF7F0] text-[#002B1B] hover:bg-sunset hover:text-[#002B1B] font-bold text-xs xs:text-sm sm:text-base shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 tracking-wide whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#002B1B] fill-[#002B1B]/20 shrink-0" />
              <span>Plan Your Trip (WhatsApp)</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Trust Indicator */}
        <ScrollReveal direction="bottom" delay={550}>
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-warmWhite/80 mb-2 sm:mb-0">
            <HeartHandshake className="w-4 h-4 text-sunset shrink-0" />
            <span className="font-medium tracking-wide">
              {siteConfig.hero.trustIndicator}
            </span>
          </div>
        </ScrollReveal>

      </div>

      {/* Docked Trip Valley-inspired Large Glass Stats Counter Card with Zoom Scroll Reveal */}
      <div className="relative z-10 max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 w-full mt-2 sm:mt-auto">
        <ScrollReveal direction="zoom" delay={600}>
          <div className="glass-hero-card p-2.5 xs:p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-3xl grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6 border border-white/15 text-white w-full">
          
          <div className="flex items-center gap-2 xs:gap-2.5 sm:gap-3.5 p-1.5 sm:p-0 min-w-0">
            <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-2xl bg-white/10 flex items-center justify-center text-sunset shrink-0">
              <Compass className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-serif text-sm xs:text-base sm:text-2xl font-bold tracking-[0.5px] sm:tracking-[1px] text-white">100%</div>
              <div className="text-[9px] xs:text-[10px] sm:text-xs text-warmWhite/80 font-medium leading-tight sm:leading-normal">Tailored Planning</div>
            </div>
          </div>

          <div className="flex items-center gap-2 xs:gap-2.5 sm:gap-3.5 p-1.5 sm:p-0 min-w-0">
            <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-2xl bg-white/10 flex items-center justify-center text-softTeal shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-serif text-sm xs:text-base sm:text-2xl font-bold tracking-[0.5px] sm:tracking-[1px] text-white">24/7</div>
              <div className="text-[9px] xs:text-[10px] sm:text-xs text-warmWhite/80 font-medium leading-tight sm:leading-normal">Dedicated Support</div>
            </div>
          </div>

          <div className="flex items-center gap-2 xs:gap-2.5 sm:gap-3.5 p-1.5 sm:p-0 min-w-0">
            <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-2xl bg-white/10 flex items-center justify-center text-sunset shrink-0">
              <MapPin className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-serif text-sm xs:text-base sm:text-2xl font-bold tracking-[0.5px] sm:tracking-[1px] text-white">40+</div>
              <div className="text-[9px] xs:text-[10px] sm:text-xs text-warmWhite/80 font-medium leading-tight sm:leading-normal">Top Destinations</div>
            </div>
          </div>

          <div className="flex items-center gap-2 xs:gap-2.5 sm:gap-3.5 p-1.5 sm:p-0 min-w-0">
            <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-2xl bg-white/10 flex items-center justify-center text-[#FFD32A] shrink-0">
              <Star className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-[#FFD32A]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-serif text-sm xs:text-base sm:text-2xl font-bold tracking-[0.5px] sm:tracking-[1px] text-white">5.0 ★</div>
              <div className="text-[9px] xs:text-[10px] sm:text-xs text-warmWhite/80 font-medium leading-tight sm:leading-normal">Traveler Rating</div>
            </div>
          </div>

        </div>
        </ScrollReveal>
      </div>

    </section>
  );
}
