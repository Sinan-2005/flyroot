import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowUp } from 'lucide-react';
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
      {/* Top Footer Subtle Gradient Line */}
      <div className="h-0.5 bg-gradient-to-r from-sunset via-[#FFF7F0] to-sunset opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9 pb-5 sm:pb-6">
        {/* Main 4-Column Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-7 lg:gap-8 pb-6 sm:pb-7 border-b border-white/10">
          
          {/* Column 1: Brand Info & Social Media (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <a
                href="#home"
                onClick={(e) => scrollToSection(e, '#home')}
                className="inline-block focus:outline-none group mb-2"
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
                  className="h-8 sm:h-9 w-auto max-w-[190px] object-contain group-hover:scale-105 transition-transform duration-300 filter drop-shadow"
                />
              </a>

              <p className="text-xs text-warmWhite/70 leading-relaxed max-w-sm mb-2.5">
                Flyroot International is a premium travel agency committed to turning your dream journeys into effortless, comfortable, and unforgettable adventures across domestic and international horizons.
              </p>

              <div className="text-[11px] sm:text-xs text-softTeal font-medium">
                Tagline: <span className="text-sunset italic">"{siteConfig.brand.tagline}"</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-3">
              <a
                href={siteConfig.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] flex items-center justify-center transition-all hover:scale-110 shadow-sm"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] flex items-center justify-center transition-all hover:scale-110 shadow-sm"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] flex items-center justify-center transition-all hover:scale-110 shadow-sm"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-sunset text-warmWhite hover:text-[#002B1B] flex items-center justify-center transition-all hover:scale-110 shadow-sm"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base font-bold text-white mb-2.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sunset" />
              <span>Quick Links</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-warmWhite/75">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About Us', href: '#about' },
                { name: 'Destinations', href: '#destinations' },
                { name: 'Why Choose Us', href: '#why-us' },
                { name: 'Leadership', href: '#founder' },
                { name: 'Gallery', href: '#gallery' },
                { name: 'Policy', href: '#policy' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="hover:text-sunset transition-colors flex items-center gap-1.5 group py-0.5"
                  >
                    <span className="text-sunset/40 group-hover:text-sunset text-[10px] transition-colors">›</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Destinations in Balanced Two Subcolumns (3 cols) */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="font-serif text-base font-bold text-white flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sunset" />
                <span>Destinations</span>
              </h4>
              <span className="text-[10px] text-warmWhite/50 uppercase tracking-wider font-sans">
                {siteConfig.destinations.length} Places
              </span>
            </div>

            {/* Scrollable compact 2-subcolumn destination list */}
            <div className="max-h-[195px] overflow-y-auto pr-1.5 custom-scrollbar">
              <div className="grid grid-cols-2 gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-warmWhite/75">
                {siteConfig.destinations.map((d) => (
                  <a
                    key={d.id}
                    href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                      siteConfig.whatsapp.destinationMessage(d.name)
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sunset transition-colors truncate flex items-center gap-1.5 py-0.5 group"
                    title={d.name}
                  >
                    <span className="w-1 h-1 rounded-full bg-sunset/60 group-hover:bg-sunset shrink-0 transition-colors" />
                    <span className="truncate">{d.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 4: Get in Touch & 24/7 Helplines (3 cols) */}
          <div className="lg:col-span-3 space-y-2">
            <h4 className="font-serif text-base font-bold text-white mb-2.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sunset" />
              <span>Get in Touch</span>
            </h4>
            
            <div className="flex items-start gap-2.5 text-xs text-warmWhite/75">
              <MapPin className="w-3.5 h-3.5 text-sunset shrink-0 mt-0.5" />
              <span className="leading-snug text-[11px] sm:text-xs">{siteConfig.brand.address}</span>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-warmWhite/75">
              <Phone className="w-3.5 h-3.5 text-sunset shrink-0" />
              <a href={`tel:${siteConfig.brand.phoneRaw}`} className="hover:text-sunset transition-colors text-[11px] sm:text-xs">
                {siteConfig.brand.phone}
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-warmWhite/75">
              <Mail className="w-3.5 h-3.5 text-sunset shrink-0" />
              <a href={`mailto:${siteConfig.brand.email}`} className="hover:text-sunset transition-colors break-all text-[11px] sm:text-xs">
                {siteConfig.brand.email}
              </a>
            </div>

            {/* Dedicated 24/7 Support Lines */}
            <div className="pt-2 border-t border-white/10">
              <span className="block text-[10px] font-semibold text-softTeal uppercase tracking-wider mb-1">
                24/7 Support Helplines:
              </span>
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[11px] text-warmWhite/75">
                {siteConfig.supportNumbers.map((sup) => (
                  <a
                    key={sup.id}
                    href={`tel:${sup.raw}`}
                    className="hover:text-sunset transition-colors truncate flex items-center gap-1 py-0.5"
                  >
                    <span className="text-sunset/60">•</span>
                    <span className="truncate">{sup.number}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-0.5 text-[10px] text-warmWhite/50">
              {siteConfig.brand.operatingHours}
            </div>
          </div>

        </div>

        {/* Bottom bar: Copyright & Back to Top */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] sm:text-xs text-warmWhite/60">
          <div>
            Copyright © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="text-[10px] sm:text-[11px] text-warmWhite/40">
              Curated with Care for Discerning Travelers
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[11px] sm:text-xs text-warmWhite/80 hover:text-sunset transition-colors focus:outline-none"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
