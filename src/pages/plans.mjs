import { cfg, icon, faqList, faqSchema, B, esc, mediaImg, SITE, ORG_ID } from '../lib.mjs';
import { vhero, head, photoBand, finale, note, IRS } from '../ui.mjs';

const S = cfg.session;
const sessionBtn = `<a class="btn btn--mango btn--lg" href="/clarity-session/">Book a ${esc(S.name)}</a>`;
const crumbs = (name, path) => [{ name: 'Home', path: '/' }, { name, path }];

const ASSETS = [
  { icon: 'home', title: 'Real estate', text: 'Rental homes, land, commercial property and property interests — titled to the plan, with every expense paid from it.' },
  { icon: 'handshake', title: 'Private lending', text: 'Notes and mortgages to unrelated borrowers, with interest flowing back to the plan.' },
  { icon: 'briefcase', title: 'Private businesses', text: 'Shares or LLC units in companies you don’t control, where the plan document allows.' },
  { icon: 'coins', title: 'Precious metals', text: 'IRS-approved bullion of qualifying fineness, held as the rules require.' },
  { icon: 'growth', title: 'Public markets', text: 'Stocks, bonds, ETFs and funds through a brokerage account opened in the plan’s name.' },
];

/* ------------------------------------------------------------ 401(k) */
const faq401 = [
  { q: 'Can I open a Solo 401(k) if I have a full-time job elsewhere?', a: '<p>Often yes, if you also have self-employment income from a business with no eligible employees. Your employee deferral limit is shared across all the 401(k) plans you take part in, so coordinate with your workplace plan.</p>' },
  { q: 'Does my spouse count as an employee?', a: '<p>A spouse who earns income from the business can participate in the Solo 401(k) without ending its “solo” status — which can let a household save more.</p>' },
  { q: 'Do I need a custodian?', a: '<p>Not for every asset. Many Solo 401(k) plans let the owner serve as trustee and open plan-titled accounts directly. Some assets and providers still use a custodian. The plan document controls.</p>' },
  { q: 'Can I roll an old 401(k) or IRA into it?', a: '<p>Usually, if the plan document accepts rollovers. Roth IRA money generally can’t be rolled into a 401(k). Direct rollovers between institutions avoid withholding headaches.</p>' },
  { q: 'What happens if I hire employees?', a: '<p>Eligible employees generally must be covered, which usually means moving to a different plan design. Plan ahead before you hire — it’s a conversation worth having early.</p>' },
];

