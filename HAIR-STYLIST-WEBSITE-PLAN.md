# Hair Stylist Personal Website — Build Plan 2026

> Next.js + Tailwind CSS · SEO-first · Mobile-first responsive · Agent-ready · Accessible · Poland market

---

## 1. Project Architecture

### Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router)** | SSR/SSG, image optimization, route handlers, metadata API |
| Styling | **Tailwind CSS 4** | Utility-first, JIT, design tokens via CSS variables |
| Language | **TypeScript** | Type safety across components |
| Deployment | **Vercel** (recommended) or Cloudflare Pages | Edge functions, automatic HTTPS, Polish PoP |
| CMS (optional) | **Sanity** or **Contentful** (free tier) | For portfolio management without code changes |
| Contact form | **Web3Forms** (free, no backend) | See §8 for full comparison |
| Analytics | **Plausible** or **Umami** (self-hosted) | GDPR-compliant, cookie-free, lightweight |
| Design system | **Claude Design** prompts below (§11) | Generate the interface visuals first |

### Folder Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout + metadata
│   ├── page.tsx                # Homepage (hero + highlights)
│   ├── portfolio/
│   │   ├── page.tsx            # Gallery grid
│   │   └── [slug]/page.tsx     # Individual work detail
│   ├── uslugi/page.tsx         # Services (Polish URL)
│   ├── o-mnie/page.tsx         # About me
│   ├── kontakt/page.tsx        # Contact + form
│   ├── cennik/page.tsx         # Pricing
│   ├── robots.txt/route.ts     # Dynamic robots.txt
│   ├── sitemap.xml/route.ts    # Dynamic XML sitemap
│   ├── llms.txt/route.ts       # LLM discovery file
│   ├── llms-full.txt/route.ts  # Extended LLM context
│   ├── manifest.json/route.ts  # PWA manifest
│   └── .well-known/
│       └── mcp.json/route.ts   # MCP server declaration
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── portfolio/
│   │   ├── GalleryGrid.tsx
│   │   ├── GalleryImage.tsx
│   │   └── LightboxModal.tsx
│   ├── contact/
│   │   ├── ContactForm.tsx
│   │   └── BookingCTA.tsx
│   ├── seo/
│   │   ├── JsonLd.tsx
│   │   └── BreadcrumbJsonLd.tsx
│   └── webmcp/
│       └── WebMCPProvider.tsx   # Client-side WebMCP registration
├── lib/
│   ├── schema.ts               # JSON-LD generators
│   ├── webmcp.ts               # WebMCP tool definitions
│   └── constants.ts            # Site-wide config
├── public/
│   ├── images/portfolio/       # Optimized photos
│   ├── favicon.ico
│   └── og-image.jpg
└── styles/
    └── globals.css             # Tailwind directives + custom props
```

---

## 2. Pages & Content Strategy

### Page Map (Polish URLs for local SEO)

| Page | Route | Purpose | Primary Keyword (PL) |
|---|---|---|---|
| Strona główna | `/` | Hero, highlights, trust signals | fryzjer [miasto] |
| Portfolio | `/portfolio` | Photo gallery grid | metamorfoza włosów, koloryzacja |
| Usługi | `/uslugi` | Service list + descriptions | strzyżenie damskie, balayage |
| Cennik | `/cennik` | Transparent pricing table | cennik fryzjera [miasto] |
| O mnie | `/o-mnie` | Bio, certifications, story | stylista fryzur [miasto] |
| Kontakt | `/kontakt` | Form, map, hours | fryzjer umów wizytę |

### Content Guidelines

- Write all primary content in **Polish** with proper `lang="pl"` on `<html>`
- Use `hreflang` tags if you add an English version later
- Each page needs a unique `<title>` and `meta description` in Polish
- Write naturally for humans first, keywords second — Google rewards E-E-A-T

---

## 3. SEO Implementation

### 3.1 Technical SEO

```tsx
// app/layout.tsx — Root metadata
export const metadata: Metadata = {
  metadataBase: new URL('https://www.twojadomena.pl'),
  title: {
    default: 'Anna Kowalska — Stylista Fryzur | Kraków',
    template: '%s | Anna Kowalska Fryzjer'
  },
  description: 'Profesjonalne strzyżenie, koloryzacja i stylizacja...',
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'Anna Kowalska — Stylista Fryzur',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: 'https://www.twojadomena.pl' },
  robots: { index: true, follow: true },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,    // allow pinch-to-zoom (accessibility)
  },
};
```

### 3.2 Structured Data (JSON-LD)

Every page must include at minimum one JSON-LD block. Key schemas:

**Homepage — LocalBusiness + HairSalon:**
```json
{
  "@context": "https://schema.org",
  "@type": ["HairSalon", "LocalBusiness"],
  "name": "Anna Kowalska — Stylista Fryzur",
  "image": "https://www.twojadomena.pl/og-image.jpg",
  "url": "https://www.twojadomena.pl",
  "telephone": "+48-XXX-XXX-XXX",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "ul. Floriańska 10",
    "addressLocality": "Kraków",
    "postalCode": "31-021",
    "addressCountry": "PL"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 50.0614, "longitude": 19.9372 },
  "openingHoursSpecification": [...],
  "priceRange": "$$",
  "sameAs": ["https://instagram.com/...", "https://facebook.com/..."]
}
```

**Portfolio pages — ImageGallery + ImageObject:**
```json
{
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  "name": "Portfolio — Koloryzacja i Strzyżenie",
  "image": [
    {
      "@type": "ImageObject",
      "contentUrl": "/images/portfolio/balayage-01.webp",
      "description": "Balayage na ciemnych włosach — efekt naturalnego rozjaśnienia",
      "name": "Balayage — ciemny blond"
    }
  ]
}
```

**Services page — Service + Offer:**
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Koloryzacja balayage",
  "provider": { "@type": "HairSalon", "name": "..." },
  "offers": {
    "@type": "Offer",
    "price": "350",
    "priceCurrency": "PLN"
  }
}
```

