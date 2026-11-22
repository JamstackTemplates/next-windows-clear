'use client';

import { useEffect, useState } from 'react';
import { plans, plansByAudience, type Plan, type PlanAudience } from '../content/plans';
import { formatDollars, services } from '../content/services';
import { PrismGlint } from './art/prism-glint';
import { SiteLink } from './site-link';

interface PlanPanesProps {
  /** 'preview' for Home (compact highlights); 'full' for Plans (linked service items + notes). */
  variant?: 'preview' | 'full';
}

const serviceMap = new Map(services.map(item => [item.id, item]));

function AudienceShopWindow({
  audience,
  items,
  variant,
  showHeading,
}: {
  audience: PlanAudience;
  items: Plan[];
  variant: 'preview' | 'full';
  showHeading: boolean;
}) {
  return (
    <div className="sash-panel-enter">
      {showHeading ? (
        <h3 className="mb-4 font-display text-2xl font-semibold text-ink">
          {audience === 'residential' ? 'Residential plans' : 'Commercial plans'}
        </h3>
      ) : null}

      {/* One unified bronze storefront frame divided by vertical mullions into three tall panes */}
      <div className="bronze-sash grid gap-2 lg:grid-cols-3 lg:items-stretch">
        {items.map(plan => {
          const isFeatured = Boolean(plan.featured);
          return (
            <article
              key={plan.id}
              className={`glass-pane-interactive relative flex flex-col justify-between p-6 sm:p-7 ${
                isFeatured
                  ? 'glass-pane lg:-my-3 lg:z-10 lg:border-y-4 lg:border-primary lg:py-9'
                  : 'glass-pane-surface'
              }`}
            >
              {isFeatured ? (
                <span className="prism-hairline absolute inset-x-0 top-0" aria-hidden="true" />
              ) : null}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="mono-label text-muted">{plan.frequency}</span>
                  {isFeatured ? (
                    <span className="inline-flex items-center gap-1.5 border border-primary bg-surface px-2 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-wider text-ink">
                      <PrismGlint className="h-3.5 w-3.5" />
                      Most chosen
                    </span>
                  ) : null}
                </div>

                <h4 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-[1.65rem]">
                  {plan.name}
                </h4>

                {/* Etched vinyl storefront price lettering */}
                <div className="mt-5 flex items-baseline gap-2 border-y border-glass-edge py-4">
                  <span className="mono-label text-muted">From</span>
                  <span className="font-display text-5xl font-extrabold tracking-tight text-ink">
                    {formatDollars(plan.fromPrice)}
                  </span>
                  <span className="mono-label text-muted">{plan.priceUnit}</span>
                </div>

                <p className="mt-3 font-mono text-xs text-muted">
                  {plan.visitsPerYear === 1 ? '1 visit' : `${plan.visitsPerYear} visits / year`}
                </p>

                {!plan.available ? (
                  <p className="mt-3 border border-primary bg-sky-low px-3 py-2 font-mono text-xs font-semibold text-ink">
                    Not taking bookings right now
                  </p>
                ) : null}

                {/* Included services */}
                <ul className="mt-4 space-y-2.5 p-0 text-sm text-ink">
                  {plan.includes.map(serviceId => {
                    const svc = serviceMap.get(serviceId);
                    if (!svc) return null;
                    return (
                      <li key={serviceId} className="flex items-start gap-2.5">
                        <PrismGlint className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>
                          {variant === 'full' ? (
                            <SiteLink href={`/services/#${svc.id}`} className="text-link">
                              {svc.name}
                            </SiteLink>
                          ) : (
                            svc.name
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {plan.note ? (
                  <p className="mt-4 text-sm text-muted">{plan.note}</p>
                ) : null}
              </div>

              <div className="mt-6 pt-4">
                <SiteLink
                  href="/contact/"
                  className={`w-full ${isFeatured ? 'button' : 'button button-outline'}`}
                >
                  Enquire about {plan.name}
                </SiteLink>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Interactive Residential/Commercial sliding-sash switch.
 * Without JavaScript, both Residential and Commercial plan groups render stacked with headings.
 */
export function PlanPanes({ variant = 'preview' }: PlanPanesProps) {
  const [audience, setAudience] = useState<PlanAudience>('residential');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const residentialPlans = plansByAudience('residential');
  const commercialPlans = plansByAudience('commercial');

  return (
    <div>
      {/* Sliding-sash audience toggle (interactive once hydrated) */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Choose plan audience" className="sash-toggle">
          <button
            type="button"
            className="sash-toggle-btn"
            aria-pressed={!hydrated || audience === 'residential'}
            onClick={() => setAudience('residential')}
          >
            Residential
          </button>
          <button
            type="button"
            className="sash-toggle-btn"
            aria-pressed={hydrated && audience === 'commercial'}
            onClick={() => setAudience('commercial')}
          >
            Commercial
          </button>
        </div>

        <p className="m-0 font-mono text-xs text-muted">
          Guide prices in USD · quote confirmed before any visit is arranged
        </p>
      </div>

      {/* Interactive single-audience view when JS is active; stacked both audiences without JS */}
      <div className="no-print space-y-10">
        {!hydrated || audience === 'residential' ? (
          <AudienceShopWindow
            key="residential"
            audience="residential"
            items={residentialPlans}
            variant={variant}
            showHeading={!hydrated}
          />
        ) : null}
        {!hydrated || audience === 'commercial' ? (
          <AudienceShopWindow
            key="commercial"
            audience="commercial"
            items={commercialPlans}
            variant={variant}
            showHeading={!hydrated}
          />
        ) : null}
      </div>

      {/* Print-only table of all plans */}
      <table className="print-only-table hidden">
        <caption>Window and gutter cleaning plans</caption>
        <thead>
          <tr>
            <th>Plan</th>
            <th>Audience</th>
            <th>Cadence</th>
            <th>Guide price</th>
            <th>Includes</th>
          </tr>
        </thead>
        <tbody>
          {plans.map(plan => (
            <tr key={plan.id}>
              <td>{plan.name}</td>
              <td>{plan.audience}</td>
              <td>{plan.frequency} ({plan.visitsPerYear}/yr)</td>
              <td>From {formatDollars(plan.fromPrice)} {plan.priceUnit}</td>
              <td>
                {plan.includes.map(id => serviceMap.get(id)?.name ?? id).join('; ')}
                {plan.note ? ` — ${plan.note}` : ''}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
