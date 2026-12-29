/* Стена работ за портретом: семь столбцов по дуге едут навстречу друг другу. v: ролик без звука, i: картинка. Клик открывает работу */
{
const W=250,GAP=18,SPEED=42;/* пикселей в секунду */
const COLS=[
'v:repair:repair v:belt-on:g-amz:1 v:year:s-year i:b5:brandbook:.8 v:lists:s-red i:s-online:s-online v:sp-lesson:speech',
'v:fire:fire v:chat:chat i:sp-feed:speech v:online:s-online i:b3:brandbook:.8 v:menu:s-red',
'v:article:s-red v:kpt:s-kpt i:brandbook:brandbook v:mama:mama v:meat:meat i:zscore:s-red v:belt-off:g-amz:1',
'i:b8:brandbook v:sp-diary:speech v:belt-drum:g-amz:1 v:course:s-red i:b4:brandbook:.8 v:samurai:samurai i:s-rech:s-rech',
'v:sailor:sailor i:speech:speech i:b1:brandbook:.8 v:pirads:s-red v:map:map i:red:red',
'i:g-amz:g-amz:1 v:rech:s-rech v:alalia:alalia i:adrenal:s-red i:b6:brandbook:.8',
'v:sp-courses:speech i:g-amz2:g-amz:1 i:find:s-red v:zprr:zprr i:b2:brandbook:.8'];
const TALL=['chat','map','alalia','mama','zprr'],WIDE=['sailor','meat','repair','fire','samurai'];
/* Chrome снижает частоту всей страницы до частоты роликов, поэтому там кадры рисуются на холст */
const CANVAS=!!(navigator.userAgentData&&HTMLVideoElement.prototype.requestVideoFrameCallback);
const paint=o=>{const v=o.v,c=document.createElement('canvas');let x;c.style.backgroundImage=`url(${v.getAttribute('poster')})`;v.replaceWith(c);v.removeAttribute('poster');
const f=()=>{if(!x){c.width=v.videoWidth;c.height=v.videoHeight;x=c.getContext('2d',{alpha:false})}x.drawImage(v,0,0);v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f);(window.wallFilms??=[]).push(v)};
const wall=$('wall'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,box=document.createElement('div');
const cols=COLS.map((s,c)=>{const e=document.createElement('div');e.className='wl';e.style.setProperty('--a',c-3);let y=0;
const t=s.split(' ').map(q=>{const[k,n,id,r]=q.split(':'),h=W/(r||(k==='v'?TALL.includes(n)?.5625:WIDE.includes(n)?1.7778:1.6:1.6)),a=document.createElement('a');
a.href=id==='brandbook'?'#brandbook':'#w-'+id;a.tabIndex=-1;a.style.height=h+'px';a.title=by(id).t;
a.innerHTML=k==='v'?`<video class="tv" muted loop playsinline preload="none" poster="video/w/${n}.webp?v=2" data-s="video/w/${n}.mp4?v=2"></video>`:`<img src="img/w/${n}.webp?v=2" alt="" decoding="async" draggable="false">`;
e.append(a);const o={a,h,y,v:a.querySelector('video')};if(o.v){o.v.muted=true;if(CANVAS)paint(o)}y+=h+GAP;return o});
box.append(e);const o={e,t,H:y,M:Math.max(...t.map(o=>o.h)),off:c*173,dir:c%2?1:-1,q:1,to:1};
e.onpointerenter=v=>{if(v.pointerType==='mouse')o.to=0};e.onpointerleave=()=>o.to=1;return o});
wall.append(box);
const put=c=>c.t.forEach(o=>{const y=((o.y+c.off)%c.H+c.H)%c.H-(c.H+c.M)/2;o.a.style.transform=`translate3d(0,${y.toFixed(2)}px,0)`});
cols.forEach(put);
/* играют только ролики, которые сейчас видны */
let on=false,last=0,raf=0,chk=0;
const films=()=>{const b=wall.parentNode.getBoundingClientRect(),go=on&&!still&&!$('dl').open&&!document.hidden;cols.forEach(c=>c.t.forEach(({a,v})=>{if(!v)return;let s=go;if(s){const r=a.getBoundingClientRect();s=r.bottom>Math.max(0,b.top)&&r.top<Math.min(innerHeight,b.bottom)&&r.right>(innerWidth>860?innerWidth*.26:0)&&r.left<innerWidth}
if(s){if(!v.src)v.src=v.dataset.s;if(v.paused)v.play().catch(()=>{})}else{if(!v.paused)v.pause();/* Safari: освобождаем память, пока стены не видно */if(!on&&!CANVAS&&v.hasAttribute('src')){v.removeAttribute('src');v.load()}}}))};
const tick=t=>{raf=0;const d=last?Math.min(t-last,60)/1000:0;last=t;if(!$('dl').open)cols.forEach(c=>{c.q+=(c.to-c.q)*Math.min(1,d*7);c.off+=d*SPEED*c.dir*c.q;put(c)});if(t-chk>300){chk=t;films()}run()};
const run=()=>{if(on&&!raf)raf=requestAnimationFrame(tick)};
if(!still)new IntersectionObserver(([e])=>{on=e.isIntersecting;last=0;if(on)run();else films()}).observe(wall.parentNode);
}