**Every page — BreadcrumbList:**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Strona główna", "item": "/" },
    { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": "/portfolio" }
  ]
}
```

### 3.3 On-page SEO Checklist

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`
- One `<h1>` per page, logical `<h2>`–`<h4>` hierarchy
- `alt` text on every image — descriptive, in Polish, include keyword naturally
- Internal linking between related pages (services ↔ portfolio pieces)
- Canonical URLs on every page
- `next/image` with `sizes`, `priority` (LCP), WebP/AVIF auto-format
- Core Web Vitals targets: LCP < 2.5s, INP < 200ms, CLS < 0.1
- Preload critical fonts via `next/font`

### 3.4 Dynamic Routes

```ts
// app/sitemap.xml/route.ts
export async function GET() {
  const portfolioItems = await getPortfolioSlugs(); // from CMS or local data
  const pages = [
    { url: '/', lastmod: '2026-05-01', priority: 1.0 },
    { url: '/portfolio', lastmod: '2026-05-01', priority: 0.9 },
    { url: '/uslugi', lastmod: '2026-04-15', priority: 0.8 },
    { url: '/cennik', lastmod: '2026-04-15', priority: 0.7 },
    { url: '/o-mnie', lastmod: '2026-03-01', priority: 0.6 },
    { url: '/kontakt', lastmod: '2026-03-01', priority: 0.6 },
    ...portfolioItems.map(slug => ({
      url: `/portfolio/${slug}`, lastmod: '2026-05-01', priority: 0.7
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>https://www.twojadomena.pl${p.url}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
```

---

## 4. Accessibility (WCAG 2.2 AA)

### Implementation Checklist

- `lang="pl"` on `<html>` element
- Skip-to-content link as first focusable element
- Keyboard navigation for all interactive elements (gallery, lightbox, form)
- Focus management: visible focus ring (`:focus-visible`), focus trap in lightbox/modal
- Color contrast minimum 4.5:1 for normal text, 3:1 for large text
- Form fields: `<label>` explicitly associated via `htmlFor`, `aria-describedby` for error messages, `aria-required="true"` for required fields
- Image gallery: `role="img"` with descriptive `alt`, lightbox with `role="dialog"` and `aria-modal="true"`
- Navigation: `<nav aria-label="Menu główne">`, active page marked with `aria-current="page"`
- Reduced motion: `@media (prefers-reduced-motion: reduce)` — disable all transitions/animations
- Prefers color scheme: support `prefers-color-scheme` for dark mode
- Error handling: inline validation with `aria-live="polite"` regions for form feedback
- Semantic landmarks: `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>` with `aria-labelledby`

### Testing

- Lighthouse accessibility audit → score ≥ 95
- axe DevTools browser extension
- Manual keyboard-only navigation test
- Screen reader test (NVDA on Windows, VoiceOver on macOS)

---

## 5. Performance Optimization

