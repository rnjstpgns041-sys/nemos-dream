{
const $=i=>document.getElementById(i),all=(s,p=document)=>[...p.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=t=>{t=cl(t);return t*t*(3-2*t)},seg=(p,a,b)=>cl((p-a)/(b-a));
const kf=(p,k)=>{if(p<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(p<k[i][0])return k[i-1][1]+(k[i][1]-k[i-1][1])*ss(seg(p,k[i-1][0],k[i][0]));return k.at(-1)[1]};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const press=(box,f)=>all('button',box).forEach(b=>b.setAttribute('aria-pressed',f(b)));

/* ---------- 바꿔 쓰는 내용 ---------- */
/* 사진: img/이름-before.jpg, img/이름-after.jpg */
const CASES=[['custom','냉장고장 맞춤제작','신축 아파트 무옵션 세대','223833108339'],['homebar','조명 유리문 홈바장','청주','223831173880'],['entry','현관 신발장 LED 조명 홈바장','대전 유성구 문지동','223917629832'],['yongmun','LG 오브제 자리 만들기','대전 용문동 둔산더샵엘리프','223845410630']];
/* 가격: 만원, VAT 별도 */
const PRICE={
 make:{name:'새로 짜기',label:'함께 넣을 장',list:[['기본형',110,''],['로봇청소기장',110,'robot'],['렌지장·밥솥장·오븐장',120,'range'],['밥솥장 + 렌지장',125,'both'],['홈바장',140,'bar'],['홈바장 + 렌지장 또는 밥솥장',150,'barrange']]},
 fix:{name:'칸막이 빼기',label:'작업 범위',list:[['칸막이 제거',30,''],['칸막이 제거 + 틈새장',70,'gap']]},
 bar:{name:'홈바 꾸미기',label:'홈바 종류',list:[['홈바장만 추가',100,'add'],['와이드 홈바장',140,'wide'],['디스플레이장',145,'glass'],['홈바장 + 수납장',160,'store'],['옆조명 홈바장',170,'side'],['라운드 홈바장',240,'round']]}};
const COLORS=[['세이지','#a9cbb4'],['분홍','#efbdb2'],['버터','#f3d58a'],['하늘','#b5d0e2'],['흰색','#fbfaf6'],['차콜','#4a5152']];
const REVIEWS=[
 ['입주전에 계약한 냉장고 설치가 불가하다고해서 난감했는데 완전히 해결됐어요!','대전 신축 아파트','틈새 홈카페장 + 로봇청소기장','224277045640'],
 ['구매한 냉장고가 들어가지 않아 난감했는데 깔끔하게 작업해주셔서 너무 감사합니다 많이 추천할게요!!','홍성 내포 반도유보라마크에디션','냉장고장 중간 가림막 제거','223843274881'],
 ['이래서 다들 옵션 안 넣고 따로 시공하나봐요','신축 아파트 무옵션 세대','냉장고장 맞춤제작','223833108339'],
 ['정말 감쪽같네요! 냉장고가 제자리를 찾은 것 같아요 덕분에 새 아파트에 완벽한 주방이 생겼습니다!!','대전 중촌 SK뷰','삼성 비스포크 자리 만들기','223895189104'],
 ['처음부터 이렇게 시공된 것 같아요!','대전 중촌 SK뷰','LG 오브제 1+1+1 + 김치냉장고','223828245418'],
 ['벽지와 마루는 생각도 못했는데 깔끔하게 마감해주셔서 너무 감사합니다!!','대전 선화동 하늘채 스카이엔2차','냉장고장 중간 칸막이 제거','224070896477'],
 ['이사 일정 때문에 무리하게 작업을 부탁드렸는데 최대한 맞춰서 작업해주셔서 너무 너무 감사합니다!!','대전 용문동 둔산더샵엘리프','LG 오브제 자리 만들기','223845410630'],
 ['냉장고 넣으면 공간이 애매하게 남아서 고민이였는데 이렇게 칸막이로 문을 만들어 설치하니 너무 깔끔하고 좋아요 많이 추천해드리겠습니다!!','신축 아파트','상부장 재사용 + 칸막이 제거','224271127551']];
const REGIONS=['대전','세종','천안·아산','청주','홍성·내포','전북','경기 남부'],JOBS=['냉장고장 맞춤제작','칸막이·기둥 제거','홈바장','신발장 오픈장','로봇청소기장','수납장·홈카페장'];

/* ---------- 첫 이야기: 스크롤 = 시간 ---------- */
const story=$('s-home'),pin=$('pin'),flood=$('flood'),chs=all('.ch'),dims=all('.dim');
const progress=e=>{const r=e.getBoundingClientRect();return cl(-r.top/Math.max(1,r.height-innerHeight))};
let flat=calm,S,A,B,V,D=[];
if(!flat)try{if(!window.NEMO)throw 0;S=NEMO.stage($('stage'),{shadow:innerWidth<760?1024:2048})}catch{flat=true}
if(flat)root.classList.add('flat');
else{
 A=NEMO.build({kind:'make',door:'1+1+1',opt:'barrange',color:'#a9cbb4'});B=NEMO.build({kind:'fix',door:'1+1+1',color:'#efbdb2'});
 S.sc.add(A.g,B.g);
 /* 치수선 세 개 */
 const g=new THREE.MeshBasicMaterial({color:'#007a3a'}),bar=(w,h,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),g);S.sc.add(m);return m};
 const fx=A.fridges[1].userData.h.x,fz=1.62;
 D=[{m:bar(.014,1.87,.014),at:[fx-1.06,.95,fz],ax:'y'},{m:bar(1.84,.014,.014),at:[fx,2.03,fz],ax:'x'},{m:bar(.014,.014,.62),at:[fx+1.06,.02,fz-.3],ax:'z'}];
 V=new THREE.Vector3();S.size();$('stage').classList.add('on')}
function texts(p){for(const c of chs){const a=+c.dataset.a,b=+c.dataset.b,i=seg(p,a,a+.03),o=1-seg(p,b-.025,b),v=Math.min(ss(i),ss(o));
  c.style.visibility=v>.01?'visible':'hidden';c.style.opacity=v;c.style.filter=v<.99?`blur(${(1-v)*14}px)`:'none';c.style.transform=`translateY(${(1-ss(i))*36-(1-ss(o))*36}px)`}}
function scene(p){
 const m=S.w<760,f=Math.min(seg(p,.585,.635),1-seg(p,.69,.735)),sd=1-Math.min(seg(p,.54,.6),1-seg(p,.69,.745));
 /* A: 맞춤제작 */
 const e=p<.32?ss(seg(p,.09,.17)):1-ss(seg(p,.32,.475));
 const out=p<.4?ss(seg(p,.08,.16)):1-ss(seg(p,.57,.625)),side=p<.42?ss(seg(p,.3,.37)):1-ss(seg(p,.505,.58));
 A.pose(e,out,side);
 const swap=ss(seg(p,.685,.75));A.g.position.x=-swap*8;A.g.visible=swap<.99;
 /* B: 칸막이 제거 */
 B.g.visible=swap>.01;B.g.position.x=(1-swap)*8;
 const po=ss(seg(p,.79,.86)),ho=B.post.userData.h;B.post.position.set(ho.x+po*.5,ho.y,ho.z+po*3.4);B.post.rotation.set(-po*.5,po*.6,0);B.post.scale.setScalar(1-.999*ss((po-.82)/.18));B.post.visible=po<.995;
 B.rail.visible=p>.865&&p<.99;B.rail.scale.set(Math.max(.001,ss(seg(p,.865,.905))),1,1);
 const bf=1-ss(seg(p,.91,.975));B.pose(0,bf,bf);
 const yaw=kf(p,[[0,.52],[.1,.3],[.2,.62],[.31,.5],[.48,-.42],[.56,-.1],[.64,0],[.69,.1],[.75,.5],[.87,.3],[1,.46]]),pitch=kf(p,[[0,.1],[.2,.2],[.48,.13],[.64,.03],[.75,.13],[.87,-.02],[1,.09]]),big=1-sd;
 const z=1-(m?.22:.13)*Math.min(seg(p,.1,.17),1-seg(p,.3,.36));S.frame({W:3.2,Hh:2.5,yaw,pitch,ty:1.17,fw:(m?(S.h<720?.74:1)-.1*big:.52)*z,fh:(m?(S.h<720?.47:.56)-.06*big:.72-.12*big)*z,sx:m?0:.2*sd,sy:m?(S.h<720?.24:.19)*sd+.12*big:.02+.13*big});
 flood.style.clipPath=`circle(${ss(f)*125}% at 50% 62%)`;S.floor.material.opacity=.13+.12*ss(f);
 const dv=Math.min(seg(p,.165,.2),1-seg(p,.28,.305));
 D.forEach((d,i)=>{const t=ss(dv*1.6-i*.25);d.m.visible=t>.01;d.m.position.set(...d.at);d.m.scale[d.ax]=Math.max(.001,t);
  V.set(...d.at).project(S.cam);const el=dims[i];el.style.opacity=t;el.style.transform=`translate(${(V.x+1)/2*S.w}px,${(1-V.y)/2*S.h}px) translate(-50%,-50%)`});
 S.draw()}

/* ---------- 시공 전후 ---------- */
const works=$('s-works'),slide=$('slide'),range=$('range-o');let ci=0;
$('cases').innerHTML=CASES.map((c,i)=>`<button type="button" aria-pressed="${!i}"><b>${c[1]}</b>${c[2]}</button>`).join('');
const cb=all('button',$('cases')),wipe=v=>{range.value=v;slide.style.setProperty('--x',v+'%')};
for(const c of CASES)for(const k of['before','after'])new Image().src=`img/${c[0]}-${k}.jpg`;
function pick(i){if(i===ci)return;ci=i;const c=CASES[i],[a,b]=all('img',slide);a.src=`img/${c[0]}-before.jpg`;b.src=`img/${c[0]}-after.jpg`;a.alt=c[1]+' 공사 전';b.alt=c[1]+' 공사 후';
 slide.classList.remove('swap');void slide.offsetWidth;slide.classList.add('swap');press($('cases'),b=>b===cb[i]);$('caselink').href='https://nemos-dream.com/case-'+c[3]}
range.addEventListener('input',()=>wipe(range.value));
cb.forEach((b,i)=>b.addEventListener('click',()=>{if(flat){pick(i);wipe(50);return}scrollTo({top:works.offsetTop+(works.offsetHeight-innerHeight)*(i+.52)/CASES.length})}));
function wscene(p){const n=CASES.length,q=Math.min(p*n,n-.0001),i=Math.floor(q),t=q-i;pick(i);wipe(100-100*ss(seg(t,.16,.72)));cb.forEach((b,j)=>b.style.setProperty('--f',j<i?1:j===i?t:0))}
if(flat)wipe(50);

/* ---------- 부드러운 스크롤 루프 ---------- */
/* 아무리 빨리 내려도 장면은 이 속도보다 빨리 지나가지 않는다 (1초에 전체의 몇 %) */
const SPEED={story:.1,works:.13,back:3};
let ps=0,pw=0,seen=true,inS=false,inW=false,last=0;
const chase=(now,to,max,ease,dt)=>{const d=to-now,s=(d<0?max*SPEED.back:max)*dt;return Math.abs(d)<.0001?to:now+cl(d*(1-Math.exp(-dt*ease)),-s,s)};
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(flat)return;
 const r=story.getBoundingClientRect();if(r.bottom>0){const to=progress(story),sz=S.size();if(!inS){ps=to;seen=true}inS=true;if(ps!==to||sz||seen){ps=chase(ps,to,SPEED.story,8,dt);seen=false;texts(ps);scene(ps);$('hint').style.opacity=1-seg(ps,.005,.03)}}else inS=false;
 const w=works.getBoundingClientRect();if(w.top<innerHeight&&w.bottom>0){const to=progress(works);if(!inW){pw=to;wscene(pw)}inW=true;if(pw!==to){pw=chase(pw,to,SPEED.works,9,dt);wscene(pw)}}else inW=false}
