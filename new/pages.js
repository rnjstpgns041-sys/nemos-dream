/* 카테고리 페이지: 주소의 #이름으로 페이지를 바꾼다 */
{
const A=window.APP,{$,all,cl,ss,calm,tween,press,see,io}=A,root=document.documentElement;
const go='<a class="btn go" href="#quote" ';

/* ---------- 바꿔 쓰는 내용 ---------- */
/* 작업 기록: [번호, 종류, 제목, 장소, 날짜, 설명, 사진 전, 사진 후] */
const KIND=['냉장고장','홈바·신발장','수납장'];
const LOG=[
['224439467559',0,'칸막이 철거 후 수납장 만들기','세종','2026.10.12','두 대용 구조를 대형 냉장고 한 대 자리로 넓히고, 남는 폭은 수납장으로.'],
['224432139660',0,'칸막이·상부장 철거 후 구조 재정리','대전','2026.10.05','쓸 수 있는 부분은 남기고 상부장, 수납장, 슬라이드 밥솥장을 새로 제작.','daejeon-before','daejeon-after'],
['224285887538',1,'신발장 중간 오픈장 리폼','현관 신발장','2026.05.15','닫힌 수납장 가운데를 타공해 홈바장으로. 상부 하중은 내부 보강으로.'],
['224277045640',2,'틈새 홈카페장 + 로봇청소기장','대전 신축 아파트','2026.05.06','냉장고 자리를 맞추면서 남는 틈에 홈카페장과 청소기 자리를.','gap-before','svc-storage'],
['224271127551',0,'상부장 재사용 + 칸막이 제거','신축 아파트','2026.05.01','키친핏 냉장고가 안 들어가던 집. 상부장을 살려 비용을 아끼고 당일 사용.'],
['224176609693',2,'나무 홈바 수납장 맞춤제작','대전 아파트 거실','2026.02.08','하부장만 있던 거실 진열대에 우드 홈바장과 상부장을 더했어요.'],
['224070896477',0,'냉장고장 중간 칸막이 제거','대전 선화동 하늘채 스카이엔2차','2025.11.10','새 냉장고 자리가 애매하던 신축 세대에 자리를 만들었어요.'],
['223917629832',1,'현관 신발장 LED 조명 홈바장','대전 유성구 문지동','2025.07.01','셀프 인테리어 중인 집. 칙칙한 신발장에 홈바와 은은한 조명을.','entry-before','entry-after'],
['223906771954',0,'삼성 비스포크 키친핏 구조변경','대전 서구','2025.06.21','기둥을 빼고 상부장과 천장을 보강해 처짐 없이 설치.'],
['223895189104',0,'삼성 비스포크 자리 만들기','대전 중촌 SK뷰','2025.06.11','기존 냉장고장 자재를 다시 써서 공간만 넓혔어요.','bespoke-before','rev-bespoke'],
['223889377074',0,'키친핏 냉장고 자리 만들기','수원 권선구 호매실동','2025.06.05','중간 칸막이와 기둥을 빼고 키친핏으로 붙여 설치.'],
['223851396466',1,'현관 붙박이장을 오픈형 홈바장으로','정읍 연지영무예다음2차','2025.04.30','멀쩡한 신발장은 살리고 문짝과 구조만 바꿨어요.'],
['223845410630',0,'LG 오브제 자리 만들기','대전 용문동 둔산더샵엘리프','2025.04.24','옵션 냉장고장 틀은 그대로 두고 가운데 칸막이만 철거.','yongmun-before','yongmun-after'],
['223843274881',0,'냉장고장 중간 가림막 제거','홍성 내포 반도유보라마크에디션','2025.04.23','냉장고·김치냉장고 칸이 나뉜 구조에서 기둥을 빼고 지지대 보강.'],
['223836523971',2,'로봇청소기장 리폼','주방 아일랜드','2025.04.17','하부장 레일을 분리해 로보락 전용 자리를 만들었어요.'],
['223833108339',0,'냉장고장 맞춤제작','신축 아파트 무옵션 세대','2025.04.14','무옵션을 고른 집에 냉장고장을 처음부터 제작해 설치.','custom-before','custom-after'],
['223831173880',1,'조명 유리문 홈바장 맞춤제작','청주','2025.04.13','비어 있던 벽에 장 안에서 조명이 들어오는 진열장을.','homebar-before','homebar-after'],
['223830329933',0,'LG 오브제 1+1+1 중앙 기둥 제거','천안','2025.04.12','입주 전에 산 냉장고가 기둥 때문에 붙지 않던 현장.'],
['223828245418',0,'LG 오브제 1+1+1 + 김치냉장고','대전 중촌 SK뷰','2025.04.10','2025년 3월 준공 신축. 칸막이를 빼고 네 대를 나란히.','objet-before','rev-objet']];
/* 하는 일: [이름, 색, 글자색, 사진, 공사 전 사진, 설명, 이럴 때, 들어가는 것, 값, 견적에 적을 말] */
const WORK=[
['냉장고장','#bfe0cb','#101914','custom-after','custom-before','냉장고 설치 가이드를 보고 높이, 깊이, 도어 두께까지 맞춰 설계해요. 냉장고를 넣으면 도어 라인과 가구가 나란히 떨어져요.',['냉장고장 옵션을 뺐어요','비스포크나 오브제를 넣을 거예요','렌지장, 밥솥장도 같이 넣고 싶어요'],'키큰장, 렌지장, 밥솥장, 홈바장, 로봇청소기장','110만원부터','키친핏 냉장고장 맞춤제작'],
['칸막이 제거','#efbdb2','#101914','svc-partition','','장을 다 뜯지 않고 기둥만 빼서 자리를 만들어요. 기존 자재를 다시 써서 비용을 아낄 수 있어요.',['키친핏 냉장고가 기둥에 걸려요','기사님이 설치 불가라고 하고 가셨어요','멀쩡한 장을 버리기 아까워요'],'칸막이 제거, 천장 보강, 수평 재설치, 틈새장','30만원, 틈새장까지 70만원','칸막이·기둥 제거'],
['홈바장','#3a2417','#ffffff','homebar-after','homebar-before','빈 벽이나 냉장고장 옆에 조명이 들어가는 홈바장을 짜요. 유리문 진열장, 간접 조명, 와이드 홈바까지 원하는 모양으로 만들어요.',['거실이나 주방 벽이 허전해요','컵과 소품을 보여주며 수납하고 싶어요','냉장고장에 포인트를 주고 싶어요'],'간접 조명, 유리문 진열장, 와이드 홈바, 라운드 홈바','100만원부터','홈바장'],
['신발장','#f3d58a','#101914','entry-after','entry-before','프레임은 그대로 두고 가운데만 열린 선반으로 바꿔요. LED 조명을 넣으면 현관 분위기가 확 달라져요. 대부분 하루면 끝나요.',['신발장이 멀쩡해서 바꾸기 아까워요','현관이 답답해 보여요','필름 시공만으로는 아쉬워요'],'중간 오픈장, LED 조명, 문짝 재단, 내부 보강','사진을 보고 알려드려요','신발장 오픈장'],
['로봇청소기장','#b5d0e2','#101914','svc-robot','','아일랜드 하부장이나 남는 폭을 전용 자리로 바꿔요. 서랍 레일을 분리하고 바닥을 맞춰서 청소기가 스스로 드나들어요.',['로봇청소기 둘 곳이 마땅치 않아요','하부장 한 칸을 잘 안 써요','거실에 스테이션이 보이는 게 싫어요'],'아일랜드 하부장, 레일 분리, 로보락·비스포크 제트봇','사진을 보고 알려드려요','로봇청소기장'],
['홈카페장','#4a5152','#ffffff','svc-storage','gap-before','냉장고 자리를 맞추고 남는 틈이나 거실 벽을 수납 공간으로 만들어요. 커피머신과 컵을 둘 홈카페장, 원목 수납장도 짜요.',['냉장고 옆에 애매한 틈이 남아요','커피머신 자리가 필요해요','거실 수납이 부족해요'],'틈새 수납장, 홈카페장, 원목 홈바 수납장','사진을 보고 알려드려요','수납장·홈카페장']];
const STEP=[['문자로 상담','냉장고 자리 사진과 시공 지역, 냉장고 모델명을 보내주세요. 렌지장, 홈바장처럼 같이 넣고 싶은 것도 함께 적어 주세요.'],['실측과 설계','현장을 직접 재고, 냉장고 설치 가이드를 보고 높이와 깊이, 도어 두께까지 맞춰 설계해요.'],['재단과 사전 제작','들어갈 판재는 치수에 맞게 미리 재단해서 가져가요. 그래서 시공 날 먼지와 시간이 줄어요.'],['프레임 세우기','양옆 기둥장부터 세우면서 수평과 수직을 맞춰요. 매일 여닫는 가구라 여기서 품질이 갈려요.'],['상부장·키큰장 짜기','냉장고 높이에 맞춰 상부장 공간을 최대한 살리고, 남는 폭은 키큰장으로 채워요.'],['문짝과 마감','문짝을 달고 주방 가구 색상에 맞춰 마감해요. 상부와 양옆 틈새도 이어서 정리해요.'],['완성','냉장고를 넣으면 도어 라인과 가구가 나란히 떨어져요. 처짐과 기울어짐은 평생 AS로 책임져요.']];
const HOME=[['새 냉장고가 안 들어가요','기둥만 빼면 들어가요','옵션 냉장고장 가운데 칸막이나 기둥에 걸린 집이에요. 장은 살리고 기둥만 뺀 다음 천장을 보강해요.','30만원','대부분 3~4시간','svc-partition','칸막이·기둥 제거'],['무옵션으로 입주했어요','모델에 맞춰 새로 짜요','옵션 냉장고장은 보통 양문형 기준이라, 옵션을 빼고 냉장고에 맞춰 따로 짜는 집이 많아요.','110만원부터','설치는 대부분 하루','custom-after','키친핏 냉장고장 맞춤제작'],['냉장고 옆이 비어요','남는 폭에 장을 넣어요','칸막이를 빼고 남는 폭에 수납장, 밥솥장, 홈카페장을 짜 넣어요.','70만원','대부분 하루','svc-storage','칸막이 제거 + 틈새장'],['장을 다 뜯긴 싫어요','상부장을 다시 써요','상부장과 프레임은 그대로 살리고, 걸리는 부분만 바꿔서 비용을 아껴요.','30만원부터','대부분 그날 끝나요','yongmun-after','상부장 재사용 리폼']];
const PLACE={'대전':['저희가 가장 자주 가는 곳이에요. 가까워서 실측과 일정 잡기가 가장 빨라요.','서구 유성구 중구 동구 대덕구'],'세종':['신축 아파트가 많아서 냉장고장 옵션과 새 냉장고 크기가 안 맞는 집이 많아요. 대전에서 가까워 일정 잡기가 쉬워요.','세종 공주'],'천안·아산':['정기적으로 가는 지역이에요. 입주 전에 사 둔 냉장고가 기둥에 걸리던 집도 자리를 만들어 드렸어요.','천안 아산'],'청주':['냉장고장과 함께 조명 유리문 홈바장도 많이 짰어요. 한 번에 맡기시면 색상과 라인을 맞춰 드려요.','청주 오창 오송 진천 음성 충주'],'홍성·내포':['냉장고와 김치냉장고 칸이 나뉜 장에서 기둥을 빼고 지지대를 보강한 현장이 있어요. 거리가 있어도 일정을 맞춰 찾아가요.','홍성 내포신도시 예산 당진 서산 보령']};
const CHECK=[['철거와 보강, 마감이 기본가에 들어 있나요?','네. 철거, 상부장과 천장 보강, 바닥·벽 마감, 폐자재 처리까지 모두 들어 있어요.'],['자재 등급은 뭔가요?','포름알데히드 0.5mg/L 이하인 E0 등급만 써요.'],['처지면 언제까지 봐 주나요?','처짐과 기울어짐은 기간 제한 없이 평생 무상이에요.'],['하청을 주나요?','아니요. 한샘·현대리바트 시공팀장 출신 대표가 직접 시공해요.']];
const link=id=>'https://nemos-dream.com/case-'+id;

/* ---------- 냉장고장: 옵션장과 키친핏 비교 (사진은 3D 모델에서 뽑은 그림) ---------- */
{const box=$('fit'),bs=all('button',$('fitseg'));let g=0,run=0;const to=v=>{const id=++run,a=g;press($('fitseg'),b=>b===bs[v]);box.classList.toggle('on',!!v);box.classList.add('mv');tween(a,v,1500,k=>{if(id!==run)return;g=k;box.style.setProperty('--w',k*100+'%');if(k===v)box.classList.remove('mv')})};
 $('fitseg').addEventListener('click',e=>{const i=bs.indexOf(e.target);if(i>=0)to(i)});
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>run||to(1),1600)}},{threshold:.5}).observe(box)}
$('asks').innerHTML=HOME.map(h=>`<button type="button">${h[0]}</button>`).join('');
const answer=i=>{const h=HOME[i];press($('asks'),b=>b===$('asks').children[i]);$('reply').innerHTML=`<img src="img/${h[5]}.jpg" alt="${h[6]} 시공 사진"><div><h3>${h[1]}</h3><p>${h[2]}</p><dl><div><dt>비용</dt><dd>${h[3]}</dd></div><div><dt>시간</dt><dd>${h[4]}</dd></div></dl>${go}data-job="${h[6]}">이 작업 견적 받기</a></div>`};
$('asks').addEventListener('click',e=>{const i=[...$('asks').children].indexOf(e.target);if(i>=0)answer(i)});answer(0);
/* 냉장고 조합: [이름, 설명, 모델, 함께 넣은 장, 색, 그림] */
const SET=[['1도어','한 대만 놓고, 옆은 렌지장과 수납장으로 채워요.','1','range','#a9cbb4','c1'],['4도어','한 대 옆에 조명 홈바장을 붙였어요.','4','bar','#b5d0e2','c4'],['1+1+1','문 하나짜리 세 대를 나란히 붙여요.','1+1+1','','#efbdb2','c111'],['4+4','4도어 두 대를 한 대처럼 맞춰요.','4+4','','#f3d58a','c44'],['4+3','4도어 옆에 3도어 김치냉장고를 붙여요.','4+3','','#a9cbb4','c43']];
const TONE=[['세이지','#a9cbb4'],['분홍','#efbdb2'],['버터','#f3d58a'],['하늘','#b5d0e2'],['흰색','#fbfaf6'],['차콜','#4a5152']];
let sel=2,tone=SET[2][4],wide=false,swap=()=>{};
$('fridges').innerHTML=SET.map(s=>`<button type="button"><img src="img/fit-${s[5]}.jpg" alt="" loading="lazy"><b>${s[0]}</b></button>`).join('');
$('rdots').innerHTML=TONE.map(c=>`<button type="button" style="--c:${c[1]}" data-f="${c[1]}" aria-label="${c[0]}"></button>`).join('');
function room(slide){const s=SET[sel];press($('fridges'),b=>b===$('fridges').children[sel]);press($('rdots'),b=>b.dataset.f===tone);$('rname').textContent=s[0];$('rdesc').textContent=s[1];$('roomstill').src=`img/fit-${s[5]}.jpg`;$('roomstill').alt=s[0]+' 냉장고를 넣은 주방';swap(slide)}
$('fridges').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=[...$('fridges').children].indexOf(b);if(i!==sel){sel=i;tone=SET[i][4];room(true)}if(innerWidth<=760){const r=$('room').getBoundingClientRect();if(r.top<0)$('room').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})}});
$('rdots').addEventListener('click',e=>{const f=e.target.dataset.f;if(f){tone=f;room(false)}});
$('ropen').addEventListener('click',()=>{wide=!wide;$('ropen').setAttribute('aria-pressed',wide);$('ropen').textContent=wide?'문 닫기':'문 열기'});
room();
/* 3D는 이 구역이 가까워질 때 한 번만 만든다 */
if(!A.flat&&window.NEMO)new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();const c=$('kit');let S;try{S=NEMO.stage(c,{shadow:innerWidth<760?1024:2048})}catch{root.classList.add('flat');return}
 S.indoor();let M,K,KW,f=0,op=0,yaw=.55,yt=.26,x0=null,dirty=true,vis=false,last=0,W=2;
 swap=slide=>{const s=SET[sel];if(M){S.sc.remove(M.g);M.free()}M=NEMO.build({kind:'make',door:s[2],opt:s[3],color:tone,color2:tone==='#fbfaf6'?'#cfd6d2':'#f4f1ea'});S.sc.add(M.g);if(KW!==M.W){if(K){S.sc.remove(K);K.userData.free()}K=NEMO.kitchen(KW=M.W);S.sc.add(K)}if(slide){f=calm?0:1;op=0}dirty=true};
 swap(true);
 c.addEventListener('pointerdown',e=>{x0=e.clientX;c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(x0===null)return;yt=cl(yt-(e.clientX-x0)*.004,-.3,.62);x0=e.clientX});for(const t of['pointerup','pointercancel'])c.addEventListener(t,()=>x0=null);
 c.addEventListener('keydown',e=>{const d={ArrowLeft:-.1,ArrowRight:.1}[e.key];if(d){e.preventDefault();yt=cl(yt+d,-.3,.62)}});
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;dirty=true}).observe(c);
 (function turn(t=0){requestAnimationFrame(turn);if(!vis)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;const sz=S.size(),o=wide?1:0;if(!S.w)return;
  if(!sz&&!dirty&&f===0&&Math.abs(o-op)<.001&&Math.abs(yt-yaw)<.0005&&Math.abs(M.W-W)<.002)return;dirty=false;
  const k=1-Math.exp(-dt*5);yaw+=(yt-yaw)*k;W+=(M.W-W)*k;f=Math.max(0,f-dt/1.5);if(f<.02)op+=(o-op)*k;if(Math.abs(o-op)<.001)op=o;M.pose(0,f*f*(3-2*f));M.open(op);
  const m=S.w<700;S.frame({W:W+(m?.25:1.7),Hh:2.4,yaw,pitch:.07+.03*op,fw:.98,fh:m?.74:.82,sy:m?-.02:.0,sx:m?0:.09,ty:1.17});S.draw()})()},{rootMargin:'500px 0px'}).observe($('room'));

