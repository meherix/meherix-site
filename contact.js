(() => {
  const copy = {
    en:{title:"Let's discuss your IT needs.",sub:"Tell us what you need, and we'll help you find the right solution.",it:"IT Support & Managed IT Services",network:"Network Engineering & Infrastructure",cloud:"Cloud Infrastructure & Management",security:"Cybersecurity & Network Security",formTitle:"Send an inquiry",required:"Fields marked * are required.",name:"Full name *",email:"Email *",company:"Company / organization",service:"Service required",choose:"Select a service",other:"Other / not sure",message:"How can we help? *",placeholder:"Briefly describe your requirements.",privacy:"We use your details to respond to your inquiry. See our",policy:"Privacy Policy",sensitive:"Please do not include passwords or other sensitive information.",send:"Send inquiry",note:"We will contact you to discuss your requirements.",sending:"Sending…",success:"Message sent successfully. We will be in touch.",error:"Your message could not be sent. Please try again.",networkError:"Connection error. Please check your connection and try again.",invalid:"Please complete all required fields.",timeout:"The request timed out. Please check your connection and try again."},
    fi:{title:"Keskustellaan IT-tarpeistasi.",sub:"Kerro tarpeistasi, niin autamme löytämään sopivan ratkaisun.",it:"IT-tuki ja hallitut IT-palvelut",network:"Verkkosuunnittelu ja verkkoinfrastruktuuri",cloud:"Pilvi-infrastruktuuri ja hallinta",security:"Kyber- ja verkkoturvallisuus",formTitle:"Lähetä yhteydenottopyyntö",required:"Tähdellä (*) merkityt kentät ovat pakollisia.",name:"Koko nimi *",email:"Sähköposti *",company:"Yritys / organisaatio",service:"Tarvittava palvelu",choose:"Valitse palvelu",other:"Muu / en ole varma",message:"Miten voimme auttaa? *",placeholder:"Kuvaile tarpeitasi lyhyesti.",privacy:"Käytämme tietojasi vastataksemme yhteydenottoosi. Katso",policy:"tietosuojaselosteemme",sensitive:"Älä kirjoita salasanoja tai muita arkaluonteisia tietoja.",send:"Lähetä yhteydenottopyyntö",note:"Otamme sinuun yhteyttä keskustellaksemme tarpeistasi.",sending:"Lähetetään…",success:"Viesti lähetetty onnistuneesti. Otamme sinuun yhteyttä.",error:"Viestiä ei voitu lähettää. Yritä uudelleen.",networkError:"Yhteysvirhe. Tarkista yhteys ja yritä uudelleen.",invalid:"Täytä kaikki pakolliset kentät.",timeout:"Pyyntö aikakatkaistiin. Tarkista yhteys ja yritä uudelleen."},
    sv:{title:"Låt oss diskutera dina IT-behov.",sub:"Berätta vad du behöver så hjälper vi dig att hitta rätt lösning.",it:"IT-support och hanterade IT-tjänster",network:"Nätverksteknik och infrastruktur",cloud:"Molninfrastruktur och förvaltning",security:"Cyber- och nätverkssäkerhet",formTitle:"Skicka en förfrågan",required:"Fält markerade med * är obligatoriska.",name:"Fullständigt namn *",email:"E-post *",company:"Företag / organisation",service:"Önskad tjänst",choose:"Välj en tjänst",other:"Annat / inte säker",message:"Hur kan vi hjälpa dig? *",placeholder:"Beskriv kortfattat dina behov.",privacy:"Vi använder dina uppgifter för att svara på din förfrågan. Se vår",policy:"integritetspolicy",sensitive:"Ange inte lösenord eller andra känsliga uppgifter.",send:"Skicka förfrågan",note:"Vi kontaktar dig för att diskutera dina behov.",sending:"Skickar…",success:"Meddelandet har skickats. Vi återkommer till dig.",error:"Meddelandet kunde inte skickas. Försök igen.",networkError:"Anslutningsfel. Kontrollera anslutningen och försök igen.",invalid:"Fyll i alla obligatoriska fält.",timeout:"Tidsgränsen överskreds. Kontrollera anslutningen och försök igen."}
  };
  const form=document.querySelector('#meherix-contact-form'), button=document.querySelector('#send-btn'), status=document.querySelector('#form-status');
  let lang='en', pending=false, statusKey='', state='';
  const t=key=>copy[lang][key];
  function show(key,kind){statusKey=key;state=kind;status.className='form-status '+kind;status.textContent=t(key);}
  window.changeLanguage=value=>{
    lang=copy[value]?value:'en';
    document.querySelectorAll('[data-contact-i18n]').forEach(node=>{node.textContent=t(node.dataset.contactI18n);});
    document.querySelector('#message').placeholder=t('placeholder');
    button.textContent=t(pending?'sending':'send');
    if(statusKey)show(statusKey,state);
  };
  const requested=new URLSearchParams(location.search).get('service');
  if(['IT Support','Network Engineering','Cloud Infrastructure','Cybersecurity','Other'].includes(requested))form.elements.service.value=requested;
  form.addEventListener('submit',async e=>{
    e.preventDefault(); if(pending)return;
    const payload=Object.fromEntries(new FormData(form));
    for(const key of ['name','email','company','message'])payload[key]=(payload[key]||'').trim();
    if(!payload.name||!payload.email||!payload.message||!form.checkValidity()){show('invalid','error');return;}
    pending=true;button.disabled=true;button.textContent=t('sending');statusKey='';status.textContent='';status.className='form-status';
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload),signal:controller.signal});
      const result=await response.json();
      if(response.ok&&result.success){form.reset();show('success','success');}
      else show('error','error');
    }catch(error){show(error.name==='AbortError'?'timeout':'networkError','error');}
    finally{clearTimeout(timer);pending=false;button.disabled=false;button.textContent=t('send');}
  });
})();
