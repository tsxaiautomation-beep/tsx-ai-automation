import React, { useRef, useState, useEffect } from 'react';

/**
 * Progressive, SSR-safe scroll-reveal wrapper.
 * Renders completely visible on server / initial HTML for search bots, then
 * smoothly triggers GPU fade + lift when scrolled into view on the client.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState('initial'); // initial | hidden | visible

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('visible');
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setPhase('visible');
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setPhase('visible');
      return;
    }

    setPhase('hidden');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPhase('visible');
            observer.disconnect();
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stateClass = phase === 'hidden' ? 'htm-reveal-hidden' : 'htm-reveal-visible';

  return (
    <div
      ref={ref}
      className={`htm-reveal ${stateClass} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
