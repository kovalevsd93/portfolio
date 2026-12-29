{
const tg=t=>`${TG}?text=${encodeURIComponent(t)}`;
/* цвет проявляется, когда работа в середине экрана */
const eye=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'-28% 0px -28% 0px'});
const watch=()=>document.querySelectorAll('.dev:not([data-w])').forEach(d=>{d.dataset.w=1;eye.observe(d)});
/* услуги */
const fig=i=>{const x=by(i);return`<figure><a href="${go(x)}"><div class="fr dev${x.v?' ply':''}"><img src="${pic(x)}" alt=""></div><figcaption><b>${x.t}.</b> ${x.s}</figcaption></a></figure>`};
/* показ сайта: окно браузера с живой записью и списком разделов */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const siteV=x=>x.id.slice(2),VV='?v=2';/* метка новых записей */
/* лендинги: длинная картинка страницы [ширина, высота] и начало каждого раздела на ней */
const LP={'s-year':[1200,11467],'s-rech':[1200,10476],'s-kpt':[1200,9162],'s-online':[1200,6673]},
LPY={'s-year':[0,730,1767,2803,4830,6713],'s-rech':[0,757,3303,4036,5197,7584,8259,8914],'s-kpt':[0,1175,2052,3441,4365,4986,6575],'s-online':[0,617,1121,1609,2489,5119,5832]};
const lpD=i=>(LP[i][1]/LP[i][0]-.63)*4.8;
const lpImg=i=>{const k=i.slice(2),[w,h]=LP[i];return`<picture><source media="(max-width:860px)" srcset="img/lp-${k}-m.webp?v=2"><img class="lpg" style="--d:${lpD(i).toFixed(1)}s" src="img/lp-${k}.webp?v=2" width="${w}" height="${h}" alt="" draggable="false" decoding="async"></picture>`};
const bar=x=>`<div class="bb"><i></i><i></i><i></i><span>${x.u||x.t}</span>`;
const tour=x=>{const red=TOURS[x.id],c=(k,t)=>`<button type="button" data-k="${k}"><span>${t}</span></button>`;
return`<div class="tour" data-t="${x.id}"><div class="br">${bar(x)}<button type="button" class="pp"></button></div><div class="scr${red?'':' pg'}">${red?'<video class="tv" muted playsinline preload="none"></video>':lpImg(x.id)}</div></div><p class="cap" aria-live="polite"></p><div class="tl${red?' gr':''}">${red?red.map(([h,l])=>`<div role="group" aria-label="${h}"><h4>${h}</h4>${l.map(([k,t])=>c(k,t)).join('')}</div>`).join(''):PARTS[siteV(x)].map((t,i)=>c(siteV(x)+i,t)).join('')}</div></div>`};
const IC=['<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>','<svg viewBox="0 0 24 24"><path d="M8 6l10 6-10 6z"/></svg>'];
const seen=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;v._in=e.isIntersecting;live(v)}),{threshold:.35});
const live=v=>{if(v._go)return v._go();if(v._in&&!v._off&&(!dl.open||dl.contains(v)))v.play().catch(()=>{});else v.pause()};
const liveAll=()=>{document.querySelectorAll('.tour .tv,.rl .tv').forEach(live);document.querySelectorAll('.scr.pg').forEach(b=>b._go&&b._go())};
/* лендинг листается так же, как на главной: картинку двигает сам браузер, поэтому без рывков */
const pgSeen=new IntersectionObserver(es=>es.forEach(e=>{e.target._in=e.isIntersecting;e.target._go()}),{threshold:.2});
/* та же кривая, что в @keyframes lpg: доля времени от 4% до 95% и доля прокрутки */
const lpB=(a,b,u)=>3*(1-u)*(1-u)*u*a+3*(1-u)*u*u*b+u*u*u;
const lpFind=(a,b,q)=>{let l=0,h=1;for(let i=0;i<24;i++){const m=(l+h)/2;lpB(a,b,m)<q?l=m:h=m}return(l+h)/2};
const lpT=p=>p<=0?.02:.04+.91*lpB(.12,.88,lpFind(.04,.96,Math.min(1,p))),lpP=t=>t<=.04?0:t>=.95?1:lpB(.04,.96,lpFind(.12,.88,(t-.04)/.91));
function pageOn(el){const i=el.dataset.t,box=el.querySelector('.scr'),im=box.querySelector('.lpg'),pp=el.querySelector('.pp'),tl=el.querySelector('.tl'),bs=[...tl.querySelectorAll('button')],D=lpD(i)*1000,max=LP[i][1]-LP[i][0]*.625,Y=LPY[i].map(y=>Math.min(1,y/max));let n=-1,off=calm,glide=0,tm=0,hold=0;
el.querySelector('.cap').hidden=true;
const an=()=>im.getAnimations()[0],mark=k=>{if(k===n)return;if(bs[n]){bs[n].removeAttribute('aria-current');bs[n].style.removeProperty('--q')}n=k;bs[k].setAttribute('aria-current','true');if(tl.scrollWidth>tl.clientWidth+4)tl.scrollTo({left:bs[k].getBoundingClientRect().left-tl.getBoundingClientRect().left+tl.scrollLeft-24,behavior:calm?'auto':'smooth'})};
const tick=()=>{const a=an();if(!a||glide)return;const p=lpP((a.currentTime%D)/D);let k=Y.length-1;while(k&&p<Y[k]-.004)k--;mark(k);const e=k+1<Y.length?Y[k+1]:1;bs[k].style.setProperty('--q',e>Y[k]?Math.min(1,Math.max(0,(p-Y[k])/(e-Y[k]))):1)};
const ic=()=>{pp.innerHTML=IC[+off];pp.setAttribute('aria-label',off?'Включить показ':'Остановить показ')};
box._go=()=>{const on=box._in&&!off&&!glide&&!hold&&!document.hidden&&(!dl.open||dl.contains(box));box.classList.toggle('run',on);clearInterval(tm);if(on)tm=setInterval(tick,120)};
const go=k=>{const a=an();cancelAnimationFrame(glide);clearTimeout(hold);glide=hold=0;off=calm;ic();if(!a){im.style.transform=`translateY(${-Y[k]*max/LP[i][1]*100}%)`;mark(k);return}
mark(k);const f=lpP((a.currentTime%D)/D),t0=performance.now(),ms=Math.min(1100,450+Math.abs(Y[k]-f)*1400);box.classList.remove('run');
const st=t=>{const q=Math.min(1,(t-t0)/ms),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;a.currentTime=Math.max(.02,lpT(f+(Y[k]-f)*e))*D;if(q<1)glide=requestAnimationFrame(st);else{glide=0;hold=setTimeout(()=>{hold=0;box._go()},1200)}};glide=requestAnimationFrame(st)};
bs.forEach((b,k)=>b.onclick=()=>go(k));const tog=()=>{off=!off;ic();box._go()};pp.onclick=tog;box.onclick=tog;ic();mark(0);pgSeen.observe(box)}
function tourOn(root){root.querySelectorAll('.tour:not([data-on])').forEach(el=>{el.dataset.on=1;if(LP[el.dataset.t])return pageOn(el);const x=by(el.dataset.t),red=TOURS[x.id],v=el.querySelector('video'),pp=el.querySelector('.pp'),bs=[...el.querySelectorAll('.tl button')],L=red?red.flatMap(g=>g[1]):PARTS[siteV(x)].map((t,i)=>[siteV(x)+i,t,'']);let n=-1;v._off=calm;
const mark=i=>{if(i===n)return;if(bs[n]){bs[n].removeAttribute('aria-current');bs[n].style.removeProperty('--q')}n=i;const b=bs[i];b.setAttribute('aria-current','true');const tl=el.querySelector('.tl');if(tl.scrollWidth>tl.clientWidth+4)tl.scrollTo({left:b.getBoundingClientRect().left-tl.getBoundingClientRect().left+tl.scrollLeft-24,behavior:calm?'auto':'smooth'})};
/* новый экран проявляется поверх старого, следующий загружается заранее */
const nxt=document.createElement('video');nxt.muted=true;nxt.preload='auto';
const melt=()=>{const s=v.parentNode;s.querySelectorAll('.mlt').forEach(c=>c.remove());if(calm||n<0||v.readyState<2)return;const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.className='mlt'+(el.classList.contains('ph1')?' mp':'');c.getContext('2d').drawImage(v,0,0);s.append(c);let done=0;const out=()=>{if(done++)return;c.classList.add('go');setTimeout(()=>c.remove(),650)};v.addEventListener('loadeddata',()=>requestAnimationFrame(out),{once:true});setTimeout(out,2500)};
v.addEventListener('playing',()=>{if(n>=0){const u=`video/t/${L[(n+1)%L.length][0]}.mp4${VV}`;if(nxt.dataset.u!==u){nxt.dataset.u=u;nxt.src=u}}});
const load=i=>{melt();mark(i);const k=L[i][0];el.classList.toggle('ph1',/phone$/.test(k));v.poster=`video/t/${k}.jpg${VV}`;v.src=`video/t/${k}.mp4${VV}`;el.querySelector('.cap').textContent=L[i][2];live(v)};
if(!red)el.querySelector('.cap').hidden=true;load(0);v.onended=()=>load((n+1)%L.length);
v.ontimeupdate=()=>bs[n].style.setProperty('--q',v.currentTime/(v.duration||1));
bs.forEach((b,i)=>b.onclick=()=>{v._off=false;load(i)});
const ic=()=>{const p=v._off;pp.innerHTML=IC[+p];pp.setAttribute('aria-label',p?'Включить показ':'Остановить показ')};ic();v.addEventListener('play',ic);
const tog=()=>{v._off=!v._off;ic();live(v)};pp.onclick=tog;v.onclick=tog;seen.observe(v)})}
const mini=i=>{const x=by(i),k=siteV(x);return`<a class="wk mini" href="${go(x)}"><div class="br dev">${bar(x)}</div><div class="scr pg">${lpImg(i)}</div></div><b>${x.t}</b><span>${x.s}. Внутри: ${PARTS[k].slice(1).map(t=>t==='GitHub'?t:t[0].toLowerCase()+t.slice(1)).join(', ')}</span></a>`};
/* проекты */
const pts=x=>x.p?`<ul>${x.p.map(q=>`<li>${q}</li>`).join('')}</ul>`:'';
const info=(x,more='')=>`<div class="info"><h3>${x.t}</h3><div><p>${x.d}</p>${pts(x)}${link(x)}${more}</div></div>`;
const vf=i=>{const x=by(i);return`<figure><div class="dev">${film(x)}</div><figcaption><b>${x.t}.</b> ${x.s}</figcaption></figure>`};
/* рилс играет сам без звука, звук по кнопке или по нажатию на ролик */
const rl=i=>{const x=by(i);return`<figure class="rl"><div class="rv"><video class="tv" muted loop playsinline preload="none" poster="video/${x.v}.jpg" src="video/${x.v}.mp4" aria-label="${x.t}"></video><img class="po" src="video/${x.v}.jpg" alt="" loading="lazy" decoding="async"><button type="button" class="rp"></button><button type="button" class="rs"></button></div><figcaption><a href="${go(x)}"><b>${x.t}.</b> ${x.s}</a></figcaption></figure>`};
/* анимация без звука: играет сама, пауза по кнопке или по нажатию */
const clips=x=>`<div class="gx">${x.cl.map(([v,t])=>`<figure class="rl"><div class="rv mute"><video class="tv" muted loop playsinline preload="none" poster="video/${v}.jpg" src="video/${v}.mp4" aria-label="${t}"></video><img class="po" src="video/${v}.jpg" alt="" loading="lazy" decoding="async"><button type="button" class="rp"></button><button type="button" class="rs"></button></div><figcaption>${t}</figcaption></figure>`).join('')}${x.m.map((n,i)=>`<figure><img src="img/${n}.jpg" alt="${x.t}, карточка ${i+1}" loading="lazy" decoding="async"><figcaption>Карточка для Amazon</figcaption></figure>`).join('')}</div>`;
const SI=['<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4"/></svg>','<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10zM16.5 9.5a4 4 0 0 1 0 5M19 7a8 8 0 0 1 0 10"/></svg>'];
const RL=[],edge=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.firstElementChild;v._in=e.intersectionRatio>.01;v._go()}),{threshold:[0,.02,.1]});
function reelsOn(root){const L=[...root.querySelectorAll('.rl')].map(f=>({v:f.querySelector('video'),p:f.querySelector('.rp'),s:f.querySelector('.rs')}));
const ic=o=>{o.ic=ic;o.p.innerHTML=IC[+o.v._off];o.p.setAttribute('aria-label',o.v._off?'Включить ролик':'Остановить ролик');o.s.innerHTML=SI[+!o.v.muted];o.s.setAttribute('aria-label',o.v.muted?'Включить звук':'Выключить звук');o.s.classList.toggle('on',!o.v.muted)};
RL.push(...L);const hush=k=>RL.forEach(o=>{if(o!==k&&!o.v.muted){o.v.muted=true;ic(o)}});
L.forEach(o=>{const{v,p,s}=o,box=v.parentNode;v.muted=true;v._off=calm;ic(o);
/* играет, пока виден хоть краем; пока нет живого кадра, поверх лежит обложка */
let busy=0,n=0;const want=()=>v.isConnected&&v._in&&!v._off&&!document.hidden&&(!dl.open||dl.contains(v));
v._go=()=>{if(!want()){if(!v.paused)v.pause();if(!v._in){box.classList.remove('go');if(!v.muted){v.muted=true;ic(o)}}return}
if(!v.paused||busy)return;busy=1;v.play().then(()=>{n=0},e=>{if(e.name==='NotAllowedError'&&!v.muted){v.muted=true;ic(o)}if(n++<5)setTimeout(v._go,250*n)}).finally(()=>{busy=0;if(!want()&&!v.paused)v.pause()})};
v.addEventListener('timeupdate',()=>{if(v._in&&!v.paused&&v.readyState>1&&v.currentTime>0)box.classList.add('go')});v.addEventListener('emptied',()=>box.classList.remove('go'));v.addEventListener('pause',()=>setTimeout(v._go,200));
p.onclick=()=>{v._off=!v._off;ic(o);live(v)};
s.onclick=v.onclick=()=>{if(v.muted){hush(o);document.querySelectorAll('video:not(.tv)').forEach(q=>q.pause());v.muted=false;v._off=false;v.currentTime=0;live(v)}else v.muted=true;ic(o)};if(box.classList.contains('mute'))v.onclick=p.onclick;edge.observe(box)});}
const wake=()=>RL.forEach(o=>o.v._go());['touchend','scrollend'].forEach(e=>addEventListener(e,wake,{passive:true,capture:true}));addEventListener('pageshow',wake);document.addEventListener('visibilitychange',wake);
document.addEventListener('play',e=>{if(!e.target.classList.contains('tv'))RL.forEach(o=>{if(!o.v.muted){o.v.muted=true;o.ic(o)}})},true);
const card=(i,ph)=>{const x=by(i);return`<a class="wk" href="${go(x)}"><div class="fr dev${ph?' pf':''}">${img(x.m[0])}</div><b>${x.t}</b><span>${x.s}</span></a>`};
const pics=(id,l)=>l.map(([n,r])=>`<a class="dev" href="#w-${id}" style="--r:${r}" aria-label="${by(id).t}">${img(n)}</a>`).join('');
const part=(t,d,h,a)=>`<article class="case prt"><div class="mlh"><h3>${a?a+t+'</a>':t}</h3><p>${d}</p></div>${h}</article>`;
/* медицинская анимация: вертикальный ролик без звука и описание рядом */
const medAnim=()=>{const x=by('vertebral');return`<article class="case mda"><figure class="rl"><div class="rv mute"><video class="tv" muted loop playsinline preload="none" poster="video/${x.v}.jpg" src="video/${x.v}.mp4" aria-label="${x.t}"></video><img class="po" src="video/${x.v}.jpg" alt="" loading="lazy" decoding="async"><button type="button" class="rp"></button><button type="button" class="rs"></button></div></figure><div class="mdt"><h3>${x.t}</h3><p>${x.d}</p>${pts(x)}<a class="btn" href="${go(x)}">Смотреть крупно</a></div></article>`};
/* листание каруселей кнопками */
function stripsOn(root){root.querySelectorAll('.cr').forEach(c=>{const s=c.querySelector('.crs'),a=c.querySelector('.cl'),b=c.querySelector('.cn'),up=()=>{a.disabled=s.scrollLeft<8;b.disabled=s.scrollLeft>s.scrollWidth-s.clientWidth-8},st=()=>{const w=s.children[1].offsetLeft-s.children[0].offsetLeft;return Math.max(1,Math.floor(s.clientWidth/w)-1)*w};a.onclick=()=>s.scrollBy({left:-st(),behavior:calm?'auto':'smooth'});b.onclick=()=>s.scrollBy({left:st(),behavior:calm?'auto':'smooth'});s.addEventListener('scroll',up,{passive:true});new ResizeObserver(up).observe(s);up()})}
const redPlat=()=>`<article class="case"><div class="panel pr dev"><img src="img/red-norm.jpg" alt="Справочник нормы"><img class="ph" src="img/m-red.jpg" alt="Калькуляторы на телефоне"></div>${info(by('red'))}</article>`;
const speechBrand=()=>`<div class="bento dev"><div class="b-m"><svg viewBox="10 20 80 60" aria-label="Знак: одна непрерывная линия"><path d="M19 71C31 33 46 33 50 50S69 69 82 28"/></svg></div><div class="b-l"><img src="img/logo.svg" alt="Логотип «Путь к речи»"></div><div class="b-p" aria-label="Палитра">${['#6a5fc9','#3e3e54','#a9a8c8','#e7e6f5','#f8e6ec','#e4f1ea'].map(c=>`<i style="background:${c}"></i>`).join('')}</div><img class="b-g" src="img/bot-greeting.jpg" alt="Приветствие в боте">${['b1','b6','b5'].map(n=>`<img class="b-s" src="img/${n}.jpg" alt="Слайд карусели">`).join('')}</div>${info(by('brandbook'),'<a class="btn" href="#brandbook">Смотреть весь проект</a>')}`;
const redBento=()=>`<div class="bento dev rbn"><div class="b-m">${RBLOGO}</div><div class="b-l"><img src="img/rb-dark.webp" alt="Логотип «Радиология РЕД» для светлого фона"></div><div class="b-p" aria-label="Палитра">${['#0f0e0d','#f2f0eb','#6f8fc9','#4a6798','#948a80','#ff0000'].map(c=>`<i style="background:${c}"></i>`).join('')}</div><img class="b-g" src="img/red-platform.jpg" alt="Платформа в фирменном стиле">${['img/c-blue-1.jpg','img/rb-c3.webp','img/rb-ru.webp'].map(n=>`<img class="b-s" src="${n}" alt="Слайд в фирменном стиле">`).join('')}</div>${info(by('redbrand'),'<a class="btn" href="#red-brandbook">Смотреть весь проект</a>')}`;
const IN={
plat:()=>`<article class="case tc">${tour(by('speech'))}${info(by('speech'))}</article>${redPlat()}<article class="case tc">${tour(by('s-red'))}${info(by('s-red'))}</article>`,
site:f=>`<div class="g2">${f.i.map(mini).join('')}</div>`,
film:()=>part('Длинное видео с анимацией','Создание сценария, создание анимации, создание аватара.',`<div class="wide one">${vf('repair')}</div>`)+part('Длинные видео для YouTube','Сценарий, рисованные кадры нейросети, озвучка и монтаж. Полные ролики идут от 11 до 25 минут, здесь первая минута каждого.',`<div class="wide">${['sailor','meat','fire','samurai'].map(vf).join('')}</div>`),
car:f=>f.i.map(i=>{const x=by(i);return part(x.t,x.d,strip(x),`<a href="${go(x)}">`)}).join(''),
reels:f=>part('<span class="l2">Рилсы<br>с&nbsp;использованием аватара</span>','Создание сценария с нуля, создание аватара и монтаж.',`<div class="reels">${f.i.filter(i=>!by(i).ml).map(rl).join('')}</div>`)+`<article class="case mlc" id="multi"><div class="mlh"><h3>${by('multi').t}</h3><p>${by('multi').d}</p></div>${langs(by('multi'))}</article>`,
brand:()=>speechBrand()+redBento(),
gr:()=>part(by('g-amz').t,by('g-amz').d,clips(by('g-amz')),`<a href="#w-g-amz">`)+medAnim()};
/* мини-сайты оживают под курсором */
const miniOn=root=>root.querySelectorAll('.mini .scr').forEach(b=>{b._go=()=>b.classList.toggle('run',b._in&&!dl.open);pgSeen.observe(b)});
/* карточка работы */
const dl=$('dl');let now=null,inside=false;
function open(x){now=x;const m=$('dm'),site=/^s-/.test(x.id)||!!TOURS[x.id],two=x.m&&x.m.length===2&&/^m-/.test(x.m[1]);m.className='med '+(x.v||x.m.length===1?'one':two?'row':'many')+(x.tall?' tall':'');m.classList.toggle('st',site);m.classList.toggle('mlm',!!x.ml);if(x.car)m.className='med mcr';if(x.cl)m.className='med mcl';$('pv').hidden=$('nx').hidden=folderOf(x.id).i.length<2;m.innerHTML=site?tour(x):x.cl?clips(x):x.car?strip(x):x.ml?langs(x):x.v?film(x):(two||x.m.length===1?z=>z:z=>`<div>${z}</div>`)(x.m.map((n,i)=>`<img src="img/${n}.jpg" alt="${x.t}${i?', изображение '+(i+1):''}">`).join(''));m.scrollTop=0;
$('di').innerHTML=`<h2 id="dt">${x.t}</h2><p class="s">${folderOf(x.id).t}, ${(x.s[0].toLowerCase()+x.s.slice(1))}</p><p>${x.d}</p>${pts(x)}<div class="acts">${link(x)}<a class="btn" href="${tg('Здравствуйте! Хочу обсудить проект. На сайте заинтересовало «'+x.t+'». ')}" target="_blank" rel="noopener">Обсудить проект</a></div>`;
if(!dl.open)dl.showModal();dl.scrollTop=0;if(site)tourOn(m);if(x.ml||x.cl)reelsOn(m);if(x.car)stripsOn(m);liveAll()}
const step=d=>{const l=folderOf(now.id).i.map(by);const x=l[(l.indexOf(now)+d+l.length)%l.length];try{history.replaceState(null,'','#w-'+x.id)}catch{}open(x)};
const shut=()=>{if(inside){inside=false;history.back()}else{try{history.replaceState(null,'',cur?'#'+cur:location.pathname+location.search)}catch{}}dl.close()};
$('pv').onclick=()=>step(-1);$('nx').onclick=()=>step(1);$('cl').onclick=shut;
dl.addEventListener('cancel',e=>{e.preventDefault();shut()});dl.addEventListener('close',()=>{$('dm').innerHTML='';liveAll()});
dl.onclick=e=>{if(e.target===dl){const r=dl.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut()}};
dl.onkeydown=e=>{if(e.target.tagName==='VIDEO'||e.target.closest('.tl,.crs'))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
/* переходы: главная, кейс брендбука, карточка */
const mv=$('mainview'),bv=$('brandview'),cv=$('caseview'),rv=$('redview'),av=$('azmview'),yv=$('ytview'),ev=$('ecview'),nv=$('numview'),Y={};let cur='',clicked=false;
/* страницы проектов: шапка и цифры берутся из шаблона #cst, а у главных кейсов из карточки */
const fold=(t,h)=>`<section class="fd"><h3 class="tab">${t}</h3><div class="bd">${h}</div></section>`;
const csTop=(id,more='')=>{const r=$('cst').content.querySelector(`[data-c="${id}"]`)||$(id),q=s=>r.querySelector(s),g=q('h3 img');return`<section class="first"><div class="w"><a class="bk" href="#projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Все проекты</a>
${g?`<img class="csl" src="${g.getAttribute('src')}" alt="${g.alt}">`:`<p class="csn">${q('h3').innerHTML}</p>`}<p class="csk">${q('.pjk').innerHTML}</p><h1>${q('h4').innerHTML}</h1>
${q('.pjn')?.outerHTML||''}${q('.pjr')?.outerHTML||''}
${more}</div></section>`};
const steps=(l,h='Ключевые направления работы')=>`<section><div class="w"><h2>${h}</h2><ol class="csw">${l.map(([t,l],i)=>`<li><span aria-hidden="true">0${i+1}</span><h3>${t}</h3><ul>${l.map(q=>`<li>${q}</li>`).join('')}</ul></li>`).join('')}</ol></div></section>`;
const redPage=()=>csTop('p-red',`<div class="cs2 cs3"><div><h2>О&nbsp;проекте</h2><p>${REDP.about}</p></div><div><h2>Исходная точка</h2><p>${REDP.start}</p></div><div><h2>Моя роль</h2><p>${REDP.role}</p></div></div>`)+steps(REDP.work)+`
<section><div class="w"><h2>Ключевые стратегические решения</h2><div class="csd">${REDP.key.map(([t,d,n])=>`<article><h3>${t}</h3><p>${d}</p>${n?`<b>${n}</b>`:''}</article>`).join('')}</div></div></section>
<section class="csm"><div class="w"><h2>Материалы проекта</h2>${fold('Сайт',`<article class="case tc">${tour(by('s-red'))}${info(by('s-red'))}</article>`)}${fold('Рилсы с&nbsp;переводом',`<article class="case mlc"><div class="mlh"><h3>${by('multi').t}</h3><p>${by('multi').d}</p></div>${langs(by('multi'))}</article>`)}${fold('3D‑анимация',medAnim())}${fold('Платформа',redPlat())}${fold('Фирменный стиль',redBento())}${fold('Карусели',IN.car({i:['c-blue','c-orange']}))}</div></section>`;
const site=k=>`<article class="case tc">${tour(by(k))}${info(by(k))}</article>`;
const AZT=[["dash", "Дашборд", "Выручка, план, прогноз, заявки и конверсия в сравнении с прошлым месяцем и годом.", "Отчёт по продажам с плитками и графиками", 2000, 4640, true], ["utm", "UTM‑метки", "Какие площадки, посты и рассылки принесли заявки и оплаты на каждом этапе запуска.", "Отчёт по UTM: источники, заявки, оплаты и выручка", 2000, 3307, false], ["content", "Контент‑план", "Календарь месяца: рубрики постов и этапы запуска на каждый день.", "Календарь контент-плана на сентябрь", 2000, 1831, false], ["plan", "План и факт", "План месяца, разложенный по этапам запуска и продуктам, рядом с фактом.", "План и факт по этапам запуска", 2000, 3356, false], ["aud", "Аудитория", "Портреты и анкеты: кто приходит, что беспокоит и на что откликается. Часть данных скрыта.", "Анализ целевой аудитории: диаграммы по анкетам и три портрета", 2000, 2863, true], ["prod", "Продукты", "База знаний: карточка продукта с описанием, тарифами и продажами.", "Карточка продукта", 2000, 1041, true]];
const azmApp=()=>`<article class="case app"><div class="atb" role="group" aria-label="Вкладки платформы">${AZT.map((t,i)=>`<button type="button" aria-pressed="${!i}" data-a="${t[0]}">${t[1]}</button>`).join('')}</div>${AZT.map(([k,t,d,al,w,h,m],i)=>`<div class="apn" data-p="${k}"${i?' hidden':''}><p>${d}</p><div class="ash${m?'':' pan'}" tabindex="0" role="region" aria-label="${t}"><picture>${m?`<source media="(max-width:640px)" srcset="img/azm-${k}-m.webp?v=2">`:''}<img src="img/azm-${k}.webp?v=2" alt="${al}" loading="lazy" decoding="async"${m?'':` width="${w}" height="${h}"`}></picture></div><button type="button" class="amr" aria-expanded="false" hidden>Показать целиком</button></div>`).join('')}<p class="dsn">Цифры продаж на&nbsp;экранах выдуманы для показа.</p></article>`;
const azmFit=()=>document.querySelectorAll('.apn:not([hidden])').forEach(p=>{const s=p.querySelector('.ash'),b=p.querySelector('.amr'),o=s.classList.contains('all');b.hidden=!o&&s.scrollHeight<=s.clientHeight+4;s.classList.toggle('cut',!b.hidden&&!o)});
document.addEventListener('click',e=>{const t=e.target.closest('.atb button'),m=e.target.closest('.amr');
if(t){const a=t.closest('.app');a.querySelectorAll('.atb button').forEach(b=>b.setAttribute('aria-pressed',b===t));a.querySelectorAll('.apn').forEach(p=>p.hidden=p.dataset.p!==t.dataset.a);t.parentElement.scrollTo({left:t.offsetLeft-t.parentElement.offsetLeft-24,behavior:'smooth'});azmFit()}
if(m){const s=m.previousElementSibling,o=s.classList.toggle('all');m.textContent=o?'Свернуть':'Показать целиком';m.setAttribute('aria-expanded',o);azmFit();if(!o)m.closest('.app').scrollIntoView({block:'start',behavior:'instant'})}});
document.addEventListener('load',e=>{if(e.target.closest?.('.ash'))azmFit()},true);addEventListener('resize',azmFit);
$('azl').innerHTML=azmApp();azmFit();
$('avl').innerHTML=['chat','map','alalia','mama','zprr'].map(rl).join('');
/* сайты: внутри окна страница плавно листается от первого экрана до конца; ряд окон двигают пальцем или мышью, с инерцией */
{const el=$('ldl'),H=LP,
one=i=>{const x=by(i);return`<a class="ld" href="${go(x)}" draggable="false"><div class="br">${bar(x)}</div><div class="scr">${lpImg(i)}</div></div><b>${x.t}</b><span>${x.s}</span></a>`};
el.innerHTML=Object.keys(H).map(one).join('');
const C=[...el.children],DEC=420;let L=[],W=0,T=1,E=0,x=0,v=0,vis=false,last=0,id=0,d=null,moved=false;
const fit=()=>{L=C.map(c=>c.offsetLeft);W=C[0].offsetWidth;E=L[0];T=(L[1]-L[0])*C.length;draw()};
const draw=()=>C.forEach((c,i)=>{const p=((L[i]-E-x+W+E)%T+T)%T-W-E;c.style.transform=`translate3d(${(p-L[i]+E).toFixed(3)}px,0,0)`});
const step=t=>{id=0;if(!vis)return;const dt=Math.min(50,t-last);last=t;if(!d){v*=Math.exp(-dt/DEC);if(Math.abs(v)<.004)v=0;else{x+=v*dt;draw()}}id=requestAnimationFrame(step)};
el.addEventListener('pointerdown',e=>{if(e.button)return;d={id:e.pointerId,x:e.clientX,x0:x,h:[[e.timeStamp,e.clientX]]};moved=false;v=0});
el.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const m=e.clientX-d.x;if(!moved&&Math.abs(m)>6){moved=true;d.x=e.clientX;el.setPointerCapture(d.id);el.classList.add('drag')}if(moved){x=d.x0-(e.clientX-d.x);d.h.push([e.timeStamp,e.clientX]);d.h=d.h.filter(q=>e.timeStamp-q[0]<100);draw()}});
const up=e=>{if(!d||e.pointerId!==d.id)return;const a=d.h[0],b=d.h[d.h.length-1];v=moved&&b[0]>a[0]&&e.timeStamp-b[0]<80?Math.max(-4,Math.min(4,-(b[1]-a[1])/(b[0]-a[0]))):0;d=null;el.classList.remove('drag')};
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
el.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);el.addEventListener('dragstart',e=>e.preventDefault());
el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();v=0;x+=e.deltaX;draw()},{passive:false});
el.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k&&e.target===el){e.preventDefault();v=k*1.4}});
el.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const i=C.indexOf(e.target);if(i>=0){v=0;x=L[i]-E;draw()}el.scrollLeft=0});el.addEventListener('scroll',()=>{el.scrollLeft=0});
new ResizeObserver(fit).observe(el);
new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;el.classList.toggle('run',vis);if(vis&&!id){last=performance.now();id=requestAnimationFrame(step)}}).observe(el)}
const azmPage=()=>csTop('p-azm',`<div class="cs2 cs3"><div><h2>О&nbsp;проекте</h2><p>${AZM.about}</p></div><div><h2>Исходная точка</h2><p>${AZM.start}</p></div><div><h2>Моя роль</h2><p>${AZM.role}</p></div></div>`)+steps(AZM.work)+`
<section><div class="w"><h2>Ключевые технологические решения</h2><div class="csd cst"><article><h3>${AZM.key[0][0]}</h3><p>${AZM.key[0][1]}</p>
<ol class="flow"><li><h4>Источники данных</h4><ul><li>GetCourse</li><li>UTM‑метки</li><li>История продаж</li></ul></li><li><h4>API и&nbsp;обработка данных</h4></li><li><h4>Единый бизнес‑дашборд</h4><ul><li>Выручка</li><li>Конверсии</li><li>Динамика</li><li>Ученики</li></ul></li></ol></article>
<article><h3>${AZM.key[1][0]}</h3><p>${AZM.key[1][1]}</p></article></div></div></section>
<section class="csm"><div class="w"><h2>Материалы проекта</h2>${fold('Платформа',azmApp())}${fold('Лендинги',site('s-year')+site('s-kpt'))}</div></section>`;
const ytc=(k,t)=>`<img src="img/yt-c-${k}.webp" width="1280" height="720" alt="Обложка ролика: ${t.toLowerCase()}" loading="lazy" decoding="async">`;
const ytf=l=>l.map(([k,t])=>`<figure>${ytc(k,t)}<figcaption><b>${t}</b></figcaption></figure>`).join('');
const ytPage=()=>csTop('p-ytb',`<div class="cs2 cs3"><div><h2>О&nbsp;проекте</h2><p>${YTB.about}</p></div><div><h2>Цель проекта</h2><p>${YTB.goal}</p></div><div><h2>Моя роль</h2><p>${YTB.role}</p></div></div>`)+steps(YTB.work)+`
<section><div class="w"><h2>Производственный процесс</h2><ol class="fl7">${YTB.flow.map(t=>`<li>${t}</li>`).join('')}</ol></div></section>
<section><div class="w"><h2>Результаты</h2><div class="ytr">${[['meat','Видео №1','81&nbsp;000'],['sea','Видео №2','38&nbsp;000']].map(([k,t,n])=>`<article>${ytc(k,YTB.cov.find(c=>c[0]===k)[1])}<p>${t}</p><b>${n}</b><span>просмотров</span></article>`).join('')}<article class="sum"><b>119&nbsp;000</b><p>Совокупное количество просмотров двух наиболее успешных видеороликов</p></article></div></div></section>
<section class="csm"><div class="w"><h2>Материалы проекта</h2>${fold('Видео',part('Длинные видео для YouTube','Сценарий, кадры нейросети, озвучка и монтаж. Здесь первая минута каждого ролика.',`<div class="wide">${['meat','sailor','fire','samurai'].map(vf).join('')}</div>`))}${fold('Обложки',part('Серия «Что мы едим на&nbsp;самом деле?»','Единый стиль обложек для роликов о&nbsp;продуктах из&nbsp;магазина.',`<div class="wide ytg">${ytf(YTB.cov)}</div>`)+part('Серия об&nbsp;истории флота','Рисованные герои и&nbsp;крупные заголовки, по&nbsp;которым ролики серии узнаются в&nbsp;ленте.',`<div class="wide ytg yt3">${ytf(YTB.sea)}</div>`))}</div></section>`;
const pbi=(k,a,w,h)=>`<img src="img/pb-${k}.webp" width="${w}" height="${h}" alt="${a}" loading="lazy" decoding="async">`;
const ecPage=()=>csTop('p-ecm',`<div class="cs2 ec2"><div><h2>О&nbsp;проекте</h2><p>${ECM.about}</p></div><div><h2>Задача</h2><p>${ECM.task}</p></div></div>`)+steps(ECM.work,'Реализованные решения')+`
<section><div class="w"><h2>Потенциал для&nbsp;бизнеса</h2><div class="csd ecp">${ECM.pot.map(t=>`<article><p>${t}</p></article>`).join('')}</div></div></section>
<section><div class="w"><div class="csq"><h2>Статус проекта</h2><p>${ECM.status}</p></div></div></section>
<section class="csm"><div class="w"><h2>Материалы проекта</h2>${fold('AI‑фотография',part('Карточки для&nbsp;Amazon','Фото товара и&nbsp;инфографика в&nbsp;фирменных цветах PartsBroz для&nbsp;галереи товара.',`<div class="wide ytg yt3 pbg">${ECM.gal.map(([k,t])=>`<figure>${pbi(k,t,1000,1000)}<figcaption><b>${t}</b></figcaption></figure>`).join('')}</div>`))}${fold('AI‑аватар',part('Представитель компании','Два варианта ведущего в&nbsp;фирменной форме PartsBroz и&nbsp;двухминутная видеоинструкция на&nbsp;английском.',`<div class="wide one">${vf('repair')}</div><div class="wide ytg pbm">${pbi('man1','AI‑ведущий в чёрной форме PartsBroz',1371,1148)}${pbi('man2','AI‑ведущий в синей форме PartsBroz',1371,1148)}</div>`))}${fold('Анимация',part('Замена ремня','Как устроен механизм и&nbsp;как поменять ремень, шаг за&nbsp;шагом.',clips({...by('g-amz'),m:[]})))}</div></section>`;
/* Numerology App: экраны вертикальные, по четыре в ряд */
const numi=(k,t)=>`<figure><img src="img/num-${k}.webp" width="720" height="1280" alt="Экран приложения: ${t}" loading="lazy" decoding="async"><figcaption>${t}</figcaption></figure>`;
const numPage=()=>csTop('p-num',`<div class="cs2"><div><h2>О&nbsp;проекте</h2><p>${NUM.about}</p></div><div><h2>Статус проекта</h2><p>${NUM.status}</p></div></div>`)+steps(NUM.work,'Реализованные решения')+`
<section><div class="w"><h2>Продуктовые механики</h2><div class="csd cs4">${NUM.mech.map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>
<section class="csm"><div class="w"><h2>Материалы проекта</h2>${fold('Сценарии',part('Приложение в&nbsp;работе','От анкеты до&nbsp;результата, которым можно поделиться. Имя и&nbsp;дата рождения на&nbsp;экранах вымышленные.',clips({cl:NUM.cl,m:[]}).replace('class="gx"','class="ng"').replace(/<\/div>$/,numi('story','Карточка для Stories')+'</div>')))}${fold('Экраны',part('Семь разделов','Все разделы результата и&nbsp;английская версия приложения.',`<div class="ng">${NUM.scr.map(([k,t])=>numi(k,t)).join('')}</div>`))}</div></section>`;
const rech=()=>csTop('p-speech',`<div class="cs2"><div><h2>О&nbsp;проекте</h2><p>${RECH.about}</p></div><div><h2>Моя роль</h2><p>${RECH.role}</p></div></div>`)+`
${steps(RECH.work)}
<section><div class="w"><div class="csq"><h2>Ключевое продуктовое решение</h2><p>${RECH.key}</p></div></div></section>
<section class="csm"><div class="w"><h2>Материалы проекта</h2>${fold('Платформа',`<article class="case tc">${tour(by('speech'))}${info(by('speech'))}</article>`)}${fold('Рилсы',part('<span class="l2">Рилсы<br>с&nbsp;использованием аватара</span>','Создание сценария с нуля, создание аватара и монтаж.',`<div class="reels">${['chat','map','alalia','mama','zprr'].map(rl).join('')}</div>`))}${fold('Фирменный стиль',speechBrand())}${fold('Карусель',IN.car({i:['c-speech']}))}</div></section>`;
const fill=(el,h)=>{el.innerHTML=h;tourOn(el);reelsOn(el);stripsOn(el);miniOn(el)};
const foldPage=f=>`<section class="first fpg"><div class="w"><a class="bk" href="#tech"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>На главную</a><h1>${f.t}</h1><p class="csk">${f.s}</p><div class="bd fpb">${IN[f.id](f)}</div></div></section>`;
const PG={'red-brandbook':{el:$('redbrandview'),t:'Брендбук «Радиология РЕД», Станислав Ковалев',make(){this.el.innerHTML=REDBRAND;redbrand(this.el)}},
brandbook:{el:bv,t:'Брендбук «Путь к речи», Станислав Ковалев',make(){bv.innerHTML=BRANDBOOK;brandbook()}},
'put-k-rechi':{el:cv,t:'Путь к речи, Станислав Ковалев',make(){fill(cv,rech())}},
red:{el:rv,t:'Радиология РЕД, Станислав Ковалев',make(){fill(rv,redPage())}},
akademiya:{el:av,t:'Академия здорового мышления, Станислав Ковалев',make(){fill(av,azmPage())}},
youtube:{el:yv,t:'AI Content Production, Станислав Ковалев',make(){fill(yv,ytPage())}},
ecommerce:{el:ev,t:'AI for E‑commerce, Станислав Ковалев',make(){fill(ev,ecPage())}},
numerology:{el:nv,t:'Numerology App, Станислав Ковалев',make(){fill(nv,numPage())}}};
/* у каждой папки своя страница */
FOLDERS.forEach(f=>{const el=f===FOLDERS[0]?$('foldview'):$('foldview').cloneNode();if(!el.isConnected){el.id='foldview-'+f.id;$('foldview').after(el)}PG['f-'+f.id]={el,t:f.t+', Станислав Ковалев',make(){fill(el,foldPage(f))}}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;clicked=true;if(!dl.open)Y[cur]=scrollY;if(a.hash.startsWith('#w-'))inside=true},true);
const jump=t=>scrollTo({top:t,behavior:'instant'});
const show=k=>{document.querySelectorAll('video').forEach(v=>v.pause());mv.hidden=!!k;for(const n in PG)PG[n].el.hidden=n!==k;cur=k;document.title=k?PG[k].t:'Станислав Ковалев, портфолио'};
function route(){const h=location.hash.slice(1),c=clicked;clicked=false;
if(Object.hasOwn(PG,h)){if(dl.open){inside=false;dl.close()}if(cur===h)return;const p=PG[h];show(h);if(!p.el.innerHTML)p.make();jump(c?0:Y[h]||0);watch();return}
if(h==='contact'&&cur)return;
/* работа, открытая со страницы проекта, ложится поверх неё */
if(cur&&!(!cur.endsWith('brandbook')&&h.startsWith('w-'))){show('');const t=c&&document.getElementById(h);t?t.scrollIntoView({behavior:'instant'}):jump(Y['']||0);dispatchEvent(new Event('resize'))}
if(h.startsWith('w-')){const x=by(h.slice(2));if(x)open(x)}else if(dl.open){inside=false;dl.close()}}
addEventListener('hashchange',route);
watch();tourOn(document);reelsOn(document);stripsOn(document);route();
}
