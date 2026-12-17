"use strict";
{
const $=i=>document.getElementById(i);
const DAY=864e5,START=new Date(2025,11,25),MET=new Date(2025,9,18);
const U=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
const cal=(a,b)=>Math.round((U(b)-U(a))/DAY);
const add=n=>new Date(2025,11,25+n);
const ann=k=>new Date(2025+k,11,25);
const p2=n=>String(n).padStart(2,'0');
const fmt=d=>`${p2(d.getDate())}.${p2(d.getMonth()+1)}.${d.getFullYear()}`;
const vn=n=>n.toLocaleString('vi-VN');
const WD=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'];
const NUM=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
const ORD=['','nhất','hai','ba','tư','năm','sáu','bảy','tám','chín','mười','mười một'];
const word=k=>NUM[k]??k, ord=k=>ORD[k]??k;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const put=(id,txt)=>{const e=$(id);if(e.textContent===txt)return;e.textContent=txt;if(still)return;e.classList.remove('roll');void e.offsetWidth;e.classList.add('roll')};

/* milestones: every 100 days and every anniversary */
const MS=[];
for(let n=100;n<=10000;n+=100)MS.push({d:add(n),t:`tròn ${vn(n)} ngày bên nhau`,s:`Tròn ${vn(n)} ngày`});
for(let k=1;k<=30;k++)MS.push({d:ann(k),k,t:`tròn ${word(k)} năm thương nhau`,s:`Tròn ${word(k)} năm`});
MS.sort((a,b)=>a.d-b.d);

/* timeline */
const EV=[
 {d:MET,t:'Lần đầu gặp nhau',n:'Một buổi chiều ở Phúc Long, ngồi kể nhau nghe hết chuyện này đến chuyện khác.'},
 {d:START,t:'Ngày mình thương nhau',n:'Ngày Giáng sinh. Con số trên kia bắt đầu đếm từ đây.'},
 {d:add(100),t:'Tròn 100 ngày'},
 {d:add(200),t:'Tròn 200 ngày'},
 {d:new Date(2026,9,18),t:'Một năm ngày gặp nhau',n:'Anh làm cho em một khu vườn nhỏ.'},
 {d:add(300),t:'Tròn 300 ngày'},
 {d:ann(1),t:'Tròn một năm thương nhau',n:'Giáng sinh thứ hai có nhau.'},
 {d:add(500),t:'Tròn 500 ngày'},
 {d:ann(2),t:'Tròn hai năm',n:'Giáng sinh thứ ba có nhau.'},
 {d:add(1000),t:'Tròn 1.000 ngày'},
 {d:ann(3),t:'Tròn ba năm',n:'Giáng sinh thứ tư có nhau.'}
];
const row=r=>`<li class="${r.c}"><time>${fmt(r.d)}</time><span class="dot"></span><div class="c"><h3>${r.t}</h3>${r.n?`<p>${r.n}</p>`:''}</div><span class="st">${r.st}</span></li>`;
function road(today,days){
 let h='',done=false;
 const me={c:'now',d:today,t:'Hôm nay',n:`Đã ${vn(days)} ngày, và vẫn đang đếm tiếp.`,st:'mình đang ở đây'};
 for(const e of EV){
  const k=cal(today,e.d);
  if(k>0&&!done){h+=row(me);done=true}
  h+=row({...e,c:k<0?'past':k===0?'now':'future',st:k<0?'đã qua':k===0?'hôm nay':k===1?'ngày mai':`còn ${vn(k)} ngày`});
  if(k===0)done=true;
 }
 if(!done)h+=row(me);
 $('tl').innerHTML=h;
}

/* full moons, from the mean synodic month */
const SYN=29.530588853*DAY,REF=Date.UTC(2000,0,21,4,40);
const moons=(a,b)=>Math.floor((b-REF)/SYN)-Math.ceil((a-REF)/SYN)+1;

let lastDay=-1,celebrate=false,celeMsg='',animDays=0,preview=false,gf=1,nxCur=null;
const S={};
function paintStats(){
 for(const[id,k]of[['sW','w'],['sH','h'],['sMo','mo'],['sX','x'],['sP','p'],['sB','b']])$(id).textContent=vn(Math.round(S[k]*gf));
}
function daily(today,days){
 road(today,days);
 S.w=Math.floor(days/7);
 $('sW2').textContent=days%7?`tuần và ${days%7} ngày có nhau`:'tuần tròn trịa có nhau';
 S.p=cal(MET,today);
 let x=0;for(let y=2025;y<=today.getFullYear();y++)if(U(new Date(y,11,25))<=U(today))x++;
 S.x=x;
 const toXmas=cal(today,new Date(today.getFullYear(),11,25));
 $('sX2').textContent=toXmas>0&&toXmas<=31?`mùa Giáng sinh có nhau. Mùa thứ ${ord(x+1)} sắp tới rồi.`:'mùa Giáng sinh có nhau';
 const hit=MS.find(m=>cal(m.d,today)===0);
 const mo=today.getMonth(),da=today.getDate();
 let msg='';
 if(hit)msg=`Hôm nay mình ${hit.t} ♡`+(mo===11&&da===25?' Giáng sinh an lành nhé.':'');
 else if(mo===11&&da===24)msg='Đêm Giáng sinh an lành nhé, Vợ Cún ♡';
 else if(mo===9&&da===18&&today.getFullYear()>2025)msg=`Hôm nay tròn ${word(today.getFullYear()-2025)} năm ngày mình gặp nhau ở Phúc Long ♡`;
 celeMsg=msg;
 if(!preview){const c=$('cele');c.hidden=!msg;c.textContent=msg}
 celebrate=!!hit;
}
function tick(){
 const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const days=cal(START,today);
 if(days!==lastDay){lastDay=days;daily(today,days)}
 if(!animDays&&!preview)$('days').textContent=vn(days);
 let y=now.getFullYear()-2025,m=now.getMonth()-11,d=now.getDate()-25;
 if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}
 if(m<0){y--;m+=12}
 put('tY',String(y));put('tM',String(m));put('tD',String(d));
 put('tH',p2(now.getHours()));put('tMi',p2(now.getMinutes()));put('tS',p2(now.getSeconds()));
 const i=MS.findIndex(x=>x.d>now),nx=MS[i],pv=i>0?MS[i-1]:{d:START,s:'Ngày đầu tiên'};
 nxCur=nx;
 const left=cal(today,nx.d);
 $('nxH').textContent=left===1?`Ngày mai là mình ${nx.t}.`:`Còn ${vn(left)} ngày nữa là mình ${nx.t}.`;
 $('nxDate').textContent=`${WD[nx.d.getDay()]}, ${fmt(nx.d)}`+(nx.k?` · Giáng sinh thứ ${ord(nx.k+1)} có nhau`:'');
 $('pre').textContent=`Xem trước ngày ${nx.s.toLowerCase()}`;
 const r=Math.max(0,nx.d-now);
 put('cD',vn(Math.floor(r/DAY)));put('cH',p2(Math.floor(r/36e5)%24));put('cM',p2(Math.floor(r/6e4)%60));put('cS',p2(Math.floor(r/1e3)%60));
 const pc=Math.min(100,Math.max(0,(now-pv.d)/(nx.d-pv.d)*100));
 $('fill').style.width=pc.toFixed(2)+'%';$('tip').style.left=pc.toFixed(2)+'%';$('track').setAttribute('aria-valuenow',Math.floor(pc));
 $('pc').textContent=`đã đi được ${Math.floor(pc)}%`;
 $('pv').textContent=`${pv.s} · ${fmt(pv.d)}`;$('nv').textContent=`${nx.s} · ${fmt(nx.d)}`;
 const mins=Math.floor((now-START)/6e4);
 S.h=Math.floor(mins/60);S.b=mins*72+Math.floor(now.getSeconds()*1.2);S.mo=moons(START.getTime(),now.getTime());
 paintStats();
}
tick();setInterval(tick,1000);

