(()=>{'use strict';
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const coarse=window.matchMedia?.('(pointer: coarse)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

const progress=document.createElement('div');progress.className='nova-progress';document.body.appendChild(progress);
addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(max||1)))+')'},{passive:true});

if(!coarse&&!reduced){
 const cursor=document.createElement('div'),trail=document.createElement('div');cursor.className='nova-cursor';trail.className='nova-cursor-trail';document.body.append(cursor,trail);
 let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my,tx=mx,ty=my;
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
 const loop=()=>{cx+=(mx-cx)*.2;cy+=(my-cy)*.2;tx+=(mx-tx)*.08;ty+=(my-ty)*.08;cursor.style.left=cx+'px';cursor.style.top=cy+'px';trail.style.left=tx+'px';trail.style.top=ty+'px';requestAnimationFrame(loop)};loop();
 $$('a,button,.release-cover,.artist-frame').forEach(el=>{el.addEventListener('mouseenter',()=>cursor.classList.add('active'));el.addEventListener('mouseleave',()=>cursor.classList.remove('active'))});
}
const field=document.createElement('div');field.className='nova-field';field.setAttribute('aria-hidden','true');document.body.appendChild(field);
const core=document.createElement('span');core.className='field-core';field.appendChild(core);
const dots=[];for(let i=0;i<46;i++){const d=document.createElement('i');field.appendChild(d);dots.push({el:d,x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.14,vy:(Math.random()-.5)*.14})}
let mx=innerWidth/2,my=innerHeight/2,fx=mx,fy=my;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
const animate=()=>{if(!coarse&&!reduced){fx+=(mx-fx)*.045;fy+=(my-fy)*.045;core.style.left=fx+'px';core.style.top=fy+'px';dots.forEach(d=>{const dx=mx-d.x,dy=my-d.y,dist=Math.hypot(dx,dy),pull=Math.max(0,1-dist/320);d.vx+=(dx/(dist||1))*.0015*pull;d.vy+=(dy/(dist||1))*.0015*pull;d.vx*=.996;d.vy*=.996;d.x+=d.vx*16;d.y+=d.vy*16;if(d.x<0||d.x>innerWidth)d.vx*=-1;if(d.y<0||d.y>innerHeight)d.vy*=-1;d.el.style.left=d.x+'px';d.el.style.top=d.y+'px';d.el.style.opacity=.23+pull*.64})}requestAnimationFrame(animate)};if(!coarse&&!reduced)animate();

if(!reduced&&'IntersectionObserver'in window){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ob.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -5% 0px'});$$('.music,.about,.contact,.release,.track,.socials a').forEach(e=>{e.classList.add('reveal');ob.observe(e)})}

if(!coarse&&!reduced){$$('.release').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(1400px) rotateX('+(-y*1.4).toFixed(2)+'deg) rotateY('+(x*1.4).toFixed(2)+'deg) translateY(-3px)' });card.addEventListener('mouseleave',()=>card.style.transform='')});
 const frame=$('.artist-frame');frame?.addEventListener('mousemove',e=>{const r=frame.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;frame.style.transform='perspective(1000px) rotateX('+(-y*2).toFixed(2)+'deg) rotateY('+(x*2).toFixed(2)+'deg)' });frame?.addEventListener('mouseleave',()=>frame.style.transform='');
 $$('a.button').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform='translate('+(x*.12)+'px,'+(y*.16)+'px)'});b.addEventListener('mouseleave',()=>b.style.transform='')})
}


if(!reduced)document.body.classList.add('cinematic-ready');
const thumbnail=$('.hello-thumbnail');if(thumbnail){let attempt=0;const failure=()=>{if(!attempt++){thumbnail.src='https://i.ytimg.com/vi/iUvZY9Nsc5w/hqdefault.jpg'}else{thumbnail.classList.remove('ready');thumbnail.hidden=true}};const loaded=()=>{if(thumbnail.naturalWidth<300)failure();else thumbnail.classList.add('ready')};thumbnail.addEventListener('load',loaded);thumbnail.addEventListener('error',failure);if(thumbnail.complete){if(thumbnail.naturalWidth)loaded();else failure()}}
const dialog=$('#art-dialog'),full=$('#art-full'),label=$('#art-label'),counter=$('#art-count');let gallery=[],index=0,opener=null,token=0;
function showArt(i){if(!gallery.length||!full)return;index=(i+gallery.length)%gallery.length;const art=gallery[index],current=++token;full.removeAttribute('src');full.alt=art.name+' artwork';label.textContent=art.name;counter.textContent=(index+1)+' / '+gallery.length;const img=new Image();img.onload=()=>{if(current===token)full.src=art.url};img.onerror=()=>{if(current===token)label.textContent=art.name+' / UNAVAILABLE'};img.src=art.url}
$('#art-close')?.addEventListener('click',()=>dialog.close());$('#art-prev')?.addEventListener('click',()=>showArt(index-1));$('#art-next')?.addEventListener('click',()=>showArt(index+1));dialog?.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showArt(index+(e.key==='ArrowRight'?1:-1))}});dialog?.addEventListener('close',()=>{token++;full.removeAttribute('src');opener?.focus()});
$$('.release').forEach(release=>{const cover=$('[data-artwork]',release),img=$('img',cover),label=$('.artwork-label',cover),tracks=$$('.track',release);if(!img||!label)return;const items=[{name:$('.release-heading h3',release).textContent,url:img.getAttribute('src')},...tracks.map(t=>({name:t.dataset.track,url:t.dataset.art}))];let selected=0,seq=0;
function select(i){const item=items[i],request=++seq;cover.classList.add('artwork-changing');const preload=new Image();preload.onload=()=>{if(request!==seq)return;selected=i;img.src=item.url;img.alt=item.name+' artwork by Young Nova';label.textContent=item.name+(i?' / TRACK ARTWORK':' / ALBUM ARTWORK');tracks.forEach((t,n)=>{t.classList.toggle('selected',n+1===i);t.setAttribute('aria-pressed',String(n+1===i))});cover.classList.remove('artwork-changing')};preload.onerror=()=>{if(request===seq){label.textContent='ARTWORK UNAVAILABLE / RETRY';cover.classList.remove('artwork-changing')}};preload.src=item.url}
tracks.forEach((t,i)=>t.addEventListener('click',()=>select(i+1)));$('.art-reset',release)?.addEventListener('click',()=>select(0));$('.art-expand',release)?.addEventListener('click',e=>{if(!dialog||typeof dialog.showModal!=='function'){window.open(items[selected].url,'_blank','noopener');return}gallery=items;opener=e.currentTarget;dialog.showModal();showArt(selected)})});
// Refined release tilt and track micro-interactions
if(!coarse&&!reduced){
$$('.release').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(1600px) rotateX('+(-y*2.2).toFixed(2)+'deg) rotateY('+(x*2.2).toFixed(2)+'deg) translateY(-4px)';card.style.setProperty('--tilt-x',(x*100).toFixed(1)+'%');card.style.setProperty('--tilt-y',(y*100).toFixed(1)+'%')});card.addEventListener('mouseleave',()=>{card.style.transform='';card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y')})});
$$('.track').forEach(track=>{track.addEventListener('mousemove',e=>{const r=track.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;track.style.transform='translateX(4px) perspective(700px) rotateY('+(x*1.5).toFixed(2)+'deg) rotateX('+(-y*1).toFixed(2)+'deg)'});track.addEventListener('mouseleave',()=>track.style.transform='')});
}

})();
