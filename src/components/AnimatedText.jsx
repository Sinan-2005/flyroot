import React, { useEffect, useRef, useState } from 'react';

/**
 * AnimatedText - Exact letter stagger, rotation, and trajectory animation from HTML template
 * Splits words into .wd and letters into .ch with CSS variables:
 * --x: [-60, 0, 60, 0][k]px
 * --y: [0, -70, 0, 60][k]px
 * --r: (k * 20 - 30)deg
 * --i: letter index (1-based)
 * Triggered by .in class with cubic-bezier(.16, 1, .3, 1)
 */
export default function AnimatedText({
  text,
  className = '',
  as: Component = 'span',
  delay = 0,
  stagger = 28,
  threshold = 0.08,
  highlightWords = [],
  highlightClass = 'text-sunset font-bold',
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let observer = null;

    const activateIfVisible = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        setIsVisible(true);
        if (observer) observer.disconnect();
      } else if (!observer) {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible(true);
              observer.disconnect();
            }
          },
          { threshold }
        );
        observer.observe(containerRef.current);
      }
    };

    const isPreloaderActive = () => {
      if (typeof window === 'undefined') return false;
      if (window.__flyrootEntered) return false;
      const loadEl = document.getElementById('load');
      const hasLock = document.body && document.body.classList.contains('lock');
      return !!(hasLock || (loadEl && !loadEl.classList.contains('done')));
    };

    if (!isPreloaderActive()) {
      activateIfVisible();
    }

    const handleEntered = () => {
      requestAnimationFrame(() => {
        activateIfVisible();
      });
    };

    window.addEventListener('entered', handleEntered);

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('entered', handleEntered);
    };
  }, [threshold]);

  if (!text) return null;

  // Split lines if text contains \n
  const lines = String(text).split('\n');
  let globalCharIndex = 0;

  const xOffsets = [-60, 0, 60, 0];
  const yOffsets = [0, -70, 0, 60];

  return (
    <Component
      ref={containerRef}
      className={`${className} inline-block ${isVisible ? 'in' : ''}`}
      aria-label={String(text).replace(/\n/g, ' ')}
    >
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');

        return (
          <React.Fragment key={lineIdx}>
            {words.map((word, wordIdx) => {
              if (!word) return null;

              const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
              const isHighlight = highlightWords.some(
                (hw) => hw.toLowerCase() === cleanWord
              );

              return (
                <React.Fragment key={wordIdx}>
                  <span className={`wd ${isHighlight ? highlightClass : ''}`}>
                    {word.split('').map((char, charIdx) => {
                      const currentIdx = globalCharIndex++;
                      const k = currentIdx % 4;
                      const x = xOffsets[k];
                      const y = yOffsets[k];
                      const r = k * 20 - 30;
                      const animDelay = delay + currentIdx * stagger;

                      return (
                        <span
                          key={charIdx}
                          className="ch"
                          style={{
                            '--i': currentIdx + 1,
                            '--x': `${x}px`,
                            '--y': `${y}px`,
                            '--r': `${r}deg`,
                            animationDelay: `${animDelay}ms`,
                          }}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </span>
                  {wordIdx < words.length - 1 && ' '}
                </React.Fragment>
              );
            })}
            {lineIdx < lines.length - 1 && <br className="inline" />}
          </React.Fragment>
        );
      })}
    </Component>
  );
}