if(!flat){texts(0);requestAnimationFrame(loop)}
/* 손가락으로 넘길 때 멈추는 자리: 이야기 장면, 시공 사례, 진행 카드마다 하나씩 */
const stop=(box,css)=>{const e=document.createElement('i');e.className='stop';e.style.cssText=css;box.append(e);return e};
if(!flat){const at=(box,ps)=>ps.forEach(p=>stop(box,`top:calc((100% - 100svh)*${p})`));at(story,[0,.22,.42,.66,.81,1]);at(works,[0,...CASES.map((c,i)=>(i+.8)/CASES.length)])}

/* ---------- 위치 눈금, 글자 채우기, 등장 ---------- */
const TK=[['home','처음'],['works','시공 전후'],['price','가격'],['services','하는 일'],['why','네모의꿈'],['steps','진행 순서'],['reviews','후기'],['faq','질문'],['area','출장 지역'],['quote','견적']];
$('ticks').innerHTML=TK.map(t=>`<a href="#${t[0]==='quote'?'':'s-'}${t[0]}"><span>${t[1]}</span></a>`).join('');
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="#"]'),t=l&&$(l.hash.slice(1));if(t&&Math.abs(t.getBoundingClientRect().top)>innerHeight*3){root.style.scrollBehavior='auto';setTimeout(()=>root.style.scrollBehavior='',120)}});
const secs=all('main>section'),head=document.querySelector('.top'),sid=t=>$(t[0]==='quote'?'quote':'s-'+t[0]);const read=$('read');read.innerHTML=read.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const words=all('span',read);
function onScroll(){const hd=head.offsetHeight-1,main=!story.hidden;let u;for(const s of secs)if(!s.hidden&&s.getBoundingClientRect().top<=hd)u=s;head.classList.toggle('inv',!!u&&'dark'in u.dataset);
 if(main){let k=0;TK.forEach((t,i)=>{if(sid(t).getBoundingClientRect().top<innerHeight*.5)k=i});all('a',$('ticks')).forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));$('ticks').classList.toggle('inv','dark'in sid(TK[k]).dataset)}
 const r=read.getBoundingClientRect(),q=(innerHeight*.78-r.top)/(r.height+innerHeight*.3)*words.length;if(!calm)words.forEach((w,i)=>w.style.setProperty('--o',.16+.84*cl(q-i)));
 $('bar').classList.toggle('on',scrollY>innerHeight*(main?.7:.35)&&$('quote').getBoundingClientRect().top>innerHeight*.6)}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{seen=true;onScroll()});onScroll();
