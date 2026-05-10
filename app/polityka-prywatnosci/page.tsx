import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Polityka prywatności',
  description: 'Polityka prywatności i ochrona danych osobowych (RODO) — salon fryzjerski Aneta W.',
  alternates: { canonical: 'https://www.anetaw-stylistka.pl/polityka-prywatnosci' },
};

export default function PolitykaPrywatnosciPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Polityka prywatności',
          description: 'Polityka prywatności i ochrona danych osobowych (RODO)',
          publisher: {
            '@type': 'HairSalon',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
          },
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Strona główna', url: '/' },
          { name: 'Polityka prywatności', url: '/polityka-prywatnosci' },
        ]}
      />

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" aria-labelledby="privacy-heading">
        <div className="mx-auto max-w-3xl">
          <h1
            id="privacy-heading"
            className="font-serif font-bold text-primary"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Polityka prywatności
          </h1>

          <div className="mt-8 space-y-8 leading-relaxed text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
            <div>
              <h2 className="mb-3 font-serif text-lg font-semibold text-text">
                1. Administrator danych osobowych
              </h2>
              <p>
                Administratorem Twoich danych osobowych jest Aneta W. prowadząca
                działalność pod nazwą &quot;{SITE_CONFIG.name}&quot; z siedzibą
                pod adresem: {SITE_CONFIG.address.street},{' '}
                {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.city}.
              </p>
              <p className="mt-2">
                Kontakt w sprawie ochrony danych: {SITE_CONFIG.email}
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-lg font-semibold text-text">
                2. Jakie dane zbieramy
              </h2>
              <p>Zbieramy wyłącznie dane przekazane dobrowolnie przez formularz kontaktowy:</p>
              <ul className="ml-6 mt-2 list-disc space-y-1">
                <li>Imię i nazwisko</li>
                <li>Adres e-mail</li>
                <li>Numer telefonu (opcjonalnie)</li>
                <li>Wybrana usługa</li>
                <li>Preferowana data wizyty</li>
                <li>Treść wiadomości</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-lg font-semibold text-text">
                3. Cel przetwarzania danych
              </h2>
              <p>Twoje dane przetwarzamy wyłącznie w celu:</p>
              <ul className="ml-6 mt-2 list-disc space-y-1">
                <li>Realizacji Twojego zapytania i umówienia wizyty</li>
                <li>Kontaktu zwrotnego w sprawie rezerwacji</li>
                <li>Obsługi klientów salonu</li>
              </ul>
              <p className="mt-2">
                Podstawą prawną przetwarzania jest art. 6 ust. 1 lit. a RODO
                (zgoda osoby, której dane dotyczą) oraz art. 6 ust. 1 lit. b
                (wykonanie umowy / podjęcie działań na żądanie osoby przed
                zawarciem umowy).
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-lg font-semibold text-text">
                4. Podmioty przetwarzające
              </h2>
              <p>
                Dane z formularza kontaktowego są przekazywane do Web3Forms
                (web3forms.com) — usługi pośredniczącej w dostarczaniu wiadomości
                e-mail. Web3Forms przetwarza dane wyłącznie w celu dostarczenia
                Twojej wiadomości do administratora.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-lg font-semibold text-text">
                5. Okres przechowywania danych
              </h2>
              <p>
                Dane osobowe przechowujemy przez okres niezbędny do realizacji
                celu, w którym zostały zebrane — nie dłużej niż 12 miesięcy od
                ostatniego kontaktu, chyba że dalsze przechowywanie jest
                wymagane przepisami prawa.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-lg font-semibold text-text">
                6. Twoje prawa
              </h2>
              <p>Zgodnie z RODO przysługuje Ci prawo do:</p>
              <ul className="ml-6 mt-2 list-disc space-y-1">
                <li>Dostępu do swoich danych osobowych</li>
                <li>Sprostowania (poprawienia) danych</li>
                <li>Usunięcia danych (&quot;prawo do bycia zapomnianym&quot;)</li>
                <li>Ograniczenia przetwarzania</li>
                <li>Przenoszenia danych</li>
                <li>Wniesienia sprzeciwu wobec przetwarzania</li>
                <li>Cofnięcia zgody w dowolnym momencie</li>
              </ul>
              <p className="mt-2">
                W celu skorzystania z powyższych praw prosimy o kontakt pod
                adresem: {SITE_CONFIG.email}
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-lg font-semibold text-text">
                7. Pliki cookies
              </h2>
              <p>
                Ta strona internetowa nie wykorzystuje plików cookies do celów
                marketingowych ani analitycznych. Pliki cookies techniczne mogą
                być wykorzystywane wyłącznie do zapewnienia prawidłowego
                działania strony.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-lg font-semibold text-text">
                8. Prawo do skargi
              </h2>
              <p>
                Jeśli uważasz, że Twoje dane osobowe są przetwarzane niezgodnie
                z prawem, masz prawo wnieść skargę do Prezesa Urzędu Ochrony
                Danych Osobowych (PUODO), ul. Stawki 2, 00-193 Warszawa.
              </p>
            </div>

            <p className="pt-4 text-sm text-text-light/60">
              Ostatnia aktualizacja: maj 2026
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
