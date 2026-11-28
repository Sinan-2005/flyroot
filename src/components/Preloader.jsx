import React, { useState, useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function Preloader() {
  const [isGo, setIsGo] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Lock scrolling while preloader is active
    document.body.classList.add('lock');
    document.body.style.overflow = 'hidden';

    // Function to complete preloader and trigger page animations
    const enter = () => {
      if (window.__flyrootEntered) return;
      window.__flyrootEntered = true;
      setIsDone(true);
      document.body.classList.remove('lock');
      document.body.style.overflow = '';
      window.dispatchEvent(new Event('entered'));
    };

    // Trigger .go on next animation frames matching HTML template
    const rafId1 = requestAnimationFrame(() => {
      const rafId2 = requestAnimationFrame(() => {
        setIsGo(true);
      });
      return () => cancelAnimationFrame(rafId2);
    });

    // 3.15s exact duration matching HTML template
    const enterTimer = setTimeout(enter, 3150);

    // Completely unmount after 0.8s fade out
    const unmountTimer = setTimeout(() => {
      setShouldRender(false);
    }, 4000);

    return () => {
      cancelAnimationFrame(rafId1);
      clearTimeout(enterTimer);
      clearTimeout(unmountTimer);
      document.body.classList.remove('lock');
      document.body.style.overflow = '';
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      id="load"
      className={`${isGo ? 'go' : ''} ${isDone ? 'done' : ''}`}
      aria-label="Loading Flyroot International"
      onClick={() => {
        if (!isDone) {
          window.__flyrootEntered = true;
          setIsDone(true);
          document.body.classList.remove('lock');
          document.body.style.overflow = '';
          window.dispatchEvent(new Event('entered'));
        }
      }}
    >
      <img
        src={siteConfig.brand.logo}
        alt="Flyroot - Rooted in Adventure"
        onError={(e) => {
          if (e.currentTarget.src !== siteConfig.brand.logoBanner) {
            e.currentTarget.src = siteConfig.brand.logoBanner;
          }
        }}
      />
      <i aria-hidden="true" />
    </div>
  );
}