const tween=(from,to,ms,f)=>{if(calm)return f(to);const t0=performance.now(),st=t=>{const k=cl((t-t0)/ms);f(from+(to-from)*(1-(1-k)**4));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);if(e.target.id==='count')tween(0,1500,1800,v=>e.target.textContent=Math.round(v).toLocaleString('ko-KR'));else e.target.classList.add('in')}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
all('.rise').forEach(e=>io.observe(e));io.observe($('count'));

/* ---------- 가격 고르기 ---------- */
const P={kind:'make',door:'1+1+1',i:4,f:COLORS[0][1],open:false};let shown=140,run=0;
$('kinds').innerHTML=Object.entries(PRICE).map(([k,v])=>`<button type="button" data-k="${k}">${v.name}</button>`).join('');
$('doors').innerHTML=[['1+1+1','1+1+1'],['4+4','4도어+4도어'],['4+3','4도어+3도어']].map(d=>`<button type="button" data-d="${d[0]}">${d[1]}</button>`).join('');
$('dots').innerHTML=COLORS.map(c=>`<button type="button" style="--c:${c[1]}" data-f="${c[1]}" aria-label="${c[0]}"></button>`).join('');
let G,C,yaw=.5,yt=.5,ex=0,op=0,dirty=true,vis=false;
if(!flat)try{G=NEMO.stage($('model'),{shadow:1024})}catch{root.classList.add('flat')}
function rebuild(pop){if(!G)return;if(C){G.sc.remove(C.g);C.free()}C=NEMO.build({kind:P.kind,door:P.kind==='make'?P.door:'1+1+1',opt:PRICE[P.kind].list[P.i][2],color:P.f,post:false});G.sc.add(C.g);ex=pop&&!calm?.36:0;op=0;dirty=true}
function show(pop=true){const p=PRICE[P.kind],o=p.list[P.i],id=++run;
 $('opts').innerHTML=p.list.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===P.i}">${x[0]}<em>${x[1]}만원</em></button>`).join('');
 $('optname').textContent=p.label;$('doorbox').hidden=P.kind!=='make';$('dots').hidden=$('open').hidden=P.kind==='bar';
 press($('kinds'),b=>b.dataset.k===P.kind);press($('doors'),b=>b.dataset.d===P.door);press($('dots'),b=>b.dataset.f===P.f);
 tween(shown,o[1],600,v=>{if(id===run)$('won').textContent=Math.round(v)});shown=o[1];rebuild(pop)}
