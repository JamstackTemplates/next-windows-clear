import type { Metadata } from 'next';
import { GutterDivider } from '../../components/art/gutter-divider';
import { HeroDormerCrop } from '../../components/art/hero-scene';
import { PrismGlint } from '../../components/art/prism-glint';
import { PureWaterPlantsArt } from '../../components/art/safety-motifs';
import { WindowMotif } from '../../components/art/window-icons';
import { ClosingCta } from '../../components/closing-cta';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { business } from '../../content/business';
import {
  formatDollars,
  seasonLabel,
  services,
  servicesByGroup,
  type Service,
} from '../../content/services';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Guide prices for interior and exterior window cleaning, storefronts, low-rise offices, gutter clear-outs, downspout flushes and solar panel rinses across Denver.',
  alternates: { canonical: absoluteUrl('/services/') },
};

function ServiceSpecimenPlate({ service }: { service: Service }) {
  const season = seasonLabel(service.seasonal);

  return (
    <article
      id={service.id}
      className="bronze-sash glass-pane-interactive flex flex-col justify-between bg-surface"
    >
      {/* Upper reflective glass specimen window */}
      <div className="glass-pane relative flex items-center justify-between gap-4 border-b-4 border-primary p-5">
        <WindowMotif motif={service.motif ?? 'double-hung'} className="h-16 w-16 shrink-0" />
        <div className="text-right">
          <span className="mono-label block text-muted">From</span>
          <span className="font-display text-3xl font-extrabold text-ink">
            {formatDollars(service.fromPrice)}
          </span>
          <span className="mono-label mt-0.5 block text-[0.68rem] text-muted">{service.unit}</span>
        </div>
      </div>

      {/* Hanging bronze-framed nameplate below */}
      <div className="flex flex-1 flex-col justify-between bg-surface p-5">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">{service.name}</h3>
          <p className="mt-2 text-sm text-muted">{service.summary}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-glass-edge/70">
          {season ? (
            <span className="border border-leaf bg-sky-low px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase text-ink">
              {season}
            </span>
          ) : null}
          {!service.available ? (
            <span className="border border-primary bg-sky-low px-2.5 py-0.5 font-mono text-[0.7rem] font-bold uppercase text-ink">
              Not taking bookings right now
            </span>
          ) : (
            <SiteLink href="/contact/" className="font-mono text-xs font-semibold text-link hover:underline">
              Ask for a quote →
            </SiteLink>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  const windowServices = servicesByGroup('windows');
  const commercialServices = servicesByGroup('commercial');
  const gutterServices = servicesByGroup('gutters');
  const extraServices = servicesByGroup('extras');

  return (
    <>
      {/* 1. Page head with cropped dormer window being poled */}
      <PageHead
        eyebrow="Services & guide prices"
        title="What we clean"
        art={<HeroDormerCrop className="h-36 w-64 sm:h-40 sm:w-72" />}
      >
        <p>
          Straightforward guide pricing for Denver homes and small commercial buildings up to three storeys.
          Every quote is confirmed in writing before any visit is arranged.
        </p>
      </PageHead>

      {/* 2. Window & commercial services as large window-type specimens with bronze nameplates */}
      <section id="windows" className="bg-sky-low py-14 sm:py-16">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">Residential glass</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-light text-ink">
              Windows, screens, tracks &amp; skylights
            </h2>
            <p className="mt-3 text-muted">
              Exterior glass is washed with deionised pure water so frames and panes dry spot-free. Interior glass is hand-squeegeed with drop cloths under every sash.
            </p>
          </div>

          <div className="no-print mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {windowServices.map(service => (
              <ServiceSpecimenPlate key={service.id} service={service} />
            ))}
          </div>

          {/* Commercial storefront & low-rise specimen row */}
          <div id="commercial" className="mt-14 border-t border-glass-edge pt-12">
            <div className="max-w-2xl">
              <p className="eyebrow">Commercial premises</p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-light text-ink">
                Storefronts &amp; low-rise offices
              </h2>
              <p className="mt-3 text-muted">
                Street-level cafés, clinics, shops and offices up to three storeys — cleaned early so your doorway is clear before opening.
              </p>
            </div>

            <div className="no-print mt-8 grid gap-6 md:grid-cols-3">
              {commercialServices.map(service => (
                <ServiceSpecimenPlate key={service.id} service={service} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Gutter services hanging from a full-bleed K-style gutter rail */}
      <section id="gutters" className="bg-sky py-14 sm:py-16">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">Roofline drainage</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-light text-ink">
              Gutters &amp; downspouts
            </h2>
            <p className="mt-3 text-muted">
              Every gutter clear-out bags debris cleanly off your paths and finishes with a garden-plant rinse around downspouts.
            </p>
          </div>
        </div>

        {/* Gutter rail spanning the section with hanging service tags */}
        <div className="no-print mt-8">
          <GutterDivider className="bg-sky" />
          <div className="wrap -mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gutterServices.map(service => {
              const season = seasonLabel(service.seasonal);
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="relative flex flex-col justify-between border-2 border-primary bg-surface p-5 pt-7"
                >
                  {/* Bronze bracket hanger connecting tag up to the gutter rail */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-4 left-1/2 h-5 w-4 -translate-x-1/2 border-2 border-ink bg-primary-bevel"
                  />
                  <div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-glass-edge pb-3">
                      <span className="font-display text-3xl font-extrabold text-ink">
                        {formatDollars(service.fromPrice)}
                      </span>
                      <span className="mono-label text-right text-[0.68rem] text-muted">{service.unit}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-ink">{service.name}</h3>
                    <p className="mt-2 text-sm text-muted">{service.summary}</p>
                  </div>

                  <div className="mt-4 space-y-2 pt-3 border-t border-glass-edge/70">
                    {season ? (
                      <p className="m-0 border border-leaf bg-sky-low px-2.5 py-1 font-mono text-[0.7rem] font-semibold uppercase text-ink">
                        {season}
                      </p>
                    ) : null}
                    {!service.available ? (
                      <p className="m-0 border border-primary bg-sky-low px-2.5 py-1 font-mono text-[0.7rem] font-bold uppercase text-ink">
                        Not taking bookings right now
                      </p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="wrap mt-6 flex justify-end">
            <p className="m-0 border-2 border-primary bg-sky-low px-4 py-2 font-mono text-xs font-semibold text-ink">
              Seasonal downspout note: Fall leaf round runs Oct–Nov before early Front Range freezes.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Add-ons and extras — compact two-column dotted-leader price list in a glass pane */}
      <section id="extras" className="bg-sky-low py-14 sm:py-16">
        <div className="wrap">
          <div className="bronze-sash glass-pane p-6 sm:p-9">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-glass-edge pb-5">
              <div>
                <p className="eyebrow">While the crew is on site</p>
                <h2 className="mt-1 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-light text-ink">
                  Add-ons and extras
                </h2>
              </div>
              <span className="mono-label text-muted">Add to any window or gutter enquiry</span>
            </div>

            <div className="no-print mt-6 grid gap-6 md:grid-cols-2">
              {extraServices.map(service => (
                <div key={service.id} id={service.id} className="bg-surface/85 p-5 border border-glass-edge">
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink">{service.name}</h3>
                    <span
                      aria-hidden="true"
                      className="flex-1 border-b-2 border-dotted border-glass-edge"
                    />
                    <span className="font-display text-2xl font-extrabold text-ink">
                      {formatDollars(service.fromPrice)}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted">{service.unit}</p>
                  <p className="mt-2 mb-0 text-sm text-muted">{service.summary}</p>
                  {!service.available ? (
                    <p className="mt-3 mb-0 border border-primary bg-sky-low px-2.5 py-1 font-mono text-xs font-bold uppercase text-ink">
                      Not taking bookings right now
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {/* Print-only full service table */}
          <table className="print-only-table hidden">
            <caption>Clear Skies Window Cleaning — Guide prices</caption>
            <thead>
              <tr>
                <th>Service</th>
                <th>Unit</th>
                <th>From</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {services.map(service => (
                <tr key={service.id}>
                  <td>{service.name}</td>
                  <td>{service.unit}</td>
                  <td>{formatDollars(service.fromPrice)}</td>
                  <td>
                    {!service.available
                      ? 'Not taking bookings right now'
                      : seasonLabel(service.seasonal) ?? 'Available'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. What we bring / what we ask of you — two facing panes in one sash */}
      <section className="bg-sky py-14 sm:py-16">
        <div className="wrap">
          <div className="bronze-sash grid gap-2 lg:grid-cols-2">
            {/* Left pane: What we bring */}
            <div className="glass-pane-surface p-6 sm:p-8">
              <p className="eyebrow">Our van &amp; kit</p>
              <h2 className="mt-2 font-display text-3xl font-light text-ink">What we bring</h2>
              <PureWaterPlantsArt className="mt-5 w-full" />
              <ul className="mt-5 space-y-2.5 p-0 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <PrismGlint className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Van-mounted deionised pure-water tanks (000 ppm) — we don&apos;t need your outdoor spigot for most homes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PrismGlint className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Ultralight carbon poles reaching up to three storeys (35 ft), plus clean drop cloths and indoor shoe covers.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PrismGlint className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Heavy-duty debris bags for gutters and soft garden-rinse nozzles for flower beds below eaves.</span>
                </li>
              </ul>
            </div>

            {/* Right pane: What we ask of you */}
            <div className="glass-pane p-6 sm:p-8">
              <p className="eyebrow">Before the crew arrives</p>
              <h2 className="mt-2 font-display text-3xl font-light text-ink">What we ask of you</h2>
              <p className="mt-3 text-sm text-muted">
                A few quick checks keep pets safe and let us move hoses and poles cleanly around your home.
              </p>
              <ul className="mt-5 space-y-3.5 p-0 text-base text-ink">
                <li className="flex items-start gap-3">
                  <PrismGlint className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <strong className="font-semibold">Keep pets inside</strong> while side gates are open and poles are moving overhead.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <PrismGlint className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <strong className="font-semibold">Unlock side and back gates</strong> (or share a gate code in your quote reply).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <PrismGlint className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <strong className="font-semibold">Move cars from the driveway</strong> if gutters or upper dormer windows sit directly above parking.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <PrismGlint className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <strong className="font-semibold">Clear fragile items off interior sills</strong> for inside-and-outside window visits.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call to action */}
      <ClosingCta>
        <ClosingCta.Eyebrow>One-off or recurring</ClosingCta.Eyebrow>
        <ClosingCta.Heading>Ready for a written quote?</ClosingCta.Heading>
        <ClosingCta.Body>
          List the services you need and roughly how many storeys your home or storefront has. We&apos;ll send back a clear estimate and suggested dates.
        </ClosingCta.Body>
        <ClosingCta.Actions>
          <ClosingCta.PrimaryAction>Ask for a quote</ClosingCta.PrimaryAction>
          <SiteLink href="/plans/" className="button button-outline">
            Compare recurring plans
          </SiteLink>
        </ClosingCta.Actions>
        <ClosingCta.Note>{business.enquiries.responseExpectation}</ClosingCta.Note>
      </ClosingCta>
    </>
  );
}
