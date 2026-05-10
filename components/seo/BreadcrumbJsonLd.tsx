import { JsonLd } from './JsonLd';
import { generateBreadcrumbSchema } from '@/lib/schema';

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  return <JsonLd data={generateBreadcrumbSchema(items)} />;
}
