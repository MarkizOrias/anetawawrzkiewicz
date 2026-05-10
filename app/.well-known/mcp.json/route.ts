export async function GET() {
  return Response.json({
    name: 'Aneta W. — Stylistka Fryzur',
    description:
      'Hair styling salon in Poland — portfolio, pricing, appointment booking',
    url: 'https://www.anetaw-stylistka.pl',
    tools: [
      {
        name: 'book_hair_appointment',
        description: 'Schedule a hair styling appointment with Aneta W.',
        endpoint: 'https://www.anetaw-stylistka.pl/kontakt',
      },
      {
        name: 'get_pricing',
        description: 'Get hair service pricing in PLN',
        endpoint: 'https://www.anetaw-stylistka.pl/api/pricing',
      },
      {
        name: 'search_portfolio',
        description: 'Search portfolio by style/technique',
        endpoint: 'https://www.anetaw-stylistka.pl/api/portfolio/search',
      },
    ],
  });
}
