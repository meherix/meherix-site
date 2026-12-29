(() => {
  const nav = document.querySelector('.mx-nav');
  if (!nav) return;
  const button = nav.querySelector('.mx-menu-toggle');
  const panel = nav.querySelector('.mx-links');
  const close = nav.querySelector('.mx-menu-close');
  const shade = nav.querySelector('.mx-backdrop');
  const mobile = matchMedia('(max-width:1024px)');
  const language = nav.querySelector('.mx-language');
  const labels = {
    en: {home:'Home',services:'Services',about:'About',how:'How we work',contact:'Contact',login:'Log in',register:'Register',menu:'Menu'},
    fi: {home:'Koti',services:'Palvelut',about:'Tietoa meistä',how:'Näin toimimme',contact:'Yhteystiedot',login:'Kirjaudu',register:'Rekisteröidy',menu:'Valikko'},
    sv: {home:'Hem',services:'Tjänster',about:'Om oss',how:'Så arbetar vi',contact:'Kontakt',login:'Logga in',register:'Registrera',menu:'Meny'}
  };
  let opened = false;
  function setOpen(next, restore = true) {
    opened = Boolean(next && mobile.matches);
    panel.classList.toggle('is-open', opened);
    if (mobile.matches) panel.inert = !opened;
    else panel.inert = false;
    button.setAttribute('aria-expanded', String(opened));
    button.setAttribute('aria-label', opened ? 'Close menu' : 'Open menu');
    shade.hidden = !opened;
    document.documentElement.classList.toggle('mx-menu-open', opened);
    if (opened) close.focus();
    else if (restore && mobile.matches) button.focus();
  }
  button.addEventListener('click', () => setOpen(!opened));
  close.addEventListener('click', () => setOpen(false));
  shade.addEventListener('click', () => setOpen(false));
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false, false)));
  document.addEventListener('keydown', e => {
    if (!opened) return;
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
    if (e.key === 'Tab') {
      const nodes = [button, ...Array.from(panel.querySelectorAll('button:not([disabled]),a[href],select:not([disabled])')).filter(x => x.getClientRects().length)];
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  mobile.addEventListener('change', () => setOpen(false, false));
  setOpen(false, false);
  function applyLanguage(value) {
    const lang = labels[value] ? value : 'en';
    nav.querySelectorAll('[data-mx-label]').forEach(el => { el.textContent = labels[lang][el.dataset.mxLabel]; el.lang = lang; });
    if (language) language.value = lang;
    try { localStorage.setItem('meherix-lang', lang); } catch {}
    if (typeof window.changeLanguage === 'function') window.changeLanguage(lang);
  }
  let saved = 'en';
  try { saved = localStorage.getItem('meherix-lang') || 'en'; } catch {}
  applyLanguage(saved);
  if (language) language.addEventListener('change', () => applyLanguage(language.value));
})();
