import Link from 'next/link';

const HIGHLIGHTS = [
  {
    title: 'Koloryzacja',
    description:
      'Od naturalnych refleksów po odważne metamorfozy — precyzyjna koloryzacja z użyciem najwyższej jakości produktów.',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    title: 'Strzyżenia',
    description:
      'Nowoczesne i klasyczne strzyżenia damskie i męskie — dopasowane do kształtu twarzy i Twojego stylu życia.',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.848 8.25l1.536.887M7.848 8.25a3 3 0 11-5.196-3 3 3 0 015.196 3zm1.536.887a2.165 2.165 0 011.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 11-5.196 3 3 3 0 015.196-3zm1.536-.887a2.165 2.165 0 001.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863l2.077-1.199m0-3.328a4.323 4.323 0 012.068-1.379l5.325-1.628a4.5 4.5 0 012.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.331 4.331 0 0010.607 12m3.736 0l7.794 4.5-.803.215a4.5 4.5 0 01-2.48-.043l-5.326-1.629a4.324 4.324 0 01-2.068-1.379M14.343 12l-2.882 1.664" />
      </svg>
    ),
  },
  {
    title: 'Stylizacje Ślubne',
    description:
      'Wyjątkowe fryzury na wyjątkowy dzień — romantyczne upięcia, hollywoodzkie loki i klasyczne eleganckie stylizacje.',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export function HighlightsGrid() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28" aria-labelledby="highlights-heading">
      <div className="mx-auto max-w-7xl">
        <h2
          id="highlights-heading"
          className="text-center font-serif font-bold text-primary"
          style={{ fontSize: 'var(--font-size-h2)' }}
        >
          Specjalizacje
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
          Każda usługa to indywidualne podejście i dbałość o każdy detal
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <Link
              key={item.title}
              href="/uslugi"
              className="group rounded-2xl border border-primary/5 bg-white p-6 shadow-sm transition-all duration-300 sm:p-8 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-xl bg-accent/10 p-3 text-accent transition-colors duration-300 [@media(hover:hover)]:group-hover:bg-accent [@media(hover:hover)]:group-hover:text-white">
                {item.icon}
              </div>
              <h3 className="font-serif text-xl font-semibold text-primary">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-text-light" style={{ fontSize: 'var(--font-size-body)' }}>
                {item.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                Dowiedz się więcej
                <svg className="h-4 w-4 transition-transform duration-300 [@media(hover:hover)]:group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
