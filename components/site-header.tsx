'use client';

import { useEffect, useRef, useState } from 'react';
import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { Wordmark } from './art/wordmark';
import { SiteLink } from './site-link';

const NAV_ITEMS = [
  { href: '/services/', label: 'Services' },
  { href: '/plans/', label: 'Plans' },
  { href: '/safety/', label: 'Heights & safety' },
  { href: '/contact/', label: 'Contact' },
] as const;

export function SiteHeader() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [fallbackOpen, setFallbackOpen] = useState(false);
  const [supportsPopover, setSupportsPopover] = useState(true);

  useEffect(() => {
    const supported = typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');
    setSupportsPopover(supported);
  }, []);

  const closeMenu = () => {
    const panel = panelRef.current;
    if (panel && supportsPopover && typeof panel.hidePopover === 'function') {
      try {
        panel.hidePopover();
      } catch {
        // Ignore if already closed
      }
    }
    setFallbackOpen(false);
  };

  const handleFallbackToggle = () => {
    if (!supportsPopover) {
      setFallbackOpen(prev => !prev);
    }
  };

  const telHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`;

  return (
    <header className="site-header">
      <div className="wrap flex min-h-16 items-center justify-between gap-3 py-2.5 lg:min-h-20">
        <SiteLink
          href="/"
          aria-label={`${business.name} — Home`}
          className="shrink-0 no-underline hover:no-underline"
        >
          <Wordmark compact />
        </SiteLink>

        <div className="flex items-center gap-2 sm:gap-3 lg:gap-5">
          <nav aria-label="Primary" className="flex items-center">
            <button
              type="button"
              className="site-nav-trigger button button-outline min-h-10 px-3 py-1.5 text-sm"
              popoverTarget="site-nav-panel"
              popoverTargetAction="toggle"
              aria-controls="site-nav-panel"
              aria-expanded={!supportsPopover ? fallbackOpen : undefined}
              onClick={handleFallbackToggle}
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span>Menu</span>
            </button>

            <div
              ref={panelRef}
              id="site-nav-panel"
              popover="auto"
              className={`site-nav-panel ${fallbackOpen ? 'is-open' : ''}`}
            >
              <ul className="m-0 flex list-none flex-col gap-1 p-0 lg:flex-row lg:items-center lg:gap-2">
                {NAV_ITEMS.map(item => (
                  <li key={item.href}>
                    <SiteLink
                      href={item.href}
                      markCurrent="page"
                      className="site-nav-link w-full lg:w-auto"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-col gap-2 border-t border-glass-edge pt-3 lg:mt-0 lg:ml-4 lg:flex-row lg:items-center lg:gap-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
                {business.phone ? (
                  <a
                    href={telHref}
                    className="font-mono text-sm font-medium text-ink no-underline hover:text-link hover:underline"
                  >
                    {business.phone}
                  </a>
                ) : null}
                <SiteLink
                  href="/contact/"
                  className="button min-h-10 px-4 py-2 text-sm"
                  onClick={closeMenu}
                >
                  Ask for a quote
                </SiteLink>
              </div>
            </div>
          </nav>

          <div className="shrink-0">
            <DarkModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
