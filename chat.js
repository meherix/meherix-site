(() => {
  const launcher=document.querySelector('#meherix-chat-launcher'),widget=document.querySelector('#meherix-chat-widget'),close=document.querySelector('#meherix-chat-close'),messages=document.querySelector('#meherix-chat-messages'),input=document.querySelector('#meherix-chat-input'),send=document.querySelector('#meherix-chat-send');
  if(!launcher)return;
  const copy={
    en:{title:'MEHErix Assistant',subtitle:'Ask about our services',open:'Open MEHErix Assistant',close:'Close chat',input:'Type your question…',send:'Send',hello:'Hello! Ask me about IT support, networking, cloud services, cybersecurity or getting started.',price:'Pricing depends on the scope, requirements and level of support.',contact:'Use our inquiry form to contact us.',how:'We work in three steps: consult and assess, plan and implement, maintain and support.',security:'We offer firewall and device protection, security monitoring and vulnerability assessments.',cloud:'We help with cloud setup, migration, administration, monitoring and Microsoft Azure.',network:'We help with network design, installation, Wi-Fi, routers, switches, cabling, site surveys and troubleshooting.',it:'We provide remote and on-site support, Microsoft 365, device management and user access management.',services:'Our services cover managed IT, network engineering, cloud infrastructure and cybersecurity.',fallback:'Ask me about IT support, networking, cloud services, cybersecurity, pricing or how we work.',link:'Send an inquiry',see:'See our services',work:'How we work'},
    fi:{title:'MEHErix-avustaja',subtitle:'Kysy palveluistamme',open:'Avaa MEHErix-avustaja',close:'Sulje keskustelu',input:'Kirjoita kysymyksesi…',send:'Lähetä',hello:'Hei! Kysy IT-tuesta, verkoista, pilvipalveluista, kyberturvallisuudesta tai yhteistyön aloittamisesta.',price:'Hinta riippuu työn laajuudesta, vaatimuksista ja tuen tasosta.',contact:'Ota meihin yhteyttä yhteydenottolomakkeella.',how:'Toimimme kolmessa vaiheessa: kartoitus ja arviointi, suunnittelu ja toteutus sekä ylläpito ja tuki.',security:'Tarjoamme palomuuri- ja laitesuojausta, tietoturvan valvontaa ja haavoittuvuuksien arviointia.',cloud:'Autamme pilvipalvelujen käyttöönotossa, siirroissa, hallinnassa, valvonnassa ja Microsoft Azuressa.',network:'Autamme verkkojen suunnittelussa, asennuksessa, Wi-Fi-verkoissa, reitittimissä, kytkimissä, kaapeloinnissa, kohdekartoituksissa ja vianetsinnässä.',it:'Tarjoamme etä- ja lähitukea, Microsoft 365 -palveluja, laitehallintaa ja käyttöoikeuksien hallintaa.',services:'Palveluihimme kuuluvat IT-tuki, verkkosuunnittelu, pilvi-infrastruktuuri ja kyberturvallisuus.',fallback:'Kysy IT-tuesta, verkoista, pilvipalveluista, kyberturvallisuudesta, hinnoista tai toimintatavoistamme.',link:'Lähetä yhteydenottopyyntö',see:'Tutustu palveluihin',work:'Näin toimimme'},
    sv:{title:'MEHErix-assistent',subtitle:'Fråga om våra tjänster',open:'Öppna MEHErix-assistenten',close:'Stäng chatten',input:'Skriv din fråga…',send:'Skicka',hello:'Hej! Fråga mig om IT-support, nätverk, molntjänster, cybersäkerhet eller hur du kommer igång.',price:'Priset beror på omfattningen, kraven och supportnivån.',contact:'Använd vårt kontaktformulär för att kontakta oss.',how:'Vi arbetar i tre steg: rådgivning och bedömning, planering och genomförande samt underhåll och support.',security:'Vi erbjuder brandväggs- och enhetsskydd, säkerhetsövervakning och sårbarhetsbedömningar.',cloud:'Vi hjälper till med molninstallation, migrering, administration, övervakning och Microsoft Azure.',network:'Vi hjälper till med nätverksdesign, installation, Wi-Fi, routrar, switchar, kablage, platsinventering och felsökning.',it:'Vi erbjuder fjärrsupport och support på plats, Microsoft 365, enhetshantering och behörighetshantering.',services:'Våra tjänster omfattar hanterad IT, nätverksteknik, molninfrastruktur och cybersäkerhet.',fallback:'Fråga mig om IT-support, nätverk, molntjänster, cybersäkerhet, priser eller hur vi arbetar.',link:'Skicka en förfrågan',see:'Utforska tjänster',work:'Så arbetar vi'}
  };
  let lang='en',opened=false;
  const t=k=>copy[lang][k];
  function add(text,kind,key){
    const row=document.createElement('div');row.className='meherix-msg meherix-'+kind;row.textContent=text;
    if(key&&key!=='hello'){
      let url='contact.html#inquiry',caption=t('link');
      if(key==='how'){url='#how';caption=t('work');}
      if(key==='services'){url='#services';caption=t('see');}
      const link=document.createElement('a');link.href=url;link.textContent=caption;link.addEventListener('click',()=>toggle(false));row.append(' ',link);
    }
    messages.append(row);messages.scrollTop=messages.scrollHeight;
  }
  function toggle(value){
    opened=value;widget.style.display=opened?'flex':'none';launcher.setAttribute('aria-expanded',String(opened));
    if(opened){if(!messages.childElementCount)add(t('hello'),'bot','hello');close.focus();}
    else launcher.focus();
  }
  const topics=[['price',/price|cost|pricing|hinta|pris/],['contact',/contact|email|reach|yhtey|kontakt/],['how',/how we work|process|steps|näin toimimme|hur arbetar/],['security',/cyber|security|firewall|vulnerab|incident|tietoturva|kyber|säkerhet/],['cloud',/cloud|azure|migration|pilvi|moln/],['network',/network|wifi|wi-fi|switch|router|cablin|verkko|nätverk/],['it',/it support|helpdesk|device|endpoint|microsoft 365|identity|access|iam|it-tuki|it-support/],['services',/service|palvelu|tjänst/],['hello',/^(hi|hello|hei|moikka|hej)[! .?]*$/]];
  function submit(){const value=input.value.trim();if(!value)return;input.value='';add(value,'user');const key=topics.find(([,pattern])=>pattern.test(value.toLowerCase()))?.[0]||'fallback';add(t(key),'bot',key);input.focus();}
  launcher.addEventListener('click',()=>toggle(!opened));close.addEventListener('click',()=>toggle(false));send.addEventListener('click',submit);
  input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit();}});
  document.addEventListener('keydown',e=>{if(opened&&e.key==='Escape'){e.preventDefault();toggle(false);}});
  document.addEventListener('mx-language-change',e=>{
    lang=copy[e.detail]?e.detail:'en';
    widget.querySelector('.chat-title').textContent=t('title');widget.querySelector('.chat-subtitle').textContent=t('subtitle');
    widget.setAttribute('aria-label',t('title'));launcher.setAttribute('aria-label',t('open'));close.setAttribute('aria-label',t('close'));input.placeholder=t('input');input.setAttribute('aria-label',t('input'));send.textContent=t('send');
    if(messages.childElementCount){messages.replaceChildren();if(opened)add(t('hello'),'bot','hello');}
  });
})();
