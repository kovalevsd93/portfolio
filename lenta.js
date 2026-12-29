/* Лента: колода, лента в объёме, спираль, папки. Всё управляется прокруткой. */
{
const sec=$('lenta'),stage=$('stage'),cardsL=$('lcards'),backs=$('lbacks'),fronts=$('lfronts'),cap=$('lcap');
const ORD=['speech','map','s-red','sailor','brandbook','s-kpt','mama','repair','c-blue','s-online','chat','red','c-orange','s-year','meat','zprr','c-speech','fire','multi','s-rech','g-amz','samurai','alalia'];
/* вихрь карточек выключен; вернуть: VIHR=true */
const VIHR=false,calm=!VIHR||matchMedia('(prefers-reduced-motion:reduce)').matches;
const C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3);
const letters=(el,s)=>{el.setAttribute('aria-label',s);el.innerHTML=[...s].map(c=>`<i aria-hidden="true">${c===' '?'&nbsp;':c}</i>`).join('');return[...el.children]};
const T1=letters($('lt1'),'Работы'),T2=letters($('lt2'),'Всё по папкам');
const F=FOLDERS.map(f=>{const n=f.i.length,b=document.createElement('div'),a=document.createElement('a');b.className='fb';a.className='ff';a.href='#f-'+f.id;b.innerHTML='<i></i>';a.innerHTML=`<small>${f.s}</small><b>${f.t}</b><span>${n} ${n===1?'работа':n<5?'работы':'работ'}</span>`;backs.append(b);fronts.append(a);const o={b,a,lift:0,to:0};a.onpointerenter=a.onfocus=()=>{o.to=1;run()};a.onpointerleave=a.onblur=()=>{o.to=0;run()};return o});
const N=ORD.length,A=ORD.map((id,i)=>{const x=by(id),e=document.createElement('a'),fi=FOLDERS.indexOf(folderOf(id));e.className='lc';e.href=id==='brandbook'?'#brandbook':'#w-'+id;e.tabIndex=-1;e.innerHTML=`<img src="img/t/${id}.webp" alt="" decoding="async" draggable="false">`;cardsL.append(e);return{x,e,i,fi,k:FOLDERS[fi].i.indexOf(id),tall:!!x.tall,f:'',vis:true}});
let vw=0,vh=0,W=0,LW=0,D=0,fw=0,fh=0,p=-1,vel=0,raf=0,shown=-1;
function size(){if(!sec.offsetHeight)return;vw=stage.clientWidth;vh=stage.clientHeight;const m=vw<700;LW=Math.min(vw*(m?.8:.46),vh*.86,680);const th=Math.min(vh*(m?.5:.6),LW*1.15);D=Math.max(vw*.6,440);
let at=0;A.forEach((c,i)=>{const film=c.x.k==='video'&&!c.tall,sq=c.x.id==='g-amz';c.w=c.tall?th*.5625:c.x.car?th*.72:sq?th*.8:LW;c.h=c.tall?th:c.x.car?th*.9:sq?th*.8:LW/(film?1.7778:1.6);if(i)at+=A[i-1].w/2+c.w/2+(m?18:30);c.at=at;c.e.style.width=c.w+'px';c.e.style.height=c.h+'px';c.e.style.margin=`${-c.h/2}px 0 0 ${-c.w/2}px`});W=at;
const low=vh<520,mid=!m&&vh>vw,cols=m?2:4,rows=Math.ceil(F.length/cols),g=m?12:low?10:24,top=low?128:m?146:184,pad=m?18:Math.max(vw*.045,(vw-1240)/2),aw=vw-2*pad,ah=vh-top-(m?18:36);fw=Math.min((aw-g*(cols-1))/cols,(ah-g*(rows-1))/rows/.74);fh=fw*.74;const y0=top+(ah-(rows*fh+(rows-1)*g))/2;
F.forEach((f,i)=>{const r=Math.floor(i/cols),n=Math.min(cols,F.length-r*cols),l=(vw-(n*fw+(n-1)*g))/2+(i%cols)*(fw+g);f.x=l+fw/2;f.y=y0+r*(fh+g);for(const e of[f.b,f.a]){e.style.width=fw+'px';e.style.height=fh+'px';e.style.left=l+'px';e.style.setProperty('--fh',fh+'px');e.style.setProperty('--fs',C(fw*(m?.088:.074),13,26)+'px');e.style.top=f.y+'px'}});p=-1;run()}
const want=()=>{const r=sec.getBoundingClientRect();return calm?1:C(-r.top/(r.height-vh))};
function draw(){
const cx=vw/2,cy=vh*.55,open=out(C(p/.13)),cam=W*C((p-.045)/.575),sp=io(C((p-.6)/.13)),m=vw<700,R=m?vw*.44:Math.min(vw*.4,620);
const sk=C(vel*900,-9,9);let best=1e9,bi=0;
A.forEach((c,i)=>{const X=c.at-cam,a=C(X/D,-3.1,3.1);
/* лента */
let x=X*.88,y=Math.sin(a*1.15)*vh*.105+(m?C(X,-vw*1.6,vw*1.6)*.42:0),z=(1-Math.cos(a))*D*.95,ry=-Math.sin(a)*52,rz=Math.sin(a*1.15+1.2)*3.6-3.2+(m?9:0),o=Math.abs(X)<D*3?1:0;
if(Math.abs(X)<best){best=Math.abs(X);bi=i}
/* колода в начале */
if(open<1){const d=C(open*1.5-Math.min(i,6)*.07),q=out(d);x=mix((i%3-1)*10,x,q);y=mix(vh*.05-Math.min(i,7)*5,y,q);z=mix(120+i*34,z,q);ry=mix(0,ry,q);rz=mix(((i*37)%19)-9,rz,q);if(i>7&&open<.6)o=0}
/* спираль */
if(sp>0){const th=i/N*Math.PI*(m?5:4)+(p-.6)*9,sx=Math.cos(th)*R,sy=(i/(N-1)-.5)*vh*(m?.7:.6),sz=Math.sin(th)*R+R*.9,q=io(C(sp*1.35-(N-1-i)/N*.35));x=mix(C(x,-vw*1.4,vw*1.4),sx,q);y=mix(y,sy,q);z=mix(z,sz,q);ry=mix(ry,-Math.cos(th)*58,q);rz=mix(rz,Math.cos(th)*5,q);if(q>.02)o=1;else o=Math.abs(X)<D*3?1:0}
const pr=1100/(1100+z);let s=pr*mix(1,m?.42:.4,sp),px=cx+x*pr,py=cy+y*pr,blur=sp>.5?(z>R*1.5?2:z>R?1:0):z>900?3:z>480?2:z>150?1:0;
/* папки */
const f=F[c.fi],q=io(C((p-.755-(c.fi*.011+c.k*.006))/.12));
if(q>0){const kk=c.k%3,fit=Math.min(fw*.64/c.w,fh*.66/c.h),off=c.tall?.2:.1,n=Math.min(3,FOLDERS[c.fi].i.length),tx=f.x+(kk-(n-1)/2)*fw*off,ty=f.y+fh*(.36+kk*.025)-f.lift*fh*.13;px=mix(px,tx,q);py=mix(py,ty,q)-Math.sin(q*Math.PI)*vh*.09;s=mix(s,fit,q);ry=mix(ry,0,q);rz=mix(rz,(kk-(n-1)/2)*7,q)+Math.sin(q*Math.PI)*14;if(q>.5)blur=0;if(c.k>2)o=1-C((q-.9)*10)}
const on=o>0&&px>-c.w&&px<vw+c.w;if(on!==c.vis){c.vis=on;c.e.style.visibility=on?'':'hidden'}
if(!on)return;
c.e.style.transform=`translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) scale(${s.toFixed(4)}) perspective(1300px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) skewX(${(q>0?0:sk*(1-sp)).toFixed(2)}deg)`;
c.e.style.opacity=o;c.e.style.zIndex=q>.5?900-c.k:Math.round(3000-z);
const k='b'+blur;if(k!==c.f){c.e.classList.remove(c.f||'_');c.e.classList.add(k);c.f=k}
c.e.style.pointerEvents=q<.05&&blur===0&&open>.9?'auto':'none'});
/* титры */
T1.forEach((e,i)=>{const q=io(C((p-.02-i*.006)/.09));e.style.transform=`translateY(${-q*115}%) rotate(${q*(i%2?9:-9)}deg)`;e.style.opacity=1-q});
T2.forEach((e,i)=>{const q=out(C((p-.79-i*.005)/.07));e.style.transform=`translateY(${(1-q)*115}%) rotate(${(1-q)*(i%2?-9:9)}deg)`;e.style.opacity=q});
const sh=p>.1&&p<.6;cap.classList.toggle('on',sh);if(bi!==shown&&sh){shown=bi;cap.innerHTML=`<b>${A[bi].x.t}</b><span>${folderOf(A[bi].x.id).t}</span>`}
$('lbar').style.opacity=p>.96?0:1;$('lbar').style.transform=`scaleX(${C(p/.94)})`;
F.forEach((f,i)=>{const q=out(C((p-.735-i*.007)/.09)),t=`translateY(${((1-q)*vh*.35).toFixed(1)}px)`;f.b.style.transform=t;f.a.style.transform=`${t} perspective(700px) rotateX(${(-f.lift*20).toFixed(1)}deg)`;f.b.style.opacity=f.a.style.opacity=q;f.a.style.visibility=f.b.style.visibility=q>0?'':'hidden'})}
function tick(){raf=0;if(!sec.offsetHeight)return;const t=want();if(p<0){p=t;vel=0}const d=t-p;p=Math.abs(d)<.00004?t:p+d*.13;vel=mix(vel,d*.13,.25);let live=Math.abs(d)>=.00004||Math.abs(vel)>.00004;if(!live)vel=0;F.forEach(f=>{const e=f.to-f.lift;f.lift=Math.abs(e)<.004?f.to:f.lift+e*.2;if(e)live=true});draw();if(live)run()}
function run(){if(!raf)raf=requestAnimationFrame(tick)}
if(calm)sec.classList.add('calm');
addEventListener('scroll',()=>{const r=sec.getBoundingClientRect();if(r.bottom>-200&&r.top<innerHeight+200||p>0&&p<1)run()},{passive:true});
let lw=0;addEventListener('resize',()=>{if(stage.clientWidth!==lw||Math.abs(stage.clientHeight-vh)>2){lw=stage.clientWidth;size()}});
size();lw=vw;
addEventListener('load',()=>A.forEach(c=>c.e.firstChild.decode().catch(()=>{})));
}
