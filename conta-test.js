/* Animazione della slide di qualità, senza alterare i valori dichiarati. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let token=0;
  window.animateTests = (index) => {
    token++;
    if(index!==5) return;
    const current=token;
    document.querySelectorAll('.slide:nth-of-type(6) .stat').forEach(el => {
      const final=el.dataset.final || el.textContent.trim();
      el.dataset.final=final;
      const match=final.match(/^(\d+)\/(\d+)$/);
      if(!match || reduce.matches){el.textContent=final;return;}
      el.setAttribute('aria-label',final);el.setAttribute('aria-live','off');
      const start=performance.now(),duration=1250,target=Number(match[1]);
      function tick(now){if(token!==current){el.textContent=final;return;}const t=Math.min(1,(now-start)/duration);const value=Math.round(target*(1-Math.pow(1-t,3)));el.textContent=`${value}/${match[2]}`;if(t<1)requestAnimationFrame(tick);else el.textContent=final;}
      requestAnimationFrame(tick);
    });
  };
})();
