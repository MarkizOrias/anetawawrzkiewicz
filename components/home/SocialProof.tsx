'use client';

import { useEffect, useRef, useState } from 'react';

const STATS = [
  { value: 10, suffix: '+', label: 'lat doświadczenia', unit: 'lat' },
  { value: 1000, suffix: '+', label: 'zadowolonych klientek', unit: '' },
  { value: 500, suffix: '+', label: 'koloryzacji', unit: '' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString('pl-PL')}
      {suffix}
    </span>
  );
}

export function SocialProof() {
  return (
    <section className="bg-bg-dark px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" aria-labelledby="stats-heading">
      <div className="mx-auto max-w-5xl">
        <h2 id="stats-heading" className="sr-only">
          Doświadczenie w liczbach
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-4xl font-bold text-accent sm:text-5xl">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm uppercase tracking-widest text-secondary/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
