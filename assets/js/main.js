/* ==========================================================================
   MAIN — interactions & animations: smooth scroll, navbar, theme, typing,
   scroll reveal, counters, cursor effects, project filters + pop-up, contact.
   ========================================================================== */
(function () {
  'use strict';

  const P = window.PORTFOLIO || {};
  const UI = window.PortfolioUI;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------
     1. Smooth scrolling (Lenis, with native fallback)
     ------------------------------------------------------------------ */
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  let scrollLocks = 0;
  function lockScroll(on) {
    scrollLocks = Math.max(0, scrollLocks + (on ? 1 : -1));
    const locked = scrollLocks > 0;
    if (lenis) { locked ? lenis.stop() : lenis.start(); }
    body.style.overflow = locked ? 'hidden' : '';
  }

  function scrollToTop(immediate) {
    if (lenis) lenis.scrollTo(0, { immediate: !!immediate, duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: immediate || reduceMotion ? 'auto' : 'smooth' });
  }

  // Links like #about open that section as its own page; "#" just scrolls to top
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    e.preventDefault();
    closeMenu();
    if (hash === '#') scrollToTop();
    else navigate(hash.slice(1));
  });

  /* ------------------------------------------------------------------
     2. Preloader → hero entrance
     ------------------------------------------------------------------ */
  let loaded = false;
  function finishLoading() {
    if (loaded) return;
    loaded = true;
    body.classList.add('is-loaded');
    const pre = $('#preloader');
    if (pre) {
      pre.classList.add('is-hidden');
      setTimeout(() => pre.remove(), 900);
    }
    setTimeout(playTerminal, 900);
  }

  /* Terminal on the home page: hide lines now, type them out after load */
  const termBody = $('.term-body');
  const termRows = termBody && !reduceMotion ? Array.from(termBody.children) : [];
  termRows.forEach(r => r.classList.add('term-hidden'));
  $$('.term-text', termBody || document).forEach(t => { if (termRows.length) t.textContent = ''; });

  function playTerminal() {
    let i = 0;
    (function next() {
      if (i >= termRows.length) return;
      const row = termRows[i++];
      row.classList.remove('term-hidden');
      const t = $('.term-text', row);
      if (!t) { setTimeout(next, 380); return; }
      const full = t.dataset.text || '';
      let c = 0;
      (function type() {
        t.textContent = full.slice(0, ++c);
        if (c < full.length) setTimeout(type, 55 + Math.random() * 45);
        else setTimeout(next, 280);
      })();
    })();
  }
  if (document.readyState === 'complete') setTimeout(finishLoading, 200);
  else window.addEventListener('load', () => setTimeout(finishLoading, reduceMotion ? 0 : 350));
  setTimeout(finishLoading, 2500); // never hold the page back for long

  /* ------------------------------------------------------------------
     3. Theme toggle (with circular reveal where supported)
     ------------------------------------------------------------------ */
  const themeBtn = $('#themeToggle');
  const metaTheme = $('meta[name="theme-color"]');
  function syncMeta() {
    if (metaTheme) metaTheme.setAttribute('content', root.getAttribute('data-theme') === 'light' ? '#f6f6f3' : '#06070d');
  }
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (err) { /* storage blocked */ }
    syncMeta();
  }
  syncMeta();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (!document.startViewTransition || reduceMotion) { setTheme(next); return; }
      const r = themeBtn.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const transition = document.startViewTransition(() => setTheme(next));
      transition.ready.then(() => {
        root.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    });
  }

  /* ------------------------------------------------------------------
     4. Mobile menu
     ------------------------------------------------------------------ */
  const nav = $('#nav');
  const burger = $('#navBurger');
  const menu = $('#mobileMenu');
  let menuOpen = false;

  function setMenu(open) {
    if (!menu || !burger || open === menuOpen) return;
    menuOpen = open;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menu.inert = !open;
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.remove('is-hidden');
    lockScroll(open);
  }
  function closeMenu() { setMenu(false); }
  if (burger) burger.addEventListener('click', () => setMenu(!menuOpen));
  window.addEventListener('resize', () => { if (window.innerWidth > 960) closeMenu(); });

  /* ------------------------------------------------------------------
     5. Scroll-driven UI: progress bar, navbar, active link, timeline
     ------------------------------------------------------------------ */
  const progressBar = $('#scrollProgress');
  const backTop = $('#backToTop');
  const backRing = backTop ? $('.ring circle', backTop) : null;
  const RING = 150.8;
  const navLinks = $$('#navLinks .nav-link');
  const indicator = $('#navIndicator');
  const timeline = $('#experienceList');
  const timelineBar = $('#timelineProgress');
  const timelineItems = $$('.timeline-item');
  let lastY = window.scrollY;
  let ticking = false;

  function moveIndicator() {
    const active = navLinks.find(l => l.classList.contains('is-active'));
    if (!indicator) return;
    if (!active) { indicator.style.opacity = '0'; return; }
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    indicator.style.opacity = '1';
  }

  function setActive(id) {
    navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + id));
    $$('#mobileLinks .mobile-link').forEach(l => {
      const on = l.getAttribute('href') === '#' + id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
    moveIndicator();
  }

  function update() {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    const progress = max > 0 ? Math.min(1, y / max) : 0;

    if (progressBar) progressBar.style.transform = 'scaleX(' + progress + ')';
    if (backTop) backTop.classList.toggle('is-visible', y > 700);
    if (backRing) backRing.style.strokeDashoffset = String(RING * (1 - progress));

    nav.classList.toggle('is-scrolled', y > 30);
    if (!menuOpen && Math.abs(y - lastY) > 6) {
      nav.classList.toggle('is-hidden', y > lastY && y > 500);
      lastY = y;
    }

    // Experience timeline fill
    if (timeline && timelineBar) {
      const r = timeline.getBoundingClientRect();
      const fill = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      timelineBar.style.transform = 'scaleY(' + fill + ')';
      timelineItems.forEach(item => {
        item.classList.toggle('is-passed', item.getBoundingClientRect().top + 40 < vh * 0.6);
      });
    }
  }

  function requestUpdate() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', () => { moveIndicator(); requestUpdate(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

  /* ------------------------------------------------------------------
     5b. Pages: show one section at a time (#about, #projects, …)
     ------------------------------------------------------------------ */
  const pages = $$('main > section[id]');
  const pageIds = pages.map(s => s.id);
  let currentPage = null;
  const DEFAULT_PAGE = 'about';   // page shown first when the site is opened without a #link

  function showPage(id) {
    if (!pageIds.includes(id)) id = DEFAULT_PAGE;
    if (id === currentPage) { scrollToTop(); return; }
    currentPage = id;
    pages.forEach(s => s.classList.toggle('is-active', s.id === id));
    scrollToTop(true);
    nav.classList.remove('is-hidden');
    setActive(id);
    if (lenis) lenis.resize();
    requestUpdate();
  }

  function navigate(id) {
    if (!pageIds.includes(id)) id = DEFAULT_PAGE;
    if (id !== currentPage) history.pushState(null, '', '#' + id);
    showPage(id);
  }

  window.addEventListener('popstate', () => showPage(location.hash.slice(1)));
  showPage(location.hash.slice(1));
  update();

  /* ------------------------------------------------------------------
     7. Scroll reveal + number counters
     ------------------------------------------------------------------ */
  const hasIO = 'IntersectionObserver' in window;

  const revealIO = hasIO ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      revealIO.unobserve(el);
      el.classList.add('is-visible');
      // Remove the reveal class afterwards so hover effects stay snappy
      const delay = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
      setTimeout(() => el.classList.remove('reveal', 'is-visible'), 1000 + delay * 1000);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }) : null;

  function observeReveals(scope) {
    $$('.reveal', scope).forEach(el => { if (revealIO) revealIO.observe(el); else el.classList.remove('reveal'); });
  }

  function animateCount(el) {
    const target = parseFloat(el.dataset.count) || 0;
    if (reduceMotion || target === 0) { el.textContent = target; return; }
    const duration = 1600;
    const start = performance.now();
    el.textContent = '0';
    (function step(now) {
      const t = Math.min(1, (now - start) / duration);
      el.textContent = Math.round(target * (1 - Math.pow(1 - t, 4)));
      if (t < 1) requestAnimationFrame(step);
    })(start);
  }

  const countIO = hasIO ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      countIO.unobserve(entry.target);
      animateCount(entry.target);
    });
  }, { threshold: 0.6 }) : null;
  if (countIO) $$('[data-count]').forEach(el => countIO.observe(el));

  /* ------------------------------------------------------------------
     8. Pointer effects (desktop only): cursor glow, card spotlight,
        magnetic buttons, hero photo tilt
     ------------------------------------------------------------------ */
  function initPointerEffects() {
    if (!finePointer || reduceMotion) return;

    const glow = $('#cursorGlow');
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy, glowRunning = false;
    function glowLoop() {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      if (glow) glow.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)';
      if (Math.abs(tx - gx) > 0.2 || Math.abs(ty - gy) > 0.2) requestAnimationFrame(glowLoop);
      else glowRunning = false;
    }

    window.addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      body.classList.add('has-cursor');
      if (!glowRunning) { glowRunning = true; requestAnimationFrame(glowLoop); }

      const card = e.target.closest && e.target.closest('.spotlight');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }
    }, { passive: true });
    document.addEventListener('mouseleave', () => body.classList.remove('has-cursor'));

    $$('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = 'translate(' + (x * 0.2) + 'px,' + (y * 0.28) + 'px)';
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }
  initPointerEffects();

  /* ------------------------------------------------------------------
     9. Projects: filters, show more, details pop-up
     ------------------------------------------------------------------ */
  const grid = $('#projectsGrid');
  const filtersEl = $('#projectFilters');
  const moreBtn = $('#projectsMore');
  const countEl = $('#projectCount');
  const projects = Array.isArray(P.projects) ? P.projects : [];
  const pageSize = (P.settings && P.settings.projectsPerPage) || 6;
  const state = { filter: 'all', expanded: false };

  function filteredProjects() {
    return state.filter === 'all' ? projects : projects.filter(p => (p.category || []).includes(state.filter));
  }

  function renderFilters() {
    if (!filtersEl || !UI) return;
    filtersEl.innerHTML = UI.categories().map(c =>
      '<button type="button" class="filter-btn' + (c.id === state.filter ? ' is-active' : '') + '" data-filter="' + c.id + '" aria-pressed="' + (c.id === state.filter) + '">' +
        c.label + '<span class="count">' + c.count + '</span>' +
      '</button>'
    ).join('');
  }

  function renderGrid(firstRender) {
    if (!grid || !UI) return;
    const all = filteredProjects();
    const shown = state.expanded ? all : all.slice(0, pageSize);
    grid.innerHTML = shown.length
      ? shown.map((p, i) => UI.projectCard(p, i, firstRender ? 'reveal' : 'card-in')).join('')
      : '<p class="projects-empty">No projects in this category yet.</p>';
    if (firstRender) observeReveals(grid);
    if (countEl) countEl.textContent = all.length + (all.length === 1 ? ' project' : ' projects');
    if (moreBtn) {
      moreBtn.hidden = all.length <= pageSize;
      const label = $('.label', moreBtn);
      if (label) label.textContent = state.expanded ? 'Show less' : 'Show all ' + all.length + ' projects';
    }
  }

  if (filtersEl) {
    filtersEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn || btn.dataset.filter === state.filter) return;
      state.filter = btn.dataset.filter;
      state.expanded = false;
      $$('.filter-btn', filtersEl).forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      grid.classList.add('is-switching');
      setTimeout(() => { renderGrid(false); grid.classList.remove('is-switching'); }, reduceMotion ? 0 : 220);
    });
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      state.expanded = !state.expanded;
      renderGrid(false);
      if (!state.expanded) scrollToTop();
    });
  }

  // Pop-up
  const modal = $('#projectModal');
  const modalContent = $('#modalContent');
  let lastFocus = null;

  function openProject(id) {
    const p = projects.find(x => x.id === id);
    if (!p || !modal || !UI) return;
    lastFocus = document.activeElement;
    modalContent.innerHTML = UI.projectModal(p);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modal.inert = false;
    $('.modal-dialog', modal).scrollTop = 0;
    lockScroll(true);
    setTimeout(() => { const c = $('.modal-close', modal); if (c) c.focus({ preventScroll: true }); }, 60);
  }

  function closeProject() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modal.inert = true;
    lockScroll(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  if (grid) {
    grid.addEventListener('click', e => {
      if (e.target.closest('a')) return; // let external links work normally
      const card = e.target.closest('[data-project]');
      if (card) openProject(card.dataset.project);
    });
  }
  if (modal) {
    modal.inert = true;
    modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeProject(); });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeProject(); closeMenu(); }
  });

  renderFilters();
  renderGrid(true);

  /* ------------------------------------------------------------------
     10. Contact: copy email, AJAX form, toast
     ------------------------------------------------------------------ */
  const toastEl = $('#toast');
  let toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    $('.toast-text', toastEl).textContent = message;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3200);
  }

  const copyBtn = $('#copyEmail');
  if (copyBtn && P.profile && P.profile.email) {
    copyBtn.addEventListener('click', async () => {
      const email = P.profile.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand('copy'); } catch (e2) { /* ignore */ }
        tmp.remove();
      }
      toast('Email copied to clipboard');
    });
  }

  const form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', async e => {
      if (!form.dataset.ajax || !window.fetch) return; // normal form submit
      e.preventDefault();
      const btn = $('button[type="submit"]', form);
      const label = btn ? $('.label', btn) : null;
      if (btn) btn.disabled = true;
      if (label) label.textContent = 'Sending…';
      try {
        const res = await fetch(form.dataset.ajax, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form)))
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || String(data.success) === 'false') throw new Error('Send failed');
        form.reset();
        toast('Thanks! Your message has been sent.');
      } catch (err) {
        form.submit(); // fall back to a regular form post
      } finally {
        if (btn) btn.disabled = false;
        if (label) label.textContent = 'Send message';
      }
    });
  }

  /* ------------------------------------------------------------------
     Start reveals last, after every section has been rendered
     ------------------------------------------------------------------ */
  observeReveals(document);
})();
