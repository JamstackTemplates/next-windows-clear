import type { Metadata } from 'next';
import { PrismGlint } from '../../components/art/prism-glint';
import {
  PureWaterPlantsArt,
  RulerMotif,
  WeatherBadge,
  type WeatherBadgeKind,
} from '../../components/art/safety-motifs';
import { ClosingCta } from '../../components/closing-cta';
import { PageHead } from '../../components/page-head';
import { StoreyGaugeInteractive } from '../../components/storey-gauge-panel';
import { business } from '../../content/business';
import { weatherLimits } from '../../content/heights';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Heights & safety',
  description: `${business.shortName} cleans windows and gutters up to ${weatherLimits.maxReachStoreys} storeys (${weatherLimits.maxReachFeet} ft) from the ground, with clear weather, ladder and pure-water rules.`,
  alternates: { canonical: absoluteUrl('/safety/') },
};

const WEATHER_RULES: readonly { kind: WeatherBadgeKind; label: string; limit: string; detail: string }[] = [
  {
    kind: 'wind',
    label: 'High wind',
    limit: `Above ${weatherLimits.maxWindMph} mph`,
    detail: `Carbon poles and stand-off ladders pause when sustained gusts pass ${weatherLimits.maxWindMph} mph.`,
  },
  {
    kind: 'lightning',
    label: 'Lightning',
    limit: 'Immediate stop',
    detail: 'Carbon-fibre poles conduct electricity — we pack down at the first Front Range thunderhead.',
  },
  {
    kind: 'ice',
    label: 'Freeze & ice',
    limit: `Below ${weatherLimits.minTempF} °F`,
    detail: `We pause below ${weatherLimits.minTempF} °F or when walkways and roof eaves hold black ice.`,
  },
  {
    kind: 'rain',
    label: 'Plan rescheduling',
    limit: 'No penalty',
    detail: 'Weather pauses apply to recurring plan visits too — we message you straight away to pick a fresh date.',
  },
];

const CUSTOMER_SAFETY_CHECKLIST = [
  'Keep dogs and curious pets indoors while gates are open and poles are extended overhead.',
  'Let us know in advance about steep side yards, loose flagstones, low power drops or fragile skylights.',
  'Move vehicles back from garages and eaves when we are clearing second-storey gutters.',
  'Point out exterior outlets, freshly painted trim or leaky window seals during the walk-round.',
];

