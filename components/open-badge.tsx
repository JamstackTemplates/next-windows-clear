'use client';

import { useEffect, useState } from 'react';
import { phoneHoursStatus, type OpeningHours, type PhoneHoursStatus } from '../lib/hours';
import { site } from '../lib/site';

interface OpenBadgeProps {
  hours: readonly OpeningHours[];
  /** Optional variant showing a compact inline badge or hero phone bar summary. */
  variant?: 'pill' | 'inline';
}

const STATIC_STATE: PhoneHoursStatus = {
  isOpen: null,
  label: 'Phone hours',
  todayWindow: null,
};

/**
 * Browser-computed phone-line availability in the business's IANA time zone (America/Denver).
 * Neutral static SSR output; refreshes every minute in the browser.
 * Always describes phone/office call lines, never crew field hours.
 */
export function OpenBadge({ hours, variant = 'pill' }: OpenBadgeProps) {
  const [status, setStatus] = useState<PhoneHoursStatus>(STATIC_STATE);

  useEffect(() => {
    const update = () => setStatus(phoneHoursStatus(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  const dotColor =
    status.isOpen === true
      ? 'bg-leaf'
      : status.isOpen === false
        ? 'bg-muted'
        : 'bg-primary';

  if (variant === 'inline') {
    return (
      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
        <span aria-hidden="true" className={`inline-block h-2.5 w-2.5 rounded-full ${dotColor}`} />
        <span>{status.label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 border border-glass-edge bg-surface px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
      <span aria-hidden="true" className={`inline-block h-2.5 w-2.5 rounded-full ${dotColor}`} />
      <span>{status.label}</span>
    </span>
  );
}
