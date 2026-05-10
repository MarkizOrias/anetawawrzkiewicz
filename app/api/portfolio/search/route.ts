import { NextRequest } from 'next/server';
import { PORTFOLIO_ITEMS } from '@/lib/portfolio-data';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = (searchParams.get('q') || '').toLowerCase();
  const technique = searchParams.get('technique') || 'all';

  let results = PORTFOLIO_ITEMS;

  if (technique && technique !== 'all') {
    results = results.filter((item) => item.technique === technique);
  }

  if (query) {
    results = results.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.technique.toLowerCase().includes(query) ||
        item.alt.toLowerCase().includes(query),
    );
  }

  return Response.json({
    count: results.length,
    items: results.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      technique: item.technique,
      imageSrc: item.imageSrc,
      alt: item.alt,
    })),
  });
}
