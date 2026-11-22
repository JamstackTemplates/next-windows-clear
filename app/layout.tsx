import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/funnel-display';
import '@fontsource-variable/reddit-sans';
import '@fontsource-variable/reddit-mono';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { business } from '../content/business';
import { site } from '../lib/site';
import './tailwind.input.css';

const description = site.description || business.introduction;
const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${business.name} — Window and gutter cleaning in Denver`,
};

export const metadata: Metadata = {
  title: { default: business.name, template: `%s — ${business.name}` },
  description,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: {
    type: 'website',
    siteName: business.name,
    title: business.name,
    description,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: business.name,
    description,
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="bg-sky text-ink antialiased">
        <ThemeProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
