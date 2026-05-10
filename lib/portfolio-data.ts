export interface PortfolioItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  technique: 'koloryzacja' | 'balayage' | 'strzyżenie' | 'ślubne' | 'pielęgnacja';
  imageSrc: string;
  alt: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    slug: 'balayage-naturalny-blond',
    title: 'Balayage — Naturalny Blond',
    description:
      'Delikatne rozjaśnienie z zachowaniem naturalnego odcienia u nasady. Efekt słonecznych pasemek na długich włosach.',
    technique: 'balayage',
    imageSrc: '/images/portfolio/balayage-naturalny-blond.jpg',
    alt: 'Balayage na długich ciemnych włosach — efekt naturalnego słonecznego rozjaśnienia',
  },
  {
    id: 2,
    slug: 'koloryzacja-miedz',
    title: 'Koloryzacja — Intensywna Miedź',
    description:
      'Głęboki, ciepły odcień miedzi z wielowymiarowym połyskiem. Perfekcyjna koloryzacja podkreślająca urodę klientki.',
    technique: 'koloryzacja',
    imageSrc: '/images/portfolio/koloryzacja-miedz.jpg',
    alt: 'Koloryzacja w odcieniu intensywnej miedzi na średniej długości włosach',
  },
  {
    id: 3,
    slug: 'strzyzenie-bob',
    title: 'Strzyżenie — Klasyczny Bob',
    description:
      'Nowoczesna interpretacja klasycznego boba z delikatnym cieniowaniem. Elegancki kształt idealnie okalający twarz.',
    technique: 'strzyżenie',
    imageSrc: '/images/portfolio/strzyzenie-bob.jpg',
    alt: 'Klasyczne strzyżenie bob z cieniowaniem na prostych włosach',
  },
  {
    id: 4,
    slug: 'balayage-karmelowy',
    title: 'Balayage — Karmelowy Brąz',
    description:
      'Ciepłe karmelowe refleksy na brązowej bazie. Naturalny efekt muśnięcia słońcem z miękkimi przejściami tonalnymi.',
    technique: 'balayage',
    imageSrc: '/images/portfolio/balayage-karmelowy.jpg',
    alt: 'Balayage w odcieniach karmelowego brązu na długich falowanych włosach',
  },
  {
    id: 5,
    slug: 'koloryzacja-platynowy-blond',
    title: 'Koloryzacja — Platynowy Blond',
    description:
      'Chłodny platynowy blond z perłowymi refleksami. Precyzyjna dekoloryzacja z zachowaniem zdrowej struktury włosów.',
    technique: 'koloryzacja',
    imageSrc: '/images/portfolio/koloryzacja-platynowy-blond.jpg',
    alt: 'Koloryzacja platynowy blond na krótkich włosach z perłowymi refleksami',
  },
  {
    id: 6,
    slug: 'ombre-czekoladowe',
    title: 'Ombre — Czekoladowe Przejście',
    description:
      'Płynne przejście od ciemnej czekolady u nasady do ciepłego karmelu na końcach. Głębia koloru i naturalny wygląd.',
    technique: 'balayage',
    imageSrc: '/images/portfolio/ombre-czekoladowe.jpg',
    alt: 'Ombre z przejściem od ciemnej czekolady do ciepłego karmelu na długich włosach',
  },
  {
    id: 7,
    slug: 'strzyzenie-pixie',
    title: 'Strzyżenie — Nowoczesne Pixie',
    description:
      'Odważne, krótkie strzyżenie pixie z dłuższą grzywką. Teksturowane końcówki nadają lekkości i dynamiki.',
    technique: 'strzyżenie',
    imageSrc: '/images/portfolio/strzyzenie-pixie.jpg',
    alt: 'Krótkie strzyżenie pixie z teksturowaną grzywką',
  },
  {
    id: 8,
    slug: 'stylizacja-slubna-upiecie',
    title: 'Stylizacja Ślubna — Romantyczne Upięcie',
    description:
      'Eleganckie upięcie ślubne z delikatnymi lokami okalającymi twarz. Ozdobione żywymi kwiatami — idealne na letni ślub.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/stylizacja-slubna-upięcie.jpg',
    alt: 'Romantyczne upięcie ślubne z delikatnymi lokami i żywymi kwiatami',
  },
  {
    id: 9,
    slug: 'balayage-popielaty',
    title: 'Balayage — Popielaty Blond',
    description:
      'Chłodny popielaty balayage na ciemnej bazie. Wyrafinowane, multidimensjonalne rozjaśnienie z szarymi tonami.',
    technique: 'balayage',
    imageSrc: '/images/portfolio/balayage-popielaty.jpg',
    alt: 'Popielaty balayage na ciemnych długich włosach z chłodnymi refleksami',
  },
  {
    id: 10,
    slug: 'koloryzacja-rudy',
    title: 'Koloryzacja — Ognisty Rudy',
    description:
      'Intensywny, ognisty rudy z ciepłymi podtonami. Pełen energii kolor, który przyciąga wzrok i dodaje pewności siebie.',
    technique: 'koloryzacja',
    imageSrc: '/images/portfolio/koloryzacja-rudy.jpg',
    alt: 'Koloryzacja w odcieniu ognistego rudego na średniej długości włosach',
  },
  {
    id: 11,
    slug: 'regeneracja-keratynowa',
    title: 'Regeneracja Keratynowa — Efekt Lustra',
    description:
      'Kompleksowa regeneracja keratynowa — włosy odzyskują jedwabistą gładkość i lustrzany połysk. Efekt widoczny natychmiast.',
    technique: 'pielęgnacja',
    imageSrc: '/images/portfolio/regeneracja-keratynowa.jpg',
    alt: 'Efekt regeneracji keratynowej — gładkie, lśniące włosy z lustrzanym połyskiem',
  },
  {
    id: 12,
    slug: 'stylizacja-slubna-loki',
    title: 'Stylizacja Ślubna — Hollywodzkie Loki',
    description:
      'Glamour w stylu Hollywood — miękkie, błyszczące fale opadające na ramiona. Ponadczasowa elegancja na wyjątkowy dzień.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/stylizacja-slubna-loki.jpg',
    alt: 'Hollywoodzkie loki ślubne — miękkie fale na długich blond włosach',
  },
  {
    id: 13,
    slug: 'slubna-half-up-fale',
    title: 'Ślubna — Half-Up z Falami',
    description:
      'Romantyczna fryzura half-up z miękkimi, kaskadowymi falami w odcieniu miodowego blondu. Idealna na elegancki ślub.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-half-up-fale.jpg',
    alt: 'Ślubna fryzura half-up z miękkimi falami w odcieniu miodowego blondu',
  },
  {
    id: 14,
    slug: 'slubna-niski-kok',
    title: 'Ślubna — Elegancki Niski Kok',
    description:
      'Perfekcyjnie gładki, niski kok na ciemnych włosach. Minimalistyczna elegancja — czysty kształt i lustrzany połysk.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-niski-kok.jpg',
    alt: 'Elegancki niski kok ślubny na ciemnych brązowych włosach z gładkim wykończeniem',
  },
  {
    id: 15,
    slug: 'slubna-upiecie-ozdobne',
    title: 'Ślubna — Upięcie z Ozdobą',
    description:
      'Teksturowane upięcie z delikatną ozdobą do włosów na tle migoczących świateł. Fryzura pełna glamouru na wyjątkowy wieczór.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-upiecie-ozdobne.jpg',
    alt: 'Eleganckie upięcie ślubne z ozdobą do włosów na ciemnych włosach',
  },
  {
    id: 16,
    slug: 'slubna-fale-korona',
    title: 'Ślubna — Fale z Koroną',
    description:
      'Długie, ciemne hollywoodzkie fale z kryształową koroną. Królewska stylizacja dla panny młodej, która chce błyszczeć.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-fale-korona.jpg',
    alt: 'Długie ciemne fale ślubne z kryształową koroną — stylizacja królewska',
  },
  {
    id: 17,
    slug: 'slubna-korona-glamour',
    title: 'Ślubna — Glamour z Tiara',
    description:
      'Glamour bridal look — rozpuszczone falowane włosy z tiara i perfekcyjnym makijażem. Styl gwiazdy Hollywood.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-korona-glamour.jpg',
    alt: 'Ślubna stylizacja glamour z tiara na ciemnych falowanych włosach',
  },
  {
    id: 18,
    slug: 'koloryzacja-zloty-blond',
    title: 'Koloryzacja — Złoty Blond',
    description:
      'Ciepły złoty blond z miękkim modelowaniem fal. Blask i objętość — kolor, który rozświetla twarz.',
    technique: 'koloryzacja',
    imageSrc: '/images/portfolio/koloryzacja-zloty-blond.jpg',
    alt: 'Koloryzacja w ciepłym złotym blondzie z miękkimi falami na długich włosach',
  },
  {
    id: 19,
    slug: 'stylizacja-elegancka-blond',
    title: 'Stylizacja — Elegancki Blond',
    description:
      'Delikatna stylizacja na jasnych włosach z subtelnymi falami okalającymi twarz. Naturalny urok i swobodna elegancja.',
    technique: 'strzyżenie',
    imageSrc: '/images/portfolio/stylizacja-elegancka-blond.jpg',
    alt: 'Elegancka stylizacja na jasnych blond włosach z delikatnymi falami',
  },
  {
    id: 20,
    slug: 'slubna-fale-ciemne',
    title: 'Ślubna — Głębokie Ciemne Fale',
    description:
      'Perfekcyjne hollywoodzkie fale na długich ciemnych włosach z ozdobną spinką. Gładkość, połysk i głębia koloru.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-fale-ciemne.jpg',
    alt: 'Długie ciemne hollywoodzkie fale ślubne z delikatną ozdobą',
  },
  {
    id: 21,
    slug: 'slubna-half-up-perly',
    title: 'Ślubna — Half-Up z Perłami',
    description:
      'Romantyczny half-up na ciemnych włosach z perłowymi wpinkami. Kaskadowe loki dodają objętości i lekkości.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-half-up-perly.jpg',
    alt: 'Ślubna fryzura half-up z perłowymi ozdobami na ciemnych lokowatych włosach',
  },
  {
    id: 22,
    slug: 'slubna-kok-krysztalowy',
    title: 'Ślubna — Kok z Kryształową Ozdobą',
    description:
      'Elegancki niski kok z delikatną kryształową gałązką. Klasyka ślubna w najpiękniejszym wydaniu.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-kok-krysztalowy.jpg',
    alt: 'Niski kok ślubny z kryształową gałązką na brązowych włosach',
  },
  {
    id: 23,
    slug: 'balayage-ciepły-blond',
    title: 'Balayage — Ciepły Blond',
    description:
      'Ciepły, wielowymiarowy balayage z beachowymi falami. Naturalny efekt rozjaśnienia jak po wakacjach nad morzem.',
    technique: 'balayage',
    imageSrc: '/images/portfolio/balayage-ciepły-blond.jpg',
    alt: 'Ciepły balayage blond z beachowymi falami na średniej długości włosach',
  },
  {
    id: 24,
    slug: 'balayage-miodowy-fale',
    title: 'Balayage — Miodowe Fale',
    description:
      'Miodowy blond z delikatnymi falami — naturalny, promienny efekt. Kolor idealnie dopasowany do ciepłej karnacji.',
    technique: 'balayage',
    imageSrc: '/images/portfolio/balayage-miodowy-fale.jpg',
    alt: 'Balayage miodowy blond z delikatnymi falami — portret klientki',
  },
  {
    id: 25,
    slug: 'stylizacja-fale-czekolada',
    title: 'Stylizacja — Czekoladowe Fale',
    description:
      'Perfekcyjne hollywoodzkie fale na długich czekoladowych włosach. Lustrzany połysk i jedwabista gładkość.',
    technique: 'pielęgnacja',
    imageSrc: '/images/portfolio/stylizacja-fale-czekolada.jpg',
    alt: 'Hollywoodzkie fale na długich czekoladowych włosach z lustrzanym połyskiem',
  },
  {
    id: 26,
    slug: 'slubna-kok-sleek',
    title: 'Ślubna — Sleek Kok',
    description:
      'Minimalistyczny, perfekcyjnie gładki niski kok na jasnych włosach. Nowoczesna elegancja i czyste linie.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-kok-sleek.jpg',
    alt: 'Sleek niski kok ślubny na jasnych blond włosach — widok od tyłu z lustrem',
  },
  {
    id: 27,
    slug: 'koloryzacja-blond-loki',
    title: 'Koloryzacja — Blond z Lokami',
    description:
      'Naturalny blond z pięknymi, sprężystymi lokami. Objętość i tekstura, które podkreślają charakter.',
    technique: 'koloryzacja',
    imageSrc: '/images/portfolio/koloryzacja-blond-loki.jpg',
    alt: 'Naturalne blond loki na średniej długości włosach — portret klientki',
  },
  {
    id: 28,
    slug: 'balayage-plazowe-fale',
    title: 'Balayage — Plażowe Fale',
    description:
      'Swobodne plażowe fale z balayage w odcieniach blondu. Efekt sun-kissed i beztroskiej elegancji.',
    technique: 'balayage',
    imageSrc: '/images/portfolio/balayage-plazowe-fale.jpg',
    alt: 'Plażowe fale z balayage w odcieniach blondu na długich włosach',
  },
  {
    id: 29,
    slug: 'slubna-kucyk-perla',
    title: 'Ślubna — Kucyk z Perłową Spinką',
    description:
      'Elegancki kucyk ślubny z miękkimi falami i perłową spinką. Delikatne pasma okalające twarz dodają romantyzmu.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-kucyk-perla.jpg',
    alt: 'Ślubny kucyk z falami i perłową spinką na blond włosach z tiulowym welonem',
  },
  {
    id: 30,
    slug: 'slubna-kok-kwiaty',
    title: 'Ślubna — Kok z Gipsówką',
    description:
      'Romantyczny niski kok z wpięciami z gipsówki. Naturalny boho styl idealny na ślub w plenerze.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-kok-kwiaty.jpg',
    alt: 'Niski kok ślubny z gipsówką na blond włosach w stylu boho',
  },
  {
    id: 31,
    slug: 'koloryzacja-platyna-loki',
    title: 'Koloryzacja — Platynowe Loki',
    description:
      'Odważna platynowa koloryzacja z bujnymi lokami w stylu retro. Dramatyczny efekt i charyzmatyczny look.',
    technique: 'koloryzacja',
    imageSrc: '/images/portfolio/koloryzacja-platyna-loki.jpg',
    alt: 'Platynowe blond loki w stylu retro glamour — pełen objętości look',
  },
  {
    id: 32,
    slug: 'slubna-eleganckie-upiecie',
    title: 'Ślubna — Klasyczne Upięcie',
    description:
      'Ponadczasowe eleganckie upięcie z delikatnymi pasmami przy twarzy. Minimalizm i szyk w jednym.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-eleganckie-upiecie.jpg',
    alt: 'Klasyczne ślubne upięcie z delikatnymi pasmami przy twarzy — portret panny młodej',
  },
  {
    id: 33,
    slug: 'slubna-twist-francuski',
    title: 'Ślubna — Francuski Twist',
    description:
      'Wysoki francuski twist z delikatnymi luźnymi pasmami. Elegancja rodem z paryskich salonów.',
    technique: 'ślubne',
    imageSrc: '/images/portfolio/slubna-twist-francuski.jpg',
    alt: 'Wysoki francuski twist ślubny na ciemnych włosach z luźnymi pasmami',
  },
  {
    id: 34,
    slug: 'pielegnacja-fale-lustro',
    title: 'Pielęgnacja — Lustrzane Fale',
    description:
      'Głęboka regeneracja i stylizacja — perfekcyjne hollywoodzkie fale z niezwykłym połyskiem i gładkością.',
    technique: 'pielęgnacja',
    imageSrc: '/images/portfolio/pielegnacja-fale-lustro.jpg',
    alt: 'Długie ciemne włosy po regeneracji — perfekcyjne fale z lustrzanym połyskiem',
  },
  {
    id: 35,
    slug: 'stylizacja-wysoki-kok',
    title: 'Stylizacja — Swobodny Wysoki Kok',
    description:
      'Luźny, teksturowany wysoki kok z delikatnymi pasmami. Effortless chic — swobodna elegancja na każdą okazję.',
    technique: 'strzyżenie',
    imageSrc: '/images/portfolio/stylizacja-wysoki-kok.jpg',
    alt: 'Swobodny wysoki kok z teksturą i luźnymi pasmami na blond włosach',
  },
  {
    id: 36,
    slug: 'koloryzacja-glamour-blond',
    title: 'Koloryzacja — Glamour Blond',
    description:
      'Luksusowy złoty blond z dużymi, miękkimi lokami. Glamour look rodem z czerwonego dywanu — kolor, który zachwyca.',
    technique: 'koloryzacja',
    imageSrc: '/images/portfolio/koloryzacja-glamour-blond.jpg',
    alt: 'Glamour koloryzacja złoty blond z miękkimi lokami — stylizacja na czerwony dywan',
  },
];

export const TECHNIQUES = [
  ...new Set(PORTFOLIO_ITEMS.map((item) => item.technique)),
] as const;
