/* 냉장고장 3D 모델. 단위는 미터. three.js r160 */
(function(){
if(!window.THREE)return;
const T=THREE,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=t=>{t=cl(t);return t*t*(3-2*t)};

function wood(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#a8693c';g.fillRect(0,0,256,256);
 let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<150;i++){const x=rnd()*256;g.strokeStyle=rnd()>.5?`rgba(70,34,12,${rnd()*.22})`:`rgba(226,164,110,${rnd()*.2})`;g.lineWidth=.5+rnd()*2.2;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+rnd()*10-5,85,x+rnd()*10-5,170,x,256);g.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1.6,.9);t.colorSpace=T.SRGBColorSpace;return t}
const std=(color,roughness=.6,o={})=>new T.MeshStandardMaterial({color,roughness,...o});
const M={cab:std('#f7f5f1',.55),wood:std('#ffffff',.6,{map:wood()}),dark:std('#23282a',.4),steel:std('#c4c9c9',.3,{metalness:.7}),white:std('#fbfbf9',.35),
 inner:std('#f6fafb',.5,{emissive:'#dfeef5',emissiveIntensity:.45}),lamp:new T.MeshBasicMaterial({color:'#fff0c9'}),black:std('#101315',.18),
 glass:new T.MeshPhysicalMaterial({color:'#dff0ec',roughness:.05,transparent:true,opacity:.22}),green:std('#06C755',.4),
 rail:std('#06C755',.4,{emissive:'#06C755',emissiveIntensity:.7})};
const paint={};const door=c=>paint[c]??=new T.MeshPhysicalMaterial({color:c,roughness:.42,clearcoat:.7,clearcoatRoughness:.22});

const geo={};
function gbox(w,h,d){const r=Math.min(.007,w/3,h/3,d/3),k=[w,h,d].map(v=>v.toFixed(3)).join();if(geo[k])return geo[k];
 const a=w/2-r,b=h/2-r,s=new T.Shape();s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);
 const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:3});g.translate(0,0,-(d-2*r)/2);return geo[k]=g}
