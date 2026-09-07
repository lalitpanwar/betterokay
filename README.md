# Better Okay — Marketing Website

The marketing site for **Better Okay** (registered name: Better Okay Technology Private
Limited), a software development studio. Built with Next.js (App Router), Tailwind CSS v4,
shadcn/ui, and Framer Motion. Every route is statically generated at build time for maximum
speed.

> **⚠️ Before you launch:** most of the copy, stats, testimonials, and contact details on
> this site are realistic placeholder content, not real business data. See
> [`docs/CONTENT_CHECKLIST.md`](docs/CONTENT_CHECKLIST.md) for the full list of what to
> replace before going live.

## Quick Start

```bash
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (static export of every route)
npm run start       # serve the production build locally
npm run lint         # ESLint (Next.js + React rules)
```

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI Library | React 19 |
| Styling | Tailwind CSS v4 + shadcn/ui (`radix-nova` style) |
| Animation | Framer Motion, Lenis (smooth scroll) |
| CMS | Sanity (blog only — everything else is hardcoded content) |
| Icons | lucide-react (UI icons) + self-hosted SVGs (real brand logos) |
| Fonts | `next/font/google` (Roboto, self-hosted, zero layout shift) |

### Environment variables

The blog (`/blog`) and embedded Studio (`/studio`) need a Sanity project, and the contact
form (`/contact`) needs a [Resend](https://resend.com) API key to actually send email. Copy
`.env.example` to `.env.local` and fill in your values:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-08-09

RESEND_API_KEY=re_your_api_key
# RESEND_FROM_EMAIL="Better Okay <hello@betterokay.com>"   # once domain is verified

NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
GOOGLE_SITE_VERIFICATION=your-verification-code
```

Everything else on the site (services, portfolio, tech stack, etc.) is hardcoded — no env
vars needed for the rest of the site to run.

**Contact form email (Resend):** `src/app/api/contact/route.js` sends the submission to
`teambetterokay@gmail.com` via Resend. Get `RESEND_API_KEY` from
[resend.com](https://resend.com) → API Keys. Until a sending domain is verified (Resend →
Domains → add `betterokay.com` and its DNS records), emails send from Resend's shared sandbox
address (`onboarding@resend.dev`) — fine for testing, but verify the domain and set
`RESEND_FROM_EMAIL` before relying on this for real leads.

**Google Tag Manager:** `src/app/layout.js` loads GTM site-wide via the official
`@next/third-parties/google` `<GoogleTagManager>` component, reading the container ID from
`NEXT_PUBLIC_GTM_ID`. GA4 and any other tags (conversion pixels, etc.) are configured inside
the GTM container itself, not in code — nothing here needs to change when tags are added or
changed in the GTM dashboard. Leave the env var unset in any environment (e.g. local dev)
where you don't want tags firing — nothing renders without it.

**Google Search Console:** set `GOOGLE_SITE_VERIFICATION` to the value from Search Console →
Settings → Ownership verification → HTML tag method (just the `content=` string, not the full
tag) and it's rendered as a `<meta name="google-site-verification">` tag automatically. Once
verified, submit `https://betterokay.com/sitemap.xml` in Search Console → Sitemaps.

## Project Structure

```
src/
  app/                      Routes (Next.js App Router — one folder per page)
    layout.js               Root layout: fonts, SmoothScroll, Header/Footer, SEO metadata, Organization/WebSite JSON-LD
    page.js                 Homepage
    about/, services/, portfolio/, tech-stack/, process/, contact/
    blog/, blog/[slug]/      Sanity-backed blog list + post pages
    studio/[[...tool]]/      Embedded Sanity Studio (content editing UI)
    privacy-policy/, terms/
    not-found.js             404 page
    sitemap.js, robots.js    SEO file conventions (sitemap includes blog posts dynamically)
    opengraph-image.js       Dynamically generated OG/share image (next/og)
  components/
    common/                 Shared across pages: Header, Footer, PageHero, CtaBanner, SmoothScroll, JsonLd
    sections/               Page-specific content blocks (one file per section)
    ui/                     shadcn/ui primitives (button, card, tabs, accordion, input…)
  lib/
    utils.js                `cn()` class-merging helper
    schema.js                JSON-LD builders (Organization, WebSite, Breadcrumb, FAQ, Service, Article)
    servicesData.js, faqData.js   Plain data shared between UI sections and JSON-LD
  sanity/
    env.js                  Reads NEXT_PUBLIC_SANITY_* env vars
    schemaTypes/             Sanity document schemas: post, author, category
    lib/                     client.js (fetch client), image.js (image URLs), queries.js (GROQ)
public/
  logos/                    Self-hosted brand SVGs used in the Tech Stack section + footer
docs/                       Project documentation (this folder)
sanity.config.js            Sanity Studio config (schema, plugins, basePath: /studio)
```

### Routing map

| Route | Purpose |
|---|---|
| `/` | Homepage — hero, services teaser, case studies teaser, tech stack, trust factors, process |
| `/about` | Company story, stats, values |
| `/services` | All 6 services in detail + engagement models (MVP / Fixed-Scope / Dedicated Team) |
| `/portfolio` | Filterable case study grid + testimonials |
| `/tech-stack` | Full technology grid (real brand logos) + engineering practices |
| `/process` | Delivery workflow accordion + weekly sprint cadence |
| `/blog`, `/blog/[slug]` | Blog index + post pages, content managed in Sanity |
| `/studio` | Embedded Sanity Studio — where you write/edit/publish blog posts |
| `/contact` | Contact form (sends real email via Resend) + FAQ |
| `/privacy-policy`, `/terms` | Boilerplate legal pages |

## Design System

- **Alternating dark/light rhythm.** Sections alternate between `#030303` (near-black) and
  white/`slate-50` backgrounds, matching the pattern already established on the homepage.
  Keep this rhythm when adding new sections.
- **Header is `fixed`.** Every page's first section needs top padding to clear it
  (`PageHero` already handles this with `pt-40`).
- **Shared building blocks:** `components/common/PageHero.jsx` (page title banner) and
  `components/common/CtaBanner.jsx` (bottom-of-page conversion block) are reused on every
  interior page — update them once to change all pages.
- **Accent colors:** purple (primary), amber/orange (secondary), emerald (success/trust).

## Performance Notes

- Every route except the blog is **fully static** (`○ Static` in `next build` output) — no
  server rendering or data fetching at request time, so pages are served instantly from the
  CDN/edge. `/blog` and `/blog/[slug]` are ISR (`revalidate = 60`) since their content lives
  in Sanity and can change without a redeploy.
- Fonts are loaded via `next/font/google` with `display: "swap"` — no external font request
  waterfall, no invisible-text flash.
- Technology logos in `public/logos/` are hand-picked, minified SVGs (~0.3–2 KB each) served
  directly as `<img>` — no image-optimization pipeline needed for small vectors, no runtime
  fetch to a third-party CDN.
- Smooth scroll is handled by [Lenis](https://lenis.darkroom.engineering/) (`components/common/SmoothScroll.jsx`),
  which automatically falls back to native scrolling when the visitor has
  `prefers-reduced-motion` enabled — no extra accessibility work needed.

## SEO

- `metadataBase`, a per-page `<title>`/`<description>` (with a `%s | Better Okay` template),
  canonical URLs (`alternates.canonical`), and Open Graph/Twitter tags are set on every page.
- `sitemap.xml` and `robots.txt` are generated from `src/app/sitemap.js` / `robots.js` —
  the sitemap pulls in blog post slugs from Sanity automatically, and `/studio` is excluded
  from indexing.
- A branded Open Graph share image is generated on the fly at `/opengraph-image`
  (`src/app/opengraph-image.js`, via `next/og`) — no static image asset to keep in sync.
- **JSON-LD structured data** (`src/lib/schema.js` + `<JsonLd>` component) is rendered on
  every relevant page: `Organization`/`WebSite` site-wide (root layout), `BreadcrumbList` on
  every interior page, `ItemList` of `Service`s on `/services`, `FAQPage` on `/contact`, and
  `BlogPosting` on each blog post. Validate any of these with Google's
  [Rich Results Test](https://search.google.com/test/rich-results).

## Tech Stack Logos

Logos in `public/logos/` are official brand marks sourced from [Simple Icons](https://simpleicons.org)
(CC0-licensed), with each SVG's fill set to that brand's real hex color. To add a new
technology to the `/tech-stack` page or homepage tab:

1. Download the SVG: `https://unpkg.com/simple-icons@latest/icons/<slug>.svg`
2. Save it to `public/logos/<slug>.svg` with a `fill="#<brandhex>"` attribute added to the
   root `<svg>` tag.
3. Reference it in `src/components/sections/TechStack.jsx`.

Note: a handful of well-known brands (OpenAI, AWS, LinkedIn, Slack) have been removed from
the `latest` Simple Icons release at the trademark holder's request — that's why the AI
section uses Hugging Face/LangChain/Ollama and Cloud uses Vercel/Google Cloud instead. Old
published npm versions aren't retroactively deleted though, so a couple of the footer's
social icons (LinkedIn) were pulled from an older pinned version instead:
`https://cdn.jsdelivr.net/npm/simple-icons@12/icons/<slug>.svg`.

## Brand Assets

Real Better Okay identity, pulled from [betterokay.com](https://betterokay.com):

- `public/logos/betterokay-logo-original.png` / `betterokay-symbol.png` — the source wordmark
  and icon-only badge, dark-on-transparent (used for `icon.png`/`apple-icon.png`, which need
  to read on light browser chrome).
- `public/logos/betterokay-logo-white.png` / `betterokay-symbol-white.png` — the same two
  assets with `sharp .negate({ alpha: false })` applied (inverts RGB, preserves alpha) so
  they read on this site's dark header/footer. Regenerate these if the source logo changes.
- `src/lib/site.js` — `siteUrl`, `siteName`, `legalName`.
- `src/lib/contactData.js` — real email, phone, location, and social links. Imported by the
  footer, contact page, and JSON-LD `organizationSchema()` so they can't drift out of sync.

## Blog (Sanity CMS)

The blog's content lives in Sanity, project `1l02sqg8` / dataset `production`. To write a
post:

1. Run `npm run dev` and open **http://localhost:3000/studio**.
2. Log in with the Sanity account you used for `npx sanity init`.
3. Create a "Blog Post" document (title, slug, cover image, author, body) and click **Publish**.
4. The post appears on `/blog` within a minute (ISR revalidation), or immediately on a fresh
   `npm run dev`/deploy.

**⚠️ One-time setup still needed — CORS origin.** The Studio currently fails to load your
user session with a CORS error until you allow this app's origin in Sanity's project
settings. Either:

- Run `npx sanity cors add http://localhost:3000 --credentials` (and again with your
  production domain once deployed), or
- Go to [sanity.io/manage](https://www.sanity.io/manage) → your project → API → CORS
  Origins → **Add CORS origin**, enter the URL, and check "Allow credentials".

Schema types live in `src/sanity/schemaTypes/` (`post.js`, `author.js`, `category.js`) — add
fields there if you need more structure (tags, SEO overrides, etc.), then update the GROQ
queries in `src/sanity/lib/queries.js` to fetch the new fields.

## Further Reading

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — how pages/components fit together
- [`docs/CONTENT_CHECKLIST.md`](docs/CONTENT_CHECKLIST.md) — placeholder content to replace before launch