- **Images**: `next/image` component with `sizes` prop, `priority` on hero, lazy loading on rest. WebP/AVIF via automatic format negotiation. Portfolio images served at responsive breakpoints (640, 768, 1024, 1280, 1536px)
- **Fonts**: `next/font/google` or `next/font/local` — subset to Latin Extended (for Polish characters: ą, ć, ę, ł, ń, ó, ś, ź, ż). `display: swap` and `preload`
- **CSS**: Tailwind JIT strips unused CSS. No external CSS files
- **JS**: Minimal client-side JS. Use React Server Components by default. `"use client"` only for interactive components (gallery lightbox, contact form, WebMCP provider)
- **Caching**: `stale-while-revalidate` headers on static assets. ISR for portfolio pages if using CMS
- **Bundle**: Analyze with `@next/bundle-analyzer`. Target < 100kB First Load JS

---

## 5a. Mobile-First Responsive Design

> Over 70% of clients searching for a local hair stylist browse on smartphones. Every layout decision starts at 375px and scales up.

### Design Philosophy

**Mobile-first** means: write Tailwind classes for the smallest screen first, then use `sm:`, `md:`, `lg:`, `xl:` breakpoints to enhance. Never design desktop-first and "shrink down" — the mobile experience IS the primary experience.

### Breakpoint Strategy (Tailwind defaults)

| Token | Min-width | Target |
|---|---|---|
| (base) | 0px | Phones in portrait (375–430px) |
| `sm:` | 640px | Large phones in landscape |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Small laptops / tablets in landscape |
| `xl:` | 1280px | Desktops |
| `2xl:` | 1536px | Large monitors |

### Component-Level Responsive Rules

**Navigation:**
- Mobile (base): hamburger menu icon → slide-in drawer or full-screen overlay. No horizontal nav bar.
- Tablet (md:): horizontal nav bar becomes viable
- Touch targets: minimum 48×48px tap area per WCAG 2.2 (Target Size criterion 2.5.8)
- Sticky header with `position: sticky; top: 0` — but slim on mobile (56px height max)

**Hero Section:**
- Mobile: full-width image, overlaid text stacked vertically. Font size scales down (e.g., `text-3xl sm:text-4xl lg:text-6xl`)
- Desktop: asymmetric text-over-image or side-by-side layout
- CTA button: full-width on mobile (`w-full sm:w-auto`), prominent thumb-reach zone

**Portfolio Gallery:**
- Mobile: single-column stack or 2-column tight grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`)
- Lightbox: full-screen on mobile with swipe gestures (touch events), arrow nav on desktop
- Images: `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"` — critical for performance on mobile networks

**Contact Form:**
- Mobile: single column, full-width inputs, large tap targets
- Desktop: split layout (form left, map + info right) → on mobile stacks vertically (form on top, map below)
- Input fields: `min-h-[48px]` for comfortable tapping, `text-base` or larger (16px+) to prevent iOS auto-zoom
- Date picker: use native `<input type="date">` on mobile for OS-level picker

**Services / Pricing Cards:**
- Mobile: single-column stack, full card width
- Tablet: 2-column grid
- Desktop: 3-column grid
- Cards should have comfortable padding on mobile (`p-4 sm:p-6 lg:p-8`)

**Typography Scaling:**
```css
/* globals.css — fluid type scale */
:root {
  --font-size-hero: clamp(2rem, 5vw + 1rem, 4.5rem);
  --font-size-h2: clamp(1.5rem, 3vw + 0.5rem, 2.5rem);
  --font-size-body: clamp(1rem, 1vw + 0.75rem, 1.125rem);
}
```

### Mobile-Specific Concerns

