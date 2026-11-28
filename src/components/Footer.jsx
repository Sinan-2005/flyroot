import React from 'react';
import { Compass, Phone, Mail, MapPin, MessageCircle, ArrowUp } from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedinIcon } from './BrandIcons';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const elem = document.querySelector(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-dark text-warmWhite border-t border-white/10 relative overflow-hidden">
      {/* Top Footer Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-sunset via-[#FFF7F0] to-sunset" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-6 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 sm:pb-12 border-b border-white/10">
          
          {/* Brand info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="inline-block focus:outline-none group"
              aria-label="Flyroot International"
            >
              <img
                src={siteConfig.brand.logo}
                alt="Flyroot International – Rooted in Adventure"
                onError={(e) => {
                  if (e.currentTarget.src !== siteConfig.brand.logoBanner) {
                    e.currentTarget.src = siteConfig.brand.logoBanner;
                  }
                }}
                className="h-10 sm:h-12 w-auto max-w-[210px] object-contain group-hover:scale-105 transition-transform duration-300 filter drop-shadow"
              />
            </a>

            <p className="text-xs sm:text-sm text-warmWhite/70 leading-relaxed max-w-sm">
              Flyroot International is a premium travel agency committed to turning your dream journeys into effortless, comfortable, and unforgettable adventures across domestic and international horizons.
            </p>

            <div className="text-xs text-softTeal font-medium pt-1">
              Tagline: <span className="text-white italic">"{siteConfig.brand.tagline}"</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-bold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-warmWhite/75">
              <li>
                <a
                  href="#home"
                  onClick={(e) => scrollToSection(e, '#home')}
                  className="hover:text-sunset transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => scrollToSection(e, '#about')}
                  className="hover:text-sunset transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#destinations"
                  onClick={(e) => scrollToSection(e, '#destinations')}
                  className="hover:text-sunset transition-colors"
                >
                  Destinations
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  onClick={(e) => scrollToSection(e, '#why-us')}
                  className="hover:text-sunset transition-colors"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#founder"
                  onClick={(e) => scrollToSection(e, '#founder')}
                  className="hover:text-sunset transition-colors"
                >
                  Leadership
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => scrollToSection(e, '#gallery')}
                  className="hover:text-sunset transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#policy"
                  onClick={(e) => scrollToSection(e, '#policy')}
                  className="hover:text-sunset transition-colors"
                >
                  Policy
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="hover:text-sunset transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Destinations (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-white mb-4">
              Destinations
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-warmWhite/75">
              {siteConfig.destinations.map((d) => (
                <a
                  key={d.id}
                  href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                    siteConfig.whatsapp.destinationMessage(d.name)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sunset transition-colors truncate"
                >
                  • {d.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-lg font-bold text-white mb-4">
              Get in Touch
            </h4>
            
            <div className="flex items-start gap-3 text-xs sm:text-sm text-warmWhite/75">
              <MapPin className="w-4 h-4 text-sunset shrink-0 mt-0.5" />
              <span>{siteConfig.brand.address}</span>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm text-warmWhite/75">
              <Phone className="w-4 h-4 text-sunset shrink-0" />
              <a href={`tel:${siteConfig.brand.phoneRaw}`} className="hover:text-white">
                {siteConfig.brand.phone}
              </a>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm text-warmWhite/75">
              <Mail className="w-4 h-4 text-sunset shrink-0" />
              <a href={`mailto:${siteConfig.brand.email}`} className="hover:text-white break-all">
                {siteConfig.brand.email}
              </a>
            </div>

            {/* Dedicated Support Lines */}
            <div className="pt-2 border-t border-white/10">
              <span className="block text-[11px] font-semibold text-softTeal uppercase tracking-wider mb-1.5">
                24/7 Support Helplines:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-warmWhite/75">
                {siteConfig.supportNumbers.map((sup) => (
                  <a
                    key={sup.id}
                    href={`tel:${sup.raw}`}
                    className="hover:text-sunset transition-colors"
                  >
                    • {sup.number}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2 text-xs text-warmWhite/50">
              {siteConfig.brand.operatingHours}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warmWhite/60">
          <div>
            Copyright © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[11px] text-warmWhite/40">
              Curated with Care for Discerning Travelers
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs text-warmWhite/80 hover:text-sunset transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