function box(p,w,h,d,m,x=0,y=0,z=0){const o=new T.Mesh(gbox(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const cyl=(p,r1,r2,h,m,x,y,z,n=32)=>{const o=new T.Mesh(geo['c'+[r1,r2,h,n]]??=new T.CylinderGeometry(r1,r2,h,n),m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};

const D=.66,H=2.34,UP=.4,th=.022;
function cup(p,x,y,z,i){if(i%2){cyl(p,.032,.004,.085,M.glass,x,y+.15,z);cyl(p,.004,.004,.08,M.glass,x,y+.07,z,8);cyl(p,.028,.028,.006,M.glass,x,y+.02,z)}
 else{cyl(p,.036,.032,.085,i%4?M.green:M.white,x,y+.05,z);const h=new T.Mesh(geo.ring??=new T.TorusGeometry(.024,.006,8,20),M.white);h.position.set(x+.042,y+.05,z);p.add(h)}}
/* 한 칸: 원점은 칸 가운데, 앞면은 z=D/2 */
const cell={
 door(g,w,h){const n=w>.64?2:1,k=w/n;for(let i=0;i<n;i++)box(g,k-.005,h-.005,.02,M.cab,(i-(n-1)/2)*k,0,D/2-.01);box(g,w-.01,h-.01,D-.04,M.cab,0,0,-.015)},
 shell(g,w,h,m=M.wood){box(g,w,h,.018,m,0,0,-D/2+.02);for(const s of[-1,1]){box(g,.018,h,D-.01,m,s*(w/2-.009),0,0);box(g,w,.018,D-.01,m,0,s*(h/2-.009),0)}},
 bar(g,w,h,o={}){cell.shell(g,w,h);const y=h/2-.03;box(g,w-.08,.012,.02,M.lamp,0,y,D/2-.14);
  if(o.side)for(const s of[-1,1])box(g,.014,h-.1,.02,M.lamp,s*(w/2-.03),0,D/2-.14);
  const l=new T.PointLight('#ffb45e',o.side?1.5:1.05,1.7,1.6);l.position.set(0,y-.08,D/2-.16);g.add(l);g.userData.light=l;
  const n=Math.max(2,Math.floor(w/.17));for(let i=0;i<n;i++)cup(g,(i-(n-1)/2)*(w-.14)/n,-h/2+.018,.08+(i%3)*.05,i)},
 micro(g,w,h){cell.shell(g,w,h);const y=-h/2+.15;box(g,w-.08,.25,.36,M.white,0,y,.08);box(g,w-.2,.18,.012,M.black,-.045,y,.262);box(g,.03,.03,.012,M.steel,w/2-.075,y-.04,.262);box(g,.03,.012,.012,M.dark,w/2-.075,y+.05,.262)},
 rice(g,w,h){cell.shell(g,w,h);const y=-h/2+.02;cyl(g,.135,.12,.16,M.white,0,y+.08,.1);const s=new T.Mesh(geo.dome??=new T.SphereGeometry(.135,32,16,0,Math.PI*2,0,Math.PI/2),M.dark);s.scale.y=.55;s.position.set(0,y+.16,.1);s.castShadow=true;g.add(s);box(g,.07,.035,.02,M.green,0,y+.08,.222)},
 robot(g,w,h){cell.shell(g,w,h,M.cab);const y=-h/2+.02;box(g,.24,.3,.16,M.white,0,y+.15,-.16);cyl(g,.165,.165,.075,M.white,0,y+.05,.1,48);cyl(g,.05,.05,.02,M.dark,0,y+.095,.06)},
 glass(g,w,h){cell.shell(g,w,h,M.white);const l=new T.PointLight('#fff1d2',.9,1.6,1.6);l.position.set(0,h/2-.1,.1);g.add(l);box(g,w-.05,.01,.02,M.lamp,0,h/2-.03,.05);
  box(g,w-.03,.012,D-.1,M.glass,0,0,0);for(const y of[-h/2+.012,.004])for(let i=0;i<3;i++)cup(g,(i-1)*w*.27,y,.06,i+(y>0?1:0));
  const z=D/2-.008,e=.03;for(const s of[-1,1]){box(g,e,h-.006,.02,M.dark,s*(w/2-e/2-.003),0,z);box(g,w-.006,e,.02,M.dark,0,s*(h/2-e/2-.003),z)}box(g,w-.05,h-.05,.005,M.glass,0,0,z)},
 arch(g,w,h){cell.bar(g,w,h);const s=new T.Shape(),a=w/2,b=h/2,r=w/2-.09;s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);
  const k=new T.Path(),y0=b-.07-r;k.moveTo(-r,-b+.02);k.lineTo(-r,y0);k.absarc(0,y0,r,Math.PI,0,true);k.lineTo(r,-b+.02);k.lineTo(-r,-b+.02);s.holes.push(k);
  const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false,curveSegments:40}),M.cab);m.position.z=D/2-.02;m.castShadow=true;g.add(m)}
};
/* 냉장고 한 대. rows: 위에서부터 [높이비율, 문 수, 색칠 여부, 서랍] */
function fridge(w,h,rows,color,side,color2='#f4f1ea'){const g=new T.Group(),d=.62,t=.035;g.userData.doors=[];
 for(const s of[-1,1])box(g,t,h,d,M.dark,s*(w/2-t/2-.003),0,-.02);for(const s of[-1,1])box(g,w-.006,t,d,M.dark,0,s*(h/2-t/2),-.02);
 box(g,w-.02,h,.02,M.dark,0,0,-d/2-.02);box(g,w-.08,h-.08,.02,M.inner,0,0,-d/2+.02);
 for(let i=1;i<6;i++)box(g,w-.08,.012,d-.14,M.white,0,-h/2+h*i/6,-.05);
 let y=h/2;for(const [f,n,col,drawer] of rows){const rh=h*f,k=w/n;y-=rh/2;if(y-rh/2>-h/2+.01)box(g,w-.08,.03,d-.06,M.dark,0,y-rh/2,-.03);
  for(let i=0;i<n;i++){const dir=n===2?(i?1:-1):side||-1,p=new T.Group();p.position.set((i-(n-1)/2)*k+(drawer?0:dir*k/2),y,d/2-.015);
   const x=drawer?0:-dir*k/2;box(p,k-.008,rh-.008,.05,col?door(color):door(color2),x,0,.025);
   if(drawer)box(p,k*.5,.012,.012,M.dark,x,rh/2-.035,.053);else box(p,.012,Math.min(.5,rh*.5),.012,M.dark,x-dir*(k/2-.035),n===2&&f<.5?rh*.12:-rh*.06,.053);
   p.userData={dir,drawer};g.add(p);g.userData.doors.push(p)}
  y-=rh/2}
 return g}

