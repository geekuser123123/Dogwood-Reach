import { cfg, icon, faqList, faqSchema, B, esc, mediaImg, phoneHref, phoneHtml, addressHtml, hoursHtml, showAddress } from '../lib.mjs';
import { vhero, head, photoBand, finale, note, IRS } from '../ui.mjs';
import { contactBlock } from './contact.mjs';

const S = cfg.session;
const crumbs = (name, path) => [{ name: 'Home', path: '/' }, { name, path }];

/* ------------------------------------------------------------ learn */
const GUIDES = [
  {
    id: 'solo-401k', k: 'Guide', title: 'Solo 401(k) basics', icon: 'person',
    body: `<p>A Solo 401(k) covers a business owner — and a working spouse — with no other eligible employees. Sole proprietors, single-member LLCs, partnerships and corporations can all qualify.</p>
      <ul class="ticks"><li><strong>Employee role:</strong> elective deferrals, pre-tax or Roth, up to the annual limit, with catch-ups from age 50.</li><li><strong>Employer role:</strong> profit-sharing contributions, generally up to 25% of W-2 pay (or a similar share of net self-employment earnings).</li><li><strong>Deadlines:</strong> the plan generally must be adopted by the business’s tax-filing deadline for the year, and deferral elections have their own timing — check with your CPA.</li></ul>`,
  },
  {
    id: 'self-direction', k: 'Guide', title: 'What “self-directed” really means', icon: 'compass',
    body: `<p>Self-direction is a feature of the <em>plan document</em>, not a separate account type. It means the plan may invest in assets beyond a provider’s fund menu, at the direction of the trustee or participant.</p>
      <ul class="ticks"><li>Everything is titled to the plan and paid for from plan money.</li><li>Income — rent, interest, sale proceeds — must flow back into the plan.</li><li>You take on more responsibility for due diligence, valuation and records.</li></ul>`,
  },
  {
    id: 'prohibited', k: 'Rules', title: 'Prohibited transactions & disqualified persons', icon: 'alert',
    body: `<p>Federal law bars a plan from dealing with “disqualified persons” — including you, your spouse, ancestors, lineal descendants and their spouses, plan fiduciaries, and entities you control.</p>
      <ul class="crosses"><li>Buying property from, or selling it to, yourself or family</li><li>Lending plan money to a disqualified person, or guaranteeing a plan loan personally</li><li>Living in, vacationing at or renting to family at a plan-owned property</li><li>Paying plan expenses from personal funds, or doing the work yourself</li></ul>
      <p>A prohibited transaction generally triggers a 15% excise tax on the amount involved, rising to 100% if it isn’t corrected. In an IRA, it can disqualify the entire account. Source: ${IRS.pt}.</p>`,
  },
  {
    id: 'real-estate', k: 'Assets', title: 'Real estate inside a retirement plan', icon: 'home',
    body: `<p>Real estate is the most common self-directed asset — and the one with the most moving parts.</p>
      <ul class="ticks"><li>Title is held in the plan’s name (or a plan-owned entity).</li><li>Purchase price, repairs, taxes and insurance are paid from the plan; rent goes back to the plan.</li><li>Any loan must be non-recourse — no personal guarantee.</li><li>For Solo 401(k) plans, qualifying real estate debt is generally exempt from unrelated debt-financed income (UDFI) tax; IRAs generally are not.</li><li>Year-end values must be documented for plan reporting.</li></ul>`,
  },
  {
    id: 'form-5500-ez', k: 'Filing', title: 'Form 5500-EZ, explained', icon: 'doc',
    body: `<p>Form 5500-EZ is the annual return for one-participant plans.</p>
      <ul class="ticks"><li>Generally required for any year total plan assets exceed $250,000 at the end of the plan year — combining all one-participant plans you maintain.</li><li>Always required for the plan’s final year, even below $250,000.</li><li>For calendar-year plans it’s generally due July 31, extendable with Form 5558.</li><li>Late filing can bring steep penalties; the IRS offers a penalty relief program for late filers.</li></ul>
      <p>Source: ${IRS.ez}.</p>`,
  },
  {
    id: 'rollovers', k: 'Guide', title: 'Rollovers & transfers', icon: 'layers',
    body: `<p>Moving money into a self-directed plan is usually done by direct rollover or trustee-to-trustee transfer, which avoids mandatory withholding and the 60-day clock.</p>
      <ul class="ticks"><li>Former-employer 401(k) and pre-tax IRA money can often roll into a Solo 401(k), if the plan accepts it.</li><li>Roth IRA money generally can’t roll into a 401(k).</li><li>An indirect (60-day) IRA-to-IRA rollover is generally limited to one per 12 months.</li></ul>`,
  },
];

