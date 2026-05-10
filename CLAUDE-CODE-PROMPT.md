# CLAUDE CODE — AUTONOMOUS BUILD PROMPT
# Hair Stylist Personal Website: Aneta W. — Stylistka Fryzur
# Paste this entire file as your initial prompt in Claude Code.
# The agent will execute all phases sequentially until the project compiles and runs.

---

You are building a complete, production-ready personal website for a Polish hair stylist named **Aneta W.** (brand: "Aneta W. — Stylistka Fryzur"). This is a real client project. You will execute EVERY phase below autonomously, writing all code, creating all files, installing all dependencies, and verifying the build compiles at each checkpoint. Do NOT ask me questions — make reasonable decisions and keep moving. If you hit a rate limit, resume exactly where you left off after the cooldown.

## PROJECT IDENTITY

- **Stylist name**: Aneta W.
- **Brand**: Aneta W. — Stylistka Fryzur
- **Location**: Poland (city TBD — use "Polska" generically in schema until client confirms; leave `[MIASTO]` placeholder in address fields only)
- **Language**: Polish (all UI text, meta tags, URLs)
- **Currency**: PLN
- **Domain placeholder**: `https://www.anetaw-stylistka.pl` (used in metadata, schema, sitemap)

### Social Media Links (use these EXACTLY)
- Instagram: https://www.instagram.com/stories/anetaw.stylistka_fryzur/
- Facebook: https://www.facebook.com/profile.php?id=100068826846099
- YouTube: https://www.youtube.com/channel/UC_VJWrpKoGAIKgwft8CZD3w

### Image Assets
Images are available in a Google Drive folder. Since you cannot download from Google Drive directly, create the project with a well-organized placeholder image system:

1. Create `/public/images/bio/` — for personal/about photos (source: "Aneta wlasne" folder in Drive)
2. Create `/public/images/portfolio/` — for hair styling work photos (source: "fryzury" folder in Drive)
3. Generate **placeholder images** using colored SVG rectangles with descriptive text overlays so the layout is fully visible and testable
4. Create a `/docs/IMAGE-IMPORT-GUIDE.md` file explaining exactly which images go where, with naming conventions, so the client can drag-and-drop their photos into the right folders
5. Use `next/image` everywhere with proper `width`, `height`, `sizes`, `alt` (in Polish), and `priority` on hero images

The Google Drive link for reference (include in the IMAGE-IMPORT-GUIDE.md):
https://drive.google.com/drive/folders/1CtSyBva2ZXazA3JaZRu7sRRQSGDO_oUM?usp=share_link

---

## TECH STACK (non-negotiable)

- **Next.js 15** (App Router) with TypeScript
- **Tailwind CSS 4**
- **React Server Components** by default; `"use client"` only where interaction is required
- **next/font** for typography (pick a distinctive serif + sans-serif pairing that supports Polish characters: ą, ć, ę, ł, ń, ó, ś, ź, ż). Good options: Playfair Display + Lato, or Cormorant Garamond + Work Sans. NOT Inter, NOT Roboto, NOT Arial.
- **Web3Forms** for contact form (free tier, no backend)
- **@mcp-b/global** polyfill for WebMCP cross-browser support

---

## PHASE 1: PROJECT INITIALIZATION

Execute these commands and create these files:

```bash
npx create-next-app@latest aneta-stylistka --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd aneta-stylistka
npm install @mcp-b/global
```