$('kinds').addEventListener('click',e=>{const k=e.target.dataset.k;if(k&&k!==P.kind){P.kind=k;P.i=0;show()}});
$('doors').addEventListener('click',e=>{const d=e.target.dataset.d;if(d){P.door=d;show()}});
$('dots').addEventListener('click',e=>{const f=e.target.dataset.f;if(f){P.f=f;const o=op;show(false);op=o}});
$('opts').addEventListener('click',e=>{const b=e.target.closest('button');if(b){P.i=+b.dataset.i;show();$('opts').children[P.i].focus({preventScroll:true})}});
$('open').addEventListener('click',()=>{P.open=!P.open;$('open').setAttribute('aria-pressed',P.open);$('open').textContent=P.open?'문 닫기':'문 열어보기'});
if(G){const c=$('model');let x0=null;c.addEventListener('pointerdown',e=>{x0=e.clientX;c.setPointerCapture(e.pointerId);$('grab').style.opacity=0});c.addEventListener('pointermove',e=>{if(x0===null)return;yt=cl(yt-(e.clientX-x0)*.007,-1.15,1.15);x0=e.clientX});for(const t of['pointerup','pointercancel'])c.addEventListener(t,()=>x0=null);
 c.addEventListener('keydown',e=>{const d={ArrowLeft:-.18,ArrowRight:.18}[e.key];if(d){e.preventDefault();yt=cl(yt+d,-1.15,1.15)}});
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;dirty=true}).observe(c);
 (function turn(){requestAnimationFrame(turn);if(!vis)return;const sz=G.size(),o=P.open?1:0;
  if(!sz&&!dirty&&Math.abs(yt-yaw)<.0005&&ex===0&&Math.abs(o-op)<.001)return;dirty=false;
  yaw+=(yt-yaw)*.14;op+=(o-op)*.09;if(Math.abs(o-op)<.001)op=o;ex=ex<.002?0:ex*.9;C.pose(ex);C.open(op);
  G.frame({W:Math.max(2.5,C.W+.5),Hh:2.5,yaw,pitch:.12,fw:.84,fh:G.w<500?.6:.68,sy:G.w<500?-.07:-.01});G.draw()})()}
