/**
 * Dogwood Reach UI building blocks for the multi-page site.
 * Every block renders plain, accessible HTML; motion and video are progressive enhancements.
 */
import { cfg, B, esc, icon, mediaImg, phoneHref } from './lib.mjs';

/** Background video (sources attached by JS on larger screens only) + poster. */
export function bgVideo(key) {
  const v = cfg.media.videos?.[key];
  if (!v) return '';
  return `<img class="vhero__poster" src="${esc(v.poster)}" alt="" width="1280" height="720" fetchpriority="high" decoding="async">
  <video class="vhero__video" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-hero-video data-webm="${esc(v.webm)}" data-mp4="${esc(v.mp4)}"></video>`;
}

const crumbsHtml = (crumbs) =>
  crumbs
    ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs
        .map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${c.path}">${esc(c.name)}</a></li>`))
        .join('')}</ol></nav>`
    : '';

/**
 * Full-bleed hero with a background video or image.
 * size: 'full' (home), 'tall' (key pages), 'mid' (inner pages)
 */
export function vhero({ video, image, kicker, title, lead, actions = '', aside = '', crumbs, size = 'tall', id = 'hero-h', align = 'left' }) {
  return `<section class="vhero vhero--${size} vhero--${align}${aside ? ' vhero--has-aside' : ''}" aria-labelledby="${id}">
  <div class="container vhero__grid">
    <div class="vhero__copy">
      ${crumbsHtml(crumbs)}
      ${kicker ? `<p class="tag">${kicker}</p>` : ''}
      <h1 id="${id}">${title}</h1>
      ${lead ? `<p class="vhero__lead">${lead}</p>` : ''}
      ${actions ? `<div class="btn-row">${actions}</div>` : ''}
    </div>
    <div class="vhero__media">
      <div class="vhero__bg" aria-hidden="true">${video ? bgVideo(video) : image ? mediaImg(image, { cls: 'vhero__img', eager: true, decorative: true }) : ''}</div>
      <svg class="vhero__sprig" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g fill="currentColor"><path d="M32 32C27 29 25 22 28.5 18.5L30.6 20 32 17.8 33.4 20 35.5 18.5C39 22 37 29 32 32Z"/><path d="M32 32C27 29 25 22 28.5 18.5L30.6 20 32 17.8 33.4 20 35.5 18.5C39 22 37 29 32 32Z" transform="rotate(90 32 32)"/><path d="M32 32C27 29 25 22 28.5 18.5L30.6 20 32 17.8 33.4 20 35.5 18.5C39 22 37 29 32 32Z" transform="rotate(180 32 32)"/><path d="M32 32C27 29 25 22 28.5 18.5L30.6 20 32 17.8 33.4 20 35.5 18.5C39 22 37 29 32 32Z" transform="rotate(270 32 32)"/></g><circle cx="32" cy="32" r="3" fill="#4A6B3A"/></svg>
      ${aside ? `<div class="vhero__aside">${aside}</div>` : ''}
    </div>
  </div>
</section>`;
}

/** Section heading block. */
export const head = ({ kicker, title, text = '', id, center = false, light = false, split = false }) =>
  `<div class="shead${center ? ' shead--center' : ''}${split ? ' shead--split' : ''}${light ? ' shead--light' : ''}">
    <div>${kicker ? `<p class="eyebrow">${kicker}</p>` : ''}<h2 id="${id}">${title}</h2></div>
    ${text ? `<p class="shead__text">${text}</p>` : ''}
  </div>`;

/** Full-width section with a background photo and glass cards on top. */
export function photoBand({ image, id, kicker, title, text, cards = [], footer = '' }) {
  return `<section class="pband" aria-labelledby="${id}">
  <div class="container-wide pband__inner">
    <figure class="pband__media" aria-hidden="true">${mediaImg(image, { cls: 'pband__img', decorative: true })}</figure>
    <div class="pband__body">
      ${head({ kicker, title, text, id })}
      <div class="glass-grid glass-grid--${Math.min(cards.length, 4)}">
        ${cards.map((c, i) => `<article class="glass-card">${c.icon ? icon(c.icon, 'glass-card__icon') : ''}<span class="glass-card__n">${c.n || String(i + 1).padStart(2, '0')}</span><h3>${c.title}</h3><p>${c.text}</p>${c.link ? `<a class="glass-card__go" href="${c.link.href}">${c.link.text} ${icon('arrow')}</a>` : ''}</article>`).join('')}
      </div>
      ${footer}
    </div>
  </div>
</section>`;
}

/** Big closing call-to-action with a background image or video. */
export function finale({ image = 'dusk', video, kicker = 'Atlanta, Georgia', title, text, primary, secondary }) {
  const p = primary || { href: '/clarity-session/', text: `Book a ${cfg.session.name}` };
  return `<section class="finale" aria-labelledby="finale-h">
  <div class="container">
    <div class="finale__panel">
      <div class="finale__copy">
        <p class="tag tag--dark">${kicker}</p>
        <h2 id="finale-h">${title}</h2>
        <p>${text}</p>
        <div class="btn-row">
          <a class="btn btn--mango btn--lg" href="${p.href}">${p.text}</a>
          ${secondary ? `<a class="btn btn--outline-light btn--lg" href="${secondary.href}">${secondary.text}</a>` : B.phone ? `<a class="btn btn--outline-light btn--lg" href="${phoneHref()}">${icon('phone')} ${esc(B.phone)}</a>` : ''}
        </div>
      </div>
      <div class="finale__bg" aria-hidden="true">${video ? bgVideo(video) : mediaImg(image, { cls: 'finale__img', decorative: true })}</div>
    </div>
  </div>
</section>`;
}

/** Scrolling ribbon of short phrases (decorative; duplicated text hidden from AT). */
export const ribbon = (items) => {
  const row = items.map((t) => `<span>${t}</span>`).join('<i aria-hidden="true">✦</i>');
  return `<div class="ribbon"><div class="ribbon__track"><p class="ribbon__row">${row}<i aria-hidden="true">✦</i></p><p class="ribbon__row" aria-hidden="true">${row}<i aria-hidden="true">✦</i></p></div></div>`;
};

/** Inline "notice" used on education pages. */
export const note = (html) => `<p class="note">${icon('shield', 'note__icon')}<span>${html}</span></p>`;

export const IRS = {
  one: '<a href="https://www.irs.gov/retirement-plans/one-participant-401k-plans" rel="noopener" target="_blank">IRS — One-Participant 401(k) Plans</a>',
  pt: '<a href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-prohibited-transactions" rel="noopener" target="_blank">IRS — Prohibited Transactions</a>',
  ira: '<a href="https://www.irs.gov/retirement-plans/individual-retirement-arrangements-iras" rel="noopener" target="_blank">IRS — Individual Retirement Arrangements</a>',
  ez: '<a href="https://www.irs.gov/retirement-plans/form-5500-ez-filing-requirements" rel="noopener" target="_blank">IRS — Form 5500-EZ Filing Requirements</a>',
};
