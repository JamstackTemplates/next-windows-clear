import type { ReactNode } from 'react';

interface PageHeadProps {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  /** Architectural SVG motif or hero crop displayed on the right side of the sky band. */
  art?: ReactNode;
}

/**
 * Sky-band architectural page head used by Services, Plans, Heights & safety, and Contact.
 * Features a bronze sill underline and an optional right-side motif or hero crop.
 */
export function PageHead({ eyebrow, title, children, id, art }: PageHeadProps) {
  return (
    <header className="relative overflow-hidden border-b-4 border-primary bg-sky">
      <div className="wrap grid items-end gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:py-14">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1
            id={id}
            className="mt-3 max-w-[16ch] font-display text-[clamp(2.5rem,6vw,4.35rem)] font-light tracking-tight text-ink"
          >
            {title}
          </h1>
          {children ? (
            <div className="mt-4 max-w-(--measure) text-[clamp(1.05rem,1.4vw,1.18rem)] text-muted">
              {children}
            </div>
          ) : null}
        </div>
        {art ? <div className="justify-self-start lg:justify-self-end">{art}</div> : null}
      </div>
    </header>
  );
}
