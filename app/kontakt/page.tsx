import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactForm } from '@/components/contact/ContactForm';
import { SalonInfo } from '@/components/contact/SalonInfo';
import { JsonLd } from '@/components/seo/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { generateHairSalonSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Umów wizytę u Anety W. — formularz rezerwacji, telefon, adres i godziny otwarcia salonu fryzjerskiego.',
  alternates: { canonical: 'https://www.anetaw-stylistka.pl/kontakt' },
};

export default function KontaktPage() {
  return (
    <>
      <JsonLd data={generateHairSalonSchema()} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Strona główna', url: '/' },
          { name: 'Kontakt', url: '/kontakt' },
        ]}
      />

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h1
              id="contact-heading"
              className="font-serif font-bold text-primary"
              style={{ fontSize: 'var(--font-size-h2)' }}
            >
              Kontakt
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
              Umów wizytę wypełniając formularz lub skontaktuj się bezpośrednio.
              Chętnie odpowiem na wszystkie pytania.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 font-serif text-xl font-semibold text-primary">
                Formularz rezerwacji
              </h2>
              <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-primary/5" />}>
                <ContactForm />
              </Suspense>
            </div>

            <div>
              <SalonInfo />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
