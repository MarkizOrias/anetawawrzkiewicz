import { SITE_CONFIG } from './constants';
import type { Service } from './services-data';
import type { PortfolioItem } from './portfolio-data';

export function generateHairSalonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['HairSalon', 'LocalBusiness'],
    name: SITE_CONFIG.name,
    image: `${SITE_CONFIG.url}/images/bio/hero.jpg`,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '15:00',
      },
    ],
    priceRange: '$$',
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.youtube,
    ],
  };
}

export function generateServiceSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    provider: {
      '@type': 'HairSalon',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    description: service.description,
    offers: {
      '@type': 'Offer',
      price: service.price.replace('od ', '').replace('Bezpłatna', '0'),
      priceCurrency: 'PLN',
    },
  };
}

export function generateImageGallerySchema(items: PortfolioItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Portfolio — Koloryzacja, Balayage i Strzyżenia',
    description:
      'Galeria metamorfoz fryzjerskich — koloryzacja, balayage, strzyżenia i stylizacje ślubne.',
    image: items.map((item) => ({
      '@type': 'ImageObject',
      contentUrl: `${SITE_CONFIG.url}${item.imageSrc}`,
      description: item.description,
      name: item.title,
    })),
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Aneta W.',
    jobTitle: 'Stylistka Fryzur',
    url: SITE_CONFIG.url,
    worksFor: {
      '@type': 'HairSalon',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.youtube,
    ],
  };
}
