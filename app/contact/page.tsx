import type { Metadata } from 'next';
import { PrismGlint } from '../../components/art/prism-glint';
import { ContactWindowMotif } from '../../components/art/safety-motifs';
import { CopyEmail } from '../../components/copy-email';
import { HoursPlaque } from '../../components/hours-plaque';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { business } from '../../content/business';
import { weatherLimits } from '../../content/heights';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const telHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`;

  return (
    <>
      {/* Sky-band page head with small window and Front Range cloud */}
      <PageHead
        eyebrow="Quote enquiries"
        title={business.enquiries.title}
        art={<ContactWindowMotif className="h-32 w-40 sm:h-36 sm:w-44" />}
      >
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <div className="bg-sky-low py-12 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          {/* Left column: Hosted Jamstacks support form OR visible email fallback inside a large glass pane */}
          <section aria-label="Quote enquiry form" className="bronze-sash glass-pane-surface p-6 sm:p-8">
            <span className="prism-hairline mb-5 max-w-44" aria-hidden="true" />
            <p className="eyebrow">Send an enquiry</p>
            <h2 className="mt-1 font-display text-3xl font-light text-ink">
              Tell us about your glass or gutters
            </h2>
            <p className="mt-3 mb-6 text-sm text-muted">
              Every message is a quote enquiry — we&apos;ll reply within one working day with a quote and suggested dates.
              Nothing is scheduled until we confirm {business.phone ? 'by email or phone' : 'by email'}, and there is no upfront payment or deposit.
            </p>

            {hosted ? (
              <JamstacksSupportForm
                siteId={site.jamstacksSite}
                embedUrl={site.jamstacksEmbedUrl}
                email={business.email}
              />
            ) : (
              <div className="glass-pane border border-glass-edge p-6">
                <h3 className="font-display text-2xl font-semibold text-ink">Email us directly for a quote</h3>
                <p className="mt-3 text-sm text-ink/90">
                  The online enquiry form is not connected on this preview. Send your quote enquiry directly to{' '}
                  <a className="text-link font-semibold break-all" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                  {business.phone ? (
                    <>
                      {' '}or call{' '}
                      <a className="text-link font-mono font-semibold" href={telHref}>
                        {business.phone}
                      </a>{' '}
                      during phone hours.
                    </>
                  ) : (
                    '.'
                  )}
                </p>
                <p className="mt-3 mb-0 font-mono text-xs text-muted">
                  We work up to {weatherLimits.maxReachStoreys} storeys ({weatherLimits.maxReachFeet} ft) and pause above {weatherLimits.maxWindMph} mph wind or below {weatherLimits.minTempF} °F.
                </p>
              </div>
            )}
          </section>

          {/* Right column: Bronze contact plaque, message guidance, phone hours, service area */}
          <aside aria-label="Contact details and enquiry guide" className="space-y-6">
            {/* Direct email & phone bronze plaque */}
            <div className="bronze-plaque p-6">
              <p className="eyebrow">Direct contact</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                {business.phone ? 'Email & phone' : 'Email'}
              </h2>

              <div className="mt-4 space-y-3">
                <div>
                  <span className="mono-label block text-muted">Public email</span>
                  <a
                    className="text-link mt-0.5 inline-block break-all text-base font-semibold"
                    href={`mailto:${business.email}`}
                  >
                    {business.email}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <CopyEmail email={business.email} />
                </div>

                {business.phone ? (
                  <div className="border-t border-glass-edge pt-3">
                    <span className="mono-label block text-muted">Quote &amp; office phone</span>
                    <a className="text-link mt-0.5 inline-block font-mono text-lg font-semibold" href={telHref}>
                      {business.phone}
                    </a>
                  </div>
                ) : null}
              </div>
            </div>

            {/* What to include in your message (guidance for message body, not extra fields) */}
            <div className="border-2 border-primary bg-surface p-6">
              <p className="eyebrow">Faster written quotes</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                What to include in your message
              </h2>
              <ul className="mt-4 space-y-2.5 p-0 text-sm text-ink">
                {business.enquiries.usefulToInclude.map(tip => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <PrismGlint className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Phone hours bronze plaque with live open-now status */}
            <HoursPlaque heading="Phone hours" compact />

            {/* Service area list */}
            {business.areaServed.length > 0 ? (
              <div className="border border-glass-edge bg-surface p-6">
                <p className="eyebrow">Service area</p>
                {business.serviceRadiusNote ? (
                  <h2 className="mt-1 font-display text-xl font-semibold text-ink">
                    {business.serviceRadiusNote}
                  </h2>
                ) : null}
                <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-x-4 gap-y-1.5 p-0 font-mono text-xs text-ink">
                  {business.areaServed.map(area => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </>
  );
}
