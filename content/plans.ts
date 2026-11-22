import { services, type Service } from './services.ts';

export type PlanAudience = 'residential' | 'commercial';

export interface Plan {
  /** Stable kebab-case plan identifier. */
  id: string;
  /** Target customer segment for the Residential/Commercial toggle. */
  audience: PlanAudience;
  /** Plan title displayed on the storefront glass pane. */
  name: string;
  /** Human-readable visit cadence. */
  frequency: string;
  /** Number of scheduled rounds per year (1–52). */
  visitsPerYear: number;
  /** Whole-dollar USD starting guide price (1–5000). */
  fromPrice: number;
  /** Unit label rendered beneath the price in mono. */
  priceUnit: string;
  /** Referenced service IDs from content/services.ts. */
  includes: string[];
  /** Optional extra detail shown on the plan pane. */
  note?: string;
  /** Exactly one plan per audience is marked featured (taller pane with prism hairline). */
  featured?: boolean;
  /** Set false to pause new enquiries for this plan and drop it from schema offers. */
  available: boolean;
}

/** Shared storey-based pricing assumptions reused on Plans and the Storey Gauge. */
export const storeySurcharges = {
  baseStoreys: 1,
  baseMaxPanes: 20,
  secondStoreyAdd: 60,
  thirdStoreyAdd: 90,
  thirdStoreyNote: 'Quoted after the walk-round for third-storey and hard-to-reach glass.',
} as const;

export const plans: Plan[] = [
  {
    id: 'one-off-sparkle',
    audience: 'residential',
    name: 'One-off Sparkle',
    frequency: 'single visit',
    visitsPerYear: 1,
    fromPrice: 239,
    priceUnit: 'per visit',
    includes: ['inside-outside', 'screens-tracks'],
    note: 'Ideal before hosting, listing a home, or clearing spring hail dust.',
    available: true,
  },
  {
    id: 'two-seasons',
    audience: 'residential',
    name: 'Two Seasons',
    frequency: 'spring + fall',
    visitsPerYear: 2,
    fromPrice: 209,
    priceUnit: 'per visit',
    includes: ['inside-outside', 'screens-tracks', 'gutter-clear'],
    note: 'Our most requested home plan: glass and gutters handled before summer storms and winter snow.',
    featured: true,
    available: true,
  },
  {
    id: 'four-seasons',
    audience: 'residential',
    name: 'Four Seasons',
    frequency: 'quarterly',
    visitsPerYear: 4,
    fromPrice: 159,
    priceUnit: 'per visit',
    includes: ['exterior-windows', 'downspout-flush'],
    note: 'Includes inside glass twice a year alongside four exterior pure-water rounds.',
    available: true,
  },
  {
    id: 'storefront-weekly',
    audience: 'commercial',
    name: 'Storefront Weekly',
    frequency: 'weekly',
    visitsPerYear: 52,
    fromPrice: 55,
    priceUnit: 'per visit',
    includes: ['storefront-glass'],
    note: 'Built for cafés, bakeries and street-front retail with busy entry doors.',
    available: true,
  },
  {
    id: 'storefront-fortnightly',
    audience: 'commercial',
    name: 'Storefront Fortnightly',
    frequency: 'every two weeks',
    visitsPerYear: 26,
    fromPrice: 65,
    priceUnit: 'per visit',
    includes: ['storefront-glass'],
    note: 'Steady kerbside clarity for clinics, studios and neighbourhood shops.',
    featured: true,
    available: true,
  },
  {
    id: 'low-rise-quarterly',
    audience: 'commercial',
    name: 'Low-rise Quarterly',
    frequency: 'quarterly',
    visitsPerYear: 4,
    fromPrice: 320,
    priceUnit: 'per visit',
    includes: ['low-rise-office', 'gutter-clear'],
    note: 'Exterior glass up to three storeys and roofline gutters on a predictable quarterly rhythm.',
    available: true,
  },
];

const KEBAB_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function plansByAudience(audience: PlanAudience, list: readonly Plan[] = plans): Plan[] {
  return list.filter(plan => plan.audience === audience);
}

export function validatePlans(
  list: readonly Plan[] = plans,
  knownServices: readonly Service[] = services,
): void {
  const serviceIds = new Set(knownServices.map(s => s.id));
  const seenIds = new Set<string>();
  const featuredCount: Record<PlanAudience, number> = { residential: 0, commercial: 0 };

  for (const plan of list) {
    if (!KEBAB_ID.test(plan.id)) throw new Error(`plans.${plan.id}: id must be kebab-case`);
    if (seenIds.has(plan.id)) throw new Error(`plans.${plan.id}: duplicate plan id`);
    seenIds.add(plan.id);

    if (plan.audience !== 'residential' && plan.audience !== 'commercial') {
      throw new Error(`plans.${plan.id}: audience must be residential or commercial`);
    }
    if (!plan.name.trim()) throw new Error(`plans.${plan.id}: name is required`);
    if (!plan.frequency.trim()) throw new Error(`plans.${plan.id}: frequency is required`);
    if (!plan.priceUnit.trim()) throw new Error(`plans.${plan.id}: priceUnit is required`);
    if (!Number.isInteger(plan.visitsPerYear) || plan.visitsPerYear < 1 || plan.visitsPerYear > 52) {
      throw new Error(`plans.${plan.id}: visitsPerYear must be an integer from 1 to 52 (got ${plan.visitsPerYear})`);
    }
    if (!Number.isInteger(plan.fromPrice) || plan.fromPrice < 1 || plan.fromPrice > 5000) {
      throw new Error(`plans.${plan.id}: fromPrice must be an integer from 1 to 5000 (got ${plan.fromPrice})`);
    }
    if (!plan.includes.length) {
      throw new Error(`plans.${plan.id}: includes must reference at least one service ID`);
    }
    for (const serviceId of plan.includes) {
      if (!serviceIds.has(serviceId)) {
        throw new Error(`plans.${plan.id}: includes unknown service id "${serviceId}"`);
      }
    }
    if (typeof plan.available !== 'boolean') {
      throw new Error(`plans.${plan.id}: available must be a boolean`);
    }
    if (plan.featured) featuredCount[plan.audience] += 1;
  }

  for (const audience of ['residential', 'commercial'] as const) {
    if (featuredCount[audience] !== 1) {
      throw new Error(`plans (${audience}): expected exactly one featured plan (found ${featuredCount[audience]})`);
    }
  }

  if (storeySurcharges.baseMaxPanes <= 0 || storeySurcharges.secondStoreyAdd <= 0 || storeySurcharges.thirdStoreyAdd <= 0) {
    throw new Error('plans.storeySurcharges: values must be positive integers');
  }
}
