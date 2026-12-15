(() => {
  'use strict';
  const header = document.querySelector('[data-header]');

  // Mobile navigation
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      if (open && header) document.documentElement.style.setProperty('--nav-top', `${Math.max(0, header.getBoundingClientRect().bottom)}px`);
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    window.matchMedia('(min-width: 1181px)').addEventListener('change', (e) => e.matches && setOpen(false));
  }

  // Header shadow on scroll
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Background videos: respect reduced motion and data-saver; play only while visible
  const videos = [...document.querySelectorAll('[data-hero-video]')];
  if (videos.length) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = navigator.connection && navigator.connection.saveData;
    const wide = window.matchMedia('(min-width: 768px)');
    const ok = () => !reduce.matches && !saveData && wide.matches;
    const load = (video) => {
      if (video.dataset.loaded) return;
      video.dataset.loaded = '1';
      [['webm', 'video/webm'], ['mp4', 'video/mp4']].forEach(([k, type]) => {
        if (video.dataset[k]) { const s = document.createElement('source'); s.src = video.dataset[k]; s.type = type; video.appendChild(s); }
      });
      video.load();
    };
    const play = (video) => { if (!ok()) { video.pause(); return; } load(video); const p = video.play(); if (p && p.catch) p.catch(() => {}); };
    videos.forEach((video) => video.addEventListener('playing', () => video.parentElement.classList.add('has-video')));
    if ('IntersectionObserver' in window) {
      const vo = new IntersectionObserver((entries) => entries.forEach((en) => (en.isIntersecting ? play(en.target) : en.target.pause())), { rootMargin: '200px 0px' });
      videos.forEach((v) => vo.observe(v));
      const refresh = () => videos.forEach((v) => { if (!ok()) v.pause(); });
      wide.addEventListener('change', refresh); reduce.addEventListener('change', refresh);
    } else videos.forEach(play);
  }

  // Table of contents highlighting
  const toc = document.querySelectorAll('.guide__toc a, .faq-page__nav a, .jump a');
  if (toc.length && 'IntersectionObserver' in window) {
    const map = new Map([...toc].map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          toc.forEach((a) => a.classList.remove('is-active'));
          map.get(en.target.id)?.classList.add('is-active');
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  // Reveal-on-scroll (progressive enhancement)
  const reveal = document.querySelectorAll('[data-reveal]');
  if (reveal.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-reveal');
    const ro = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
    reveal.forEach((el) => ro.observe(el));
  }

  // Contact form: prefill interest + accessible validation
  const form = document.querySelector('[data-form]');
  if (form) {
    const interest = new URLSearchParams(location.search).get('interest');
    const sel = form.querySelector('#interest');
    if (interest && sel && [...sel.options].some((o) => o.value === interest)) sel.value = interest;
    const errBox = form.querySelector('[data-form-error]');
    const btn = form.querySelector('button[type="submit"]');
    const label = btn.textContent;
    window.addEventListener('pageshow', () => { btn.disabled = false; btn.textContent = label; });
    form.addEventListener('submit', (e) => {
      if (form.hasAttribute('data-form-disabled')) {
        e.preventDefault();
        errBox.textContent = 'The online form isn’t connected yet. Please call us instead.';
        errBox.hidden = false;
        return;
      }
      const fields = [...form.querySelectorAll('input, select, textarea')].filter((f) => f.name && f.type !== 'hidden' && f.type !== 'radio' && !f.closest('.hp'));
      const invalid = fields.filter((f) => !f.checkValidity());
      fields.forEach((f) => f.setAttribute('aria-invalid', invalid.includes(f) ? 'true' : 'false'));
      if (invalid.length) {
        e.preventDefault();
        const names = invalid.map((f) => f.dataset.label || (form.querySelector(`label[for="${f.id}"]`)?.textContent || f.name).replace('*', '').trim());
        errBox.textContent = `Please check: ${names.join(', ')}.`;
        errBox.hidden = false;
        invalid[0].focus();
        return;
      }
      errBox.hidden = true;
      btn.disabled = true;
      btn.textContent = 'Sending…';
    });
  }

  // Clarity Session booking wizard (front end only — no payment processing)
  const wiz = document.querySelector('[data-wizard]');
  if (wiz) {
    const panels = [...wiz.querySelectorAll('[data-step]')];
    const tabs = [...wiz.querySelectorAll('[data-step-tab]')];
    const grid = wiz.querySelector('[data-cal-grid]');
    const monthEl = wiz.querySelector('[data-cal-month]');
    const slotsEl = wiz.querySelector('[data-slots]');
    const slotsH = wiz.querySelector('[data-slots-h]');
    const outDate = wiz.querySelector('[data-out-date]');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const first = new Date(today.getFullYear(), today.getMonth(), 1);
    const maxMonths = 2;
    let view = new Date(first);
    let picked = null;
    const fmtLong = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const openDays = (wiz.dataset.openDays || '1,2,3,4,5').split(',').map(Number);
    const isOpen = (d) => openDays.includes(d.getDay()) && d > today;
    const SLOTS = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'];

    const renderCal = () => {
      monthEl.textContent = view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      grid.innerHTML = '';
      const lead = (view.getDay() + 6) % 7;
      for (let i = 0; i < lead; i++) grid.appendChild(document.createElement('span'));
      const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      for (let n = 1; n <= days; n++) {
        const d = new Date(view.getFullYear(), view.getMonth(), n);
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'cal__day'; b.textContent = String(n);
        b.setAttribute('aria-label', fmtLong(d));
        if (!isOpen(d)) b.disabled = true;
        if (picked && d.getTime() === picked.getTime()) { b.classList.add('is-picked'); b.setAttribute('aria-pressed', 'true'); } else b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { picked = d; outDate.value = fmtLong(d); renderCal(); renderSlots(); });
        grid.appendChild(b);
      }
      wiz.querySelector('[data-cal-prev]').disabled = view <= first;
      wiz.querySelector('[data-cal-next]').disabled = (view.getFullYear() - first.getFullYear()) * 12 + view.getMonth() - first.getMonth() >= maxMonths;
    };
    const slotsUrl = wiz.dataset.slotsUrl || '';
    const slotsTz = wiz.dataset.slotsTz || 'America/New_York';
    const srcTz = wiz.dataset.slotsSrcTz || slotsTz;
    const [winFrom, winTo] = (wiz.dataset.slotsWindow || '00:00-23:59').split('-');
    const pad = (n) => String(n).padStart(2, '0');
    const tzOffset = (d, tz = slotsTz) => {
      try {
        const v = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' }).formatToParts(d).find((x) => x.type === 'timeZoneName').value;
        const m = v.match(/GMT([+-]\d{2}):?(\d{2})?/);
        return m ? `${m[1]}:${m[2] || '00'}` : '+00:00';
      } catch (e) { return '-05:00'; }
    };
    const offMin = (o) => { const m = o.match(/([+-])(\d{2}):(\d{2})/); return m ? (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +m[3]) : 0; };
    // The workflow returns clock times in srcTz; show them in the office's zone (e.g. 9:00 AM Central → 10:00 AM Eastern).
    const shiftTime = (t, mins) => {
      if (!mins) return t;
      const m = String(t).match(/(\d{1,2}):(\d{2})\s*([AP]M)/i); if (!m) return t;
      const v = (((+m[1] % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0)) * 60 + +m[2] + mins + 1440) % 1440;
      const h = Math.floor(v / 60);
      return `${h % 12 || 12}:${String(v % 60).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
    };
    const toMin = (t) => { const m = String(t).match(/(\d{1,2}):(\d{2})\s*([AP]M)/i); return m ? ((+m[1] % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0)) * 60 + +m[2] : 9999; };
    const note = (text) => { const p = document.createElement('p'); p.className = 'slots__note'; p.textContent = text; slotsEl.appendChild(p); };
    let srcOf = {}; // shown time -> time in srcTz, as returned by the slots webhook
    const drawSlots = (list) => {
      slotsEl.innerHTML = '';
      list.forEach((t) => {
        const l = document.createElement('label'); l.className = 'slot';
        const i = document.createElement('input'); i.type = 'radio'; i.name = 'requested_time'; i.value = t;
        const s = document.createElement('span'); s.textContent = t;
        l.append(i, s); slotsEl.appendChild(l);
      });
    };
    let slotsReq = 0;
    const renderSlots = async () => {
      slotsEl.innerHTML = '';
      if (!picked) return;
      slotsH.textContent = fmtLong(picked);
      if (!slotsUrl) { srcOf = {}; SLOTS.forEach((t) => { srcOf[t] = t; }); drawSlots(SLOTS); return; }
      const id = ++slotsReq;
      note('Checking available times…');
      slotsEl.setAttribute('aria-busy', 'true');
      const ymd = `${picked.getFullYear()}-${pad(picked.getMonth() + 1)}-${pad(picked.getDate())}`;
      const noon = new Date(`${ymd}T12:00:00Z`);
      const srcOff = tzOffset(noon, srcTz);
      const shift = offMin(tzOffset(noon)) - offMin(srcOff);
      try {
        const res = await fetch(slotsUrl, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ from_time: `${ymd}T${winFrom}:00${srcOff}`, to_time: `${ymd}T${winTo}:00${srcOff}`, timezone: srcTz }),
        });
        if (res.status === 429) { if (id !== slotsReq) return; slotsEl.removeAttribute('aria-busy'); slotsEl.innerHTML = ''; note('Too many requests. Please wait a minute and try again.'); return; }
        if (!res.ok) throw new Error(res.status);
        let data = await res.json();
        if (Array.isArray(data)) data = data[0] || {};
        const fresh = {}; (data.availableSlots || []).forEach((t) => { fresh[shiftTime(String(t), shift)] = String(t); });
        const list = [...new Set(Object.keys(fresh))].sort((a, b) => toMin(a) - toMin(b));
        if (id !== slotsReq) return;
        srcOf = fresh;
        slotsEl.removeAttribute('aria-busy');
        if (!list.length) { slotsEl.innerHTML = ''; note('No open times this day — please choose another day.'); return; }
        drawSlots(list);
      } catch (e) {
        if (id !== slotsReq) return;
        slotsEl.removeAttribute('aria-busy');
        slotsEl.innerHTML = '';
        const tel = document.querySelector('a[href^="tel:"]');
        note(`We couldn’t load open times right now. Please try again${tel ? ` or call ${tel.textContent.trim()}` : ''}.`);
      }
    };
    wiz.querySelector('[data-cal-prev]').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); renderCal(); });
    wiz.querySelector('[data-cal-next]').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); renderCal(); });
    renderCal();

    // Card payment (Stripe Elements) — only when the page is configured with a publishable key.
    const payKey = wiz.dataset.payKey || '';
    let stripe = null; let card = null;
    const cardErr = wiz.querySelector('[data-card-err]');
    const setCardErr = (m) => { if (cardErr) { cardErr.textContent = m || ''; cardErr.hidden = !m; } };
    const showCardErr = (m) => { setCardErr(m); wiz.querySelector('[data-card]')?.classList.add('is-invalid'); wiz.querySelector('[data-card]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); try { card && card.focus(); } catch (x) { /* ignore */ } };
    const initPay = () => {
      if (!payKey || card) return;
      if (!window.Stripe) { setTimeout(() => { if (!window.Stripe) setCardErr('The payment form is still loading. If it doesn’t appear, refresh the page or call us to book.'); else initPay(); }, 2500); return; }
      stripe = window.Stripe(payKey);
      const cs = getComputedStyle(document.body);
      card = stripe.elements().create('card', { hidePostalCode: false, style: { base: { fontSize: '16px', color: cs.color, fontFamily: '-apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', '::placeholder': { color: '#8A928D' } }, invalid: { color: '#B3261E' } } });
      card.mount(wiz.querySelector('[data-card]'));
      card.on('change', (ev) => { setCardErr(ev.error ? ev.error.message : ''); if (!ev.error) wiz.querySelector('[data-card]')?.classList.remove('is-invalid'); });
      setCardErr('');
    };
    if (payKey) { if (document.readyState === 'complete') initPay(); else window.addEventListener('load', initPay); }
    const slotStart = () => {
      const shown = wiz.querySelector('input[name="requested_time"]:checked')?.value || '';
      const src = srcOf[shown] || shown;
      const m = src.match(/(\d{1,2}):(\d{2})\s*([AP]M)/i);
      if (!picked || !m) return null;
      const h = (+m[1] % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0);
      const ymd = `${picked.getFullYear()}-${pad(picked.getMonth() + 1)}-${pad(picked.getDate())}`;
      const start = new Date(`${ymd}T${pad(h)}:${m[2]}:00${tzOffset(new Date(`${ymd}T12:00:00Z`), srcTz)}`);
      return isNaN(start) ? null : { start, shown };
    };
    const e164 = (v) => { const plus = v.trim().startsWith('+'); const d = v.replace(/\D/g, ''); return plus ? '+' + d : d.length === 10 ? '+1' + d : d ? '+' + d : ''; };
    const utm = () => { const q = new URLSearchParams(location.search); const o = { landing_url: location.href, referrer: document.referrer || '' }; ['utm_source', 'utm_medium', 'utm_campaign', 'fbclid'].forEach((k) => { if (q.get(k)) o[k] = q.get(k); }); return o; };

    let step = 1;
    const show = (n) => {
      step = n;
      panels.forEach((p) => { p.hidden = Number(p.dataset.step) !== n; });
      tabs.forEach((t) => { const k = Number(t.dataset.stepTab); t.classList.toggle('is-current', k === n); t.classList.toggle('is-done', k < n); });
      if (n === 3) { fillReview(); initPay(); }
      const top = wiz.getBoundingClientRect().top + window.scrollY - 120;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
      panels[n - 1].querySelector('legend')?.focus?.();
    };
    const err = (n, msg) => { const e = wiz.querySelector(`[data-err="${n}"]`); e.textContent = msg; e.hidden = !msg; if (msg) e.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    const validate = (n) => {
      if (n === 1) {
        const t = wiz.querySelector('input[name="requested_time"]:checked');
        if (!picked || !t) { err(1, !picked ? 'Please choose a day.' : 'Please choose a time.'); return false; }
        err(1, ''); return true;
      }
      const fields = [...panels[n - 1].querySelectorAll('input, textarea')].filter((f) => f.required);
      const bad = fields.filter((f) => !f.checkValidity());
      fields.forEach((f) => f.setAttribute('aria-invalid', bad.includes(f) ? 'true' : 'false'));
      if (bad.length) {
        err(n, 'Please check: ' + bad.map((f) => f.dataset.label || wiz.querySelector(`label[for="${f.id}"]`).textContent.replace('*', '').trim()).join(', ') + '.');
        bad[0].focus(); return false;
      }
      err(n, ''); return true;
    };
    const fillReview = () => {
      const v = (n) => wiz.querySelector(`[name="${n}"]`)?.value || '';
      const rows = [
        ['When', `${outDate.value} · ${wiz.querySelector('input[name="requested_time"]:checked')?.value || ''}`],
        ['Name', `${v('first_name')} ${v('last_name')}`],
        ['Email', v('email')], ['Phone', v('phone')], ['Topics', v('message')],
      ];
      const dl = wiz.querySelector('[data-review]'); dl.innerHTML = '';
      rows.forEach(([k, val]) => { const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = val; dl.append(dt, dd); });
    };
    wiz.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', () => { if (validate(step)) show(step + 1); }));
    wiz.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => show(step - 1)));
    panels.forEach((p) => p.querySelector('legend')?.setAttribute('tabindex', '-1'));
    wiz.addEventListener('submit', (e) => {
      if (!validate(3)) { e.preventDefault(); return; }
      if (wiz.hasAttribute('data-form-disabled')) {
        e.preventDefault();
        const off = wiz.querySelector('[data-wiz-off]'); off.hidden = false; off.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      if (!payKey) { const btn = wiz.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = 'Sending…'; return; }
      e.preventDefault();
      payAndBook().catch(() => {
        const btn = wiz.querySelector('[data-submit]'); btn.disabled = false; btn.textContent = btn.dataset.label || btn.textContent;
        const tel = document.querySelector('a[href^="tel:"]');
        err(3, `Something went wrong starting the payment. Please refresh the page and try again${tel ? `, or call ${tel.textContent.trim()}` : ''}.`);
      });
    });
    const payAndBook = async () => {
      const btn = wiz.querySelector('[data-submit]'); const label = btn.dataset.label || btn.textContent; btn.dataset.label = label;
      const v = (n) => (wiz.querySelector(`[name="${n}"]`)?.value || '').trim();
      const slot = slotStart();
      if (!slot) { show(1); err(1, 'Please choose a day and time again.'); return; }
      if (!stripe || !card) { try { initPay(); } catch (x) { /* shown below */ } err(3, 'The payment form is still loading — please wait a moment and try again. If the card field doesn’t appear, refresh the page.'); return; }
      err(3, ''); setCardErr('');
      btn.disabled = true; btn.textContent = 'Processing payment…';
      const fail = (msg) => { btn.disabled = false; btn.textContent = label; err(3, msg); };
      try {
        const pm = await stripe.createPaymentMethod({ type: 'card', card, billing_details: { name: `${v('first_name')} ${v('last_name')}`.trim(), email: v('email'), phone: v('phone') } });
        if (pm.error || !pm.paymentMethod) { btn.disabled = false; btn.textContent = label; showCardErr(pm.error?.message || 'Please check your card details.'); return; }
        const mins = Number(wiz.dataset.payMinutes) || 15;
        const body = {
          from_time: slot.start.toISOString(),
          to_time: new Date(slot.start.getTime() + mins * 60000).toISOString(),
          timezone: srcTz,
          site: wiz.dataset.business || '',
          customer_details: {
            first_name: v('first_name'), last_name: v('last_name'), email: v('email'), phone: e164(v('phone')),
            description: v('message'), selected_slot: `${outDate.value} ${slot.shown} (${slotsTz})`,
            amount: Number(wiz.dataset.payAmount) || 0, payment_method_id: pm.paymentMethod.id, payment_method: 'stripe_card',
          },
          attribution: { last_touch: utm() },
        };
        const res = await fetch(wiz.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        if (!res.ok && res.status !== 429) throw new Error('server'); // 429 = rate limited; its message is shown below
        let data = await res.json().catch(() => ({}));
        if (Array.isArray(data)) data = data[0] || {};
        if (data.success === true || data.confirmed === true || data.status === 'success') {
          panels.forEach((pp) => { pp.hidden = true; });
          wiz.querySelector('.wiz__steps').style.display = 'none';
          const done = wiz.querySelector('[data-wiz-done]');
          done.querySelector('[data-done-when]').textContent = `${outDate.value} at ${slot.shown} (${(wiz.querySelector('.wiz__hint')?.textContent.match(/in ([^.]+)\./) || [])[1] || slotsTz}).`;
          done.querySelector('[data-done-email]').textContent = v('email');
          done.hidden = false; done.focus(); done.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        const msg = String(data.message || '');
        if (data.error_code === 'SLOT_UNAVAILABLE' || /slot|booked|unavailable|taken/i.test(msg)) {
          btn.disabled = false; btn.textContent = label;
          show(1); renderSlots(); err(1, 'Sorry — that time was just taken. Your card wasn’t charged. Please pick another time.');
          return;
        }
        fail(msg ? (/charged/i.test(msg) ? msg : `${msg} Your card wasn’t charged.`) : 'We couldn’t complete your payment. Please check your card details or try another card.');
      } catch (ex) {
        const tel = document.querySelector('a[href^="tel:"]');
        fail(`We couldn’t complete your booking right now. Please try again${tel ? ` or call ${tel.textContent.trim()}` : ''}.`);
      }
    };
  }

  // Manage booking (/manage-booking/#t=<token>): view, reschedule or cancel through the n8n workflow.
  const mb = document.querySelector('[data-manage]');
  if (mb) {
    const $m = (s) => mb.querySelector(s);
    const url = mb.dataset.manageUrl;
    const openDays = (mb.dataset.openDays || '1,2,3,4,5').split(',').map(Number);
    const token = (new URLSearchParams(location.hash.slice(1)).get('t') || '').trim();
    const tel = document.querySelector('a[href^="tel:"]');
    const orCall = tel ? ` or call ${tel.textContent.trim()}` : '';
    const errEl = $m('[data-mb-err]');
    const setErr = (m) => { errEl.textContent = m || ''; errEl.hidden = !m; if (m) errEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    const parts = { view: $m('[data-mb-view]'), pick: $m('[data-mb-pick]'), cancel: $m('[data-mb-cancelbox]'), done: $m('[data-mb-done]') };
    // Move focus to the new heading only after the visitor acts (not on first load), for screen readers.
    const showPart = (k, focus = true) => {
      $m('[data-mb-loading]').hidden = true;
      Object.entries(parts).forEach(([n, el]) => { el.hidden = n !== k; });
      const h = parts[k].querySelector('h2');
      if (h && focus) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      if (focus) mb.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const fail = (m) => { $m('[data-mb-loading]').hidden = true; setErr(m); };
    const call = async (body) => {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, ...body }) });
      if (!r.ok && r.status !== 429) throw new Error('server'); // 429 = rate limited; shown via d.message
      let d = await r.json(); if (Array.isArray(d)) d = d[0] || {};
      return d || {};
    };
    let current = null;
    const whenText = (b) => `${b.date} at ${b.time} (${b.tz})`;
    const tz = mb.dataset.tz || 'America/Chicago';
    const part = (iso, opts) => { try { return new Intl.DateTimeFormat('en-US', { timeZone: tz, ...opts }).format(new Date(iso)); } catch (e) { return ''; } };
    const render = (d, focus = false) => {
      current = d;
      const b = d.booking;
      const set = (sel, v) => { $m(sel).textContent = v; };
      set('[data-mb-dow]', part(b.start, { weekday: 'short' }) || b.date.slice(0, 3));
      set('[data-mb-dnum]', part(b.start, { day: 'numeric' }));
      set('[data-mb-mon]', part(b.start, { month: 'short' }));
      set('[data-mb-time]', b.time);
      set('[data-mb-long]', b.date);
      const cancelled = b.status === 'Cancelled';
      const st = $m('[data-mb-status]'); st.textContent = cancelled ? 'Cancelled' : 'Confirmed'; st.classList.toggle('is-cancelled', cancelled);
      const note = d.message || (d.closes_label ? `You can reschedule or cancel online until ${d.closes_label}.` : '');
      set('[data-mb-note-text]', note); $m('[data-mb-note]').hidden = !note;
      $m('[data-mb-resched]').hidden = !d.can_reschedule;
      $m('[data-mb-cancel]').hidden = !d.can_cancel;
      $m('[data-mb-actions]').hidden = !d.can_reschedule && !d.can_cancel;
      set('[data-mb-current]', whenText(b));
      showPart('view', focus);
    };
    const load = async () => {
      if (!token) { fail(`This link is incomplete. Please use the “Cancel or reschedule” button in your confirmation email${orCall}.`); return; }
      try { const d = await call({ action: 'view' }); if (!d.ok || !d.booking) { fail(d.message || 'We couldn’t find this booking.'); return; } render(d); }
      catch (e) { fail(`We couldn’t load your booking right now. Please refresh the page${orCall}.`); }
    };

    const grid = $m('[data-cal-grid]'); const monthEl = $m('[data-cal-month]'); const slotsEl = $m('[data-slots]'); const slotsH = $m('[data-slots-h]');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const firstMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    let view = new Date(firstMonth); let picked = null; let req = 0;
    const pad = (n) => String(n).padStart(2, '0');
    const fmtLong = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const slotNote = (t) => { slotsEl.innerHTML = ''; const p = document.createElement('p'); p.className = 'slots__note'; p.textContent = t; slotsEl.appendChild(p); };
    const renderCal = () => {
      monthEl.textContent = view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      grid.innerHTML = '';
      for (let i = 0; i < (view.getDay() + 6) % 7; i++) grid.appendChild(document.createElement('span'));
      const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      for (let n = 1; n <= days; n++) {
        const d = new Date(view.getFullYear(), view.getMonth(), n);
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'cal__day'; b.textContent = String(n); b.setAttribute('aria-label', fmtLong(d));
        if (!(openDays.includes(d.getDay()) && d >= today)) b.disabled = true;
        const on = picked && d.getTime() === picked.getTime();
        b.classList.toggle('is-picked', !!on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.addEventListener('click', () => { picked = d; setErr(''); renderCal(); renderSlots(); });
        grid.appendChild(b);
      }
      $m('[data-cal-prev]').disabled = view <= firstMonth;
      $m('[data-cal-next]').disabled = (view.getFullYear() - firstMonth.getFullYear()) * 12 + view.getMonth() - firstMonth.getMonth() >= 2;
    };
    const renderSlots = async () => {
      if (!picked) return;
      slotsH.textContent = fmtLong(picked);
      const id = ++req;
      slotNote('Checking available times…');
      const ymd = `${picked.getFullYear()}-${pad(picked.getMonth() + 1)}-${pad(picked.getDate())}`;
      try {
        const d = await call({ action: 'slots', from_time: `${ymd}T12:00:00Z` });
        if (id !== req) return;
        if (!d.ok) { slotNote(d.message || 'Times aren’t available right now.'); return; }
        if (!d.slots || !d.slots.length) { slotNote('No open times this day — please choose another day.'); return; }
        slotsEl.innerHTML = '';
        d.slots.forEach((s) => {
          const l = document.createElement('label'); l.className = 'slot';
          const i = document.createElement('input'); i.type = 'radio'; i.name = 'new_time'; i.value = s.start;
          const t = document.createElement('span'); t.textContent = s.label;
          l.append(i, t); slotsEl.appendChild(l);
        });
      } catch (e) { if (id === req) slotNote(`We couldn’t load open times right now. Please try again${orCall}.`); }
    };
    $m('[data-cal-prev]').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); renderCal(); });
    $m('[data-cal-next]').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); renderCal(); });

    const busy = (btn, on, txt) => { if (on) { btn.dataset.label = btn.textContent; btn.textContent = txt; } else if (btn.dataset.label) btn.textContent = btn.dataset.label; btn.disabled = on; };
    const done = (h, p, more) => {
      $m('[data-mb-done-h]').textContent = h; $m('[data-mb-done-p]').textContent = p;
      const m = $m('[data-mb-done-more]'); m.textContent = '';
      if (more) m.append(...more);
      showPart('done'); parts.done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const openPicker = () => { setErr(''); picked = null; slotsEl.innerHTML = ''; slotsH.textContent = 'Choose a day to see times'; renderCal(); showPart('pick'); };
    $m('[data-mb-resched]').addEventListener('click', openPicker);
    $m('[data-mb-switch]').addEventListener('click', openPicker);
    $m('[data-mb-cancel]').addEventListener('click', () => { setErr(''); $m('[data-mb-cancel-when]').textContent = `Your session on ${whenText(current.booking)} will be cancelled and the time released.`; showPart('cancel'); });
    mb.querySelectorAll('[data-mb-back]').forEach((b) => b.addEventListener('click', () => { setErr(''); showPart('view'); }));
    $m('[data-mb-confirm]').addEventListener('click', async (e) => {
      const btn = e.currentTarget; const sel = slotsEl.querySelector('input:checked');
      if (!picked || !sel) { setErr(!picked ? 'Please choose a day.' : 'Please choose a time.'); return; }
      setErr(''); busy(btn, true, 'Saving…');
      try {
        const d = await call({ action: 'reschedule', start_time: sel.value });
        busy(btn, false);
        if (d.ok && d.booking) { done('Your session has been moved.', `New time: ${whenText(d.booking)}.`, ['We’ve emailed you the updated details.']); return; }
        setErr(d.message || 'We couldn’t change your booking.');
        if (d.code === 'SLOT_TAKEN') renderSlots();
      } catch (x) { busy(btn, false); setErr(`We couldn’t change your booking right now. Please try again${orCall}.`); }
    });
    $m('[data-mb-cancel-go]').addEventListener('click', async (e) => {
      const btn = e.currentTarget; setErr(''); busy(btn, true, 'Cancelling…');
      try {
        const d = await call({ action: 'cancel', reason: ($m('[data-mb-reason]').value || '').trim() });
        busy(btn, false);
        if (d.ok) {
          const a = document.createElement('a'); a.href = '/clarity-session/#book'; a.textContent = 'Book a new time';
          done('Your session has been cancelled.', `${whenText(current.booking)} is no longer booked.`, [d.already ? '' : 'We’ve emailed you a confirmation. ', a, ' whenever you’re ready.']);
          return;
        }
        setErr(d.message || 'We couldn’t cancel your booking.');
      } catch (x) { busy(btn, false); setErr(`We couldn’t cancel your booking right now. Please try again${orCall}.`); }
    });
    window.addEventListener('hashchange', () => location.reload());
    load();
  }
})();