const faqAll = [
  { q: 'What does Dogwood Reach do?', a: '<p>Administrative support and education for Solo and self-directed 401(k) plans: setup alongside the provider you choose, plan records and year-end values, Form 5500-EZ preparation, and year-round help.</p>' },
  { q: 'Do you pick or recommend investments?', a: '<p>No. Investment decisions are yours. We keep the plan’s paperwork in order and explain the rules that apply.</p>' },
  { q: 'Do you hold my retirement money?', a: '<p>No. Plan assets stay in accounts titled to your plan at the institutions you choose.</p>' },
  { q: 'Who can open a Solo 401(k)?', a: '<p>Generally a business with self-employment or business income and no eligible employees besides the owners and their spouses.</p>' },
  { q: 'What can a self-directed 401(k) hold?', a: '<p>What the plan document permits and federal law doesn’t prohibit — commonly real estate, private loans, private company interests, qualifying bullion and public securities. Collectibles are out.</p>' },
  { q: 'When is Form 5500-EZ required?', a: '<p>Generally for any year a one-participant plan’s total assets exceed $250,000 at year-end, and always in the plan’s final year.</p>' },
  { q: `What is the ${S.name}?`, a: `<p>A one-on-one conversation about your situation — which plan fits, what you could hold, what to avoid and your next steps. <a href="/clarity-session/">See the details</a>.</p>` },
  { q: 'Is this investment, legal or tax advice?', a: '<p>No. It’s administrative support and general education. For individualized advice, consult a licensed financial professional, CPA or attorney.</p>' },
];

export const learn = {
  path: '/learn/',
  title: 'Self-Directed 401(k) Knowledge Library | Dogwood Reach',
  description: 'Plain-English guides to Solo and self-directed 401(k) plans: eligibility, prohibited transactions, real estate, Form 5500-EZ and rollovers, plus a full FAQ.',
  crumbs: crumbs('Learn', '/learn/'),
  schema: [faqSchema(faqAll)],
  body: () => `
${vhero({
  image: 'skyline',
  size: 'mid',
  crumbs: crumbs('Learn', '/learn/'),
  kicker: 'Knowledge library',
  title: 'Learn the ground <em>before you plant.</em>',
  lead: 'Short, plain-English guides to the rules behind Solo and self-directed retirement plans. General education — not advice.',
})}

<section class="section section--tight" aria-labelledby="lib-h">
  <div class="container-wide">
    <h2 class="sr-only" id="lib-h">Guides</h2>
    <nav class="lib-index" aria-label="Guides on this page">${GUIDES.map((g) => `<a class="lib-chip" href="#${g.id}">${icon(g.icon)}<span>${g.title}</span></a>`).join('')}<a class="lib-chip" href="#faq">${icon('chat')}<span>FAQ</span></a></nav>
  </div>
</section>

<section class="section section--flush-top" aria-label="Guides">
  <div class="container-wide lib">
    ${GUIDES.map((g, i) => `<article class="lib__item${i % 2 ? ' lib__item--alt' : ''}" id="${g.id}" aria-labelledby="${g.id}-h">
      <header class="lib__head"><span class="lib__k">${g.k}</span>${icon(g.icon, 'lib__icon')}<h2 id="${g.id}-h">${g.title}</h2></header>
      <div class="lib__body prose">${g.body}</div>
    </article>`).join('')}
    ${note('Limits and thresholds change most years. Confirm current figures at IRS.gov and with your tax professional. See our <a href="/disclosures/">disclosures</a>.')}
  </div>
</section>

<section class="section section--sand" id="faq" aria-labelledby="faq-h">
  <div class="container-wide faq-wrap">
    <div class="faq-wrap__head">${head({ kicker: 'FAQ', title: 'Frequently asked questions', id: 'faq-h' })}<p>Still curious? <a href="/contact/">Ask us directly.</a></p></div>
    ${faqList(faqAll)}
  </div>
</section>

${finale({ video: 'aerial', title: 'Reading is good. A conversation is faster.', text: `A ${esc(S.name)} applies these rules to your business, in plain English.` })}
`,
};

