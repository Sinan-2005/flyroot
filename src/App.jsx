import React, { useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Destinations from './components/Destinations';
import Founder from './components/Founder';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Policy from './components/Policy';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackgroundSlideshow from './components/BackgroundSlideshow';

export default function App() {
  // Top scroll progress indicator matching HTML template #bar
  useEffect(() => {
    const handleScroll = () => {
      const bar = document.getElementById('bar');
      if (!bar) return;
      const max = document.body.scrollHeight - window.innerHeight;
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col font-sans selection:bg-sunset selection:text-white relative overflow-x-hidden w-full max-w-full">
      {/* Top Scroll Indicator Bar from HTML Template */}
      <div id="bar" aria-hidden="true" />

      {/* Full-Screen Preloader Animation with Logo Fade-in & Progress Bar */}
      <Preloader />

      {/* Trip Valley Full-Screen Cinematic Background Image Slideshow Layer */}
      <BackgroundSlideshow />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections with Transparent Glass Cards */}
      <main className="flex-grow relative z-10 bg-transparent w-full max-w-full overflow-x-hidden">
        <Hero />
        <About />
        <Destinations />
        <Founder />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Policy />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp and Scroll Top */}
      <FloatingWhatsApp />
    </div>
  );
}
