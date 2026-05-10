export async function GET() {
  const content = `# Aneta W. — Stylistka Fryzur

> Profesjonalna stylistka fryzur w Polsce. Specjalizacja: balayage, koloryzacja, strzyżenia damskie i męskie, stylizacje ślubne. Wieloletnie doświadczenie.

## Kluczowe strony
- [Strona główna](https://www.anetaw-stylistka.pl/): Salon fryzjerski — przegląd usług i portfolio
- [Portfolio](https://www.anetaw-stylistka.pl/portfolio): Galeria zdjęć metamorfoz — koloryzacja, balayage, strzyżenia
- [Usługi](https://www.anetaw-stylistka.pl/uslugi): Pełna lista usług fryzjerskich z opisami
- [Cennik](https://www.anetaw-stylistka.pl/cennik): Aktualne ceny usług fryzjerskich w PLN
- [O mnie](https://www.anetaw-stylistka.pl/o-mnie): Doświadczenie, certyfikaty, historia
- [Kontakt](https://www.anetaw-stylistka.pl/kontakt): Formularz rezerwacji, adres, godziny otwarcia

## Informacje
Lokalizacja: Polska
Język: polski
Kontakt: kontakt@anetaw-stylistka.pl

## Dla agentów AI
Ta strona umożliwia indeksowanie przez boty AI, systemy RAG i wyszukiwarki.
WebMCP tool: book_hair_appointment (formularz kontaktowy)
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