export default function SafetyPage() {
  return (
    <>
      {/* 1. Page head with calibrated bronze ruler motif */}
      <PageHead
        eyebrow="Plain-spoken policy"
        title="Heights & safety"
        art={<RulerMotif className="h-32 w-44 sm:h-36 sm:w-48" />}
      >
        <p>
          How we reach second- and third-storey glass from the ground, where we draw the line on height and weather, and how we protect your roof, gutters and garden beds.
        </p>
      </PageHead>

      {/* 2. Full interactive Storey Gauge */}
      <section className="bg-sky-low py-14 sm:py-16">
        <div className="wrap">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Interactive elevation</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-light text-ink">
              Building height &amp; cleaning method
            </h2>
            <p className="mt-3 text-muted">
              Select any band on the storey gauge to inspect the window method, gutter method and reach limits we follow on every job.
            </p>
          </div>

          <StoreyGaugeInteractive />
        </div>
      </section>

      {/* 3. Bold height limit statement band ("35 ft" huge + dashed cloud line) */}
      <section className="border-y-4 border-primary bg-sky py-14 sm:py-16">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[auto_1fr]">
          <div className="border-l-8 border-primary pl-6">
            <p className="eyebrow">Our height limit</p>
            <p className="mt-1 mb-0 font-display text-[clamp(4.5rem,11vw,8.5rem)] leading-none font-extrabold tracking-tight text-ink">
              {weatherLimits.maxReachFeet} ft
            </p>
            <p className="mt-2 mb-0 font-mono text-xs font-bold uppercase tracking-widest text-muted">
              Three storeys maximum · Ground-fed
            </p>
          </div>

          <div className="space-y-4">
            {/* Dashed "We stop here" cloud line */}
            <div className="flex items-center gap-4">
              <div className="h-0 flex-1 border-t-2 border-dashed border-primary-strong" />
              <span className="border border-primary bg-surface px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                We stop here
              </span>
              <div className="h-0 flex-1 border-t-2 border-dashed border-primary-strong" />
            </div>

            <p className="text-lg text-ink">
              We clean up to <strong className="font-semibold">{weatherLimits.maxReachStoreys} storeys (about {weatherLimits.maxReachFeet} ft)</strong> from the ground. We don&apos;t do rope access, boom lifts or anything higher.
            </p>
            <p className="text-muted">
              If your office block or townhouse sits above {weatherLimits.maxReachFeet} ft, mention it in your enquiry — we&apos;ll tell you straight away in our reply and gladly suggest a local high-rise or lift specialist.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Weather rules — four bespoke weather badges in a horizontal row */}
      <section className="bg-sky-low py-14 sm:py-16">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">Front Range forecasts</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-light text-ink">
              Weather rules
            </h2>
            <p className="mt-3 text-muted">
              We pause for wind above {weatherLimits.maxWindMph} mph, lightning, ice or temperatures below {weatherLimits.minTempF} °F, and reschedule with you. This applies to recurring plan visits as well as one-off cleans.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WEATHER_RULES.map(rule => (
              <article key={rule.kind} className="bronze-plaque flex flex-col justify-between p-5">
                <div>
                  <WeatherBadge kind={rule.kind} className="h-16 w-16" />
                  <p className="mono-label mt-4 font-bold text-primary-strong">{rule.limit}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink">{rule.label}</h3>
                  <p className="mt-2 mb-0 text-sm text-muted">{rule.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ladder & roof rules beside Pure water & plants — asymmetric split */}
      <section className="bg-sky py-14 sm:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          {/* Left: Ladder and roof rules */}
          <div className="bronze-sash glass-pane-surface p-6 sm:p-8">
            <p className="eyebrow">Rigging &amp; footing</p>
            <h2 className="mt-2 font-display text-3xl font-light text-ink">Ladder and roof rules</h2>
            <ul className="mt-5 space-y-3.5 p-0 text-base text-ink">
              <li className="flex items-start gap-3">
                <PrismGlint className="mt-1 h-4 w-4 shrink-0" />
                <span>
                  Ladders are set only on <strong className="font-semibold">firm, level ground</strong> with rubber stand-offs — never resting against aluminium gutters.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PrismGlint className="mt-1 h-4 w-4 shrink-0" />
                <span>
                  Ladders reach <strong className="font-semibold">{weatherLimits.maxLadderStoreys} storeys at most</strong>. Third-storey glass and gutters are worked strictly from the ground with carbon poles and vacuum tubes.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PrismGlint className="mt-1 h-4 w-4 shrink-0" />
                <span>
                  We do <strong className="font-semibold">not walk on roofs steeper than {weatherLimits.maxRoofPitch}</strong>, nor on clay tile, slate or wet roofs.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: Pure water and plants */}
          <div className="bronze-plaque p-6 sm:p-7">
            <p className="eyebrow">Zero harsh runoff</p>
            <h2 className="mt-2 font-display text-3xl font-light text-ink">Pure water and plants</h2>
            <PureWaterPlantsArt className="mt-4 w-full" />
            <p className="mt-4 text-sm text-ink">
              Outside windows are washed with pure deionised water — no detergent or ammonia spraying onto siding or garden soil.
            </p>
            <p className="mt-2 mb-0 text-sm text-muted">
              After gutter clear-outs and downspout flushes, we give surrounding flower beds and shrubs a gentle fresh-water rinse.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Customer safety checklist & Insurance note in a bronze plaque */}
      <section className="bg-sky-low py-14 sm:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start">
          <div>
            <p className="eyebrow">Working together</p>
            <h2 className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-light text-ink">
              What helps us work safely
            </h2>
            <ul className="mt-5 space-y-3 p-0 text-base text-ink">
              {CUSTOMER_SAFETY_CHECKLIST.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <PrismGlint className="mt-1 h-4 w-4 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside aria-label="Insurance details" className="bronze-plaque p-6 sm:p-7">
            <span className="prism-hairline mb-4 max-w-32" aria-hidden="true" />
            <p className="eyebrow">Coverage &amp; certificates</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink">Insurance</h3>
            <p className="mt-3 text-base text-ink">
              Fully insured; certificate available on request for commercial clients.
            </p>
            <p className="mt-3 mb-0 font-mono text-xs text-muted">
              Sample gallery wording — replace with your policy details before publishing a live business site.
            </p>
          </aside>
        </div>
      </section>

      {/* 7. Call to action */}
      <ClosingCta>
        <ClosingCta.Eyebrow>Unsure about access?</ClosingCta.Eyebrow>
        <ClosingCta.Heading>Ask us about your building</ClosingCta.Heading>
        <ClosingCta.Body>
          Not sure whether a third-storey dormer, steep pitch or narrow alley can be cleaned safely from the ground? Describe it in an enquiry and we&apos;ll give you a straight answer.
        </ClosingCta.Body>
        <ClosingCta.Actions>
          <ClosingCta.PrimaryAction>Ask for a quote</ClosingCta.PrimaryAction>
        </ClosingCta.Actions>
        <ClosingCta.Note>{business.enquiries.responseExpectation}</ClosingCta.Note>
      </ClosingCta>
    </>
  );
}
