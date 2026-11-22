/** Window/fixture illustration motif keys matching components/art/window-icons.tsx. */
export type WindowMotifId = 'double-hung' | 'picture' | 'skylight' | 'storefront' | 'gutter';

/** Stable kebab-case service group identifier. */
export type ServiceGroupId = 'windows' | 'commercial' | 'gutters' | 'extras';

export interface ServiceGroup {
  /** Stable kebab-case ID referenced by services and page anchors. */
  id: ServiceGroupId;
  /** Group heading shown on Home panes and Services sections. */
  name: string;
  /** Architectural window or gutter motif drawn for this group. */
  motif: WindowMotifId;
  /** Short plain description of the group. */
  summary: string;
}

export interface Service {
  /** Stable kebab-case ID referenced by plans and page anchors. */
  id: string;
  /** Owning ServiceGroup ID. */
  groupId: ServiceGroupId;
  /** Service display name. */
  name: string;
  /** Plain description of what the visit covers. */
  summary: string;
  /** Pricing unit label shown in mono beside the guide price. */
  unit: string;
  /** Whole-dollar USD starting guide price (1–2000). */
  fromPrice: number;
  /** Optional season window; shown as a seasonal badge when set. */
  seasonal?: 'spring' | 'fall' | null;
  /** Set false to display "Not taking bookings right now" and omit from schema offers. */
  available: boolean;
  /** Optional specific window-type illustration for Services specimen plates. */
  motif?: WindowMotifId;
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'windows',
    name: 'Windows',
    motif: 'double-hung',
    summary: 'Pure-water exterior poles, hand-squeegeed interiors, screens, tracks and reachable skylights.',
  },
  {
    id: 'commercial',
    name: 'Storefront & office',
    motif: 'storefront',
    summary: 'Early-morning street glass, entry doors and low-rise offices up to three storeys.',
  },
  {
    id: 'gutters',
    name: 'Gutters & downspouts',
    motif: 'gutter',
    summary: 'Hand-cleared runs, bagged debris, flushed downspouts and seasonal leaf rounds.',
  },
  {
    id: 'extras',
    name: 'Add-ons',
    motif: 'skylight',
    summary: 'Ground-fed solar panel rinses, interior mirrors and glass stair balustrades.',
  },
];

export const services: Service[] = [
  {
    id: 'exterior-windows',
    groupId: 'windows',
    name: 'Exterior windows, pure-water pole',
    summary: 'Deionised water scrub of glass, frames and outer sills from the ground — dries spotless with zero soap residue.',
    unit: 'per visit, 1-storey home',
    fromPrice: 149,
    seasonal: null,
    available: true,
    motif: 'double-hung',
  },
  {
    id: 'inside-outside',
    groupId: 'windows',
    name: 'Inside & outside windows, sills wiped',
    summary: 'Pure-water exterior wash paired with hand-squeegeed interior panes, drop-cloth protection and dry-wiped sills.',
    unit: 'per visit, 1-storey home',
    fromPrice: 239,
    seasonal: null,
    available: true,
    motif: 'picture',
  },
  {
    id: 'screens-tracks',
    groupId: 'windows',
    name: 'Screen wash and track vacuum',
    summary: 'Screens gently brushed and rinsed outside; window tracks vacuumed dry and wiped clear of Front Range dust.',
    unit: 'per home',
    fromPrice: 59,
    seasonal: null,
    available: true,
    motif: 'double-hung',
  },
  {
    id: 'skylights',
    groupId: 'windows',
    name: 'Skylights (from inside, or the roof edge if pitch ≤ 6/12)',
    summary: 'Interior condensation wipe and exterior pure-water rinse when accessible safely within our roof pitch limit.',
    unit: 'per skylight',
    fromPrice: 35,
    seasonal: null,
    available: true,
    motif: 'skylight',
  },
  {
    id: 'hard-water',
    groupId: 'windows',
    name: 'Hard-water stain treatment',
    summary: 'Mineral-spot buffing for panes hit by lawn sprinklers, tested on a corner first and rinsed with pure water.',
    unit: 'per pane',
    fromPrice: 18,
    seasonal: null,
    available: true,
    motif: 'picture',
  },
  {
    id: 'storefront-glass',
    groupId: 'commercial',
    name: 'Storefront glass and door, inside & out',
    summary: 'Fingerprints, nose smudges and road film cleared from shopfront panes, push-bar glass and transom lights.',
    unit: 'per visit',
    fromPrice: 65,
    seasonal: null,
    available: true,
    motif: 'storefront',
  },
  {
    id: 'low-rise-office',
    groupId: 'commercial',
    name: 'Low-rise office exterior (≤ 3 storeys)',
    summary: 'Carbon water-fed pole wash for cafés, clinics and offices up to 35 ft with no boom lifts blocking parking.',
    unit: 'per visit, quoted',
    fromPrice: 320,
    seasonal: null,
    available: true,
    motif: 'storefront',
  },
  {
    id: 'post-construction',
    groupId: 'commercial',
    name: 'Post-construction paint and sticker removal',
    summary: 'Fresh-blade scraping of manufacturer stickers, dry paint specks and mortar haze after a fit-out or remodel.',
    unit: 'per pane',
    fromPrice: 14,
    seasonal: null,
    available: true,
    motif: 'picture',
  },
  {
    id: 'gutter-clear',
    groupId: 'gutters',
    name: 'Gutter clear-out, debris bagged',
    summary: 'Cottonwood seeds, pine needles and roof grit cleared by hand or vacuum pole, bagged off-site and plants rinsed.',
    unit: 'per home, 1–2 storeys',
    fromPrice: 169,
    seasonal: null,
    available: true,
    motif: 'gutter',
  },
  {
    id: 'downspout-flush',
    groupId: 'gutters',
    name: 'Downspout flush and flow test',
    summary: 'Elbows checked for clogs and every downspout flushed until clear water runs cleanly out the bottom shoe.',
    unit: 'per downspout',
    fromPrice: 15,
    seasonal: null,
    available: true,
    motif: 'gutter',
  },
  {
    id: 'gutter-guard-check',
    groupId: 'gutters',
    name: 'Gutter guard lift, clean and refit',
    summary: 'Removable mesh and snap-in guards lifted in sections, trough cleared underneath, and screens seated back flush.',
    unit: 'per linear ft',
    fromPrice: 3,
    seasonal: null,
    available: true,
    motif: 'gutter',
  },
  {
    id: 'fall-leaf-round',
    groupId: 'gutters',
    name: 'Fall leaf round (Oct–Nov), seasonal',
    summary: 'Late-autumn clear-out timed after the maples and cottonwoods drop, including a downspout flow check before snow.',
    unit: 'per home',
    fromPrice: 189,
    seasonal: 'fall',
    available: true,
    motif: 'gutter',
  },
  {
    id: 'solar-panel-rinse',
    groupId: 'extras',
    name: 'Solar panel rinse, pure water from the ground',
    summary: 'Soft-bristle pure-water brush from ground level to clear pollen and hail-season dust without walking on panels.',
    unit: 'per panel',
    fromPrice: 8,
    seasonal: null,
    available: true,
    motif: 'skylight',
  },
  {
    id: 'mirror-glass-rails',
    groupId: 'extras',
    name: 'Interior mirrors and glass balustrades',
    summary: 'Wall mirrors, French-door panes and stair glass detailed lint-free during an interior window visit.',
    unit: 'per visit',
    fromPrice: 45,
    seasonal: null,
    available: true,
    motif: 'picture',
  },
];

