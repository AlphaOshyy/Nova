(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
const play=document.getElementById('hello-play');
if(play){play.addEventListener('click',()=>{
 const video=document.getElementById('hello-video');if(!video||video.querySelector('iframe'))return;
 const frame=document.createElement('iframe');frame.title='Hello Babe short cover by Young Nova';frame.src='https://www.youtube-nocookie.com/embed/iUvZY9Nsc5w?autoplay=1';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';video.replaceChildren(frame);frame.focus();
});}
if(reduce.matches)return;
const hero=document.querySelectorAll('.hero-copy .eyebrow,.hero-copy .hero-line,.hero-copy .role-strip,.hero-copy .hero-note,.hero-copy .actions,.hero-copy .hero-actions,.artist-frame');
hero.forEach((el,i)=>{el.style.setProperty('--motion-delay',Math.min(i*95,380)+'ms');el.classList.add('motion-hero')});
if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;entry.target.classList.add('motion-enter');obs.unobserve(entry.target)}),{threshold:.12});
 document.querySelectorAll('.nova-feature-content,.nova-career-grid article,.nova-client-card,.hello-cover,.nova-artist-copy,.release-info,.connect-head').forEach((el,i)=>{el.style.setProperty('--motion-delay',(i%3)*70+'ms');obs.observe(el)});
 const wave=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('motion-visible',entry.isIntersecting)),{threshold:.15});
 document.querySelectorAll('.nova-feature-art').forEach(el=>wave.observe(el));
}
if(fine.matches){
 document.querySelectorAll('.nova-feature-content,.nova-career-grid article,.hello-info').forEach(el=>{
  el.classList.add('motion-spotlight');let raf=0,x=0,y=0;
  el.addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=el.getBoundingClientRect();el.style.setProperty('--spot-x',x-r.left+'px');el.style.setProperty('--spot-y',y-r.top+'px')})},{passive:true});
  el.addEventListener('pointerleave',()=>{if(raf)cancelAnimationFrame(raf);raf=0});
 });
}
})();