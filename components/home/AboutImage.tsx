'use client';

import { useEffect, useRef } from 'react';

interface AboutImageProps {
  src: string;
  alt: string;
}

export function AboutImage({ src, alt }: AboutImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!containerRef.current || !imgRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          if (rect.top < windowHeight && rect.bottom > 0) {
            const progress =
              (windowHeight - rect.top) / (windowHeight + rect.height);
            const yOffset = (progress - 0.5) * 80;
            imgRef.current.style.transform = `translate3d(0, ${yOffset}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[3/4] overflow-hidden rounded-2xl"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        decoding="async"
        className="pointer-events-none absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover"
        style={{ willChange: 'transform' }}
      />
    </div>
  );
}