const UNIT={robot:[['door',1.42],['robot',.5]],range:[['door',.42],['micro',.44],['door',1.06]],both:[['rice',.46],['micro',.44],['door',1.02]],bar:[['bar',.92],['door',1]],barrange:[['bar',.62],['micro',.42],['door',.88]],gap:[['bar',.92],['door',1]]};
const BAR={add:[[.6,[['door',.6],['bar',.74],['door',.98]]]],wide:[[1.7,[['door',.6],['bar',.74],['door',.98]]]],glass:[[.64,[['glass',1.3],['door',1.02]]],[.64,[['glass',1.3],['door',1.02]]]],
 store:[[.9,[['door',2.32]]],[1,[['door',.6],['bar',.74],['door',.98]]]],side:[[1.3,[['door',.56],['side',.82],['door',.94]]]],round:[[1.25,[['arch',1.34],['door',.98]]]]};

/* kind: make | fix | bar */
function build({kind='make',door:type='1+1+1',opt='',color='#f0c4bd',color2='#f4f1ea',post=true}){
 const g=new T.Group(),parts=[],fr=[],A={g,parts,fridges:fr,post:null,rail:null,doors:[],lights:[]};let n=0;
 const part=(x,y,z,ex,ey,ez)=>{const p=new T.Group();p.userData={h:new T.Vector3(x,y,z),e:new T.Vector3(ex,ey,ez),i:n++};g.add(p);parts.push(p);return p};
 const column=(x,w,cells,top,ox)=>{let y=top;cells.forEach(([k,h],i)=>{const p=part(x,y-h/2,0,ox-.7*(i%2),(1-i)*1.1+.2,1.1+i*.5);
  if(k==='side')cell.bar(p,w,h,{side:1});else cell[k](p,w,h);if(p.userData.light)A.lights.push(p.userData.light);y-=h})};
 const panel=(x,ox)=>box(part(x,H/2,0,ox,0,.2),th,H,D,M.cab);
 if(kind==='bar'){const cols=BAR[opt]||BAR.add,W=cols.reduce((a,c)=>a+c[0],0)+2*th;panel(-W/2+th/2,-2);panel(W/2-th/2,2);let x=-W/2+th;for(const[w,c]of cols){column(x+w/2,w,c,H-.01,x<0?-.6:.6);x+=w}A.W=W}
 else{
  const F={'1':.66,'4':.95}[type]||1.86,u=opt&&UNIT[opt]?(opt==='gap'?.38:.54):0,W=F+2*th+(u?u+th:0),x0=-W/2,fx=x0+th+(u?u+th:0);A.W=W;
  panel(x0+th/2,-2.4);if(u){column(x0+th+u/2,u,[['door',UP],...UNIT[opt]],H-.01,-1.6);panel(fx-th/2,-1)}
  box(part(fx+F/2,(H-UP)/2,-D/2+.01,0,0,-2.2),F,H-UP,.014,M.cab);
  const k=F<.7?1:F<1?2:kind==='fix'?4:3;for(let i=0;i<k;i++)cell.door(part(fx+F*(i+.5)/k,H-UP/2-.005,0,(i-(k-1)/2)*.7,1.9+.25*i,.3),F/k,UP-.01);
  panel(x0+W-th/2,2.4);
  if(kind==='fix'){A.rail=box(g,F-.02,.035,D-.08,M.rail,fx+F/2,H-UP-.022,0);A.rail.visible=false;if(post){A.post=new T.Group();box(A.post,.045,H-UP-.005,D-.01,M.cab);A.post.userData.h=new T.Vector3(fx+F/2,(H-UP)/2,0);A.post.position.copy(A.post.userData.h);g.add(A.post)}}
  const fh=1.87,two=.62,four=[[.6,2,1],[.4,2,0]],three=[[.5,1,1],[.25,1,0,1],[.25,1,0,1]],a=(F-.02)/2,t=(F-.02)/3;
  const set=type==='1'?[[F-.02,[[1,1,1]],1]]:type==='4'?[[F-.02,four]]:type==='4+4'?[[a,four],[a,four]]:type==='4+3'?[[a*1.12,four],[a*.88,three]]:[[t,[[1,1,1]],-1],[t,[[1,1,0]],-1],[t,[[1,1,1]],1]];
  if(type==='old'){for(const[w,h,r,s,px]of[[.74,1.7,[[1,2,1]],0,fx+.455],[.56,1.62,[[.5,1,1],[.25,1,1,1],[.25,1,1,1]],-1,fx+F-.455]]){const f=fridge(w,h,r,color,s);f.userData.h=new T.Vector3(px,h/2+.012,.13);f.userData.i=0;g.add(f);fr.push(f)}set.length=0}
  let x=fx+.01;set.forEach(([w,r,s],i)=>{const f=fridge(w-.006,fh,r,color,s,color2);f.userData.h=new T.Vector3(x+w/2,fh/2+.012,.025);f.userData.i=i;g.add(f);fr.push(f);A.doors.push(...f.userData.doors);x+=w});
 }
 /* e 분해 0~1, f 앞으로 빼기 0~1, s 옆으로 보내기 0~1 */
 A.pose=(e,f=0,s=0)=>{const N=parts.length;for(const p of parts){const d=p.userData,t=ss(e*1.7-(1-d.i/N)*.7);p.position.copy(d.h).addScaledVector(d.e,t*1.5);p.rotation.y=t*.5*(d.e.x>0?1:-1);p.scale.setScalar(1-.999*ss((t-.7)/.3));p.visible=t<.995}
  for(const q of fr){const d=q.userData,t=ss(f*1.5-d.i*.25);q.position.copy(d.h);q.position.z+=t*1.25;const v=ss(s*1.4-d.i*.2);q.position.x+=v*4.6;q.visible=v<.995}};
 A.open=v=>{A.doors.forEach((p,i)=>{const t=ss(v*1.5-i*.5/A.doors.length);if(p.userData.drawer)p.position.z=.295+t*.3;else p.rotation.y=p.userData.dir*t*(1.45)})};
 A.free=()=>g.traverse(o=>{if(o.isMesh&&!Object.values(geo).includes(o.geometry))o.geometry.dispose()});
 A.pose(0);return A}

