import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Sparkles, Headphones, PhoneCall } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { siteConfig } from '../data/siteConfig';
import AnimatedText from './AnimatedText';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const [selectedTopic, setSelectedTopic] = useState('general');

  const topics = [
    { id: 'general', label: 'General Travel Inquiry', text: 'Hello Flyroot International! I would like to inquire about planning my next travel journey.' },
    { id: 'domestic', label: 'Domestic Getaways (Kashmir, Kerala, Manali)', text: 'Hello Flyroot International! I would like to plan a domestic holiday in India.' },
    { id: 'international', label: 'International Escapes (Dubai, Bali, Maldives)', text: 'Hello Flyroot International! I would like to plan an international vacation.' },
    { id: 'custom', label: 'Custom Family / Group Itinerary', text: 'Hello Flyroot International! I would like to plan a custom group/family travel itinerary.' },
  ];

  const currentTopic = topics.find((t) => t.id === selectedTopic) || topics[0];
  const dynamicWhatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(currentTopic.text)}`;

  return (
    <section id="contact" className="py-10 sm:py-16 lg:py-24 bg-transparent relative text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal & Staggered Letter Animation */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <ScrollReveal direction="top" delay={80}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs sm:text-sm font-semibold mb-2.5 tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Connect With Our Specialists</span>
            </div>
          </ScrollReveal>

          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-2.5 sm:mb-4 break-words">
            <AnimatedText
              text="Let's Plan Your Next Adventure"
              delay={100}
              stagger={24}
            />
          </h2>

          <ScrollReveal direction="bottom" delay={200}>
            <p className="text-xs sm:text-base lg:text-lg text-warmWhite/80 leading-relaxed px-2 sm:px-0">
              Ready to explore? Reach out directly via WhatsApp, call, or email. We are here to make your travel seamless and unforgettable.
            </p>
          </ScrollReveal>
        </div>

        {/* Contact Info + Action Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Direct Contact Details with Scroll Reveal from Left */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3 sm:space-y-4">
            <ScrollReveal direction="left" delay={120} duration={800} className="flex flex-col space-y-3 sm:space-y-4 h-full justify-between">
              {/* Phone Card */}
              <a
                href={`tel:${siteConfig.brand.phoneRaw}`}
                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl glass-card border border-white/14 hover:border-sunset/40 transition-all flex items-start gap-3 sm:gap-4 group shadow-xl"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-sunset/15 text-sunset flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform border border-sunset/20">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-warmWhite/60 block mb-0.5">
                    Call Us Directly
                  </span>
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-white group-hover:text-sunset transition-colors block truncate">
                    {siteConfig.brand.phone}
                  </span>
                  <span className="text-[10px] sm:text-xs text-softTeal mt-0.5 block font-medium">
                    Available Mon - Sat (9 AM - 8 PM IST)
                  </span>
                </div>
              </a>

              {/* WhatsApp Card */}
              <a
                href={dynamicWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl glass-card border border-white/14 hover:border-[#25D366]/50 transition-all flex items-start gap-3 sm:gap-4 group shadow-xl"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform border border-[#25D366]/30">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-[#25D366]/30" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-warmWhite/60 block mb-0.5">
                    WhatsApp Support
                  </span>
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-white group-hover:text-[#25D366] transition-colors block truncate">
                    {siteConfig.brand.phone}
                  </span>
                  <span className="text-[10px] sm:text-xs text-softTeal mt-0.5 block font-medium">
                    Instant response & itinerary discussion
                  </span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl glass-card border border-white/14 hover:border-white/30 transition-all flex items-start gap-3 sm:gap-4 group shadow-xl"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform border border-white/15">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-sunset" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-warmWhite/60 block mb-0.5">
                    Official Email
                  </span>
                  <span className="text-xs sm:text-sm lg:text-base font-bold text-white group-hover:text-sunset transition-colors block break-all">
                    {siteConfig.brand.email}
                  </span>
                  <span className="text-[10px] sm:text-xs text-warmWhite/60 mt-0.5 block">
                    For formal itineraries and reservations
                  </span>
                </div>
              </a>

              {/* Address Card */}
              <div className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl glass-card border border-white/14 flex items-start gap-3 sm:gap-4 shadow-xl">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white/10 text-sunset flex items-center justify-center shrink-0 border border-white/15">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-sunset" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-warmWhite/60 block mb-0.5">
                    Agency Location
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-warmWhite/90 leading-relaxed">
                    {siteConfig.brand.address}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <a
                      href={siteConfig.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sunset hover:text-sunset-hover"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>Follow on Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: High-conversion Trip Valley style Inquiry Box with Scroll Reveal from Right */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <ScrollReveal direction="right" delay={160} duration={800} className="h-full">
              <div className="p-4 sm:p-7 lg:p-9 rounded-2xl sm:rounded-3xl glass-card text-white shadow-2xl relative overflow-hidden border border-white/15 h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sunset/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-softTeal/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#FFD32A] block mb-1.5">
                    Instant WhatsApp Connection
                  </span>
                  <h3 className="font-serif text-lg sm:text-2xl lg:text-3xl font-bold text-warmWhite mb-1.5 sm:mb-2">
                    How Can We Help You Today?
                  </h3>
                  <p className="text-xs sm:text-sm text-warmWhite/80 mb-4 sm:mb-6 leading-relaxed">
                    Select your travel interest below and connect with our trip designers on WhatsApp with a single tap.
                  </p>

                  {/* Topic selector options */}
                  <div className="space-y-2 sm:space-y-2.5 mb-4 sm:mb-6">
                    {topics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTopic(t.id)}
                        className={`w-full text-left p-2.5 sm:p-3.5 rounded-xl border text-xs sm:text-sm transition-all duration-200 flex items-center justify-between gap-3 ${
                          selectedTopic === t.id
                            ? 'bg-white/15 border-sunset text-warmWhite font-semibold shadow-inner'
                            : 'bg-white/5 border-white/10 text-warmWhite/75 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="min-w-0 flex-1">{t.label}</span>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            selectedTopic === t.id ? 'border-sunset bg-sunset' : 'border-white/40'
                          }`}
                        >
                          {selectedTopic === t.id && <span className="w-1.5 h-1.5 rounded-full bg-[#002B1B]" />}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Message Preview */}
                  <div className="p-3 sm:p-3.5 rounded-xl glass-subtle border border-white/10 text-xs text-warmWhite/80 mb-4 sm:mb-6">
                    <span className="text-[10px] uppercase tracking-wider text-softTeal block mb-0.5 font-semibold">
                      Prefilled WhatsApp Message:
                    </span>
                    <p className="italic">"{currentTopic.text}"</p>
                  </div>
                </div>

                {/* The Two Action Buttons */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 pt-3.5 border-t border-white/15">
                  <a
                    href={`tel:${siteConfig.brand.phoneRaw}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 transition-all text-center"
                  >
                    <Phone className="w-3.5 h-3.5 text-sunset shrink-0" />
                    <span>Contact Us</span>
                  </a>

                  <a
                    href={dynamicWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-sunset hover:bg-sunset-hover text-[#002B1B] font-bold text-xs sm:text-sm shadow-lg shadow-sunset/35 hover:shadow-glow hover:scale-[1.02] transition-all text-center tracking-wide"
                  >
                    <MessageCircle className="w-4 h-4 fill-[#002B1B] text-[#002B1B] shrink-0" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* Dedicated 24/7 Support Team Helplines with Scroll Reveal & Staggered Letter Animation */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-10 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7">
            <ScrollReveal direction="top" delay={80}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset/15 border border-sunset/30 text-sunset text-xs font-semibold mb-2 tracking-wide uppercase">
                <Headphones className="w-3.5 h-3.5 text-sunset" />
                <span>Dedicated Support Team</span>
              </div>
            </ScrollReveal>

            <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-white break-words">
              <AnimatedText
                text="24/7 Customer Support Helplines"
                delay={100}
                stagger={24}
              />
            </h3>

            <ScrollReveal direction="bottom" delay={200}>
              <p className="text-xs sm:text-sm text-warmWhite/75 mt-1 px-2 sm:px-0">
                Have an urgent itinerary update, flight query, or on-trip question? Reach any of our dedicated support executives directly:
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4.5">
            {siteConfig.supportNumbers.map((sup, idx) => (
              <ScrollReveal
                key={sup.id}
                direction="bottom"
                delay={idx * 80}
                duration={700}
                className="h-full"
              >
                <div
                  className="p-3 sm:p-4.5 rounded-xl sm:rounded-2xl glass-card border border-white/14 transition-all duration-300 flex flex-col justify-between group hover:border-sunset/40 shadow-xl h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1.5 sm:mb-2.5">
                      <span className="text-[10px] sm:text-[11px] font-bold text-warmWhite/75 uppercase tracking-wider">
                        <span className="hidden sm:inline">{sup.label}</span>
                        <span className="sm:hidden inline">Helpline {sup.id}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[9px] text-emerald-400 font-medium shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="hidden xs:inline">24/7</span>
                      </span>
                    </div>

                    <a
                      href={`tel:${sup.raw}`}
                      className="font-sans text-[12px] xs:text-sm sm:text-base lg:text-lg font-bold text-white mb-2 sm:mb-3.5 group-hover:text-sunset transition-colors block truncate tracking-wide"
                    >
                      {sup.number}
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-2 sm:pt-2.5 border-t border-white/10">
                    <a
                      href={`tel:${sup.raw}`}
                      className="inline-flex items-center justify-center gap-1 py-1.5 px-1 sm:px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] sm:text-xs font-semibold transition-colors border border-white/10 active:scale-95 whitespace-nowrap"
                      aria-label={`Call ${sup.number}`}
                    >
                      <PhoneCall className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sunset shrink-0" />
                      <span>Call</span>
                    </a>

                    <a
                      href={`https://wa.me/${sup.raw}?text=${encodeURIComponent(
                        "Hello Flyroot Support! I need assistance with my travel inquiry."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 py-1.5 px-1 sm:px-2.5 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-white text-[10px] sm:text-xs font-semibold transition-colors border border-[#25D366]/30 active:scale-95 whitespace-nowrap"
                      aria-label={`WhatsApp ${sup.number}`}
                    >
                      <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      <span className="hidden sm:inline">WhatsApp</span>
                      <span className="sm:hidden inline">Chat</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
