// ===================== REAL ORIGAMI ENGINE (layered flat-folding) =====================
const RO_W="#fffaf2";
const roSide=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
function roClip(pts,a,b,sg){const out=[],E=1e-7;for(let i=0;i<pts.length;i++){const P=pts[i],Q=pts[(i+1)%pts.length];const sp=sg*roSide(a,b,P),sq=sg*roSide(a,b,Q);
  if(sp>=-E)out.push(P);if((sp>E&&sq<-E)||(sp<-E&&sq>E)){const t=sp/(sp-sq);out.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t]);}}return out;}
function roArea(p){let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1];}return Math.abs(s)/2;}
const roCent=p=>[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length];
function roFoot(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return [a[0]+t*dx,a[1]+t*dy];}
function roRefl(p,a,b){const f=roFoot(p,a,b);return [2*f[0]-p[0],2*f[1]-p[1]];}
function roClipConvex(P,Q){const c=roCent(Q);let R=P;for(let i=0;i<Q.length&&R.length>2;i++){const a=Q[i],b=Q[(i+1)%Q.length];R=roClip(R,a,b,Math.sign(roSide(a,b,c))||1);}return R;}
function roSegHalf(s,a,b,sg){const [p,q]=s;const sp=sg*roSide(a,b,p),sq=sg*roSide(a,b,q);if(sp>=0&&sq>=0)return s;if(sp<0&&sq<0)return null;const t=sp/(sp-sq);const m=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];return sp>=0?[p,m]:[m,q];}
function roSegPoly(s,poly){const c=roCent(poly);let r=s;for(let i=0;i<poly.length&&r;i++){const a=poly[i],b=poly[(i+1)%poly.length];r=roSegHalf(r,a,b,Math.sign(roSide(a,b,c))||1);}return r&&Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1])>1?r:null;}
function roNorm(fs){fs.sort((x,y)=>x.z-y.z);fs.forEach((f,i)=>f.z=i);return fs;}
function roBox(fs){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;fs.forEach(f=>f.p.forEach(([x,y])=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}));return [x0,y0,x1,y1];}
function roSplit(faces,op){const [a,b,m]=op.f;const sm=Math.sign(roSide(a,b,m));let keep=[],mov=[];
  for(const f of faces){const k=roClip(f.p,a,b,-sm),v=roClip(f.p,a,b,sm);const crK=[],crV=[];
    for(const s of f.cr){const x=roSegHalf(s,a,b,-sm),y=roSegHalf(s,a,b,sm);if(x)crK.push(x);if(y)crV.push(y);}
    if(k.length>2&&roArea(k)>.5)keep.push({p:k,up:f.up,z:f.z,cr:crK});if(v.length>2&&roArea(v)>.5)mov.push({p:v,up:f.up,z:f.z,cr:crV});}
  if(op.in){const [x0,y0,x1,y1]=op.in;const out=mov.filter(f=>{const c=roCent(f.p);return !(c[0]>=x0&&c[0]<=x1&&c[1]>=y0&&c[1]<=y1);});keep.push(...out);mov=mov.filter(f=>!out.includes(f));}
  if(op.top){const sel=[];let rest=mov.slice();for(let L=0;L<op.top;L++){const layer=rest.filter(f=>!rest.some(g=>g!==f&&g.z>f.z&&roArea(roClipConvex(f.p,g.p))>1));sel.push(...layer);rest=rest.filter(f=>!layer.includes(f));}keep.push(...rest);mov=sel;}
  return {keep,mov,a,b};}
function roFold(faces,op){const sp=roSplit(faces,op);const {keep,mov,a,b}=sp;if(!mov.length)return faces;
  if(op.cr){const zs=new Set(mov.map(f=>f.z));const d=[b[0]-a[0],b[1]-a[1]];const A=[a[0]-d[0]*20,a[1]-d[1]*20],B=[b[0]+d[0]*20,b[1]+d[1]*20];
    return faces.map(f=>{const g={...f,cr:f.cr.slice()};if(zs.has(f.z)){const s=roSegPoly([A,B],f.p);if(s)g.cr.push(s);}return g;});}
  const all=[...keep,...mov],zmax=Math.max(...all.map(f=>f.z)),zmin=Math.min(...all.map(f=>f.z)),mz=mov.map(f=>f.z),mmax=Math.max(...mz),mmin=Math.min(...mz);
  const moved=mov.map(f=>({p:f.p.map(q=>roRefl(q,a,b)),up:f.up==="c"?"w":"c",z:op.v==="m"?zmin-1-(f.z-mmin):zmax+1+(mmax-f.z),cr:f.cr.map(s=>s.map(q=>roRefl(q,a,b)))}));
  return roNorm([...keep,...moved]);}
