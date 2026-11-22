import { validateHours, type OpeningHours } from '../lib/hours.ts';

/**
 * Shared business details for Clear Skies Window Cleaning (fictitious Denver sample).
 * Update name here and in site.config.json together when renaming.
 */
export interface Business {
  /** Public display name; also update site.config.json's name when renaming. */
  name: string;
  /** Compact wordmark text shown in the header and OG image. */
  shortName: string;
  /** Short headline for the home page hero. */
  tagline: string;
  /** Plain-text summary used on Home and as fallback metadata. */
  introduction: string;
  /** Public contact email, always visible on Contact and in the footer. */
  email: string;
  /** Public phone number for quote calls and office hours. */
  phone: string;
  /** Plain description of the service radius around Denver. */
  serviceRadiusNote: string;
  /** Suburbs and cities served; reused on Home, Contact, Footer and JSON-LD areaServed. */
  areaServed: string[];
  /** Seven weekday records for phone and office hours (not crew work hours). Same-day intervals only. */
  hours: OpeningHours[];
  /** Contact and quote enquiry copy; the hosted Jamstacks form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Enquiry wording — never implies instant booking, confirmation or payment. */
    introduction: string;
    /** Response expectation shown in quote CTAs. */
    responseExpectation: string;
    /** Suggestions to include in the message body, not extra form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: 'Clear Skies Window Cleaning',
  shortName: 'Clear Skies',
  tagline: "Windows so clear you'll check they're still there.",
  introduction: 'Streak-free glass and flowing gutters for Denver homes and storefronts, on a plan or a one-off visit.',
  email: 'hello@clearskieswindows.example',
  phone: '(303) 555-0186',
  serviceRadiusNote: '20-mile radius of Denver Union Station',
  areaServed: [
    'Denver',
    'Lakewood',
    'Wheat Ridge',
    'Arvada',
    'Westminster',
    'Englewood',
    'Littleton',
    'Aurora (west of I-225)',
    'Golden',
  ],
  hours: [
    { day: 'Monday', opens: '07:30', closes: '17:30' },
    { day: 'Tuesday', opens: '07:30', closes: '17:30' },
    { day: 'Wednesday', opens: '07:30', closes: '17:30' },
    { day: 'Thursday', opens: '07:30', closes: '17:30' },
    { day: 'Friday', opens: '07:30', closes: '17:30' },
    { day: 'Saturday', opens: '08:00', closes: '12:00' },
    { day: 'Sunday' },
  ],
  enquiries: {
    title: 'Ask for a quote',
    introduction:
      "Send a quote enquiry for a one-off clean, a recurring plan, or a question about building height and access. We'll reply within one working day with a quote and suggested dates — nothing is scheduled until we confirm together by email or phone.",
    responseExpectation:
      "We reply within one working day with a quote and suggested dates. Nothing is scheduled until we confirm by email or phone.",
    usefulToInclude: [
      'Home or business, and the street or suburb',
      'Storeys and a rough pane count, or about how many windows',
      'Inside, outside or both, and whether gutters are included',
      "The plan you're interested in, or a one-off visit",
      'Access notes (gates, dogs, steep slopes, gutter guards)',
      'Preferred weeks',
    ],
  },
};

export function validateBusiness(data: Business = business): void {
  for (const key of ['name', 'shortName', 'tagline', 'introduction', 'email', 'phone', 'serviceRadiusNote'] as const) {
    if (!data[key].trim()) throw new Error(`business.${key}: required`);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error(`business.email (${data.email}): valid public email required`);
  }
  if (!data.areaServed.length) throw new Error('business.areaServed: list at least one service area');
  for (const area of data.areaServed) {
    if (!area.trim()) throw new Error('business.areaServed: empty suburb entry');
  }
  validateHours(data.hours);
  if (!data.enquiries.title.trim()) throw new Error('business.enquiries.title: required');
  if (!data.enquiries.introduction.trim()) throw new Error('business.enquiries.introduction: required');
  if (!data.enquiries.responseExpectation.trim()) throw new Error('business.enquiries.responseExpectation: required');
  if (!data.enquiries.usefulToInclude.length) throw new Error('business.enquiries.usefulToInclude: include message guidance');
  for (const tip of data.enquiries.usefulToInclude) {
    if (!tip.trim()) throw new Error('business.enquiries.usefulToInclude: empty tip');
  }
}
