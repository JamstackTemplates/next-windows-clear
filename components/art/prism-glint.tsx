/** Tiny four-point prism sparkle with spectrum edge, used for list bullets and glints. */
export function PrismGlint({ className = 'h-4 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={className}>
      <path
        d="M10 1.5 L12.2 7.8 L18.5 10 L12.2 12.2 L10 18.5 L7.8 12.2 L1.5 10 L7.8 7.8 Z"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M10 2.5 L11.8 8.2" stroke="var(--prism-1)" strokeWidth="1.2" strokeLinecap="round" opacity="var(--prism-opacity)" />
      <path d="M12.2 8.2 L17.5 10" stroke="var(--prism-2)" strokeWidth="1.2" strokeLinecap="round" opacity="var(--prism-opacity)" />
      <path d="M17.5 10 L12.2 11.8" stroke="var(--prism-4)" strokeWidth="1.2" strokeLinecap="round" opacity="var(--prism-opacity)" />
      <path d="M7.8 11.8 L10 17.5" stroke="var(--prism-5)" strokeWidth="1.2" strokeLinecap="round" opacity="var(--prism-opacity)" />
    </svg>
  );
}