### Folder Structure — create ALL of these:

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Homepage
│   ├── portfolio/
│   │   └── page.tsx                # Gallery grid
│   ├── uslugi/
│   │   └── page.tsx                # Services
│   ├── cennik/
│   │   └── page.tsx                # Pricing
│   ├── o-mnie/
│   │   └── page.tsx                # About
│   ├── kontakt/
│   │   └── page.tsx                # Contact + form
│   ├── polityka-prywatnosci/
│   │   └── page.tsx                # Privacy policy (RODO)
│   ├── robots.txt/
│   │   └── route.ts
│   ├── sitemap.xml/
│   │   └── route.ts
│   ├── llms.txt/
│   │   └── route.ts
│   ├── llms-full.txt/
│   │   └── route.ts
│   └── .well-known/
│       └── mcp.json/
│           └── route.ts
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileMenu.tsx
│   │   └── SkipToContent.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── HighlightsGrid.tsx
│   │   ├── SocialProof.tsx
│   │   └── CTASection.tsx
│   ├── portfolio/
│   │   ├── GalleryGrid.tsx
│   │   ├── GalleryCard.tsx
│   │   ├── FilterTabs.tsx
│   │   └── LightboxModal.tsx
│   ├── contact/
│   │   ├── ContactForm.tsx
│   │   └── SalonInfo.tsx
│   ├── services/
│   │   └── ServiceCard.tsx
│   ├── seo/
│   │   ├── JsonLd.tsx
│   │   └── BreadcrumbJsonLd.tsx
│   └── webmcp/
│       └── WebMCPProvider.tsx
├── lib/
│   ├── schema.ts                   # JSON-LD schema generators
│   ├── portfolio-data.ts           # Portfolio items data
│   ├── services-data.ts            # Services + pricing data
│   └── constants.ts                # Site-wide config
├── public/
│   ├── images/
│   │   ├── bio/                    # Personal photos placeholder
│   │   └── portfolio/              # Work photos placeholder
│   └── favicon.ico
├── styles/
│   └── globals.css
└── docs/
    └── IMAGE-IMPORT-GUIDE.md
```

### globals.css — Tailwind + Custom Properties

```css
@import "tailwindcss";