function rollTo(a,b,ms,done){
 if(still||a===b){$('days').textContent=vn(b);done&&done();return}
 animDays++;const t0=performance.now();
 const f=n=>{const p=Math.min(1,Math.max(0,(n-t0)/ms)),e=1-(1-p)**3;$('days').textContent=vn(Math.round(a+(b-a)*e));if(p<1)requestAnimationFrame(f);else{animDays--;done&&done()}};
 requestAnimationFrame(f);
}
rollTo(0,lastDay,1900);

/* stats count up the first time they come into view */
const statsSeen=new IntersectionObserver(es=>{
 if(!es[0].isIntersecting)return;statsSeen.disconnect();if(still)return;
 const t0=performance.now();gf=0;
 const f=n=>{const p=Math.min(1,Math.max(0,(n-t0)/1500));gf=1-(1-p)**3;paintStats();if(p<1)requestAnimationFrame(f)};
 requestAnimationFrame(f);
},{threshold:.3});
statsSeen.observe($('stats'));

/* sky: stars, shooting stars, snow, hearts, sparkles, fireworks */
const hero=$('hero'),cv=$('snow'),g=cv.getContext('2d'),moonEl=$('moon');
const COL=['#efcf93','#e7afbd','#fff4e5','#f6a5b8','#ffd9a8','#bfe3ef'];
let w=0,h=0,T=performance.now()/1000,fl=[],st=[],P=[],R=[],SS=[],run=false,raf=0;
let heartP=celebrate?.25:.06,showUntil=0,nextShoot=T+2.5,nextRocket=0,lastSp=0;
function heart(x,y,s){g.beginPath();g.moveTo(x,y+s*.6);g.bezierCurveTo(x-s*1.2,y-s*.1,x-s*.6,y-s,x,y-s*.35);g.bezierCurveTo(x+s*.6,y-s,x+s*1.2,y-s*.1,x,y+s*.6);g.fill()}
function spark(x,y,s){g.beginPath();g.moveTo(x,y-s);g.quadraticCurveTo(x,y,x+s,y);g.quadraticCurveTo(x,y,x,y+s);g.quadraticCurveTo(x,y,x-s,y);g.quadraticCurveTo(x,y,x,y-s);g.fill()}
function mk(top){return{x:Math.random()*w,y:top?-12:Math.random()*h,r:rnd(.7,3),v:rnd(.25,.95),ph:rnd(0,6.3),hz:Math.random()<heartP}}
function stars(){
 st=[];const r=moonEl.getBoundingClientRect(),hr=hero.getBoundingClientRect();
 const x0=r.left-hr.left-12,x1=r.right-hr.left+12,y0=r.top-hr.top-12,y1=r.bottom-hr.top+12;
 const n=Math.round(Math.min(150,w*h/8000));
 for(let i=0;i<n*3&&st.length<n;i++){const x=rnd(0,w),y=rnd(0,h*.52);if(x>x0&&x<x1&&y>y0&&y<y1)continue;st.push({x,y,r:rnd(.4,1.5),ph:rnd(0,6.3),sp:rnd(.6,2.4)})}
}
function draw(){
 g.clearRect(0,0,w,h);
 g.fillStyle='#fff8e8';
 for(const s of st){g.globalAlpha=still?.7:.2+.8*(.5+.5*Math.sin(T*s.sp+s.ph));g.beginPath();g.arc(s.x,s.y,s.r,0,6.283);g.fill()}
 g.globalAlpha=1;g.globalCompositeOperation='lighter';g.lineCap='round';
 for(const s of SS){const ex=s.x-s.vx*14,ey=s.y-s.vy*14,gr=g.createLinearGradient(s.x,s.y,ex,ey);gr.addColorStop(0,`rgba(255,246,225,${Math.max(0,s.l)})`);gr.addColorStop(1,'rgba(255,246,225,0)');g.strokeStyle=gr;g.lineWidth=1.8;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(ex,ey);g.stroke()}
 for(const r of R){g.fillStyle=r.c;g.globalAlpha=1;g.beginPath();g.arc(r.x,r.y,2.3,0,6.283);g.fill();g.globalAlpha=.35;g.beginPath();g.arc(r.x-r.vx*2,r.y-r.vy*2,1.7,0,6.283);g.fill()}
 for(const p of P){
  if(p.t==='f'){g.globalAlpha=Math.max(0,p.l);g.strokeStyle=p.c;g.lineWidth=2;g.beginPath();g.moveTo(p.px,p.py);g.lineTo(p.x,p.y);g.stroke()}
  else if(p.t==='s'){g.globalAlpha=Math.max(0,p.l);g.fillStyle=p.c;spark(p.x,p.y,p.s)}
  else if(p.t==='r'){g.globalAlpha=Math.max(0,p.l)*.6;g.strokeStyle=p.c;g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.stroke()}
 }
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(const f of fl){
  if(f.hz){g.fillStyle='rgba(231,175,189,.85)';heart(f.x,f.y,f.r*2.4)}
  else{g.fillStyle=`rgba(255,250,240,${.45+f.r/5})`;g.beginPath();g.arc(f.x,f.y,f.r,0,6.283);g.fill()}
 }
 for(const p of P)if(p.t==='b'){g.globalAlpha=Math.max(0,p.l);g.fillStyle=p.c;heart(p.x,p.y,p.s)}
 g.globalAlpha=1;
}
function launch(x){R.push({x:x??rnd(w*.15,w*.85),y:h*.95,vx:rnd(-.6,.6),vy:-rnd(8.5,11.5)*Math.sqrt(h/800),ty:rnd(h*.1,h*.34),c:pick(COL),hz:Math.random()<.5})}
function boom(x,y,c,hz){
 const c2=pick(COL);
 if(hz){const N=72,k=.15*Math.min(1.3,w/700+.4);for(let i=0;i<N;i++){const t=i/N*6.283,hx=16*Math.sin(t)**3,hy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));P.push({t:'f',x,y,px:x,py:y,vx:hx*k*rnd(.96,1.04),vy:hy*k*rnd(.96,1.04),l:1,dl:rnd(.009,.012),gr:.012,c:i%3?c:c2})}}
 else{for(let i=0;i<90;i++){const a=rnd(0,6.283),sp=rnd(1.2,3.4);P.push({t:'f',x,y,px:x,py:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:1,dl:rnd(.008,.014),gr:.03,c:Math.random()<.7?c:c2})}}
 P.push({t:'r',x,y,r:4,l:.9,c});
}
function step(now){
 T=now/1000;
 for(const f of fl){f.ph+=.012;f.y+=f.v*(.6+f.r*.35);f.x+=Math.sin(f.ph)*.35;if(f.y>h+12)Object.assign(f,mk(true));if(f.x<-12)f.x=w+12;if(f.x>w+12)f.x=-12}
 if(T>nextShoot){SS.push({x:rnd(w*.25,w*.95),y:rnd(h*.04,h*.3),vx:-rnd(7,11),vy:rnd(2.2,3.6),l:1});nextShoot=T+rnd(4,10)}
 const show=T<showUntil;
 if((show||celebrate)&&T>nextRocket){launch();nextRocket=T+(show?rnd(.3,.75):rnd(4,8))}
 for(const s of SS){s.x+=s.vx;s.y+=s.vy;s.l-=.016}
 SS=SS.filter(s=>s.l>0);
 for(const r of R){r.x+=r.vx;r.y+=r.vy;r.vy+=.08;if(r.vy>-1.4||r.y<r.ty){r.done=1;boom(r.x,r.y,r.c,r.hz)}}
 R=R.filter(r=>!r.done);
 for(const p of P){
  if(p.t==='f'){p.px=p.x;p.py=p.y;p.vx*=.975;p.vy*=.975;p.vy+=p.gr;p.x+=p.vx;p.y+=p.vy;p.l-=p.dl}
  else if(p.t==='b'){p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.vx*=.99;p.l-=.011}
  else if(p.t==='s'){p.x+=p.vx;p.y+=p.vy;p.l-=.03}
  else{p.r+=3.2;p.l-=.03}
 }
 P=P.filter(p=>p.l>0);
 draw();raf=requestAnimationFrame(step);
}
function size(){
 const d=Math.min(devicePixelRatio||1,2);w=hero.clientWidth;h=hero.clientHeight;
 cv.width=Math.round(w*d);cv.height=Math.round(h*d);g.setTransform(d,0,0,d,0,0);
 const n=Math.round(Math.min(170,w*h/7500));while(fl.length<n)fl.push(mk());fl.length=n;stars();draw();
}
function burst(x,y,n=16){
 for(let i=0;i<n;i++){const a=rnd(0,6.283),sp=rnd(1,3.8);P.push({t:'b',x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-1.8,s:rnd(5,12),l:1,c:Math.random()<.55?'#e7afbd':'#fff4e5'})}
 P.push({t:'r',x,y,r:3,l:.7,c:'#fff4e5'});
 if(still){draw();setTimeout(()=>{P=[];draw()},900)}
}
const sizer=new ResizeObserver(size);sizer.observe(hero);
const heroSeen=new IntersectionObserver(es=>{const on=es[0].isIntersecting;if(on&&!still&&!run){run=true;raf=requestAnimationFrame(step)}else if(!on&&run){run=false;cancelAnimationFrame(raf)}});heroSeen.observe(hero);
const pt=e=>{const r=hero.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
hero.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 const[x,y]=pt(e);hero.style.setProperty('--mx',((x/w-.5)*2).toFixed(3));
 if(!still&&run&&performance.now()-lastSp>28){lastSp=performance.now();P.push({t:'s',x:x+rnd(-4,4),y:y+rnd(-4,4),vx:rnd(-.4,.4),vy:rnd(.1,.7),l:1,s:rnd(2,4.5),c:pick(['#efcf93','#fff4e5','#e7afbd'])})}
});
hero.addEventListener('pointerleave',()=>hero.style.setProperty('--mx','0'));
let tapT=0,tapX=0,tapY=0;
function fire(x){if(still){burst(x,h*.3,30);return}launch(x);launch(Math.min(w-20,Math.max(20,x+rnd(-110,110))))}
hero.addEventListener('click',e=>{
 if(e.target.closest('a,button,#pups'))return;
 const[x,y]=pt(e),n=performance.now();burst(x,y);
 if(n-tapT<380&&Math.hypot(x-tapX,y-tapY)<70){fire(x);tapT=0}else{tapT=n;tapX=x;tapY=y}
});
const pups=$('pups');let hugT=0;
function hug(){
 pups.classList.add('hug');clearTimeout(hugT);hugT=setTimeout(()=>pups.classList.remove('hug'),1700);
 const r=hero.getBoundingClientRect(),b=pups.getBoundingClientRect();
 burst(b.left+b.width/2-r.left,b.top-r.top+20,24);
}
pups.addEventListener('click',hug);
pups.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hug()}});
if(celebrate){showUntil=T+12;nextRocket=T+.6}

