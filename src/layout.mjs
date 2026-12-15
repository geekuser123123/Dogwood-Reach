import { markSvg } from './brand.mjs';
import { cfg, B, SITE, esc, absUrl, OG_IMAGE, organizationSchema, websiteSchema, breadcrumbSchema, phoneHtml, phoneHref, emailHtml, hoursShort, showAddress, addressHtml, SERVICES, icon } from './lib.mjs';

export const NAV = [
  { name: 'Self-Directed 401(k)', path: '/self-directed-401k/' },
  { name: 'Self-Directed IRA', path: '/self-directed-ira/' },
  { name: 'Compare', path: '/compare-plans/' },
  { name: 'Learn', path: '/learn/' },
  { name: 'About', path: '/about/' },
  { name: 'Contact', path: '/contact/' },
];
const SESSION = () => ({ name: `Book a ${cfg.session.name}`, path: '/clarity-session/' });

const logo = (id, cls = '') => `<a class="brand ${cls}" href="/" aria-label="${esc(B.publicName)} — home">
  ${markSvg(id)}
  <span class="brand__text"><span class="brand__name">Dogwood Reach</span><span class="brand__sub">401(k) Plan Support</span></span>
</a>`;

function header(path, overlay) {
  return `<a class="skip" href="#main">Skip to main content</a>
<div class="topbar">
  <div class="container-wide topbar__inner">
    <p>${icon('pin')}<span>${esc(B.address.addressLocality)}, ${esc(B.address.addressRegion)}<span class="topbar__extra"> · Office visits by appointment</span></span></p>
    <p class="topbar__right">${B.phone ? `<a href="${phoneHref()}">${icon('phone')}<span>${esc(B.phone)}</span></a>` : ''}<span class="topbar__sep" aria-hidden="true"></span><span>${hoursShort()}</span></p>
  </div>
</div>
<header class="header${overlay ? ' header--overlay' : ''}" data-header>
  <div class="container-wide header__inner">
    ${logo('dr-h')}
    <button class="nav-btn" type="button" aria-expanded="false" aria-controls="nav" data-nav-toggle><span class="sr-only">Menu</span><span class="nav-btn__lines" aria-hidden="true"></span></button>
    <nav class="nav" id="nav" aria-label="Primary">
      <ul>${NAV.map((n) => `<li><a href="${n.path}"${path === n.path ? ' aria-current="page"' : ''}>${n.name}</a></li>`).join('')}</ul>
      <div class="nav__cta">
        ${B.phone ? `<a class="nav__phone" href="${phoneHref()}">${icon('phone')}<span>${esc(B.phone)}</span></a>` : ''}
        <a class="btn btn--mango btn--sm" href="${SESSION().path}">${SESSION().name}</a>
      </div>
    </nav>
  </div>
</header>`;
}

/** Minimal header for the standalone session landing page. */
function headerSlim(bookHref = '#book') {
  return `<a class="skip" href="#main">Skip to main content</a>
<header class="header header--overlay header--slim" data-header>
  <div class="container-wide header__inner">
    ${logo('dr-h')}
    <div class="slim__right">
      ${B.phone ? `<a class="nav__phone nav__phone--light" href="${phoneHref()}">${icon('phone')}<span>${esc(B.phone)}</span></a>` : ''}
      <a class="btn btn--mango btn--sm" href="${esc(bookHref)}">Book<span class="slim__now"> now</span></a>
    </div>
  </div>
</header>`;
}

const legalNote = () => `<p><strong>Important information.</strong> ${esc(B.publicName)} provides educational information and administrative support for retirement plans. We are not a plan fiduciary, custodian or trustee. Nothing on this website is individualized investment, legal, tax or accounting advice, an offer to buy or sell any security, or a recommendation of any investment. All investments involve risk, including loss of principal. Retirement plan rules and eligibility requirements apply and change over time. Consult qualified, appropriately licensed professionals about your circumstances. <a href="/disclosures/">Full disclosures</a>.</p>`;

const legalLinks = () => `<ul>
      <li><a href="/privacy-policy/">Privacy Policy</a></li>
      <li><a href="/terms/">Terms &amp; Conditions</a></li>
      <li><a href="/disclosures/">Disclosures</a></li>
      <li><a href="/contact/">Contact</a></li>
    </ul>`;

