import type { Metadata } from 'next';
import { ClosingCta } from '../components/closing-cta';
import { Hero } from '../components/hero';
import { HomeSections, type VisitStep } from '../components/home-sections';
import { business } from '../content/business';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

const VISIT_STEPS: readonly VisitStep[] = [
  {
    numeral: '01',
    title: 'Walk-round',
    body: 'We check every window, screen, track and gutter run with you first, confirm pane counts and note any tender shrubs or steep eaves.',
  },
  {
    numeral: '02',
    title: 'Pure-water clean',
    body: 'Deionised water fed through carbon poles scrubs upper panes and frames spotless from the pavement — no detergent film left behind.',
  },
  {
    numeral: '03',
    title: 'Gutters & detail',
    body: 'Debris is hand-cleared and bagged, downspouts are flushed, interior glass is squeegeed dry and every sill gets a clean towel wipe.',
  },
  {
    numeral: '04',
    title: 'Check together',
    body: 'Before we pack the hoses we walk the glass line with you in daylight so any stubborn spot is touched up on the spot.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero scene */}
      <Hero>
        <Hero.Heading>Windows so clear you&apos;ll check they&apos;re still there.</Hero.Heading>
        <Hero.Photo />
        <Hero.Subline>
          Streak-free glass and flowing gutters for Denver homes and storefronts, on a plan or a one-off visit.
        </Hero.Subline>
        <Hero.Actions primaryLabel="Ask for a quote" secondaryLabel="See plans" />
        <Hero.PhoneBar />
      </Hero>

      {/* 2. What we clean — four asymmetric window panes sharing one reflected sky */}
      <HomeSections.ServiceSash
        eyebrow="What we clean"
        heading="Four ways we keep Front Range glass bright"
        intro="From bungalow double-hung sashes to street-front café doors and clogged cottonwood gutters, every visit has clear guide pricing before we set foot on site."
        linkLabel="All services & guide prices"
      />

      {/* 3. Plans preview — Residential / Commercial sliding-sash switch */}
      <HomeSections.PlansPreview
        eyebrow="Plans & recurring rounds"
        heading="Pick a rhythm that matches your building"
        intro="Switch between residential and commercial storefront plans. Every plan starts with an enquiry — we reply with a quote and suggested dates before anything is arranged."
        compareLabel="Compare all plans & pricing rules"
      />

      {/* 4. Compact Storey Gauge */}
      <HomeSections.CompactGauge
        eyebrow="Heights & safety"
        heading="How high do we go?"
        intro="We clean up to three storeys (about 35 ft) using pure-water carbon poles from the ground. Above three storeys we stop and gladly point you to a Denver rope-access or lift specialist."
        linkLabel="Read our heights & safety policy"
      />

      {/* 5. How a visit runs — oversized glass numerals */}
      <HomeSections.VisitSteps
        eyebrow="On the day"
        heading="How a visit runs"
        steps={VISIT_STEPS}
      />

      {/* 6. Service area & phone hours */}
      <HomeSections.AreaAndHours
        eyebrow="Where we work"
        heading="Across Denver and nearby suburbs"
        intro="Our crews cover a 20-mile radius of Denver Union Station for bungalows, two-storey homes, townhomes and low-rise commercial storefronts."
      />

      {/* 7. Closing call to action */}
      <ClosingCta>
        <ClosingCta.Eyebrow>Quote enquiries</ClosingCta.Eyebrow>
        <ClosingCta.Heading>Ask for a quote</ClosingCta.Heading>
        <ClosingCta.Body>
          Tell us roughly how many storeys and windows you have — and whether gutters are part of the job — for a clear written quote.
        </ClosingCta.Body>
        <ClosingCta.Actions>
          <ClosingCta.PrimaryAction>Ask for a quote</ClosingCta.PrimaryAction>
        </ClosingCta.Actions>
        <ClosingCta.Note>{business.enquiries.responseExpectation}</ClosingCta.Note>
      </ClosingCta>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </>
  );
}
