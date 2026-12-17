(()=>{
const slide=slides[7],canvas=slide.querySelector('canvas'),ctx=canvas.getContext('2d'),next=document.querySelector('#next'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let start,closing,frame,w,h;
function resize(){
 const d=Math.min(2,devicePixelRatio||1);
 w=canvas.clientWidth;h=canvas.clientHeight;
 canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);
}
function draw(now){
 if(!slide.classList.contains("active"))return;
 const t=reduce.matches?0:(now-start)/1000;
 const u=closing==null?0:reduce.matches?1:Math.min(1,(now-closing)/1350);
 const m=u*u*(3-2*u),x=w/2+slide.clientWidth*.28*(1-m),y=h/2;
 ctx.clearRect(0,0,w,h);
 if(w<751&&!m)return;
 const r=Math.min(w*.33,h*.44)*.5;
 for(let j=0;j<8;j++){
 const a=j*Math.PI/4+t*.075,amp=1+.14*Math.sin(t+j);
 ctx.beginPath();
 for(let i=0;i<=70;i++){
 const f=i/70,b=a+f*1.35+.23*Math.sin(t*.8+f*6+j),radius=r*(.73+f*f*3.1)*amp;
 const px=x+Math.cos(b)*radius,py=y+Math.sin(b)*radius*.92;
 ctx.lineTo(px,py);
 if(i%10===0){
 ctx.fillStyle=m>.5?'#f4dbff':'#8c48eb';
 ctx.globalAlpha=(.42+.4*m)*Math.min(1,Math.max(0,(px/w-.51)*6+m))*Math.min(1,t*1.3+Number(reduce.matches));
 ctx.fillRect(px-1.6,py-1.6,3.2,3.2);
 }
 }
 const g=ctx.createLinearGradient(0,0,w,0);
 g.addColorStop(0,'transparent');g.addColorStop(.48*(1-m), 'transparent');g.addColorStop(.7,m>.5?'#debaff':'#9351ee');g.addColorStop(1,'transparent');
 ctx.globalAlpha=.36;ctx.strokeStyle=g;ctx.lineWidth=1.3;ctx.stroke();
 ctx.setLineDash([3,190]);ctx.lineDashOffset=t*58;ctx.lineCap='round';ctx.lineWidth=4;ctx.globalAlpha=.95;ctx.stroke();ctx.setLineDash([]);
 }
 if(!reduce.matches)frame=requestAnimationFrame(draw);
}
window.resetClosing=()=>{
 cancelAnimationFrame(frame);closing=null;slide.classList.remove('signed');next.disabled=false;
 if(slide.classList.contains("active")){resize();start=performance.now();draw(start);}
};
window.closeReview=()=>{
 if(closing!=null)return;
 closing=performance.now();
 slide.classList.add('signed');next.disabled=true;
 cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);
};
addEventListener('resize',()=>{if(slide.classList.contains("active")){resize();cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}});
const target=location.hash.match(/^#slide-([1-9]|10)$/);if(target)show(Number(target[1])-1);
})();
