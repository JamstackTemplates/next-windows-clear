import type { CSSProperties, ReactNode } from 'react';
import { business } from '../content/business';
import { hoursSummaryLine } from '../lib/hours';
import { asset } from '../lib/paths';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

function HeroSection({ children }: ContentProps) {
  return (
    <section className="overflow-hidden border-b-4 border-primary bg-sky">
      <div className="relative mx-auto max-w-[96rem]">
        <div className="flex flex-col justify-center px-4 py-6 sm:px-8 lg:min-h-[38rem] lg:w-[44%] lg:py-14 lg:pr-10 lg:pl-[max(2rem,calc((100vw-78rem)/2+1rem))]">
          {children}
        </div>
      </div>
    </section>
  );
}

function Heading({ children }: ContentProps) {
  return (
    <h1 className="font-display text-[clamp(2.55rem,5.4vw,5.25rem)] font-light leading-[1.01] tracking-[-0.03em] text-ink">
      {children}
    </h1>
  );
}

const photoSources = {
  '--hero-photo-light': `url("${asset('/windows-light.webp')}")`,
  '--hero-photo-dark': `url("${asset('/windows-dark.webp')}")`,
} as CSSProperties;

function Photo() {
  return (
    <div
      role="img"
      aria-label="A cleaner uses a water-fed pole from the sidewalk while the Front Range reflects in the bronze-framed storefront windows."
      style={photoSources}
      className="hero-photo art-hide-print bronze-sash my-4 aspect-[16/10] bg-cover bg-position-[center_68%] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[44%] lg:my-0 lg:aspect-auto lg:border-0 lg:border-l-8 lg:bg-center"
    />
  );
}

function Subline({ children }: ContentProps) {
  return (
    <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mt-5">
      {children}
    </p>
  );
}

function Actions({
  primaryLabel,
  secondaryLabel,
  primaryHref = '/contact/',
  secondaryHref = '/plans/',
}: {
  primaryLabel: ReactNode;
  secondaryLabel: ReactNode;
  primaryHref?: string;
  secondaryHref?: string;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-7">
      <SiteLink href={primaryHref} className="button">
        {primaryLabel}
      </SiteLink>
      <SiteLink href={secondaryHref} className="button button-outline">
        {secondaryLabel}
      </SiteLink>
    </div>
  );
}

function PhoneBar() {
  const hasHours = business.hours.length > 0;
  const hasPhone = Boolean(business.phone);
  if (!hasHours && !hasPhone) return null;

  const telHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`;
  const summary = hasHours ? hoursSummaryLine(business.hours) : '';

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-glass-edge pt-4 lg:mt-7">
      {hasHours ? <OpenBadge hours={business.hours} variant="inline" /> : null}
      {hasHours && hasPhone ? <span aria-hidden="true" className="text-glass-edge">·</span> : null}
      {hasPhone ? (
        <a
          href={telHref}
          className="font-mono text-xs font-semibold tracking-wider text-link hover:underline"
        >
          {business.phone}
        </a>
      ) : null}
      {summary ? <span className="font-mono text-xs text-muted">{summary}</span> : null}
    </div>
  );
}

export const Hero = Object.assign(HeroSection, {
  Heading,
  Photo,
  Subline,
  Actions,
  PhoneBar,
});
