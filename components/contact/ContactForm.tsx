'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { SERVICES } from '@/lib/services-data';
import { SITE_CONFIG } from '@/lib/constants';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    const service = searchParams.get('service');
    if (service) setSelectedService(service);
  }, [searchParams]);

  function validate(form: FormData): Record<string, string> {
    const errs: Record<string, string> = {};
    if (!form.get('name')) errs.name = 'Imię i nazwisko jest wymagane.';
    const email = form.get('email') as string;
    if (!email) errs.email = 'Adres e-mail jest wymagany.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = 'Podaj prawidłowy adres e-mail.';
    if (!form.get('service')) errs.service = 'Wybierz usługę.';
    if (!form.get('gdpr')) errs.gdpr = 'Zgoda na przetwarzanie danych jest wymagana.';
    return errs;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('submitting');
    try {
      const serviceName = SERVICES.find((s) => s.slug === form.get('service'))?.name || form.get('service');
      const res = await fetch(`https://formsubmit.co/ajax/${SITE_CONFIG.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          phone: form.get('phone') || 'Nie podano',
          service: serviceName,
          preferred_date: form.get('preferred_date') || 'Nie podano',
          message: form.get('message') || 'Brak dodatkowej wiadomości',
          _subject: `Nowa rezerwacja: ${serviceName} — ${form.get('name')}`,
          _template: 'table',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-success/20 bg-success/5 p-8 text-center" role="alert">
        <svg className="mx-auto h-12 w-12 text-success" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="mt-4 font-serif text-xl font-semibold text-text">Dziękuję za wiadomość!</h3>
        <p className="mt-2 text-text-light">Odezwę się najszybciej jak to możliwe, by umówić Twoją wizytę.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      // @ts-expect-error WebMCP attributes
      toolname="book_hair_appointment"
      tooldescription="Schedule a hair styling appointment with Aneta W. in Poland. Collects client name, email, phone, preferred service, and preferred date/time."
    >
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text">
            Imię i nazwisko <span aria-hidden="true" className="text-error">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            aria-required="true"
            aria-describedby={errors.name ? 'name-error' : undefined}
            placeholder="np. Anna Kowalska"
            className="mt-1 block min-h-[48px] w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-base text-text transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1 text-sm text-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text">
            Adres e-mail <span aria-hidden="true" className="text-error">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            aria-required="true"
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="anna@example.com"
            className="mt-1 block min-h-[48px] w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-base text-text transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1 text-sm text-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-text">
            Numer telefonu
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            pattern="[+]?[0-9\s\-]{9,15}"
            placeholder="+48 123 456 789"
            className="mt-1 block min-h-[48px] w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-base text-text transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-text">
            Usługa <span aria-hidden="true" className="text-error">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            aria-required="true"
            aria-describedby={errors.service ? 'service-error' : undefined}
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="mt-1 block min-h-[48px] w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-base text-text transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
          >
            <option value="">Wybierz usługę...</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name} — {s.price} PLN
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="service-error" role="alert" className="mt-1 text-sm text-error">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="preferred_date" className="block text-sm font-medium text-text">
            Preferowana data
          </label>
          <input
            type="date"
            id="preferred_date"
            name="preferred_date"
            className="mt-1 block min-h-[48px] w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-base text-text transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-text">
            Wiadomość
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Opisz czego szukasz..."
            className="mt-1 block w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-base text-text transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>

        <div>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              name="gdpr"
              required
              aria-required="true"
              aria-describedby={errors.gdpr ? 'gdpr-error' : undefined}
              className="mt-1 h-5 w-5 shrink-0 rounded border-primary/20 text-accent focus:ring-accent"
            />
            <span className="text-sm text-text-light">
              Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z{' '}
              <a href="/polityka-prywatnosci" className="text-accent underline hover:text-accent-dark">
                polityką prywatności
              </a>
              . <span aria-hidden="true" className="text-error">*</span>
            </span>
          </label>
          {errors.gdpr && (
            <p id="gdpr-error" role="alert" className="mt-1 text-sm text-error">
              {errors.gdpr}
            </p>
          )}
        </div>
      </div>

      <div aria-live="polite" className="mt-4">
        {status === 'error' && (
          <p role="alert" className="mb-4 rounded-lg bg-error/5 p-3 text-sm text-error">
            Wystąpił błąd. Spróbuj ponownie lub skontaktuj się telefonicznie.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent px-8 py-3 text-base font-semibold text-white transition-colors duration-300 hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' ? (
          <>
            <svg className="mr-2 h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Wysyłanie...
          </>
        ) : (
          'Umów wizytę'
        )}
      </button>
    </form>
  );
}
