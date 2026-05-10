import type { Metadata } from 'next';
import { ServiceCard } from '@/components/services/ServiceCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { generateServiceSchema } from '@/lib/schema';
import { SERVICES, SERVICE_CATEGORIES } from '@/lib/services-data';

export const metadata: Metadata = {
  title: 'Usługi',
  description:
    'Pełna oferta usług fryzjerskich — strzyżenia, koloryzacja, balayage, ombre, stylizacje ślubne i regeneracja keratynowa.',
  alternates: { canonical: 'https://www.anetaw-stylistka.pl/uslugi' },
};

export default function UslugiPage() {
  return (
    <>
      {SERVICES.map((service) => (
        <JsonLd key={service.id} data={generateServiceSchema(service)} />
      ))}
      <BreadcrumbJsonLd
        items={[
          { name: 'Strona główna', url: '/' },
          { name: 'Usługi', url: '/uslugi' },
        ]}
      />

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h1
              id="services-heading"
              className="font-serif font-bold text-primary"
              style={{ fontSize: 'var(--font-size-h2)' }}
            >
              Usługi
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
              Kompleksowa oferta usług fryzjerskich — od codziennych strzyżeń po
              wyjątkowe stylizacje ślubne. Każda usługa obejmuje indywidualną
              konsultację.
            </p>
          </div>

          {SERVICE_CATEGORIES.map((category) => (
            <div key={category} className="mb-12">
              <h2 className="mb-6 font-serif text-xl font-semibold text-primary">{category}</h2>
              <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {SERVICES.filter((s) => s.category === category).map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
