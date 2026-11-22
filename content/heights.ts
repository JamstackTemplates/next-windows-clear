import { storeySurcharges } from './plans.ts';

export interface HeightBand {
  /** Stable kebab-case height band ID. */
  id: string;
  /** Short storey label shown on the ruler and tabs. */
  label: string;
  /** Upper reach in feet, or null for heights above our 35 ft limit. */
  maxFeet: number | null;
  /** Concise storey marker for the bronze ruler. */
  storeys: string;
  /** Window cleaning method used at this height. */
  method: string;
  /** Gutter cleaning method used at this height. */
  gutterMethod: string;
  /** Whether Clear Skies cleans this height band. */
  offered: boolean;
  /** Plain operational and safety note for this band. */
  note: string;
  /** Optional pricing guidance derived from plans.ts surcharges. */
  surchargeNote?: string;
}

/** Shared weather and physical reach limits reused on Heights & safety and quote guidance. */
export const weatherLimits = {
  maxWindMph: 25,
  minTempF: 25,
  maxRoofPitch: '6/12',
  maxLadderStoreys: 2,
  maxReachFeet: 35,
  maxReachStoreys: 3,
} as const;

export const heightBands: HeightBand[] = [
  {
    id: 'ground',
    label: 'Ground floor',
    maxFeet: 12,
    storeys: '1st storey',
    method: 'Hand squeegee and short pole',
    gutterMethod: 'By hand from a step platform',
    offered: true,
    note: 'Direct detail work on casements, French doors, porch glass and storefront entry panes, with frames and sills wiped dry.',
    surchargeNote: `Base residential guide price covers ${storeySurcharges.baseStoreys}-storey homes up to ${storeySurcharges.baseMaxPanes} panes.`,
  },
  {
    id: 'second-storey',
    label: 'Second storey',
    maxFeet: 24,
    storeys: '2nd storey',
    method: 'Water-fed pole from the ground; ladder on level ground only',
    gutterMethod: 'Ladder with stand-off',
    offered: true,
    note: 'Most upper windows are washed from the pavement with pure water. Where ladders are needed for gutters or deep frames, we use rubber stand-offs on firm, level ground — never leaning against gutters.',
    surchargeNote: `Adds $${storeySurcharges.secondStoreyAdd} per visit on residential plans.`,
  },
  {
    id: 'third-storey',
    label: 'Third storey',
    maxFeet: 35,
    storeys: '3rd storey',
    method: 'Water-fed carbon pole from the ground, no ladders',
    gutterMethod: 'Gutter vacuum pole from the ground',
    offered: true,
    note: 'Reached with ultralight carbon-fibre water-fed poles and camera-guided gutter vacuums while both feet stay firmly on the ground.',
    surchargeNote: `Adds $${storeySurcharges.thirdStoreyAdd} per visit; ${storeySurcharges.thirdStoreyNote}`,
  },
  {
    id: 'above-third',
    label: 'Above three storeys',
    maxFeet: null,
    storeys: 'Over 35 ft',
    method: 'Not offered: rope access or a lift specialist',
    gutterMethod: 'Not offered',
    offered: false,
    note: "We stop at three storeys (about 35 ft). We don't run rope access, bosun chairs or boom lifts. Mention your building height in your enquiry and we'll say so straight away and point you toward a high-rise specialist.",
  },
];

const KEBAB_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateHeights(bands: readonly HeightBand[] = heightBands): void {
  if (!bands.length) throw new Error('heights: at least one height band is required');
  const seenIds = new Set<string>();
  let previousFeet = 0;
  let notOfferedCount = 0;

  bands.forEach((band, index) => {
    if (!KEBAB_ID.test(band.id)) throw new Error(`heights.${band.id}: id must be kebab-case`);
    if (seenIds.has(band.id)) throw new Error(`heights.${band.id}: duplicate height band id`);
    seenIds.add(band.id);

    if (!band.label.trim()) throw new Error(`heights.${band.id}: label is required`);
    if (!band.storeys.trim()) throw new Error(`heights.${band.id}: storeys is required`);
    if (!band.method.trim()) throw new Error(`heights.${band.id}: method is required`);
    if (!band.gutterMethod.trim()) throw new Error(`heights.${band.id}: gutterMethod is required`);
    if (!band.note.trim()) throw new Error(`heights.${band.id}: note is required`);

    const isLast = index === bands.length - 1;
    if (!band.offered) {
      notOfferedCount += 1;
      if (!isLast) throw new Error(`heights.${band.id}: the not-offered band must be the last band`);
      if (band.maxFeet !== null) throw new Error(`heights.${band.id}: not-offered band should have maxFeet set to null`);
    } else {
      if (typeof band.maxFeet !== 'number' || !Number.isInteger(band.maxFeet) || band.maxFeet <= previousFeet) {
        throw new Error(`heights.${band.id}: maxFeet must be an ascending integer above ${previousFeet} (got ${band.maxFeet})`);
      }
      previousFeet = band.maxFeet;
    }
  });

  if (notOfferedCount !== 1) {
    throw new Error(`heights: expected exactly one not-offered band (found ${notOfferedCount})`);
  }
  if (weatherLimits.maxWindMph <= 0 || weatherLimits.minTempF <= 0 || weatherLimits.maxReachFeet !== previousFeet) {
    throw new Error('heights.weatherLimits: limits must be positive and maxReachFeet must match highest offered band');
  }
}
