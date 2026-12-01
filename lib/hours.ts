/** Optional weekly opening-hours model. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];
export const SHORT_DAY: Record<Day, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}

export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const entry of schedule.split(';')) {
    const match = /^([A-Za-z]{2})(?:-([A-Za-z]{2}))? (\d{2}:\d{2})[–-](\d{2}:\d{2})$/.exec(entry.trim());
    if (!match) throw new Error(`Invalid opening hours: ${entry.trim()}`);
    const [, start, end, opens, closes] = match;
    const first = days.indexOf(start);
    const last = days.indexOf(end ?? start);
    if (first < 0 || last < first) throw new Error(`Invalid opening days: ${entry.trim()}`);
    for (let day = first; day <= last; day++) {
      if (hours[day].opens) throw new Error(`Opening hours repeat ${hours[day].day}`);
      hours[day] = { day: hours[day].day, opens, closes };
    }
  }
  validateHours(hours);
  return hours;
}

export function hoursSummaryLine(hours: readonly OpeningHours[]): string {
  if (!hours.length) return '';
  const groups: { first: Day; last: Day; opens?: string; closes?: string }[] = [];
  for (const day of DAYS) {
    const entry = hours.find(h => h.day === day);
    if (!entry) continue;
    const prev = groups.at(-1);
    if (prev && prev.opens === entry.opens && prev.closes === entry.closes) prev.last = day;
    else groups.push({ first: day, last: day, opens: entry.opens, closes: entry.closes });
  }
  return groups
    .filter(g => g.opens && g.closes)
    .map(g => `${g.first === g.last ? SHORT_DAY[g.first] : `${SHORT_DAY[g.first]}–${SHORT_DAY[g.last]}`} ${g.opens}–${g.closes}`)
    .join(' · ');
}

const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

export function validateHours(hours: readonly OpeningHours[]): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || minutes(opens) >= minutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}

function localDayAndMinutes(timeZone: string, now: Date): { index: number; current: number } | null {
  if (!timeZone) return null;
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(now);
  } catch {
    return null;
  }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return null;
  const hour = Number(part('hour')) % 24;
  return { index, current: hour * 60 + Number(part('minute')) };
}

/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingLabel(hours: readonly OpeningHours[], timeZone: string, now = new Date()): string {
  const fallback = 'See opening hours';
  if (!timeZone || !hours.length) return fallback;
  validateHours(hours);
  const local = localDayAndMinutes(timeZone, now);
  if (!local) return fallback;
  const today = hours.find(entry => entry.day === DAYS[local.index])!;
  if (today.opens && today.closes && local.current >= minutes(today.opens) && local.current < minutes(today.closes)) {
    return `Open now · until ${today.closes}`;
  }
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(local.index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || local.current < minutes(entry.opens))) {
      return `Closed · opens ${offset === 0 ? 'today' : day} at ${entry.opens}`;
    }
  }
  return 'Closed · see opening hours';
}

export interface PhoneHoursStatus {
  /** True when phone lines are currently answered, false when closed, null if timeZone is unavailable. */
  isOpen: boolean | null;
  /** Describes phone/office call availability (never crew field availability). */
  label: string;
  /** Optional concise summary of today's call window, e.g. "07:30–17:30". */
  todayWindow: string | null;
}

/** Phone-line specific status computed in the browser in the business time zone. */
export function phoneHoursStatus(
  hours: readonly OpeningHours[],
  timeZone: string,
  now = new Date(),
): PhoneHoursStatus {
  if (!timeZone || !hours.length) return { isOpen: null, label: 'Phone hours', todayWindow: null };
  validateHours(hours);
  const local = localDayAndMinutes(timeZone, now);
  if (!local) return { isOpen: null, label: 'Phone hours', todayWindow: null };
  const today = hours.find(entry => entry.day === DAYS[local.index])!;
  const todayWindow = today.opens && today.closes ? `${today.opens}–${today.closes}` : null;
  if (today.opens && today.closes && local.current >= minutes(today.opens) && local.current < minutes(today.closes)) {
    return { isOpen: true, label: 'Phone lines open now', todayWindow };
  }
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(local.index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || local.current < minutes(entry.opens))) {
      const when = offset === 0 ? `today ${entry.opens}` : `${SHORT_DAY[day]} ${entry.opens}`;
      return { isOpen: false, label: `Phone lines closed, opens ${when}`, todayWindow };
    }
  }
  return { isOpen: false, label: 'Phone lines closed', todayWindow };
}
