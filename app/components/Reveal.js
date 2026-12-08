"use client";

import { useEffect, useRef, useState } from 'react';

// Fa comparire il contenuto con una dolce animazione quando entra nello schermo.
// Senza JavaScript (o con "riduci animazioni") il contenuto resta sempre visibile.
export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [state, setState] = useState('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Solo gli elementi sotto la piega vengono nascosti e poi rivelati
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setState('hidden');

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown');
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stateClass =
    state === 'hidden' ? 'reveal-hidden' : state === 'shown' ? 'reveal-shown' : '';

  return (
    <Tag
      ref={ref}
      className={`${stateClass} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
