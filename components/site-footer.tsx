import { business } from '../content/business';
import { GutterDivider } from './art/gutter-divider';
import { MountainHorizonBand } from './art/safety-motifs';
import { Wordmark } from './art/wordmark';
import { SiteLink } from './site-link';

export function SiteFooter() {
  const telHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="mt-0">
      <GutterDivider className="bg-sky" />
      <div className="relative overflow-hidden bg-footer-bg text-footer-ink">
        <MountainHorizonBand fill="var(--mountain)" opacity={0.18} className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full" />

        <div className="wrap relative z-10 py-12 lg:py-16">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand + contact */}
            <div className="space-y-4">
              <SiteLink href="/" aria-label={`${business.name} — Home`} className="inline-block no-underline hover:no-underline">
                <Wordmark inverted />
              </SiteLink>
              <p className="max-w-xs text-sm text-footer-muted">
                {business.introduction}
              </p>
              <p className="text-xs text-footer-muted">
                Sample website for the Jamstacks gallery — all details are fictitious.
              </p>
            </div>

            {/* Direct contact & phone hours */}
            <div className="space-y-3">
              <h2 className="mono-label text-footer-muted">Contact &amp; phone hours</h2>
              <ul className="m-0 list-none space-y-2 p-0 text-sm">
                <li>
                  <a href={`mailto:${business.email}`} className="break-all text-footer-ink underline decoration-footer-muted hover:text-on-primary">
                    {business.email}
                  </a>
                </li>
                <li>
                  <a href={telHref} className="font-mono text-footer-ink underline decoration-footer-muted hover:text-on-primary">
                    {business.phone}
                  </a>
                </li>
              </ul>
              <dl className="mt-3 space-y-1 font-mono text-xs text-footer-muted">
                <div className="flex justify-between gap-4">
                  <dt>Mon–Fri</dt>
                  <dd className="text-footer-ink">07:30–17:30</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Saturday</dt>
                  <dd className="text-footer-ink">08:00–12:00</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Sunday</dt>
                  <dd>Closed</dd>
                </div>
              </dl>
            </div>

            {/* Service area */}
            <div className="space-y-3">
              <h2 className="mono-label text-footer-muted">Service area</h2>
              <p className="text-xs text-footer-muted">{business.serviceRadiusNote}</p>
              <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-1 p-0 font-mono text-xs text-footer-ink">
                {business.areaServed.map(area => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            {/* Pages */}
            <div className="space-y-3">
              <h2 className="mono-label text-footer-muted">Explore</h2>
              <ul className="m-0 list-none space-y-2 p-0 text-sm">
                <li>
                  <SiteLink href="/" className="text-footer-ink hover:underline">Home</SiteLink>
                </li>
                <li>
                  <SiteLink href="/services/" className="text-footer-ink hover:underline">Services</SiteLink>
                </li>
                <li>
                  <SiteLink href="/plans/" className="text-footer-ink hover:underline">Plans</SiteLink>
                </li>
                <li>
                  <SiteLink href="/safety/" className="text-footer-ink hover:underline">Heights &amp; safety</SiteLink>
                </li>
                <li>
                  <SiteLink href="/contact/" className="text-footer-ink hover:underline">Ask for a quote</SiteLink>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-footer-surface pt-6 text-xs text-footer-muted">
            <p className="m-0">{business.name} · Denver, Colorado</p>
            <span title="Made with love by jamstacks.net">
              with <span role="img" aria-label="love">❤️</span>{' '}
              <a className="text-footer-ink no-underline hover:underline" href="https://jamstacks.net">
                jamstacks.net
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
