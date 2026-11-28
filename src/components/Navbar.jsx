import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section detection
      const sectionIds = ['home', 'about', 'destinations', 'why-us', 'founder', 'gallery', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock effect when mobile navigation is open, with precise scroll restoration
  useEffect(() => {
    if (mobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    } else {
      const scrollY = document.body.style.top;
      if (scrollY) {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    }

    return () => {
      const scrollY = document.body.style.top;
      if (scrollY) {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on desktop viewport resize or Escape key
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Destinations', href: '#destinations', id: 'destinations' },
    { name: 'Why Choose Us', href: '#why-us', id: 'why-us' },
    { name: 'Founders', href: '#founder', id: 'founder' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');

    if (mobileMenuOpen) {
      setMobileMenuOpen(false);

      // Release body lock immediately before triggering smooth scroll to target
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }

      requestAnimationFrame(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`;

  return (
    <>
      {/* Primary Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass-nav-scrolled py-2.5 sm:py-3.5' : 'glass-nav-top py-3 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo Section */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sunset rounded-lg shrink-0"
              aria-label="Flyroot International Home"
            >
              <img
                src={siteConfig.brand.logo}
                alt="Flyroot International – Rooted in Adventure"
                onError={(e) => {
                  if (e.currentTarget.src !== siteConfig.brand.logoBanner) {
                    e.currentTarget.src = siteConfig.brand.logoBanner;
                  }
                }}
                className="h-8 xs:h-9 sm:h-11 w-auto max-w-[140px] xs:max-w-[175px] sm:max-w-[210px] object-contain group-hover:scale-105 transition-transform duration-300 filter drop-shadow"
              />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-sm font-medium transition-colors duration-200 relative group py-1 tracking-wide ${
                      isActive ? 'text-sunset font-semibold' : 'text-warmWhite/90 hover:text-sunset'
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-sunset rounded-full transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right Action Elements (Desktop) */}
            <div className="hidden sm:flex items-center gap-3 lg:gap-4">
              <a
                href={`tel:${siteConfig.brand.phoneRaw}`}
                className="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-xs font-semibold text-warmWhite border border-white/15 transition-all shadow-sm"
              >
                <div className="w-5 h-5 rounded-full bg-softTeal/25 flex items-center justify-center text-softTeal">
                  <Phone className="w-3 h-3" />
                </div>
                <span>{siteConfig.brand.phone}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-sunset hover:bg-sunset-hover text-[#002B1B] text-xs sm:text-sm font-bold shadow-md shadow-sunset/30 hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 tracking-wide"
              >
                <MessageCircle className="w-4 h-4 fill-[#002B1B] text-[#002B1B]" />
                <span>Let's Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile / Tablet Menu Toggle Buttons (Visible below lg breakpoint) */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-2.5 rounded-xl bg-sunset text-[#002B1B] shadow-sm active:scale-95 transition-transform"
                aria-label="WhatsApp Us"
              >
                <MessageCircle className="w-4 h-4 fill-[#002B1B] text-[#002B1B]" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 sm:p-2.5 rounded-xl text-warmWhite hover:text-white bg-white/10 focus:outline-none active:scale-95 transition-transform"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Full-Viewport Fixed Mobile & Tablet Navigation Menu (Fixed at top 0, 100% opaque, high z-index) */}
      <div
        id="mobile-navigation-menu"
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden fixed inset-0 top-0 left-0 right-0 bottom-0 z-[70] h-screen h-[100dvh] max-h-[100dvh] w-full flex flex-col bg-[#002B1B] bg-gradient-to-b from-[#003B25] via-[#002B1B] to-[#001D12] text-warmWhite transition-all duration-300 ease-in-out ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0 visible'
            : 'opacity-0 pointer-events-none -translate-y-2 invisible'
        }`}
      >
        {/* Top Header Bar inside Mobile Menu (Exact match to main navbar layout & alignment) */}
        <div className="shrink-0 px-4 sm:px-6 py-3 sm:py-3.5 border-b border-white/10 bg-[#002B1B]/95 shadow-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sunset rounded-lg shrink-0"
              aria-label="Flyroot International Home"
            >
              <img
                src={siteConfig.brand.logo}
                alt="Flyroot International – Rooted in Adventure"
                onError={(e) => {
                  if (e.currentTarget.src !== siteConfig.brand.logoBanner) {
                    e.currentTarget.src = siteConfig.brand.logoBanner;
                  }
                }}
                className="h-8 xs:h-9 sm:h-11 w-auto max-w-[140px] xs:max-w-[175px] sm:max-w-[210px] object-contain filter drop-shadow"
              />
            </a>

            {/* Mobile Header Actions: WhatsApp + Close Button */}
            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-2.5 rounded-xl bg-sunset text-[#002B1B] shadow-sm active:scale-95 transition-transform"
                aria-label="WhatsApp Us"
              >
                <MessageCircle className="w-4 h-4 fill-[#002B1B] text-[#002B1B]" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 sm:p-2.5 rounded-xl text-warmWhite hover:text-white bg-white/10 focus:outline-none active:scale-95 transition-transform"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 overscroll-contain">
          <nav className="flex flex-col space-y-3.5 max-w-lg mx-auto">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-base font-medium border-b border-white/10 pb-3 flex items-center justify-between transition-colors ${
                    isActive ? 'text-sunset font-semibold' : 'text-warmWhite/90 hover:text-sunset'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className={`text-xs ${isActive ? 'text-sunset' : 'text-softTeal'}`}>→</span>
                </a>
              );
            })}

            {/* Mobile Contact & Action CTAs */}
            <div className="pt-4 flex flex-col gap-3.5 pb-8">
              <a
                href={`tel:${siteConfig.brand.phoneRaw}`}
                className="flex items-center gap-3 text-sm font-medium text-warmWhite/90 hover:text-white py-1.5 px-1 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sunset shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{siteConfig.brand.phone}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-sunset hover:bg-sunset-hover text-[#002B1B] text-sm font-bold shadow-md shadow-sunset/30 active:scale-98 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-[#002B1B] text-[#002B1B]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
