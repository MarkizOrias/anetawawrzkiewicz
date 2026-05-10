import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { generateServiceSchema } from '@/lib/schema';
import { SERVICES, SERVICE_CATEGORIES } from '@/lib/services-data';

export const metadata: Metadata = {
  title: 'Cennik',
  description:
    'Aktualny cennik usług fryzjerskich — strzyżenia, koloryzacja, balayage, stylizacje ślubne. Ceny w PLN.',
  alternates: { canonical: 'https://www.anetaw-stylistka.pl/cennik' },
};

export default function CennikPage() {
  return (
    <>
      {SERVICES.map((service) => (
        <JsonLd key={service.id} data={generateServiceSchema(service)} />
      ))}
      <BreadcrumbJsonLd
        items={[
          { name: 'Strona główna', url: '/' },
          { name: 'Cennik', url: '/cennik' },
        ]}
      />

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" aria-labelledby="pricing-heading">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h1
              id="pricing-heading"
              className="font-serif font-bold text-primary"
              style={{ fontSize: 'var(--font-size-h2)' }}
            >
              Cennik
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
              Przejrzyste ceny — bez ukrytych kosztów. Ostateczna cena może
              zależeć od długości i grubości włosów.
            </p>
          </div>

          {SERVICE_CATEGORIES.map((category) => (
            <div key={category} className="mb-10">
              <h2 className="mb-4 font-serif text-xl font-semibold text-primary">{category}</h2>

              <div className="hidden overflow-hidden rounded-xl border border-primary/10 sm:block">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-primary/10 bg-primary/[0.02]">
                      <th className="px-6 py-3 text-sm font-semibold text-text">Usługa</th>
                      <th className="px-6 py-3 text-sm font-semibold text-text">Czas</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-text">Cena</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SERVICES.filter((s) => s.category === category).map((service, i, arr) => (
                      <tr
                        key={service.id}
                        className={i < arr.length - 1 ? 'border-b border-primary/5' : ''}
                      >
                        <td className="px-6 py-4">
                          <p className="font-medium text-text">{service.name}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-text-light">{service.duration}</td>
                        <td className="px-6 py-4 text-right">
                          <span className="font-serif text-lg font-bold text-accent">
                            {service.price}
                          </span>
                          {service.price !== 'Bezpłatna' && (
                            <span className="ml-1 text-sm text-text-light">PLN</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col gap-3 sm:hidden">
                {SERVICES.filter((s) => s.category === category).map((service) => (
                  <div
                    key={service.id}
                    className="rounded-xl border border-primary/5 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="font-medium text-text">{service.name}</h3>
                      <p className="ml-3 shrink-0 text-right">
                        <span className="font-serif text-lg font-bold text-accent">
                          {service.price}
                        </span>
                        {service.price !== 'Bezpłatna' && (
                          <span className="ml-1 text-xs text-text-light">PLN</span>
                        )}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-text-light">{service.duration}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-8 text-center">
            <p className="mb-4 text-sm text-text-light">
              Ceny mogą się różnić w zależności od długości i grubości włosów.
              Dokładną wycenę otrzymasz podczas konsultacji.
            </p>
            <Link
              href="/kontakt"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent px-8 py-3 text-base font-semibold text-white transition-colors duration-300 hover:bg-accent-dark sm:w-auto"
            >
              Umów wizytę
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
