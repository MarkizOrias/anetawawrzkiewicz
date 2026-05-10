export async function GET() {
  const baseUrl = 'https://www.anetaw-stylistka.pl';
  const now = new Date().toISOString().split('T')[0];

  const pages = [
    { url: '/', priority: '1.0', changefreq: 'weekly' },
    { url: '/portfolio', priority: '0.9', changefreq: 'weekly' },
    { url: '/uslugi', priority: '0.8', changefreq: 'monthly' },
    { url: '/cennik', priority: '0.8', changefreq: 'monthly' },
    { url: '/o-mnie', priority: '0.6', changefreq: 'monthly' },
    { url: '/kontakt', priority: '0.7', changefreq: 'monthly' },
    { url: '/polityka-prywatnosci', priority: '0.3', changefreq: 'yearly' },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${baseUrl}${p.url}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