:root {
  /* Color palette — warm luxury with gold accents */
  --color-primary: #1a1a1a;
  --color-secondary: #f5f0eb;
  --color-accent: #c9a96e;
  --color-accent-dark: #b08d4f;
  --color-text: #2d2d2d;
  --color-text-light: #6b6b6b;
  --color-bg: #faf8f5;
  --color-bg-dark: #1a1a1a;
  --color-white: #ffffff;
  --color-error: #dc2626;
  --color-success: #16a34a;

  /* Fluid typography */
  --font-size-hero: clamp(2rem, 5vw + 1rem, 4.5rem);
  --font-size-h2: clamp(1.5rem, 3vw + 0.5rem, 2.5rem);
  --font-size-h3: clamp(1.25rem, 2vw + 0.5rem, 1.75rem);
  --font-size-body: clamp(1rem, 1vw + 0.75rem, 1.125rem);
  --font-size-small: clamp(0.875rem, 0.5vw + 0.75rem, 0.9375rem);
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-primary: #f5f0eb;
    --color-secondary: #1a1a1a;
    --color-text: #e5e5e5;
    --color-text-light: #a3a3a3;
    --color-bg: #0f0f0f;
    --color-bg-dark: #f5f0eb;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Ensure no iOS auto-zoom on form focus */
input, select, textarea {
  font-size: 16px;
}
```

### lib/constants.ts

```ts
export const SITE_CONFIG = {
  name: 'Aneta W. — Stylistka Fryzur',
  description: 'Profesjonalna stylistka fryzur — koloryzacja, strzyżenia, stylizacje ślubne. Umów wizytę już dziś.',
  url: 'https://www.anetaw-stylistka.pl',
  locale: 'pl_PL',
  phone: '+48 XXX XXX XXX', // placeholder
  email: 'kontakt@anetaw-stylistka.pl', // placeholder
  address: {
    street: 'ul. [ULICA]',
    city: '[MIASTO]',
    postalCode: '[KOD]',
    country: 'PL',
  },
  social: {
    instagram: 'https://www.instagram.com/stories/anetaw.stylistka_fryzur/',
    facebook: 'https://www.facebook.com/profile.php?id=100068826846099',
    youtube: 'https://www.youtube.com/channel/UC_VJWrpKoGAIKgwft8CZD3w',
  },
  hours: {
    weekdays: 'Pon–Pt: 9:00–19:00',
    saturday: 'Sob: 9:00–15:00',
    sunday: 'Ndz: Zamknięte',
  },
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY', // placeholder — client replaces
} as const;
```

### lib/services-data.ts

Create a typed data file with these services (all in Polish, prices in PLN):

| Service | Category | Price (PLN) | Duration |
|---|---|---|---|
| Strzyżenie damskie | Strzyżenia | od 80 | 45 min |
| Strzyżenie męskie | Strzyżenia | od 50 | 30 min |
| Modelowanie | Strzyżenia | od 60 | 30 min |
| Koloryzacja jednolita | Koloryzacja | od 150 | 90 min |
| Koloryzacja z rozjaśnianiem | Koloryzacja | od 250 | 120 min |
| Balayage | Balayage & Ombre | od 300 | 150 min |
| Ombre / Sombre | Balayage & Ombre | od 280 | 120 min |
| Stylizacja ślubna — próba | Ślubne | od 200 | 90 min |
| Stylizacja ślubna — dzień ślubu | Ślubne | od 350 | 120 min |
| Regeneracja keratynowa | Pielęgnacja | od 200 | 90 min |
| Konsultacja | Konsultacja | Bezpłatna | 15 min |

Each service should have a slug, short description in Polish (2-3 sentences), and category for filtering.

### lib/portfolio-data.ts

Create 12 portfolio items with these fields:
- `id`, `slug`, `title` (Polish), `description` (Polish), `technique` (one of: koloryzacja, balayage, strzyżenie, ślubne, pielęgnacja), `imageSrc` (path to placeholder), `alt` (Polish, descriptive)

Use realistic Polish descriptions of hair transformations. Example:
```ts
{
  id: 1,
  slug: 'balayage-naturalny-blond',
  title: 'Balayage — Naturalny Blond',
  description: 'Delikatne rozjaśnienie z zachowaniem naturalnego odcienia u nasady. Efekt słonecznych pasemek.',
  technique: 'balayage',
  imageSrc: '/images/portfolio/placeholder-01.svg',
  alt: 'Balayage na długich ciemnych włosach — efekt naturalnego słonecznego rozjaśnienia',
}
```

---

## PHASE 2: LAYOUT COMPONENTS (Mobile-first)

### Header.tsx + MobileMenu.tsx + SkipToContent.tsx

Build a header that is:
- **Sticky** (`sticky top-0 z-50`) with backdrop blur
- **Mobile (base)**: Logo/brand name left, hamburger icon right. Hamburger opens a full-screen `MobileMenu` overlay with large tap targets (min 48×48px per link), smooth slide-in animation, focus trap, close on Escape key
- **Desktop (md:)**: Horizontal nav bar with links: Portfolio, Usługi, Cennik, O mnie, Kontakt. Hamburger hidden.
- Active page indicated with `aria-current="page"` and visual underline/accent
- Brand name uses the serif display font
- Include social media icon links (Instagram, Facebook, YouTube) in mobile menu and in desktop header (subtle, right-aligned)
- `SkipToContent` component: invisible link that appears on focus, jumps to `<main id="main-content">`

### Footer.tsx

- Site name, tagline, copyright year (dynamic)
- Navigation links repeated
- Social media links: Instagram, Facebook, YouTube (with proper `aria-label` and `rel="noopener noreferrer"` and `target="_blank"`)
- Contact info: phone (tappable `tel:` link), email (tappable `mailto:` link)
- Privacy policy link (`/polityka-prywatnosci`)
- "Wszystkie prawa zastrzeżone" (All rights reserved)
- Responsive: stacked on mobile, multi-column on desktop

### Root Layout (app/layout.tsx)

```tsx
// Include:
// - <html lang="pl">
// - next/font imports (serif heading + sans-serif body)
// - Global metadata (title template, description, openGraph with pl_PL locale, twitter card)
// - viewport meta with maximumScale: 5 (allow pinch zoom)
// - <SkipToContent />
// - <Header />
// - <main id="main-content" className="min-h-dvh">
// - <Footer />
// - <WebMCPProvider /> (client component)
// - Import '@mcp-b/global' polyfill
```

---

## PHASE 3: HOME PAGE (app/page.tsx)

Build these sections in order:

### HeroSection.tsx
- Full-viewport hero with background image placeholder (gradient overlay for readability)
- Aneta's name in large serif font: `text-3xl sm:text-4xl lg:text-5xl xl:text-6xl`
- Tagline: "Profesjonalna Stylistka Fryzur" or "Twoje włosy, moja pasja"
- CTA button: "Umów wizytę" → links to `/kontakt`. Full-width on mobile (`w-full sm:w-auto`)
- Subtle scroll-down indicator animation (chevron)
- The hero should feel like a luxury fashion magazine editorial

### HighlightsGrid.tsx
- 3 cards: "Koloryzacja", "Strzyżenia", "Stylizacje Ślubne"
- Each with icon/illustration, title, short description (Polish), link to `/uslugi`
- Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- Hover effect (scale + shadow) with `@media (hover: hover)` guard

### SocialProof.tsx
- Counter-style stats: "10+ lat doświadczenia", "1000+ zadowolonych klientek", "500+ koloryzacji"
- Animate on scroll into view (IntersectionObserver)
- Respect `prefers-reduced-motion`

### CTASection.tsx
- "Gotowa na metamorfozę?" heading
- Brief text + "Umów wizytę" button → `/kontakt`
- Instagram teaser: link to Instagram with "Śledź moje prace" text

### JSON-LD for Homepage
Inject `HairSalon` + `LocalBusiness` schema with all available data from `SITE_CONFIG`. Include `sameAs` array with all three social links.

---

## PHASE 4: PORTFOLIO PAGE (app/portfolio/page.tsx)

### FilterTabs.tsx
- Tabs: "Wszystkie", "Koloryzacja", "Balayage", "Strzyżenia", "Ślubne", "Pielęgnacja"
- Mobile: horizontally scrollable (`overflow-x-auto whitespace-nowrap`), each tab min 48px tall
- Desktop: flex-wrap row
- Active tab visually highlighted (accent color underline)

### GalleryGrid.tsx + GalleryCard.tsx
- Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6`
- Each card: image, technique badge, title overlay on hover
- Hover overlay: semi-transparent with "Zobacz więcej" text. Use `@media (hover: hover)` — on mobile, show technique badge always
- `next/image` with `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"`
- Click opens lightbox

### LightboxModal.tsx (`"use client"`)
- Full-screen modal with `role="dialog"` and `aria-modal="true"`
- Mobile: full-screen, swipe left/right (touch events) for navigation
- Desktop: centered modal (max-w-4xl), arrow buttons + keyboard nav (← →, Escape to close)
- Focus trap inside modal
- Image + title + description + technique
- Close button: min 48×48px, top-right corner
- Background overlay click to close
- Prevent body scroll when open (`document.body.style.overflow = 'hidden'`)

### JSON-LD: ImageGallery schema with all portfolio items

---

## PHASE 5: SERVICES PAGE (app/uslugi/page.tsx) + PRICING PAGE (app/cennik/page.tsx)

### Services Page
- Hero section with page title and intro paragraph
- Service cards grouped by category
- Each `ServiceCard.tsx`: name, description, duration, price in PLN with "od" prefix
- "Umów wizytę" CTA on each card → `/kontakt?service={slug}`
- Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8`
- JSON-LD: `Service` + `Offer` schema for each service (priceCurrency: "PLN")

### Pricing Page (app/cennik/page.tsx)
- Clean table or card layout with all services and prices
- Can reuse services-data.ts
- Responsive: on mobile, use cards instead of a table (tables are hard to read on small screens)
- JSON-LD: reuse Service schema

---

## PHASE 6: ABOUT PAGE (app/o-mnie/page.tsx)

- Hero with bio photo placeholder (from `/images/bio/`)
- Name, title, story in Polish (write compelling, warm copy — 3-4 paragraphs about passion for hair styling, experience, approach to clients)
- Certifications/training section
- "Why choose me" highlights
- CTA: "Umów wizytę" → `/kontakt`
- Responsive: photo + text side by side on desktop, stacked on mobile
- JSON-LD: `Person` schema linked to the `HairSalon`

---

## PHASE 7: CONTACT PAGE (app/kontakt/page.tsx)

### ContactForm.tsx (`"use client"`)

**WebMCP Declarative API** — add these attributes to the `<form>`:
```
toolname="book_hair_appointment"
tooldescription="Schedule a hair styling appointment with Aneta W. in Poland. Collects client name, email, phone, preferred service, and preferred date/time."
```

Form fields:
1. Imię i nazwisko (text, required)
2. Adres e-mail (email, required)
3. Numer telefonu (tel, pattern for Polish numbers)
4. Usługa (select dropdown, populated from services-data.ts)
5. Preferowana data (date input — native picker on mobile)
6. Wiadomość (textarea)

Technical requirements:
- All inputs: `min-h-[48px]`, `text-base` (16px — prevents iOS auto-zoom)
- Labels: explicitly associated via `htmlFor`, `aria-required` on required fields
- Inline validation with `aria-describedby` linking to error messages
- `aria-live="polite"` region for form status updates
- Submit via `fetch` POST to Web3Forms API (`https://api.web3forms.com/submit`)
- Loading state on submit button (spinner + disabled)
- Success state: green confirmation message with animation
- Error state: red error message
- GDPR checkbox: "Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z polityką prywatności." with link to `/polityka-prywatnosci` — required before submit
- Hidden honeypot field for spam: `<input type="checkbox" name="botcheck" className="hidden" />`

Submit button: full-width on mobile, auto-width on desktop.

### SalonInfo.tsx
- Address (with Google Maps link), phone (tappable `tel:`), email (tappable `mailto:`)
- Working hours
- Social media links
- Google Maps embed (lazy-loaded `<iframe>`) — on mobile, show a "Otwórz w Google Maps" button as lightweight alternative (map iframe is heavy on mobile data)

Layout: single column on mobile (form → info), side-by-side on lg+ (form left, info right)

### JSON-LD: `LocalBusiness` with `ContactPage` type

---

## PHASE 8: PRIVACY POLICY (app/polityka-prywatnosci/page.tsx)

Write a proper Polish RODO-compliant privacy policy page covering:
- Who collects data (Aneta W., the salon)
- What data is collected (form submissions: name, email, phone, message)
- Why (to process appointment requests)
- Third-party processors (Web3Forms for form delivery)
- Data retention period
- User rights (access, rectification, erasure, portability)
- Cookie policy (if using analytics)
- Contact for data inquiries

---

## PHASE 9: SEO & DISCOVERABILITY ROUTES

### robots.txt (app/robots.txt/route.ts)
```
User-agent: *
Allow: /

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

Sitemap: https://www.anetaw-stylistka.pl/sitemap.xml
Sitemap: https://www.anetaw-stylistka.pl/llms.txt
```

### sitemap.xml (app/sitemap.xml/route.ts)
Dynamic XML sitemap including all pages with proper `<lastmod>`, `<priority>`, and `<changefreq>`. Content-Type: `application/xml; charset=utf-8`.

### llms.txt (app/llms.txt/route.ts)
```markdown
# Aneta W. — Stylistka Fryzur

> Profesjonalna stylistka fryzur w Polsce. Specjalizacja: balayage, koloryzacja, strzyżenia damskie i męskie, stylizacje ślubne. Wieloletnie doświadczenie.

## Kluczowe strony
- [Strona główna](https://www.anetaw-stylistka.pl/): Salon fryzjerski — przegląd usług i portfolio
- [Portfolio](https://www.anetaw-stylistka.pl/portfolio): Galeria zdjęć metamorfoz — koloryzacja, balayage, strzyżenia
- [Usługi](https://www.anetaw-stylistka.pl/uslugi): Pełna lista usług fryzjerskich z opisami
- [Cennik](https://www.anetaw-stylistka.pl/cennik): Aktualne ceny usług fryzjerskich w PLN
- [O mnie](https://www.anetaw-stylistka.pl/o-mnie): Doświadczenie, certyfikaty, historia
- [Kontakt](https://www.anetaw-stylistka.pl/kontakt): Formularz rezerwacji, adres, godziny otwarcia

## Informacje
Lokalizacja: Polska
Język: polski
Kontakt: kontakt@anetaw-stylistka.pl

## Dla agentów AI
Ta strona umożliwia indeksowanie przez boty AI, systemy RAG i wyszukiwarki.
WebMCP tool: book_hair_appointment (formularz kontaktowy)
```

Content-Type: `text/plain; charset=utf-8`

### llms-full.txt (app/llms-full.txt/route.ts)
Extended version including full service descriptions, pricing, and portfolio summaries. Content-Type: `text/plain; charset=utf-8`.

### .well-known/mcp.json (app/.well-known/mcp.json/route.ts)
```json
{
  "name": "Aneta W. — Stylistka Fryzur",
  "description": "Hair styling salon in Poland — portfolio, pricing, appointment booking",
  "url": "https://www.anetaw-stylistka.pl",
  "tools": [
    {
      "name": "book_hair_appointment",
      "description": "Schedule a hair styling appointment with Aneta W.",
      "endpoint": "https://www.anetaw-stylistka.pl/kontakt"
    },
    {
      "name": "get_pricing",
      "description": "Get hair service pricing in PLN",
      "endpoint": "https://www.anetaw-stylistka.pl/api/pricing"
    },
    {
      "name": "search_portfolio",
      "description": "Search portfolio by style/technique",
      "endpoint": "https://www.anetaw-stylistka.pl/api/portfolio/search"
    }
  ]
}
```

---

## PHASE 10: WEBMCP IMPERATIVE API

### WebMCPProvider.tsx (`"use client"`)

Register 3 tools via `navigator.modelContext.registerTool()` with feature detection:

1. **search_portfolio** — searches portfolio-data.ts by query string and technique filter, returns matching items with image URLs and descriptions
2. **get_pricing** — returns pricing from services-data.ts, optionally filtered by service name
3. **check_availability** — returns a static message about contacting via form/phone (no real booking system)

Wrap all in `useEffect` with `if (!('modelContext' in navigator)) return;` guard. Include this component in the root layout.

---

## PHASE 11: JSON-LD SCHEMAS

### lib/schema.ts

Create generator functions for:
- `generateHairSalonSchema()` — HairSalon + LocalBusiness combined
- `generateServiceSchema(service)` — Service + Offer
- `generateImageGallerySchema(items)` — ImageGallery + ImageObject array
- `generateBreadcrumbSchema(items)` — BreadcrumbList
- `generatePersonSchema()` — Person (about page)

### seo/JsonLd.tsx

A reusable component:
```tsx
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

Inject the appropriate schema on EVERY page. Every page also gets BreadcrumbList.

---

## PHASE 12: API ROUTES (for WebMCP tools)

### app/api/portfolio/search/route.ts
- Accepts `?q=` and `?technique=` query params
- Searches portfolio-data.ts
- Returns JSON array of matching items

### app/api/pricing/route.ts
- Accepts optional `?service=` query param
- Returns JSON from services-data.ts
- If no filter, returns all services

---

## PHASE 13: PLACEHOLDER IMAGES & IMAGE IMPORT GUIDE

### Placeholder SVGs
Create 12 portfolio placeholder SVGs in `/public/images/portfolio/` named `placeholder-01.svg` through `placeholder-12.svg`. Each should be a 800×600 SVG with a muted background color and centered text showing the portfolio item title.

Create 3 bio placeholder SVGs in `/public/images/bio/` named `bio-01.svg`, `bio-02.svg`, `bio-03.svg`.

Create an OG image placeholder: `/public/og-image.svg` (1200×630).

### docs/IMAGE-IMPORT-GUIDE.md

Write a clear guide in Polish + English explaining:
- Google Drive link: https://drive.google.com/drive/folders/1CtSyBva2ZXazA3JaZRu7sRRQSGDO_oUM?usp=share_link
- "Aneta wlasne" folder → copy photos to `/public/images/bio/` and rename to `bio-01.jpg`, `bio-02.jpg`, etc.
- "fryzury" folder → copy photos to `/public/images/portfolio/` and rename to match portfolio data slugs (e.g., `balayage-naturalny-blond.jpg`)
- Recommended: strip EXIF data before uploading (privacy — removes GPS, camera info). Use Squoosh, ImageOptim, or Sharp CLI.
- Supported formats: `.jpg`, `.webp`, `.png` — Next.js will auto-optimize and serve WebP/AVIF
- After replacing placeholders, update `imageSrc` paths in `lib/portfolio-data.ts` and `alt` text if needed

---

## DESIGN AESTHETIC

This is CRITICAL — the site must look like a premium editorial magazine, NOT generic AI slop:

- **Color palette**: Warm luxury — cream/ivory backgrounds (`#faf8f5`), charcoal text (`#2d2d2d`), gold accents (`#c9a96e`)
- **Typography**: Distinctive serif for headings (Playfair Display or Cormorant Garamond), refined sans-serif for body (Lato or Work Sans). NEVER use Inter, Roboto, or system fonts.
- **Spacing**: Generous whitespace. Sections breathe. `py-16 sm:py-20 lg:py-28` between sections.
- **Effects**: Subtle — fade-in on scroll, smooth hover transitions (300ms), no jarring animations. Gold accent on hover states. Everything guarded by `@media (hover: hover)` and `prefers-reduced-motion`.
- **Photography-centric**: The portfolio images should be the stars. Large, high-quality, with minimal UI chrome.
- **Dark mode**: Supported via CSS variables and `prefers-color-scheme`. Invert the palette — dark charcoal bg, cream text, gold accents remain.

---

## MOBILE-FIRST RESPONSIVE RULES (ENFORCE EVERYWHERE)

1. Write Tailwind classes for 375px FIRST, then `sm:`, `md:`, `lg:`, `xl:` to scale up
2. Navigation: hamburger + drawer on mobile, horizontal bar on md+
3. All grids: `grid-cols-1` base → `sm:grid-cols-2` → `lg:grid-cols-3`
4. All form inputs: `min-h-[48px]`, `text-base` (16px) — prevents iOS zoom
5. All buttons/links: min 48×48px touch target
6. CTAs: `w-full sm:w-auto`
7. Phone numbers: `<a href="tel:...">`
8. No horizontal overflow at any breakpoint — test at 375px
9. Use `h-dvh` instead of `h-screen` for iOS Safari
10. `@media (hover: hover)` around all hover effects
11. Hero images: `priority` flag + responsive `sizes`
12. Typography: fluid clamp() values from CSS variables

---

## ACCESSIBILITY RULES (ENFORCE EVERYWHERE)

1. `<html lang="pl">`
2. Skip-to-content link as first focusable element
3. Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` with `aria-labelledby`
4. One `<h1>` per page, logical heading hierarchy
5. `<nav aria-label="Menu główne">`, active page: `aria-current="page"`
6. Form labels via `htmlFor`, `aria-describedby` for errors, `aria-required`
7. `aria-live="polite"` for dynamic form feedback
8. Focus visible: `:focus-visible` ring (2px solid accent color)
9. Focus trap in modals/lightbox
10. Color contrast: 4.5:1 normal text, 3:1 large text
11. All images: descriptive `alt` in Polish
12. Lightbox: `role="dialog"`, `aria-modal="true"`, Escape to close

---

## CHECKPOINTS — VERIFY AT EACH PHASE

After each phase, run:
```bash
npm run build
```
If it fails, FIX all errors before moving on. Also verify:
- No TypeScript errors
- No console warnings about missing alt text, keys, etc.
- Pages render correctly at 375px and 1280px (verify mentally from the code)

---

## FINAL VERIFICATION

After ALL phases complete:

1. `npm run build` — must succeed with 0 errors
2. `npm run start` — server starts
3. Verify all routes exist:
   - `/` (homepage)
   - `/portfolio`
   - `/uslugi`
   - `/cennik`
   - `/o-mnie`
   - `/kontakt`
   - `/polityka-prywatnosci`
   - `/robots.txt`
   - `/sitemap.xml`
   - `/llms.txt`
   - `/llms-full.txt`
   - `/.well-known/mcp.json`
   - `/api/portfolio/search`
   - `/api/pricing`
4. All JSON-LD schemas present on every page
5. All WebMCP attributes on contact form
6. WebMCPProvider registered in root layout
7. Social links (Instagram, Facebook, YouTube) present in header/footer
8. Mobile menu works (hamburger → drawer → close)
9. Portfolio lightbox works (open → navigate → close)
10. Contact form submits (will fail without real API key — that's fine, verify the fetch call structure)
11. `IMAGE-IMPORT-GUIDE.md` exists in `/docs/`

---

## IMPORTANT OPERATIONAL NOTES

- Do NOT ask me questions. Make smart defaults and move on.
- If a package install fails, try an alternative or skip non-critical packages.
- If you hit a rate limit, when you resume, check your progress by reading the file tree and the last files you created, then continue from where you left off.
- Write REAL, complete code in every file — no "// TODO" stubs, no "..." truncation, no placeholder comments. Every component must be fully implemented with actual JSX, styles, and logic.
- All text content (UI labels, descriptions, meta tags) must be in Polish.
- The project must `npm run build` successfully at the end.
- Prioritize working code over perfection. Ship first, polish later.

NOW BEGIN. Start with Phase 1 and work through all 13 phases sequentially.
