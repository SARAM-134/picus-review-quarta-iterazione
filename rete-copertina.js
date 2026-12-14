/* Rete della copertina, ispirata all'animazione della home PICUS. */
(() => {
  const stage = document.querySelector('.stage');
  const cover = document.querySelector('.slide');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'cover-network';
  canvas.setAttribute('aria-hidden', 'true');
  stage.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let width = 0, height = 0, points = [], frame;
  function resize() {
    const rect = stage.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(30, Math.min(52, Math.round(width * height / 22000)));
    points = Array.from({length: count}, (_, i) => ({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24,r:i%7===0?3.1:2.1}));
  }
  function draw() {
    ctx.clearRect(0,0,width,height);
    const intensity = cover.classList.contains('active') ? 1 : .65;
    for (const p of points) { p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>width)p.vx*=-1; if(p.y<0||p.y>height)p.vy*=-1; }
    for (let i=0;i<points.length;i++) {
      const a=points[i];
      for(let j=i+1;j<points.length;j++) { const b=points[j],d=Math.hypot(a.x-b.x,a.y-b.y); if(d<155){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(110,69,186,${(1-d/155)*.34*intensity})`;ctx.lineWidth=1;ctx.stroke();} }
      ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fillStyle=`rgba(105,54,190,${.58*intensity})`;ctx.fill();
    }
    frame=requestAnimationFrame(draw);
  }
  function update(){cancelAnimationFrame(frame);resize();if(!motion.matches)draw();else ctx.clearRect(0,0,width,height);}
  addEventListener('resize',update);motion.addEventListener('change',update);update();
})();
