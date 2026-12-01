import { business } from '../content/business.ts';
import { plans, type Plan } from '../content/plans.ts';
import { services, type Service } from '../content/services.ts';
import { absoluteUrl } from './paths.ts';

/**
 * Schema.org HomeAndConstructionBusiness derived from typed content.
 * - areaServed mirrors business.areaServed
 * - openingHoursSpecification mirrors business.hours (phone/office call hours)
 * - hasOfferCatalog includes available plans only
 * - makesOffer includes available individual services only
 */
export function businessStructuredData(
  planList: readonly Plan[] = plans,
  serviceList: readonly Service[] = services,
) {
  const url = absoluteUrl('/');
  const image = url ? `${url.replace(/\/$/, '')}/og.png` : undefined;
  const availablePlans = planList.filter(plan => plan.available);
  const availableServices = serviceList.filter(service => service.available);
  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: business.name,
    description: business.introduction,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(image ? { image } : {}),
    ...(business.areaServed.length
      ? {
          areaServed: business.areaServed.map(area => ({
            '@type': 'Place',
            name: area,
          })),
        }
      : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Window and gutter cleaning plans',
      itemListElement: availablePlans.map(plan => ({
        '@type': 'Offer',
        name: `${plan.name} (${plan.audience})`,
        price: plan.fromPrice,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        itemOffered: {
          '@type': 'Service',
          name: plan.name,
          description: `${plan.frequency} (${plan.visitsPerYear} visits/year)${plan.note ? ` — ${plan.note}` : ''}`,
        },
      })),
    },
    makesOffer: availableServices.map(service => ({
      '@type': 'Offer',
      name: service.name,
      price: service.fromPrice,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      itemOffered: {
        '@type': 'Service',
        name: service.name,
        description: `${service.summary} (${service.unit})`,
      },
    })),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