export const sd401k = {
  path: '/self-directed-401k/',
  title: 'Self-Directed Solo 401(k) in Atlanta | Dogwood Reach',
  description: 'How a self-directed Solo 401(k) works for Atlanta business owners: eligibility, contributions, what it can hold, the rules to respect, and how Dogwood Reach helps.',
  crumbs: crumbs('Self-Directed 401(k)', '/self-directed-401k/'),
  schema: [faqSchema(faq401), { '@type': 'Service', '@id': `${SITE}/self-directed-401k/#service`, name: 'Self-directed Solo 401(k) administrative support', provider: { '@id': ORG_ID }, areaServed: B.serviceArea.map((n) => ({ '@type': 'City', name: n })) }],
  body: () => `
${vhero({
  video: 'aerial',
  crumbs: crumbs('Self-Directed 401(k)', '/self-directed-401k/'),
  kicker: 'Self-Directed Solo 401(k)',
  title: 'More room to save. <em>More say in what you own.</em>',
  lead: 'A Solo 401(k) built for self-direction lets an owner-only business contribute in two roles and invest beyond a fund menu — real estate, private lending and more — while keeping the paperwork clean.',
  actions: `${sessionBtn}<a class="btn btn--outline btn--lg" href="/compare-plans/">Compare with an IRA</a>`,
})}

<section class="section" aria-labelledby="what-h">
  <div class="container-wide duo">
    <div class="duo__text">
      ${head({ kicker: 'The basics', title: 'A 401(k) for owners — with the decisions left to you', id: 'what-h' })}
      <p class="lead">A Solo 401(k) (also called a one-participant 401(k)) covers a business owner with no employees, plus a spouse who works in the business. When the plan document allows alternative investments, it becomes <strong>self-directed</strong>.</p>
      <p>The plan is a separate legal entity with its own EIN. Its money moves only through accounts titled to the plan, and every asset it buys belongs to the plan — not to you personally.</p>
      ${note(`General education, not advice. Source: ${IRS.one}.`)}
    </div>
    <figure class="duo__media">${mediaImg('downtown', { cls: 'duo__img', label: 'Downtown Atlanta' })}</figure>
  </div>
</section>

<section class="section section--sand" aria-labelledby="why-h">
  <div class="container-wide">
    ${head({ kicker: 'Why owners choose it', title: 'Features that set the Solo 401(k) apart', id: 'why-h', center: true })}
    <div class="bento">
      <article class="bento__card bento__card--wide bento__card--ink"><span class="bento__k">Two contribution roles</span><h3>Contribute as the employee <em>and</em> the employer</h3><p>Elective deferrals (pre-tax or Roth) up to the annual limit, plus catch-up contributions from age 50 — and employer profit-sharing contributions on top, generally up to 25% of compensation. Limits change yearly; confirm current figures at IRS.gov.</p></article>
      <article class="bento__card"><span class="bento__k">Roth option</span><h3>Roth deferrals with no income cap</h3><p>Unlike a Roth IRA, Roth 401(k) deferrals aren’t limited by income — if your plan offers them.</p></article>
      <article class="bento__card"><span class="bento__k">Plan loans</span><h3>Borrow from yourself</h3><p>If the plan permits, participants can generally borrow up to the lesser of $50,000 or half the vested balance.</p></article>
      <article class="bento__card"><span class="bento__k">Trustee control</span><h3>Often no custodian needed</h3><p>Many plans let the owner act as trustee and open plan accounts directly — fewer intermediaries, faster transactions.</p></article>
      <article class="bento__card bento__card--mango"><span class="bento__k">Real estate edge</span><h3>UDFI exemption</h3><p>Qualified plans can generally use non-recourse financing on real estate without the unrelated debt-financed income tax an IRA would face.</p></article>
    </div>
  </div>
</section>

${photoBand({
  image: 'dogwood',
  id: 'hold-h',
  kicker: 'What it can hold',
  title: 'Beyond the fund menu',
  text: 'Whatever the plan document permits and federal law doesn’t prohibit. Collectibles — art, gems, most coins, alcoholic beverages — are off-limits.',
  cards: ASSETS,
})}

<section class="section" aria-labelledby="rules-h">
  <div class="container-wide duo duo--rev">
    <figure class="duo__media">${mediaImg('skyline', { cls: 'duo__img', label: 'Atlanta skyline above the trees' })}</figure>
    <div class="duo__text">
      ${head({ kicker: 'Rules to respect', title: 'The plan’s money is the plan’s — not yours, yet', id: 'rules-h' })}
      <ul class="xlist">
        <li><strong>No self-dealing.</strong> You, your spouse, parents, children and businesses you control (“disqualified persons”) generally can’t buy from, sell to, lend to, borrow from or personally use plan assets.</li>
        <li><strong>No sweat equity.</strong> You can’t personally fix up a plan-owned property or pay its bills from your own pocket.</li>
        <li><strong>Penalties bite.</strong> Prohibited transactions generally trigger a 15% excise tax, rising to 100% if not corrected.</li>
        <li><strong>File when required.</strong> Form 5500-EZ generally applies once plan assets exceed $250,000 at year-end, and in the plan’s final year.</li>
      </ul>
      <p class="source">Source: ${IRS.pt}; ${IRS.ez}.</p>
    </div>
  </div>
</section>

<section class="section section--ink" aria-labelledby="help-h">
  <div class="container-wide">
    ${head({ kicker: 'How Dogwood Reach helps', title: 'You make the calls. We keep the records.', id: 'help-h', light: true, split: true, text: 'Administrative support at your direction — alongside the plan provider you choose.' })}
    <ol class="route">
      <li class="route__step"><span class="route__n">01</span><h3>Setup checklist</h3><p>Plan adoption, plan EIN, trustee details and plan-titled accounts — step by step with your provider.</p></li>
      <li class="route__step"><span class="route__n">02</span><h3>Contribution log</h3><p>Each deposit recorded by role, type and date so year-end reconciles cleanly.</p></li>
      <li class="route__step"><span class="route__n">03</span><h3>Asset records</h3><p>Purchases, income, expenses and year-end values documented for every holding.</p></li>
      <li class="route__step"><span class="route__n">04</span><h3>Form 5500-EZ</h3><p>Prepared from your records for you to review, sign and file when it’s due.</p></li>
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="faq-h">
  <div class="container-wide faq-wrap">
    <div class="faq-wrap__head">${head({ kicker: 'FAQ', title: 'Solo 401(k) questions', id: 'faq-h' })}<p>See the <a href="/learn/">knowledge library</a> for longer guides.</p></div>
    ${faqList(faq401)}
  </div>
</section>

${finale({ image: 'dusk', title: 'Wondering if a Solo 401(k) fits your business?', text: `A ${esc(S.name)} gives you a clear yes, no or “not yet” — and the next steps either way.` })}
`,
};

