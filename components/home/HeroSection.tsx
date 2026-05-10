'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export function HeroSection() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (imgRef.current) {
            const scrollY = window.scrollY;
            imgRef.current.style.transform = `translate3d(0, ${scrollY * 0.5}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      className="relative flex min-h-dvh items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src="/images/bio/hero.jpg"
        alt="Aneta W. — Stylistka Fryzur"
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-x-0 top-[-15%] h-[130%] w-full object-cover"
        style={{ willChange: 'transform' }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1
          id="hero-heading"
          className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl"
          style={{ fontSize: 'var(--font-size-hero)' }}
        >
          Aneta W.
        </h1>
        <p className="mt-4 text-lg font-light uppercase tracking-widest text-white/90 sm:text-xl lg:text-2xl">
          Profesjonalna Stylistka Fryzur
        </p>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          Twoje włosy, moja pasja. Koloryzacja, strzyżenia i stylizacje ślubne
          na najwyższym poziomie.
        </p>
        <Link
          href="/kontakt"
          className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-accent bg-accent px-8 py-3 text-base font-semibold text-white transition-all duration-300 hover:border-accent-dark hover:bg-accent-dark sm:w-auto"
        >
          Umów wizytę
        </Link>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        aria-hidden="true"
      >
        <svg
          className="h-8 w-8 text-white/60"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
          />
        </svg>
      </div>
    </section>
  );
}
