import { NextRequest } from 'next/server';
import { SERVICES } from '@/lib/services-data';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const serviceQuery = (searchParams.get('service') || '').toLowerCase();

  let results = SERVICES;

  if (serviceQuery) {
    results = results.filter(
      (s) =>
        s.name.toLowerCase().includes(serviceQuery) ||
        s.slug.toLowerCase().includes(serviceQuery) ||
        s.category.toLowerCase().includes(serviceQuery),
    );
  }

  return Response.json({
    currency: 'PLN',
    count: results.length,
    services: results.map((s) => ({
      name: s.name,
      category: s.category,
      price: s.price,
      duration: s.duration,
      description: s.description,
    })),
  });
}
