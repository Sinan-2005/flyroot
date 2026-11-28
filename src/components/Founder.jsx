import React, { useState } from 'react';
import { Quote, Sparkles, Award, MessageCircle, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

function LeaderCard({ leader, index }) {
  const [imgSrc, setImgSrc] = useState(leader.image);

  const handleImageError = () => {
    if (imgSrc !== leader.fallbackImage) {
      setImgSrc(leader.fallbackImage);
    }
  };

  return (
    <div className="relative rounded-3xl glass-card border border-white/15 p-4 sm:p-5 lg:p-6 flex flex-col justify-between overflow-hidden group transition-all duration-500 hover:-translate-y-1.5 shadow-2xl w-full h-full">
      {/* Decorative top accent line */}
      <div
        className={`absolute top-0 left-6 right-6 sm:left-8 sm:right-8 h-1 rounded-full ${
          index % 2 === 0
            ? 'bg-gradient-to-r from-sunset to-[#FFD32A]'
            : 'bg-gradient-to-r from-sunset via-[#FFF7F0] to-[#FFD32A]'
        }`}
      />

      <div className="flex flex-col gap-4">
        {/* BIG Prominent Founder Photo */}
        <div className="relative w-full aspect-[4/4.6] xs:aspect-[4/4.3] sm:aspect-[4/4.6] rounded-2xl overflow-hidden shadow-xl border border-white/20 bg-black/50 group">
          <img
            src={imgSrc}
            alt={`${leader.name} - ${leader.title}`}
            onError={handleImageError}
            className={`w-full h-full object-cover ${leader.imagePosition || 'object-[center_20%]'} group-hover:scale-105 transition-transform duration-700 ease-out`}
            loading="lazy"
          />
          {/* Subtle gradient vignette for contrast and readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

          {/* Role Pill Badge floating on top-left of photo */}
          <div className="absolute top-3.5 left-3.5 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sunset text-[#002B1B] text-xs font-bold uppercase tracking-wider shadow-md">
              <Award className="w-3.5 h-3.5 text-[#002B1B]" />
              <span>{leader.roleBadge}</span>
            </span>
          </div>

          {/* Name & Title docked at the bottom of the photo */}
          <div className="absolute bottom-3.5 left-4 right-4 z-10 text-white">
            <span className="text-[10px] sm:text-xs font-bold text-sunset uppercase tracking-wider block mb-0.5">
              {leader.company}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug drop-shadow-md">
              {leader.name}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-[#FFD32A] mt-0.5 drop-shadow">
              {leader.title}
            </p>
          </div>
        </div>

        {/* Quote */}
        <div className="relative p-3 sm:p-3.5 rounded-xl sm:rounded-2xl glass-subtle border border-white/10 shadow-sm">
          <div className="flex items-start gap-2.5">
            <Quote className="w-4 h-4 text-sunset/70 shrink-0 rotate-180 mt-0.5" />
            <p className="font-serif italic text-warmWhite/90 text-xs sm:text-sm leading-relaxed">
              "{leader.quote}"
            </p>
          </div>
        </div>

        {/* Biography */}
        <p className="text-warmWhite/80 text-xs sm:text-sm leading-relaxed px-0.5">
          {leader.bio}
        </p>
      </div>

      {/* Direct Contact Button at Bottom with Button Shine Effect */}
      {leader.social?.whatsapp && (
        <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] text-warmWhite/60 uppercase tracking-wider font-semibold">
            Direct Connect
          </span>
          <a
            href={leader.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] text-xs font-semibold border border-white/15 transition-all shadow-sm group-hover:border-sunset/50"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#25D366] group-hover:text-[#002B1B]" />
            <span>Connect</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      )}

    </div>
  );
}

export default function Founder() {
  const founders = siteConfig.founders && siteConfig.founders.length > 0
    ? siteConfig.founders
    : (siteConfig.founder ? [siteConfig.founder] : []);

  const isSingle = founders.length === 1;

  let gridClass = "grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6";
  if (isSingle) {
    gridClass = "max-w-3xl mx-auto";
  } else if (founders.length === 3) {
    gridClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6";
  } else if (founders.length >= 4) {
    gridClass = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6";
  }

  const headingText = isSingle ? "Meet Our Founder" : "Meet Our Leadership";

  return (
    <section id="founder" className="pt-5 pb-8 sm:py-16 lg:py-20 bg-transparent relative overflow-hidden text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal & Staggered Letter Animation */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
          <ScrollReveal direction="top" delay={80}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs sm:text-sm font-semibold mb-3 tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Leadership & Vision</span>
            </div>
          </ScrollReveal>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3 sm:mb-4 break-words">
            <AnimatedText
              text={headingText}
              delay={100}
              stagger={25}
            />
          </h2>

          <ScrollReveal direction="bottom" delay={200}>
            <p className="text-sm sm:text-base lg:text-lg text-warmWhite/80 leading-relaxed px-2 sm:px-0">
              {isSingle
                ? "The visionary leadership dedicated to crafting exceptional travel experiences and ensuring every journey with Flyroot International is seamless."
                : "The visionary minds dedicated to crafting exceptional travel experiences and ensuring every journey with Flyroot International is seamless."}
            </p>
          </ScrollReveal>
        </div>

        {/* Founders Container with Directional Scroll Reveals (Left, Bottom, Right) */}
        <div className={gridClass}>
          {founders.map((leader, index) => {
            const direction = index === 0 ? 'left' : index === 1 ? 'bottom' : 'right';
            return (
              <ScrollReveal
                key={leader.id || index}
                direction={direction}
                delay={index * 120}
                duration={750}
                className="h-full"
              >
                <LeaderCard leader={leader} index={index} />
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
