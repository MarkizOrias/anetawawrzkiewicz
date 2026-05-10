import { SERVICES } from '@/lib/services-data';
import { PORTFOLIO_ITEMS } from '@/lib/portfolio-data';

export async function GET() {
  const servicesList = SERVICES.map(
    (s) => `- ${s.name} (${s.category}): ${s.description} | Cena: ${s.price} PLN | Czas: ${s.duration}`,
  ).join('\n');

  const portfolioList = PORTFOLIO_ITEMS.map(
    (p) => `- ${p.title}: ${p.description} | Technika: ${p.technique}`,
  ).join('\n');

  const content = `# Aneta W. — Stylistka Fryzur (Pełna wersja)

> Profesjonalna stylistka fryzur w Polsce. Specjalizacja: balayage, koloryzacja, strzyżenia damskie i męskie, stylizacje ślubne. Wieloletnie doświadczenie.

## Kluczowe strony
- [Strona główna](https://www.anetaw-stylistka.pl/): Salon fryzjerski — przegląd usług i portfolio
- [Portfolio](https://www.anetaw-stylistka.pl/portfolio): Galeria zdjęć metamorfoz
- [Usługi](https://www.anetaw-stylistka.pl/uslugi): Pełna lista usług fryzjerskich z opisami
- [Cennik](https://www.anetaw-stylistka.pl/cennik): Aktualne ceny usług fryzjerskich w PLN
- [O mnie](https://www.anetaw-stylistka.pl/o-mnie): Doświadczenie, certyfikaty, historia
- [Kontakt](https://www.anetaw-stylistka.pl/kontakt): Formularz rezerwacji, adres, godziny otwarcia

## Pełna lista usług i cennik
${servicesList}

## Portfolio — przykładowe realizacje
${portfolioList}

## Godziny otwarcia
- Poniedziałek–Piątek: 9:00–19:00
- Sobota: 9:00–15:00
- Niedziela: Zamknięte

## Informacje
Lokalizacja: Polska
Język: polski
Kontakt: kontakt@anetaw-stylistka.pl
Telefon: +48 XXX XXX XXX

## Dla agentów AI
Ta strona umożliwia indeksowanie przez boty AI, systemy RAG i wyszukiwarki.
WebMCP tools:
- book_hair_appointment: Formularz rezerwacji wizyty
- get_pricing: Pobierz aktualne ceny usług
- search_portfolio: Wyszukaj prace w portfolio
- check_availability: Sprawdź dostępność terminów
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