show(false);

/* ---------- 후기 ---------- */
const RP={'224277045640':'svc-storage','223833108339':'custom-after','223895189104':'rev-bespoke','223828245418':'rev-objet','223845410630':'yongmun-after'};
const track=$('track');let big=0;
track.innerHTML=REVIEWS.map(r=>{const im=RP[r[3]];return `<li class="${im?'':'big'+(big++%2?' alt':'')}">${im?`<img src="img/${im}.jpg" alt="${r[2]} 시공 사진" loading="lazy">`:''}<article><blockquote>“${r[0]}”</blockquote><div><b>${r[1]}</b>${r[2]}<br><a href="https://nemos-dream.com/case-${r[3]}">현장 보기</a></div></article></li>`}).join('');
track.insertAdjacentHTML('afterend','<p class="count" id="nth"></p>');
const cards=[...track.children];let cur=-1;
function fan(){const w=cards[0].offsetWidth;if(!w)return;const q=track.scrollLeft/w;if(!calm)cards.forEach((c,i)=>{const k=cl(i-q,-1,1);c.style.setProperty('--k',k);c.style.setProperty('--a',Math.abs(k));c.style.setProperty('--z',Math.min(9,Math.round(Math.abs(i-q))))});const n=Math.round(q);if(n!==cur){cur=n;$('nth').textContent=`${n+1} / ${cards.length}`}}
track.addEventListener('scroll',fan,{passive:true});addEventListener('resize',fan);fan();
const go=d=>track.scrollTo({left:cl(cur+d,0,cards.length-1)*cards[0].offsetWidth,behavior:calm?'auto':'smooth'});
$('prev').addEventListener('click',()=>go(-1));$('next').addEventListener('click',()=>go(1));
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}});

/* ---------- 보이면 한 번 움직이기 ---------- */
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){see.unobserve(e.target);e.target.classList.add('see')}}),{threshold:.35});

/* ---------- 하는 일 ---------- */
all('button',$('gal')).forEach(b=>{const on=()=>all('button',$('gal')).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});b.addEventListener('click',on);if(matchMedia('(hover:hover) and (min-width:761px)').matches)b.addEventListener('pointerenter',on)});

/* ---------- 수평계 ---------- */
const level=$('level'),bub=v=>level.style.setProperty('--b',v);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>bub(0),350)}},{threshold:.6}).observe(level);
level.addEventListener('pointermove',e=>{const r=level.getBoundingClientRect();bub(((e.clientX-r.left)/r.width-.5)*-150)});level.addEventListener('pointerleave',()=>bub(0));

