import React, { useEffect, useRef, useState } from 'react';

/**
 * ScrollReveal - Exact scroll reveal animations matching HTML template:
 * .a.l (left: translateX(-90px) rotate(-5deg))
 * .a.r (right: translateX(90px) rotate(5deg))
 * .a.t (top: translateY(-80px))
 * .a.u (bottom: translateY(90px))
 * .a.z (zoom: scale(.4) rotate(-8deg))
 * .a.f (flip: perspective(800px) rotateX(65deg) translateY(50px))
 * .a.in (visible: opacity: 1, transform: none)
 */
export default function ScrollReveal({
  children,
  direction = 'bottom',
  delay = 0,
  threshold = 0.08,
  className = '',
  as: Component = 'div',
  ...props
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let observer = null;

    const activateIfVisible = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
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
        observer.observe(ref.current);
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

  // Map direction to HTML template classes
  const getDirClass = () => {
    switch (direction) {
      case 'left':
        return 'l';
      case 'right':
        return 'r';
      case 'top':
        return 't';
      case 'zoom':
        return 'z';
      case 'flip':
        return 'f';
      case 'bottom':
      default:
        return 'u';
    }
  };

  const dirClass = getDirClass();

  return (
    <Component
      ref={ref}
      className={`a ${dirClass} ${isVisible ? 'in' : ''} ${className}`}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
