# Clear Skies Window Cleaning (`next-windows-clear`)

A self-contained static Next.js website template for window and gutter cleaning businesses, built with
an anodised-bronze and Front Range sky glass aesthetic. All business details in this sample are
fictitious.

## Local development

Requires Node 24 or later and npm.

```sh
npm ci
npm run dev
```

Run tests, typecheck and static export:

```sh
npm run check
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Hero scene, four window service panes, Residential/Commercial plan switch, compact storey gauge, visit steps, Denver service-area board & phone hours, closing CTA, `HomeAndConstructionBusiness` JSON-LD |
| `/services/` | Window & commercial specimen plates, gutter-rail service tags, add-ons price list, what we bring / what we ask |
| `/plans/` | Full Residential/Commercial storefront plan panes, what every plan includes, storey surcharge elevation, `<details>` FAQ |
| `/safety/` | Interactive storey gauge up to 35 ft / 3 storeys, height limit statement, weather badges, ladder/roof & pure-water rules, customer safety checklist & insurance note |
| `/contact/` | Hosted Jamstacks quote-enquiry form (or visible email fallback), direct email/phone plaque, message guidance, phone hours, service area |
| `/404.html` | Custom "Down the downspout" 404 page with Home, Services and Contact links |

## Make it yours (File ownership & frequent edits)

| File | Owns |
| --- | --- |
| `content/business.ts` | Business name, tagline, email, phone, `areaServed` list, 7-day phone hours and enquiry wording |
| `content/services.ts` | Service groups, all 14 services, whole-dollar guide prices, `seasonal` badges and `available` flags |
| `content/plans.ts` | Residential & commercial plans, `fromPrice`, `visitsPerYear`, `includes` service IDs, `featured` flags and `storeySurcharges` |
| `content/heights.ts` | Storey height bands (`ground` through `above-third`) and `weatherLimits` (`maxWindMph`, `minTempF`, `maxReachFeet`) |
| `app/page.tsx`, `app/<route>/page.tsx` | Page-specific headings, prose, labels and section ordering |
| `site.config.json` | Public site name, meta description, hostname, IANA `timeZone` (`America/Denver`) and Jamstacks integration |
| `app/tailwind.input.css` | Light ("morning glass") & dark ("dusk tower") tokens, `@theme inline`, bronze sash / glass pane styles, print tables |
| `components/art/*` | Bespoke inline SVG artwork (window motifs, gutter rail, storey gauge, weather badges, 404 scene, wordmark) |
| `public/windows-light.webp`, `public/windows-dark.webp` | Matching light and dark homepage hero photos |
| `lib/structured-data.ts` | `HomeAndConstructionBusiness` JSON-LD derived from `content/` (drops unavailable services/plans from offers) |
| `app/sitemap.ts` | Static sitemap entries for all public routes |

### Common owner edits

- **Replace the hero photo** by updating both hero WebP files. Use matching framing and dimensions for both themes, and check the crop at phone and desktop widths.
- **Pause a service for winter** (e.g., gutters): set `available: false` on `gutter-clear` in `content/services.ts`. `/services/` displays *"Not taking bookings right now"*, and `lib/structured-data.ts` omits it from schema offers automatically.
- **Update a plan price**: change `fromPrice` on `two-seasons` (or any plan) in `content/plans.ts`. Home, `/plans/` and JSON-LD update together.
- **Update storey surcharges**: edit `storeySurcharges` in `content/plans.ts` to update both `/plans/` and the storey gauge notes.
- **Edit suburbs served**: update `business.areaServed` in `content/business.ts` to update Home, Contact, Footer and `areaServed` JSON-LD.
- **Rename the business**: update `business.name` / `business.shortName` in `content/business.ts` and `name` in `site.config.json`. Do not place business copy inside `site.config.json` (the provisioner replaces it).
- **Run `npm run check`** after edits to verify IDs, service references, featured plan counts, price ranges, height ordering and hours boundaries.

## Fonts & licences

Self-hosted variable fonts bundled via npm (all SIL Open Font License 1.1):

- **Display headings, wordmark & prices**: `@fontsource-variable/funnel-display` (OFL-1.1)
- **Body copy**: `@fontsource-variable/reddit-sans` (OFL-1.1)
- **Mono labels, storey markers & price units**: `@fontsource-variable/reddit-mono` (OFL-1.1)

## Public configuration & Contact contract

`site.config.json` keeps the Jamstacks provisioner shape (`name`, `description`, `domain`, `timeZone`, `jamstacks.siteId`, `jamstacks.cdnUrl`, optional `provisioningId`).

When `JAMSTACKS_SITE` (or `site.config.json`'s `jamstacks.siteId`) is set, `/contact/` renders `<jamstacks-support-form>` and loads `{cdn}/sites/{siteId}/embed.js` once. Without a site ID, no embed host or script is emitted and the visible email fallback is shown. Public email and phone remain visible in both states. `SiteLink` enforces full-document navigation into and out of `/contact/`.

All copy treats quote requests and plan starts as **enquiries** — never confirmed bookings, schedules or payments.

## Checks, project-path preview & GitHub Pages

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

`.github/workflows/pages.yml` builds and deploys the static `out/` export while preserving the `provisioning_id` dispatch contract and custom-domain workflow.

## Gallery publishing assets

`jamstacks/` holds optional gallery metadata (`config.json`, light/dark captures, `screenshots.json`) and its separate check (`node --test jamstacks/config.test.mjs`). Customer websites never import `jamstacks/` and may delete it freely. Remove `plan/` and `.claude/skills/` after reviewing the site.
