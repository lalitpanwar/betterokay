# Content Checklist — Before Going Live

Per the original brief, this site was built with realistic **placeholder content** so the
full site could be reviewed end-to-end (design, structure, UX). None of the following is
real business data — replace it before launch.

## Brand identity — done, real data

The name, logo, domain, and contact/social details are now real, pulled from
[betterokay.com](https://betterokay.com):

- **Name:** "Better Okay" (registered: Better Okay Technology Private Limited) —
  `src/lib/site.js`.
- **Domain:** `https://betterokay.com` — `siteUrl` in `src/lib/site.js`, used by
  `metadataBase`, `sitemap.js`, `robots.js`, and JSON-LD. Confirm this Next.js site is meant
  to actually replace/deploy to that domain before launch — it currently points there
  regardless of what's live at that URL today.
- **Logo:** real wordmark + icon assets in `public/logos/betterokay-*.png` (see the README's
  "Brand Assets" section) — used in the header, footer, `icon.png`/`apple-icon.png`, and the
  generated OG image.
- **Contact/socials:** real email, phone, location, and social links live in
  `src/lib/contactData.js` (Footer, `/contact`, and JSON-LD all read from it) — verify these
  are still current before launch, phone numbers and social handles change.

## Contact form — real email sending, sandbox mode

`ContactForm.jsx` POSTs to `src/app/api/contact/route.js`, which sends the email via
[Resend](https://resend.com). This actually delivers to `teambetterokay@gmail.com` — no
`mailto:` fallback anymore. One thing left before launch: the `from` address is currently
Resend's shared sandbox address (`onboarding@resend.dev`) because no custom domain is
verified yet. Verify `betterokay.com` in Resend → Domains, then set `RESEND_FROM_EMAIL` (see
README) to send from a real `@betterokay.com` address instead.

## Numbers & claims (all illustrative, not verified data)

- `AboutStory.jsx`: "40+ Products Shipped", "6 Countries Served", "98% Client Retention",
  "4 Weeks Avg. MVP Delivery"
- `Hero.jsx` / `PageHero` copy: general capability claims ("Global Tech Partners", NDA/IP
  protection badges) — accurate as *positioning*, not backed by specific figures.
- Every case study in `CaseStudies.jsx` (homepage) and `PortfolioGrid.jsx` (`/portfolio`) —
  **AuraHQ, EduPulse, NexMarket, FlowDesk, PulseAPI, HireLoop** — are fictional example
  projects with invented metrics ("$40k MRR Generated", "50k+ Active Users", etc.). Replace
  with real client work (with permission to publish) or clearly label as illustrative if you
  keep them.
- `Testimonials.jsx`: three quotes attributed to fictional people (Alex Reyes, Priya Nair,
  Marcus Webb) tied to the fictional case studies above. **Replace with real client
  testimonials before launch** — do not publish invented quotes attributed to invented
  people as if they were real customers.

## Legal pages

`privacy-policy/page.js` and `terms/page.js` are generic, illustrative boilerplate — not
legal advice and not reviewed by a lawyer. Have them reviewed/replaced before relying on
them, especially the data-collection and liability sections.

## Blog

The blog has no content yet — the Sanity dataset (`1l02sqg8`/`production`) is empty, so
`/blog` currently shows a "No posts published yet" empty state by design. See the README's
"Blog (Sanity CMS)" section for how to publish the first post, and don't forget the one-time
CORS origin setup mentioned there or the Studio at `/studio` won't load.

## Everything else

Services (`ServicesDetailed.jsx`), the process/sprint cadence pages, and the tech stack
(`TechStack.jsx`) describe genuinely reasonable practices for a software agency and can stay
largely as-is — just confirm they match how your team actually works before publishing them
as fact (e.g. response-time SLAs, engagement-model pricing bands in `EngagementModels.jsx`).
