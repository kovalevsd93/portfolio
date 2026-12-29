/* «Технологии в действии»: дашборд, ролик на четырёх языках, анимация с ведущим */
{
const box=$('tech'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nf=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0'),rub=n=>nf(n)+'\u00a0₽',pc=(n,d=1)=>n.toFixed(d).replace('.',',')+'%',sg=n=>(n<0?'−':'+')+pc(Math.abs(n));
const ARR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>';
const SND=['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>'];
/* вымышленные данные: те же, что на экранах платформы в кейсе */
const REV={now:[90,330,410,500,700,780,900,1090,1100,1250,1480,1610,1730,1980,2070,2170,2250,2390,2450,2560,2760,3010,3260,3490,3640,3740,3820,3990,4264.956],prev:[80,280,360,460,590,690,790,900,980,1180,1290,1480,1560,1700,1850,1960,2130,2240,2350,2420,2510,2620,2700,3010,3330,3560,3690,3820,4055.726,4127.422],year:[60,170,230,290,410,440,520,560,690,810,960,1130,1230,1290,1330,1420,1480,1550,1660,1750,1790,1960,2090,2200,2330,2590,2680,2800,3015.386,3090,3165]};
const UTM=[['Telegram',127,15,192514],['ВКонтакте',44,8,117922],['Instagram',54,6,95920],['MAX',79,9,90804],['GetCourse',83,6,66972],['YouTube',32,5,65136],['BotHelp',19,1,24028],['TikTok',21,1,19204],['Другие',84,5,21710]];
const UM=[['Заявки',nf],['Оплаты',nf],['Выручка',rub]];
const MON=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
const APP=[2220,2080,2100,2030,2010,2060,2270,2480,2710,2960,2826,2891],PAY=[236,243,243,233,227,221,230,261,285,315,302,313],CHK=[12900,13000,12950,13100,12800,12900,13050,13200,13350,13500,13666,13626];
const SM=[['Заявки',APP,nf],['Оплаты',PAY,nf],['Средний чек',CHK,rub],['Конверсия в оплату',APP.map((a,i)=>PAY[i]/a*100),pc]];
/* шаги замены ремня: название и начало в дорожке; реплики ведущего */
const ST=[['Отключить от розетки',0],['Снять провода',5.95],['Снять панель',10.05],['Снять старый ремень',15.2],['Надеть новый на барабан',24.88],['Закрепить на моторе',30.3]],END=47.3;
const SAY=[[0,'Unplug the dryer before you touch anything.'],[3.1,'On a gas model, shut off the gas valve too.'],[5.95,'Take a photo of the wiring, then pull the wires off the switches.'],[10.05,'Unplug the two wire connectors,'],[12.3,'and lift the panel off its three lower tabs.'],[15.2,'Reach under the drum.'],[17,'Push the white idler pulley away from the motor to slacken the belt.'],[21.4,'Slip the loop off the motor pulley and pull out the old belt.'],[24.88,'Slide the new belt around the drum, ribs facing down, where the old one sat.'],[30.3,'Now the key part.'],[32.1,'Push the idler pulley away from the motor again.'],[35.4,'Run the belt over the idler, then hook the loop onto the motor pulley.'],[39.9,'Let go slowly, and the idler pulls the belt tight.'],[43.5,'The ribs grip the motor pulley. The flat side rides on the idler.']];
const LN=[['ru','Русский','Оригинал'],['en','English','AI‑локализация'],['de','Deutsch','AI‑локализация'],['es','Español','AI‑локализация']];
const TABS=['Отчёт','UTM‑метки','Продажи'];
const more=(h,t)=>`<a class="tcm" href="${h}">${t}${ARR}</a>`;
box.innerHTML=`<div class="w"><h2>Технологии в&nbsp;действии</h2>
<article class="tc1"><div class="tch"><h3>Бизнес‑дашборд</h3><div><p>Аналитическая система Академии здорового мышления: отчёты, UTM‑метки и&nbsp;показатели продаж в&nbsp;одном окне.</p>${more('#akademiya','О проекте')}</div></div>
<div class="ds"><div class="dst" role="tablist" aria-label="Разделы дашборда">${TABS.map((t,i)=>`<button type="button" role="tab" id="dt${i}" aria-controls="dp${i}" aria-selected="${!i}"${i?' tabindex="-1"':''}><span>${t}</span></button>`).join('')}</div>
<div class="dsp">
<section id="dp0" role="tabpanel" aria-labelledby="dt0" class="on"><div class="rvb"><div><small>Выручка с 1‑го числа</small><b class="rv0"></b><span class="rv1"></span></div><div><small>К прошлому месяцу</small><b class="rv2"></b><span class="rv3"></span></div><div><small>К прошлому году</small><b class="rv4"></b><span class="rv5"></span></div></div>
<div class="dc"><div class="dlg"><i style="--c:#5b58e2"></i>декабрь 2026<i style="--c:#d0649a"></i>ноябрь 2026<i style="--c:#a78bd8"></i>декабрь 2025</div><div class="rvc"><svg aria-hidden="true"></svg></div><label class="rvr"><span>Ведите по&nbsp;дням месяца</span><input type="range" min="1" max="29" value="29" aria-label="День месяца"></label></div></section>
<section id="dp1" role="tabpanel" aria-labelledby="dt1"><div class="dsk um">${UM.map(([t,f],i)=>`<button type="button" aria-pressed="${i===2}"><small>${t}</small><b>${f(UTM.reduce((s,r)=>s+r[i+1],0))}</b></button>`).join('')}</div><div class="dc"><p class="dcp">Откуда пришли продажи годовой подписки</p><ol class="ub">${UTM.map(r=>`<li><span>${r[0]}</span><i><em></em></i><b></b><small>${pc(r[2]/r[1]*100)}</small></li>`).join('')}</ol><p class="dcn">Справа доля заявок, дошедших до&nbsp;оплаты</p></div></section>
<section id="dp2" role="tabpanel" aria-labelledby="dt2"><div class="dsk sm">${SM.map(([t,a,f],i)=>{const d=(a[11]/a[10]-1)*100;return`<button type="button" aria-pressed="${!i}"><small>${t}</small><b>${f(a[11])}</b><span class="${d<0?'dn':''}">${sg(d)} к&nbsp;ноябрю</span></button>`}).join('')}</div><div class="dc"><p class="dcp"><span class="smt"></span><b class="smv"></b></p><div class="sb">${MON.map((m,i)=>`<button type="button" aria-label="${m}"><i></i><small>${m}</small></button>`).join('')}</div></div></section>
</div></div><p class="dsn">Цифры на&nbsp;экране выдуманы для показа.</p></article>
<article class="tc2"><div class="tcl"><h3>Один ролик&nbsp;— четыре&nbsp;языка</h3><p>Русский оригинал «Радиологии РЕД» и&nbsp;его английская, немецкая и&nbsp;испанская AI‑локализации. Так бизнес выходит на&nbsp;новые рынки без новых съёмок.</p><div class="lg" role="group" aria-label="Язык ролика">${LN.map(([k,t,s],i)=>`<button type="button" lang="${k}" aria-pressed="${!i}"><b>${t}</b><span lang="ru">${s}</span></button>`).join('')}</div>${more('#red','О проекте')}</div>
<div class="ls">${LN.map(([k,t],i)=>`<div class="lcv" style="--k:${i}"><video muted loop playsinline preload="none" class="tv" poster="video/ml-${k}.jpg" src="video/ml-${k}.mp4" aria-label="Ролик, ${t}"></video><span aria-hidden="true">${k.toUpperCase()}</span></div>`).join('')}<button type="button" class="tsn"></button></div></article>
<article class="tc3"><div class="tch"><h3>AI‑контент для&nbsp;E‑commerce</h3><div><p>Техническая анимация замены ремня сушильной машины и&nbsp;брендированный англоязычный аватар. Выберите шаг, и&nbsp;ведущий о&nbsp;нём расскажет.</p>${more('#ecommerce','О проекте')}</div></div>
<div class="es"><div class="esv"><div class="esb"><video muted playsinline preload="none" class="tv" poster="video/pb-belt.jpg" src="video/pb-belt.mp4" aria-label="Анимация замены ремня"></video></div><div class="esa"><video muted playsinline preload="none" class="tv" poster="video/pb-avatar.jpg" src="video/pb-avatar.mp4" aria-label="AI‑аватар рассказывает о шаге на английском"></video><button type="button" class="tsn"></button></div><p class="esc" lang="en"></p></div>
<ol class="esr">${ST.map(([t],i)=>`<li><button type="button"><i>${i+1}</i><span>${t}</span></button></li>`).join('')}</ol></div></article></div>`;
const q=(s,r=box)=>r.querySelector(s),qa=(s,r=box)=>[...r.querySelectorAll(s)];
const inView=(el,f,th=.3)=>new IntersectionObserver(es=>f(es[es.length-1].isIntersecting),{threshold:th}).observe(el);
/* звук только у одного ролика */
const SN=[];const snd=(v,b)=>{const o={v,b,set(on){o.on=on;o.v.muted=!on;b.innerHTML=SND[+on]+`<span>${on?'Выключить звук':'Включить звук'}</span>`;b.setAttribute('aria-pressed',on)}};b.onclick=()=>{const on=!o.on;SN.forEach(x=>x!==o&&x.on&&x.set(false));o.set(on);o.v.play().catch(()=>{})};o.set(false);SN.push(o);return o};
const play=v=>v.play().catch(()=>{});

/* 1. дашборд */
{const ds=q('.ds'),tb=qa('.dst button'),pn=qa('.dsp>section');let tab=0,auto=!calm,vis=false,tm=0;
const cnt=(el,to,f)=>{const from=el._n??to;el._n=to;cancelAnimationFrame(el._r);if(calm||from===to){el.textContent=f(to);return}const t0=performance.now(),st=t=>{const k=Math.min(1,(t-t0)/380),e=1-(1-k)**3;el.textContent=f(from+(to-from)*e);if(k<1)el._r=requestAnimationFrame(st)};el._r=requestAnimationFrame(st)};
/* отчёт */
const svg=q('.rvc svg'),rg=q('.rvr input');let W=0,H=0,day=29;const X=d=>44+(d-1)/30*(W-56),Y=v=>H-24-v/4600*(H-38);
const path=a=>a.map((v,i)=>(i?'L':'M')+X(i+1).toFixed(1)+' '+Y(v).toFixed(1)).join('');
const draw=()=>{const b=q('.rvc');if(!b.clientWidth)return;W=b.clientWidth;H=b.clientHeight;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=[0,1000,2000,3000,4000].map(v=>`<path class="g" d="M44 ${Y(v)}H${W-12}"/><text x="0" y="${Y(v)+5}">${v?v/1000+' млн':0}</text>`).join('')+[1,8,15,22,29].map(d=>`<text x="${X(d)}" y="${H-2}" text-anchor="middle">${d}</text>`).join('')+`<path class="ar" d="${path(REV.now)}L${X(29)} ${Y(0)}L${X(1)} ${Y(0)}Z"/><path class="l l3" d="${path(REV.year)}"/><path class="l l2" d="${path(REV.prev)}"/><path class="l l1" pathLength="1" d="${path(REV.now)}"/><path class="cu"/><circle class="c3" r="4"/><circle class="c2" r="4"/><circle class="c1" r="7"/>`;setDay(day)};
const setDay=d=>{day=d;rg.value=d;rg.style.setProperty('--f',(d-1)/28);const a=REV.now[d-1]*1e3,b=REV.prev[d-1]*1e3,c=REV.year[d-1]*1e3;cnt(q('.rv0'),a,rub);q('.rv1').textContent=d+' декабря';cnt(q('.rv2'),(a/b-1)*100,sg);q('.rv3').textContent='было '+rub(b);cnt(q('.rv4'),(a/c-1)*100,sg);q('.rv5').textContent='было '+rub(c);
if(!W)return;q('.cu',svg).setAttribute('d',`M${X(d)} 8V${H-24}`);[['.c1',a],['.c2',b],['.c3',c]].forEach(([s,v])=>{const e=q(s,svg);e.setAttribute('cx',X(d));e.setAttribute('cy',Y(v/1e3))})};
rg.oninput=()=>setDay(+rg.value);const mv=e=>{const r=svg.getBoundingClientRect(),d=Math.round((e.clientX-r.left-44)/(W-56)*30)+1;setDay(Math.min(29,Math.max(1,d)))};
svg.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)mv(e)});svg.addEventListener('pointerdown',mv);
new ResizeObserver(draw).observe(q('.rvc'));
/* метки */
const ub=qa('.ub li'),um=qa('.um button');const utm=m=>{um.forEach((b,i)=>b.setAttribute('aria-pressed',i===m));const o=UTM.map((r,i)=>i).sort((a,b)=>(a===8)-(b===8)||UTM[b][m+1]-UTM[a][m+1]),mx=Math.max(...UTM.map(r=>r[m+1]));o.forEach((i,p)=>{const l=ub[i];l.style.setProperty('--y',p);l.style.setProperty('--w',UTM[i][m+1]/mx);l.style.order=p;cnt(q('b',l),UTM[i][m+1],UM[m][1])})};um.forEach((b,i)=>b.onclick=()=>utm(i));utm(2);
/* продажи */
const sm=qa('.sm button'),sb=qa('.sb button');let sk=0,si=11;const sal=()=>{const[t,a,f]=SM[sk],lo=sk>1?Math.min(...a)*.86:0,mx=Math.max(...a);sm.forEach((b,i)=>b.setAttribute('aria-pressed',i===sk));sb.forEach((b,i)=>{b.style.setProperty('--h',(a[i]-lo)/(mx-lo));b.setAttribute('aria-pressed',i===si);b.setAttribute('aria-label',`${MON[i]}: ${f(a[i])}`)});q('.smt').textContent=`${t}, ${MON[si]} 2026`;q('.smv').textContent=f(a[si])};
sm.forEach((b,i)=>b.onclick=()=>{sk=i;sal()});sb.forEach((b,i)=>{b.onclick=()=>{si=i;sal()};b.onpointerenter=e=>{if(e.pointerType==='mouse'){si=i;sal()}}});sal();
/* вкладки: листаются сами, пока человек не вмешался */
const go=i=>{tab=i;tb.forEach((b,n)=>{b.setAttribute('aria-selected',n===i);b.tabIndex=n===i?0:-1});pn.forEach((p,n)=>p.classList.toggle('on',n===i));arm()};
const arm=()=>{clearTimeout(tm);ds.classList.toggle('au',auto&&vis);if(auto&&vis)tm=setTimeout(()=>go((tab+1)%3),6500)};
const stop=()=>{if(auto){auto=false;arm()}};ds.addEventListener('pointerdown',stop,true);ds.addEventListener('keydown',stop,true);ds.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')stop()});
tb.forEach((b,i)=>{b.onclick=()=>go(i);b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?2:0;if(d){const n=(i+d)%3;go(n);tb[n].focus()}}});
inView(ds,v=>{vis=v;if(v)ds.classList.add('go');arm()},.35)}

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
