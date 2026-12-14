/* Anima solo il valore dichiarato, rispettando la riduzione del movimento. */
(() => {
 let sequence=0;
 window.animatePerformance=index=>{
  sequence++;if(index!==4)return;
  const value=document.querySelector('.performance-number');if(!value)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){value.textContent='322';return;}
  const id=sequence,start=performance.now(),duration=1300;
  function tick(now){if(sequence!==id){value.textContent='322';return;}const t=Math.min(1,(now-start)/duration);value.textContent=String(Math.round(322*(1-Math.pow(1-t,3))));if(t<1)requestAnimationFrame(tick);}
  requestAnimationFrame(tick);
 };
})();
