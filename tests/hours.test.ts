import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DAYS,
  hoursSummaryLine,
  openingLabel,
  parseOpeningHours,
  phoneHoursStatus,
  validateHours,
  type OpeningHours,
} from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
const denverHours = parseOpeningHours('Mo-Fr 07:30–17:30; Sa 08:00–12:00');
const denverPhone = (date: string, zone = 'America/Denver') => phoneHoursStatus(denverHours, zone, new Date(date));

test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});

test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});

test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});

test('Clear Skies Denver phone hours: Mon 07:30/17:30, Sat 12:00, Sun closed', () => {
  // Standard time (MST = UTC-7): Mon 2026-01-12
  assert.deepEqual(denverPhone('2026-01-12T14:29:00Z'), {
    isOpen: false,
    label: 'Phone lines closed, opens today 07:30',
    todayWindow: '07:30–17:30',
  });
  assert.deepEqual(denverPhone('2026-01-12T14:30:00Z'), {
    isOpen: true,
    label: 'Phone lines open now',
    todayWindow: '07:30–17:30',
  });
  assert.deepEqual(denverPhone('2026-01-13T00:29:00Z'), {
    isOpen: true,
    label: 'Phone lines open now',
    todayWindow: '07:30–17:30',
  });
  assert.deepEqual(denverPhone('2026-01-13T00:30:00Z'), {
    isOpen: false,
    label: 'Phone lines closed, opens Tue 07:30',
    todayWindow: '07:30–17:30',
  });

  // Saturday 2026-01-17 (MST = UTC-7): 08:00–12:00
  assert.equal(denverPhone('2026-01-17T15:00:00Z').isOpen, true);
  assert.equal(denverPhone('2026-01-17T18:59:00Z').label, 'Phone lines open now');
  assert.deepEqual(denverPhone('2026-01-17T19:00:00Z'), {
    isOpen: false,
    label: 'Phone lines closed, opens Mon 07:30',
    todayWindow: '08:00–12:00',
  });

  // Sunday 2026-01-18 closed all day
  assert.deepEqual(denverPhone('2026-01-18T18:00:00Z'), {
    isOpen: false,
    label: 'Phone lines closed, opens Mon 07:30',
    todayWindow: null,
  });

  // Missing/invalid zone stays neutral
  assert.equal(denverPhone('2026-01-12T16:00:00Z', '').label, 'Phone hours');
  assert.equal(denverPhone('2026-01-12T16:00:00Z', 'Mars/Base').label, 'Phone hours');
});

test('Clear Skies Denver phone hours preserve local clock across March & November DST weeks', () => {
  // March 2026 DST spring-forward in America/Denver happens Sun 2026-03-08 02:00 MST -> 03:00 MDT (UTC-6).
  // Sat 2026-03-07 is still MST (UTC-7): closes at 12:00 MST = 19:00Z.
  assert.equal(denverPhone('2026-03-07T18:59:00Z').isOpen, true);
  assert.equal(denverPhone('2026-03-07T19:00:00Z').isOpen, false);
  // Mon 2026-03-09 is MDT (UTC-6): opens at 07:30 MDT = 13:30Z, closes at 17:30 MDT = 23:30Z.
  assert.equal(denverPhone('2026-03-09T13:29:00Z').label, 'Phone lines closed, opens today 07:30');
  assert.equal(denverPhone('2026-03-09T13:30:00Z').label, 'Phone lines open now');
  assert.equal(denverPhone('2026-03-09T23:29:00Z').label, 'Phone lines open now');
  assert.equal(denverPhone('2026-03-09T23:30:00Z').label, 'Phone lines closed, opens Tue 07:30');

  // November 2026 DST fall-back in America/Denver happens Sun 2026-11-01 02:00 MDT -> 01:00 MST (UTC-7).
  // Sat 2026-10-31 is still MDT (UTC-6): closes at 12:00 MDT = 18:00Z.
  assert.equal(denverPhone('2026-10-31T17:59:00Z').isOpen, true);
  assert.equal(denverPhone('2026-10-31T18:00:00Z').isOpen, false);
  // Mon 2026-11-02 is MST (UTC-7): opens at 07:30 MST = 14:30Z, closes at 17:30 MST = 00:30Z Tue.
  assert.equal(denverPhone('2026-11-02T14:29:00Z').label, 'Phone lines closed, opens today 07:30');
  assert.equal(denverPhone('2026-11-02T14:30:00Z').label, 'Phone lines open now');
  assert.equal(denverPhone('2026-11-03T00:29:00Z').label, 'Phone lines open now');
  assert.equal(denverPhone('2026-11-03T00:30:00Z').label, 'Phone lines closed, opens Tue 07:30');
});

test('parseOpeningHours and hoursSummaryLine handle ranges, single days and blank schedules', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  assert.equal(hoursSummaryLine([]), '');
  assert.equal(hoursSummaryLine(denverHours), 'Mon–Fri 07:30–17:30 · Sat 08:00–12:00');
  assert.equal(openingLabel([], 'UTC'), 'See opening hours');
  assert.equal(phoneHoursStatus([], 'America/Denver').label, 'Phone hours');
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) {
    assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  }
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});
