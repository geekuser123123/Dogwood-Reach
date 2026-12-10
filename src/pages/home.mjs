import { cfg, icon, SERVICES, faqList, faqSchema, B, esc, mediaImg, phoneHref, SITE, ORG_ID, addressHtml, phoneHtml, ph } from '../lib.mjs';
import { vhero, head, photoBand, finale, ribbon, IRS } from '../ui.mjs';

const S = cfg.session;

const faqs = [
  { q: 'What does Dogwood Reach do?', a: '<p>Dogwood Reach provides administrative support and education for Solo and self-directed 401(k) plans: setup alongside the provider you choose, plan records and year-end values, Form 5500-EZ preparation, and year-round help. You remain the plan sponsor and make every decision.</p>' },
  { q: 'Do you pick or recommend investments?', a: '<p>No. Investment decisions are yours. We keep the plan’s paperwork in order and explain the rules that apply.</p>' },
  { q: 'Do you hold my retirement money?', a: '<p>No. Plan assets stay in accounts titled to your plan at the institutions you choose. We never hold, move or invest plan money.</p>' },
  { q: 'Is a self-directed 401(k) better than a self-directed IRA?', a: '<p>It depends on your business, income and goals. Self-employed owners with no employees often find a Solo 401(k) more flexible, but an IRA can be the right fit too. Our <a href="/compare-plans/">side-by-side comparison</a> walks through the differences.</p>' },
  { q: 'Where do we meet?', a: '<p>At the Dogwood Reach office on Clairmont Road in Atlanta, Monday through Friday, by appointment — or start with a phone call.</p>' },
  { q: 'Is this investment, legal or tax advice?', a: '<p>No. It’s administrative support and general education. For individualized advice, consult a licensed financial professional, CPA or attorney — we’ll gladly coordinate with yours.</p>' },
];

const WHO = [
  ['briefcase', 'Consultants & freelancers', '1099 income, a single-member LLC and a desire to save more than a typical IRA allows.'],
  ['home', 'Real estate investors', 'Curious how rental property, notes or land can sit inside a retirement plan — and the rules that come with it.'],
  ['person', 'Clinicians & specialists', 'Doctors, therapists and other professionals with practice or side-practice income.'],
  ['gem', 'Creatives & makers', 'Designers, photographers, producers and studio owners with uneven years.'],
  ['building', 'Small firms & partners', 'Owner-only businesses, spouses who work together, and partnerships with no staff.'],
  ['growth', 'Business sellers & retirees-to-be', 'Rolling over an old 401(k) and wanting to understand what self-direction could look like.'],
];

const STEPS = [
  ['Talk it through', `Start with a ${esc(S.name)} or a free call. We learn about your business and goals.`],
  ['Pick your path', 'Solo 401(k), self-directed IRA or something else — you decide with clear facts in hand.'],
  ['Set it up right', 'Adoption paperwork, plan EIN and plan-titled accounts with the provider you choose.'],
  ['Keep it growing', 'Records kept, values logged, Form 5500-EZ prepared when due, and answers all year.'],
];

