import Image from 'next/image';
import type { PortfolioItem } from '@/lib/portfolio-data';

interface GalleryCardProps {
  item: PortfolioItem;
  onClick: () => void;
}

const TECHNIQUE_LABELS: Record<string, string> = {
  koloryzacja: 'Koloryzacja',
  balayage: 'Balayage',
  'strzyżenie': 'Strzyżenie',
  'ślubne': 'Ślubne',
  'pielęgnacja': 'Pielęgnacja',
};

export function GalleryCard({ item, onClick }: GalleryCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-primary/5 text-left"
      aria-label={`Zobacz: ${item.title}`}
    >
      <Image
        src={item.imageSrc}
        alt={item.alt}
        fill
        className="object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        quality={80}
      />

      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm [@media(hover:hover)]:opacity-100 sm:opacity-100">
        {TECHNIQUE_LABELS[item.technique] || item.technique}
      </span>

      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100">
        <div className="p-4">
          <p className="font-serif text-lg font-semibold text-white">{item.title}</p>
          <p className="mt-1 text-sm text-white/80">Zobacz więcej</p>
        </div>
      </div>
    </button>
  );
}
