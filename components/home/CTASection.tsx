import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';

export function CTASection() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-3xl text-center">
        <h2
          id="cta-heading"
          className="font-serif font-bold text-primary"
          style={{ fontSize: 'var(--font-size-h2)' }}
        >
          Gotowa na metamorfozę?
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
          Umów się na wizytę i pozwól mi stworzyć fryzurę, o jakiej zawsze
          marzyłaś. Każda metamorfoza zaczyna się od pierwszego kroku.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/kontakt"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent px-8 py-3 text-base font-semibold text-white transition-colors duration-300 hover:bg-accent-dark sm:w-auto"
          >
            Umów wizytę
          </Link>
          <a
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-primary/10 px-8 py-3 text-base font-semibold text-text transition-colors duration-300 hover:border-accent hover:text-accent sm:w-auto"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Śledź moje prace
          </a>
        </div>
      </div>
    </section>
  );
}