/* ------------------------------------------------------------ about */
export const about = {
  path: '/about/',
  title: 'About Dogwood Reach | 401(k) Plan Support in Atlanta',
  description: 'Meet Dogwood Reach: Solo and self-directed 401(k) administrative support and education for Atlanta business owners, with an office on Clairmont Road.',
  crumbs: crumbs('About', '/about/'),
  body: () => `
${vhero({
  image: 'canopy',
  size: 'mid',
  crumbs: crumbs('About', '/about/'),
  kicker: 'About Dogwood Reach',
  title: 'Room to grow <em>for independent savers.</em>',
  lead: 'Dogwood Reach supports Atlanta business owners who want more control over their retirement plans — and clean, careful paperwork behind every decision.',
})}

<section class="section" aria-labelledby="story-h">
  <div class="container-wide duo">
    <div class="duo__text">
      ${head({ kicker: 'Our name', title: 'Why “Dogwood Reach”?', id: 'story-h' })}
      <p class="lead">Each spring the dogwood blooms across Atlanta — a tree known for steady, patient growth. A reach is the long, calm stretch of a river between bends. Together they describe what we try to be: a steady, dependable place for a retirement plan to grow.</p>
      <p>We work with consultants, contractors, clinicians, real estate investors, creatives and small firms across metro Atlanta, with meetings at our Clairmont Road office by appointment.</p>
    </div>
    <figure class="duo__media">${mediaImg('dogwood', { cls: 'duo__img', label: 'Dogwood blossoms in spring' })}</figure>
  </div>
</section>

${photoBand({
  image: 'downtown',
  id: 'values-h',
  kicker: 'How we work',
  title: 'Four commitments, in writing',
  cards: [
    { icon: 'doc', title: 'Clear scope', text: 'We agree up front what we handle and what stays with you and your provider.' },
    { icon: 'compass', title: 'Your decisions stay yours', text: 'We don’t recommend investments or take control of plan assets.' },
    { icon: 'eye', title: 'Plain English', text: 'Rules explained without jargon, with official sources linked.' },
    { icon: 'shield', title: 'Privacy', text: 'Your information handled as our <a href="/privacy-policy/">Privacy Policy</a> describes.' },
  ],
})}

<section class="section" aria-labelledby="are-h">
  <div class="container-wide">
    ${head({ kicker: 'Straight talk', title: 'What we are — and what we’re not', id: 'are-h', center: true })}
    <div class="versus">
      <article class="versus__col versus__col--hi"><h3>${icon('check')} We are</h3><ul class="ticks"><li>An administrative support and education firm</li><li>A partner for setup checklists, records and Form 5500-EZ preparation</li><li>Happy to coordinate with your CPA, attorney or adviser</li></ul></article>
      <article class="versus__col"><h3>${icon('alert')} We are not</h3><ul class="crosses"><li>A plan fiduciary, trustee or custodian</li><li>A registered investment adviser or broker-dealer</li><li>A source of legal or tax advice</li></ul></article>
    </div>
  </div>
</section>

<section class="section section--ink" aria-labelledby="visit-h">
  <div class="container-wide duo">
    <div class="duo__text">
      ${head({ kicker: 'Visit', title: 'Come see us on Clairmont Road', id: 'visit-h', light: true })}
      <ul class="visit">
        <li>${icon('pin')}<div><span>Office</span><address>${addressHtml()}</address></div></li>
        <li>${icon('clock')}<div><span>Hours (${esc(B.timeZoneLabel)})</span>${hoursHtml()}</div></li>
        <li>${icon('phone')}<div><span>Phone</span>${phoneHtml()}</div></li>
      </ul>
      <p class="muted-light">${esc(B.hoursNote)}</p>
      <a class="btn btn--mango" href="/contact/">Plan your visit</a>
    </div>
    <figure class="duo__media">${mediaImg('dusk', { cls: 'duo__img', label: 'Atlanta at dusk' })}</figure>
  </div>
</section>

${finale({ video: 'skyline', title: 'Let’s get your plan in order.', text: 'New plan or existing one — start with a conversation.' })}
`,
};

/* ------------------------------------------------------------ contact */
export const contact = {
  path: '/contact/',
  title: 'Contact Dogwood Reach | Atlanta Office',
  description: `Call ${B.phone || 'Dogwood Reach'} or visit our Atlanta office, Monday–Friday 9–5, for Solo and self-directed 401(k) support. Meetings by appointment.`,
  crumbs: crumbs('Contact', '/contact/'),
  pageType: 'ContactPage',
  body: () => `
${vhero({
  image: 'dogwood',
  size: 'mid',
  crumbs: crumbs('Contact', '/contact/'),
  kicker: 'Visit & contact',
  title: 'Let’s talk <em>about your plan.</em>',
  lead: cfg.form.webhookUrl ? 'Send a few details and we’ll call to set a time at our Clairmont Road office.' : 'Call us to set a time at our Clairmont Road office. Meetings are by appointment, Monday through Friday.',
  actions: B.phone ? `<a class="btn btn--mango btn--lg" href="${phoneHref()}">${icon('phone')} Call ${esc(B.phone)}</a>` : '',
})}
<section class="section" id="contact" aria-label="Contact options">
  ${contactBlock()}
</section>
`,
};
