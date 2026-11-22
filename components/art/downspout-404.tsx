/** 404 art: "Down the downspout" — downspout elbow, paper page sliding into a cloud-reflecting puddle, leaves. */
export function Downspout404Art({ className = 'mx-auto w-full max-w-md' }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Illustration of a bronze downspout elbow with a folded paper page sliding into a puddle that reflects a cloud and two leaves."
      viewBox="0 0 420 260"
      className={`block h-auto ${className}`}
    >
      {/* Subtle masonry corner wall on left */}
      <rect x="24" y="12" width="112" height="196" fill="var(--stone-fill)" stroke="var(--ink)" strokeWidth="1.5" />
      <line x1="24" y1="60" x2="136" y2="60" stroke="var(--glass-edge)" strokeWidth="1.2" />
      <line x1="24" y1="108" x2="136" y2="108" stroke="var(--glass-edge)" strokeWidth="1.2" />
      <line x1="24" y1="156" x2="136" y2="156" stroke="var(--glass-edge)" strokeWidth="1.2" />

      {/* Ground pavement */}
      <line x1="12" y1="208" x2="408" y2="208" stroke="var(--ink)" strokeWidth="1.5" />

      {/* Vertical bronze downspout with straps and elbow */}
      <path
        d="M112 12 H138 V152 C138 164 146 172 158 172 H198 V198 H152 C128 198 112 182 112 158 Z"
        fill="var(--bronze-frame)"
        stroke="var(--ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="118" y1="14" x2="118" y2="156" stroke="var(--primary-bevel)" strokeWidth="1.6" />
      {/* Wall mounting straps */}
      <rect x="104" y="48" width="42" height="9" rx="1.5" fill="var(--primary-bevel)" stroke="var(--ink)" strokeWidth="1.4" />
      <rect x="104" y="114" width="42" height="9" rx="1.5" fill="var(--primary-bevel)" stroke="var(--ink)" strokeWidth="1.4" />

      {/* Reflective puddle on pavement */}
      <ellipse cx="284" cy="218" rx="108" ry="26" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.5" />
      {/* Cloud reflected inside puddle */}
      <path
        d="M276 226 h44 a7 7 0 0 0 1-14 a11 11 0 0 0-21-3 a8 8 0 0 0-24 17 Z"
        fill="var(--cloud-fill)"
        opacity="0.9"
      />
      {/* Puddle reflection streak & prism glint */}
      <path d="M222 214 H268" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <path d="M318 228 H356" stroke="var(--prism-4)" strokeWidth="1.5" strokeLinecap="round" opacity="var(--prism-opacity)" />

      {/* Folded 404 paper page sliding out of the elbow into the puddle */}
      <g transform="translate(182 164) rotate(16)">
        <path
          d="M0 10 L56 0 L72 42 L14 52 Z"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line x1="14" y1="18" x2="48" y2="12" stroke="var(--muted)" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="17" y1="28" x2="54" y2="21" stroke="var(--muted)" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="20" y1="38" x2="42" y2="34" stroke="var(--primary-strong)" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Water splash beads */}
      <circle cx="206" cy="204" r="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
      <circle cx="256" cy="196" r="2.4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />

      {/* Drifting leaves */}
      <path
        d="M286 150 C294 140 310 142 314 152 C304 156 293 156 286 150 Z"
        fill="var(--leaf)"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M352 198 C358 190 370 190 374 198 C366 202 358 202 352 198 Z"
        fill="var(--leaf)"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M174 226 C180 218 192 219 195 227 C187 230 179 230 174 226 Z"
        fill="var(--leaf)"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