export default {
  path: '/',
  title: 'Dogwood Reach | Solo & Self-Directed 401(k) Support in Atlanta, GA',
  description:
    'Dogwood Reach helps Atlanta business owners with Solo and self-directed 401(k) plans: plan setup, records and valuations, Form 5500-EZ preparation and year-round support.',
  schema: [
    faqSchema(faqs),
    ...SERVICES.map((s) => ({
      '@type': 'Service',
      '@id': `${SITE}/#${s.id}`,
      name: s.title,
      description: s.short,
      provider: { '@id': ORG_ID },
      areaServed: B.serviceArea.map((n) => ({ '@type': 'City', name: n })),
    })),
  ],
  bodyClass: 'is-home',
  body: () => `
${vhero({
  video: 'skyline',
  size: 'full',
  kicker: `Atlanta, Georgia · ${esc(B.tagline)}`,
  title: 'Grow your retirement <em>with steady hands on the paperwork.</em>',
  lead: 'Dogwood Reach helps Atlanta business owners and the self-employed open and run Solo and self-directed 401(k) plans — clear rules, clean records and Form 5500-EZ on time. You choose the investments. We keep the plan in good order.',
  actions: `<a class="btn btn--mango btn--lg" href="/clarity-session/">Book a ${esc(S.name)}</a><a class="btn btn--outline btn--lg" href="/self-directed-401k/">Explore the 401(k)</a>`,
  aside: `<div class="dock">
      <p class="dock__k">Visit the office</p>
      <p class="dock__row">${icon('pin')}<span>${addressHtml()}</span></p>
      <p class="dock__row">${icon('clock')}<span>Mon–Fri · 9:00 AM – 5:00 PM</span></p>
      <p class="dock__row">${icon('phone')}<span>${phoneHtml()}</span></p>
      <a class="btn btn--light btn--block" href="/contact/">Plan a visit</a>
    </div>`,
})}

${ribbon(['Solo 401(k) setup', 'Self-directed plans', 'Form 5500-EZ', 'Plan records & valuations', 'Rollovers explained', 'Real estate in a plan', 'Prohibited-transaction rules', 'Clairmont Road office'])}

<section class="section" aria-labelledby="paths-h">
  <div class="container-wide">
    ${head({ kicker: 'Two ways to self-direct', title: 'Pick the plan. <em>Then let it grow.</em>', text: 'Both plan types can hold more than a fund menu. They differ in who can open them, how much you can contribute and who must hold the assets.', id: 'paths-h', split: true })}
    <div class="paths">
      <a class="path" href="/self-directed-401k/">
        <div class="path__media">${mediaImg('downtown', { cls: 'path__img', decorative: true })}</div>
        <div class="path__body">
          <span class="path__tag">For the self-employed</span>
          <h3>Self-Directed Solo 401(k)</h3>
          <p>Two contribution roles, a Roth option, plan loans if your plan allows, and no custodian required for many assets.</p>
          <span class="path__go">How it works ${icon('arrow')}</span>
        </div>
      </a>
      <a class="path path--alt" href="/self-directed-ira/">
        <div class="path__media">${mediaImg('canopy', { cls: 'path__img', decorative: true })}</div>
        <div class="path__body">
          <span class="path__tag">For anyone with an IRA</span>
          <h3>Self-Directed IRA</h3>
          <p>Uses an IRA custodian that permits alternative assets. Easier to open, with lower contribution limits and a few extra tax wrinkles.</p>
          <span class="path__go">Learn the basics ${icon('arrow')}</span>
        </div>
      </a>
      <a class="path path--compare" href="/compare-plans/">
        <div class="path__body">
          <span class="path__tag">Not sure yet?</span>
          <h3>Compare the plans side by side</h3>
          <p>Eligibility, limits, loans, custody, real estate leverage and filing — in one table.</p>
          <span class="path__go">Open the comparison ${icon('arrow')}</span>
        </div>
      </a>
    </div>
  </div>
</section>

${photoBand({
  image: 'green',
  id: 'services-h',
  kicker: 'What Dogwood Reach handles',
  title: 'The behind-the-scenes work that keeps a plan in good standing',
  text: 'Hands-on administrative help at your direction, alongside the plan provider you choose.',
  cards: SERVICES.filter((s) => s.group === 'admin').map((s, i) => ({ icon: s.icon, n: `0${i + 1}`, title: s.title, text: s.short })),
  footer: `<p class="pband__foot">${icon('shield')} We never hold or invest plan money, don’t recommend investments, and aren’t a plan trustee, custodian or fiduciary.</p>`,
})}

<section class="section section--tight" aria-labelledby="facts-h">
  <div class="container-wide">
    <h2 class="sr-only" id="facts-h">Rules worth knowing</h2>
    <div class="facts-row">
      <div class="fact"><span class="fact__big">$250K</span><p>Plan assets at year-end that generally trigger a Form 5500-EZ filing for a one-participant plan.</p></div>
      <div class="fact"><span class="fact__big">2 roles</span><p>In a Solo 401(k) you can contribute as both the employee and the employer.</p></div>
      <div class="fact"><span class="fact__big">15%</span><p>Initial excise tax on a prohibited transaction — rising to 100% if it isn’t corrected.</p></div>
      <div class="fact"><span class="fact__big">0</span><p>Investment picks from Dogwood Reach. The decisions are always yours.</p></div>
    </div>
    <p class="source">Sources: ${IRS.one}; ${IRS.pt}; ${IRS.ez}. Figures change — confirm current rules at IRS.gov.</p>
  </div>
</section>

<section class="section section--ink" aria-labelledby="how-h">
  <div class="container-wide">
    ${head({ kicker: 'How it works', title: 'From first question to a plan that runs smoothly', id: 'how-h', light: true, split: true, text: 'Four clear stages. You stay in charge of every decision along the way.' })}
    <ol class="route">${STEPS.map(([t, d], i) => `<li class="route__step"><span class="route__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="section" aria-labelledby="who-h">
  <div class="container-wide">
    ${head({ kicker: 'Who we help', title: 'Built for owner-only businesses across metro Atlanta', id: 'who-h', center: true })}
    <div class="tiles">${WHO.map(([i, t, d]) => `<article class="tile">${icon(i, 'tile__icon')}<h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
  </div>
</section>

<section class="session-teaser" aria-labelledby="st-h">
  <div class="session-teaser__media">${mediaImg('dusk', { cls: 'session-teaser__img', decorative: true })}</div>
  <div class="session-teaser__card">
    <p class="eyebrow">One-on-one</p>
    <h2 id="st-h">The Dogwood Reach ${esc(S.name)}</h2>
    <p>A focused, private conversation about your situation: which plan type fits, what you could hold, what to avoid, and your next three steps. You leave with clarity — not a sales pitch.</p>
    <ul class="checks">
      <li>${S.minutes ? `${esc(S.minutes)} minutes` : ph(null, 'Clarity Session length (minutes)')} by phone or at our office</li>
      <li>Fee: ${ph(S.price, 'Clarity Session price')}</li>
      <li>A written recap of your next steps</li>
    </ul>
    <a class="btn btn--mango btn--lg" href="/clarity-session/">See what’s covered</a>
  </div>
</section>

<section class="section" aria-labelledby="learn-h">
  <div class="container-wide">
    ${head({ kicker: 'Knowledge library', title: 'Plain-English guides before you decide', id: 'learn-h', split: true, text: '<a class="link-arrow" href="/learn/">Browse all guides ' + icon('arrow') + '</a>' })}
    <div class="reads">
      <a class="read" href="/learn/#solo-401k"><span class="read__k">Guide</span><h3>Solo 401(k) basics</h3><p>Who qualifies, the two contribution roles and the Roth choice.</p></a>
      <a class="read" href="/learn/#prohibited"><span class="read__k">Rules</span><h3>Prohibited transactions</h3><p>Who counts as a disqualified person, and the deals to avoid.</p></a>
      <a class="read" href="/learn/#real-estate"><span class="read__k">Assets</span><h3>Real estate in a retirement plan</h3><p>Titling, expenses, financing and the UDFI difference.</p></a>
      <a class="read" href="/learn/#form-5500-ez"><span class="read__k">Filing</span><h3>Form 5500-EZ</h3><p>When it’s required, when it’s due and what it reports.</p></a>
    </div>
  </div>
</section>

<section class="section section--sand" aria-labelledby="faq-h">
  <div class="container-wide faq-wrap">
    <div class="faq-wrap__head">${head({ kicker: 'FAQ', title: 'Quick answers', id: 'faq-h' })}<p>More in the <a href="/learn/#faq">full FAQ</a>, or <a href="/contact/">ask us directly</a>.</p></div>
    ${faqList(faqs)}
  </div>
</section>

${finale({ video: 'golden', title: 'Bring your plan questions to Clairmont Road.', text: 'Book a session, call the office, or stop by our Atlanta office by appointment.', secondary: { href: '/contact/', text: 'Contact the office' } })}
`,
};
