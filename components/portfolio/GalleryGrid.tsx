'use client';

import { useState } from 'react';
import { FilterTabs } from './FilterTabs';
import { GalleryCard } from './GalleryCard';
import { LightboxModal } from './LightboxModal';
import { PORTFOLIO_ITEMS } from '@/lib/portfolio-data';

export function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.technique === activeFilter);

  return (
    <>
      <FilterTabs activeFilter={activeFilter} onFilterChange={setActiveFilter} />

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-6">
        {filtered.map((item, idx) => (
          <GalleryCard
            key={item.id}
            item={item}
            onClick={() => setLightboxIndex(idx)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-text-light">
          Brak prac w wybranej kategorii.
        </p>
      )}

      {lightboxIndex !== null && (
        <LightboxModal
          items={filtered}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