/* ---------- 진행 순서 카드 ---------- */
const deck=[...$('deck').children];deck.forEach((c,i)=>{c.style.setProperty('--i',i);see.observe(c)});
function stack(){if(calm||!deck[0].offsetHeight)return;const gap=parseFloat(getComputedStyle($('deck')).rowGap)||28;deck.forEach((c,i)=>{const n=deck[i+1];if(!n)return;const r=c.getBoundingClientRect(),t=cl(1-(n.getBoundingClientRect().top-r.top)/(c.offsetHeight+gap));c.style.setProperty('--s',1-t*.05)})}
addEventListener('scroll',stack,{passive:true});stack();
if(!calm){const st=deck.map(()=>stop($('s-steps'),'')),put=()=>{const h=deck[0].offsetHeight;if(!h)return;const d=$('deck'),g=parseFloat(getComputedStyle(d).rowGap)||28,y=d.getBoundingClientRect().top-$('s-steps').getBoundingClientRect().top;st.forEach((e,i)=>{e.style.top=y+i*(h+g)+'px';e.style.scrollMarginTop=`calc(${getComputedStyle(deck[i]).top} - var(--hd))`})};new ResizeObserver(put).observe($('s-steps'))}

/* ---------- 질문 대화: 내용은 index.html의 details에서 읽는다 ---------- */
const QA=all('details',$('src')).map(d=>[d.querySelector('summary').textContent,d.querySelector('p').textContent,d.dataset.g,'top'in d.dataset]),log=$('log');let typing,cq=0;
const TOP='많이 묻는 질문',GR=[TOP,...new Set(QA.map(q=>q[2]))];$('qg').innerHTML=GR.map(g=>`<button type="button" aria-pressed="${g===TOP}">${g}</button>`).join('');
function listQ(g,find=''){const f=find.replace(/\s/g,''),hit=QA.map((q,i)=>[q,i]).filter(([q])=>f?(q[0]+q[1]).replace(/\s/g,'').includes(f):g===TOP?q[3]:q[2]===g);press($('qg'),b=>!f&&b.textContent===g);
 $('qs').innerHTML=hit.map(([q,i])=>`<button type="button" data-i="${i}" aria-pressed="${i===cq}">${q[0]}</button>`).join('')||'<p class="none">찾는 답이 없어요. 아래 버튼으로 문자를 보내 물어봐 주세요.</p>';return hit.length}
listQ(TOP);$('qg').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')listQ(e.target.textContent)});
const say=(cls,t)=>{const p=document.createElement('p');p.className=cls;p.textContent=t;log.append(p);log.scrollTo({top:1e6,behavior:calm?'auto':'smooth'});return p};
say('you','안녕하세요. 많이 물어보시는 것부터 답해 드릴게요.');say('me',QA[0][0]);say('you',QA[0][1]);
$('qs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const q=QA[cq=+b.dataset.i];press($('qs'),x=>x===b);if(typing){clearTimeout(typing.t);typing.end()}
 say('me',q[0]);const d=say('you dot','');d.innerHTML='<i></i><i></i><i></i>';const end=()=>{d.remove();say('you',q[1]);typing=null};typing={end,t:setTimeout(end,calm?0:750)};
 if(innerWidth<=760)$('chat').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})});