function roFlip(faces){const [x0,,x1]=roBox(faces),cx=(x0+x1)/2,n=faces.length;return roNorm(faces.map(f=>({p:f.p.map(([x,y])=>[2*cx-x,y]).reverse(),up:f.up==="c"?"w":"c",z:n-1-f.z,cr:f.cr.map(s=>s.map(([x,y])=>[2*cx-x,y]))})));}
function roRotPts(faces,deg,c){const r=deg*Math.PI/180,co=Math.cos(r),si=Math.sin(r);const R=([x,y])=>[c[0]+(x-c[0])*co-(y-c[1])*si,c[1]+(x-c[0])*si+(y-c[1])*co];return faces.map(f=>({...f,p:f.p.map(R),cr:f.cr.map(s=>s.map(R))}));}
function roRot(faces,deg){const b=roBox(faces);return roRotPts(faces,deg,[(b[0]+b[2])/2,(b[1]+b[3])/2]);}
function roStep(faces,op){if(op.flip)return roFlip(faces);if(op.rot)return roRot(faces,op.rot);if(op.f)return roFold(faces,op);return faces;}
function roStart(M){const P=M.paper==="sq"?[[0,0],[200,0],[200,200],[0,200]]:[[100,0],[200,100],[100,200],[0,100]];return [{p:P,up:M.start||"w",z:0,cr:[]}];}
function roMix(hex,k){const n=parseInt(hex.slice(1),16);const r=Math.round(((n>>16)&255)*k),g=Math.round(((n>>8)&255)*k),b=Math.round((n&255)*k);return `rgb(${r},${g},${b})`;}
function roPolySVG(f,C,W,shade=1,P){const pts=(P||f.p).map(q=>q[0].toFixed(1)+","+q[1].toFixed(1)).join(" ");const col=roMix(f.up==="c"?C:(W||RO_W),shade);
  return `<polygon points="${pts}" fill="${col}" stroke="rgba(60,30,40,.35)" stroke-width="1.3" vector-effect="non-scaling-stroke" stroke-linejoin="round" filter="url(#roSh)"/><polygon points="${pts}" fill="url(#roGr)" stroke="none"/>`;}
function roCrSVG(f,T){return f.cr.map(s=>{const [p,q]=T?s.map(T):s;return `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="rgba(0,0,0,.16)" stroke-width="1" vector-effect="non-scaling-stroke"/>`;}).join("");}
function roDraw(faces,C,W){return faces.slice().sort((x,y)=>x.z-y.z).map(f=>roPolySVG(f,C,W)+roCrSVG(f)).join("");}
function roFrame(faces,op,e,C,W,sp){// e: 0..1 progress
  if(op.f){sp=sp||roSplit(faces,op);const {keep,mov,a,b}=sp;const c=Math.cos(Math.PI*e);const T=q=>{const f=roFoot(q,a,b);return [f[0]+(q[0]-f[0])*c,f[1]+(q[1]-f[1])*c];};
    const k=.72+.28*Math.abs(c);const mv=mov.slice().sort((x,y)=>c>=0?x.z-y.z:y.z-x.z).map(f=>roPolySVG({...f,up:c<0?(f.up==="c"?"w":"c"):f.up},C,W,k,f.p.map(T))+roCrSVG(f,T)).join("");
    const kp=keep.slice().sort((x,y)=>x.z-y.z).map(f=>roPolySVG(f,C,W)+roCrSVG(f)).join("");return op.v==="m"?mv+kp:kp+mv;}
  if(op.flip){const [x0,,x1]=roBox(faces),cx=(x0+x1)/2,c=Math.cos(Math.PI*e),k=.72+.28*Math.abs(c);const T=([x,y])=>[cx+(x-cx)*c,y];
    return faces.slice().sort((x,y)=>c>=0?x.z-y.z:y.z-x.z).map(f=>roPolySVG({...f,up:c<0?(f.up==="c"?"w":"c"):f.up},C,W,k,f.p.map(T))+roCrSVG(f,T)).join("");}
  if(op.rot){const b=roBox(faces);return roDraw(roRotPts(faces,op.rot*e,[(b[0]+b[2])/2,(b[1]+b[3])/2]),C,W);}
  return roDraw(faces,C,W);}