/* ---------- 시공 전후 ---------- */
const pics=LOG.filter(l=>l[6]),im=n=>`<img src="img/${n}.jpg" alt="">`;
$('roll').innerHTML=[[...pics.slice(0,4)],[...pics.slice(4)]].map(r=>{const s=r.map(l=>im(l[6])+im(l[7])).join('');return `<div>${s}${s}</div>`}).join('');
$('bas').innerHTML=pics.map(l=>`<article data-k="${l[1]}"><div class="slide"><img class="bef" src="img/${l[6]}.jpg" alt="${l[2]} 공사 전" loading="lazy"><img class="aft" src="img/${l[7]}.jpg" alt="${l[2]} 공사 후" loading="lazy"><span>공사 전</span><span>공사 후</span><i></i><input type="range" min="0" max="100" value="100" aria-label="${l[2]} 공사 전후 비교"></div><h3>${l[2]}</h3><p>${l[3]}, ${l[4]}<br>${l[5]}</p><a class="more" href="${link(l[0])}">작업 과정 보기</a></article>`).join('');
const sweep=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;sweep.unobserve(e.target);const i=e.target.querySelector('input');tween(100,50,1500,v=>{if(!i.dataset.t){i.value=v;e.target.style.setProperty('--x',v+'%')}})}),{threshold:.5});
all('.slide',$('bas')).forEach(s=>{sweep.observe(s);s.querySelector('input').addEventListener('input',e=>{e.target.dataset.t=1;s.style.setProperty('--x',e.target.value+'%')})});
const row=l=>`<li data-k="${l[1]}"><a href="${link(l[0])}"><time>${l[4]}</time><b>${l[2]}</b><span>${l[3]}</span><em>${l[5]}</em></a></li>`;
$('rest').innerHTML=LOG.filter(l=>!l[6]).map(row).join('');
$('wf').innerHTML=['전체',...KIND].map((k,i)=>`<button type="button" data-k="${i-1}" aria-pressed="${!i}">${k} ${i?LOG.filter(l=>l[1]===i-1).length:LOG.length}</button>`).join('');
$('wf').addEventListener('click',e=>{const k=e.target.dataset.k;if(!k)return;press($('wf'),b=>b===e.target);for(const x of[...$('bas').children,...$('rest').children])x.hidden=k!=='-1'&&x.dataset.k!==k;$('bas').classList.remove('pop');void $('bas').offsetWidth;$('bas').classList.add('pop')});

