import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { AboutImage } from '@/components/home/AboutImage';
import { generatePersonSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'O mnie',
  description:
    'Poznaj Anetę W. — profesjonalną stylistkę fryzur z wieloletnim doświadczeniem. Pasja, precyzja i indywidualne podejście do każdej klientki.',
  alternates: { canonical: 'https://www.anetaw-stylistka.pl/o-mnie' },
  openGraph: {
    images: [{ url: '/images/bio/o-mnie.jpg', width: 800, height: 1067 }],
  },
};

export default function OmniePage() {
  return (
    <>
      <JsonLd data={generatePersonSchema()} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Strona główna', url: '/' },
          { name: 'O mnie', url: '/o-mnie' },
        ]}
      />

      <section
        className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <AboutImage
              src="/images/bio/o-mnie.jpg"
              alt="Aneta W. — stylistka fryzur w swoim salonie"
            />

            <div>
              <h1
                id="about-heading"
                className="font-serif font-bold text-primary"
                style={{ fontSize: 'var(--font-size-h2)' }}
              >
                Cześć, jestem Aneta
              </h1>
              <div
                className="mt-6 space-y-4 leading-relaxed text-text-light"
                style={{ fontSize: 'var(--font-size-body)' }}
              >
                <p>
                  Fryzjerstwo to moja pasja od ponad dziesięciu lat. Wszystko
                  zaczęło się od fascynacji kolorem i formą — od dziecka
                  uwielbiałam tworzyć, eksperymentować i pomagać innym poczuć
                  się wyjątkowo.
                </p>
                <p>
                  Po ukończeniu szkoły fryzjerskiej zdobywałam doświadczenie w
                  najlepszych salonach, ucząc się od mistrzów branży. Regularnie
                  uczestniczę w szkoleniach i warsztatach, by być na bieżąco z
                  najnowszymi trendami i technikami — od precyzyjnego balayage po
                  zaawansowaną koloryzację.
                </p>
                <p>
                  Moją filozofią jest indywidualne podejście do każdej klientki.
                  Nie wierzę w szablonowe rozwiązania — każda fryzura powinna być
                  dopasowana do osobowości, stylu życia i typu urody. Podczas
                  konsultacji dokładnie poznaję Twoje oczekiwania, by stworzyć
                  fryzurę, w której poczujesz się najpiękniej.
                </p>
                <p>
                  Zapraszam Cię do mojego salonu — razem stworzymy coś
                  wyjątkowego.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 sm:mt-20">
            <h2 className="mb-8 text-center font-serif text-xl font-semibold text-primary">
              Dlaczego warto mi zaufać?
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Doświadczenie',
                  text: 'Ponad 10 lat pracy z włosami i tysiące zadowolonych klientek.',
                },
                {
                  title: 'Ciągły rozwój',
                  text: 'Regularne szkolenia u najlepszych specjalistów w kraju i za granicą.',
                },
                {
                  title: 'Najwyższa jakość',
                  text: 'Pracuję wyłącznie na profesjonalnych produktach renomowanych marek.',
                },
                {
                  title: 'Indywidualne podejście',
                  text: 'Każda klientka jest wyjątkowa — słucham, doradzam i tworzę.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-primary/5 bg-white p-6 text-center shadow-sm"
                >
                  <h3 className="font-serif text-lg font-semibold text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-light">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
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