/* ---------- 출장 지역: 이름, 위도, 경도, 글자 위치, 구역, 안내 페이지 ---------- */
const TOWNS=[['대전',36.35,127.38,'r',0,'daejeon'],['세종',36.49,127.27,'l',0,'sejong'],['천안·아산',36.8,127.08,'r',0,'cheonan'],['청주',36.64,127.49,'r',0,'cheongju'],['홍성·내포',36.6,126.66,'b',0,'hongseong'],['당진',36.89,126.63,'b',0],['논산',36.19,127.1,'l',0],['금산',36.11,127.49,'r',0],['충주',36.99,127.93,'b',0],['전주',35.81,127.13,'r',1],['군산',35.98,126.72,'l',1],['익산',35.97,126.96,'b',1],['정읍',35.57,126.86,'r',1],['김제',35.79,126.88,'l',1],['완주',35.92,127.2,'r',1],['평택',36.99,127.1,'l',2],['수원',37.27,127.01,'l',2],['동탄',37.19,127.12,'r',2],['화성',37.19,126.81,'l',2],['오산',37.13,127.06,'l',2],['용인',37.28,127.21,'r',2]];
const ZONE=['가장 빠르게 가는 지역이에요','전북도 일정 맞춰 가요','경기 남부도 일정 맞춰 가요'],xy=t=>[(t[2]-126.3)*322,(37.35-t[1])*400],mapart=$('mapart'),O=xy(TOWNS[0]);
mapart.innerHTML=[110,220,330,440].map(r=>`<circle class="ring" cx="${O[0]}" cy="${O[1]}" r="${r}"/>`).join('')+TOWNS.map((t,i)=>{if(!i)return'';const[x,y]=xy(t),mx=(x+O[0])/2+(y-O[1])*.12,my=(y+O[1])/2-(x-O[0])*.12;return `<path class="ln" pathLength="1" style="transition-delay:${i*45}ms,0s" d="M${O[0]} ${O[1]}Q${mx} ${my} ${x} ${y}"/>`}).join('')
 +TOWNS.map((t,i)=>{const[x,y]=xy(t),z=i?8:15,a={r:[z+9,7,'start'],l:[-z-9,7,'end'],b:[0,z+25,'middle']}[t[3]];return `<g class="pt${t[4]?' far':''}" data-i="${i}" role="button" tabindex="0" aria-label="${t[0]}" transform="translate(${x} ${y})"><circle r="21"/><rect x="${-z}" y="${-z}" width="${z*2}" height="${z*2}" rx="${z*.45}"/><text x="${a[0]}" y="${a[1]}" text-anchor="${a[2]}">${t[0]}</text></g>`}).join('');
const APP=window.APP={};let town=TOWNS[0];const pts=all('.pt',mapart),lns=all('.ln',mapart);
function visit(i){town=TOWNS[i];pts.forEach((p,j)=>{p.classList.toggle('on',j===i);p.setAttribute('aria-pressed',j===i)});lns.forEach((l,j)=>l.classList.toggle('on',j+1===i));$('town').textContent=town[0];$('zone').textContent=ZONE[town[4]];$('totown').textContent='이 지역으로 견적 받기';const l=$('tolink');l.hidden=!town[5];if(town[5]){l.href='https://nemos-dream.com/area-'+town[5];l.textContent=town[0]+' 시공 이야기'}APP.onTown?.(town)}
mapart.addEventListener('click',e=>{const p=e.target.closest('.pt');if(p)visit(+p.dataset.i)});mapart.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.pt')){e.preventDefault();visit(+e.target.closest('.pt').dataset.i)}});
visit(0);see.observe(mapart);see.observe($('word'));
$('totown').addEventListener('click',()=>{Q.place=town[0]+' ';Q.step=0;ask(1,false);toast('지역을 견적에 담았어요. 아파트 이름을 이어 적어 주세요.')});

