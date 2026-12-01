import type { ReactNode } from 'react';
import { business } from '../content/business';
import { heightBands, weatherLimits } from '../content/heights';
import { storeySurcharges } from '../content/plans';
import {
  formatDollars,
  groupFromPrice,
  serviceGroups,
  servicesByGroup,
} from '../content/services';
import { GutterDivider } from './art/gutter-divider';
import { PrismGlint } from './art/prism-glint';
import { StoreyGaugeGraphic } from './art/storey-gauge';
import { WindowMotif } from './art/window-icons';
import { HoursPlaque } from './hours-plaque';
import { PlanPanes } from './plan-panes';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/**
 * Section 2: "What we clean"
 * One wide bronze sash divided asymmetrically (3fr / 2fr / 2fr / 3fr) across one continuous
 * reflected Front Range sky panorama behind all four panes.
 */
function ServiceSashSection({
  eyebrow,
  heading,
  intro,
  linkLabel,
}: {
  eyebrow: ReactNode;
  heading: ReactNode;
  intro: ReactNode;
  linkLabel: ReactNode;
}) {
  return (
    <section className="bg-sky-low py-16 sm:py-20">
      <div className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-light text-ink">
              {heading}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{intro}</p>
          </div>
          <SiteLink href="/services/" className="button button-outline">
            {linkLabel}
          </SiteLink>
        </div>

        {/* Single wide bronze sash with continuous reflected sky panorama across all 4 panes */}
        <div className="bronze-sash relative overflow-hidden">
          {/* Continuous reflected sky, clouds & Front Range silhouette behind all 4 panes */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 340"
            preserveAspectRatio="xMidYMax slice"
            className="art-hide-print pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="sash-pano-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--sky)" />
                <stop offset="68%" stopColor="var(--glass)" />
                <stop offset="100%" stopColor="var(--sky-low)" />
              </linearGradient>
            </defs>
            <rect width="1200" height="340" fill="url(#sash-pano-sky)" />
            <path
              d="M72 86 h92 a15 15 0 0 0 2-30 a21 21 0 0 0-40-5 a15 15 0 0 0-54 35 Z"
              fill="var(--cloud-fill)"
              opacity="0.7"
            />
            <path
              d="M520 74 h106 a16 16 0 0 0 1-31 a23 23 0 0 0-43-6 a16 16 0 0 0-64 37 Z"
              fill="var(--cloud-fill)"
              opacity="0.65"
            />
            <path
              d="M936 92 h86 a14 14 0 0 0 2-28 a19 19 0 0 0-37-4 a14 14 0 0 0-51 32 Z"
              fill="var(--cloud-fill)"
              opacity="0.7"
            />
            {/* Continuous Front Range ridge spanning all four panes */}
            <path
              d="M0 302 L98 242 L188 268 L302 214 L410 258 L544 202 L682 254 L816 210 L942 252 L1068 198 L1200 246 V340 H0 Z"
              fill="var(--mountain)"
              opacity="0.34"
            />
            {/* Continuous diagonal sunlight reflection band */}
            <path d="M120 340 L310 0 H375 L185 340 Z" fill="#FFFFFF" opacity="0.16" />
            <path d="M740 340 L930 0 H980 L790 340 Z" fill="#FFFFFF" opacity="0.13" />
          </svg>

          {/* 4 asymmetric panes: 3fr / 2fr / 2fr / 3fr on desktop, stacked sash on mobile */}
          <div className="relative z-10 grid gap-2 lg:grid-cols-[3fr_2fr_2fr_3fr]">
            {serviceGroups.map(group => {
              const items = servicesByGroup(group.id);
              const from = groupFromPrice(group.id);
              const previewItems = items.slice(0, 3);
              return (
                <article
                  key={group.id}
                  className="glass-pane-interactive flex flex-col justify-between bg-surface/62 p-6 backdrop-blur-[1px] sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <WindowMotif motif={group.motif} className="h-14 w-14 shrink-0" />
                      {from !== null ? (
                        <span className="border border-glass-edge bg-surface/90 px-2.5 py-1 font-mono text-xs font-bold text-ink">
                          FROM {formatDollars(from)}
                        </span>
                      ) : (
                        <span className="border border-primary bg-sky-low px-2.5 py-1 font-mono text-xs font-semibold text-ink">
                          PAUSED
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                      <SiteLink
                        href={`/services/#${group.id}`}
                        className="text-ink no-underline hover:text-link hover:underline"
                      >
                        {group.name}
                      </SiteLink>
                    </h3>

                    <ul className="mt-3 space-y-1.5 p-0 text-sm text-ink/90">
                      {previewItems.map(svc => (
                        <li key={svc.id} className="flex items-start gap-2">
                          <PrismGlint className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{svc.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 mb-0 border-t border-glass-edge/80 pt-3 font-mono text-xs text-muted">
                    <SiteLink href={`/services/#${group.id}`} className="text-link">
                      See {items.length} services →
                    </SiteLink>
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Section 3: Plans preview on --sky band */
function PlansPreviewSection({
  eyebrow,
  heading,
  intro,
  compareLabel,
}: {
  eyebrow: ReactNode;
  heading: ReactNode;
  intro: ReactNode;
  compareLabel: ReactNode;
}) {
  return (
    <section className="bg-sky py-16 sm:py-20">
      <div className="wrap">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-light text-ink">
            {heading}
          </h2>
          <p className="mt-3 text-muted">{intro}</p>
        </div>

        <PlanPanes variant="preview" />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-glass-edge pt-6">
          <p className="m-0 text-sm text-muted">
            Residential guide prices cover a {storeySurcharges.baseStoreys}-storey home up to{' '}
            {storeySurcharges.baseMaxPanes} panes. Second storey adds {formatDollars(storeySurcharges.secondStoreyAdd)};
            third storey adds {formatDollars(storeySurcharges.thirdStoreyAdd)} and is quoted after the walk-round.
          </p>
          <SiteLink href="/plans/" className="text-link shrink-0 font-medium">
            {compareLabel} →
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

/** Section 4: Compact Storey Gauge preceded by a full-bleed Gutter rail divider */
function CompactGaugeSection({
  eyebrow,
  heading,
  intro,
  linkLabel,
}: {
  eyebrow: ReactNode;
  heading: ReactNode;
  intro: ReactNode;
  linkLabel: ReactNode;
}) {
  return (
    <>
      <GutterDivider className="bg-sky-low" />
      <section className="bg-sky-low py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] lg:items-center lg:gap-14">
          {/* Left: full section height static Storey Gauge */}
          <div className="bronze-sash bg-surface p-3 sm:p-4">
            <StoreyGaugeGraphic compact />
          </div>

          {/* Right: concise storey breakdown + height limit */}
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-light text-ink">
              {heading}
            </h2>
            <p className="mt-4 max-w-xl text-base text-muted">{intro}</p>

            <dl className="mt-6 divide-y divide-glass-edge border-y border-glass-edge">
              {heightBands.map(band => (
                <div key={band.id} className="grid gap-1 py-3.5 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                  <dt className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    {band.label}
                    <span className="mt-0.5 block font-normal text-muted">
                      {band.maxFeet !== null ? `Up to ${band.maxFeet} ft` : `Over ${weatherLimits.maxReachFeet} ft`}
                    </span>
                  </dt>
                  <dd className="m-0 text-sm text-ink/90">
                    {band.method}
                    {band.surchargeNote ? (
                      <span className="mt-1 block font-mono text-xs text-muted">{band.surchargeNote}</span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <SiteLink href="/safety/" className="button">
                {linkLabel}
              </SiteLink>
              <span className="font-mono text-xs text-muted">
                We pause at wind &gt; {weatherLimits.maxWindMph} mph or below {weatherLimits.minTempF} °F
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export interface VisitStep {
  numeral: string;
  title: string;
  body: string;
}

/** Section 5: "How a visit runs" — oversized outlined-glass numerals joined by a dotted hose line */
function VisitStepsSection({
  eyebrow,
  heading,
  steps,
}: {
  eyebrow: ReactNode;
  heading: ReactNode;
  steps: readonly VisitStep[];
}) {
  return (
    <section className="bg-sky py-16 sm:py-20">
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-light text-ink">
            {heading}
          </h2>
        </div>

        <ol className="relative m-0 mt-10 grid list-none gap-8 p-0 lg:grid-cols-4 lg:gap-6">
          {/* Horizontal dotted pure-water hose line connecting steps on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[4.2rem] right-8 left-8 hidden border-t-3 border-dashed border-primary/55 lg:block"
          />
          {steps.map(step => (
            <li
              key={step.numeral}
              className="relative grid grid-cols-[5.5rem_1fr] items-start gap-4 border-l-2 border-dashed border-primary/45 pl-4 lg:block lg:border-l-0 lg:pl-0"
            >
              <span
                aria-hidden="true"
                className="glass-numeral block text-[4.5rem] sm:text-[5.5rem] lg:text-[clamp(5.5rem,9vw,8.5rem)]"
              >
                {step.numeral}
              </span>
              <div className="lg:mt-4">
                <h3 className="font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Section 6: Service area destination board + bronze phone hours plaque */
function AreaAndHoursSection({
  eyebrow,
  heading,
  intro,
}: {
  eyebrow: ReactNode;
  heading: ReactNode;
  intro: ReactNode;
}) {
  const hasArea = business.areaServed.length > 0;
  const hasHours = business.hours.length > 0;
  if (!hasArea && !hasHours) return null;

  return (
    <>
      <GutterDivider className="bg-sky-low" />
      <section className="bg-sky-low py-16 sm:py-20">
        <div
          className={`wrap grid gap-10 lg:items-start ${
            hasArea && hasHours ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]' : ''
          }`}
        >
          {/* Left: Service area set as a two-column mono destination board */}
          {hasArea ? (
            <div>
              <p className="eyebrow">{eyebrow}</p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-light text-ink">
                {heading}
              </h2>
              <p className="mt-3 max-w-xl text-muted">{intro}</p>

              <div className="bronze-sash mt-6 bg-surface p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-glass-edge pb-3">
                  <span className="mono-label font-bold text-ink">Front Range Service Board</span>
                  {business.serviceRadiusNote ? (
                    <span className="font-mono text-xs text-muted">{business.serviceRadiusNote}</span>
                  ) : null}
                </div>
                <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-x-8 gap-y-2.5 p-0 font-mono text-sm sm:grid-cols-2">
                  {business.areaServed.map((area, index) => (
                    <li
                      key={area}
                      className="flex items-center justify-between border-b border-glass-edge/60 pb-2 text-ink"
                    >
                      <span>{area}</span>
                      <span className="text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 mb-0 text-xs text-muted">
                  No walk-in shop — our vans travel directly from central Denver to your home or premises.
                </p>
              </div>
            </div>
          ) : null}

          {/* Right: Phone hours bronze plaque */}
          {hasHours ? <HoursPlaque heading="Phone &amp; quote line" /> : null}
        </div>
      </section>
    </>
  );
}

export const HomeSections = {
  ServiceSash: ServiceSashSection,
  PlansPreview: PlansPreviewSection,
  CompactGauge: CompactGaugeSection,
  VisitSteps: VisitStepsSection,
  AreaAndHours: AreaAndHoursSection,
};

export type { ContentProps };
