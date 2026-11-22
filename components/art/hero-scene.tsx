/** Cropped hero detail for the Services page head: dormer window being poled. */
export function HeroDormerCrop({ className = 'h-40 w-full max-w-sm' }: { className?: string }) {
  return (
    <div className={`art-hide-print bronze-sash overflow-hidden ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="145 148 215 170"
        className="block h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect x="145" y="148" width="215" height="170" fill="var(--sky)" />
        <polygon points="145,298 220,174 360,298" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" />
        <polygon points="154,230 242,162 330,230" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="172" y="206" width="140" height="88" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" />
        <rect x="184" y="216" width="116" height="64" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
        <rect x="190" y="222" width="32" height="52" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.3" />
        <rect x="226" y="222" width="32" height="52" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.3" />
        <rect x="262" y="222" width="32" height="52" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.3" />
        <path d="M194 272 L212 222 H218 L200 272 Z" fill="#FFFFFF" opacity="0.34" />
        <path d="M230 272 L248 222 H254 L236 272 Z" fill="#FFFFFF" opacity="0.34" />
        <line x1="322" y1="336" x2="245" y2="246" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
        <line x1="322" y1="336" x2="245" y2="246" stroke="var(--primary-bevel)" strokeWidth="2" strokeLinecap="round" />
        <g transform="translate(242 242) rotate(-32)">
          <rect x="-15" y="-5" width="30" height="9" rx="2" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
        </g>
        <g fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2">
          <circle cx="222" cy="240" r="2.5" />
          <circle cx="258" cy="233" r="2.2" />
          <circle cx="242" cy="264" r="2.1" />
        </g>
        <g transform="translate(204 234)">
          <path d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
        </g>
        <rect x="145" y="294" width="215" height="11" fill="var(--bronze-frame)" stroke="var(--ink)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
