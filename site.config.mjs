/**
 * ============================================================================
 *  DOGWOOD REACH — SITE & BUSINESS CONFIGURATION
 *  Single source of truth for the page, footer, structured data (JSON-LD),
 *  sitemap and canonical URLs.
 * ============================================================================
 *
 *  - `null` means "not provided yet". Required items show a marked placeholder
 *    on the page and are listed when you run `node build.mjs`.
 *  - `STRICT=1 node build.mjs` fails while required launch items are missing.
 *  - Nothing here is invented. Never add private data (EIN, home address).
 * ============================================================================
 */

export default {
  site: {
    url: 'https://dogwoodreach.com', // custom domain (confirmed serving the site), no trailing slash
    googleSiteVerification: 'myKt8DwODyW2ZSgyMCoBO59cnf9HylanqvjDivJC1v8', // Search Console HTML-tag "content" value
    locale: 'en_US',
    language: 'en-US',
  },

  business: {
    legalName: null, // PRIVATE — schema only, and only if different from publicName
    publicName: 'Dogwood Reach',
    tagline: 'Solo & Self-Directed 401(k) Plan Support',
    publicNameConfirmed: false, // true once the trade name is registered (DeKalb County Clerk of Superior Court)
    owner: null, // optional
    foundingYear: null,

    phone: '(470) 762-0430',
    phoneE164: '+14707620430',
    email: null, // optional — hidden until set; visitors use the contact form

    /**
     * "office": a staffed storefront office that receives clients during the
     * posted hours (Google Business Profile "Local store"). The address shows
     * on the site, the map appears and storefront schema is output ONLY once
     * streetAddress and postalCode are real. Until then, marked placeholders.
     */
    locationType: 'office',
    address: {
      streetAddress: '2970 Clairmont Rd', // real, staffed office — add suite if any
      addressLocality: 'Atlanta',
      addressRegion: 'GA',
      postalCode: '30329',
      addressCountry: 'US',
    },
    geo: null, // real coordinates of the office only
    serviceArea: ['Atlanta, GA'],

    hours: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
    ],
    hoursNote: 'Office meetings by appointment.',
    timeZoneLabel: 'Eastern Time',

    sameAs: [],
  },

  /** All confirmed by the owner. */
  services: {
    education: { offered: true },
    solo401k: { offered: true },
    planSetup: { offered: true },
    filing: { offered: true },
    recordkeeping: { offered: true },
    ongoing: { offered: true },
    consultation: { offered: true },
  },

  team: [],
  about: { story: null, professionalBackground: null },
  /**
   * Contact form — submissions are POSTed to an n8n Webhook (production URL,
   * https://…/webhook/…). The n8n workflow routes them (email, sheet, CRM) and
   * should answer with a redirect to `redirect_to` (the /thank-you/ page).
   * Until webhookUrl is set, the form shows a "not connected yet" notice and won't send.
   * See docs/N8N-FORM-SETUP.md.
   */
  form: { name: 'consultation', provider: 'n8n', webhookUrl: null },

  /**
   * Dogwood Reach Clarity Session — paid one-on-one planning call (front end only).
   * null = not decided yet → a marked placeholder shows on the page.
   * Payments are NOT connected; the booking wizard sends a request only.
   * Price, length and guarantee carried over from the owner's Palmquay setup — confirm for Dogwood Reach.
   */
  session: {
    name: 'Clarity Session',
    price: '$125',
    minutes: 15,
    host: 'Session led by a licensed attorney', // owner asked to show the role, not a name
    guarantee: 'Full refund if you’re not satisfied.',
    // n8n workflow "Clarity Session - Dogwood Reach (GHL)": books the GHL appointment, charges the card, sends emails.
    // Live once that workflow is imported into n8n and set Active.
    bookingWebhookUrl: 'https://n8n.coreautomations.org/webhook/dogwood-clarity-ghl',
    // Card payment (Stripe Elements). Payments go to the Roth Academy Stripe account; the page says so under the card field.
    payment: {
      stripePublishableKey: 'pk_live_51UI6jT2eiso8i6zsDPPGW72Fkv3WuLxmNuhVmSulZSfksut4TlmHARwr5z2MybVM7RtuxtZR4bAUCdIpGMPPiIyN005Ld2TTyN', // public key, safe in the page
      amountCents: 12500, // $125.00 — the workflow charges this fixed amount
      processorName: 'Roth Academy', // the name that charges the card
    },
    /**
     * Live availability — n8n workflow "Check Slots GHL" (Webhook path: get-slots-ghl).
     * Production URL, e.g. https://<your-n8n-host>/webhook/get-slots-ghl. null = fixed weekday times.
     * The wizard POSTs { from_time, to_time, date, timezone } for the picked day and
     * expects { availableSlots: ["9:00 AM", …] } back.
     */
    slotsWebhookUrl: 'https://n8n.coreautomations.org/webhook/get-slots-ghl',
    slotsTimeZone: 'America/Chicago', // booking times are shown in the attorney's zone (Central), like the Roth Academy page
    slotsTimeZoneLabel: 'Central Time',
    // Same rules as the other sites on this webhook (e.g. the Roth Academy calendar):
    openDays: [1, 2, 4],               // Mon, Tue, Thu — the attorney's available days (0 = Sun … 6 = Sat)
    slotsSourceTimeZone: 'America/Chicago', // the zone the n8n workflow returns times in
    slotsWindow: ['09:30', '15:00'],   // daily window requested, in slotsSourceTimeZone
    // n8n workflow "Manage Booking - Dogwood Reach (Tax Academy CRM)": powers /manage-booking/ (view, reschedule, cancel).
    manageWebhookUrl: 'https://n8n.coreautomations.org/webhook/dogwood-crm-manage',
    /**
     * Hidden test page /session-crm-test/ (noindex, not linked, not in the sitemap):
     * the same booking form wired to the Tax Academy CRM workflows and the Stripe sandbox.
     * Empty stripePublishableKey = page not built. Remove this block after testing.
     */
    crmTest: {
      slotsWebhookUrl: 'https://n8n.coreautomations.org/webhook/dogwood-crm-slots',
      bookingWebhookUrl: 'https://n8n.coreautomations.org/webhook/dogwood-clarity-crm',
      stripePublishableKey: 'pk_test_51UI6ja2c0Q84dTy8JJT3865xKgK10bn2HvHDSVIzY8rFMFDHNEai9YXDRId8A37bdeET4Bgk11pWlepaxcHXwfs100LGKoYcxw', // Stripe TEST publishable key (public)
    },
  },
  analytics: { plausibleDomain: null },

  /** MEDIA — self-hosted, people-free imagery in src/assets/media/. */
  media: {
    // Pexels video 2818554 — drone over leafy intown Atlanta rising to the Midtown skyline (Pexels License)
    heroVideo: { webm: '/assets/media/hero.webm', mp4: '/assets/media/hero.mp4', poster: '/assets/media/hero-poster.webp' },
    // Additional hero videos (Pexels License, no identifiable people) — sources in docs/MEDIA.md
    videos: {
      skyline: { webm: '/assets/media/hero.webm', mp4: '/assets/media/hero.mp4', poster: '/assets/media/hero-poster.webp' },
      aerial: { webm: '/assets/media/aerial.webm', mp4: '/assets/media/aerial.mp4', poster: '/assets/media/aerial-poster.webp' }, // Pexels 33134748 (0–12 s)
      golden: { webm: '/assets/media/golden.webm', mp4: '/assets/media/golden.mp4', poster: '/assets/media/golden-poster.webp' }, // Pexels 33133596 (0–13 s)
      night: { webm: '/assets/media/night.webm', mp4: '/assets/media/night.mp4', poster: '/assets/media/night-poster.webp' }, // Pexels 33134609
    },
    // Stock photos from Pexels (Pexels License), no identifiable people — sources in docs/MEDIA.md
    images: {
      dogwood: { src: '/assets/media/dogwood.webp', pos: '50% 45%', alt: 'Pink flowering dogwood blossoms in spring' },
      downtown: { src: '/assets/media/downtown.webp', pos: '50% 50%', alt: 'Downtown Atlanta towers seen from above on a clear day' },
      skyline: { src: '/assets/media/skyline.webp', pos: '50% 40%', alt: 'Tree-covered Atlanta with the skyline on the horizon' },
      dusk: { src: '/assets/media/dusk.webp', pos: '50% 45%', alt: 'Downtown Atlanta skyline from above at dusk' },
      canopy: { src: '/assets/media/canopy.webp', pos: '50% 50%', alt: 'Midtown Atlanta towers rising above a leafy tree canopy' },
      green: { src: '/assets/media/green.webp', pos: '50% 60%', alt: 'Atlanta skyline on the horizon beyond miles of green trees' },
    },
  },
};