/* ---------- 가격 ---------- */
$('menu').innerHTML=Object.entries(A.PRICE).map(([k,p])=>`<div><h3>${p.name}</h3>${p.list.map((x,i)=>`<button type="button" data-k="${k}" data-i="${i}"><span>${x[0]}</span><i></i><b>${x[1]}</b></button>`).join('')}</div>`).join('');
$('menu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;A.choose(b.dataset.k,+b.dataset.i);document.querySelector('.tool').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})});
$('quiz').innerHTML=CHECK.map(c=>`<button type="button" aria-expanded="false"><i></i><b>${c[0]}</b><span>${c[1]}</span></button>`).join('');
$('quiz').addEventListener('click',e=>{const b=e.target.closest('button');if(b)b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')});

/* ---------- 하는 일: 고르면 화면 전체가 바뀐다 ---------- */
$('names').innerHTML=WORK.map(w=>`<button type="button">${w[0]}</button>`).join('');
function work(i){const w=WORK[i],s=$('show'),n=$('names'),b=n.children[i];s.style.setProperty('--bg',w[1]);s.style.setProperty('--fg',w[2]);s.toggleAttribute('data-dark',w[2]==='#ffffff');press(n,x=>x===b);if(n.scrollWidth>n.clientWidth)n.scrollTo({left:b.offsetLeft-n.offsetLeft-20,behavior:calm?'auto':'smooth'});
 $('stagepic').innerHTML=`<img src="img/${w[3]}.jpg" alt="${w[0]} 시공 사진">${w[4]?`<figure><img src="img/${w[4]}.jpg" alt="${w[0]} 공사 전 사진"><figcaption>공사 전</figcaption></figure>`:''}`;
 $('about').innerHTML=`<p class="ds">${w[5]}</p><ul>${w[6].map(t=>`<li>${t}</li>`).join('')}</ul><dl><dt>비용</dt><dd>${w[8]}</dd><dt>함께 할 수 있는 것</dt><dd class="sm">${w[7]}</dd></dl><a class="btn" href="#quote" data-job="${w[9]}">${w[0]} 견적 받기</a>`;dispatchEvent(new Event('scroll'))}
$('names').addEventListener('click',e=>{const i=[...$('names').children].indexOf(e.target);if(i>=0)work(i)});work(0);

/* ---------- 진행 순서: 글을 따라 장이 완성된다 ---------- */
$('beats').innerHTML=STEP.map((s,i)=>`<li><b>${i+1}</b><h2>${s[0]}</h2><p>${s[1]}</p></li>`).join('');$('pips').innerHTML=STEP.map(()=>'<i></i>').join('');
const beats=[...$('beats').children];let at=-1,rig;
function beat(){if($('walk').hidden)return;const y=innerHeight*(innerWidth<=960?.72:.6);let k=0;beats.forEach((b,i)=>{if(b.getBoundingClientRect().top<y)k=i});if(k===at)return;at=k;beats.forEach((b,i)=>b.classList.toggle('now',i===k));[...$('pips').children].forEach((p,i)=>p.classList.toggle('on',i<=k))}
addEventListener('scroll',beat,{passive:true});
function startRig(){if(rig||A.flat||!window.NEMO)return;rig=1;let S,M;try{S=NEMO.stage($('rig'),{shadow:1024});M=NEMO.build({kind:'make',door:'1+1+1',opt:'bar',color:'#a9cbb4'})}catch{root.classList.add('flat');return}
 S.sc.add(M.g);const raw=new THREE.MeshStandardMaterial({color:'#dcb98a',roughness:.75}),cab=[];M.g.traverse(o=>{if(o.isMesh&&o.material.color?.getHexString()==='f7f5f1')cab.push(o)});const fin=cab[0].material;
 const gm=new THREE.MeshBasicMaterial({color:'#007a3a'}),f=M.fridges,hx=f[1].userData.h.x,bar=(w,h,x,y)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.016),gm);m.position.set(x,y,.5);S.sc.add(m);return m},rule=[bar(.016,1.87,hx-1.06,.95),bar(1.86,.016,hx,2.02)];
 const N=M.parts.length,frame=new Set([0,4,5,N-1]),want=M.parts.map(()=>1),now=M.parts.map(()=>1);let fz=0,ru=0,yaw=.4,paint=null,t0=0;
 /* 단계별: 부재가 떨어진 정도, 냉장고 나온 정도, 카메라 */
 (function turn(t=0){requestAnimationFrame(turn);if($('walk').hidden)return;const r=$('rig').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const dt=Math.min(.05,(t-t0)/1000);t0=t;S.size();if(!S.w)return;const k=Math.max(0,at),e=1-Math.exp(-dt*3.2);
  M.parts.forEach((p,i)=>{want[i]=k<2?1:k===2?.42:k===3?(frame.has(i)?0:1):0;now[i]+=(want[i]-now[i])*(1-Math.exp(-dt*(3.4-i*.16)));const d=p.userData,v=cl(now[i]);p.position.copy(d.h).addScaledVector(d.e,v*1.25);p.rotation.y=v*.4*(d.e.x>0?1:-1);p.scale.setScalar(1-.999*ss((v-.6)/.38));p.visible=v<.985});
  const out=k<2?0:k===6?0:1;fz+=(out-fz)*e;f.forEach((q,i)=>{const v=cl(fz*1.3-i*.1);q.position.copy(q.userData.h);q.position.z+=ss(v)*1.9;q.scale.setScalar(1-.999*ss((v-.45)/.5));q.visible=v<.94});
  ru+=((k===1?1:0)-ru)*e;rule[0].scale.y=Math.max(.001,ru);rule[1].scale.x=Math.max(.001,ru);rule.forEach(m=>m.visible=ru>.02);
  const pt=k>=5;if(pt!==paint){paint=pt;cab.forEach(o=>o.material=pt?fin:raw)}
  yaw+=([.35,.05,.62,-.5,-.34,.3,.42][k]+Math.sin(t/2600)*.05-yaw)*e;
  S.frame({W:3,Hh:2.6,yaw,pitch:.13,fw:.86,fh:k===2?(S.w<700?.46:.6):.78,ty:1.15,sy:.01});S.draw()})()}

