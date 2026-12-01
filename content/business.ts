import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

/**
 * Shared business details. Name and description come from site.config.json;
 * setup literals live as top-level double-quoted exports below.
 */
export const businessName = config.name;
export const businessDescription = config.description;
export const businessShortName = config.name.replace(/\s+Window Cleaning$/i, '');
export const headline: string = "Windows so clear you'll check they're still there.";
export const introduction: string = "Streak-free glass and flowing gutters for Denver homes and storefronts, on a plan or a one-off visit.";
export const publicEmail = "hello@clearskieswindows.example";
export const publicPhone: string = "(303) 555-0186";
export const serviceRadiusNote: string = "20-mile radius of Denver Union Station";
export const serviceAreaText: string = "Denver, Lakewood, Wheat Ridge, Arvada, Westminster, Englewood, Littleton, Aurora (west of I-225), Golden";
export const openingSchedule: string = "Mo-Fr 07:30–17:30; Sa 08:00–12:00";
export const openingHours = parseOpeningHours(openingSchedule);
export const areaServedList = serviceAreaText.split(',').map(s => s.trim()).filter(Boolean);

export interface Business {
  /** Public display name; derived from site.config.json's name. */
  name: string;
  /** Compact wordmark text shown in the header and OG image. */
  shortName: string;
  /** Short headline for the home page hero. */
  tagline: string;
  /** Plain-text summary used on Home and as fallback metadata. */
  introduction: string;
  /** Public contact email, always visible on Contact and in the footer. */
  email: string;
  /** Public phone number for quote calls and office hours; blank hides it. */
  phone: string;
  /** Plain description of the service radius; blank hides it. */
  serviceRadiusNote: string;
  /** Suburbs and cities served; reused on Home, Contact, Footer and JSON-LD areaServed. */
  areaServed: string[];
  /** Seven weekday records for phone and office hours, or empty when blank. Same-day intervals only. */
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
  name: businessName,
  shortName: businessShortName,
  tagline: headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  serviceRadiusNote,
  areaServed: areaServedList,
  hours: openingHours,
  enquiries: {
    title: 'Ask for a quote',
    introduction: publicPhone
      ? "Send a quote enquiry for a one-off clean, a recurring plan, or a question about building height and access. We'll reply within one working day with a quote and suggested dates — nothing is scheduled until we confirm together by email or phone."
      : "Send a quote enquiry for a one-off clean, a recurring plan, or a question about building height and access. We'll reply within one working day with a quote and suggested dates — nothing is scheduled until we confirm together by email.",
    responseExpectation: publicPhone
      ? 'We reply within one working day with a quote and suggested dates. Nothing is scheduled until we confirm by email or phone.'
      : 'We reply within one working day with a quote and suggested dates. Nothing is scheduled until we confirm by email.',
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
  for (const key of ['name', 'shortName', 'tagline', 'introduction', 'email'] as const) {
    if (!data[key].trim()) throw new Error(`business.${key}: required`);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error(`business.email (${data.email}): valid public email required`);
  }
  for (const area of data.areaServed) {
    if (!area.trim()) throw new Error('business.areaServed: empty suburb entry');
  }
  if (data.hours.length > 0) {
    validateHours(data.hours);
  }
  if (!data.enquiries.title.trim()) throw new Error('business.enquiries.title: required');
  if (!data.enquiries.introduction.trim()) throw new Error('business.enquiries.introduction: required');
  if (!data.enquiries.responseExpectation.trim()) throw new Error('business.enquiries.responseExpectation: required');
  if (!data.enquiries.usefulToInclude.length) throw new Error('business.enquiries.usefulToInclude: include message guidance');
  for (const tip of data.enquiries.usefulToInclude) {
    if (!tip.trim()) throw new Error('business.enquiries.usefulToInclude: empty tip');
  }
}
