/** Weather safety badges for Heights & safety page */
export type WeatherBadgeKind = 'wind' | 'lightning' | 'ice' | 'rain';

export function WeatherBadge({ kind, className = 'h-16 w-16' }: { kind: WeatherBadgeKind; className?: string }) {
  switch (kind) {
    case 'wind':
      return (
        <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
          {/* Pole */}
          <line x1="16" y1="12" x2="16" y2="62" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="16" cy="12" r="2.8" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.3" />
          {/* Wind sock extended horizontally at 25 mph */}
          <path d="M18 16 L60 20 L58 32 L18 34 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M27 17 L37 18 L36 33 L27 33.5 Z" fill="var(--prism-1)" />
          <path d="M46 19 L55 20 L54 32 L46 32.5 Z" fill="var(--prism-1)" />
          {/* Wind flow lines */}
          <path d="M24 46 H54 C58 46 58 40 53 40" fill="none" stroke="var(--mountain)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M28 54 H48" fill="none" stroke="var(--mountain)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'lightning':
      return (
        <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
          <path
            d="M18 40 h34 a10 10 0 0 0 1-20 a15 15 0 0 0-28-4 a11 11 0 0 0-7 24 Z"
            fill="var(--glass)"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="38,32 28,48 36,48 31,64 46,44 37,44"
            fill="var(--prism-2)"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ice':
      return (
        <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
          {/* Gutter lip with icicles */}
          <rect x="8" y="12" width="34" height="7" rx="1" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
          <polygon points="12,19 18,19 15,38" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="21,19 29,19 25,46" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="31,19 38,19 34.5,33" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Thermometer */}
          <rect x="49" y="12" width="10" height="36" rx="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="54" cy="52" r="9" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="52" y="34" width="4" height="16" fill="var(--prism-4)" />
          <circle cx="54" cy="52" r="5.5" fill="var(--prism-4)" />
          <line x1="61" y1="22" x2="65" y2="22" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="61" y1="30" x2="65" y2="30" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="61" y1="38" x2="65" y2="38" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
      );
    case 'rain':
      return (
        <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
          {/* Calendar sheet */}
          <rect x="10" y="18" width="38" height="40" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="10" y="18" width="38" height="11" rx="2" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="19" y1="13" x2="19" y2="22" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <line x1="39" y1="13" x2="39" y2="22" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <rect x="17" y="36" width="8" height="7" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.1" />
          <rect x="30" y="36" width="8" height="7" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.1" />
          <rect x="17" y="47" width="8" height="6" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.1" />
          {/* Raindrop beside calendar */}
          <path
            d="M57 26 C57 26 48 39 48 46 a9 9 0 0 0 18 0 C66 39 57 26 57 26 Z"
            fill="var(--prism-4)"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M53 45 a4 4 0 0 0 3 4" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

/** Pure water & plants motif: deionising tank with hose beside a planter bed with rinse arc. */
export function PureWaterPlantsArt({ className = 'w-full max-w-md' }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Illustration of a deionised pure-water resin tank connected by hose beside a brick planter bed being rinsed clean."
      viewBox="0 0 420 220"
      className={`art-hide-print block h-auto ${className}`}
    >
      {/* Sky-tinted panel backdrop */}
      <rect x="4" y="4" width="412" height="212" rx="2" fill="var(--glass)" stroke="var(--bronze-frame)" strokeWidth="6" />
      <path d="M18 212 L132 8 H164 L50 212 Z" fill="#FFFFFF" opacity="0.18" />
      {/* Ground line */}
      <line x1="8" y1="178" x2="412" y2="178" stroke="var(--ink)" strokeWidth="1.5" />

      {/* Deionising resin tank (left) */}
      <rect x="52" y="56" width="66" height="122" rx="18" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="52" y="92" width="66" height="44" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.3" />
      <text x="85" y="112" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
        000 PPM
      </text>
      <text x="85" y="126" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9">
        PURE H2O
      </text>
      {/* Valve head */}
      <rect x="74" y="38" width="22" height="18" rx="2" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="66" y="34" width="38" height="6" rx="1.5" fill="var(--primary-bevel)" stroke="var(--ink)" strokeWidth="1.4" />
      {/* Second slim carbon filter cylinder */}
      <rect x="128" y="84" width="32" height="94" rx="10" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" />
      <line x1="96" y1="47" x2="144" y2="84" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />

      {/* Coiled hose looping toward planter bed */}
      <path
        d="M160 158 C184 158 192 178 218 174 C244 170 238 148 258 140"
        fill="none"
        stroke="var(--prism-4)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M160 158 C184 158 192 178 218 174 C244 170 238 148 258 140"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1"
        strokeDasharray="2 5"
      />

      {/* Brick planter bed (right) */}
      <rect x="242" y="138" width="134" height="40" fill="var(--brick-fill)" stroke="var(--ink)" strokeWidth="1.5" />
      <line x1="242" y1="152" x2="376" y2="152" stroke="var(--ink)" strokeWidth="1.1" opacity="0.5" />
      <line x1="242" y1="165" x2="376" y2="165" stroke="var(--ink)" strokeWidth="1.1" opacity="0.5" />
      <rect x="236" y="132" width="146" height="8" rx="1" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" />

      {/* Foliage & shrubs inside planter */}
      <path
        d="M258 132 C252 104 276 92 292 112 C302 90 330 92 336 116 C348 102 368 110 362 132 Z"
        fill="var(--leaf)"
        stroke="var(--ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Gentle clean-water rinsing arc over plants */}
      <path
        d="M252 134 C264 74 328 66 354 100"
        fill="none"
        stroke="var(--prism-4)"
        strokeWidth="2.2"
        strokeDasharray="6 4"
        strokeLinecap="round"
      />
      <g fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.1">
        <circle cx="316" cy="84" r="2.6" />
        <circle cx="334" cy="90" r="2.2" />
        <circle cx="348" cy="100" r="2.4" />
        <circle cx="294" cy="88" r="2" />
      </g>
    </svg>
  );
}

/** 2x2 bronze sash motif for Plans page head */
export function SashMotif2x2({ className = 'h-36 w-48' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 210 156" className={`art-hide-print block ${className}`}>
      <rect x="5" y="5" width="200" height="146" rx="2" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="13" y="13" width="88" height="61" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" />
      <rect x="109" y="13" width="88" height="61" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" />
      <rect x="13" y="82" width="88" height="61" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" />
      <rect x="109" y="82" width="88" height="61" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" />
      <rect x="109" y="82" width="88" height="61" fill="var(--lit-glow)" />
      <path d="M13 130 L58 96 L96 116 L142 84 L197 112 V143 H13 Z" fill="var(--mountain)" opacity="0.4" />
      <path d="M22 142 L94 14 H110 L38 142 Z" fill="#FFFFFF" opacity="0.24" />
      {/* Prism hairline on top-right pane */}
      <g opacity="var(--prism-opacity)">
        <line x1="111" y1="15" x2="128" y2="15" stroke="var(--prism-1)" strokeWidth="2" />
        <line x1="128" y1="15" x2="145" y2="15" stroke="var(--prism-2)" strokeWidth="2" />
        <line x1="145" y1="15" x2="162" y2="15" stroke="var(--prism-3)" strokeWidth="2" />
        <line x1="162" y1="15" x2="179" y2="15" stroke="var(--prism-4)" strokeWidth="2" />
        <line x1="179" y1="15" x2="195" y2="15" stroke="var(--prism-5)" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** Bronze ruler motif for Heights & safety page head */
export function RulerMotif({ className = 'h-36 w-48' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 210 156" className={`art-hide-print block ${className}`}>
      {/* Sky background pane */}
      <rect x="6" y="6" width="198" height="144" rx="2" fill="var(--glass)" stroke="var(--glass-edge)" strokeWidth="1.5" />
      {/* Dashed 35 ft limit line */}
      <line x1="12" y1="36" x2="146" y2="36" stroke="var(--primary-strong)" strokeWidth="1.8" strokeDasharray="6 4" />
      <path d="M28 28 h42 a7 7 0 0 0 1-14 a10 10 0 0 0-19-2 a8 8 0 0 0-24 16 Z" fill="var(--cloud-fill)" stroke="var(--ink)" strokeWidth="1.3" />
      <text x="16" y="52" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
        MAX 35 FT · 3F
      </text>
      {/* Bronze vertical ruler */}
      <rect x="148" y="10" width="44" height="136" rx="1.5" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <line x1="151" y1="12" x2="151" y2="144" stroke="var(--primary-bevel)" strokeWidth="1.5" />
      {[36, 70, 104, 136].map((y, idx) => (
        <g key={y}>
          <line x1="148" y1={y} x2="162" y2={y} stroke="var(--on-primary)" strokeWidth="1.5" />
          <text x="167" y={y + 4} fill="var(--on-primary)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
            {['35', '24', '12', '0'][idx]}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Small casement window with Front Range cloud for Contact page head */
export function ContactWindowMotif({ className = 'h-36 w-44' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 190 150" className={`art-hide-print block ${className}`}>
      <rect x="16" y="10" width="158" height="126" rx="2" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="24" y="18" width="142" height="110" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M24 114 L64 82 L94 98 L132 72 L166 96 V128 H24 Z" fill="var(--mountain)" opacity="0.45" />
      <path d="M56 62 h58 a11 11 0 0 0 1-22 a16 16 0 0 0-30-4 a11 11 0 0 0-29 26 Z" fill="var(--cloud-fill)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M32 126 L88 18 H102 L46 126 Z" fill="#FFFFFF" opacity="0.25" />
      <line x1="95" y1="18" x2="95" y2="128" stroke="var(--bronze-frame)" strokeWidth="5" />
      <rect x="10" y="134" width="170" height="8" rx="1" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
    </svg>
  );
}

/** Subtle Front Range mountain horizon band for closing CTA & dusk footer */
export function MountainHorizonBand({
  fill = 'var(--mountain)',
  opacity = 0.25,
  className = 'pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full',
}: {
  fill?: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`art-hide-print ${className}`}
    >
      <path
        d="M0 120 V86 L92 52 L176 74 L288 34 L388 66 L516 28 L644 68 L762 40 L892 72 L1026 24 L1160 66 L1288 38 L1382 64 L1440 50 V120 Z"
        fill={fill}
        opacity={opacity}
      />
    </svg>
  );
}
