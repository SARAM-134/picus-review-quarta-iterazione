/* Sequenza automatica delle funzionalità nella seconda slide. */
(() => {
  const slide=document.querySelector('.feature-slide');
  const items=[...document.querySelectorAll('.feature-item')];
  let timers=[];
  function clear(){timers.forEach(clearTimeout);timers=[];}
  window.startFeatureSequence=(index)=>{
    clear();
    if(index!==1){slide.classList.remove('feature-ready');return;}
    featureStep=0;
    items.forEach(item=>{item.hidden=true;});
    document.querySelector('.feature-guidance').textContent='Le Funzionalità Compaiono Automaticamente';
    slide.classList.remove('feature-ready');
    timers.push(setTimeout(()=>{if(current===1)slide.classList.add('feature-ready');},400));
    [2500,7500,12500].forEach(delay=>timers.push(setTimeout(()=>{
      if(current===1&&featureStep<items.length) advance();
    },delay)));
  };
})();
