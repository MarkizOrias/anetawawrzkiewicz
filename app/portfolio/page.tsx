import type { Metadata } from 'next';
import { GalleryGrid } from '@/components/portfolio/GalleryGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { generateImageGallerySchema } from '@/lib/schema';
import { PORTFOLIO_ITEMS } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Galeria metamorfoz fryzjerskich — koloryzacja, balayage, strzyżenia i stylizacje ślubne. Zobacz efekty pracy Anety W.',
  alternates: { canonical: 'https://www.anetaw-stylistka.pl/portfolio' },
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={generateImageGallerySchema(PORTFOLIO_ITEMS)} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Strona główna', url: '/' },
          { name: 'Portfolio', url: '/portfolio' },
        ]}
      />

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" aria-labelledby="portfolio-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h1
              id="portfolio-heading"
              className="font-serif font-bold text-primary"
              style={{ fontSize: 'var(--font-size-h2)' }}
            >
              Portfolio
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
              Każda fryzura to osobna historia — przeglądaj moje realizacje i
              znajdź inspirację dla siebie.
            </p>
          </div>

          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