/* ------------------------------------------------------------ IRA */
const faqIra = [
  { q: 'Does Dogwood Reach act as an IRA custodian?', a: '<p>No. Self-directed IRAs must be held by an IRA custodian or trustee that permits alternative assets. Dogwood Reach doesn’t hold accounts or assets. We explain how these IRAs work, help you compare them with a Solo 401(k), and support Solo and self-directed 401(k) plans.</p>' },
  { q: 'What is a “checkbook” IRA?', a: '<p>A structure where the IRA invests in an LLC that the IRA owns, and the IRA owner manages the LLC’s bank account. It can speed up transactions but adds setup costs and responsibility — and the prohibited-transaction rules still apply in full.</p>' },
  { q: 'Can I move my current IRA into a self-directed IRA?', a: '<p>Generally yes, through a direct transfer from your current custodian to a custodian that permits alternative assets. Transfers between IRAs of the same type aren’t taxable when done correctly.</p>' },
  { q: 'Can I use a self-directed IRA to buy real estate with a loan?', a: '<p>It’s possible with non-recourse financing, but the debt-financed share of income may be subject to unrelated business income tax (UBIT). A Solo 401(k) is generally exempt from this for real estate — one reason owners compare the two.</p>' },
];

export const sdIra = {
  path: '/self-directed-ira/',
  title: 'Self-Directed IRA Basics for Atlanta Investors | Dogwood Reach',
  description: 'How a self-directed IRA works, what it can hold, how it differs from a Solo 401(k), and the rules that apply — plain-English education from Dogwood Reach in Atlanta.',
  crumbs: crumbs('Self-Directed IRA', '/self-directed-ira/'),
  schema: [faqSchema(faqIra)],
  body: () => `
${vhero({
  video: 'night',
  crumbs: crumbs('Self-Directed IRA', '/self-directed-ira/'),
  kicker: 'Self-Directed IRA',
  title: 'Your IRA, <em>with a wider horizon.</em>',
  lead: 'A self-directed IRA is an ordinary IRA held by a custodian that allows alternative assets. Here’s how it works, what it can hold, and when a Solo 401(k) might serve you better.',
  actions: `${sessionBtn}<a class="btn btn--outline btn--lg" href="/compare-plans/">See the comparison</a>`,
})}

<section class="section" aria-labelledby="ira-what-h">
  <div class="container-wide">
    ${head({ kicker: 'How it works', title: 'Same IRA rules. A broader menu.', id: 'ira-what-h', split: true, text: 'Traditional and Roth self-directed IRAs follow the same contribution, distribution and tax rules as any other IRA. What changes is who holds the account and what it can own.' })}
    <div class="flow">
      <div class="flow__step"><span class="flow__n">1</span><h3>Open with a custodian</h3><p>Choose an IRA custodian or trustee that permits alternative assets. It holds the account and reports to the IRS.</p></div>
      <div class="flow__step"><span class="flow__n">2</span><h3>Fund the account</h3><p>Annual contributions, a direct transfer from another IRA, or a rollover from a former employer’s plan.</p></div>
      <div class="flow__step"><span class="flow__n">3</span><h3>Direct the investment</h3><p>You choose the asset; the custodian processes the purchase in the IRA’s name after its review.</p></div>
      <div class="flow__step"><span class="flow__n">4</span><h3>Keep it arm’s-length</h3><p>Income and expenses flow only through the IRA. No personal use, no deals with disqualified persons.</p></div>
    </div>
    ${note(`General education, not advice. Source: ${IRS.ira}.`)}
  </div>
</section>

${photoBand({
  image: 'canopy',
  id: 'ira-hold-h',
  kicker: 'What it can hold',
  title: 'Familiar asset classes, held inside an IRA',
  text: 'Subject to your custodian’s policies and the same collectibles and prohibited-transaction rules that apply to every IRA.',
  cards: ASSETS.slice(0, 4),
})}

<section class="section" aria-labelledby="ira-vs-h">
  <div class="container-wide">
    ${head({ kicker: 'Before you choose', title: 'Where an IRA and a Solo 401(k) part ways', id: 'ira-vs-h', center: true })}
    <div class="versus">
      <article class="versus__col">
        <h3>${icon('layers')} Self-directed IRA</h3>
        <ul class="ticks">
          <li>Open to anyone with an IRA — no business required</li>
          <li>Custodian required; checkbook control only through an IRA-owned LLC</li>
          <li>Lower annual contribution limit</li>
          <li>No loans to the IRA owner</li>
          <li>Leveraged real estate may trigger UBIT</li>
        </ul>
      </article>
      <article class="versus__col versus__col--hi">
        <h3>${icon('briefcase')} Self-directed Solo 401(k)</h3>
        <ul class="ticks">
          <li>Requires self-employment income and no eligible employees</li>
          <li>Owner can often serve as trustee — no custodian needed</li>
          <li>Employee and employer contributions</li>
          <li>Plan loans if the document allows</li>
          <li>Generally exempt from UDFI on real estate financing</li>
        </ul>
      </article>
    </div>
    <p class="center"><a class="link-arrow" href="/compare-plans/">Full side-by-side comparison ${icon('arrow')}</a></p>
  </div>
</section>

<section class="section section--sand" aria-labelledby="ira-fit-h">
  <div class="container-wide duo">
    <div class="duo__text">
      ${head({ kicker: 'Where Dogwood Reach fits', title: 'Clear education first. The right plan second.', id: 'ira-fit-h' })}
      <p class="lead">Dogwood Reach isn’t an IRA custodian and doesn’t hold accounts. We help you understand how a self-directed IRA works, weigh it against a Solo 401(k), and — if a Solo 401(k) is the better fit — support that plan from setup onward.</p>
      <a class="btn btn--ink" href="/clarity-session/">Talk it through in a ${esc(S.name)}</a>
    </div>
    <figure class="duo__media">${mediaImg('green', { cls: 'duo__img', label: 'Atlanta skyline above the tree canopy' })}</figure>
  </div>
</section>

<section class="section" aria-labelledby="faq-h">
  <div class="container-wide faq-wrap">
    <div class="faq-wrap__head">${head({ kicker: 'FAQ', title: 'Self-directed IRA questions', id: 'faq-h' })}<p>Have another? <a href="/contact/">Ask us.</a></p></div>
    ${faqList(faqIra)}
  </div>
</section>

${finale({ video: 'golden', title: 'IRA or 401(k)? Let’s settle it.', text: 'Bring your current statements and your questions. Leave with a clear direction.' })}
`,
};

