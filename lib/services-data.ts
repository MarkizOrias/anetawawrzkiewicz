export interface Service {
  id: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  price: string;
  duration: string;
}

export const SERVICES: Service[] = [
  {
    id: 1,
    slug: 'strzyzenie-damskie',
    name: 'Strzyżenie damskie',
    category: 'Strzyżenia',
    description:
      'Profesjonalne strzyżenie damskie dopasowane do kształtu twarzy i struktury włosów. Konsultacja dotycząca pielęgnacji w cenie.',
    price: 'od 80',
    duration: '45 min',
  },
  {
    id: 2,
    slug: 'strzyzenie-meskie',
    name: 'Strzyżenie męskie',
    category: 'Strzyżenia',
    description:
      'Klasyczne i nowoczesne strzyżenia męskie. Precyzyjne cięcie z dbałością o każdy detal.',
    price: 'od 50',
    duration: '30 min',
  },
  {
    id: 3,
    slug: 'modelowanie',
    name: 'Modelowanie',
    category: 'Strzyżenia',
    description:
      'Profesjonalne modelowanie włosów — suszenie z nadaniem objętości i kształtu. Idealny finishing po strzyżeniu.',
    price: 'od 60',
    duration: '30 min',
  },
  {
    id: 4,
    slug: 'koloryzacja-jednolita',
    name: 'Koloryzacja jednolita',
    category: 'Koloryzacja',
    description:
      'Jednolita zmiana koloru włosów z użyciem najwyższej jakości farb. Głęboki, nasycony kolor z pięknym połyskiem.',
    price: 'od 150',
    duration: '90 min',
  },
  {
    id: 5,
    slug: 'koloryzacja-z-rozjasnianiem',
    name: 'Koloryzacja z rozjaśnianiem',
    category: 'Koloryzacja',
    description:
      'Kompleksowa zmiana koloru z wcześniejszym rozjaśnieniem. Perfekcyjna baza pod docelowy odcień — od platynowego blondu po pastelowe tony.',
    price: 'od 250',
    duration: '120 min',
  },
  {
    id: 6,
    slug: 'balayage',
    name: 'Balayage',
    category: 'Balayage & Ombre',
    description:
      'Ręcznie malowane pasemka dające efekt naturalnego, słonecznego rozjaśnienia. Delikatne przejścia tonalne bez widocznego odrostu.',
    price: 'od 300',
    duration: '150 min',
  },
  {
    id: 7,
    slug: 'ombre-sombre',
    name: 'Ombre / Sombre',
    category: 'Balayage & Ombre',
    description:
      'Płynne przejście koloru od ciemniejszego u nasady do jaśniejszego na końcach. Sombre to delikatniejsza wersja z subtelnymi przejściami.',
    price: 'od 280',
    duration: '120 min',
  },
  {
    id: 8,
    slug: 'stylizacja-slubna-proba',
    name: 'Stylizacja ślubna — próba',
    category: 'Ślubne',
    description:
      'Próbna stylizacja ślubna — wspólnie dobieramy idealną fryzurę do sukni, makijażu i charakteru uroczystości. Czas na eksperymenty i wybór wymarzonego upięcia.',
    price: 'od 200',
    duration: '90 min',
  },
  {
    id: 9,
    slug: 'stylizacja-slubna-dzien-slubu',
    name: 'Stylizacja ślubna — dzień ślubu',
    category: 'Ślubne',
    description:
      'Profesjonalna stylizacja w dniu ślubu — pełne wsparcie od rana. Trwała, piękna fryzura, która wytrzyma cały dzień i noc.',
    price: 'od 350',
    duration: '120 min',
  },
  {
    id: 10,
    slug: 'regeneracja-keratynowa',
    name: 'Regeneracja keratynowa',
    category: 'Pielęgnacja',
    description:
      'Głęboka regeneracja i wygładzenie włosów keratyną. Odbudowa zniszczonej struktury, eliminacja puszenia się i nadanie jedwabistego połysku.',
    price: 'od 200',
    duration: '90 min',
  },
  {
    id: 11,
    slug: 'konsultacja',
    name: 'Konsultacja',
    category: 'Konsultacja',
    description:
      'Bezpłatna konsultacja — omówienie Twoich oczekiwań, analiza stanu włosów i wspólne zaplanowanie metamorfozy. Bez zobowiązań.',
    price: 'Bezpłatna',
    duration: '15 min',
  },
];

export const SERVICE_CATEGORIES = [
  ...new Set(SERVICES.map((s) => s.category)),
];
