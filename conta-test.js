(()=>{
const slide=document.querySelector('.qa6'),number=slide.querySelector('b'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let frame;
for(let i=0;i<64;i++){
 const p=document.createElement('i'),a=i*2.4,r=22+i%13*2;
 p.style.cssText='--x:'+Math.cos(a)*r+'vw;--y:'+Math.sin(a)*r+'vh;--d:'+i%9*.06+'s';
 slide.querySelector('.sparks').append(p);
}
window.animateTests=index=>{
 cancelAnimationFrame(frame);
 if(index!==5)return;
 const start=performance.now();
 function count(now){
 const t=reduce.matches?1:Math.min(1,(now-start)/1780);
 number.textContent=Math.round(734*(1-(1-t)**2));
 if(t<1)frame=requestAnimationFrame(count);
 }
 count(start);
};
if(location.hash==='#slide-6')show(5);
})();
(()=>{
 const choices=document.querySelectorAll('.qa6 .qchoices button');
 const example=document.querySelector('.qa6 .qexample');
 for(const button of choices){
   function select(){
     if(button.getAttribute('aria-pressed')==='true')return;
     for(const other of choices)other.setAttribute('aria-pressed',String(other===button));
     example.textContent=button.dataset.example;
     if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
       example.animate([{opacity:.2,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:280});
   }
   for(const event of ['mouseenter','focus','click'])button.addEventListener(event,select);
 }
})();
