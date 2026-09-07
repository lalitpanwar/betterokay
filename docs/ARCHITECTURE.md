# Architecture

## Rendering model

This is a **mostly static** marketing site. Every page in `src/app/**/page.js` is a Server
Component with no `async`/`fetch` calls, so `next build` prerenders all of them to static
HTML (`○ Static` in the build output). The two exceptions: `/blog` + `/blog/[slug]` (ISR,
fetch from Sanity) and `src/app/api/contact/route.js` (`ƒ Dynamic` — a real Route Handler
that sends email via Resend on every request, see README's "Environment variables" section).
That means:

- Hosting needs to support Node.js server functions (Vercel, Netlify, or similar) — not a
  pure static host — because of the API route and ISR blog pages.
- The marketing pages themselves still serve instantly from static HTML/CDN; only the
  contact-form submission and blog requests touch a server function.
- Adding another page that needs live data or a mutation follows the same pattern: `fetch` +
  caching for reads, a Route Handler under `app/api/` for writes.

## Page composition pattern

Every route follows the same shape:

```jsx
// src/app/<route>/page.js  (Server Component — can export `metadata`)
import PageHero from "@/components/common/PageHero";
import SomeSection from "@/components/sections/SomeSection";
import CtaBanner from "@/components/common/CtaBanner";

export const metadata = { title: "...", description: "..." };

export default function RoutePage() {
  return (
    <>
      <PageHero crumb="..." eyebrow="..." title="..." description="..." />
      <SomeSection />
      <CtaBanner />
    </>
  );
}
```

- `page.js` itself stays a **Server Component** (no `"use client"`) so it can export
  `metadata` for SEO. All interactivity/animation lives one level down.
- Section components in `src/components/sections/` are `"use client"` because they use
  Framer Motion (`whileInView`, `initial`/`animate`) or local state (e.g. the portfolio
  filter tabs, the contact form).
- `Header` and `Footer` are rendered once in `src/app/layout.js`, not per-page.

## Shared components

| Component | Role |
|---|---|
| `components/common/Header.jsx` | Fixed top nav + mobile sheet menu. `navLinks` array drives both desktop and mobile menus — edit once. |
| `components/common/Footer.jsx` | Site-wide footer: brand blurb, link columns (`footerLinks` object), social icons, contact strip, legal links. |
| `components/common/PageHero.jsx` | Dark banner used at the top of every interior page (breadcrumb, eyebrow tag, title, description). Homepage uses its own custom `Hero.jsx` instead. |
| `components/common/CtaBanner.jsx` | Dark rounded conversion banner reused at the bottom of every interior page. Accepts `title`/`description` overrides. |

## Anchor-linked sections

A few pages use in-page anchors so other pages/footer links can deep-link into a specific
part of the page:

- `/services#saas`, `#dashboards`, `#team`, `#api`, `#lms`, `#marketplace` — each service
  block in `ServicesDetailed.jsx` has a matching `id` and `scroll-mt-28` so the fixed header
  doesn't cover the heading when you land on the anchor.
- `/contact#faq` — the `ContactFAQ.jsx` section has `id="faq"` for the same reason.

If you add a new service or FAQ, keep the `slug`/`id` and the `scroll-mt-*` class in sync
with wherever it's linked from (`Footer.jsx`, `ServiceCard.jsx`).

## Styling conventions

- Tailwind CSS v4, configured via `@theme` in `src/app/globals.css` (no `tailwind.config.js`
  — v4 is CSS-first). Design tokens (`--primary`, `--radius`, etc.) live there.
- shadcn/ui components in `src/components/ui/` were generated with the `radix-nova` style —
  regenerate/add more with `npx shadcn@latest add <component>`, they'll match automatically.
- Dark sections use the literal color `#030303` (not `black`) to match the existing homepage
  — keep using that exact value for consistency rather than Tailwind's `black`.
- Icons: `lucide-react` for UI glyphs (arrows, checks, nav icons). **Brand/company logos are
  not in lucide-react** (it dropped all trademarked marks) — those live in `public/logos/`
  as self-hosted SVGs instead. See the README's "Tech Stack Logos" section for how to add
  more.

## Structured data (JSON-LD)

`src/lib/schema.js` exports plain builder functions (`organizationSchema()`,
`breadcrumbSchema(items)`, `faqSchema(faqs)`, etc.) that return schema.org objects.
`src/components/common/JsonLd.jsx` renders one as a `<script type="application/ld+json">`,
escaping `<` to prevent breaking out of the script context. Pattern for adding schema to a
new page: import the builder + `JsonLd`, render `<JsonLd data={breadcrumbSchema([...])} />`
near the top of the page's JSX. Keep the source of truth for any list rendered in JSON-LD
(services, FAQs) in a plain `.js` data file under `src/lib/` so both the UI component and the
schema builder read the same array instead of duplicating content.

## Blog data flow (Sanity)

Unlike the rest of the site, `/blog` and `/blog/[slug]` fetch from Sanity at request/build
time via `src/sanity/lib/client.js` (`useCdn: true` — fast, cached reads, fine for public
marketing content). Both routes wrap their fetch in a `try/catch` that returns an empty
result on failure, so a misconfigured or unreachable Sanity project degrades to an empty
blog rather than a broken build or a 500 page. `revalidate = 60` on both routes means new
posts published in the Studio show up within a minute without a redeploy (ISR).

The Studio itself (`/studio`) is a fully client-rendered admin UI mounted via
`next-sanity/studio`'s `NextStudio` component, configured by the root-level `sanity.config.js`
— it's excluded from `sitemap.js`/`robots.js` since it's an editing tool, not public content.

## Known platform quirks (this Next.js version)

This repo pins `next@16.2.9`, which is ahead of the Next.js you may have trained on —
`AGENTS.md` flags this. Two things worth knowing:

- **`unstable_instant` / Cache Components** is a new experimental navigation-validation
  feature (see `node_modules/next/dist/docs/01-app/02-guides/instant-navigation.md`). It's
  aimed at routes with per-request data fetching behind `<Suspense>`. This site has no such
  routes (everything is static), so it isn't used here — don't add it unless a page starts
  doing real `fetch`/`cookies()`/`headers()` calls.
- Always check `node_modules/next/dist/docs/` before relying on remembered Next.js APIs;
  some conventions (metadata, images, sitemap/robots) were verified against these local docs
  while building this site and matched what's used here.
