import React from 'react';
import { ShieldAlert, Sparkles, HelpCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

export default function Policy() {
  const { policy, whatsapp } = siteConfig;

  return (
    <section id="policy" className="py-10 sm:py-16 lg:py-24 bg-transparent relative text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal & Staggered Letter Animation */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <ScrollReveal direction="top" delay={80}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs sm:text-sm font-semibold mb-2.5 tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-sunset" />
              <span>{policy.badge}</span>
            </div>
          </ScrollReveal>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-2.5 sm:mb-4 break-words">
            <AnimatedText
              text={policy.title}
              delay={100}
              stagger={25}
            />
          </h2>

          <ScrollReveal direction="bottom" delay={200}>
            <p className="text-xs sm:text-base lg:text-lg text-warmWhite/80 leading-relaxed px-2 sm:px-0">
              {policy.subtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* Trip Valley Inspired Glass Policy Box with Zoom Scroll Reveal and Button Moving Shine */}
        <div className="max-w-3xl mx-auto">
          <ScrollReveal direction="zoom" delay={180}>
            <div className="relative p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl glass-card border border-white/15 shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Ambient subtle glow inside card */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-sunset/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-forest/20 rounded-full blur-3xl pointer-events-none" />

              {/* Accent Top Gradient Line */}
              <div className="absolute top-0 left-6 right-6 sm:left-8 sm:right-8 h-1 bg-gradient-to-r from-sunset via-[#FFF7F0] to-sunset rounded-full opacity-70" />

              {/* Policy Points List */}
              <ul className="space-y-4 sm:space-y-5 relative z-10 text-xs sm:text-base text-warmWhite/90 leading-relaxed">
                {policy.points.map((pt, idx) => {
                  let content = pt.text;
                  if (pt.highlight && pt.text.includes(pt.highlight)) {
                    const parts = pt.text.split(pt.highlight);
                    content = (
                      <>
                        {parts[0]}
                        <span className="text-sunset font-bold">{pt.highlight}</span>
                        {parts[1]}
                      </>
                    );
                  }

                  return (
                    <li key={idx} className="flex items-start gap-3 sm:gap-4">
                      {/* Glowing Accent Bullet */}
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-sunset shadow-[0_0_8px_rgba(255,211,42,0.8)] shrink-0" />
                      <span className="flex-1 font-normal tracking-wide">
                        {content}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Disclaimer Footer */}
              <div className="mt-6 pt-4 sm:mt-8 sm:pt-6 border-t border-white/10 relative z-10">
                <p className="text-[11px] sm:text-sm text-warmWhite/65 italic leading-relaxed text-center sm:text-left">
                  {policy.disclaimer}
                </p>
              </div>

              {/* Quick Clarification CTA with Button Shine */}
              <div className="mt-4 pt-3.5 sm:mt-6 sm:pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 relative z-10 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-warmWhite/80 text-center sm:text-left">
                  <HelpCircle className="w-3.5 h-3.5 text-sunset shrink-0" />
                  <span>Questions regarding policies or dates?</span>
                </div>

                <a
                  href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
                    "Hello Flyroot International! I have a question regarding your cancellation and refund policy."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] font-semibold text-xs border border-white/15 transition-all shadow-sm"
                >
                  <span>Ask via WhatsApp</span>
                </a>
              </div>

            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}

