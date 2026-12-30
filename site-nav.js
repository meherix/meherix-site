(() => {
  const nav = document.querySelector('.mx-nav');
  if (!nav) return;
  const button = nav.querySelector('.mx-menu-toggle'), panel=nav.querySelector('.mx-links'), close=nav.querySelector('.mx-menu-close'), shade=nav.querySelector('.mx-backdrop'), language=nav.querySelector('.mx-language');
  const mobile = matchMedia('(max-width:1024px)');
  const copy = {
    en:{home:'Home',services:'Services',about:'About',how:'How we work',contact:'Contact us',menu:'Menu',open:'Open menu',close:'Close menu',lang:'Website language',mainNav:'Main navigation',footer:'Website footer',inquiry:'Send an inquiry',brand:'IT Infrastructure, Cloud & Cybersecurity Services',location:'Vantaa, Finland',businessId:'Business ID',it:'IT Support & Managed IT Services',network:'Network Engineering & Infrastructure',cloud:'Cloud Infrastructure & Management',security:'Cybersecurity & Network Security',quick:'Quick links',aboutUs:'About us',social:'Social media',rights:'MEHErix. All rights reserved',privacy:'Privacy Policy',terms:'Terms & Conditions',back:'Back to homepage',careers:'Careers',careerText:'We are not recruiting at the moment.',projects:'Projects',projectText:'We focus on IT support, network engineering, cloud infrastructure and cybersecurity.',explore:'Explore our services',redirect:'Contact MEHErix',redirectText:'Please use our contact form to send an inquiry.',go:'Go to contact form'},
    fi:{home:'Koti',services:'Palvelut',about:'Tietoa meistä',how:'Näin toimimme',contact:'Ota yhteyttä',menu:'Valikko',open:'Avaa valikko',close:'Sulje valikko',lang:'Sivuston kieli',mainNav:'Päävalikko',footer:'Alatunniste',inquiry:'Lähetä yhteydenottopyyntö',brand:'IT-infrastruktuuri-, pilvi- ja kyberturvallisuuspalvelut',location:'Vantaa, Suomi',businessId:'Y-tunnus',it:'IT-tuki ja hallitut IT-palvelut',network:'Verkkosuunnittelu ja verkkoinfrastruktuuri',cloud:'Pilvi-infrastruktuuri ja hallinta',security:'Kyber- ja verkkoturvallisuus',quick:'Pikalinkit',aboutUs:'Tietoa meistä',social:'Sosiaalinen media',rights:'MEHErix. Kaikki oikeudet pidätetään',privacy:'Tietosuojaseloste',terms:'Käyttöehdot',back:'Takaisin etusivulle',careers:'Työpaikat',careerText:'Meillä ei ole tällä hetkellä avoimia työpaikkoja.',projects:'Projektit',projectText:'Keskitymme IT-tukeen, verkkosuunnitteluun, pilvi-infrastruktuuriin ja kyberturvallisuuteen.',explore:'Tutustu palveluihimme',redirect:'Ota yhteyttä MEHErixiin',redirectText:'Lähetä yhteydenottopyyntö lomakkeellamme.',go:'Siirry yhteydenottolomakkeeseen'},
    sv:{home:'Hem',services:'Tjänster',about:'Om oss',how:'Så arbetar vi',contact:'Kontakta oss',menu:'Meny',open:'Öppna menyn',close:'Stäng menyn',lang:'Webbplatsens språk',mainNav:'Huvudmeny',footer:'Sidfot',inquiry:'Skicka en förfrågan',brand:'IT-infrastruktur, moln- och cybersäkerhetstjänster',location:'Vanda, Finland',businessId:'FO-nummer',it:'IT-support och hanterade IT-tjänster',network:'Nätverksteknik och infrastruktur',cloud:'Molninfrastruktur och förvaltning',security:'Cyber- och nätverkssäkerhet',quick:'Snabblänkar',aboutUs:'Om oss',social:'Sociala medier',rights:'MEHErix. Alla rättigheter förbehålls',privacy:'Integritetspolicy',terms:'Användarvillkor',back:'Tillbaka till startsidan',careers:'Karriär',careerText:'Vi rekryterar inte för tillfället.',projects:'Projekt',projectText:'Vi fokuserar på IT-support, nätverksteknik, molninfrastruktur och cybersäkerhet.',explore:'Utforska våra tjänster',redirect:'Kontakta MEHErix',redirectText:'Använd vårt kontaktformulär för att skicka en förfrågan.',go:'Gå till kontaktformuläret'}
  };
  let opened=false,lang='en';
  const t=(key)=>copy[lang][key];
  function setOpen(next,restore=true){
    opened=Boolean(next&&mobile.matches);
    panel.classList.toggle('is-open',opened);
    panel.inert=mobile.matches&&!opened;
    button.setAttribute('aria-expanded',String(opened));
    button.setAttribute('aria-label',t(opened?'close':'open'));
    shade.hidden=!opened;
    document.documentElement.classList.toggle('mx-menu-open',opened);
    if(opened)close.focus();
    else if(restore&&mobile.matches)button.focus();
  }
  document.documentElement.classList.add('mx-ready');
  button.addEventListener('click',()=>setOpen(!opened));
  close.addEventListener('click',()=>setOpen(false));
  shade.addEventListener('click',()=>setOpen(false));
  panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false,false)));
  document.addEventListener('keydown',e=>{
    if(!opened)return;
    if(e.key==='Escape'){e.preventDefault();setOpen(false);}
    if(e.key==='Tab'){
      const nodes=[button,...Array.from(panel.querySelectorAll('button:not([disabled]),a[href],select:not([disabled])')).filter(x=>x.getClientRects().length)];
      const first=nodes[0],last=nodes[nodes.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  if(mobile.addEventListener)mobile.addEventListener('change',()=>setOpen(false,false));
  else mobile.addListener(()=>setOpen(false,false));
  function applyLanguage(value){
    lang=Object.prototype.hasOwnProperty.call(copy,value)?value:'en';
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-mx-label],[data-mx-i18n]').forEach(el=>{
      const key=el.dataset.mxLabel||el.dataset.mxI18n;
      if(t(key))el.textContent=t(key);
    });
    nav.setAttribute('aria-label',t('mainNav'));
    document.querySelector('.mx-footer')?.setAttribute('aria-label',t('footer'));
    button.setAttribute('aria-label',t(opened?'close':'open'));
    close.setAttribute('aria-label',t('close'));shade.setAttribute('aria-label',t('close'));
    if(language){language.value=lang;language.setAttribute('aria-label',t('lang'));}
    try{localStorage.setItem('meherix-lang',lang);}catch{}
    if(typeof window.changeLanguage==='function')window.changeLanguage(lang);
    document.dispatchEvent(new CustomEvent('mx-language-change',{detail:lang}));
  }
  let saved='en';
  try{saved=localStorage.getItem('meherix-lang')||'en';}catch{}
  applyLanguage(saved);setOpen(false,false);
  if(language)language.addEventListener('change',()=>applyLanguage(language.value));
  document.querySelectorAll('[data-mx-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();
