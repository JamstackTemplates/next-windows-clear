import { business } from '../../content/business';

interface WordmarkProps {
  /** Use light ink for the dusk footer band. */
  inverted?: boolean;
  /** Optional compact size for smaller headers. */
  compact?: boolean;
}

/**
 * "Clear Skies" in Funnel Display heavy with a small cloud tucked into the counter of the "C"
 * and a crisp 5-segment hairline prism underline.
 */
export function Wordmark({ inverted = false, compact = false }: WordmarkProps) {
  const inkColor = inverted ? 'var(--footer-ink)' : 'var(--ink)';
  const cloudFill = inverted ? 'var(--footer-ink)' : 'var(--surface)';

  return (
    <span className="inline-flex flex-col items-start leading-none select-none">
      <span className="inline-flex items-baseline gap-0.5">
        <span className="relative inline-block">
          <span
            className={`font-display font-extrabold tracking-tight ${compact ? 'text-[1.45rem]' : 'text-[1.65rem] sm:text-[1.8rem]'}`}
            style={{ color: inkColor }}
          >
            {business.shortName}
          </span>
          {/* Small cloud tucked cleanly inside the open counter of a leading capital "C" */}
          {business.shortName.startsWith('C') ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 22 14"
              className={`pointer-events-none absolute ${compact ? 'top-[0.44rem] left-[0.34rem] h-[0.54rem] w-[0.82rem]' : 'top-[0.50rem] left-[0.38rem] h-[0.62rem] w-[0.92rem]'}`}
            >
              <path
                d="M5.5 11.5h10.2a3.3 3.3 0 0 0 .4-6.55 4.6 4.6 0 0 0-8.7-1.2A3.6 3.6 0 0 0 5.5 11.5Z"
                fill={cloudFill}
                stroke={inkColor}
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
        </span>
      </span>
      {/* Hairline prismatic underline */}
      <span className="prism-hairline mt-1" aria-hidden="true" />
    </span>
  );
}
