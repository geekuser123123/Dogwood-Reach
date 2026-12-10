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

- **Palette:** evergreen `#13241D`, dogwood pink `#E7A1B0` (buttons, dark text), fern `#3F6B4E`, sage `#BFD8C4`, bark gold `#B98B3E`, cream `#FAF7F2`
- **Type:** Fraunces (headings) and Plus Jakarta Sans (text), both self-hosted (SIL Open Font License)
- **Width:** one 1560px content width for the header, nav and every section, so all edges line up
- **Logo:** a quatrefoil badge with a cream dogwood blossom over a blue river reach (`src/brand.mjs`)
- **UI (distinct from sister sites):** centered cinematic video heroes with a horizontal info bar, square uppercase buttons, ruled section heads, flat square cards, split closing band, light cream footer. Phones get poster images instead of video.

See `docs/` for the launch checklist, media sources, Search Console and Google Business Profile steps.
