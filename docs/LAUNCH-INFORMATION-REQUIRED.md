# Information Required Before Launch

Run `node build.mjs` to see what's still missing. Nothing on the site has been invented.

## Already set

- [x] Name: **Dogwood Reach**
- [x] Phone: **(470) 762-0430**
- [x] Site URL: `https://dogwoodreach.com` (custom domain; `www.dogwoodreach.com` also serves the site — canonical tags point to the bare domain; the old workers.dev address still works)
- [x] Hours: **Monday–Friday, 9:00 AM – 5:00 PM (Eastern Time)**, office meetings by appointment
- [x] Business type: **storefront office** at **2970 Clairmont Rd, Atlanta, GA 30329** (Google Business Profile "Local store")
- [x] Services confirmed: plan setup, records and valuations, Form 5500-EZ preparation, ongoing
      support, Self-Directed and Solo 401(k) education, and office meetings
- [x] Role: administrative support alongside the client's plan provider, at the sponsor's
      direction. The business is not a fiduciary, trustee, custodian, registered investment
      adviser or broker-dealer.
- [x] Format: a multi-page site (home, plan pages, learn, about, contact, Clarity Session), with separate Privacy, Terms and Disclosures pages

## Required

| Item | Notes |
|---|---|
| **Contact form (n8n)** | Create the n8n workflow (see `docs/N8N-FORM-SETUP.md`) and put its production webhook URL in `form.webhookUrl` in `site.config.mjs`. Until then the form shows a notice and doesn't send. |
| **Clarity Session details** | Price ($125), length (15 min) and refund guarantee were carried over from the Palmquay setup — confirm they apply to Dogwood Reach. Session host confirmed by owner: "Session led by a licensed attorney". |
| **Session booking webhook** | Optional n8n webhook for Clarity Session requests (`session.bookingWebhookUrl`); falls back to the main form webhook. |
| **Register the business name** | Georgia trade name registration with the DeKalb County Clerk of Superior Court, plus the required newspaper notice. Then set `business.publicNameConfirmed: true`. Check the Georgia Corporations Division, the USPTO and Google Maps for "Dogwood Reach" conflicts first. |

Optional: `business.geo` with the office's real coordinates.

## Recommended before going public

- [ ] An attorney has reviewed the Privacy Policy, Terms and Disclosures (Georgia law, administrative-services wording).
- [ ] An ERISA attorney has confirmed the administrative-services role.
- [ ] n8n: a test submission from the live site landed on the thank-you page and ran the workflow.
- [ ] Cloudflare Pages: the site is deployed. Then add the Search Console verification code to `site.googleSiteVerification`.

## Optional (hidden until set)

Business email, owner name, company history and credentials.
