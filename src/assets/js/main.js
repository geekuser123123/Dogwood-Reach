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
    const weekdayOpen = (d) => { const w = d.getDay(); return w > 0 && w < 6 && d > today; };
    // Live availability: one lookup per month; only days with real openings are enabled.
    const months = {}; // 'YYYY-MM' -> { state: 'loading' | 'live' | 'legacy', days: { 'YYYY-MM-DD': [times] } }
    const mKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const dKey = (d) => `${mKey(d)}-${String(d.getDate()).padStart(2, '0')}`;
    const isOpen = (d) => {
      const m = months[mKey(d)];
      if (!m || m.state === 'legacy') return weekdayOpen(d);
      if (m.state === 'loading') return false;
      return d > today && (m.days[dKey(d)] || []).length > 0;
    };
    const SLOTS = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'];

    const renderCal = () => {
      monthEl.textContent = view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      grid.innerHTML = '';
      const vm = slotsUrl ? months[mKey(view)] : null;
      if (slotsUrl && !vm) loadMonth(new Date(view));
      grid.classList.toggle('is-loading', !!(vm && vm.state === 'loading') || (slotsUrl && !vm));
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
    const pad = (n) => String(n).padStart(2, '0');
    const tzOffset = (d) => {
      try {
        const v = new Intl.DateTimeFormat('en-US', { timeZone: slotsTz, timeZoneName: 'longOffset' }).formatToParts(d).find((x) => x.type === 'timeZoneName').value;
        const m = v.match(/GMT([+-]\d{2}):?(\d{2})?/);
        return m ? `${m[1]}:${m[2] || '00'}` : '+00:00';
      } catch (e) { return '-05:00'; }
    };
    const toMin = (t) => { const m = String(t).match(/(\d{1,2}):(\d{2})\s*([AP]M)/i); return m ? ((+m[1] % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0)) * 60 + +m[2] : 9999; };
    const note = (text) => { const p = document.createElement('p'); p.className = 'slots__note'; p.textContent = text; slotsEl.appendChild(p); };
    const drawSlots = (list) => {
      slotsEl.innerHTML = '';
      list.forEach((t) => {
        const l = document.createElement('label'); l.className = 'slot';
        const i = document.createElement('input'); i.type = 'radio'; i.name = 'requested_time'; i.value = t;
        const s = document.createElement('span'); s.textContent = t;
        l.append(i, s); slotsEl.appendChild(l);
      });
    };
    const sortTimes = (arr) => [...new Set((arr || []).map(String))].sort((a, b) => toMin(a) - toMin(b));
    const postSlots = async (body) => {
      const res = await fetch(slotsUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      return Array.isArray(data) ? (data[0] || {}) : data;
    };
    const ymdOf = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
    const loadMonth = async (v) => {
      const key = mKey(v);
      if (months[key]) return;
      months[key] = { state: 'loading', days: {} };
      const y = v.getFullYear(); const m = v.getMonth();
      const last = new Date(y, m + 1, 0).getDate();
      // Two half-month lookups keep each request well inside the calendar API's date-range limit.
      const parts = [[1, 15], [16, last]].map(([a, b]) => {
        const fromD = ymdOf(y, m, a); const toD = ymdOf(y, m, b);
        return postSlots({ from_time: `${fromD}T00:00:00${tzOffset(new Date(`${fromD}T12:00:00Z`))}`, to_time: `${toD}T23:59:59${tzOffset(new Date(`${toD}T12:00:00Z`))}`, month: key, timezone: slotsTz });
      });
      try {
        const results = await Promise.all(parts);
        if (results.every((r) => r && r.slotsByDate && typeof r.slotsByDate === 'object')) {
          const days = {};
          results.forEach((r) => Object.entries(r.slotsByDate).forEach(([day, list]) => { if (day.startsWith(key)) days[day] = sortTimes([...(days[day] || []), ...list]); }));
          months[key] = { state: 'live', days };
        } else months[key] = { state: 'legacy', days: {} }; // webhook doesn't send per-day data yet
      } catch (e) { months[key] = { state: 'legacy', days: {} }; }
      if (mKey(view) === key) {
        if (picked && mKey(picked) === key && !isOpen(picked)) { picked = null; outDate.value = ''; slotsEl.innerHTML = ''; slotsH.textContent = 'Choose a day to see times'; }
        renderCal();
        if (picked && mKey(picked) === key) renderSlots();
      }
    };
    let slotsReq = 0;
    const renderSlots = async () => {
      slotsEl.innerHTML = '';
      if (!picked) return;
      slotsH.textContent = fmtLong(picked);
      if (!slotsUrl) { drawSlots(SLOTS); return; }
      const cached = months[mKey(picked)];
      if (cached && cached.state === 'live') {
        const list = cached.days[dKey(picked)] || [];
        if (!list.length) { note('No open times this day — please choose another day.'); return; }
        drawSlots(list); return;
      }
      const id = ++slotsReq;
      note('Checking available times…');
      slotsEl.setAttribute('aria-busy', 'true');
      const ymd = `${picked.getFullYear()}-${pad(picked.getMonth() + 1)}-${pad(picked.getDate())}`;
      const off = tzOffset(new Date(`${ymd}T12:00:00Z`));
      try {
        const res = await fetch(slotsUrl, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ from_time: `${ymd}T00:00:00${off}`, to_time: `${ymd}T23:59:59${off}`, date: ymd, timezone: slotsTz }),
        });
        if (!res.ok) throw new Error(res.status);
        let data = await res.json();
        if (Array.isArray(data)) data = data[0] || {};
        const list = sortTimes(data.slotsByDate && data.slotsByDate[ymd] ? data.slotsByDate[ymd] : data.availableSlots);
        if (id !== slotsReq) return;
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

    let step = 1;
    const show = (n) => {
      step = n;
      panels.forEach((p) => { p.hidden = Number(p.dataset.step) !== n; });
      tabs.forEach((t) => { const k = Number(t.dataset.stepTab); t.classList.toggle('is-current', k === n); t.classList.toggle('is-done', k < n); });
      if (n === 3) fillReview();
      const top = wiz.getBoundingClientRect().top + window.scrollY - 120;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
      panels[n - 1].querySelector('legend')?.focus?.();
    };
    const err = (n, msg) => { const e = wiz.querySelector(`[data-err="${n}"]`); e.textContent = msg; e.hidden = !msg; };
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
      const btn = wiz.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = 'Sending…';
    });
  }
})();