/* preview of the next milestone day */
function setHearts(p){heartP=p;for(const f of fl)f.hz=Math.random()<p}
$('pre').addEventListener('click',()=>{
 if(preview||!nxCur)return;preview=true;
 const nx=nxCur,target=cal(START,nx.d),c=$('cele');
 hero.scrollIntoView({behavior:still?'auto':'smooth'});
 c.hidden=false;c.textContent=`Xem trước ${fmt(nx.d)}: hôm nay mình ${nx.t} ♡`;
 setTimeout(()=>{
  rollTo(lastDay,target,1500);
  const n=performance.now()/1000;showUntil=n+9;nextRocket=n;setHearts(.3);
  if(still)burst(w/2,h*.35,30);
 },800);
 setTimeout(()=>{setHearts(celebrate?.25:.06);rollTo(target,lastDay,1200,()=>{preview=false;c.textContent=celeMsg;c.hidden=!celeMsg})},12000);
});

/* sky lanterns at the end */
const end=$('end'),lans=$('lans');let lanOn=false;
function lantern(o={}){
 if(lans.childElementCount>16)return;
 const el=document.createElement('span');el.className='lan';
 el.style.cssText=`--x:${(o.x??rnd(3,95)).toFixed(1)}%;--s:${(o.s??rnd(.55,1.05)).toFixed(2)};--t:${(o.t??rnd(15,23)).toFixed(1)}s;--w:${rnd(2.4,4).toFixed(2)}s;--h:${end.clientHeight+170}px;opacity:${(o.op??rnd(.55,.95)).toFixed(2)}`;
 if(o.delay)el.style.animationDelay=`-${o.delay.toFixed(1)}s`;
 if(still)el.style.transform=`translateY(-${rnd(90,end.clientHeight).toFixed(0)}px)`;
 el.innerHTML='<i></i>';
 el.addEventListener('animationend',e=>{if(e.target===el)el.remove()});
 lans.appendChild(el);
}
const endSeen=new IntersectionObserver(es=>{lanOn=es[0].isIntersecting;if(lanOn&&!lans.childElementCount)for(let i=0;i<7;i++)lantern({delay:rnd(0,13)})});
endSeen.observe(end);
if(!still)setInterval(()=>{if(lanOn&&!document.hidden)lantern()},2600);
$('wish').addEventListener('click',()=>lantern({x:rnd(40,60),s:1.5,t:13,op:1}));
}

if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
