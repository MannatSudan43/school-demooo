// Page animations. Runs each time a sidebar page opens.
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE='cubic-bezier(.2,.8,.2,1)';
function play(selector,frames,step,duration=800){
  document.querySelectorAll(selector).forEach((el,i)=>el.animate(frames,{duration,delay:Math.min(i*step,600),easing:EASE,fill:'backwards'}));
}
function countUp(el){
  const end=Number(el.textContent);
  if(!end)return; // skips text such as "10-A"
  const start=performance.now();
  (function tick(now){
    const t=Math.max(0,Math.min((now-start)/1000,1));
    el.textContent=Math.round(end*(1-Math.pow(1-t,3)));
    if(t<1)requestAnimationFrame(tick);
  })(start);
}
const openPage=show;
show=function(name){
  openPage(name);
  scrollTo(0,0);
  if(calm)return;
  const up=[{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}];
  play('#main > *, #main .grid > .card',up,80);
  play('#main tbody tr',up,50,600);
  play('#main .bar',[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],90,1100);
  document.querySelectorAll('.stat b').forEach(countUp);
};
