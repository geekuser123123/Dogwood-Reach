# Dogwood Reach: Website

A multi-page site for Dogwood Reach, which provides Solo and self-directed 401(k) plan support from an
office in Atlanta, Georgia. It's static with no dependencies, built with Node and hosted on
**Cloudflare** (Workers static assets via `wrangler.jsonc`, or Pages).

## Quick start

```bash
node build.mjs          # builds ./dist; checks internal links; lists missing info
STRICT=1 node build.mjs # pre-launch check (fails while placeholders remain)
```

## Deploy to Cloudflare

**Workers (current setup):** Workers & Pages → Create → Import a repository → this repo.
Build command `npm run build`, deploy command `npx wrangler deploy`. `wrangler.jsonc` serves `./dist`.
Every push to the branch redeploys automatically.

**Pages (alternative):** Build command `node build.mjs`, output directory `dist`.

Security headers and redirects live in `src/static/_headers` and `src/static/_redirects`, which
are copied into `dist/` and applied by Cloudflare. After the first deploy, set `site.url` in
`site.config.mjs` to the live address (or custom domain) so canonicals, the sitemap and the form's
thank-you redirect are correct.

## Contact form (n8n)

The meeting form posts to an **n8n Webhook**, and the n8n workflow routes each submission
(email, sheet, CRM) and redirects the visitor to `/thank-you/`. Put the webhook's production URL
in `form.webhookUrl` in `site.config.mjs`. Until then the form shows a "not connected yet" notice
and won't send. Setup steps: `docs/N8N-FORM-SETUP.md`.

## Office

**2970 Clairmont Rd, Atlanta, GA 30329** (storefront office). Phone: **(470) 762-0430**.

## Structure

Pages: `/` home · `/self-directed-401k/` · `/self-directed-ira/` (education) · `/compare-plans/` ·
`/learn/` (knowledge library + FAQ) · `/about/` · `/contact/` (call-to-book / n8n meeting form) ·
`/clarity-session/` (standalone landing page with a 3-step booking-request wizard; no payments) ·
`/privacy-policy/`, `/terms/` and `/disclosures/` (Georgia), plus `/thank-you/` and `404.html`.

Clarity Session price, length, host and guarantee are set in `site.config.mjs` → `session`
(placeholders show until then). Booking requests post to `session.bookingWebhookUrl`
(or the main form webhook); until one is set, the wizard tells visitors to call.

## Design

- **Palette:** plum bark `#2A1C24`, dogwood berry `#A8323F` (buttons, white text), moss `#4A6B3A` (links, eyebrows), blush `#F2C6CF`, ochre `#B9832A`, ivory `#F7F2EA`
- **Type:** Manrope (headings and interface) and Literata (reading text, italic accents), both self-hosted (SIL Open Font License)
- **Logo:** a quatrefoil badge with a cream dogwood blossom over a blue river reach (`src/brand.mjs`)
- **Layout ("Bloom", deliberately distinct from sister sites):** light split heroes with the video or photo in an arched frame, side-by-side photo bands with numbered cards, plum closing panels, square-ish corners. Phones get poster images instead of video. Sources in `docs/MEDIA.md`.

See `docs/` for the launch checklist, media sources, Search Console and Google Business Profile steps.
