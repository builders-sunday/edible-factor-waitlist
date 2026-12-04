(() => {
  'use strict';
  const themeButton = document.querySelector('.theme-toggle');
  const scheme = matchMedia('(prefers-color-scheme: dark)');
  let chosenTheme;
  try { chosenTheme = localStorage.getItem('plate-marketing-theme'); } catch {}
  function applyTheme() {
    const theme = ['light', 'dark'].includes(chosenTheme) ? chosenTheme : (scheme.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    themeButton.textContent = theme === 'dark' ? 'Light' : 'Dark';
    themeButton.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' appearance');
    document.querySelector('meta[name=theme-color]').content = theme === 'dark' ? '#151214' : '#f4f4f1';
  }
  applyTheme();
  themeButton.addEventListener('click', () => { chosenTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('plate-marketing-theme', chosenTheme); } catch {} applyTheme(); });
  scheme.addEventListener('change', applyTheme);
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  function closeMenu() { links.dataset.open = 'false'; toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); links.dataset.open = String(open); });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); } });
  matchMedia('(min-width:768px)').addEventListener('change', closeMenu);

  function tabs(listSelector, tabData, panelSelector, panelData) {
    const list = document.querySelector(listSelector);
    const buttons = [...list.querySelectorAll('[role=tab]')];
    function select(button, focus) {
      buttons.forEach(item => { const active = item === button; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; });
      document.querySelectorAll(panelSelector).forEach(panel => { panel.hidden = panel.dataset[panelData] !== button.dataset[tabData]; });
      if (focus) button.focus();
    }
    buttons.forEach(button => button.addEventListener('click', () => select(button, false)));
    document.querySelectorAll('[data-open-' + tabData + ']').forEach(link => link.addEventListener('click', () => {
      const button = buttons.find(item => item.dataset[tabData] === link.getAttribute('data-open-' + tabData));
      if (button) select(button, true);
    }));
    list.addEventListener('keydown', event => {
      const index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
      if (event.key === 'ArrowLeft') next = (index + buttons.length - 1) % buttons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      if (next !== undefined) { event.preventDefault(); select(buttons[next], true); }
    });
  }
  tabs('.product-nav', 'tab', '[data-panel]', 'panel');
  tabs('.room-tabs', 'room', '[data-room-panel]', 'roomPanel');

  const demo = document.querySelector('[data-demo]');
  const settings = [...demo.querySelectorAll('[data-setting]')];
  function updateDemo(changed) {
    const values = Object.fromEntries(settings.map(input => [input.dataset.setting, input.checked]));
    demo.querySelector('[data-diner-card]').hidden = !values.menu;
    demo.querySelector('[data-menu-hidden]').hidden = values.menu;
    demo.querySelectorAll('[data-field]').forEach(field => { field.hidden = !values[field.dataset.field]; });
    if (changed) {
      const name = changed.getAttribute('aria-label').replace(/^Show /, '');
      demo.querySelector('.demo-hint').textContent = changed.dataset.setting === 'menu'
        ? (changed.checked ? 'The menu is visible in this example.' : 'The menu is hidden in this example. Turn it back on to preview dish details.')
        : name.charAt(0).toUpperCase() + name.slice(1) + (changed.checked ? ' shown' : ' hidden') + (values.menu ? ' in the example.' : '. The full menu is still hidden.');
    }
  }
  settings.forEach(input => input.addEventListener('change', () => updateDemo(input)));
  updateDemo();
  const formats = {
    poster: { src: '/plate-assets/01-system-handshake.webp', alt: 'Plate menu and QR poster design', text: "A clear menu and QR layout for your restaurant's physical space." },
    receipt: { src: '/plate-assets/04-receipt.webp', alt: 'Plate receipt-inspired printed menu design', text: 'A compact receipt-inspired layout. A menu design, not a billing or payment feature.' },
    photo: { src: '/plate-assets/05-flyer-food-photo.webp', alt: 'Plate photo flyer design featuring food photography', text: 'A photo-led flyer layout that brings the dishes into the printed experience.' }
  };
  document.querySelectorAll('[data-format]').forEach(button => button.addEventListener('click', () => {
    const value = formats[button.dataset.format];
    document.querySelectorAll('[data-format]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const image = document.getElementById('print-example');
    image.src = value.src; image.alt = value.alt;
    document.querySelector('.format-spec').textContent = value.text;
  }));
  // Owners reach us by email today. Put the WhatsApp number here (digits only, with the country code, e.g. 919800000000)
  // and the WhatsApp button and the pre-filled WhatsApp introduction appear; leave it empty to keep them hidden.
  const WHATSAPP_NUMBER = '';
  const CONTACT_EMAIL = 'ediblefactor@gmail.com';
  const waLink = text => 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
  if (WHATSAPP_NUMBER) {
    const wa = document.querySelector('[data-whatsapp]');
    wa.href = waLink('Hello Edible Factor, I run a restaurant and would like to talk about Plate.');
    wa.hidden = false;
    document.querySelector('[data-form-help]').textContent = 'Prepare an introduction, then send it on WhatsApp or open it in your email app. Nothing is sent until you send it. No account or listing is created.';
  }
  const form = document.querySelector('.claim-form');
  const message = document.getElementById('contact-message');
  form.querySelectorAll('input').forEach(input => input.addEventListener('input', () => { input.removeAttribute('aria-invalid'); message.textContent = ''; form.querySelector('[data-email-draft]').hidden = true; form.querySelector('[data-whatsapp-draft]').hidden = true; }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const inputs = [...form.querySelectorAll('input')];
    const missing = inputs.find(input => !input.value.trim());
    if (missing) { missing.setAttribute('aria-invalid', 'true'); missing.setAttribute('aria-describedby', 'contact-message'); message.textContent = 'Please enter your ' + missing.getAttribute('aria-label').toLowerCase() + '.'; missing.focus(); return; }
    const [restaurant, area] = inputs.map(input => input.value.trim());
    const subject = 'Plate walkthrough: ' + restaurant;
    const body = 'Hello Edible Factor,\n\nI would like to explore Plate for ' + restaurant + ' in ' + area + '.\n\nPlease show us how our menu would work in Plate and Edible Factor, and share current setup and pricing information.\n\nThank you';
    const draft = form.querySelector('[data-email-draft]');
    draft.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    draft.hidden = false;
    if (WHATSAPP_NUMBER) {
      const waDraft = form.querySelector('[data-whatsapp-draft]');
      waDraft.href = waLink(body.replace(/\n\n/g, '\n'));
      waDraft.hidden = false;
      message.textContent = 'Your introduction is ready to send on WhatsApp or open in your email app. Nothing has been sent.';
    } else {
      message.textContent = 'Your introduction is ready to open in your email app. Nothing has been sent. If your email app is unavailable, write to ' + CONTACT_EMAIL + '.';
    }
  });
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function setMotion() { document.querySelectorAll('svg').forEach(svg => { if (motion.matches && svg.pauseAnimations) svg.pauseAnimations(); else if (svg.unpauseAnimations) svg.unpauseAnimations(); }); }
  motion.addEventListener('change', setMotion); setMotion();

  const backgroundMotionButton = document.querySelector('.background-motion-toggle');
  const hero = backgroundMotionButton.closest('.hero');
  let backgroundPaused = false;
  function updateBackgroundMotion() {
    backgroundMotionButton.hidden = motion.matches;
    if (motion.matches) delete hero.dataset.backgroundMotion;
    else hero.dataset.backgroundMotion = backgroundPaused ? 'paused' : 'running';
    backgroundMotionButton.textContent = backgroundPaused ? 'Resume background motion' : 'Pause background motion';
  }
  backgroundMotionButton.addEventListener('click', () => {
    backgroundPaused = !backgroundPaused;
    updateBackgroundMotion();
  });
  motion.addEventListener('change', updateBackgroundMotion);
  updateBackgroundMotion();

  function revealHeading(heading) {
    const text = heading.textContent;
    let index = 0;
    const hero = heading.tagName === 'H1';
    const fragment = document.createDocumentFragment();
    for (const word of text.split(/(\s+)/)) {
      if (!word.trim()) {
        fragment.append(word);
        continue;
      }
      const group = document.createElement('span');
      group.className = 'reveal-word';
      group.setAttribute('aria-hidden', 'true');
      for (const character of word) {
        const letter = document.createElement('span');
        letter.className = 'reveal-letter';
        letter.style.setProperty('--reveal-delay', (hero ? 150 + index++ * 34 : Math.min(index++ * 20, 480)) + 'ms');
        letter.textContent = character;
        group.append(letter);
      }
      fragment.append(group);
    }
    heading.setAttribute('aria-label', text);
    heading.replaceChildren(fragment);
  }

  // Reveal once on entry. Text stays in the document's normal reading order.
  const headingSelector = 'main h1, main h2, main h3, main h4';
  if (!motion.matches && 'IntersectionObserver' in window) {
    const reveals = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveals.unobserve(entry.target);
        if (motion.matches || entry.target.matches(':focus-within')) continue;
        if (entry.target.matches(headingSelector)) revealHeading(entry.target);
        else entry.target.classList.add('has-entered');
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: .12 });
    document.querySelectorAll(headingSelector + ', [data-reveal]').forEach(element => reveals.observe(element));
  }

  // The poster is always available. Fetch video only when playback is wanted.
  const film = document.getElementById('hero-film');
  const filmButton = document.querySelector('.hero-play');
  const media = document.querySelector('.hero-media');
  const connection = navigator.connection;
  let inView = false;
  let userPaused = false;
  let optedIn = false;
  let failed = false;
  let pendingPlay = false;
  const mayPlay = () => inView && !document.hidden && !userPaused && !failed &&
    (optedIn || (film.dataset.manualPlay === undefined && !motion.matches && !connection?.saveData));
  function updateFilmButton() {
    filmButton.textContent = failed ? 'Retry product tour' : (!film.paused ? 'Pause product tour' : film.ended ? 'Replay product tour' : 'Play product tour');
  }
  function syncFilm() {
    if (!mayPlay()) { film.pause(); updateFilmButton(); return; }
    if (pendingPlay || !film.paused) return;
    if (!film.getAttribute('src')) { film.src = film.dataset.src; film.load(); }
    pendingPlay = true;
    film.play().then(() => {
      pendingPlay = false;
      if (!mayPlay()) film.pause();
      updateFilmButton();
    }).catch(() => { pendingPlay = false; media.dataset.playing = 'false'; updateFilmButton(); });
  }
  film.addEventListener('playing', () => {
    if (!mayPlay()) { film.pause(); return; }
    media.dataset.playing = 'true'; updateFilmButton();
  });
  film.addEventListener('pause', updateFilmButton);
  film.addEventListener('ended', () => { userPaused = true; updateFilmButton(); });
  film.addEventListener('error', () => { failed = true; media.dataset.playing = 'false'; updateFilmButton(); });
  filmButton.hidden = false;
  filmButton.addEventListener('click', () => {
    if (!film.paused) { userPaused = true; film.pause(); }
    else {
      userPaused = false; optedIn = true;
      if (failed) { failed = false; film.removeAttribute('src'); }
      syncFilm();
    }
  });
  new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting; syncFilm();
  }, { threshold: 0.15 }).observe(media);
  document.addEventListener('visibilitychange', syncFilm);
  function preferenceChanged() {
    optedIn = false;
    media.dataset.playing = 'false';
    syncFilm();
  }
  motion.addEventListener('change', preferenceChanged);
  connection?.addEventListener('change', preferenceChanged);
})();
