import type { ReactNode } from 'react';
import { MountainHorizonBand } from './art/safety-motifs';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

function ClosingCtaSection({ children }: ContentProps) {
  return (
    <section className="glass-pane relative overflow-hidden border-t-4 border-primary py-16 sm:py-20">
      <MountainHorizonBand fill="var(--mountain)" opacity={0.32} className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full" />
      <div className="wrap relative z-10 max-w-3xl text-left">
        <span className="prism-hairline mb-6 max-w-44" aria-hidden="true" />
        {children}
      </div>
    </section>
  );
}

function Eyebrow({ children }: ContentProps) {
  return <p className="eyebrow">{children}</p>;
}

function Heading({ children }: ContentProps) {
  return (
    <h2 className="mt-2 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-light text-ink">
      {children}
    </h2>
  );
}

function Body({ children }: ContentProps) {
  return <p className="mt-4 max-w-2xl text-lg text-ink/90">{children}</p>;
}

function Actions({ children }: ContentProps) {
  return <div className="mt-7 flex flex-wrap items-center gap-4">{children}</div>;
}

function PrimaryAction({ children, href = '/contact/' }: ContentProps & { href?: string }) {
  return (
    <SiteLink href={href} className="button">
      {children}
    </SiteLink>
  );
}

function Note({ children }: ContentProps) {
  return <p className="mt-5 max-w-2xl font-mono text-xs text-muted">{children}</p>;
}

export const ClosingCta = Object.assign(ClosingCtaSection, {
  Eyebrow,
  Heading,
  Body,
  Actions,
  PrimaryAction,
  Note,
});
