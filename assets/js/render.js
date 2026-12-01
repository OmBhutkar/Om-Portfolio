/* ==========================================================================
   RENDER — builds every section from the data files in assets/js/data/.
   You normally don't need to edit this file: change the data files instead.
   ========================================================================== */
(function () {
  'use strict';

  const P = window.PORTFOLIO || {};
  // Projects marked `hidden: true` stay in the data file but are left out everywhere on the site
  // (cards, filter counts, pop-up, "Projects built" stat). main.js reads this filtered list too.
  if (Array.isArray(P.projects)) P.projects = P.projects.filter(p => !p.hidden);
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Icons (inline SVG, 24×24) ---------- */
  const ICONS = {
    arrowRight: '<path d="M5 12h14M13 5l7 7-7 7"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    arrowDown: '<path d="M12 5v14M5 13l7 7 7-7"/>',
    arrowUp: '<path d="M12 19V5M5 11l7-7 7 7"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 17v4M17 19h4"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    code360: '<circle cx="12" cy="12" r="10"/><path d="m9.5 8.5-3.5 3.5 3.5 3.5M14.5 8.5l3.5 3.5-3.5 3.5M13 7.5l-2 9"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    layers: '<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4Z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    twitter: '<path d="M4 4l16 16M20 4 4 20"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/>',
    github: '<path fill="currentColor" stroke="none" d="M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.34 6.84 9.69.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.21-3.37-1.21-.46-1.21-1.11-1.53-1.11-1.53-.91-.64.07-.63.07-.63 1.01.07 1.54 1.06 1.54 1.06.9 1.59 2.36 1.14 2.93.87.09-.67.35-1.13.64-1.39-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.04-2.77-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 7c.85 0 1.7.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.65.73 1.04 1.65 1.04 2.77 0 3.95-2.34 4.82-4.57 5.08.36.32.68.96.68 1.94 0 1.4-.01 2.53-.01 2.87 0 .27.18.59.69.49A10.1 10.1 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/>',
    linkedin: '<path fill="currentColor" stroke="none" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10.53H5.68V18h2.66v-7.47ZM7.01 6.28a1.54 1.54 0 1 0 0 3.08 1.54 1.54 0 0 0 0-3.08Zm11.31 7.43c0-2.34-1.25-3.43-2.91-3.43-1.34 0-1.94.74-2.27 1.26v-1.01h-2.66V18h2.66v-3.7c0-.97.19-1.92 1.39-1.92 1.18 0 1.19 1.11 1.19 1.98V18h2.66l-.06-4.29Z"/>'
  };

  function icon(name, cls) {
    const body = ICONS[name] || ICONS.arrowUpRight;
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }

  /* ---------- Helpers ---------- */
  const isMail = url => /^mailto:/i.test(url || '');
  const linkAttrs = url => (isMail(url) ? '' : ' target="_blank" rel="noopener noreferrer"');
  const list = key => (Array.isArray(P[key]) ? P[key] : []);
  const stripTags = s => String(s || '').replace(/<[^>]*>/g, '');
  const attr = s => stripTags(s).replace(/"/g, '&quot;');

  function setHTML(sel, html) {
    const el = $(sel);
    if (el) el.innerHTML = html;
    return el;
  }

  /* ---------- Profile, hero, contact details ---------- */
  function renderProfile() {
    const p = P.profile;
    if (!p) return;

    $$('[data-bind]').forEach(el => {
      const v = p[el.dataset.bind];
      if (v != null && typeof v !== 'object') el.innerHTML = v;
    });
    $$('[data-resume]').forEach(a => { if (p.resume) a.href = p.resume; else a.remove(); });
    // Email links open the visitor's mail app (mailto) or Gmail, with your address + a subject filled in
    const subject = encodeURIComponent(p.emailSubject || 'Hello ' + p.firstName);
    $$('[data-email-link]').forEach(a => { a.href = 'mailto:' + p.email + '?subject=' + subject; });
    $$('[data-gmail-link]').forEach(a => {
      a.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(p.email) + '&su=' + subject;
    });
    setHTML('#contactTags', (p.contactTags || []).map(t => '<span>' + t + '</span>').join(''));

    setHTML('#heroTags', (p.heroTags || []).map(t => '<span>' + t + '</span>').join(''));
    setHTML('#heroIntro', (p.intro || []).map(t => '<p>' + t + '</p>').join(''));

    const socials = p.socials || [];
    const heroLinks = socials.concat(p.resume ? [{ name: 'Resume', url: p.resume, icon: 'file' }] : []);
    setHTML('#heroSocials', heroLinks.map(s =>
      '<a class="social-pill" href="' + s.url + '"' + linkAttrs(s.url) + '>' + icon(s.icon) + '<span>' + s.name + '</span></a>'
    ).join(''));
    setHTML('#footerSocials', socials.map(s =>
      '<a class="icon-btn" href="' + s.url + '"' + linkAttrs(s.url) + ' aria-label="' + attr(s.name) + '" title="' + attr(s.name) + '">' + icon(s.icon) + '</a>'
    ).join(''));

    const form = $('#contactForm');
    if (form && p.email) {
      form.action = 'https://formsubmit.co/' + p.email;
      form.dataset.ajax = 'https://formsubmit.co/ajax/' + p.email;
    }
  }

  /* ---------- Home: terminal window ---------- */
  function renderHeroTerminal() {
    const t = P.profile && P.profile.heroTerminal;
    const box = $('#heroTerminal');
    if (!box) return;
    if (!t) { box.parentNode.remove(); return; }

    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const prompt = '<span class="term-prompt">➜</span> <span class="term-path">~</span> ';
    const cmds = t.commands || [];

    const rows = cmds.map(c => {
      let out = '';
      if (c.out) out = [].concat(c.out).map(o => '<div class="term-out">' + esc(o) + '</div>').join('');
      if (c.list) out = '<div class="term-out term-list">' + c.list.map(x => '<span class="term-dir">' + esc(x) + '</span>').join('') + '</div>';
      if (c.status) out = '<div class="term-out term-status"><span class="pulse-dot"></span>' + esc(c.status) + '</div>';
      return '<div class="term-cmd">' + prompt + '<span class="term-text" data-text="' + esc(c.cmd) + '">' + esc(c.cmd) + '</span></div>' + out;
    }).join('');

    box.innerHTML =
      '<div class="term-head" aria-hidden="true">' +
        '<span class="term-dot" style="background:#ff5f57"></span><span class="term-dot" style="background:#febc2e"></span><span class="term-dot" style="background:#28c840"></span>' +
        '<span class="term-title">' + esc(t.title || 'terminal') + '</span>' +
      '</div>' +
      '<div class="term-body">' + rows + '</div>';

    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', cmds.map(c => [].concat(c.out || c.list || c.status || []).join(' ')).join('. '));
  }

  /* ---------- About ---------- */
  function renderAbout() {
    const p = P.profile;
    if (!p) return;
    const about = p.about || {};

    const fullName = p.firstName + ' ' + p.lastName;
    const profileCard =
      '<div class="about-profile card reveal">' +
        (p.photo
          ? '<div class="hero-photo-wrap about-photo">' +
              '<div class="hero-photo-glow" aria-hidden="true"></div>' +
              '<div class="hero-photo-ring" aria-hidden="true"></div>' +
              '<div class="hero-photo">' +
                '<img class="photo-dark" src="' + p.photo + '" alt="Portrait of ' + attr(fullName) + '" width="820" height="820" decoding="async">' +
                (p.photoLight ? '<img class="photo-light" src="' + p.photoLight + '" alt="" aria-hidden="true" width="820" height="820" decoding="async">' : '') +
              '</div>' +
            '</div>'
          : '') +
        '<h3 class="about-name">' + fullName + '</h3>' +
        (p.roles && p.roles.length ? '<p class="about-role">' + p.roles[0] + '</p>' : '') +
        (p.availabilityText ? '<p class="about-status"><span class="pulse-dot"></span>' + p.availabilityText + '</p>' : '') +
        '<div class="about-actions">' +
          (p.resume ? '<a class="btn btn-primary btn-sm" href="' + p.resume + '" target="_blank" rel="noopener noreferrer">' + icon('file') + ' Resume</a>' : '') +
          '<a class="btn btn-ghost btn-sm" href="#contact">' + icon('mail') + ' Contact</a>' +
        '</div>' +
      '</div>';

    // Right card: first paragraph = big lead line, then the rest, then quick facts
    const paras = about.paragraphs || [];
    const facts = (p.highlights || []).map(h =>
      '<div class="about-fact">' +
        '<span class="about-fact-icon">' + icon(h.icon) + '</span>' +
        '<span><small>' + h.label + '</small><strong>' + h.value + '</strong></span>' +
      '</div>'
    ).join('');

    const text =
      '<div class="about-text card spotlight reveal" style="--d:.1s">' +
        '<h3 class="about-heading"><span class="about-heading-icon">' + icon('sparkles') + '</span>Who I am</h3>' +
        (paras[0] ? '<p class="about-lead">' + paras[0] + '</p>' : '') +
        paras.slice(1).map(t => '<p class="about-para">' + t + '</p>').join('') +
        (facts ? '<div class="about-facts">' + facts + '</div>' : '') +
      '</div>';

    const STAT_ICONS = { projects: 'code', certifications: 'award', publications: 'book', experience: 'briefcase' };
    const stats = (p.stats || []).map((s, i) => {
      const value = s.source ? list(s.source).length : (s.value || 0);
      return '<div class="stat-card card spotlight reveal" style="--d:' + (0.08 * (i + 1)).toFixed(2) + 's">' +
        '<span class="stat-icon">' + icon(s.icon || STAT_ICONS[s.source] || 'sparkles') + '</span>' +
        '<span class="stat-text">' +
          '<span class="stat-value"><span data-count="' + value + '">' + value + '</span>' + (s.suffix || '') + '</span>' +
          '<span class="stat-label">' + s.label + '</span>' +
        '</span>' +
      '</div>';
    }).join('');

    setHTML('#aboutGrid',
      '<div class="about-top">' + profileCard + text + '</div>' +
      (stats ? '<div class="about-stats">' + stats + '</div>' : ''));
  }

  /* ---------- Expertise cards ---------- */
  function renderExpertise() {
    setHTML('#expertiseList', list('expertise').map((x, i) =>
      '<article class="expertise-card card spotlight reveal" style="--d:' + (i * 0.08).toFixed(2) + 's">' +
        '<div class="expertise-top">' +
          '<span class="expertise-icon">' + icon(x.icon || 'code') + '</span>' +
          '<span class="expertise-num">' + String(i + 1).padStart(2, '0') + '</span>' +
        '</div>' +
        '<h3 class="expertise-title">' + x.title + '</h3>' +
        '<div class="expertise-text">' + (x.paragraphs || []).map(t => '<p>' + t + '</p>').join('') + '</div>' +
        ((x.stack && x.stack.length)
          ? '<p class="stack-label">Tech stack</p><div class="stack-tags">' + x.stack.map(t => '<span class="stack-tag">' + t + '</span>').join('') + '</div>'
          : '') +
      '</article>'
    ).join(''));
  }

  /* ---------- Projects (templates used by main.js for filtering) ---------- */
  function categoryLabel(id) {
    const c = list('projectCategories').find(x => x.id === id);
    return c ? c.label : id;
  }

  function categories() {
    const projects = list('projects');
    const cats = list('projectCategories')
      .map(c => ({ id: c.id, label: c.label, count: projects.filter(p => (p.category || []).includes(c.id)).length }))
      .filter(c => c.count > 0);
    return [{ id: 'all', label: 'All', count: projects.length }].concat(cats);
  }

  // compact = card on the grid: only Featured / Live / In progress sit on the picture,
  // so the artwork stays clear (company + dates go in the text area below it)
  function projectVisual(p, compact) {
    const inner = p.image
      ? '<img src="' + p.image + '" alt="' + attr(p.title) + ' preview" width="800" height="450" loading="lazy" decoding="async">'
      : '<div class="project-pattern"></div><span class="project-emoji" aria-hidden="true">' + (p.emoji || '🚀') + '</span>';
    const showStatus = p.status && (!compact || p.status !== 'Completed');
    const badges =
      (p.featured ? '<span class="badge badge-accent">★ Featured</span>' : '') +
      (!compact && p.org ? '<span class="badge">' + icon('briefcase') + p.org + '</span>' : '') +
      (showStatus ? '<span class="badge">' + p.status + '</span>' : '');
    return '<div class="project-visual">' + inner + (badges ? '<div class="project-badges">' + badges + '</div>' : '') + '</div>';
  }

  const LINK_TYPES = [
    ['live', 'Live demo', 'external'],
    ['github', 'Code', 'github'],
    ['paper', 'Paper', 'book'],
    ['video', 'Video', 'play']
  ];

  function projectLinks(p, cls) {
    const links = p.links || {};
    return LINK_TYPES.filter(([key]) => links[key]).map(([key, label, ic], i) => {
      const c = typeof cls === 'function' ? cls(i) : cls;
      return '<a class="' + c + '" href="' + links[key] + '" target="_blank" rel="noopener noreferrer">' + icon(ic) + ' ' + label + '</a>';
    }).join('');
  }

  function projectCard(p, i, animClass) {
    const firstCat = (p.category || [])[0];
    const tech = p.tech || [];
    const MAX_TAGS = 4;
    const tags = tech.slice(0, MAX_TAGS).map(t => '<span class="tag">' + t + '</span>').join('') +
      (tech.length > MAX_TAGS ? '<span class="tag tag-muted">+' + (tech.length - MAX_TAGS) + '</span>' : '');

    return '<article class="project-card card spotlight ' + (animClass || '') + '" style="--d:' + (i * 0.08).toFixed(2) + 's;--pc:' + (p.accent || '#8b5cf6') + '" data-project="' + p.id + '">' +
      projectVisual(p, true) +
      '<div class="project-body">' +
        '<div class="project-meta"><span class="project-org">' + (p.org ? icon('briefcase') + p.org : (firstCat ? categoryLabel(firstCat) : '')) + '</span><span>' + (p.period || '') + '</span></div>' +
        '<h3 class="project-title">' + p.title + '</h3>' +
        '<p class="project-desc">' + (p.summary || p.description || '') + '</p>' +
        '<div class="project-tags">' + tags + '</div>' +
        '<div class="project-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-open-project aria-label="View details of ' + attr(p.title) + '">View details ' + icon('arrowUpRight') + '</button>' +
          projectLinks(p, 'btn btn-ghost btn-sm') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function projectModal(p) {
    const tech = (p.tech || []).map(t => '<span class="tag">' + t + '</span>').join('');
    const highlights = (p.highlights || []).map(h => '<li>' + h + '</li>').join('');
    const cats = (p.category || []).map(c => '<span class="tag tag-muted">' + categoryLabel(c) + '</span>').join('');
    const actions = projectLinks(p, i => 'btn ' + (i === 0 ? 'btn-primary' : 'btn-ghost'));

    return '<div style="--pc:' + (p.accent || '#8b5cf6') + '">' + projectVisual(p) + '</div>' +
      '<div class="modal-body">' +
        '<div class="modal-meta">' + (p.period ? '<span class="tag tag-muted">' + icon('calendar') + p.period + '</span>' : '') + cats + '</div>' +
        '<h3 class="modal-title" id="modalTitle">' + p.title + '</h3>' +
        '<p class="modal-desc">' + (p.description || p.summary || '') + '</p>' +
        (highlights ? '<p class="modal-label">Key features</p><ul class="check-list">' + highlights + '</ul>' : '') +
        (tech ? '<p class="modal-label">Tech stack</p><div class="modal-tags">' + tech + '</div>' : '') +
        (actions ? '<div class="modal-actions">' + actions + '</div>' : '') +
      '</div>';
  }

  /* ---------- Experience ---------- */
  function renderExperience() {
    const items = list('experience').map((e, i) =>
      '<div class="timeline-item reveal" style="--d:' + (i * 0.06).toFixed(2) + 's">' +
        '<span class="timeline-dot" aria-hidden="true"></span>' +
        '<article class="exp-card card spotlight">' +
          '<div class="exp-head">' +
            '<div>' +
              '<h3 class="exp-role">' + e.role + '</h3>' +
              '<div class="exp-meta">' +
                '<span class="exp-company">' + e.company + '</span>' +
                (e.type ? '<span>' + e.type + '</span>' : '') +
                (e.location ? '<span>' + icon('mapPin') + e.location + '</span>' : '') +
              '</div>' +
            '</div>' +
            '<span class="exp-period">' + (e.current ? '<span class="pulse-dot"></span>' : '') + e.period + '</span>' +
          '</div>' +
          '<ul class="exp-list">' + (e.points || []).map(x => '<li>' + x + '</li>').join('') + '</ul>' +
          ((e.tech && e.tech.length) ? '<div class="exp-tags">' + e.tech.map(t => '<span class="tag">' + t + '</span>').join('') + '</div>' : '') +
        '</article>' +
      '</div>'
    ).join('');

    setHTML('#experienceList',
      '<div class="timeline-track" aria-hidden="true"><span class="timeline-progress" id="timelineProgress"></span></div>' + items);
  }

  /* ---------- Publications ---------- */
  function renderPublications() {
    setHTML('#publicationsList', list('publications').map((pub, i) =>
      '<article class="pub-card card reveal" style="--d:' + (i * 0.08).toFixed(2) + 's">' +
        '<div class="pub-main">' +
          '<span class="pub-badge"><span class="pulse-dot"></span>' + (pub.venue || 'Publication') + '</span>' +
          '<h3 class="pub-title"><span class="grad-text">' + pub.name + ':</span> ' + (pub.subtitle || '') + '</h3>' +
          '<div class="pub-meta">' +
            (pub.date ? '<span class="tag tag-muted">' + icon('calendar') + pub.date + '</span>' : '') +
            (pub.doi ? '<span class="tag tag-muted">' + icon('info') + 'DOI: ' + pub.doi + '</span>' : '') +
            '<span class="tag tag-muted">' + icon('users') + 'Co-authored</span>' +
          '</div>' +
          '<p class="pub-desc">' + (pub.description || '') + '</p>' +
          '<div class="pub-actions">' +
            (pub.url ? '<a class="btn btn-primary" href="' + pub.url + '" target="_blank" rel="noopener noreferrer">' + (pub.ctaLabel || 'Read paper') + ' ' + icon('arrowUpRight', 'icon-move') + '</a>' : '') +
            (pub.authorProfile ? '<a class="btn btn-ghost" href="' + pub.authorProfile + '" target="_blank" rel="noopener noreferrer">' + icon('book') + ' Author profile</a>' : '') +
          '</div>' +
        '</div>' +
        '<div class="pub-side">' +
          ((pub.stats && pub.stats.length) ? '<div class="pub-stats">' + pub.stats.map(s => '<div class="pub-stat"><b>' + s.value + '</b><span>' + s.label + '</span></div>').join('') + '</div>' : '') +
          ((pub.keywords && pub.keywords.length) ? '<div><p class="side-label">Keywords</p><div class="pub-keywords">' + pub.keywords.map(k => '<span class="tag">' + k + '</span>').join('') + '</div></div>' : '') +
          (pub.highlight ? '<div><p class="side-label">' + (pub.highlightLabel || 'Highlight') + '</p><p class="pub-highlight">' + pub.highlight + '</p></div>' : '') +
        '</div>' +
      '</article>'
    ).join(''));
  }

  /* ---------- Education, certifications, awards ---------- */
  function renderEducation() {
    setHTML('#educationList', list('education').map((e, i) =>
      '<article class="edu-card card spotlight reveal" style="--d:' + (i * 0.08).toFixed(2) + 's">' +
        '<div class="edu-top"><span class="edu-period">' + (e.period || '') + '</span>' +
          (e.badge ? '<span class="edu-badge">' + e.badge + '</span>' : '') + '</div>' +
        '<h4 class="edu-title">' + e.title + '</h4>' +
        '<p class="edu-inst">' + (e.institution || '') + '</p>' +
        (e.score ? '<p class="edu-score">' + (e.scoreLabel || 'Score') + ': <strong>' + e.score + '</strong></p>' : '') +
      '</article>'
    ).join(''));

    setHTML('#certsGrid', list('certifications').map((c, i) => {
      const lg = c.logo || {};
      let logo;
      if (lg.src) logo = '<img src="' + lg.src + '" alt="" loading="lazy">';
      else if (lg.icon) logo = '<img src="https://cdn.simpleicons.org/' + lg.icon + (lg.color ? '/' + lg.color : '') + '" alt="" loading="lazy">';
      else {
        const text = lg.text || stripTags(c.issuer).slice(0, 6);
        const size = Math.min(14, 56 / Math.max(1, text.length)).toFixed(1); // shrink long words to fit the box
        logo = '<span class="cert-logo-text" style="color:' + (lg.color || '#111') + ';font-size:' + size + 'px">' + text + '</span>';
      }

      const tag = c.url ? 'a' : 'div';
      const href = c.url ? ' href="' + c.url + '" target="_blank" rel="noopener noreferrer"' : '';
      return '<' + tag + ' class="cert-card card spotlight reveal" style="--d:' + ((i % 2) * 0.08).toFixed(2) + 's"' + href + '>' +
        '<span class="cert-logo">' + logo + '</span>' +
        '<span class="cert-info"><span class="cert-title">' + c.title + '</span><span class="cert-issuer">' + c.issuer + '</span><span class="cert-meta">' + (c.meta || '') + '</span></span>' +
        (c.url ? icon('arrowUpRight', 'cert-arrow') : '') +
      '</' + tag + '>';
    }).join(''));

    setHTML('#awardsGrid', list('awards').map((a, i) =>
      '<div class="award-card card spotlight reveal" style="--d:' + (i * 0.08).toFixed(2) + 's">' +
        '<span class="award-emoji" aria-hidden="true">' + a.emoji + '</span>' +
        '<div><div class="award-title">' + a.title + '</div><div class="award-sub">' + (a.subtitle || '') + '</div></div>' +
      '</div>'
    ).join(''));
  }

  /* ---------- Menu + footer links (copied from the navbar) ---------- */
  function renderNavCopies() {
    const links = $$('#navLinks .nav-link').map(a => ({ href: a.getAttribute('href'), text: a.textContent.trim() }));
    if (!links.some(l => l.href === '#contact')) links.push({ href: '#contact', text: 'Contact' });
    setHTML('#mobileLinks', links.map((l, i) =>
      '<a class="mobile-link" href="' + l.href + '" style="--i:' + i + '"><span class="num">0' + (i + 1) + '</span>' + l.text + '</a>'
    ).join(''));
    setHTML('#footerLinks', links.map(l => '<a href="' + l.href + '">' + l.text + '</a>').join(''));
  }

  function renderStaticIcons() {
    $$('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon, el.className); });
    $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Run ---------- */
  [renderProfile, renderHeroTerminal, renderAbout, renderExpertise, renderExperience, renderPublications, renderEducation, renderNavCopies, renderStaticIcons]
    .forEach(fn => {
      try { fn(); } catch (err) { console.error('[portfolio] ' + fn.name + ' failed — check your data files.', err); }
    });

  // Used by main.js
  window.PortfolioUI = { icon, projectCard, projectModal, categories };
})();
