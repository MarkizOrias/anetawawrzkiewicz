'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import type { PortfolioItem } from '@/lib/portfolio-data';

interface LightboxModalProps {
  items: PortfolioItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const TECHNIQUE_LABELS: Record<string, string> = {
  koloryzacja: 'Koloryzacja',
  balayage: 'Balayage',
  'strzyżenie': 'Strzyżenie',
  'ślubne': 'Ślubne',
  'pielęgnacja': 'Pielęgnacja',
};

export function LightboxModal({ items, currentIndex, onClose, onNavigate }: LightboxModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const item = items[currentIndex];

  const goNext = useCallback(() => {
    onNavigate((currentIndex + 1) % items.length);
  }, [currentIndex, items.length, onNavigate]);

  const goPrev = useCallback(() => {
    onNavigate((currentIndex - 1 + items.length) % items.length);
  }, [currentIndex, items.length, onNavigate]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [tabindex]:not([tabindex="-1"])',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose, goNext, goPrev]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  }

  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Zamknij"
        className="absolute right-4 top-4 z-10 inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <button
        type="button"
        onClick={goPrev}
        aria-label="Poprzednie zdjęcie"
        className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:inline-flex"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Następne zdjęcie"
        className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:inline-flex"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      <div className="mx-auto flex max-h-[90dvh] w-full max-w-4xl flex-col items-center px-4 sm:px-12">
        <div className="relative aspect-[4/5] w-full max-w-2xl overflow-hidden rounded-xl sm:aspect-[3/4]">
          <Image
            src={item.imageSrc}
            alt={item.alt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 800px"
            priority
          />
        </div>
        <div className="mt-4 w-full max-w-2xl text-center">
          <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
            {TECHNIQUE_LABELS[item.technique] || item.technique}
          </span>
          <h3 className="mt-2 font-serif text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-1 text-sm text-white/70">{item.description}</p>
          <p className="mt-3 text-xs text-white/40">
            {currentIndex + 1} / {items.length}
          </p>
        </div>
      </div>
    </div>
  );
}