function footer() {
  return `<footer class="footer">
  <div class="container-wide footer__top">
    <div class="footer__brand">
      ${logo('dr-f', 'brand--light')}
      <p>${esc(B.tagline)} for business owners and self-employed professionals in ${esc(B.serviceArea.join(' & '))}.</p>
      ${B.phone ? `<a class="btn btn--outline-light btn--sm" href="${phoneHref()}">${icon('phone')} ${esc(B.phone)}</a>` : ''}
    </div>
    <nav aria-label="Footer — plans">
      <h2 class="footer__h">Plans</h2>
      <ul>${NAV.slice(0, 3).map((n) => `<li><a href="${n.path}">${n.name}</a></li>`).join('')}<li><a href="${SESSION().path}">${cfg.session.name}</a></li></ul>
    </nav>
    <nav aria-label="Footer — company">
      <h2 class="footer__h">Company</h2>
      <ul>${NAV.slice(3).map((n) => `<li><a href="${n.path}">${n.name}</a></li>`).join('')}<li><a href="/learn/#faq">FAQ</a></li></ul>
    </nav>
    <div>
      <h2 class="footer__h">Visit</h2>
      <address class="footer__nap">
        <strong>${esc(B.publicName)}</strong><br>
        ${showAddress() ? addressHtml() : `Serving ${esc(B.serviceArea.join(' & '))}`}<br>
        ${phoneHtml()}<br>
        ${B.email ? emailHtml() : '<a href="/contact/">Send us a message</a>'}
      </address>
      <p class="footer__hours">${hoursShort()}</p>
    </div>
  </div>
  <div class="container-wide footer__legal">${legalNote()}</div>
  <div class="container-wide footer__bottom">
    <p>${credit()}</p>
    ${legalLinks()}
  </div>
</footer>`;
}

const credit = () => `&copy; ${new Date().getFullYear()} ${esc(B.publicName).toUpperCase()} | Designed &amp; Powered by <a class="footer__credit" href="https://aireprokit.com/" target="_blank" rel="noopener">AireProKit</a>`;

function footerSlim() {
  return `<footer class="footer footer--slim">
  <div class="container-wide footer__legal">${legalNote()}</div>
  <div class="container-wide footer__bottom">
    <p>${credit()}<br>${showAddress() ? `${esc(B.address.streetAddress || '')}, ${esc(B.address.addressLocality)}, ${esc(B.address.addressRegion)} ${esc(B.address.postalCode || '')} · ` : ''}${phoneHtml()}</p>
    ${legalLinks()}
  </div>
</footer>`;
}

export function render(page) {
  const canonical = absUrl(page.path);
  const graph = [organizationSchema(), websiteSchema()];
  graph.push({
    '@type': page.pageType || 'WebPage',
    '@id': canonical + '#webpage',
    url: canonical,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': `${SITE}/#organization` },
    inLanguage: cfg.site.language,
    ...(page.crumbs ? { breadcrumb: { '@id': canonical + '#breadcrumb' } } : {}),
  });
  if (page.crumbs) graph.push({ ...breadcrumbSchema(page.crumbs), '@id': canonical + '#breadcrumb' });
  if (page.schema) graph.push(...page.schema);
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  const v = page.assetVersion;

  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : `<meta name="robots" content="index, follow, max-image-preview:large">\n<link rel="canonical" href="${canonical}">`}
${cfg.site.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.site.googleSiteVerification)}">` : ''}
<meta name="theme-color" content="#13241D">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(B.publicName)}">
<meta property="og:locale" content="${cfg.site.locale}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${OG_IMAGE()}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/fraunces-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/jakarta-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/styles.css?v=${v}">
<script type="application/ld+json">${ld}</script>
${cfg.analytics.plausibleDomain ? `<script defer data-domain="${esc(cfg.analytics.plausibleDomain)}" src="https://plausible.io/js/script.js"></script>` : ''}
</head>
<body class="${page.bodyClass || ''}">
${page.standalone ? headerSlim(page.bookHref) : header(page.path, page.overlay !== false)}
<main id="main" tabindex="-1">
${page.body}
</main>
${page.standalone ? footerSlim() : footer()}
<script src="/assets/js/main.js?v=${v}" defer></script>
</body>
</html>
`;
}
