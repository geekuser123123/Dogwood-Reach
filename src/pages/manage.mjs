import { cfg, icon, B, esc, phoneHtml, pageHero } from '../lib.mjs';

/**
 * /manage-booking/#t=<token> — branded "cancel or reschedule" page.
 * Linked only from booking emails (never in menus or the sitemap). The token stays in the
 * URL fragment, so it is never sent to the web server. Changes are made in the CRM by the
 * n8n "Manage Booking" workflow, using the CRM's own rules (24-hour cutoff, no double booking).
 */
const S = cfg.session;
const URL_ = S.manageWebhookUrl;
if (URL_ && !/^https:\/\/[^\s"'<>]+$/.test(URL_)) throw new Error('session.manageWebhookUrl must be an https:// URL');
const TZ = S.slotsTimeZone || 'America/Chicago';
const TZL = S.slotsTimeZoneLabel || B.timeZoneLabel;

const calendar = () => `
        <div class="wiz__cal">
          <div class="cal">
            <div class="cal__bar"><button type="button" class="cal__nav" data-cal-prev aria-label="Previous month">‹</button><p class="cal__month" data-cal-month aria-live="polite"></p><button type="button" class="cal__nav" data-cal-next aria-label="Next month">›</button></div>
            <div class="cal__dow" aria-hidden="true"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div>
            <div class="cal__grid" data-cal-grid role="group" aria-label="Available days"></div>
          </div>
          <div class="slots">
            <p class="slots__h" data-slots-h>Choose a day to see times</p>
            <div class="slots__grid" data-slots role="radiogroup" aria-label="Available times"></div>
          </div>
        </div>`;

export default URL_ ? {
  path: '/manage-booking/',
  title: `Manage Your Booking | ${B.publicName}`,
  description: `Reschedule or cancel your ${B.publicName} ${S.name}.`,
  noindex: true,
  standalone: true,
  bookHref: '/clarity-session/#book',
  bodyClass: 'is-session is-manage',
  body: () => `
${pageHero({ kicker: 'Your booking', title: `Manage your ${esc(S.name)}`, lead: 'Reschedule or cancel online up to 24 hours before your session.' })}

<section class="mbk-wrap" aria-label="Your booking">
  <div class="container mbk-container">
    <div class="wiz mbk" data-manage data-manage-url="${esc(URL_)}" data-tz="${esc(TZ)}" data-tz-label="${esc(TZL)}" data-open-days="${(S.openDays || [1, 2, 3, 4, 5]).map(Number).join(',')}" aria-live="polite">

      <div class="mbk__loading" data-mb-loading><span class="mbk__spinner" aria-hidden="true"></span>Loading your booking…</div>
      <div class="wiz__err" role="alert" data-mb-err hidden></div>

      <div data-mb-view hidden>
        <h2 class="mbk__h">Your ${esc(S.name)}</h2>
        <div class="mbk__ticket">
          <div class="mbk__day" aria-hidden="true"><span data-mb-dow></span><strong data-mb-dnum></strong><span data-mb-mon></span></div>
          <div class="mbk__info">
            <p class="mbk__status" data-mb-status></p>
            <p class="mbk__time"><span data-mb-time></span> <small>${esc(TZL)}</small></p>
            <p class="mbk__long" data-mb-long></p>
            <ul class="mbk__meta">
              <li>${icon('clock')}Up to ${Number(S.minutes) || 15} minutes</li>
              <li>${icon('phone')}Phone call — we’ll call you</li>
              <li>${icon('person')}With a licensed attorney</li>
            </ul>
          </div>
        </div>
        <p class="mbk__deadline" data-mb-note hidden>${icon('calendar')}<span data-mb-note-text></span></p>
        <div class="mbk__actions" data-mb-actions>
          <button type="button" class="btn btn--mango" data-mb-resched>${icon('calendar')} Reschedule</button>
          <button type="button" class="btn btn--ghost" data-mb-cancel>Cancel booking</button>
        </div>
      </div>

      <div data-mb-pick hidden>
        <h2 class="mbk__h">Pick a new day and time</h2>
        <p class="mbk__sub">Currently booked: <strong data-mb-current></strong></p>
        ${calendar()}
        <p class="wiz__hint">Times shown in ${esc(TZL)}. Your payment carries over to the new time.</p>
        <div class="wiz__actions"><button type="button" class="btn btn--ghost" data-mb-back>Back</button><button type="button" class="btn btn--mango" data-mb-confirm>Confirm new time</button></div>
      </div>

      <div data-mb-cancelbox hidden>
        <h2 class="mbk__h">Cancel this booking?</h2>
        <p class="mbk__sub" data-mb-cancel-when></p>
        <div class="mbk__nudge">${icon('calendar')}<p><strong>Would another time work?</strong> You can pick a new day and time instead — your payment carries over.</p><button type="button" class="btn btn--outline btn--sm" data-mb-switch>Reschedule instead</button></div>
        <div class="field"><label for="mb-reason">Reason for cancelling (optional)</label><textarea id="mb-reason" rows="3" maxlength="500" data-mb-reason></textarea></div>
        <div class="wiz__actions"><button type="button" class="btn btn--ghost" data-mb-back>Keep my booking</button><button type="button" class="btn btn--ink" data-mb-cancel-go>Yes, cancel it</button></div>
      </div>

      <div class="wiz__done" data-mb-done hidden>
        ${icon('check', 'wiz__done-icon')}
        <h2 class="mbk__h" data-mb-done-h></h2>
        <p data-mb-done-p></p>
        <p data-mb-done-more></p>
      </div>
      <noscript><p class="wiz__off">This page needs JavaScript. Please reply to your confirmation email or call ${phoneHtml()}.</p></noscript>
    </div>

    <ul class="mbk__help">
      <li>${icon('clock')}<div><strong>24-hour window</strong><p>Online changes close 24 hours before your session.</p></div></li>
      <li>${icon('phone')}<div><strong>We call you</strong><p>Keep your phone nearby at your session time.</p></div></li>
      <li>${icon('chat')}<div><strong>Need help?</strong><p>Reply to your confirmation email or call ${phoneHtml()}.</p></div></li>
    </ul>
  </div>
</section>`,
} : null;