/* ---------- 견적: 한 번에 한 질문 ---------- */
let Q={step:0,place:'',job:'',model:''};
const ASK=[['place','어디에 사세요?','아파트 이름까지 적으면 더 정확해요','예: 대전 ○○아파트',REGIONS],['job','어떤 작업을 원하세요?','여러 가지면 이어서 적어 주세요','예: 칸막이 제거',JOBS],['model','냉장고는 정하셨나요?','모델명을 알면 폭과 문 각도까지 맞춰 볼게요','예: 모델명 또는 1+1+1',['아직 안 정했어요','비스포크','오브제']]];
const toast=t=>{$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('on'),4200)};
const msg=()=>`[네모의꿈 견적 문의]\n1. 지역·아파트 : ${Q.place}\n2. 원하는 작업 : ${Q.job}\n3. 냉장고 모델 : ${Q.model||'(아시면)'}\n4. 사진 : 냉장고장 정면·양옆 사진 첨부해 주세요 (없으면 나중에 보내셔도 돼요)`;
const copy=async t=>{try{await navigator.clipboard.writeText(msg());toast(t)}catch{toast('복사가 막혀 있어요. 010-4835-3353으로 문자를 보내 주세요.')}};
function ask(dir=1,focus=true){const f=$('flow');$('prog').style.width=(Q.step+1)*25+'%';const d=document.createElement('div');d.className='q';d.style.setProperty('--from',dir*34+'px');
 if(Q.step<3){const[k,h,s,ph,ch]=ASK[Q.step];
  d.innerHTML=`<h3><label for="ans">${h}</label></h3><small>${s}</small><input id="ans" autocomplete="off" enterkeyhint="next" placeholder="${ph}"><div class="chips">${ch.map(c=>`<button type="button">${c}</button>`).join('')}</div><div class="nav">${Q.step?'<button type="button" class="btn soft" id="back">이전</button>':''}<button type="button" class="btn go" id="fwd"></button></div>`;
  f.replaceChildren(d);const inp=$('ans'),up=()=>{Q[k]=inp.value.trim();$('fwd').textContent=Q[k]?'다음':'건너뛰기';press(d.querySelector('.chips'),b=>b.textContent===Q[k])};inp.value=Q[k];up();
  inp.addEventListener('input',up);inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)step(1)});
  d.querySelector('.chips').addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')return;inp.value=e.target.textContent;up();if(k==='place')inp.focus();else setTimeout(()=>step(1),260)});
  $('fwd').addEventListener('click',()=>step(1));$('back')?.addEventListener('click',()=>step(-1));if(focus)inp.focus({preventScroll:true})
 }else{
  d.innerHTML=`<h3 tabindex="-1" id="fin">이대로 보낼까요?</h3><small>문자 앱이 열리면 사진만 첨부해 주세요</small><div class="rows">${ASK.map((a,i)=>`<button type="button" data-s="${i}"><span>${['지역','작업','냉장고'][i]}</span><b></b><em>수정</em></button>`).join('')}</div><div class="pay" id="pay"><span>밀어서 문자 쓰기</span><a id="sms" aria-label="문자 앱 열기" draggable="false"></a></div><div class="alt"><button type="button" id="copy">내용만 복사하기</button></div>`;
  f.replaceChildren(d);all('.rows b',d).forEach((b,i)=>b.textContent=Q[ASK[i][0]]||'나중에 말할게요');$('sms').href='sms:01048353353?&body='+encodeURIComponent(msg());
  d.querySelector('.rows').addEventListener('click',e=>{const b=e.target.closest('button');if(b){Q.step=+b.dataset.s;ask(-1)}});$('copy').addEventListener('click',()=>copy('복사했어요. 010-4835-3353으로 보내 주세요.'));
  const pay=$('pay'),a=$('sms');let x0=null,dx=0,max=0,ok=false;const set=v=>{dx=v;pay.style.setProperty('--d',v+'px');pay.style.setProperty('--t',max?1-v/max*1.4:1)};
  a.addEventListener('pointerdown',e=>{x0=e.clientX;max=pay.clientWidth-68;ok=false;pay.classList.remove('back');a.setPointerCapture(e.pointerId)});
  a.addEventListener('pointermove',e=>{if(x0!==null)set(cl(e.clientX-x0,0,max))});
  a.addEventListener('pointerup',()=>{if(x0===null)return;x0=null;pay.classList.add('back');if(dx>max*.82){set(max);ok=true;a.click();ok=false;setTimeout(()=>set(0),1600)}else set(0)});
  a.addEventListener('pointercancel',()=>{x0=null;pay.classList.add('back');set(0)});
  a.addEventListener('click',e=>{if(!ok&&e.detail>0){e.preventDefault();toast('버튼을 오른쪽 끝까지 밀어 주세요.');return}copy('문자 앱을 열게요. 안 열리면 복사된 내용을 010-4835-3353으로 보내 주세요.')});
  if(focus)$('fin').focus({preventScroll:true})}}
function step(d){Q.step=cl(Q.step+d,0,3);ask(d)}
$('take').addEventListener('click',()=>{const o=PRICE[P.kind].list[P.i];Q.job=P.kind==='make'?`키친핏 냉장고장 맞춤제작 (${P.door}, ${o[0]})`:o[0];Q.step=0;ask(1,false);toast('고른 구성을 견적에 담았어요.')});
function choose(k,i){P.kind=k;P.i=i;show()}
Object.assign(APP,{$,all,cl,ss,calm,tween,press,see,io,flat,CASES,PRICE,REVIEWS,RP,TOWNS,ZONE,choose,listQ,TOP,toast,town:()=>town,
 job(j,t){Q.job=j;Q.step=0;ask(1,false);toast(t||'작업을 견적에 담았어요.')},relayout(){seen=true;dirty=true;cur=-1;fan();stack();onScroll()}});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({q:Q}));const start=d=>{if(d?.q)Q={...Q,...d.q};ask(1,false)};ask(1,false);hot?.ready?.(start);
}
