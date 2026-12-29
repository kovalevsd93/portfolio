/* «Технологии в действии»: дашборд, ролик на четырёх языках, анимация с ведущим */
{
const box=$('tech'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ARR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>';
const SND=['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>'];
/* шаги замены ремня: название и начало в дорожке; реплики ведущего */
const ST=[['Отключить от розетки',0],['Снять провода',5.95],['Снять панель',10.05],['Снять старый ремень',15.2],['Надеть новый на барабан',24.88],['Закрепить на моторе',30.3]],END=47.3;
const SAY=[[0,'Unplug the dryer before you touch anything.'],[3.1,'On a gas model, shut off the gas valve too.'],[5.95,'Take a photo of the wiring, then pull the wires off the switches.'],[10.05,'Unplug the two wire connectors,'],[12.3,'and lift the panel off its three lower tabs.'],[15.2,'Reach under the drum.'],[17,'Push the white idler pulley away from the motor to slacken the belt.'],[21.4,'Slip the loop off the motor pulley and pull out the old belt.'],[24.88,'Slide the new belt around the drum, ribs facing down, where the old one sat.'],[30.3,'Now the key part.'],[32.1,'Push the idler pulley away from the motor again.'],[35.4,'Run the belt over the idler, then hook the loop onto the motor pulley.'],[39.9,'Let go slowly, and the idler pulls the belt tight.'],[43.5,'The ribs grip the motor pulley. The flat side rides on the idler.']];
const LN=[['ru','Русский','Оригинал'],['en','English','AI‑локализация'],['de','Deutsch','AI‑локализация'],['es','Español','AI‑локализация']];
const more=(h,t)=>`<a class="tcm" href="${h}">${t}${ARR}</a>`;
box.innerHTML=`<div class="w"><h2>Технологии в&nbsp;действии</h2>
<article class="tc1"><div class="tch"><h3>Бизнес‑дашборд</h3><div><p>Аналитическая система Академии здорового мышления: отчёты, UTM‑метки и&nbsp;показатели продаж в&nbsp;одном окне.</p>${more('#akademiya','О проекте')}</div></div>
<div id="azl"></div></article>
<article class="tc2"><div class="tcl"><h3>Один ролик&nbsp;— четыре&nbsp;языка</h3><p>Русский оригинал «Радиологии РЕД» и&nbsp;его английская, немецкая и&nbsp;испанская AI‑локализации. Так бизнес выходит на&nbsp;новые рынки без новых съёмок.</p><div class="lg" role="group" aria-label="Язык ролика">${LN.map(([k,t,s],i)=>`<button type="button" lang="${k}" aria-pressed="${!i}"><b>${t}</b><span lang="ru">${s}</span></button>`).join('')}</div>${more('#red','О проекте')}</div>
<div class="ls">${LN.map(([k,t],i)=>`<div class="lcv" style="--k:${i}"><video muted loop playsinline preload="none" class="tv" poster="video/ml-${k}.jpg" src="video/ml-${k}.mp4" aria-label="Ролик, ${t}"></video><span aria-hidden="true">${k.toUpperCase()}</span></div>`).join('')}<button type="button" class="tsn"></button></div></article>
<article class="tc3"><div class="tch"><h3>AI‑контент для&nbsp;E‑commerce</h3><div><p>Техническая анимация замены ремня сушильной машины и&nbsp;брендированный англоязычный аватар. Выберите шаг, и&nbsp;ведущий о&nbsp;нём расскажет.</p>${more('#ecommerce','О проекте')}</div></div>
<div class="es"><div class="esv"><div class="esb"><video muted playsinline preload="none" class="tv" poster="video/pb-belt.jpg" src="video/pb-belt.mp4" aria-label="Анимация замены ремня"></video></div><div class="esa"><video muted playsinline preload="none" class="tv" poster="video/pb-avatar.jpg" src="video/pb-avatar.mp4" aria-label="AI‑аватар рассказывает о шаге на английском"></video><button type="button" class="tsn"></button></div><p class="esc" lang="en"></p></div>
<ol class="esr">${ST.map(([t],i)=>`<li><button type="button"><i>${i+1}</i><span>${t}</span></button></li>`).join('')}</ol></div></article>
<article class="tc4"><div class="tch"><h3>Ролики с&nbsp;AI‑аватарами</h3><div><p>Короткие видео для&nbsp;проекта «Путь к&nbsp;речи»: сценарий, аватар, графика и&nbsp;монтаж.</p>${more('#put-k-rechi','О проекте')}</div></div><div class="reels" id="avl"></div></article>
<article class="tc5"><div class="tch"><h3>Лендинги и&nbsp;сайты</h3><div><p>Нажмите на&nbsp;страницу, чтобы рассмотреть её по&nbsp;экранам.</p></div></div><div class="lds" id="ldl" tabindex="0" role="region" aria-label="Лендинги и сайты"></div></article></div>`;
const q=(s,r=box)=>r.querySelector(s),qa=(s,r=box)=>[...r.querySelectorAll(s)];
const inView=(el,f,th=.3)=>new IntersectionObserver(es=>f(es[es.length-1].isIntersecting),{threshold:th}).observe(el);
/* звук только у одного ролика */
const SN=[];const snd=(v,b)=>{const o={v,b,set(on){o.on=on;o.v.muted=!on;b.innerHTML=SND[+on]+`<span>${on?'Выключить звук':'Включить звук'}</span>`;b.setAttribute('aria-pressed',on)}};b.onclick=()=>{const on=!o.on;SN.forEach(x=>x!==o&&x.on&&x.set(false));o.set(on);o.v.play().catch(()=>{})};o.set(false);SN.push(o);return o};
const play=v=>v.play().catch(()=>{});

/* 2. языки: при переключении ролик продолжается с того же места */
{const st=q('.ls'),cs=qa('.lcv'),bs=qa('.lg button'),vs=cs.map(c=>q('video',c));let a=0,vis=false,off=calm;const s=snd(vs[0],q('.tsn',st));
const lay=()=>{cs.forEach((c,i)=>{const k=(i-a+4)%4;c.style.setProperty('--k',k);c.classList.toggle('on',!k)});bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===a))};
const run=()=>vs.forEach((v,i)=>{if(i===a&&vis&&!off)play(v);else v.pause()});
const pick=i=>{if(i===a){off=!off;run();return}const o=vs[a],v=vs[i],p=o.duration?o.currentTime/o.duration:0,on=s.on;o.pause();o.muted=true;a=i;s.v=v;s.set(on);const seek=()=>{v.currentTime=p*v.duration};v.readyState?seek():v.addEventListener('loadedmetadata',seek,{once:true});off=false;lay();run()};
cs.forEach((c,i)=>c.onclick=()=>pick(i));bs.forEach((b,i)=>b.onclick=()=>{if(i!==a)pick(i)});
vs.forEach((v,i)=>v.addEventListener('timeupdate',()=>{if(i===a&&v.duration)bs[i].style.setProperty('--q',v.currentTime/v.duration)}));
lay();inView(st,v=>{vis=v;if(v)vs.forEach(x=>{if(x.preload==='none')x.preload='metadata'});run()})}

