/* Anteprime illustrative per le tre funzionalità della slide 2. */
(() => {
  const previews = [
    {title:'Utenti e misure',subtitle:'Area Banco',rows:[['Utenti','Account e ruoli'],['Catalogo','Misure disponibili'],['Stato','Attivo']]},
    {title:'Richieste OPT',subtitle:'Area Banco',rows:[['Pratica','REQ-000184'],['Misura','Accoglienza e ascolto'],['Appuntamento','Da calendarizzare']]},
    {title:'Monitoraggio',subtitle:'Area Banco',rows:[['Periodo','Trimestre corrente'],['Schede','Da verificare'],['Comunicazioni','Avvisi e promemoria']]}
  ];
  document.querySelectorAll('.feature-slide .feature-item').forEach((item,i)=>{
    const icon=item.querySelector('.feature-visual');const p=previews[i];if(!icon||!p)return;
    icon.tabIndex=0;icon.setAttribute('role','button');icon.setAttribute('aria-label','Mostra anteprima illustrativa: '+p.title);
    const panel=document.createElement('div');panel.className='feature-preview';panel.setAttribute('role','tooltip');
    panel.innerHTML=`<div class="feature-preview-top"><span class="feature-preview-mark">P</span><span><b>PICUS</b><small>${p.subtitle}</small></span><i>Anteprima Illustrativa</i></div><div class="feature-preview-content"><strong>${p.title}</strong>${p.rows.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>`;
    item.appendChild(panel);
    icon.addEventListener('click',()=>{const open=item.classList.toggle('preview-open');icon.setAttribute('aria-expanded',String(open));});
    icon.setAttribute('aria-expanded','false');
    icon.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();icon.click();}if(e.key==='Escape'){item.classList.remove('preview-open');icon.setAttribute('aria-expanded','false');}});
  });
})();
