import { SITE_CONFIG } from '@/lib/constants';

export function SalonInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-xl font-semibold text-primary">Informacje kontaktowe</h2>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wider text-text-light">Adres</dt>
            <dd className="mt-1">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.city}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center text-text transition-colors hover:text-accent sm:min-h-0"
              >
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.city}
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-sm font-semibold uppercase tracking-wider text-text-light">Telefon</dt>
            <dd className="mt-1">
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
                className="inline-flex min-h-[48px] items-center text-text transition-colors hover:text-accent sm:min-h-0"
              >
                {SITE_CONFIG.phone}
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-sm font-semibold uppercase tracking-wider text-text-light">E-mail</dt>
            <dd className="mt-1">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-[48px] items-center text-text transition-colors hover:text-accent sm:min-h-0"
              >
                {SITE_CONFIG.email}
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-sm font-semibold uppercase tracking-wider text-text-light">Godziny otwarcia</dt>
            <dd className="mt-1 space-y-1 text-text">
              <p>{SITE_CONFIG.hours.weekdays}</p>
              <p>{SITE_CONFIG.hours.saturday}</p>
              <p>{SITE_CONFIG.hours.sunday}</p>
            </dd>
          </div>
        </dl>
      </div>

      <div>
        <h2 className="font-serif text-xl font-semibold text-primary">Social Media</h2>
        <div className="mt-4 flex items-center gap-3">
          <a
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-primary/5 text-text-light transition-colors hover:bg-accent hover:text-white"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>
          <a
            href={SITE_CONFIG.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-primary/5 text-text-light transition-colors hover:bg-accent hover:text-white"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a
            href={SITE_CONFIG.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-primary/5 text-text-light transition-colors hover:bg-accent hover:text-white"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </div>
      </div>

      <div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.city}`,
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-primary/10 bg-primary/[0.02] px-6 py-3 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent lg:hidden"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          Otwórz w Google Maps
        </a>

        <div className="hidden overflow-hidden rounded-xl border border-primary/10 lg:block">
          <iframe
            title="Lokalizacja salonu"
            src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2561.0!2d20.0!3d50.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1spl!2spl!4v1`}
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
