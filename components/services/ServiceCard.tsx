import Link from 'next/link';
import type { Service } from '@/lib/services-data';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-primary/5 bg-white p-4 shadow-sm transition-shadow duration-300 sm:p-6 lg:p-8 [@media(hover:hover)]:hover:shadow-md">
      <div className="mb-3 inline-flex self-start rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
        {service.category}
      </div>
      <h3 className="font-serif text-lg font-semibold text-primary" style={{ fontSize: 'var(--font-size-h3)' }}>
        {service.name}
      </h3>
      <p className="mt-2 flex-1 leading-relaxed text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
        {service.description}
      </p>
      <div className="mt-4 flex items-end justify-between border-t border-primary/5 pt-4">
        <div>
          <p className="font-serif text-2xl font-bold text-accent">
            {service.price} <span className="text-sm font-normal text-text-light">PLN</span>
          </p>
          <p className="text-sm text-text-light">{service.duration}</p>
        </div>
        <Link
          href={`/kontakt?service=${service.slug}`}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-accent-dark"
        >
          Umów wizytę
        </Link>
      </div>
    </div>
  );
}
