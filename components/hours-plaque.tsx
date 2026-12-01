import { business } from '../content/business';
import { OpenBadge } from './open-badge';
import { TimeZoneNote } from './time-zone-note';

interface HoursPlaqueProps {
  heading?: string;
  compact?: boolean;
}

/** Anodised bronze door-sign plaque showing all seven weekdays of phone hours and live open-now status. */
export function HoursPlaque({ heading = 'Phone hours', compact = false }: HoursPlaqueProps) {
  if (!business.hours.length) return null;
  return (
    <div className={`bronze-plaque ${compact ? 'p-5' : 'p-6 sm:p-7'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-glass-edge pb-4">
        <div>
          <p className="eyebrow">Office &amp; quote line</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{heading}</h3>
        </div>
        <OpenBadge hours={business.hours} />
      </div>

      <table className="mt-4 w-full border-collapse font-mono text-sm">
        <caption className="sr-only">Phone and office hours for quote calls</caption>
        <tbody>
          {business.hours.map(entry => (
            <tr key={entry.day} className="border-b border-glass-edge/60 last:border-b-0">
              <th scope="row" className="py-2 pr-4 text-left font-medium text-ink">
                {entry.day}
              </th>
              <td className={`py-2 text-right ${entry.opens ? 'font-semibold text-ink' : 'text-muted'}`}>
                {entry.opens && entry.closes ? `${entry.opens}–${entry.closes}` : 'Closed'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 border-t border-glass-edge pt-3 text-xs text-muted">
        <p className="m-0">
          Hours shown are for phone and quote enquiries — crew visits are arranged once we confirm your dates.
        </p>
        <TimeZoneNote className="text-muted" />
      </div>
    </div>
  );
}
