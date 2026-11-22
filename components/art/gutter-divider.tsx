/**
 * Full-bleed horizontal K-style gutter profile with bronze hangers,
 * one downspout elbow dropping off the right edge, and two autumn/spring leaves.
 */
export function GutterDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`art-hide-print w-full overflow-hidden leading-none select-none ${className}`}>
      <svg viewBox="0 0 1440 62" preserveAspectRatio="none" className="block h-11 w-full sm:h-14">
        {/* Subtle wall shadow behind gutter */}
        <rect x="0" y="24" width="1440" height="5" fill="var(--glass-edge)" opacity="0.45" />
        {/* Main K-style horizontal gutter trough */}
        <path
          d="M0 16 H1440 V25 C1440 28 1435 30 1428 30 H0 Z"
          fill="var(--bronze-frame)"
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
        {/* Brushed top bevel highlight */}
        <line x1="0" y1="18.5" x2="1440" y2="18.5" stroke="var(--primary-bevel)" strokeWidth="1.6" />
        {/* Evenly spaced bronze gutter hangers */}
        {[120, 310, 500, 690, 880, 1070, 1260].map(x => (
          <g key={x}>
            <rect
              x={x}
              y="13"
              width="10"
              height="18"
              rx="1"
              fill="var(--primary-bevel)"
              stroke="var(--ink)"
              strokeWidth="1.35"
            />
            <circle cx={x + 5} cy="16" r="1.4" fill="var(--ink)" />
          </g>
        ))}
        {/* Two small leaves resting on the lip / drifting near hanger */}
        <path
          d="M368 15 C373 6 385 5 390 12 C384 16 375 17 368 15 Z"
          fill="var(--leaf)"
          stroke="var(--ink)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M372 14 L385 11" stroke="var(--ink)" strokeWidth="1" strokeLinecap="round" />
        <path
          d="M1146 15 C1151 7 1162 7 1166 13 C1160 16 1152 17 1146 15 Z"
          fill="var(--leaf)"
          stroke="var(--ink)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Downspout elbow dropping off right edge */}
        <path
          d="M1346 30 V43 C1346 51 1352 56 1362 56 H1412 V45 H1364 C1361 45 1359 43 1359 40 V30 Z"
          fill="var(--bronze-frame)"
          stroke="var(--ink)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line x1="1351" y1="30" x2="1351" y2="42" stroke="var(--primary-bevel)" strokeWidth="1.4" />
        {/* Small clear droplet at downspout shoe */}
        <path
          d="M1422 49 C1427 49 1430 53 1430 57"
          fill="none"
          stroke="var(--prism-4)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