const RO_DEFS=`<defs><filter id="roSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1" stdDeviation="1.1" flood-color="#502040" flood-opacity=".22"/></filter><pattern id="roGr" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0M-2 2L2 -2" stroke="rgba(0,0,0,.035)" stroke-width="1"/><circle cx="3" cy="5" r=".5" fill="rgba(0,0,0,.04)"/></pattern></defs>`;

// --------------------- models (classic children's origami sequences) ---------------------
const RO_EYE=(x,y,r=5)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.2}" fill="#2b1f1f"/><circle cx="${x+r*.35}" cy="${y-r*.4}" r="${r*.38}" fill="#fff"/>`;
const RO_CHEEK=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff8ab0" opacity=".55"/>`;
const L=(a,b,m,o={})=>({f:[a,b,m],...o});
const RO_ANIMAL_FLAP=(C,earTip,o={})=>[ // cat / fox base
  L([0,100],[200,100],[100,15],{say:"색깔 면이 위로 오게 놓아요. 위쪽 뾰족한 곳을 아래로 내려 세모를 만들어요!",name:"세모 접기"}),
  L([100,100],[100,200],[160,110],{cr:1,say:"반으로 접었다가 다시 펴요. 가운데 접힌 선이 생겼죠?",name:"접었다 펴기"}),
  L([50,150],[100,100],[12,102],{say:"왼쪽 뾰족한 곳을 아래 뾰족한 곳에 맞춰 접어요!",name:"모서리 맞추기"}),
  L([150,150],[100,100],[188,102],{say:"오른쪽도 아래 뾰족한 곳에 맞춰 접어요!",name:"모서리 맞추기"}),
  (()=>{const P=[100,200],Q=earTip,mid=[(P[0]+Q[0])/2,(P[1]+Q[1])/2],d=[-(Q[1]-P[1]),Q[0]-P[0]];return L([mid[0]-d[0]*.4,mid[1]-d[1]*.4],[mid[0]+d[0]*.4,mid[1]+d[1]*.4],[96,196],{top:1,in:[0,0,100,300],say:"왼쪽 날개 끝을 위로 비스듬히 접어 올려요. 귀가 될 거예요!",name:"귀 만들기"});})(),
  (()=>{const P=[100,200],Q=[200-earTip[0],earTip[1]],mid=[(P[0]+Q[0])/2,(P[1]+Q[1])/2],d=[-(Q[1]-P[1]),Q[0]-P[0]];return L([mid[0]-d[0]*.4,mid[1]-d[1]*.4],[mid[0]+d[0]*.4,mid[1]+d[1]*.4],[104,196],{top:1,in:[100,0,300,300],say:"오른쪽도 똑같이 접어 올려요. 귀 두 개 완성!",name:"귀 만들기"});})(),
  ...(o.flatTop?[L([72,128],[128,128],[100,104],{v:"m",in:[82,90,118,135],say:"위쪽 뾰족한 곳을 뒤로 접어요. 머리가 동그래져요!",name:"뒤로 접기"})]:[]),
  ...(o.flatChin?[L([80,182],[120,182],[100,198],{v:"m",in:[80,170,120,210],say:"아래 뾰족한 곳도 뒤로 살짝 접어요!",name:"뒤로 접기"})]:[])];
const RO_TULIP=[
  L([0,100],[200,100],[100,185],{say:"색깔 면이 밑으로 가게 놓아요. 아래 뾰족한 곳을 위로 올려 세모를 만들어요!",name:"세모 접기"}),
  L([100,0],[100,100],[160,90],{cr:1,say:"반으로 접었다가 펴서 가운데 선을 만들어요!",name:"접었다 펴기"}),
  L([100,100],[43.4,56.6],[8,98],{say:"왼쪽 모서리를 위로 비스듬히 접어 올려요. 끝이 위로 쏙 나오게!",name:"꽃잎 만들기"}),
  L([100,100],[156.6,56.6],[192,98],{say:"오른쪽 모서리도 위로 접어 올려요!",name:"꽃잎 만들기"})];
