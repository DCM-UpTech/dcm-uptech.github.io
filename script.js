/* Daniel Camargo Moreira — Portfolio scripts
   1. Light / dark theme switch
   2. Mobile menu
   3. Contact form validation (demonstration only)
   4. Back-to-top button
   5. Footer year */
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
    themeBtn.textContent = next === 'dark' ? 'Dark' : 'Light';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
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

  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  }
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });

  /* Disabled CV button: explain instead of navigating */
  document.querySelectorAll('[aria-disabled="true"]').forEach((el) => {
    el.addEventListener('click', (e) => e.preventDefault());
  });

  /* ---------- 3. Contact form ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = [
    { input: 'fName',  error: 'eName',  check: (v) => v.length >= 2 ? '' : 'Please enter your name.' },
    { input: 'fEmail', error: 'eEmail', check: (v) => !v ? 'Please enter your email address.'
                                                     : emailPattern.test(v) ? '' : 'Please enter a valid email address.' },
    { input: 'fMsg',   error: 'eMsg',   check: (v) => v.length >= 10 ? '' : 'Please write a message of at least 10 characters.' }
  ];

  function validate(rule) {
    const input = document.getElementById(rule.input);
    const message = rule.check(input.value.trim());
    document.getElementById(rule.error).textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  }

  rules.forEach((rule) => {
    document.getElementById(rule.input).addEventListener('blur', () => validate(rule));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = rules.map(validate);
    const firstInvalid = rules.find((r, i) => !results[i]);

    if (firstInvalid) {
      status.className = 'status full bad';
      status.textContent = 'Please correct the highlighted fields.';
      document.getElementById(firstInvalid.input).focus();
      return;
    }

    const name = document.getElementById('fName').value.trim();
    status.className = 'status full ok';
    status.textContent = 'Thank you, ' + name + '. Your message passed all checks, but this is a demonstration form and it has not been sent. Please contact me by email.';
    form.reset();
    rules.forEach((r) => document.getElementById(r.input).removeAttribute('aria-invalid'));
  });

  /* ---------- 4. Back-to-top button: appears after scrolling down ---------- */
  const toTop = document.getElementById('toTop');
  function updateToTop() {
    toTop.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', updateToTop, { passive: true });
  updateToTop();

  /* ---------- 5. Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
}