/* ------------------------------------------------------------ compare */
const ROWS = [
  ['Who can open it', 'Business owners with self-employment income and no eligible employees (spouse may join)', 'Anyone eligible for an IRA; no business needed'],
  ['Contributions', 'Employee deferrals + employer profit-sharing; catch-ups from 50', 'IRA annual limit only (lower); catch-ups from 50'],
  ['Roth option', 'Roth deferrals with no income limit, if the plan offers them', 'Roth IRA contributions phase out at higher incomes'],
  ['Who holds the assets', 'Often the owner as trustee, with plan-titled accounts', 'An IRA custodian or trustee is required'],
  ['Checkbook control', 'Usually built in for the trustee', 'Only through an IRA-owned LLC structure'],
  ['Loans to participant', 'Allowed if the plan permits — generally up to $50,000 or 50%', 'Not allowed'],
  ['Leveraged real estate', 'Generally exempt from UDFI tax on qualifying real estate debt', 'Debt-financed income may be subject to UBIT'],
  ['Annual reporting', 'Form 5500-EZ once assets exceed $250,000 (and in the final year)', 'Custodian files Form 5498; no 5500-EZ'],
  ['Rollovers in', 'Pre-tax IRA and 401(k) money, if the plan accepts it', 'IRA transfers and rollovers from employer plans'],
  ['If you hire staff', 'Solo status usually ends — plan design must change', 'Unaffected by your hiring'],
];

