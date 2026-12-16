/* Daniel Camargo Moreira — Portfolio scripts
   1. Light / dark theme switch
   2. Mobile menu
   3. Contact form validation (demonstration only)
   4. Back-to-top button
   5. Footer year
   Text shown by these scripts comes from I18N.t() in i18n.js,
   so it follows the language chosen in the menu. */
{
  const root = document.documentElement;

  /* ---------- 1. Theme switch ---------- */
  const themeBtn = document.getElementById('themeBtn');

  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function currentTheme() {
    return root.dataset.theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function updateThemeButton() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    themeBtn.textContent = I18N.t(next === 'dark' ? 'js.dark' : 'js.light');
    themeBtn.setAttribute('aria-label', I18N.t(next === 'dark' ? 'js.toDark' : 'js.toLight'));
  }

  const stored = savedTheme();
  if (stored === 'light' || stored === 'dark') root.dataset.theme = stored;
  updateThemeButton();

  themeBtn.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    updateThemeButton();
  });

  /* ---------- 2. Mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  function updateMenuButton() {
    menuBtn.textContent = I18N.t(navLinks.classList.contains('open') ? 'js.close' : 'js.menu');
  }
  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    updateMenuButton();
  }
  updateMenuButton();
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- 3. Contact form ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = [
    { input: 'fName',  error: 'eName',  check: (v) => v.length >= 2 ? '' : 'js.errName' },
    { input: 'fEmail', error: 'eEmail', check: (v) => !v ? 'js.errEmailEmpty'
                                                     : emailPattern.test(v) ? '' : 'js.errEmail' },
    { input: 'fMsg',   error: 'eMsg',   check: (v) => v.length >= 10 ? '' : 'js.errMsg' }
  ];

  function validate(rule) {
    const input = document.getElementById(rule.input);
    const errorKey = rule.check(input.value.trim());
    const errorEl = document.getElementById(rule.error);
    errorEl.dataset.key = errorKey;               /* remembered so it can be re-translated */
    errorEl.textContent = errorKey ? I18N.t(errorKey) : '';
    input.setAttribute('aria-invalid', errorKey ? 'true' : 'false');
    return !errorKey;
  }

  rules.forEach((rule) => {
    document.getElementById(rule.input).addEventListener('blur', () => validate(rule));
  });

  let lastStatus = null;   /* { key, values } of the message currently shown */
  function showStatus(kind, key, values) {
    lastStatus = { key, values };
    status.className = 'status full ' + kind;
    status.textContent = I18N.t(key, values);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = rules.map(validate);
    const firstInvalid = rules.find((r, i) => !results[i]);

    if (firstInvalid) {
      showStatus('bad', 'js.fix');
      document.getElementById(firstInvalid.input).focus();
      return;
    }

    const name = document.getElementById('fName').value.trim();
    showStatus('ok', 'js.thanks', { name });
    form.reset();
    rules.forEach((r) => document.getElementById(r.input).removeAttribute('aria-invalid'));
  });

  /* ---------- Earlier experience: show the most recent roles, hide the rest until asked ---------- */
  const moreJobs = document.getElementById('moreJobs');
  const earlierJobs = document.getElementById('earlierJobs');
  function updateMoreJobs() {
    const open = !earlierJobs.hidden;
    moreJobs.setAttribute('aria-expanded', String(open));
    moreJobs.textContent = I18N.t(open ? 'js.expLess' : 'js.expMore');
  }
  if (moreJobs && earlierJobs) {
    earlierJobs.hidden = true;     /* visible without JavaScript; collapsed when it runs */
    moreJobs.hidden = false;
    updateMoreJobs();
    moreJobs.addEventListener('click', () => {
      earlierJobs.hidden = !earlierJobs.hidden;
      updateMoreJobs();
      if (earlierJobs.hidden) {
        moreJobs.scrollIntoView({ block: 'nearest' });
      } else {
        const first = earlierJobs.querySelector('summary');
        if (first) first.focus();
      }
    });
    I18N.onChange(updateMoreJobs);
  }

  /* ---------- Transferable skills: filter cards by category ---------- */
  const softFilter = document.querySelector('.soft-filter');
  if (softFilter) {
    const cards = document.querySelectorAll('#softGrid .soft-card');
    softFilter.hidden = false;     /* without JavaScript every card simply stays visible */
    softFilter.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-cat]');
      if (!btn) return;
      const cat = btn.dataset.cat;
      softFilter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      cards.forEach((card) => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.hidden = !show;
        card.classList.toggle('appear', show);
      });
    });
  }

  /* ---------- 4. Back-to-top button: appears after scrolling down ---------- */
  const toTop = document.getElementById('toTop');
  function updateToTop() {
    toTop.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', updateToTop, { passive: true });
  updateToTop();

  /* ---------- 5. Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Re-translate script text when the language changes ---------- */
  I18N.onChange(() => {
    updateThemeButton();
    updateMenuButton();
    rules.forEach((r) => {
      const el = document.getElementById(r.error);
      el.textContent = el.dataset.key ? I18N.t(el.dataset.key) : '';
    });
    if (lastStatus) status.textContent = I18N.t(lastStatus.key, lastStatus.values);
  });
}