/* 실제 주방처럼 꾸민 배경. W: 가운데 냉장고장의 폭 */
function tex(w,h,f,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;let s=11;f(c.getContext('2d'),()=>(s=(s*16807)%2147483647)/2147483647);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function kitchen(W){
 const g=new T.Group(),z0=-D/2-.03,L=-W/2,R=W/2,m=kitchen.m??={
  floor:std('#fff',.5,{map:tex(1024,1024,(c,r)=>{for(let i=0;i<8;i++){const o=r()*1024;for(let j=-1;j<2;j++){const y=j*1024+o,l=196+r()*22;c.fillStyle=`rgb(${l},${l*.84},${l*.67})`;c.fillRect(i*128,y,128,1024);for(let k=0;k<26;k++){c.strokeStyle=`rgba(112,76,44,${r()*.13})`;c.lineWidth=.6+r()*2;const x=i*128+r()*128;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+r()*14-7,y+340,x+r()*14-7,y+680,x,y+1024);c.stroke()}c.fillStyle='rgba(84,54,30,.5)';c.fillRect(i*128,y,128,2.5)}c.fillRect(i*128,0,2,1024)}},5,5)}),
  tile:std('#fff',.22,{map:tex(512,512,(c,r)=>{c.fillStyle='#d3d6d0';c.fillRect(0,0,512,512);for(let y=0;y<8;y++)for(let x=-1;x<4;x++){const v=236+r()*12;c.fillStyle=`rgb(${v},${v},${v-5})`;c.fillRect(x*128+(y%2)*64+2,y*64+2,124,60)}},2.2,1)}),
  stone:std('#fff',.25,{map:tex(512,512,(c,r)=>{c.fillStyle='#eeece7';c.fillRect(0,0,512,512);for(let i=0;i<14;i++){c.strokeStyle=`rgba(132,126,116,${.06+r()*.16})`;c.lineWidth=1+r()*3;let x=r()*512,y=r()*512;c.beginPath();c.moveTo(x,y);for(let k=0;k<5;k++)c.quadraticCurveTo(x+r()*90-20,y+r()*90-20,x+=r()*120-30,y+=r()*110-20);c.stroke()}},1,1)}),
  wall:std('#ece7dd',.95),low:std('#8fa596',.6),leaf:std('#3f7d4d',.7),pot:std('#c77f58',.8),brass:std('#c9a25e',.3,{metalness:.75}),glow:new T.MeshBasicMaterial({color:'#fff3d6'})};
 for(const k in m)if('envMapIntensity'in m[k])m[k].envMapIntensity=.5;
 const fl=new T.Mesh(new T.PlaneGeometry(12,12),m.floor);fl.rotation.x=-Math.PI/2;fl.position.set(0,-.001,2);fl.receiveShadow=true;g.add(fl);
 box(g,12,3,.06,m.wall,0,1.5,z0-.03);box(g,12,.36,1.02,m.wall,0,H+.19,z0+.48);box(g,.14,H+.02,.98,m.wall,R+.075,H/2,z0+.49);box(g,4,.09,.02,M.cab,R+2.2,.045,z0+.01);
 /* 왼쪽 싱크대 */
 const w=2.4,cx=L-w/2-.002;box(g,w,.1,D-.12,M.dark,cx,.05,-.06);for(let i=0;i<4;i++){const x=L-.3-i*.6;if(i===1){for(const[y,h]of[[.72,.2],[.5,.22],[.245,.27]])box(g,.592,h,D-.04,m.low,x,y,-.01)}else box(g,.592,.71,D-.04,m.low,x,.465,-.01);box(g,.592,.64,.33,M.cab,x,H-.33,z0+.185)}
 box(g,w,.035,D+.02,m.stone,cx,.86,0);const t=new T.Mesh(new T.PlaneGeometry(w,.83),m.tile);t.position.set(cx,1.285,z0+.004);t.receiveShadow=true;g.add(t);
 box(g,w-.1,.012,.03,m.glow,cx,H-.66,z0+.24);for(const x of[L-.5,L-1.5]){const l=new T.PointLight('#ffdca8',.55,1.7,1.6);l.position.set(x,H-.76,z0+.3);g.add(l)}
 /* 소품 */
 const y=.878;box(g,.56,.008,.46,M.black,L-.95,y+.002,.02);cyl(g,.1,.11,.11,M.steel,L-.95,y+.06,-.06);cyl(g,.104,.104,.012,M.steel,L-.95,y+.12,-.06);cyl(g,.012,.016,.03,M.dark,L-.95,y+.14,-.06,16);
 const b=box(g,.26,.36,.02,M.wood,L-.34,y+.18,z0+.09);b.rotation.x=-.16;const b2=box(g,.2,.28,.018,M.cab,L-.45,y+.14,z0+.14);b2.rotation.x=-.2;
 cyl(g,.055,.045,.1,m.pot,L-.17,y+.05,.1);let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const lg=kitchen.lg??=new T.SphereGeometry(.036,10,8);for(let i=0;i<30;i++){const q=new T.Mesh(lg,m.leaf),a=rnd()*6.3,k=.02+rnd()*.075;q.position.set(L-.17+Math.cos(a)*k,y+.12+rnd()*.15,.1+Math.sin(a)*k);q.scale.set(.5,1.25,.24);q.rotation.set(rnd()*2-1,a,rnd()*2-1);q.castShadow=true;g.add(q)}
 for(let i=0;i<3;i++)cyl(g,.034,.03,.085,[M.white,M.green,M.white][i],L-1.45-i*.1,y+.045,-.16);
 const gz=new T.Mesh(kitchen.tg??=new T.TorusGeometry(.09,.011,12,32,Math.PI),M.steel);gz.position.set(L-1.9,y+.27,-.12);gz.rotation.y=-Math.PI/2;g.add(gz);cyl(g,.011,.014,.27,M.steel,L-1.9,y+.135,-.21,16);
 /* 벽걸이 등과 바닥 깔개 */
 const ry=std('#d9cfbd',1);box(g,1.5,.012,.62,ry,L+W*.5,.006,1.25);box(g,1.5,.014,.05,m.low,L+W*.5,.007,1.02);box(g,1.5,.014,.05,m.low,L+W*.5,.007,1.48);
 g.userData.free=()=>g.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry')o.geometry.dispose()});return g}

/* 캔버스 하나를 맡는 무대 */
function stage(canvas,{shadow=2048}={}){
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.NoToneMapping;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,60);
 /* 부드러운 스튜디오 반사 */
 const es=new T.Scene();es.background=new T.Color('#aeb3b0');for(const[x,y,z,w,h,c]of[[0,6,2,9,5,3],[-6,2,3,3,6,2.4],[6,3,2,2,6,1.6]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c,c,c),side:2}));m.position.set(x,y,z);m.lookAt(0,1,0);es.add(m)}
 const pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(es,.04).texture;pm.dispose();
 for(const m of[...Object.values(M)])if('envMapIntensity'in m)m.envMapIntensity=.55;
 const key=new T.DirectionalLight('#fffaf2',1.9);key.position.set(-2.4,6.4,5);key.castShadow=true;key.shadow.mapSize.set(shadow,shadow);key.shadow.radius=7;key.shadow.bias=-.0004;key.shadow.normalBias=.012;
 Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-3,near:1,far:16});const hemi=new T.HemisphereLight('#ffffff','#e3e8e4',.95);sc.add(key,key.target,hemi);
 const fl=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({color:'#0b2a18',opacity:.13}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
 const S={r,sc,cam,floor:fl,indoor(){key.intensity=1.3;key.position.set(-2.9,3.9,7.2);key.shadow.camera.far=20;key.shadow.radius=5;hemi.intensity=.5;hemi.groundColor.set('#d9c4a6');fl.visible=false},w:0,h:0,size(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return false;if(w!==S.w||h!==S.h){S.w=w;S.h=h;r.setPixelRatio(Math.min(devicePixelRatio||1,w<700?2:1.75));r.setSize(w,h,false);return true}return false},
  /* 모델이 화면 폭 fw, 높이 fh 비율 안에 들어오게 카메라를 둔다 */
  frame({W=2.5,Hh=2.4,fw=.5,fh=.6,yaw=.4,pitch=.12,sx=0,sy=0,ty=1.15}){const k=2*Math.tan(cam.fov*Math.PI/360),a=S.w/S.h,d=Math.max(W/(fw*k*a),Hh/(fh*k))+.5;
   cam.aspect=a;cam.position.set(Math.sin(yaw)*Math.cos(pitch)*d,ty+Math.sin(pitch)*d,Math.cos(yaw)*Math.cos(pitch)*d);cam.lookAt(0,ty,0);cam.setViewOffset(S.w,S.h,-sx*S.w,-sy*S.h,S.w,S.h);cam.updateProjectionMatrix()},
  draw(){r.render(sc,cam)}};
 return S}
window.NEMO={build,stage,kitchen,ss,cl};
})();