export const compare = {
  path: '/compare-plans/',
  title: 'Solo 401(k) vs Self-Directed IRA: Side-by-Side | Dogwood Reach',
  description: 'Compare a self-directed Solo 401(k) and a self-directed IRA: eligibility, contributions, Roth options, custody, loans, real estate financing and annual filing.',
  crumbs: crumbs('Compare Plans', '/compare-plans/'),
  body: () => `
${vhero({
  image: 'green',
  size: 'mid',
  crumbs: crumbs('Compare Plans', '/compare-plans/'),
  kicker: 'Compare plans',
  title: 'Solo 401(k) <em>or</em> self-directed IRA?',
  lead: 'Ten differences that matter most — in one table. General education; your CPA can apply it to your numbers.',
})}

<section class="section" aria-labelledby="table-h">
  <div class="container-wide">
    <h2 class="sr-only" id="table-h">Comparison table</h2>
    <div class="ctable-wrap" tabindex="0" role="region" aria-label="Comparison table (scrolls sideways on small screens)">
      <table class="ctable">
        <thead><tr><th scope="col">Feature</th><th scope="col"><span class="ctable__pill">Self-directed</span>Solo 401(k)</th><th scope="col"><span class="ctable__pill ctable__pill--alt">Self-directed</span>IRA</th></tr></thead>
        <tbody>${ROWS.map(([f, a, b]) => `<tr><th scope="row">${f}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="source">Sources: ${IRS.one}; ${IRS.ira}; ${IRS.ez}. Limits and thresholds change — confirm current figures at IRS.gov.</p>
  </div>
</section>

<section class="fit" aria-labelledby="fit-h">
  <div class="fit__bg" aria-hidden="true">${mediaImg('dusk', { cls: 'fit__img', decorative: true })}</div>
  <div class="container-wide fit__inner">
    ${head({ kicker: 'Rules of thumb', title: 'Which one tends to fit?', id: 'fit-h', light: true, center: true })}
    <div class="glass-grid glass-grid--3">
      <article class="glass-card"><h3>A Solo 401(k) often fits if…</h3><ul class="ticks ticks--light"><li>You’re self-employed with no staff</li><li>You want to contribute as much as possible</li><li>You plan to use financing on real estate</li><li>You value trustee-level control</li></ul></article>
      <article class="glass-card"><h3>A self-directed IRA often fits if…</h3><ul class="ticks ticks--light"><li>You don’t have self-employment income</li><li>You’re moving an existing IRA</li><li>You expect to hire employees soon</li><li>You prefer a custodian handling title</li></ul></article>
      <article class="glass-card"><h3>Still on the fence?</h3><p>Many people use both over a lifetime. A short conversation usually settles it.</p><a class="btn btn--mango btn--block" href="/clarity-session/">Book a ${esc(S.name)}</a></article>
    </div>
  </div>
</section>

${finale({ image: 'skyline', title: 'Clear facts. Your decision.', text: 'We explain the trade-offs; you choose the plan. Then we help keep it running smoothly.', secondary: { href: '/contact/', text: 'Contact the office' } })}
`,
};