/* ---------- 후기 ---------- */
const RP={...A.RP};$('masonry').innerHTML=A.REVIEWS.filter(r=>!r[0].startsWith('이래서')).map((r,i)=>{const p=RP[r[3]];return `<article class="rise m${i%4}${p?' ph1':''}">${p?`<img src="img/${p}.jpg" alt="${r[2]} 시공 사진" loading="lazy">`:''}<blockquote>“${r[0]}”</blockquote><p><b>${r[1]}</b>${r[2]}<br><a href="${link(r[3])}">현장 보기</a></p></article>`}).join('');

/* ---------- 질문 찾기 ---------- */
$('word-q').addEventListener('input',e=>{const v=e.target.value.trim();A.listQ(A.TOP,v)});
$('find').addEventListener('submit',e=>{e.preventDefault();const b=$('qs').querySelector('button');if($('word-q').value.trim()&&b)b.click();else $('s-faq').scrollIntoView({behavior:calm?'auto':'smooth'})});

/* ---------- 출장 지역 안내 ---------- */
function local(t){const p=PLACE[t[0]],near=LOG.filter(l=>t[0].split('·').some(n=>l[3].includes(n))),c=near.length?near:LOG.filter(l=>l[6]).slice(0,3);
 $('local').innerHTML=`<div class="lo"><h2>${t[0]}</h2><p class="lead">${p?p[0]:A.ZONE[t[4]]+'. 사진과 아파트 이름을 먼저 보내주시면 일정과 비용을 함께 안내해 드려요.'}</p>${p?`<ul class="dong">${p[1].split(' ').map(d=>`<li>${d}</li>`).join('')}</ul>`:''}<p class="fee">출장비는 무조건 붙지 않아요. 작업 종류와 위치에 따라 조율해요.</p></div><div><h3>${near.length?t[0]+'에서 한 작업 '+near.length+'건':'다른 지역에서 한 작업'}</h3><ul class="rest">${c.slice(0,4).map(row).join('')}</ul><a class="more" href="#works">시공 전후 모두 보기</a></div>`}
