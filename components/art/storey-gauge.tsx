import { business } from '../../content/business';
import { weatherLimits } from '../../content/heights';

interface StoreyGaugeGraphicProps {
  /** Currently highlighted height band ID (optional for static compact Home version). */
  activeBandId?: string | null;
  /** Optional interactive band selector callback (used on /safety/). */
  onSelectBand?: (bandId: string) => void;
  /** Compact mode hides interactive hover cues and trims height slightly for Home. */
  compact?: boolean;
}

const BAND_REGIONS = [
  { id: 'above-third', y: 12, h: 108, label: 'Above three storeys' },
  { id: 'third-storey', y: 120, h: 126, label: 'Third storey (up to 35 ft)' },
  { id: 'second-storey', y: 246, h: 126, label: 'Second storey (up to 24 ft)' },
  { id: 'ground', y: 372, h: 126, label: 'Ground floor (up to 12 ft)' },
] as const;

/**
 * Signature element: The Storey Gauge.
 * Architectural elevation of a two-storey home stacked into a three-storey storefront block
 * beside a calibrated bronze ruler (0 / 12 / 24 / 35 ft), method figures at each band,
 * and a dashed "We stop here" cloud cap above 35 ft.
 */
export function StoreyGaugeGraphic({
  activeBandId = null,
  onSelectBand,
  compact = false,
}: StoreyGaugeGraphicProps) {
  const interactive = typeof onSelectBand === 'function';

  return (
    <svg
      role="img"
      aria-label={`Elevation storey gauge showing ${business.shortName} cleaning methods up to ${weatherLimits.maxReachStoreys} storeys (${weatherLimits.maxReachFeet} ft) and a dashed stop line above ${weatherLimits.maxReachFeet} ft.`}
      viewBox="0 0 420 520"
      className="block h-auto w-full select-none"
    >
      <defs>
        <linearGradient id="sg-sky-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--sky)" />
          <stop offset="100%" stopColor="var(--glass)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="sg-facade-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--stone-fill)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--stone-fill)" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Sky backdrop inside gauge */}
      <rect x="6" y="6" width="408" height="508" rx="2" fill="url(#sg-sky-fade)" stroke="var(--glass-edge)" strokeWidth="1.5" />

      {/* Active band highlight wash */}
      {BAND_REGIONS.map(region => {
        const isActive = activeBandId === region.id;
        return (
          <rect
            key={region.id}
            x="10"
            y={region.y}
            width="320"
            height={region.h}
            fill={isActive ? (region.id === 'above-third' ? 'var(--mountain)' : 'var(--glass)') : 'transparent'}
            opacity={isActive ? 0.42 : 0}
          />
        );
      })}

      {/* === ABOVE 35 FT: Fading upper facade + cloud + dashed "We stop here" line === */}
      <rect x="44" y="42" width="186" height="78" fill="url(#sg-facade-fade)" />
      <rect x="64" y="54" width="38" height="44" fill="var(--glass)" opacity="0.28" stroke="var(--glass-edge)" strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x="118" y="54" width="38" height="44" fill="var(--glass)" opacity="0.28" stroke="var(--glass-edge)" strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x="172" y="54" width="38" height="44" fill="var(--glass)" opacity="0.28" stroke="var(--glass-edge)" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* Drifting cloud above 35 ft */}
      <path
        d="M94 64 h78 a13 13 0 0 0 2-26 a19 19 0 0 0-36-5 a13 13 0 0 0-44 31 Z"
        fill="var(--cloud-fill)"
        stroke="var(--ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Dashed "We stop here" limit line at 35 ft */}
      <line x1="16" y1="120" x2="328" y2="120" stroke="var(--primary-strong)" strokeWidth="2.2" strokeDasharray="7 5" />
      <rect x="22" y="96" width="142" height="20" rx="2" fill="var(--surface)" stroke="var(--bronze-frame)" strokeWidth="1.4" />
      <text x="93" y="110" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
        WE STOP HERE · {weatherLimits.maxReachFeet} FT
      </text>

      {/* === THIRD STOREY (24–35 ft): Low-rise office sash + carbon pole at full reach === */}
      <rect x="44" y="120" width="186" height="126" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="38" y="120" width="198" height="9" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.4" />
      {/* Three office sash panes */}
      {[58, 114, 170].map((x, idx) => (
        <g key={x}>
          <rect x={x} y="144" width="44" height="72" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x={x + 4} y="148" width="36" height="64" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.2" />
          {idx === 1 ? <rect x={x + 4} y="148" width="36" height="64" fill="var(--lit-glow)" /> : null}
          <path d={`M${x + 6} 210 L${x + 26} 148 H${x + 32} L${x + 12} 210 Z`} fill="#FFFFFF" opacity="0.25" />
        </g>
      ))}
      {/* Method figure: Carbon pole reaching third storey */}
      <line x1="292" y1="496" x2="206" y2="174" stroke="var(--ink)" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="292" y1="496" x2="206" y2="174" stroke="var(--primary-bevel)" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="195" y="169" width="22" height="6" rx="1.5" transform="rotate(-18 206 172)" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.3" />
      <circle cx="218" cy="184" r="2.2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="200" cy="186" r="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1" />
      <text x="242" y="146" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
        CARBON POLE
      </text>
      <text x="242" y="159" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9">
        NO LADDERS
      </text>

      {/* === SECOND STOREY (12–24 ft): Brick upper bay + stand-off ladder & pole === */}
      <rect x="44" y="246" width="186" height="126" fill="var(--brick-fill)" stroke="var(--ink)" strokeWidth="1.5" />
      {/* Gutter along 2nd storey cornice */}
      <rect x="38" y="246" width="198" height="8" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.4" />
      {/* Two double-hung windows */}
      {[64, 146].map((x, idx) => (
        <g key={x}>
          <rect x={x} y="270" width="60" height="78" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x={x + 5} y="275" width="50" height="32" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x={x + 5} y="311" width="50" height="32" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.2" />
          {idx === 0 ? <rect x={x + 5} y="311" width="50" height="32" fill="var(--lit-glow)" /> : null}
          <path d={`M${x + 8} 342 L${x + 34} 275 H${x + 41} L${x + 15} 342 Z`} fill="#FFFFFF" opacity="0.25" />
        </g>
      ))}
      {/* Stand-off ladder diagram on right of 2nd storey */}
      <g stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round">
        <line x1="252" y1="366" x2="235" y2="256" />
        <line x1="262" y1="366" x2="245" y2="256" />
        {[272, 290, 308, 326, 344, 360].map(y => {
          const t = (y - 256) / 110;
          const x1 = 235 + t * 17;
          return <line key={y} x1={x1} y1={y} x2={x1 + 10} y2={y} strokeWidth="1.3" />;
        })}
        {/* Rubber stand-off arms resting on brick wall, NOT gutter */}
        <line x1="237" y1="264" x2="226" y2="264" stroke="var(--primary-strong)" strokeWidth="2.4" />
      </g>
      <text x="272" y="294" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
        POLE /
      </text>
      <text x="272" y="307" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9">
        STAND-OFF
      </text>

      {/* === GROUND FLOOR (0–12 ft): Storefront glass + hand squeegee figure === */}
      <rect x="44" y="372" width="186" height="126" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="56" y="384" width="162" height="106" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="63" y="391" width="96" height="92" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.3" />
      <rect x="165" y="391" width="46" height="92" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.3" />
      <rect x="63" y="391" width="96" height="92" fill="var(--lit-glow)" />
      <path d="M68 481 L118 391 H130 L80 481 Z" fill="#FFFFFF" opacity="0.26" />
      {/* Prism hairline on clean ground pane */}
      <g opacity="var(--prism-opacity)">
        <line x1="65" y1="393" x2="84" y2="393" stroke="var(--prism-1)" strokeWidth="1.6" />
        <line x1="84" y1="393" x2="103" y2="393" stroke="var(--prism-2)" strokeWidth="1.6" />
        <line x1="103" y1="393" x2="122" y2="393" stroke="var(--prism-3)" strokeWidth="1.6" />
        <line x1="122" y1="393" x2="141" y2="393" stroke="var(--prism-4)" strokeWidth="1.6" />
        <line x1="141" y1="393" x2="157" y2="393" stroke="var(--prism-5)" strokeWidth="1.6" />
      </g>
      {/* Ground cleaner figure with hand squeegee */}
      <g transform="translate(274 446)">
        <circle cx="14" cy="8" r="6.5" fill="var(--sky-low)" stroke="var(--ink)" strokeWidth="1.4" />
        <path d="M6 18 C6 15 22 15 22 18 L24 38 H4 Z" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.4" />
        <line x1="10" y1="38" x2="9" y2="51" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="18" y1="38" x2="20" y2="51" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      {/* Ground line */}
      <line x1="12" y1="498" x2="332" y2="498" stroke="var(--ink)" strokeWidth="2" />

      {/* === CALIBRATED ANODISED BRONZE RULER (Right edge) === */}
      <rect x="332" y="12" width="76" height="494" rx="2" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <line x1="336" y1="14" x2="336" y2="504" stroke="var(--primary-bevel)" strokeWidth="1.8" />

      {/* Minor ruler tick marks */}
      {Array.from({ length: 24 }, (_, i) => {
        const y = 30 + i * 20;
        return <line key={y} x1="332" y1={y} x2="342" y2={y} stroke="var(--primary-bevel)" strokeWidth="1.2" opacity="0.7" />;
      })}

      {/* Major storey & foot markers: 35 / 24 / 12 / 0 ft */}
      {[
        { y: 120, ft: `${weatherLimits.maxReachFeet} FT`, storey: '3F MAX' },
        { y: 246, ft: '24 FT', storey: '2F' },
        { y: 372, ft: '12 FT', storey: '1F' },
        { y: 490, ft: '0 FT', storey: 'GROUND' },
      ].map(mark => (
        <g key={mark.ft}>
          <line x1="332" y1={mark.y} x2="352" y2={mark.y} stroke="var(--on-primary)" strokeWidth="2" />
          <text x="357" y={mark.y - 3} fill="var(--on-primary)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
            {mark.ft}
          </text>
          <text x="357" y={mark.y + 10} fill="var(--on-primary)" fontFamily="var(--font-mono)" fontSize="8.5" opacity="0.82">
            {mark.storey}
          </text>
        </g>
      ))}

      {/* Active band bronze pointer triangle on ruler */}
      {activeBandId ? (() => {
        const region = BAND_REGIONS.find(r => r.id === activeBandId);
        if (!region) return null;
        const cy = region.y + region.h / 2;
        return (
          <polygon
            points={`332,${cy - 8} 320,${cy} 332,${cy + 8}`}
            fill="var(--prism-2)"
            stroke="var(--ink)"
            strokeWidth="1.4"
          />
        );
      })() : null}

      {/* Interactive click hit-zones when rendered on /safety/ */}
      {interactive && !compact
        ? BAND_REGIONS.map(region => (
            <rect
              key={`hit-${region.id}`}
              x="10"
              y={region.y}
              width="322"
              height={region.h}
              fill="transparent"
              stroke={activeBandId === region.id ? 'var(--primary-strong)' : 'transparent'}
              strokeWidth="2.5"
              className="cursor-pointer"
              onClick={() => onSelectBand(region.id)}
            >
              <title>{region.label}</title>
            </rect>
          ))
        : null}
    </svg>
  );
}
