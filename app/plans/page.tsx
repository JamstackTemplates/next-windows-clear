import type { Metadata } from 'next';
import { PrismGlint } from '../../components/art/prism-glint';
import { SashMotif2x2 } from '../../components/art/safety-motifs';
import { ClosingCta } from '../../components/closing-cta';
import { PageHead } from '../../components/page-head';
import { PlanPanes } from '../../components/plan-panes';
import { SiteLink } from '../../components/site-link';
import { business } from '../../content/business';
import { weatherLimits } from '../../content/heights';
import { plans, storeySurcharges } from '../../content/plans';
import { formatDollars } from '../../content/services';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Plans',
  description:
    'Recurring window and gutter cleaning plans for Denver homes and commercial storefronts, with transparent storey surcharges and flexible rescheduling.',
  alternates: { canonical: absoluteUrl('/plans/') },
};

const INCLUDED_IN_EVERY_PLAN = [
  'Reminder email or phone call a week ahead of every visit — nothing happens without your go-ahead.',
  'Pure deionised water on exterior panes so frames, sills and glass dry clear with no soap residue.',
  'Free weather rescheduling if Front Range winds top 25 mph or temperatures drop below 25 °F.',
  'No lock-in contract: pause for winter, skip a round, or switch cadence with a quick email.',
  'Walk-round inspection on the day so any missed mark is fixed before the crew leaves.',
];

const PLAN_FAQS = [
  {
    q: 'Can I skip a visit or push a round back by a week?',
    a: "Yes. We send a reminder before each round. Reply to skip that visit or suggest another week — there's no cancellation fee.",
  },
  {
    q: 'Can I pause a residential plan over deep winter?',
    a: `Yes. Many homeowners pause between December and February when temperatures dip below ${weatherLimits.minTempF} °F or snow blocks side yards, then resume in spring.`,
  },
  {
    q: 'What happens on rain, snow or high-wind days?',
    a: `Light rain doesn't ruin pure-water exterior glass, but we pause for wind above ${weatherLimits.maxWindMph} mph, lightning, ice or temperatures under ${weatherLimits.minTempF} °F and reschedule directly with you.`,
  },
  {
    q: 'Is my plan confirmed as soon as I send an enquiry?',
    a: "No. Sending a message starts a quote enquiry. We reply within one working day with your written quote and suggested dates — nothing is scheduled until we confirm together by email or phone.",
  },
];