const KEBAB_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function formatDollars(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function seasonLabel(season: Service['seasonal']): string | null {
  if (season === 'spring') return 'Spring seasonal (Mar–May)';
  if (season === 'fall') return 'Fall seasonal (Oct–Nov)';
  return null;
}

export function servicesByGroup(groupId: ServiceGroupId, list: readonly Service[] = services): Service[] {
  return list.filter(item => item.groupId === groupId);
}

export function groupFromPrice(groupId: ServiceGroupId, list: readonly Service[] = services): number | null {
  const prices = list.filter(item => item.groupId === groupId && item.available).map(item => item.fromPrice);
  if (!prices.length) return null;
  return Math.min(...prices);
}

export function validateServices(
  groups: readonly ServiceGroup[] = serviceGroups,
  list: readonly Service[] = services,
): void {
  const groupIds = new Set<string>();
  for (const group of groups) {
    if (!KEBAB_ID.test(group.id)) throw new Error(`serviceGroups.${group.id}: id must be kebab-case`);
    if (groupIds.has(group.id)) throw new Error(`serviceGroups.${group.id}: duplicate group id`);
    if (!group.name.trim()) throw new Error(`serviceGroups.${group.id}: name is required`);
    if (!group.summary.trim()) throw new Error(`serviceGroups.${group.id}: summary is required`);
    groupIds.add(group.id);
  }

  const seenIds = new Set<string>();
  for (const item of list) {
    if (!KEBAB_ID.test(item.id)) throw new Error(`services.${item.id}: id must be kebab-case`);
    if (seenIds.has(item.id)) throw new Error(`services.${item.id}: duplicate service id`);
    seenIds.add(item.id);
    if (!groupIds.has(item.groupId)) {
      throw new Error(`services.${item.id}: unknown groupId "${item.groupId}"`);
    }
    if (!item.name.trim()) throw new Error(`services.${item.id}: name is required`);
    if (!item.summary.trim()) throw new Error(`services.${item.id}: summary is required`);
    if (!item.unit.trim()) throw new Error(`services.${item.id}: unit is required`);
    if (!Number.isInteger(item.fromPrice) || item.fromPrice < 1 || item.fromPrice > 2000) {
      throw new Error(`services.${item.id}: fromPrice must be an integer from 1 to 2000 (got ${item.fromPrice})`);
    }
    if (item.seasonal !== undefined && item.seasonal !== null && item.seasonal !== 'spring' && item.seasonal !== 'fall') {
      throw new Error(`services.${item.id}: seasonal must be "spring", "fall", or null`);
    }
    if (typeof item.available !== 'boolean') {
      throw new Error(`services.${item.id}: available must be a boolean`);
    }
  }
}