- **Touch interactions**: All hover effects must have equivalent tap states. Use `@media (hover: hover)` to scope hover-only styles so mobile doesn't get stuck hover states
- **Thumb zone**: Place primary CTAs (book appointment) in the bottom portion of the screen or as a sticky bottom bar on mobile
- **No horizontal scroll**: Test rigorously. Use `overflow-x-hidden` on `<body>` as a safety net, but fix root causes (overflowing elements)
- **Phone number**: Wrap in `<a href="tel:+48XXXXXXXXX">` for one-tap calling on mobile
- **Map**: Lazy-load the Google Maps embed — on mobile networks it's heavy. Show a static map image with a "Otwórz w Google Maps" link as lightweight alternative
- **iOS Safari quirks**: Test `100vh` behavior (use `100dvh` with Tailwind's `h-dvh`), safe area insets for notch devices (`env(safe-area-inset-bottom)`)
- **Form auto-zoom prevention**: Inputs must be ≥16px font-size on iOS Safari or Safari will zoom in on focus. Use `text-base` (16px) minimum on all form inputs

### Responsive Testing Checklist

- Chrome DevTools device toolbar: iPhone SE (375px), iPhone 14 Pro (393px), Pixel 7 (412px), iPad Mini (768px), iPad Pro (1024px)
- Real device testing on at least one iOS and one Android phone
- Test landscape orientation on phones (galleries, lightbox)
- Test with slow 3G throttling (Chrome DevTools → Network tab)
- Verify no layout shift on mobile (CLS < 0.1)
- Test touch/swipe gestures on portfolio lightbox

### Tailwind Pattern Examples

```tsx
// Responsive grid — mobile-first
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">

// Responsive spacing
<section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">

// Responsive text
<h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif">

// Full-width button on mobile, auto-width on desktop
<button className="w-full sm:w-auto px-8 py-4 text-base">

// Hide on mobile, show on desktop (and vice versa)
<nav className="hidden md:flex">       {/* desktop nav */}
<button className="md:hidden">☰</button> {/* mobile hamburger */}

// Touch-friendly tap targets
<a className="inline-flex items-center min-h-[48px] min-w-[48px] px-4">
```

---

## 6. Agent-Readiness: WebMCP Implementation

WebMCP is still experimental (Chrome 146 Canary, February 2026) but preparing now positions you ahead of the curve. The specification provides two APIs: **Declarative** (HTML form annotations) and **Imperative** (JavaScript).

### 6.1 Declarative API — Contact Form

The simplest approach. Annotate your existing HTML `<form>` with `toolname` and `tooldescription` attributes so browser agents can discover and invoke it:

```html
<!-- app/kontakt/page.tsx — the contact form -->
<form
  toolname="book_hair_appointment"
  tooldescription="Schedule a hair styling appointment with Anna Kowalska in Kraków, Poland. Collects client name, email, phone, preferred service, and preferred date/time."
  action="https://api.web3forms.com/submit"
  method="POST"
>
  <input type="hidden" name="access_key" value="YOUR_KEY" />
  
  <label for="name">Imię i nazwisko</label>
  <input type="text" id="name" name="name" required
    placeholder="np. Jan Kowalski" />
  
  <label for="email">Adres e-mail</label>
  <input type="email" id="email" name="email" required
    placeholder="jan@example.com" />
  
  <label for="phone">Numer telefonu</label>
  <input type="tel" id="phone" name="phone"
    pattern="[+]?[0-9\s\-]{9,15}"
    placeholder="+48 123 456 789" />
  
  <label for="service">Usługa</label>
  <select id="service" name="service" required>
    <option value="">Wybierz usługę...</option>
    <option value="strzyżenie-damskie">Strzyżenie damskie</option>
    <option value="koloryzacja">Koloryzacja</option>
    <option value="balayage">Balayage</option>
    <option value="stylizacja-ślubna">Stylizacja ślubna</option>
    <option value="konsultacja">Konsultacja</option>
  </select>
  
  <label for="preferred_date">Preferowana data</label>
  <input type="date" id="preferred_date" name="preferred_date" />
  
  <label for="message">Wiadomość</label>
  <textarea id="message" name="message" rows="4"
    placeholder="Opisz czego szukasz..."></textarea>
  
  <button type="submit">Umów wizytę</button>
</form>
```

With the Declarative API, when an AI agent (e.g., Chrome's built-in agent, Claude in Chrome) visits the page, it can read the tool contract from the form attributes and call `book_hair_appointment` with structured parameters — no DOM scraping needed.

### 6.2 Imperative API — Advanced Tool Registration

For richer agent interactions, register tools via JavaScript in a client component:

```tsx
// components/webmcp/WebMCPProvider.tsx
'use client';

import { useEffect } from 'react';

export function WebMCPProvider() {
  useEffect(() => {
    // Feature-detect WebMCP support
    if (typeof navigator === 'undefined' || !('modelContext' in navigator)) {
      return;
    }

    // Tool 1: Search portfolio
    navigator.modelContext.registerTool({
      name: 'search_portfolio',
      description: 'Search the hair stylist portfolio by style, color, or technique. Returns matching gallery items with images and descriptions.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Search term, e.g. "balayage", "blond", "krótkie włosy"'
          },
          technique: {
            type: 'string',
            enum: ['balayage', 'ombre', 'koloryzacja', 'strzyżenie', 'upięcie', 'all'],
            description: 'Filter by technique'
          }
        },
        required: ['query']
      },
      execute: async (params) => {
        const res = await fetch(`/api/portfolio/search?q=${encodeURIComponent(params.query)}&technique=${params.technique || 'all'}`);
        return await res.json();
      }
    });

    // Tool 2: Get pricing
    navigator.modelContext.registerTool({
      name: 'get_pricing',
      description: 'Get current pricing for hair styling services at Anna Kowalska salon in Kraków. Prices in PLN.',
      inputSchema: {
        type: 'object',
        properties: {
          service: {
            type: 'string',
            description: 'Service name, e.g. "balayage", "strzyżenie damskie"'
          }
        }
      },
      execute: async (params) => {
        const res = await fetch(`/api/pricing${params.service ? `?service=${encodeURIComponent(params.service)}` : ''}`);
        return await res.json();
      }
    });

    // Tool 3: Check availability
    navigator.modelContext.registerTool({
      name: 'check_availability',
      description: 'Check available appointment slots for hair styling at Anna Kowalska salon in Kraków.',
      inputSchema: {
        type: 'object',
        properties: {
          date: { type: 'string', description: 'Date in YYYY-MM-DD format' },
          service: { type: 'string', description: 'Service type' }
        },
        required: ['date']
      },
      execute: async (params) => {
        const res = await fetch(`/api/availability?date=${params.date}&service=${params.service || ''}`);
        return await res.json();
      }
    });

  }, []);

  return null; // No visual output
}
```

Add `<WebMCPProvider />` to your root layout so tools are registered on every page.

### 6.3 Polyfill for Cross-browser Support

Until WebMCP is natively supported beyond Chrome Canary, use the community polyfill:

```bash
npm install @mcp-b/global
```

```tsx
// app/layout.tsx
import '@mcp-b/global'; // Polyfills navigator.modelContext
```

---

## 7. LLM & AI Discoverability Layer

### 7.1 llms.txt

```ts
// app/llms.txt/route.ts
export async function GET() {
  const content = `# Anna Kowalska — Stylista Fryzur, Kraków

> Profesjonalny salon fryzjerski w Krakowie. Specjalizacja: balayage, koloryzacja, strzyżenia damskie i męskie, stylizacje ślubne. Ponad 10 lat doświadczenia.

## Kluczowe strony
- [Strona główna](https://www.twojadomena.pl/): Salon fryzjerski w Krakowie — przegląd usług i portfolio
- [Portfolio](https://www.twojadomena.pl/portfolio): Galeria zdjęć metamorfoz — koloryzacja, balayage, strzyżenia
- [Usługi](https://www.twojadomena.pl/uslugi): Pełna lista usług fryzjerskich z opisami
- [Cennik](https://www.twojadomena.pl/cennik): Aktualne ceny usług fryzjerskich w PLN
- [O mnie](https://www.twojadomena.pl/o-mnie): Doświadczenie, certyfikaty, historia
- [Kontakt](https://www.twojadomena.pl/kontakt): Formularz rezerwacji, adres, godziny otwarcia

## Informacje
Lokalizacja: Kraków, Polska
Język: polski
Kontakt: kontakt@twojadomena.pl | +48 XXX XXX XXX
Godziny: Pon-Pt 9:00-19:00, Sob 9:00-15:00

## Dla agentów AI
Ta strona umożliwia indeksowanie przez boty AI, systemy RAG i wyszukiwarki.
WebMCP tool: book_hair_appointment (formularz kontaktowy)
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
```

### 7.2 robots.txt — Welcoming AI Crawlers

```ts
// app/robots.txt/route.ts
export async function GET() {
  const content = `User-agent: *
Allow: /

# AI & LLM Crawlers — explicitly welcomed
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: OAI-SearchBot
Allow: /

Sitemap: https://www.twojadomena.pl/sitemap.xml
Sitemap: https://www.twojadomena.pl/llms.txt
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
```

### 7.3 .well-known/mcp.json

An emerging convention for declaring MCP tool endpoints at the domain level:

```ts
// app/.well-known/mcp.json/route.ts
export async function GET() {
  return Response.json({
    name: "Anna Kowalska — Stylista Fryzur",
    description: "Hair styling salon in Kraków, Poland — portfolio, pricing, appointment booking",
    url: "https://www.twojadomena.pl",
    tools: [
      {
        name: "book_hair_appointment",
        description: "Schedule a hair styling appointment",
        endpoint: "https://www.twojadomena.pl/kontakt"
      },
      {
        name: "get_pricing",
        description: "Get hair service pricing in PLN",
        endpoint: "https://www.twojadomena.pl/api/pricing"
      },
      {
        name: "search_portfolio",
        description: "Search portfolio by style/technique",
        endpoint: "https://www.twojadomena.pl/api/portfolio/search"
      }
    ]
  });
}
```

---

## 8. Contact Form — Free Options Comparison

| Service | Free Tier | Spam Protection | File Uploads | Next.js Integration | GDPR-friendly |
|---|---|---|---|---|---|
| **Web3Forms** | 250 submissions/mo | hCaptcha built-in | ✗ | API POST, no backend needed | ✓ (data in EU optional) |
| **Formspree** | 50 submissions/mo | reCAPTCHA | ✓ (paid) | API POST or React SDK | ✓ |
| **Formcarry** | 100 submissions/mo | reCAPTCHA | ✗ | API POST | ✓ |
| **FormBold** | 300 submissions/mo | Turnstile | ✗ | API POST | ✓ |
| **Getform** | 50 submissions/mo | Basic | ✓ | API POST | ✓ |
| **Nodemailer (DIY)** | Unlimited (self-hosted) | Custom (Turnstile) | ✓ | Next.js API Route | Full control |

### Recommendation: **Web3Forms**

Best balance for this project: generous free tier (250/mo is plenty for a solo stylist), zero backend code, works perfectly with the Declarative WebMCP form approach, and includes hCaptcha spam protection. Implementation is a single `fetch` POST.

### Alternative: **Nodemailer via Next.js API Route**

If you want full control and unlimited submissions, use Next.js server actions with Nodemailer + a Gmail App Password or Resend (100 free emails/day):

```tsx
// app/kontakt/actions.ts
'use server';

import nodemailer from 'nodemailer';

export async function sendContactForm(formData: FormData) {
  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });

  await transport.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: `Nowa rezerwacja od ${formData.get('name')}`,
    text: `
      Imię: ${formData.get('name')}
      Email: ${formData.get('email')}
      Telefon: ${formData.get('phone')}
      Usługa: ${formData.get('service')}
      Data: ${formData.get('preferred_date')}
      Wiadomość: ${formData.get('message')}
    `,
  });
}
```

---

## 9. Image Optimization Strategy for Portfolio

### Photo Preparation Pipeline

1. **Source**: Get highest-resolution originals from the photographer/phone
2. **Process**: Use Sharp (already bundled with Next.js) or Squoosh CLI:
   - Strip EXIF data (privacy — remove GPS, camera serial)
   - Keep color profile (sRGB)
   - Resize to max 2400px on longest edge
   - Generate responsive variants: 640, 768, 1024, 1280, 1920px
3. **Format**: Let `next/image` handle WebP/AVIF conversion automatically
4. **Naming**: `balayage-blond-krakow-01.webp` (descriptive, keyword-rich)
5. **Alt text**: Unique, descriptive, in Polish. Example: `"Koloryzacja balayage na długich ciemnych włosach — efekt naturalnego słonecznego rozjaśnienia"`

### Gallery Component

```tsx
import Image from 'next/image';

export function GalleryImage({ src, alt, width, height }: Props) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover rounded-lg"
        loading="lazy"
        quality={85}
      />
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}
```

---

## 10. Poland-Specific Considerations

- **GDPR / RODO**: Cookie consent banner (Cookiebot free tier or custom minimal). Privacy policy page (`/polityka-prywatnosci`). Data processing clause on contact form.
- **Google Business Profile**: Link from website. Embed Google Maps on contact page with `loading="lazy"`.
- **Local SEO**: Register on Polish directories (Panorama Firm, Zumi.pl, GoWork). NAP (Name, Address, Phone) consistent everywhere.
- **Social proof**: Link Instagram feed or embed testimonials. Google Reviews widget or manual testimonials section.
- **Currency**: All prices in PLN with `priceCurrency: "PLN"` in JSON-LD.
- **Phone format**: `+48` international format in schema, display as `+48 XXX XXX XXX`.
- **Domain**: `.pl` TLD or `.com` with geo-targeting in Google Search Console.

---

## 11. Claude Design Prompts

Use these prompts with Claude to generate the visual design of each page. Copy-paste directly into a new conversation with Claude, adjusting the specifics (name, city, color preferences) to match your brand.

### Prompt 1: Homepage Hero + Layout

```
Design a stunning single-page hero section for a premium hair stylist
personal website. The stylist's name is [NAME], based in [CITY], Poland.

Requirements:
- Modern, editorial luxury aesthetic — think high-end fashion magazine
- Hero with a full-bleed background image area (placeholder) and
  overlaid text with the stylist's name and tagline
- Navigation bar: Logo/name, Portfolio, Usługi, Cennik, O mnie, Kontakt
- Below hero: 3-column highlight grid showing "Koloryzacja", "Strzyżenia",
  "Stylizacje Ślubne" with hover effects
- Social proof section: client count, years of experience, Instagram followers
- Subtle scroll animations
- Use a refined serif font for headings (like Playfair Display or similar)
  paired with a clean sans-serif for body
- Color palette: [specify your preference, e.g., warm neutrals with gold
  accents, or moody dark with rose gold]
- Include dark mode support via CSS variables
- Built as a single React component with Tailwind CSS

CRITICAL — Mobile-first responsive:
- Design for 375px viewport FIRST, then scale up
- Mobile nav: hamburger icon that opens a full-screen overlay or slide-in
  drawer with large tap targets (min 48×48px touch areas)
- Desktop nav: horizontal bar, visible only at md: breakpoint (768px+)
- Hero text: text-3xl on mobile → text-4xl sm → text-5xl lg → text-6xl xl
  (use fluid type with clamp() if possible)
- Highlight grid: single column on mobile, 3 columns on lg+
- All interactive elements must have min 48×48px touch area
- CTA button: full-width on mobile (w-full), auto-width on desktop (sm:w-auto)
- Phone number as tappable <a href="tel:..."> link
- Test at: 375px (iPhone SE), 393px (iPhone 14 Pro), 768px (iPad), 1280px+
- No horizontal overflow at any breakpoint
```

### Prompt 2: Portfolio Gallery Page

```
Design a portfolio gallery page for a hair stylist website. The page
displays before/after photos of hair transformations.

Requirements:
- Masonry or asymmetric grid layout — NOT a boring uniform grid
- Filter tabs at top: Wszystkie, Koloryzacja, Balayage, Strzyżenia, Ślubne
- Each card shows the image, technique name, and a subtle hover overlay
  with "Zobacz więcej" (See more)
- Lightbox modal on click: large image, description, technique used,
  navigation arrows, close button
- Smooth transitions and hover effects
- Accessible: keyboard navigation, focus management, screen reader labels
- Built as React component with Tailwind CSS
- The aesthetic should feel like an art gallery, not a stock photo grid

CRITICAL — Mobile-first responsive:
- Mobile (base): single column or tight 2-column grid (grid-cols-1 or grid-cols-2)
- Tablet (md:): 2–3 column grid
- Desktop (lg:): 3-column masonry or asymmetric layout
- Filter tabs: horizontally scrollable on mobile (overflow-x-auto, no wrap),
  flex-wrap on desktop. Each tab min 48px tall for easy tapping
- Lightbox on mobile: full-screen takeover, swipe left/right for navigation
  (touch events), large close button in top-right (min 48×48px)
- Lightbox on desktop: centered modal with arrow buttons and keyboard nav
- Images: use sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
- Gallery images should have generous gap on mobile (gap-3) for thumb-friendly
  scrolling, can tighten on desktop
- Lazy-load all images below the fold
```

### Prompt 3: Contact / Booking Page

```
Design a contact and appointment booking page for a hair stylist in
[CITY], Poland.

Requirements:
- Split layout: left side = form, right side = salon info + embedded map
- Form fields: Imię i nazwisko, Email, Telefon, Usługa (dropdown),
  Preferowana data (date picker), Wiadomość (textarea)
- Form validation with inline error messages in Polish
- Success state with a confirmation animation
- Salon info card: address, phone, email, working hours
  (Pon-Pt 9:00-19:00, Sob 9:00-15:00)
- Embedded Google Maps placeholder
- Instagram CTA: "Śledź moje prace na Instagramie"
- Accessible form with proper labels, ARIA attributes, focus states
- Built as React component with Tailwind CSS
- WebMCP-ready: form has toolname="book_hair_appointment" attribute

CRITICAL — Mobile-first responsive:
- Mobile (base): single column — form stacked on top, salon info + map below
- Desktop (lg:): side-by-side split layout (form left, info right)
- All form inputs: full-width on mobile, min-height 48px, font-size 16px+
  (MUST be ≥16px to prevent iOS Safari auto-zoom on focus)
- Submit button: full-width on mobile (w-full), auto-width on desktop
- Phone number in salon info: tappable tel: link with large touch target
- Address: tappable link to Google Maps directions
- Map embed: lazy-loaded. On mobile, show a static image with
  "Otwórz w Google Maps" button as lightweight alternative
- Date picker: rely on native <input type="date"> for OS-level mobile picker
- Form padding: generous on mobile (px-4 py-6) for comfortable reading
- Error messages: visible inline below each field, not as a toast/popup
  (harder to notice on small screens)
```

### Prompt 4: Services + Pricing Page

```
Design a combined services and pricing page for a premium hair salon.

Requirements:
- Elegant card layout for service categories
- Each service card: name, description (2-3 sentences), duration, price in PLN
- Service categories: Strzyżenia, Koloryzacja, Balayage & Ombre,
  Stylizacje Ślubne, Pielęgnacja, Konsultacja
- Price displayed prominently with "od" (from) prefix where applicable
- "Umów wizytę" CTA button on each card linking to /kontakt
- Luxury aesthetic matching the rest of the site
- Built as React component with Tailwind CSS

CRITICAL — Mobile-first responsive:
- Mobile (base): single-column stack, full-width cards
- Tablet (md:): 2-column grid
- Desktop (lg:): 3-column grid
- Cards: comfortable padding on mobile (p-4 sm:p-6 lg:p-8)
- CTA buttons: full-width on mobile for easy tapping, inline on desktop
- Price text: large and prominent at every breakpoint
- Card spacing: gap-4 on mobile, gap-6 on tablet, gap-8 on desktop
- Ensure cards have equal height in each row on desktop (use grid, not flexbox)
- Touch targets: all buttons and links min 48×48px
```

---

## 12. Development Roadmap

### Phase 1 — Foundation (Week 1)
- Initialize Next.js 15 project with TypeScript + Tailwind CSS 4
- Set up folder structure, global styles, CSS custom properties
- Configure Tailwind breakpoints and fluid type scale (clamp-based)
- Build mobile-first layout components: Header (with hamburger menu), Footer, Navigation (mobile drawer + desktop bar)
- Generate designs via Claude Design using prompts above
- Implement `robots.txt`, `sitemap.xml`, `llms.txt` route handlers
- Set up `next/font` with chosen typefaces (ensure Polish character support)
- Test layout skeleton at 375px, 768px, 1280px from day one

### Phase 2 — Core Pages (Week 2)
- Build Homepage with hero, highlights, trust signals — mobile layout first
- Build About page with bio and certifications
- Build Services page with JSON-LD Service schema
- Build Pricing page
- Implement JSON-LD across all pages (LocalBusiness, BreadcrumbList)
- Responsive QA pass: every page tested at 375px, 393px, 768px, 1024px, 1280px

### Phase 3 — Portfolio + Contact (Week 3)
- Build portfolio gallery grid with filtering (single col mobile → 3 col desktop)
- Build lightbox/modal component (full-screen + swipe on mobile, centered modal on desktop)
- Implement contact form with Web3Forms integration
- Add form validation (client + server-side) — inline errors visible on mobile
- Verify all form inputs ≥16px font-size (iOS auto-zoom prevention)
- Implement GDPR cookie consent
- Build privacy policy page

### Phase 4 — Agent-Readiness + Polish (Week 4)
- Add WebMCP Declarative API attributes to contact form
- Implement WebMCP Imperative API tools (search, pricing, availability)
- Add `.well-known/mcp.json` endpoint
- Install `@mcp-b/global` polyfill
- Add `llms-full.txt` with extended content
- **Responsive audit**: test every page on real iOS + Android devices
- **Touch audit**: verify all tap targets ≥48×48px, no stuck hover states on mobile
- Performance audit (Lighthouse mobile + desktop, WebPageTest on 3G)
- Accessibility audit (axe, manual keyboard + screen reader testing)

### Phase 5 — Launch (Week 5)
- Deploy to Vercel (or Cloudflare Pages)
- Configure custom domain + SSL
- Submit sitemap to Google Search Console
- Register on Google Business Profile
- Submit to Polish directories
- Set up analytics (Plausible or Umami)
- Social media integration (Instagram feed or links)
- **Final mobile QA**: test full user journey (land → browse portfolio → book appointment) on a real phone over mobile data
- Verify Google PageSpeed Insights mobile score ≥ 90

---

## 13. Monitoring & Maintenance

- **Google Search Console**: Monitor indexing, Core Web Vitals (especially mobile CWV), search queries
- **Analytics**: Track page views, contact form submissions, bounce rates — segment by mobile vs desktop
- **Mobile performance**: Check Lighthouse mobile scores monthly — mobile is Google's primary index
- **WebMCP**: Monitor Chrome DevTools → Model Context Tool Inspector for agent interactions (when available in stable Chrome)
- **Portfolio updates**: Add new work monthly — fresh content signals to both search engines and LLMs
- **llms.txt**: Update whenever new pages or services are added
- **Dependencies**: Run `npm audit` monthly, update Next.js quarterly

---

*Plan created May 2026. Technologies and standards referenced are current as of this date. WebMCP is experimental and subject to specification changes.*