A.onTown=local;local(A.town());

for(const e of all('.rise',$('masonry')))io.observe(e);

/* ---------- 페이지 바꾸기 ---------- */
const VIEWS=['home',...all('#cat a').map(a=>a.hash.slice(1))],secs=all('main>section'),cat=$('cat'),pos={};let view='';
function open(v,top,from){if(v!==view){if(view)pos[view]=scrollY;view=v;document.body.dataset.view=v;for(const s of secs)if(s.dataset.v)s.hidden=!s.dataset.v.split(' ').includes(v);all('[data-only]').forEach(e=>e.hidden=e.dataset.only!==v);$('ticks').hidden=v!=='home';
  for(const t of all('a',cat)){const on=t.hash==='#'+v;if(on){t.setAttribute('aria-current','page');cat.scrollTo({left:t.offsetLeft-cat.offsetLeft-cat.clientWidth/2+t.offsetWidth/2,behavior:calm?'auto':'smooth'})}else t.removeAttribute('aria-current')}
  if(v==='home')cat.scrollTo({left:0});
  if(v!=='faq'){$('word-q').value='';A.listQ(A.TOP)}if(v==='steps'){at=-1;startRig()}
  const first=secs.find(s=>!s.hidden);secs.forEach(s=>s.classList.remove('opening'));if(!calm&&from){const r=from.getBoundingClientRect();first.style.setProperty('--l',cl(r.left,0,innerWidth)+'px');first.style.setProperty('--r',cl(innerWidth-r.right,0,innerWidth)+'px');void first.offsetWidth;first.classList.add('opening')}}
 if(top!==undefined){scrollTo({top,behavior:'instant'})}
 A.relayout();beat()}
const where=()=>{const h=location.hash.slice(1);if(VIEWS.includes(h))return h;return h==='quote'?qv||view||'home':!h||h.startsWith('s-')?'home':view||'home'};let qv='',nav=null;
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="#"]');if(!l||e.ctrlKey||e.metaKey||e.shiftKey)return;if(l.dataset.job)A.job(l.dataset.job);const v=l.hash.slice(1);if(v==='quote'){qv=view;pos[view]=scrollY}if(!VIEWS.includes(v))return;e.preventDefault();open(v,0,l.closest('#cat')?l:null);if(location.hash!=='#'+v){nav=v;location.hash=v}});
/* 뒤로 가기: 보던 자리로 돌아간다 */
addEventListener('hashchange',()=>{const h=location.hash.slice(1),v=where(),on=h&&!VIEWS.includes(h);if(nav===h){nav=null;return}if(on){if(v!==view){open(v);$(h)?.scrollIntoView({behavior:'instant'})}}else open(v,pos[v]||0)});
open(where());history.scrollRestoration='manual';const t0=$(location.hash.slice(1));if(t0)t0.scrollIntoView();
}
