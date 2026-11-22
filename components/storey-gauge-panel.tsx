'use client';

import { useEffect, useState } from 'react';
import { heightBands, type HeightBand } from '../content/heights';
import { StoreyGaugeGraphic } from './art/storey-gauge';
import { PrismGlint } from './art/prism-glint';
import { SiteLink } from './site-link';

function BandDetailCard({ band, compact = false }: { band: HeightBand; compact?: boolean }) {
  return (
    <article
      className={`border-2 ${band.offered ? 'border-primary bg-surface' : 'border-primary-strong bg-sky-low'} ${compact ? 'p-4' : 'p-6'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-glass-edge pb-3">
        <div>
          <p className="mono-label text-muted">{band.storeys}</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{band.label}</h3>
        </div>
        <span
          className={`px-2.5 py-1 font-mono text-xs font-bold uppercase ${
            band.offered
              ? 'border border-glass-edge bg-glass text-ink'
              : 'border border-primary bg-primary text-on-primary'
          }`}
        >
          {band.maxFeet !== null ? `Up to ${band.maxFeet} ft` : 'Not offered'}
        </span>
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="mono-label text-muted">Window method</dt>
          <dd className="mt-1 font-medium text-ink">{band.method}</dd>
        </div>
        <div>
          <dt className="mono-label text-muted">Gutter method</dt>
          <dd className="mt-1 font-medium text-ink">{band.gutterMethod}</dd>
        </div>
        {band.surchargeNote ? (
          <div>
            <dt className="mono-label text-muted">Guide pricing note</dt>
            <dd className="mt-1 text-ink">{band.surchargeNote}</dd>
          </div>
        ) : null}
      </dl>

      <p className="mt-4 border-t border-glass-edge pt-4 text-sm text-muted">{band.note}</p>

      {!band.offered ? (
        <p className="mt-4 text-sm font-medium text-ink">
          Have a taller building?{' '}
          <SiteLink href="/contact/" className="text-link">
            Ask us in your enquiry
          </SiteLink>{' '}
          and we&apos;ll point you to a Denver rope-access or lift crew.
        </p>
      ) : null}
    </article>
  );
}

/**
 * Full interactive Storey Gauge for /safety/.
 * Radio group + clickable SVG bands highlight the active storey and show its method panel.
 * Without JavaScript, all four bands render in order beside the static gauge.
 */
export function StoreyGaugeInteractive() {
  const [selectedId, setSelectedId] = useState<string>('second-storey');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const activeBand = heightBands.find(b => b.id === selectedId) ?? heightBands[0];
  // Display top-to-bottom matching the architectural building elevation
  const topDownBands = [...heightBands].reverse();

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
      {/* Left 2/3: Radio band selector + elevation drawing */}
      <div className="bronze-sash bg-surface p-4 sm:p-6">
        <fieldset className="no-print mb-5 border-0 p-0">
          <legend className="eyebrow mb-3 block">Select a storey height to inspect method</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {heightBands.map(band => {
              const checked = selectedId === band.id;
              return (
                <label
                  key={band.id}
                  className={`flex cursor-pointer flex-col justify-between border-2 px-3 py-2.5 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus) ${
                    checked && hydrated
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-glass-edge bg-sky text-ink hover:bg-glass'
                  }`}
                >
                  <input
                    type="radio"
                    name="storey-height-band"
                    value={band.id}
                    checked={checked}
                    onChange={() => setSelectedId(band.id)}
                    className="sr-only"
                  />
                  <span className="font-mono text-[0.7rem] font-bold uppercase tracking-wider opacity-85">
                    {band.maxFeet !== null ? `≤ ${band.maxFeet} ft` : 'Over 35 ft'}
                  </span>
                  <span className="mt-1 font-display text-sm font-semibold leading-tight">
                    {band.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <StoreyGaugeGraphic
          activeBandId={hydrated ? selectedId : null}
          onSelectBand={hydrated ? setSelectedId : undefined}
        />
      </div>

      {/* Right 1/3: Selected method panel (JS) OR full ordered list of all bands (no-JS) */}
      <div className="space-y-4">
        {hydrated ? (
          <>
            <BandDetailCard band={activeBand} />
            <div className="glass-pane-surface border border-glass-edge p-4 text-sm text-muted">
              <p className="m-0 flex items-start gap-2.5">
                <PrismGlint className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Click any floor on the elevation drawing or use the storey buttons above to compare methods up to 35 ft.
                </span>
              </p>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            {topDownBands.map(band => (
              <BandDetailCard key={band.id} band={band} compact />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
