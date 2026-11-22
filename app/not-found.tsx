import { Downspout404Art } from '../components/art/downspout-404';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="bg-sky py-16 sm:py-24">
      <div className="wrap max-w-2xl text-center">
        <Downspout404Art className="mx-auto w-full max-w-sm" />
        <p className="eyebrow mt-8">404 · Page not found</p>
        <h1 className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] font-light text-ink">
          This page went down the downspout
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base text-muted">
          The link you followed isn&apos;t here anymore. Head back to the front porch, check our services and guide prices, or send a quote enquiry.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <SiteLink href="/" className="button">
            Home
          </SiteLink>
          <SiteLink href="/services/" className="button button-outline">
            Services
          </SiteLink>
          <SiteLink href="/contact/" className="button button-outline">
            Contact
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