export default function PlansPage() {
  const twoSeasons = plans.find(p => p.id === 'two-seasons')!;
  const oneStoreyFrom = twoSeasons.fromPrice;
  const twoStoreyFrom = twoSeasons.fromPrice + storeySurcharges.secondStoreyAdd;
  const thirdStoreyFrom = twoSeasons.fromPrice + storeySurcharges.thirdStoreyAdd;

  return (
    <>
      {/* 1. Page head with 2x2 bronze sash motif */}
      <PageHead
        eyebrow="Recurring care"
        title="Residential & commercial plans"
        art={<SashMotif2x2 className="h-32 w-44 sm:h-36 sm:w-48" />}
      >
        <p>
          Keep panes bright across Denver&apos;s dusty springs and cottonwood falls without chasing a new quote every season.
          Every plan starts as a simple enquiry with no upfront payment.
        </p>
      </PageHead>

      {/* 2. Residential / Commercial switch + three tall panes in one storefront frame */}
      <section className="bg-sky-low py-14 sm:py-16">
        <div className="wrap">
          <PlanPanes variant="full" />
        </div>
      </section>

      {/* 3. What every plan includes — single wide reflective pane */}
      <section className="bg-sky py-14 sm:py-16">
        <div className="wrap">
          <div className="bronze-sash glass-pane p-6 sm:p-10">
            <span className="prism-hairline mb-6 max-w-52" aria-hidden="true" />
            <p className="eyebrow">Standard across all six plans</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-light text-ink">
              What every plan includes
            </h2>
            <ul className="mt-6 grid gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {INCLUDED_IN_EVERY_PLAN.map(item => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-glass-edge bg-surface/85 p-4 text-sm text-ink"
                >
                  <PrismGlint className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. How pricing works — stacked 1-, 2-, and 3-storey elevation bands */}
      <section className="bg-sky-low py-14 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <p className="eyebrow">Transparent guide rates</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-light text-ink">
              How pricing works
            </h2>
            <p className="mt-4 text-muted">
              Every quote is based on pane count and building height — never guesswork. Residential guide prices cover a{' '}
              <strong className="text-ink">
                {storeySurcharges.baseStoreys}-storey home of up to {storeySurcharges.baseMaxPanes} panes
              </strong>
              . Larger pane counts, storm windows, French grids or heavy hard-water spots are priced transparently in your quote reply.
            </p>
            <p className="mt-4 text-sm text-muted">
              {storeySurcharges.thirdStoreyNote} Need to check how we reach upper storeys safely?{' '}
              <SiteLink href="/safety/" className="text-link">
                See our storey gauge
              </SiteLink>
              .
            </p>
          </div>

          {/* Stacked architectural elevation showing surcharges directly from content/plans.ts */}
          <div className="bronze-sash bg-surface">
            {/* Third storey (top of stack) */}
            <div className="glass-pane border-b-4 border-primary p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="mono-label text-muted">3rd storey · up to {weatherLimits.maxReachFeet} ft</span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    Three-storey homes &amp; townhomes
                  </h3>
                </div>
                <span className="border border-primary bg-surface px-3 py-1 font-mono text-sm font-bold text-ink">
                  +{formatDollars(storeySurcharges.thirdStoreyAdd)} / visit
                </span>
              </div>
              <p className="mt-2 mb-0 text-sm text-muted">
                Example Two Seasons guide from {formatDollars(thirdStoreyFrom)} — third-storey and hard-to-reach glass is always quoted after the walk-round.
              </p>
            </div>

            {/* Second storey (middle) */}
            <div className="glass-pane-surface border-b-4 border-primary p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="mono-label text-muted">2nd storey · up to 24 ft</span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    Two-storey Denver homes
                  </h3>
                </div>
                <span className="border border-glass-edge bg-glass px-3 py-1 font-mono text-sm font-bold text-ink">
                  +{formatDollars(storeySurcharges.secondStoreyAdd)} / visit
                </span>
              </div>
              <p className="mt-2 mb-0 text-sm text-muted">
                Two Seasons starts from <strong className="text-ink">{formatDollars(twoStoreyFrom)}</strong> per visit for a two-storey home up to {storeySurcharges.baseMaxPanes} panes.
              </p>
            </div>

            {/* Ground / 1st storey (base) */}
            <div className="bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="mono-label text-muted">1st storey · up to 12 ft</span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    Bungalows &amp; single-storey homes
                  </h3>
                </div>
                <span className="border border-glass-edge bg-sky px-3 py-1 font-mono text-sm font-bold text-ink">
                  Base rate · from {formatDollars(oneStoreyFrom)}
                </span>
              </div>
              <p className="mt-2 mb-0 text-sm text-muted">
                Base residential rate for up to {storeySurcharges.baseMaxPanes} panes. Two Seasons starts from{' '}
                <strong className="text-ink">{formatDollars(oneStoreyFrom)}</strong> per visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Plan FAQ — native <details> sliding sash rails (no headings inside <summary>) */}
      <section aria-labelledby="plan-faq-heading" className="bg-sky py-14 sm:py-16">
        <div className="wrap max-w-4xl">
          <p className="eyebrow">Common questions</p>
          <h2
            id="plan-faq-heading"
            className="mt-2 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-light text-ink"
          >
            Plan FAQ
          </h2>

          <div className="sash-faq mt-7">
            {PLAN_FAQS.map(item => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <div className="px-6 py-4 text-base text-muted">
                  <p className="m-0">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to action */}
      <ClosingCta>
        <ClosingCta.Eyebrow>Start an enquiry</ClosingCta.Eyebrow>
        <ClosingCta.Heading>Ask for a plan quote</ClosingCta.Heading>
        <ClosingCta.Body>
          Tell us which plan catches your eye, your suburb, and how many storeys your property has. We&apos;ll send back a tailored quote and suggested start weeks.
        </ClosingCta.Body>
        <ClosingCta.Actions>
          <ClosingCta.PrimaryAction>Ask for a quote</ClosingCta.PrimaryAction>
        </ClosingCta.Actions>
        <ClosingCta.Note>{business.enquiries.responseExpectation}</ClosingCta.Note>
      </ClosingCta>
    </>
  );
}