/* 3. анимация и ведущий: одна дорожка на два ролика */
{const el=q('.es'),bv=q('.esb video'),av=q('.esa video'),bs=qa('.esr button'),cap=q('.esc');let vis=false,off=calm,n=-1;const s=snd(av,q('.esa .tsn'));
const at=t=>{let i=ST.length-1;while(i&&t<ST[i][1]-.02)i--;return i};
const tick=()=>{const t=av.currentTime,i=at(t),e=(ST[i+1]||[0,END])[1];if(i!==n){n=i;bs.forEach((b,k)=>{b.toggleAttribute('aria-current',k===i);b.classList.toggle('ok',k<i);b.style.removeProperty('--q')})}bs[i].style.setProperty('--q',Math.min(1,(t-ST[i][1])/(e-ST[i][1])));const l=SAY.findLast(x=>x[0]<=t+.05)||SAY[0];if(cap.textContent!==l[1])cap.textContent=l[1];if(Math.abs(bv.currentTime-t)>.18&&t<END-.2&&!bv.seeking)bv.currentTime=t};
const run=()=>{if(vis&&!off){play(av);play(bv)}else{av.pause();bv.pause()}};
av.addEventListener('timeupdate',tick);av.onended=()=>{av.currentTime=0;bv.currentTime=0;run()};
const jump=i=>{const f=()=>{av.currentTime=ST[i][1]+.02;bv.currentTime=ST[i][1]+.02;tick()};av.readyState?f():av.addEventListener('loadedmetadata',f,{once:true});if(av.preload==='none')av.preload='auto';off=false;run()};
bs.forEach((b,i)=>b.onclick=()=>jump(i));q('.esb').onclick=()=>{off=!off;run()};
tick();inView(el,v=>{vis=v;run()})}
}
