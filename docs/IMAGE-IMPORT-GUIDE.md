# Przewodnik importu zdjęć / Image Import Guide

## Źródło zdjęć / Photo Source

Link do Google Drive:
https://drive.google.com/drive/folders/1CtSyBva2ZXazA3JaZRu7sRRQSGDO_oUM?usp=share_link

---

## Zdjęcia osobiste (folder "Aneta wlasne")

**Gdzie kopiować:** `/public/images/bio/`

| Plik źródłowy | Nazwa docelowa | Zastosowanie |
|---|---|---|
| Zdjęcie portretowe | `hero.jpg` | Tło sekcji hero na stronie głównej |
| Zdjęcie do "O mnie" | `o-mnie.jpg` | Sekcja "O mnie" |
| Zdjęcie do cennika | `cennik.jpg` | Strona cennika (opcjonalnie) |
| Zdjęcie kontaktowe | `kontakt.jpg` | Strona kontaktu (opcjonalnie) |

## Zdjęcia fryzur (folder "fryzury")

**Gdzie kopiować:** `/public/images/portfolio/`

Zdjęcia powinny być nazwane zgodnie ze slugami w pliku `lib/portfolio-data.ts`:

| Nazwa docelowa | Opis |
|---|---|
| `balayage-naturalny-blond.jpg` | Balayage — naturalny blond |
| `koloryzacja-miedz.jpg` | Koloryzacja — intensywna miedź |
| `strzyzenie-bob.jpg` | Strzyżenie — klasyczny bob |
| `balayage-karmelowy.jpg` | Balayage — karmelowy brąz |
| `koloryzacja-platynowy-blond.jpg` | Koloryzacja — platynowy blond |
| `ombre-czekoladowe.jpg` | Ombre — czekoladowe przejście |
| `strzyzenie-pixie.jpg` | Strzyżenie — nowoczesne pixie |
| `stylizacja-slubna-upięcie.jpg` | Stylizacja ślubna — romantyczne upięcie |
| `balayage-popielaty.jpg` | Balayage — popielaty blond |
| `koloryzacja-rudy.jpg` | Koloryzacja — ognisty rudy |
| `regeneracja-keratynowa.jpg` | Regeneracja keratynowa — efekt lustra |
| `stylizacja-slubna-loki.jpg` | Stylizacja ślubna — hollywoodzkie loki |

---

## Zalecenia / Recommendations

### Przed wgraniem zdjęć / Before uploading:

1. **Usuń dane EXIF** — ze względów prywatności (usunięcie GPS, informacji o aparacie).
   Narzędzia: [Squoosh](https://squoosh.app/), ImageOptim, Sharp CLI
2. **Optymalne rozdzielczości**: maksymalnie 2400px na dłuższym boku
3. **Formaty**: `.jpg`, `.webp`, `.png` — Next.js automatycznie zoptymalizuje i serwuje WebP/AVIF

### Po wgraniu zdjęć / After uploading:

1. Zaktualizuj ścieżki `imageSrc` w pliku `lib/portfolio-data.ts` jeśli zmieniasz nazwy
2. Zaktualizuj tekst `alt` w `lib/portfolio-data.ts` jeśli chcesz bardziej szczegółowe opisy
3. Nowe zdjęcia portfolio: dodaj nowy obiekt do tablicy `PORTFOLIO_ITEMS` w `lib/portfolio-data.ts`
