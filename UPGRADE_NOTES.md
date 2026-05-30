# GeoDisha Digital — Upgrade Notes

Your original Next.js project, upgraded over three passes. Same stack, same color code (Vibrant Orange / Alabaster). Verified building on Next 16.

## How to run
```bash
npm install          # or: pnpm install
npm run dev          # http://localhost:3000
npm run build        # production build (verified passing)
npm run start        # serve the production build
```
> `node_modules/` and `.next/` are excluded from the zip — run `npm install` to regenerate them.

---

## Pass 3 — performance + 6 more data-rich components

### Performance (it was heavy — here's what was fixed)
- **The real culprit: a live MapLibre (WebGL) map was loading in the footer on *every* page.** It is now gated behind a scroll trigger — MapLibre no longer loads on initial page load at all (verified: the string `maplibre` is absent from the initial HTML).
- **All 30 below-the-fold sections now mount only as they scroll into view**, via a new `components/animations/defer.tsx` wrapper (IntersectionObserver, mounts ~700px before entering view). Before, every section mounted, ran effects and registered animations up front. Initial server HTML is now ~87 KB with only the above-fold sections in it.
- Only the first 5 blocks render eagerly: Nav, Hero, Clients, Press, Platform Preview.
- Smooth scroll (Lenis) nudged for the long page; testimonial avatars set to `loading="lazy"`.
- Net: far less JS executes on load, the heavy map is deferred, and scrolling no longer mounts everything at once.

### 6 new lightweight, data-backed sections (`components/sections/`)
- **`press.tsx`** — "As featured in" marquee.
- **`channels.tsx`** — 8-channel services grid (SEO, Paid Search, Paid Social, Content, Lifecycle, CRO, Analytics, AEO).
- **`benchmarks.tsx`** — "Know your benchmarks": industry-average vs top-performer bars using **real figures from public 2025–2026 reports (Brevo, WordStream/LocaliQ, MailerLite)** — open rates, CTR, search CTR/conversion, landing-page conversion. Sources cited in the section.
- **`process.tsx`** — Discover → Diagnose → Design → Deploy → Optimize timeline.
- **`comparison-table.tsx`** — GeoDisha vs Traditional agency vs In-house feature matrix.
- **`newsletter.tsx`** — "The Intelligence Brief" signup (validation + success, posts to the API).

---

## Pass 2 — recap (professional gaps from agency-site research)
Added: `clients` (logo wall), `capabilities-bento` (interactive bento grid), `impact-stats` (oversized counters), `recognition` (awards/partner badges), `team`, `engagement-models` (pricing tiers), `contact` (lead form) + a real `app/api/lead/route.ts` endpoint (now also accepts newsletter signups).

## Pass 1 — recap
Replaced all **94 `"Dummy Data"`** placeholders in `lib/verticals/content.ts` with real, counter-safe copy. Added `comparison`, `proof-metrics` (Sreyas numbers), `integrations`, `insights`, `faq`.

---

## Be straight with yourself before publishing — PLACEHOLDERS to replace
- Client logos (`clients.tsx`), press names (`press.tsx`), award/partner badges (`recognition.tsx`), team names/photos (`team.tsx`) — use real, verifiable ones.
- Pricing (`engagement-models.tsx`) and aggregate stats (`impact-stats.tsx`) are indicative — confirm real figures.
- Benchmark numbers (`benchmarks.tsx`) are real cross-industry medians from cited reports; your category will differ — segment them for your verticals.
- Non-education vertical stats, integration "logos" (styled initials), insights links (`#`), and testimonials — same as before.
- Wire `app/api/lead/route.ts` to your real CRM/email (HubSpot, Salesforce, Resend, Slack webhook, DB) before relying on the form/newsletter. It currently logs to the server console.

## Homepage order (36 sections)
Nav → Hero → Clients → **Press** → Platform Preview → The Gap → Core Belief → Comparison → Capabilities (bento) → Intelligence Model → Services → **Channels** → Features → **Benchmarks** → Proof Metrics → Impact Stats → Section w/ Mockup → Interactive Simulator → Integrations → Case Study → **Process** → Nurturing → Who We Work With → Credibility → Recognition → Engagement → Team → **Comparison Table** → Testimonials → Insights → Engagement Models → FAQ → Contact → **Newsletter** → Final CTA → Footer.

## Not touched
Existing sections, 3D, GSAP, routing, dark/light theme — intact.
