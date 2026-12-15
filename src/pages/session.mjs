import { cfg, icon, faqList, faqSchema, B, esc, mediaImg, phoneHref, phoneHtml, ph, SITE } from '../lib.mjs';
import { vhero, head, photoBand, finale } from '../ui.mjs';

const S = cfg.session;
const httpsUrl = (u, name) => {
  if (!u) return null;
  if (!/^https:\/\/[^\s"'<>]+$/.test(u)) throw new Error(`${name} must be an https:// URL`);
  return u;
};
const BOOK_URL_MAIN = httpsUrl(S.bookingWebhookUrl || cfg.form.webhookUrl, 'session.bookingWebhookUrl');
const SLOTS_URL_MAIN = httpsUrl(S.slotsWebhookUrl, 'session.slotsWebhookUrl');
const KEY_RE = /^pk_(live|test)_[A-Za-z0-9]+$/;

const PAY_MAIN = S.payment && S.payment.stripePublishableKey && BOOK_URL_MAIN ? S.payment : null;
if (PAY_MAIN && !KEY_RE.test(PAY_MAIN.stripePublishableKey)) throw new Error('session.payment.stripePublishableKey must be a Stripe publishable key');
const payAmount = () => (PAY_MAIN ? `$${(PAY_MAIN.amountCents / 100).toFixed(2)}` : '');

// Hidden test copy of the booking form (Tax Academy CRM workflows + Stripe sandbox). Not linked, not indexed.
const T = S.crmTest && S.crmTest.stripePublishableKey ? S.crmTest : null;
if (T && !/^pk_test_[A-Za-z0-9]+$/.test(T.stripePublishableKey)) throw new Error('session.crmTest.stripePublishableKey must be a Stripe TEST publishable key (pk_test_…)');
const TEST = T ? {
  book: httpsUrl(T.bookingWebhookUrl, 'session.crmTest.bookingWebhookUrl'),
  slots: httpsUrl(T.slotsWebhookUrl, 'session.crmTest.slotsWebhookUrl'),
  pay: { ...S.payment, stripePublishableKey: T.stripePublishableKey },
} : null;

const len = () => (S.minutes ? `${esc(S.minutes)}-minute` : ph(null, 'Clarity Session length (minutes)'));
const price = () => ph(S.price, 'Clarity Session price');

const PERSONAS = [
  ['briefcase', 'The new business owner', 'You’ve gone independent and keep hearing “open a Solo 401(k)” — but you’re not sure it fits, or where to start.'],
  ['home', 'The real estate investor', 'You want property or private notes inside a retirement plan, and you want to stay clear of costly mistakes.'],
  ['layers', 'The rollover-in-waiting', 'An old employer 401(k) or IRA is sitting idle, and you’re weighing whether self-direction makes sense.'],
  ['alert', 'The plan owner with loose ends', 'You already have a plan, but records, valuations or Form 5500-EZ have slipped — and you’d like a clean slate.'],
];

const TOPICS = [
  'Solo 401(k) vs self-directed IRA', 'Eligibility for your business type', 'Contribution roles & Roth choices', 'Rolling over existing accounts',
  'Real estate & private lending', 'Prohibited-transaction red flags', 'Form 5500-EZ & year-end values', 'Questions to bring to your CPA',
];

const faqs = [
  { q: `What happens in a ${S.name}?`, a: `<p>You tell us about your business, any existing accounts and what you’d like to do. We walk through the rules that apply, the plan options worth considering, and the risks to watch — then outline your next steps in writing.</p>` },
  { q: 'Is it by phone or in person?', a: '<p>Either. When we call to confirm your time, just tell us whether you’d like a phone call or a meeting at our Clairmont Road office.</p>' },
  { q: 'Will you recommend investments?', a: '<p>No. We explain plan rules and options; investment decisions are always yours. For individualized investment, legal or tax advice, we’ll suggest the kind of licensed professional to consult.</p>' },
  { q: 'What should I bring?', a: '<p>A rough idea of your business structure and income, recent statements for any retirement accounts you’re considering moving, and your list of questions. Please don’t send account numbers in advance.</p>' },
  { q: 'Can I reschedule?', a: `<p>Yes — call ${phoneHtml()} during business hours and we’ll find a new time.</p>` },
];

/** Front-end booking wizard: 1) date & time, 2) details, 3) review & pay. Options swap the webhooks/key (hidden test page). */
function wizard(o = {}) {
  const BOOK_URL = o.book || BOOK_URL_MAIN;
  const SLOTS_URL = o.slots || SLOTS_URL_MAIN;
  const PAY = o.pay || PAY_MAIN;
  return `<form class="wiz" name="clarity-session" method="POST" action="${esc(BOOK_URL || '#')}" novalidate data-wizard${BOOK_URL ? '' : ' data-form-disabled'}${SLOTS_URL ? ` data-slots-url="${esc(SLOTS_URL)}" data-slots-tz="${esc(S.slotsTimeZone || 'America/New_York')}" data-slots-src-tz="${esc(S.slotsSourceTimeZone || S.slotsTimeZone || 'America/New_York')}" data-slots-window="${esc((S.slotsWindow || ['00:00', '23:59']).join('-'))}"` : ''}${Array.isArray(S.openDays) ? ` data-open-days="${S.openDays.map(Number).filter((n) => n >= 0 && n <= 6).join(',')}"` : ''}${PAY ? ` data-pay-key="${esc(PAY.stripePublishableKey)}" data-pay-amount="${Number(PAY.amountCents)}" data-pay-minutes="${Number(S.minutes) || 15}" data-pay-processor="${esc(PAY.processorName)}" data-business="${esc(B.publicName)}"` : ''}>
  <input type="hidden" name="form_name" value="clarity-session">
  <input type="hidden" name="business" value="${esc(B.publicName)}">
  <input type="hidden" name="site" value="${SITE}/">
  <input type="hidden" name="redirect_to" value="${SITE}/thank-you/">
  <input type="hidden" name="requested_date" data-out-date>
  <p class="hp" aria-hidden="true"><label>Leave this field empty <input name="hp_ref_x" tabindex="-1" autocomplete="off" data-lpignore="true" data-1p-ignore></label></p>

  <ol class="wiz__steps" aria-label="Booking steps">
    <li class="is-current" data-step-tab="1"><span>1</span>Date &amp; time</li>
    <li data-step-tab="2"><span>2</span>Your details</li>
    <li data-step-tab="3"><span>3</span>${PAY ? 'Review &amp; pay' : 'Review'}</li>
  </ol>

  <fieldset class="wiz__panel" data-step="1">
    <legend class="wiz__legend">Pick a day and a time</legend>
    <div class="wiz__cal">
      <div class="cal" data-cal>
        <div class="cal__bar"><button type="button" class="cal__nav" data-cal-prev aria-label="Previous month">‹</button><p class="cal__month" data-cal-month aria-live="polite"></p><button type="button" class="cal__nav" data-cal-next aria-label="Next month">›</button></div>
        <div class="cal__dow" aria-hidden="true"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div>
        <div class="cal__grid" data-cal-grid role="group" aria-label="Available days"></div>
      </div>
      <div class="slots">
        <p class="slots__h" data-slots-h>Choose a day to see times</p>
        <div class="slots__grid" data-slots role="radiogroup" aria-label="Available times"></div>
      </div>
    </div>
    <p class="wiz__hint">Times shown in ${esc(S.slotsTimeZoneLabel || B.timeZoneLabel)}. ${PAY ? 'Your time is reserved as soon as your payment goes through.' : 'Your request isn’t final until we confirm it with you.'}</p>
    <div class="wiz__err" role="alert" data-err="1" hidden></div>
    <div class="wiz__actions"><span></span><button type="button" class="btn btn--ink" data-next>Continue</button></div>
  </fieldset>

  <fieldset class="wiz__panel" data-step="2" hidden>
    <legend class="wiz__legend">Tell us about you</legend>
    <div class="form__row">
      <div class="field"><label for="s-first">First name <span aria-hidden="true">*</span></label><input id="s-first" name="first_name" autocomplete="given-name" required maxlength="80"></div>
      <div class="field"><label for="s-last">Last name <span aria-hidden="true">*</span></label><input id="s-last" name="last_name" autocomplete="family-name" required maxlength="80"></div>
    </div>
    <div class="form__row">
      <div class="field"><label for="s-email">Email <span aria-hidden="true">*</span></label><input id="s-email" name="email" type="email" autocomplete="email" required maxlength="160"></div>
      <div class="field"><label for="s-phone">Phone <span aria-hidden="true">*</span></label><input id="s-phone" name="phone" type="tel" autocomplete="tel" required maxlength="30"></div>
    </div>
    <div class="field"><label for="s-msg">What would you like to cover? <span aria-hidden="true">*</span></label><textarea id="s-msg" name="message" rows="4" required maxlength="2000" aria-describedby="s-msg-hint"></textarea><span class="hint" id="s-msg-hint">A sentence or two is plenty. Please don’t include account numbers.</span></div>
    <div class="wiz__err" role="alert" data-err="2" hidden></div>
    <div class="wiz__actions"><button type="button" class="btn btn--ghost" data-back>Back</button><button type="button" class="btn btn--ink" data-next>Review</button></div>
  </fieldset>

  <fieldset class="wiz__panel" data-step="3" hidden>
    <legend class="wiz__legend">${PAY ? 'Review &amp; pay' : 'Review your request'}</legend>
    <dl class="review" data-review></dl>
    ${PAY ? `<div class="paybox paybox--card">
      ${icon('shield', 'paybox__icon')}
      <div class="paybox__body"><p class="paybox__h">Session fee: ${payAmount()}</p>
        <label class="paybox__label" for="s-card">Card details</label>
        <div class="card-el" id="s-card" data-card></div>
        <p class="paybox__err" role="alert" data-card-err hidden></p>
        <p class="paybox__note">Your card will be charged <strong>${payAmount()}</strong> by <strong>${esc(PAY.processorName)}</strong>, our payment processor.</p>
        <p class="paybox__fine">Payments are encrypted and handled by Stripe — we never see or store your card number.</p>
      </div>
    </div>` : `<div class="paybox">
      ${icon('shield', 'paybox__icon')}
      <div><p class="paybox__h">Session fee: ${price()}</p><p>Online payment isn’t connected yet. We’ll confirm your time and how to pay when we contact you.</p></div>
    </div>`}
    <div class="field field--check"><input id="s-consent" name="consent" type="checkbox" value="yes" required data-label="Consent"><label for="s-consent">I agree that ${esc(B.publicName)} may contact me about this ${PAY ? 'booking' : 'request'}. I understand ${esc(B.publicName)} provides education and administrative support, not individualized investment, legal or tax advice, and I’ve read the <a href="/privacy-policy/">Privacy Policy</a> and <a href="/terms/">Terms</a>. <span aria-hidden="true">*</span></label></div>
    <div class="wiz__err" role="alert" data-err="3" hidden></div>
    <div class="wiz__actions"><button type="button" class="btn btn--ghost" data-back>Back</button><button type="submit" class="btn btn--mango btn--lg" data-submit>${PAY ? `Pay ${payAmount()} &amp; book` : 'Request this time'}</button></div>
  </fieldset>

  <div class="wiz__done" data-wiz-done tabindex="-1" hidden>
    ${icon('check', 'wiz__done-icon')}
    <h3>You’re booked.</h3>
    <p data-done-when></p>
    <p>A confirmation email is on its way to <strong data-done-email></strong>${PAY ? `. Your card was charged ${payAmount()} by ${esc(PAY.processorName)}, our payment processor` : ''}.</p>
    <p>Need to change anything? Use the links in your email or call ${phoneHtml()}.</p>
  </div>

  <div class="wiz__off" data-wiz-off hidden>
    <p><strong>Online booking isn’t connected yet.</strong> Please call ${phoneHtml()} (Mon–Fri, 9:00 AM – 5:00 PM) and we’ll book your session right away.</p>
  </div>
  ${PAY ? '<script src="https://js.stripe.com/v3/" async></script>' : ''}
  <noscript><p class="wiz__off">The booking calendar needs JavaScript. Please call ${phoneHtml()} to book your session.</p></noscript>
</form>`;
}

export default {
  path: '/clarity-session/',
  title: `The Dogwood Reach ${S.name} | One-on-One Plan Guidance, Atlanta`,
  description: `Book a one-on-one Dogwood Reach ${S.name}: get clear answers on Solo 401(k) vs self-directed IRA, rollovers, real estate and plan rules — by phone or at our Atlanta office.`,
  crumbs: [{ name: 'Home', path: '/' }, { name: S.name, path: '/clarity-session/' }],
  schema: [faqSchema(faqs)],
  standalone: true,
  bodyClass: 'is-session',
  body: () => `
${vhero({
  video: 'golden',
  size: 'full',
  kicker: `One-on-one · ${len()} session`,
  title: `The Dogwood Reach <em>${esc(S.name)}.</em>`,
  lead: 'Bring your questions about self-directed retirement plans. Leave with clear answers, a short list of next steps, and the confidence to act — or to wait.',
  actions: `<a class="btn btn--mango btn--lg" href="#book">Choose a time</a><a class="btn btn--glass btn--lg" href="#covered">What we cover</a>`,
  aside: `<div class="pricecard">
    <p class="pricecard__k">${esc(S.name)}</p>
    <p class="pricecard__price">${price()}</p>
    <p class="pricecard__sub">${len()} · phone or in person</p>
    <ul class="checks checks--light"><li>Plan fit for your business</li><li>Rules and red flags, explained</li><li>Written next-step recap</li></ul>
    <a class="btn btn--mango btn--block" href="#book">Book your session</a>
  </div>`,
})}

<section class="section" aria-labelledby="you-h">
  <div class="container-wide">
    ${head({ kicker: 'Sound familiar?', title: 'Made for people at a crossroads', id: 'you-h', center: true })}
    <div class="tiles tiles--4">${PERSONAS.map(([i, t, d]) => `<article class="tile">${icon(i, 'tile__icon')}<h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
  </div>
</section>

<section class="section section--ink" aria-labelledby="get-h">
  <div class="container-wide">
    ${head({ kicker: 'How it goes', title: 'Three steps to a clear answer', id: 'get-h', light: true, split: true, text: 'No product pitch. No investment picks. Just your situation, the rules, and your options.' })}
    <ol class="route route--3">
      <li class="route__step"><span class="route__n">01</span><h3>Pick a time</h3><p>Choose a weekday slot and whether you’d like a call or an office visit.</p></li>
      <li class="route__step"><span class="route__n">02</span><h3>Talk it through</h3><p>We cover your business, existing accounts, goals and the plan rules that apply.</p></li>
      <li class="route__step"><span class="route__n">03</span><h3>Get your recap</h3><p>A short written summary of options discussed and your next steps.</p></li>
    </ol>
  </div>
</section>

<section class="pband" id="covered" aria-labelledby="topics-h">
  <div class="pband__bg" aria-hidden="true">${mediaImg('dogwood', { cls: 'pband__img', decorative: true })}</div>
  <div class="container-wide pband__inner">
    ${head({ kicker: 'What we can cover', title: 'Bring any of these — or your own list', id: 'topics-h', light: true, split: true, text: 'Most sessions focus on two or three of these topics.' })}
    <ul class="topic-grid">${TOPICS.map((t, i) => `<li class="topic"><span class="topic__n">${String(i + 1).padStart(2, '0')}</span>${t}</li>`).join('')}</ul>
  </div>
</section>

<section class="section" aria-labelledby="value-h">
  <div class="container-wide duo">
    <div class="duo__text">
      ${head({ kicker: 'Your session', title: 'Who you’ll talk with', id: 'value-h' })}
      <div class="host">
        <div class="host__avatar" aria-hidden="true">${icon('person')}</div>
        <div><p class="host__name">${ph(S.host, 'Session host name & credentials')}</p><p class="host__role">${esc(B.publicName)} · Atlanta</p></div>
      </div>
      <p class="lead">Your ${esc(S.name)} is led by a licensed attorney, working alongside the team that handles plan setup, records and Form 5500-EZ preparation every day.</p>
      <p class="fine">The session is general education about retirement plan rules. It doesn’t create an attorney–client relationship and isn’t individualized legal, tax or investment advice.</p>
      <div class="assure">${icon('check', 'assure__icon')}<div><p class="assure__h">Our promise</p><p>${ph(S.guarantee, 'Clarity Session guarantee / refund terms')}</p></div></div>
    </div>
    <figure class="duo__media">${mediaImg('canopy', { cls: 'duo__img', label: 'Atlanta’s tree canopy' })}</figure>
  </div>
</section>

<section class="section section--sand" id="book" aria-labelledby="book-h">
  <div class="container-wide book">
    <div class="book__intro">
      ${head({ kicker: 'Book your session', title: 'Choose a time that suits you', id: 'book-h' })}
      <p>Weekdays, 9:00 AM – 5:00 PM ${esc(B.timeZoneLabel)}. We’ll confirm your time by phone or email.</p>
      <ul class="checks"><li>${len()} conversation</li><li>Fee: ${price()}</li><li>Phone or office visit</li></ul>
      ${B.phone ? `<p class="book__call">Prefer to book by phone? <a href="${phoneHref()}">${esc(B.phone)}</a></p>` : ''}
    </div>
    ${wizard()}
  </div>
</section>

<section class="section" aria-labelledby="faq-h">
  <div class="container-wide faq-wrap">
    <div class="faq-wrap__head">${head({ kicker: 'FAQ', title: 'Before you book', id: 'faq-h' })}<p>More on our <a href="/learn/#faq">main FAQ</a>.</p></div>
    ${faqList(faqs)}
  </div>
</section>

${finale({ image: 'dusk', kicker: `${esc(S.name)}`, title: 'Clarity is one conversation away.', text: 'Pick a time that works for you. We’ll take it from there.', primary: { href: '#book', text: 'Book your session' } })}
`,
};

/** Hidden test page: same booking form, wired to the Tax Academy CRM workflows and the Stripe sandbox. */
export const sessionCrmTest = TEST ? {
  path: '/session-crm-test/',
  title: `Booking Test (CRM) | ${B.publicName}`,
  description: `Internal test page for ${B.publicName} bookings. Not for public use.`,
  noindex: true,
  standalone: true,
  bodyClass: 'is-session',
  body: () => `
<section class="section section--sand" id="book" aria-labelledby="book-h">
  <div class="container-wide book">
    <div class="book__intro">
      ${head({ kicker: 'Internal test', title: 'Booking test — Tax Academy CRM', id: 'book-h' })}
      <p><strong>Stripe sandbox:</strong> no real money moves. Use card <strong>4242 4242 4242 4242</strong>, any future date, any CVC and ZIP.</p>
      <p>Times come from the CRM; the booking is saved in the CRM. The public booking page is not affected.</p>
    </div>
    ${wizard(TEST)}
  </div>
</section>`,
} : null;
