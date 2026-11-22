import type { WindowMotifId } from '../../content/services';

interface IconProps {
  className?: string;
}

/** 1. Double-hung sash window */
export function DoubleHungIcon({ className = 'h-16 w-16' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
      {/* Outer anodised bronze frame */}
      <rect x="10" y="6" width="52" height="60" rx="2" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11.5 7.5 H60.5" stroke="var(--primary-bevel)" strokeWidth="1.5" />
      {/* Upper sash glass */}
      <rect x="15" y="11" width="42" height="23" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.5" />
      {/* Lower sash glass */}
      <rect x="15" y="38" width="42" height="22" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.5" />
      {/* Warm dusk interior hint (only visible in dark mode) */}
      <rect x="15" y="38" width="42" height="22" fill="var(--lit-glow)" />
      {/* Reflection streak */}
      <path d="M18 58 L42 11 H48 L24 58 Z" fill="#FFFFFF" opacity="0.24" />
      {/* Muntins */}
      <line x1="36" y1="11" x2="36" y2="34" stroke="var(--bronze-frame)" strokeWidth="3" />
      <line x1="36" y1="38" x2="36" y2="60" stroke="var(--bronze-frame)" strokeWidth="3" />
      {/* Meeting rail + bronze latch */}
      <rect x="14" y="33.5" width="44" height="5" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="33" y="34.5" width="6" height="3" rx="0.5" fill="var(--primary-bevel)" stroke="var(--ink)" strokeWidth="1" />
      {/* Prism hairline along bottom inner pane edge */}
      <g opacity="var(--prism-opacity)">
        <line x1="16" y1="59" x2="24" y2="59" stroke="var(--prism-1)" strokeWidth="1.5" />
        <line x1="24" y1="59" x2="32" y2="59" stroke="var(--prism-2)" strokeWidth="1.5" />
        <line x1="32" y1="59" x2="40" y2="59" stroke="var(--prism-3)" strokeWidth="1.5" />
        <line x1="40" y1="59" x2="48" y2="59" stroke="var(--prism-4)" strokeWidth="1.5" />
        <line x1="48" y1="59" x2="56" y2="59" stroke="var(--prism-5)" strokeWidth="1.5" />
      </g>
      {/* Sill */}
      <rect x="6" y="64" width="60" height="4" rx="1" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
    </svg>
  );
}

/** 2. Wide architectural picture window reflecting Front Range ridge */
export function PictureWindowIcon({ className = 'h-16 w-16' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
      <rect x="5" y="12" width="62" height="46" rx="2" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M6.5 13.5 H65.5" stroke="var(--primary-bevel)" strokeWidth="1.5" />
      {/* Main glass */}
      <rect x="10" y="17" width="52" height="36" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.5" />
      {/* Reflected Front Range horizon */}
      <path d="M10 47 L22 36 L31 41 L44 30 L56 39 L62 36 V53 H10 Z" fill="var(--mountain)" opacity="0.55" />
      {/* Cloud reflection */}
      <path d="M22 27h10a2.5 2.5 0 0 0 .3-5 3.6 3.6 0 0 0-6.8-.9A2.8 2.8 0 0 0 22 27Z" fill="var(--cloud-fill)" stroke="var(--ink)" strokeWidth="1.1" />
      {/* Diagonal reflection streak */}
      <path d="M14 52 L38 17 H46 L22 52 Z" fill="#FFFFFF" opacity="0.25" />
      {/* Side flanking mullions */}
      <line x1="21" y1="17" x2="21" y2="53" stroke="var(--bronze-frame)" strokeWidth="2.5" />
      <line x1="51" y1="17" x2="51" y2="53" stroke="var(--bronze-frame)" strokeWidth="2.5" />
      {/* Prism hairline on right edge */}
      <g opacity="var(--prism-opacity)">
        <line x1="60.8" y1="18" x2="60.8" y2="25" stroke="var(--prism-1)" strokeWidth="1.4" />
        <line x1="60.8" y1="25" x2="60.8" y2="32" stroke="var(--prism-2)" strokeWidth="1.4" />
        <line x1="60.8" y1="32" x2="60.8" y2="39" stroke="var(--prism-3)" strokeWidth="1.4" />
        <line x1="60.8" y1="39" x2="60.8" y2="46" stroke="var(--prism-4)" strokeWidth="1.4" />
        <line x1="60.8" y1="46" x2="60.8" y2="52" stroke="var(--prism-5)" strokeWidth="1.4" />
      </g>
      <rect x="3" y="57" width="66" height="4" rx="1" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
    </svg>
  );
}