const RO=[
  {id:"r-dog",n:"강아지",e:"🐶",C:"#c8915a",paper:"dia",steps:[
    L([0,100],[200,100],[100,15],{say:"색깔 면이 밑으로 가게 놓아요. 위쪽 뾰족한 곳을 아래로 내려서 세모를 만들어요!",name:"세모 접기"}),
    L([100,100],[100,200],[160,110],{cr:1,say:"반으로 접었다가 다시 펴요. 가운데 선이 생겼어요!",name:"접었다 펴기"}),
    L([62,100],[38,158],[10,103],{say:"왼쪽 뾰족한 곳을 아래로 접어요. 강아지 귀!",name:"귀 접기"}),
    L([138,100],[162,158],[190,103],{say:"오른쪽도 아래로 접어서 귀 하나 더!",name:"귀 접기"}),
    L([72,168],[128,168],[100,196],{top:1,say:"아래 뾰족한 곳을 한 장만 위로 접어요. 코가 될 거예요!",name:"한 장만 접기"}),
    L([82,178],[118,178],[100,197],{v:"m",say:"남은 뾰족한 곳은 뒤로 접어요!",name:"뒤로 접기"}),
    {draw:1,say:"눈이랑 코를 그려요!"}],
    art:`${RO_EYE(80,124,6)}${RO_EYE(120,124,6)}<ellipse cx="100" cy="146" rx="8" ry="6" fill="#2b1f1f"/><path d="M92 156q8 7 16 0" stroke="#2b1f1f" stroke-width="2.5" fill="none"/>${RO_CHEEK(70,140)}${RO_CHEEK(130,140)}`,done:"멍멍! 강아지 완성! 귀가 축 늘어진 귀여운 강아지예요!"},
  {id:"r-cat",n:"고양이",e:"🐱",C:"#f2a64a",paper:"dia",start:"c",steps:[...RO_ANIMAL_FLAP("#f2a64a",[44,88],{flatTop:1,flatChin:1}),{draw:1,say:"눈이랑 수염을 그려요!"}],
    art:`${RO_EYE(84,142,5)}${RO_EYE(116,142,5)}<path d="M96 154l4 4l4 -4z" fill="#ff7aa2"/><path d="M100 158q-5 6 -10 2M100 158q5 6 10 2" stroke="#5a3a2a" stroke-width="2" fill="none"/><path d="M80 156h-20M80 161l-18 5M120 156h20M120 161l18 5" stroke="#5a3a2a" stroke-width="1.6" stroke-linecap="round"/>${RO_CHEEK(76,152,4)}${RO_CHEEK(124,152,4)}`,done:"야옹! 고양이 완성! 쫑긋한 귀가 너무 귀여워요!"},
  {id:"r-fox",n:"여우",e:"🦊",C:"#f07a2a",paper:"dia",start:"c",steps:[...RO_ANIMAL_FLAP("#f07a2a",[52,70],{flatTop:1}),{draw:1,say:"여우 눈이랑 코를 그려요!"}],
    art:`<path d="M84 140q5 -5 10 0M106 140q5 -5 10 0" stroke="#2b1f1f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="100" cy="190" r="5" fill="#2b1f1f"/>${RO_CHEEK(80,152,4)}${RO_CHEEK(120,152,4)}`,done:"여우 완성! 뾰족한 귀랑 뾰족한 코가 멋져요!"},
  {id:"r-tulip",n:"튤립",e:"🌷",C:"#ff4f7b",paper:"dia",steps:[...RO_TULIP,{flip:1,say:"종이를 뒤집어요!",name:"뒤집기"},
    L([22,70],[40,40],[20,58],{v:"m",say:"양쪽 옆 뾰족한 곳을 뒤로 조금 접어서 동그랗게 해요!",name:"뒤로 접기"}),L([178,70],[160,40],[180,58],{v:"m",say:"반대쪽도 뒤로 접어요!",name:"뒤로 접기"}),{draw:1,say:"초록 줄기랑 잎을 붙여요!"}],
    under:`<path d="M100 98L96 230" stroke="#3a9a4a" stroke-width="7" stroke-linecap="round"/><path d="M97 200Q60 170 50 140Q80 160 97 190Z" fill="#5cc85c" stroke="rgba(0,0,0,.25)"/><path d="M98 215Q140 185 152 150Q120 178 98 205Z" fill="#4fbf5a" stroke="rgba(0,0,0,.25)"/>`,art:"",done:"짜잔! 빨간 튤립 완성! 엄마한테 꽃 선물해요!"},
  {id:"r-bunny",n:"토끼",e:"🐰",C:"#ffd0e0",paper:"dia",steps:[RO_TULIP[0],RO_TULIP[1],
    L([0,42],[200,42],[100,6],{say:"위쪽 뾰족한 곳을 아래로 내려 접어요!",name:"골짜기 접기"}),
    L([100,100],[43.4,56.6],[8,98],{say:"왼쪽 모서리를 위로 길게 접어 올려요. 토끼 귀!",name:"귀 접기"}),
    L([100,100],[156.6,56.6],[192,98],{say:"오른쪽도 위로 접어 올려요. 귀 두 개!",name:"귀 접기"}),
    {flip:1,say:"뒤집으면... 토끼 얼굴!",name:"뒤집기"},{draw:1,say:"얼굴을 그려요!"}],
    art:`${RO_EYE(84,64,4.5)}${RO_EYE(116,64,4.5)}<path d="M95 76l5 5l5 -5z" fill="#ff5c8a"/><path d="M100 81v4M100 85q-5 5 -9 1M100 85q5 5 9 1" stroke="#7a4a5a" stroke-width="2" fill="none"/>${RO_CHEEK(76,78,4.5)}${RO_CHEEK(124,78,4.5)}`,done:"깡총깡총! 토끼 완성! 긴 귀가 쫑긋!"},
  {id:"r-cup",n:"종이컵",e:"🥤",C:"#5cb8f0",paper:"dia",steps:[
    L([0,100],[200,100],[100,185],{say:"아래 뾰족한 곳을 위로 올려서 세모를 만들어요!",name:"세모 접기"}),
    L([58.58,41.42],[82.84,100],[6,98],{say:"왼쪽 모서리를 오른쪽 끝에 맞춰 접어요. 위쪽 선이 반듯하게!",name:"모서리 맞추기"}),
    L([141.42,41.42],[117.16,100],[194,98],{say:"오른쪽 모서리도 왼쪽 끝에 맞춰 접어요!",name:"모서리 맞추기"}),
    L([0,41.42],[200,41.42],[100,6],{top:1,say:"위쪽 뾰족한 곳 한 장을 앞으로 내려 접어요!",name:"한 장만 접기"}),
    L([0,41.42],[200,41.42],[100,6],{v:"m",say:"남은 한 장은 뒤로 내려 접어요. 컵 완성!",name:"뒤로 접기"}),{draw:1,say:"무늬를 그려요!"}],
    art:`<path d="M66 60q34 14 68 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><text x="100" y="86" font-size="18" text-anchor="middle">⭐</text>`,done:"종이컵 완성! 진짜로 안을 벌리면 컵이 돼요!"},
  {id:"r-penguin",n:"펭귄",e:"🐧",C:"#2b3346",paper:"dia",steps:[
    L([100,0],[100,200],[160,100],{cr:1,say:"하얀 면이 위로 오게 놓아요. 반으로 접었다 펴요!",name:"접었다 펴기"}),
    L([70,30],[40,140],[6,100],{say:"왼쪽 뾰족한 곳을 가운데 쪽으로 접어요. 까만 날개!",name:"날개 접기"}),
    L([130,30],[160,140],[194,100],{say:"오른쪽도 가운데 쪽으로 접어요. 하얀 배가 보여요!",name:"날개 접기"}),
    L([60,46],[140,46],[100,5],{say:"위쪽 뾰족한 곳을 아래로 접어서 까만 머리를 만들어요!",name:"머리 접기"}),
    L([88,80],[112,80],[100,90],{top:1,in:[84,70,116,100],say:"끝을 다시 위로 조금 접어요. 부리!",name:"부리 접기"}),
    L([70,176],[130,176],[100,197],{v:"m",say:"아래 뾰족한 곳은 뒤로 접어요. 이제 똑바로 서요!",name:"뒤로 접기"}),{draw:1,say:"눈을 그려요!"}],
    art:`<circle cx="90" cy="62" r="6" fill="#fff"/><circle cx="110" cy="62" r="6" fill="#fff"/>${RO_EYE(91,63,3)}${RO_EYE(109,63,3)}<path d="M93 74l7 9l7 -9z" fill="#ffb02a" stroke="#c07a00" stroke-width="1"/><ellipse cx="86" cy="186" rx="10" ry="5" fill="#ffb02a"/><ellipse cx="114" cy="186" rx="10" ry="5" fill="#ffb02a"/>`,done:"뒤뚱뒤뚱! 펭귄 완성! 하얀 배가 귀여워요!"},
  {id:"r-whale",n:"고래",e:"🐳",C:"#4a8ff0",paper:"dia",steps:[
    L([0,100],[200,100],[100,30],{cr:1,say:"반으로 접었다 펴서 가운데 선을 만들어요!",name:"접었다 펴기"}),
    L([0,100],[141.4,41.4],[80,25],{say:"위쪽 모서리 선을 가운데 선에 맞춰 접어요!",name:"연 접기"}),
    L([0,100],[141.4,158.6],[80,175],{say:"아래쪽도 가운데 선에 맞춰 접어요. 연 모양이 됐어요!",name:"연 접기"}),
    L([172,60],[172,140],[196,100],{say:"오른쪽 뾰족한 곳을 안으로 접어요. 고래 머리!",name:"골짜기 접기"}),
    L([0,100],[200,100],[100,150],{v:"m",say:"아래쪽을 뒤로 반 접어요!",name:"반 뒤로 접기"}),
    L([30,108],[46,72],[6,100],{say:"꼬리를 위로 접어 올려요!",name:"꼬리 접기"}),{draw:1,say:"눈이랑 물줄기를 그려요!"}],
    art:`${RO_EYE(148,82,4)}<path d="M156 92q6 4 10 -2" stroke="#2b1f1f" stroke-width="2" fill="none"/><path d="M130 54q-4 -18 -14 -24M130 54q2 -20 10 -28M130 54q8 -16 20 -18" stroke="#7ad0ff" stroke-width="3" fill="none" stroke-linecap="round"/>`,done:"푸우! 고래 완성! 물을 뿜어요!"},
  {id:"r-plane",n:"종이비행기",e:"✈️",C:"#7ac8ff",paper:"sq",steps:[
    L([100,0],[100,200],[160,100],{cr:1,say:"반으로 접었다 펴서 가운데 선을 만들어요!",name:"접었다 펴기"}),
    L([100,0],[0,100],[10,10],{say:"왼쪽 위 모서리를 가운데 선에 맞춰 접어요!",name:"모서리 접기"}),
    L([100,0],[200,100],[190,10],{say:"오른쪽 위 모서리도 가운데 선에 맞춰 접어요!",name:"모서리 접기"}),
    L([100,0],[17.2,200],[12,112],{say:"비스듬한 선을 한 번 더 가운데에 맞춰 접어요. 뾰족해졌어요!",name:"한 번 더"}),
    L([100,0],[182.8,200],[188,112],{say:"오른쪽도 한 번 더 접어요!",name:"한 번 더"}),
    L([100,0],[100,200],[40,150],{v:"m",say:"가운데 선을 따라 뒤로 반 접어요!",name:"반 뒤로 접기"}),
    L([116,0],[116,200],[150,150],{top:1,say:"날개 한 장을 바깥으로 접어 내려요!",name:"날개 접기"}),{draw:1,say:"날개에 별을 그려요!"}],
    art:`<text x="92" y="120" font-size="16" text-anchor="middle">⭐</text>`,fly:1,done:"종이비행기 완성! 슝~ 날려 볼까요?"},
  {id:"r-house",n:"집",e:"🏠",C:"#e8574a",paper:"sq",steps:[
    L([0,100],[200,100],[100,15],{say:"빨간 면이 밑으로 가게 놓아요. 위쪽을 아래로 반 접어요!",name:"반 접기"}),
    L([100,100],[100,200],[160,150],{cr:1,say:"양옆으로 반 접었다 펴서 가운데 선을 만들어요!",name:"접었다 펴기"}),
    L([52,100],[0,152],[6,106],{say:"왼쪽 위 모서리를 비스듬히 접어서 지붕을 만들어요!",name:"지붕 접기"}),
    L([148,100],[200,152],[194,106],{say:"오른쪽 위 모서리도 접어요. 지붕 완성!",name:"지붕 접기"}),
    L([0,178],[200,178],[100,197],{top:1,say:"아래쪽 한 장을 조금 위로 접어 올려요!",name:"한 장만 접기"}),{draw:1,say:"문이랑 창문을 그려요!"}],
    art:`<rect x="88" y="142" width="24" height="36" rx="3" fill="#8a5a3a" stroke="rgba(0,0,0,.3)"/><circle cx="106" cy="162" r="2" fill="#ffd54d"/><rect x="36" y="140" width="28" height="22" fill="#bfe8ff" stroke="#fff" stroke-width="3"/><rect x="136" y="140" width="28" height="22" fill="#bfe8ff" stroke="#fff" stroke-width="3"/><path d="M50 140v22M36 151h28M150 140v22M136 151h28" stroke="#fff" stroke-width="2"/><rect x="138" y="70" width="14" height="32" fill="#8a5a3a"/><text x="100" y="125" font-size="14" text-anchor="middle">❤️</text>`,done:"우리 집 완성! 소이네 집이에요!"}];
RO.forEach(m=>m.real=1);