/** 3. Angled roof skylight with flashing */
export function SkylightIcon({ className = 'h-16 w-16' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
      {/* Pitched roof plane */}
      <path d="M4 54 L36 22 L68 54" fill="none" stroke="var(--ink)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 54 L36 26 L64 54 Z" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Raised skylight curb & bronze sash */}
      <polygon points="18,46 36,28 54,46 36,56" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="22.5,45.5 36,32 49.5,45.5 36,52.5" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Reflection streak & glint */}
      <path d="M27 47 L38 35 L42 38 L31 49 Z" fill="#FFFFFF" opacity="0.3" />
      <line x1="36" y1="32" x2="36" y2="52.5" stroke="var(--bronze-frame)" strokeWidth="2.2" />
      {/* Prism hairline along skylight rim */}
      <path d="M23 45.5 L36 52 L49 45.5" fill="none" stroke="var(--prism-4)" strokeWidth="1.4" opacity="var(--prism-opacity)" />
      {/* Sky sparkle above */}
      <path d="M55 15 L56.5 19.5 L61 21 L56.5 22.5 L55 27 L53.5 22.5 L49 21 L53.5 19.5 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

/** 4. Commercial storefront door with horizontal push bar and transom */
export function StorefrontDoorIcon({ className = 'h-16 w-16' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
      {/* Tall bronze storefront bay */}
      <rect x="8" y="6" width="56" height="60" rx="1.5" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M9.5 7.5 H62.5" stroke="var(--primary-bevel)" strokeWidth="1.5" />
      {/* Transom glass */}
      <rect x="13" y="10" width="46" height="10" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" />
      {/* Main door pane + side sidelight */}
      <rect x="13" y="24" width="30" height="38" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" />
      <rect x="46" y="24" width="13" height="38" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.4" />
      <rect x="13" y="24" width="30" height="38" fill="var(--lit-glow)" />
      {/* Reflection streak across door + sidelight */}
      <path d="M16 60 L38 24 H44 L22 60 Z" fill="#FFFFFF" opacity="0.25" />
      {/* Horizontal bronze/chrome push bar */}
      <rect x="15" y="42" width="26" height="3.5" rx="1" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
      {/* Kickplate */}
      <rect x="13" y="56" width="30" height="6" fill="var(--primary-bevel)" stroke="var(--ink)" strokeWidth="1.3" />
      {/* Prism hairline at transom bottom */}
      <g opacity="var(--prism-opacity)">
        <line x1="14" y1="19.5" x2="23" y2="19.5" stroke="var(--prism-1)" strokeWidth="1.3" />
        <line x1="23" y1="19.5" x2="32" y2="19.5" stroke="var(--prism-2)" strokeWidth="1.3" />
        <line x1="32" y1="19.5" x2="41" y2="19.5" stroke="var(--prism-3)" strokeWidth="1.3" />
        <line x1="41" y1="19.5" x2="50" y2="19.5" stroke="var(--prism-4)" strokeWidth="1.3" />
        <line x1="50" y1="19.5" x2="58" y2="19.5" stroke="var(--prism-5)" strokeWidth="1.3" />
      </g>
    </svg>
  );
}

/** 5. K-style gutter profile with bracket hanger, downspout elbow and leaf */
export function GutterElbowIcon({ className = 'h-16 w-16' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 72" className={className}>
      {/* Roof eave overhang */}
      <path d="M6 18 L58 18 L54 25 L6 25 Z" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Horizontal K-style gutter trough */}
      <path d="M8 25 H58 V33 C58 35.5 55.5 36.5 52 36.5 H10 C8.5 36.5 8 35 8 33 Z" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="10" y1="27.5" x2="56" y2="27.5" stroke="var(--primary-bevel)" strokeWidth="1.4" />
      {/* Hanger straps */}
      <rect x="18" y="24" width="3.5" height="12.5" fill="var(--primary-bevel)" stroke="var(--ink)" strokeWidth="1.2" />
      <rect x="36" y="24" width="3.5" height="12.5" fill="var(--primary-bevel)" stroke="var(--ink)" strokeWidth="1.2" />
      {/* Downspout elbow */}
      <path d="M46 36.5 V48 C46 53 49 56 54 56 H61 V49 H55 C54 49 53 48 53 47 V36.5 Z" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Clear water flow stream out of elbow */}
      <path d="M61 51.5 C65 51.5 67 54.5 67 59" fill="none" stroke="var(--prism-4)" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="65" cy="63" r="2" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.2" />
      {/* Two small leaves */}
      <path d="M22 22 C24 16 30 15 32 19 C29 22 25 23 22 22 Z" fill="var(--leaf)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M12 45 C14 40 20 40 21 44 C18 46 14 46 12 45 Z" fill="var(--leaf)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function WindowMotif({ motif, className = 'h-16 w-16' }: { motif: WindowMotifId; className?: string }) {
  switch (motif) {
    case 'double-hung':
      return <DoubleHungIcon className={className} />;
    case 'picture':
      return <PictureWindowIcon className={className} />;
    case 'skylight':
      return <SkylightIcon className={className} />;
    case 'storefront':
      return <StorefrontDoorIcon className={className} />;
    case 'gutter':
      return <GutterElbowIcon className={className} />;
  }
}
