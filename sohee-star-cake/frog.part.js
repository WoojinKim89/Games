// =====================================================================
//  FROG FRIENDS: rock-paper-scissors, origami, lily-pad jump, animal friends
// =====================================================================
ROLE.frog={p:1.45,r:1.06};
const FROG_SVG=(mood="happy",o={})=>`<svg viewBox="0 0 200 175" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="166" rx="70" ry="7" fill="rgba(0,0,0,.15)"/>
  <ellipse cx="45" cy="150" rx="30" ry="14" fill="#3f9a45"/><ellipse cx="155" cy="150" rx="30" ry="14" fill="#3f9a45"/>
  <ellipse cx="100" cy="112" rx="72" ry="52" fill="#5cc85c" stroke="#3f9a45" stroke-width="3"/>
  <ellipse cx="100" cy="128" rx="46" ry="30" fill="#d4f7b0"/>
  <circle cx="62" cy="58" r="30" fill="#5cc85c" stroke="#3f9a45" stroke-width="3"/><circle cx="138" cy="58" r="30" fill="#5cc85c" stroke="#3f9a45" stroke-width="3"/>
  <circle cx="62" cy="56" r="21" fill="#fff"/><circle cx="138" cy="56" r="21" fill="#fff"/>
  ${mood==="dizzy"?`<text x="62" y="64" font-size="24" text-anchor="middle">@</text><text x="138" y="64" font-size="24" text-anchor="middle">@</text>`:
   mood==="wink"?`<circle cx="62" cy="58" r="10" fill="#1d2a1d"/><circle cx="66" cy="53" r="4" fill="#fff"/><path d="M122 58q16 -12 32 0" stroke="#1d2a1d" stroke-width="5" fill="none" stroke-linecap="round"/>`:
   `<circle cx="64" cy="58" r="10" fill="#1d2a1d"/><circle cx="140" cy="58" r="10" fill="#1d2a1d"/><circle cx="68" cy="53" r="4" fill="#fff"/><circle cx="144" cy="53" r="4" fill="#fff"/>`}
  <circle cx="52" cy="104" r="11" fill="#ff9ab8" opacity=".7"/><circle cx="148" cy="104" r="11" fill="#ff9ab8" opacity=".7"/>
  ${mood==="sad"?`<path d="M74 118q26 -20 52 0" stroke="#1d4a1d" stroke-width="5" fill="none" stroke-linecap="round"/>`:
    mood==="wow"?`<ellipse cx="100" cy="112" rx="12" ry="15" fill="#8a2a3a"/>`:
    `<path d="M68 100q32 34 64 0" stroke="#1d4a1d" stroke-width="5" fill="#ff7a9a" stroke-linecap="round"/>`}
  ${o.crown?`<path d="M80 30l8 -22l12 16l12 -16l8 22z" fill="#ffd54d" stroke="#c49000" stroke-width="2"/>`:""}
</svg>`;
const FR_CAST=[{k:"frog",n:"개굴이",img:()=>svgURL(FROG_SVG("happy",{crown:1}))},{k:"bunny",n:"토끼",e:"🐰"},{k:"chick",n:"병아리",e:"🐥"},{k:"rion",n:"리온이",img:()=>dogPNG()}];
function frChar(c,cls=""){return c.e?`<span class="fr-emo ${cls}">${c.e}</span>`:`<img class="fr-img ${cls}" src="${c.img()}">`;}
function frBack(host){const b=el(`<button class="fr-back">🐸 개구리 연못으로</button>`);b.onclick=e=>{e.stopPropagation();startFrog();};host.appendChild(b);}
function startFrog(){
  mode="frog";clearGame();show(null);field.className="frog";hud("🐸 개구리 친구들");
  const w=el(`<div class="fr-w fr-pond"><div class="fr-water"></div>
    <div class="fr-hero"><div class="fr-big">${FROG_SVG("happy",{crown:1})}</div><div class="fr-say">개굴개굴! 무슨 놀이 할래?</div></div>
    <div class="fr-grid">
      <button class="fr-pad" data-g="rps"><span>✊✌️🖐</span>가위바위보</button>
      <button class="fr-pad" data-g="origami"><span>📄🐸</span>종이접기</button>
      <button class="fr-pad" data-g="lily"><span>🪷💦</span>연잎 점프</button>
      <button class="fr-pad" data-g="animals"><span>🐰🐥🐶</span>동물 친구들</button>
    </div></div>`);field.appendChild(w);
  for(let i=0;i<8;i++){const r=el(`<i class="fr-ripple"></i>`);r.style.left=(5+Math.random()*90)+"%";r.style.top=(30+Math.random()*60)+"%";r.style.animationDelay=(-Math.random()*4)+"s";w.querySelector(".fr-water").appendChild(r);}
  const big=w.querySelector(".fr-big");big.onclick=()=>{big.classList.remove("hop");void big.offsetWidth;big.classList.add("hop");tone(500,.1,"sine",.12,0,900);speakAs("frog",["개굴개굴!","폴짝!","간지러워~ 개굴!","소이 안녕!"][Math.floor(Math.random()*4)],"😄");};
  speakAs("frog","개굴개굴! 나는 개굴이야! 소이야, 무슨 놀이 할래? 가위바위보 할래? 종이접기 할래? 연잎 점프 할래? 동물 친구들이랑 놀래?","🤗");
  const G={rps:frRPS,origami:frOrigami,lily:frLily,animals:frAnimals};
  w.querySelectorAll(".fr-pad").forEach(b=>b.onclick=()=>{audio();sfx.ding();G[b.dataset.g]();});
}
// ---------------- 1. rock paper scissors ----------------
function frRPS(){
  mode="frog";clearGame();show(null);field.className="frog";hud("✊✌️🖐 가위바위보");
  const H={rock:["✊","바위"],scissors:["✌️","가위"],paper:["🖐","보"]};const BEATS={rock:"scissors",scissors:"paper",paper:"rock"};
  const WHY={rock:"바위는 가위를 콩! 이겨요",scissors:"가위는 보를 싹둑! 이겨요",paper:"보는 바위를 감싸서 이겨요"};
  let ci=0,score=0,busy=false;
  const w=el(`<div class="fr-w fr-rps"><div class="rps-top"><div class="rps-opp"></div><div class="rps-name"></div><div class="rps-hand opp">✊</div></div>
    <div class="rps-mid"><div class="rps-call"></div><div class="rps-stars"></div></div>
    <div class="rps-bot"><div class="rps-hand me">✊</div><img class="rps-soi" src="${IMG.soihead}"></div>
    <div class="rps-btns">${Object.entries(H).map(([k,[e,n]])=>`<button class="rps-b" data-k="${k}"><span>${e}</span>${n}</button>`).join("")}</div></div>`);field.appendChild(w);frBack(w);
  const opp=w.querySelector(".rps-opp"),oh=w.querySelector(".rps-hand.opp"),mh=w.querySelector(".rps-hand.me"),call=w.querySelector(".rps-call");
  function setOpp(){const c=FR_CAST[ci%4];opp.innerHTML=frChar(c,"rps-c");w.querySelector(".rps-name").textContent=c.n;w.querySelector(".rps-stars").innerHTML=[...Array(5)].map((_,i)=>`<i class="${i<score?"on":""}">⭐</i>`).join("");}
  setOpp();speakAs("frog","가위바위보! 소이가 버튼을 고르면 시작해요! 다섯 번 이기면 별 친구가 바뀌어요!","😄");
  w.querySelectorAll(".rps-b").forEach(b=>b.onclick=async()=>{if(busy)return;busy=true;audio();const me=b.dataset.k;const c=FR_CAST[ci%4];
    // friendly odds: kid wins ~45%
    const r=Math.random();const op=r<.45?BEATS[me]:r<.7?me:Object.keys(BEATS).find(k=>BEATS[k]===me);
    w.classList.add("shaking");oh.textContent="✊";mh.textContent="✊";
    for(const [i,t] of ["가위!","바위!","보!"].entries()){call.textContent=t;call.classList.remove("pop2");void call.offsetWidth;call.classList.add("pop2");tone(440+i*120,.15,"square",.09);await new Promise(r=>timers.push(setTimeout(r,window.__fast?60:480)));}
    w.classList.remove("shaking");oh.textContent=H[op][0];mh.textContent=H[me][0];oh.classList.add("show");mh.classList.add("show");
    const res=op===me?"draw":BEATS[me]===op?"win":"lose";const ch=opp.firstElementChild;
    if(res==="win"){score++;call.textContent="🎉 소이 이겼다!";sfx.yay();ch.classList.add("fr-flip");if(c.k==="rion")fart();
      await speakAs("frog",`${H[me][1]}! 소이 이겼다! ${WHY[me]}!`,"🎉");if(c.k==="rion")await speakAs("rion","뿡! 리온이가 졌다 멍!","😆");}
    else if(res==="lose"){call.textContent=`😝 ${c.n} 이겼다!`;sfx.boo();ch.classList.add("fr-hopx");await speakAs("frog",`${c.n}가 ${H[op][1]}! ${WHY[op]}. 괜찮아, 한 번 더!`,"😆");}
    else{call.textContent="🤝 비겼다!";tone(600,.2,"triangle",.1);await speakAs("frog",`둘 다 ${H[me][1]}! 비겼다! 한 번 더!`,"😲");}
    oh.classList.remove("show");mh.classList.remove("show");ch.classList.remove("fr-flip","fr-hopx");
    if(score>=5){confetti();sfx.yay();call.textContent=`🏆 ${c.n}에게 다섯 번 이겼어요!`;await speakAs("frog",`우와! ${c.n}한테 다섯 번 이겼어요! 다음 친구가 와요!`,"🤩");score=0;ci++;}
    setOpp();call.textContent="골라 봐요!";busy=false;});
}
// ---------------- 2. origami ----------------
function frRefl(p,a){const [x1,y1,x2,y2]=a;const dx=x2-x1,dy=y2-y1;const L=dx*dx+dy*dy;return p.map(([x,y])=>{const t=((x-x1)*dx+(y-y1)*dy)/L;const fx=x1+t*dx,fy=y1+t*dy;return [2*fx-x,2*fy-y];});}
const FR_ORI=(()=>{
  const D=[[100,10],[190,100],[100,190],[10,100]];
  const dog=(()=>{const F="#e8cfa6",B="#fff6e6";const s1={base:[[[[10,100],[190,100],[100,190]],F]],flap:[[10,100],[100,10],[190,100]],axis:[10,100,190,100],fc:F,bc:B,say:"네모 종이를 반으로 접어서 세모를 만들어요! 위쪽 뾰족한 곳을 눌러 봐요!"};
    const aL=[60,100,43,133],fL=[[10,100],[60,100],[43,133]],aR=[140,100,157,133],fR=[[190,100],[157,133],[140,100]];
    const s2={base:[[[[60,100],[190,100],[100,190],[43,133]],B]],flap:fL,axis:aL,fc:B,bc:F,say:"왼쪽 뾰족한 곳을 아래로 접어서 귀를 만들어요!"};
    const s3={base:[[[[60,100],[140,100],[157,133],[100,190],[43,133]],B],[frRefl(fL,aL),F]],flap:fR,axis:aR,fc:B,bc:F,say:"오른쪽도 아래로 접어서 귀 하나 더!"};
    const s4={base:[[[[60,100],[140,100],[157,133],[122,168],[78,168],[43,133]],B],[frRefl(fL,aL),F],[frRefl(fR,aR),F]],flap:[[78,168],[100,190],[122,168]],axis:[78,168,122,168],fc:B,bc:F,say:"마지막! 아래 뾰족한 곳을 위로 살짝 접어요. 코가 될 거예요!"};
    return {n:"리온이 얼굴",e:"🐶",steps:[s1,s2,s3,s4],face:`<circle cx="82" cy="128" r="7" fill="#2b1f1f"/><circle cx="118" cy="128" r="7" fill="#2b1f1f"/><circle cx="84" cy="125" r="2.5" fill="#fff"/><circle cx="120" cy="125" r="2.5" fill="#fff"/><ellipse cx="100" cy="162" rx="9" ry="6" fill="#2b1f1f"/><path d="M92 170q8 8 16 0" stroke="#2b1f1f" stroke-width="3" fill="none"/><circle cx="70" cy="145" r="7" fill="#ffb3c8" opacity=".7"/><circle cx="130" cy="145" r="7" fill="#ffb3c8" opacity=".7"/>`,
      done:"멍멍! 리온이 얼굴 완성! 진짜 리온이 같아요!"};})();
  const frog=(()=>{const F="#4fbf5a",B="#b8f0b0";const aL=[60,100,43,133],fL=[[10,100],[60,100],[43,133]],aR=[140,100,157,133],fR=[[190,100],[157,133],[140,100]];
    const s1={base:[[[[10,100],[190,100],[100,190]],F]],flap:[[10,100],[100,10],[190,100]],axis:[10,100,190,100],fc:F,bc:B,say:"초록 종이를 반으로 접어서 세모를 만들어요! 위쪽 뾰족한 곳을 눌러요!"};
    const s2={base:[[[[60,100],[190,100],[100,190],[43,133]],B]],flap:fL,axis:aL,fc:B,bc:F,say:"왼쪽 뾰족한 곳을 아래로 접어요. 개구리 앞발이 될 거예요!"};
    const s3={base:[[[[60,100],[140,100],[157,133],[100,190],[43,133]],B],[frRefl(fL,aL),F]],flap:fR,axis:aR,fc:B,bc:F,say:"오른쪽도 아래로 접어서 앞발 하나 더!"};
    const s4={base:[[[[60,100],[140,100],[157,133],[122,168],[78,168],[43,133]],B],[frRefl(fL,aL),F],[frRefl(fR,aR),F]],flap:[[78,168],[100,190],[122,168]],axis:[78,168,122,168],fc:B,bc:F,say:"아래 뾰족한 곳을 위로 접어요. 개구리 혀가 될 거예요!"};
    return {n:"종이 개구리",e:"🐸",steps:[s1,s2,s3,s4],jump:1,face:`<circle cx="70" cy="100" r="20" fill="#4fbf5a" stroke="rgba(0,0,0,.25)"/><circle cx="130" cy="100" r="20" fill="#4fbf5a" stroke="rgba(0,0,0,.25)"/><circle cx="70" cy="98" r="13" fill="#fff"/><circle cx="130" cy="98" r="13" fill="#fff"/><circle cx="72" cy="100" r="6" fill="#1d2a1d"/><circle cx="132" cy="100" r="6" fill="#1d2a1d"/><path d="M82 124q18 12 36 0" stroke="#1d4a1d" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="68" cy="128" r="7" fill="#ff9ab8" opacity=".7"/><circle cx="132" cy="128" r="7" fill="#ff9ab8" opacity=".7"/>`,
      done:"개굴개굴! 종이 개구리 완성! 개구리를 톡 누르면 폴짝 뛰어요!"};})();
  const boat=(()=>{const F="#5cb8f0",B="#c8ecff";const aL=[100,100,40,160],fL=[[40,100],[100,100],[40,160]],aR=[100,100,160,160],fR=[[160,100],[160,160],[100,100]];
    const s1={base:[[[[40,100],[160,100],[160,180],[40,180]],F]],flap:[[40,20],[160,20],[160,100],[40,100]],axis:[40,100,160,100],fc:F,bc:B,say:"파란 종이를 위에서 아래로 반 접어요!"};
    const s2={base:[[[[100,100],[160,100],[160,180],[40,180],[40,160]],B]],flap:fL,axis:aL,fc:B,bc:F,say:"왼쪽 위 모서리를 가운데로 접어요!"};
    const s3={base:[[[[100,100],[160,160],[160,180],[40,180],[40,160]],B],[frRefl(fL,aL),F]],flap:fR,axis:aR,fc:B,bc:F,say:"오른쪽 위 모서리도 가운데로 접어요!"};
    const s4={base:[[[[40,160],[160,160],[100,100]],F],[frRefl(fL,aL),F],[frRefl(fR,aR),F]],flap:[[40,160],[160,160],[160,180],[40,180]],axis:[40,160,160,160],fc:B,bc:F,say:"아래 띠를 위로 접어 올려요! 종이 모자가 돼요!"};
    return {n:"종이배",e:"⛵",steps:[s1,s2,s3,s4],boat:1,face:"",done:"짜잔! 종이 모자를 쫙 펼치면... 종이배 완성! 둥실둥실 바다로 출발!"};})();
  const heart=(()=>{const F="#ff6b9a",B="#ffd0e0";const a1=[55,55,145,55],f1=[[55,55],[100,10],[145,55]],a2=[32,0,32,200],f2=[[10,100],[32,78],[32,122]],a3=[168,0,168,200],f3=[[190,100],[168,122],[168,78]];
    const s1={base:[[[[55,55],[145,55],[190,100],[100,190],[10,100]],F]],flap:f1,axis:a1,fc:F,bc:B,say:"분홍 종이 위쪽 뾰족한 곳을 가운데로 접어요!"};
    const s2={base:[[[[55,55],[145,55],[190,100],[100,190],[32,122],[32,78]],F],[frRefl(f1,a1),B]],flap:f2,axis:a2,fc:F,bc:B,say:"왼쪽 뾰족한 곳을 안으로 살짝 접어요!"};
    const s3={base:[[[[55,55],[145,55],[168,78],[168,122],[100,190],[32,122],[32,78]],F],[frRefl(f1,a1),B],[frRefl(f2,a2),B]],flap:f3,axis:a3,fc:F,bc:B,say:"오른쪽도 안으로 살짝 접어요!"};
    return {n:"하트",e:"💖",steps:[s1,s2,s3],heart:1,face:"",done:"뒤집으면... 짜잔! 하트 완성! 엄마 아빠한테 사랑해요 하고 선물해요!"};})();
  return [frog,dog,boat,heart];
})();
// ---------------- 2b. origami craft studio: more models, scissors & glue ----------------
const ORI_FOLD='stroke="rgba(0,0,0,.22)" stroke-width="1.5" stroke-linejoin="round"';
const ORI_HP=(x,y,s,f,ex="")=>`<path d="M${x} ${y+s}C${x-s*1.7} ${y-s*.1} ${x-s*1.1} ${y-s*1.4} ${x} ${y-s*.45}C${x+s*1.1} ${y-s*1.4} ${x+s*1.7} ${y-s*.1} ${x} ${y+s}Z" fill="${f}" ${ex}/>`;
const ORI_EYES=(y=120,c="#2b1f3a")=>`<ellipse cx="72" cy="${y}" rx="11" ry="14" fill="${c}"/><ellipse cx="128" cy="${y}" rx="11" ry="14" fill="${c}"/><circle cx="76" cy="${y-5}" r="4.5" fill="#fff"/><circle cx="132" cy="${y-5}" r="4.5" fill="#fff"/><circle cx="69" cy="${y+5}" r="2" fill="#fff"/><circle cx="125" cy="${y+5}" r="2" fill="#fff"/>`;
const ORI_CHEEK=`<circle cx="54" cy="142" r="9" fill="#ff8ab0" opacity=".6"/><circle cx="146" cy="142" r="9" fill="#ff8ab0" opacity=".6"/>`;
const ORI_SMILE=(c="#7a2a4a")=>`<path d="M88 150q12 12 24 0" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const ORI_STAR=(x,y,s,f)=>`<path d="M${x} ${y-s}L${x+s*.28} ${y-s*.28}L${x+s} ${y}L${x+s*.28} ${y+s*.28}L${x} ${y+s}L${x-s*.28} ${y+s*.28}L${x-s} ${y}L${x-s*.28} ${y-s*.28}Z" fill="${f}"/>`;
const oriFace=(F,D)=>`<polygon points="30,85 170,85 186,125 100,186 14,125" fill="${F}" ${ORI_FOLD}/><polygon points="30,85 100,85 100,186 14,125" fill="${D}" opacity=".28"/><polyline points="14,125 100,150 186,125" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="1.5"/>`;
const DIANA_ART=`<polygon points="14,125 30,85 10,70 0,118" fill="#9a7cff" ${ORI_FOLD}/><polygon points="186,125 170,85 190,70 200,118" fill="#9a7cff" ${ORI_FOLD}/>${oriFace("#ded2ff","#9a7cff")}<polygon points="30,85 170,85 160,102 128,92 100,104 72,92 40,102" fill="#b49bff" ${ORI_FOLD}/><polygon points="58,86 68,56 84,74 100,40 116,74 132,56 142,86" fill="#ffd54d" stroke="#c49000" stroke-width="2" stroke-linejoin="round"/><polygon points="100,52 111,66 100,82 89,66" fill="#8fe8ff" stroke="#2aa0cc" stroke-width="2"/><circle cx="68" cy="58" r="4" fill="#ff8ac0"/><circle cx="132" cy="58" r="4" fill="#ff8ac0"/>${ORI_EYES(122,"#4a2a8a")}${ORI_CHEEK}${ORI_SMILE("#5a2a8a")}${ORI_STAR(30,40,9,"#fff6a0")}${ORI_STAR(172,36,7,"#fff6a0")}`;
const DRESS_ART=`<circle cx="60" cy="48" r="15" fill="#e4d8ff" ${ORI_FOLD}/><circle cx="140" cy="48" r="15" fill="#e4d8ff" ${ORI_FOLD}/><polygon points="72,36 128,36 134,92 66,92" fill="#c9b6ff" ${ORI_FOLD}/><polygon points="72,36 100,62 128,36" fill="#fff" ${ORI_FOLD}/><polygon points="66,92 134,92 184,182 16,182" fill="#c9b6ff" ${ORI_FOLD}/><polygon points="66,92 100,92 100,182 16,182" fill="#9a7cff" opacity=".25"/><path d="M82 92L54 182M118 92L146 182" stroke="rgba(0,0,0,.14)" stroke-width="2"/><path d="M16 182q14 -12 28 0t28 0t28 0t28 0t28 0t28 0" fill="none" stroke="#fff" stroke-width="4"/><rect x="62" y="86" width="76" height="12" rx="6" fill="#ff8ac0"/><polygon points="100,92 84,82 84,102" fill="#ff5c9a"/><polygon points="100,92 116,82 116,102" fill="#ff5c9a"/><polygon points="100,66 107,74 100,84 93,74" fill="#8fe8ff" stroke="#2aa0cc" stroke-width="1.5"/>`;
const SHOE_ART=`<path d="M22 140Q20 108 52 108L104 116Q134 74 174 104L178 140Z" fill="#c9b6ff" ${ORI_FOLD}/><path d="M22 140Q20 108 52 108L80 112L70 140Z" fill="#9a7cff" opacity=".3"/><polygon points="148,140 174,140 168,184 158,184" fill="#9a7cff" ${ORI_FOLD}/><rect x="20" y="138" width="160" height="9" rx="4" fill="#6a4ac0"/><path d="M80 114Q98 92 116 108" stroke="#6a4ac0" stroke-width="6" fill="none" stroke-linecap="round"/><polygon points="48,112 36,102 36,124" fill="#ff5c9a"/><polygon points="48,112 60,102 60,124" fill="#ff5c9a"/><circle cx="48" cy="113" r="5" fill="#ffd54d"/><polygon points="98,98 104,104 98,112 92,104" fill="#8fe8ff" stroke="#2aa0cc" stroke-width="1.5"/>`;
function oriFaceSteps(F,B,s){const aL=[60,100,43,133],fL=[[10,100],[60,100],[43,133]],aR=[140,100,157,133],fR=[[190,100],[157,133],[140,100]];
  return [{base:[[[[10,100],[190,100],[100,190]],F]],flap:[[10,100],[100,10],[190,100]],axis:[10,100,190,100],fc:F,bc:B,say:s[0]},
    {base:[[[[60,100],[190,100],[100,190],[43,133]],B]],flap:fL,axis:aL,fc:B,bc:F,say:s[1]},
    {base:[[[[60,100],[140,100],[157,133],[100,190],[43,133]],B],[frRefl(fL,aL),F]],flap:fR,axis:aR,fc:B,bc:F,say:s[2]},
    {base:[[[[60,100],[140,100],[157,133],[122,168],[78,168],[43,133]],B],[frRefl(fL,aL),F],[frRefl(fR,aR),F]],flap:[[78,168],[100,190],[122,168]],axis:[78,168,122,168],fc:B,bc:F,say:s[3]}];}
function oriRectSteps(F,B,s){const aL=[100,100,40,160],fL=[[40,100],[100,100],[40,160]],aR=[100,100,160,160],fR=[[160,100],[160,160],[100,100]];
  return [{base:[[[[40,100],[160,100],[160,180],[40,180]],F]],flap:[[40,20],[160,20],[160,100],[40,100]],axis:[40,100,160,100],fc:F,bc:B,say:s[0]},
    {base:[[[[100,100],[160,100],[160,180],[40,180],[40,160]],B]],flap:fL,axis:aL,fc:B,bc:F,say:s[1]},
    {base:[[[[100,100],[160,160],[160,180],[40,180],[40,160]],B],[frRefl(fL,aL),F]],flap:fR,axis:aR,fc:B,bc:F,say:s[2]},
    {base:[[[[40,160],[160,160],[100,100]],F],[frRefl(fL,aL),F],[frRefl(fR,aR),F]],flap:[[40,160],[160,160],[160,180],[40,180]],axis:[40,160,160,160],fc:B,bc:F,say:s[3]}];}
const ORI_NEW=[
  {id:"hachu",n:"하츄핑",e:"💖",F:"#ff9ec4",B:"#ffd0e2",kind:"face",says:["분홍 종이를 반으로 접어 세모를 만들어요! 위쪽 뾰족한 곳을 눌러요!","왼쪽 뾰족한 곳을 접어요. 하츄핑 하트 더듬이가 될 거예요!","오른쪽도 접어서 더듬이 하나 더!","아래 뾰족한 곳을 위로 접어요. 하츄핑 입이 돼요!"],
    art:`<path d="M72 88Q60 60 52 34M128 88Q140 60 148 34" stroke="#ff5c9a" stroke-width="5" fill="none" stroke-linecap="round"/>${ORI_HP(52,30,12,"#ff3d7f",'stroke="#fff" stroke-width="2"')}${ORI_HP(148,30,12,"#ff3d7f",'stroke="#fff" stroke-width="2"')}${oriFace("#ffb6d3","#ff6fa8")}<polygon points="30,85 170,85 162,104 130,92 100,106 70,92 38,104" fill="#ff7fb5" ${ORI_FOLD}/>${ORI_HP(100,98,9,"#ff3d7f")}${ORI_EYES(124,"#7a1a4a")}${ORI_CHEEK}${ORI_SMILE()}`,
    done:"하츄! 하츄핑 완성! 사랑의 하트 더듬이가 반짝반짝! 이제 가위랑 풀로 꾸며 볼까요?"},
  {id:"diana",n:"다이아나핑",e:"💎",F:"#c8b4ff",B:"#e8dfff",kind:"face",says:["보라 종이를 반으로 접어 세모를 만들어요!","왼쪽 뾰족한 곳을 접어요. 다이아나핑 머리카락이 될 거예요!","오른쪽도 접어요!","아래 뾰족한 곳을 위로 접어요. 이제 다이아 왕관을 씌워 줄게요!"],
    art:DIANA_ART,done:"반짝반짝! 다이아나핑 완성! 다이아몬드 왕관이 예뻐요! 가위랑 풀로 더 반짝이게 꾸며요!"},
  {id:"eclipse",n:"이클립스핑",e:"🌙",F:"#5a4ab0",B:"#8d7fe0",kind:"face",says:["밤하늘 색 종이를 반으로 접어 세모를 만들어요!","왼쪽 뾰족한 곳을 접어요. 이클립스핑 날개가 될 거예요!","오른쪽도 접어요!","아래 뾰족한 곳을 위로 접어요. 이제 달님을 달아 줄게요!"],
    art:`<polygon points="14,125 30,85 0,60 2,110" fill="#2e2470" ${ORI_FOLD}/><polygon points="186,125 170,85 200,60 198,110" fill="#2e2470" ${ORI_FOLD}/>${oriFace("#6a5ac8","#2e2470")}<polygon points="30,85 170,85 160,104 130,94 100,108 70,94 40,104" fill="#3e3290" ${ORI_FOLD}/><path d="M100 18a30 30 0 1 0 30 44a24 24 0 1 1 -30 -44z" fill="#ffe066" stroke="#c4a000" stroke-width="2"/>${ORI_STAR(48,44,8,"#fff6a0")}${ORI_STAR(156,48,10,"#fff6a0")}${ORI_STAR(178,22,6,"#fff")}${ORI_EYES(124,"#ffd84d")}<circle cx="72" cy="124" r="6" fill="#2a1a5a"/><circle cx="128" cy="124" r="6" fill="#2a1a5a"/>${ORI_CHEEK}${ORI_SMILE("#fff")}`,
    done:"쉿, 밤이 왔어요! 이클립스핑 완성! 달님이 반짝! 가위랑 풀로 별을 붙여 볼까요?"},
  {id:"jouju",n:"시크릿 쥬쥬",e:"🌟",F:"#ffb3d9",B:"#ffe3f1",kind:"face",says:["분홍 종이를 반으로 접어 세모를 만들어요! 위쪽 뾰족한 곳을 눌러요!","왼쪽 뾰족한 곳을 접어요. 쥬쥬의 긴 머리카락이 될 거예요!","오른쪽도 접어서 머리카락 하나 더!","아래 뾰족한 곳을 위로 접어요. 이제 별 왕관을 씌워 줄게요!"],
    art:`<path d="M30 85Q-6 120 10 196L44 196Q20 150 40 110Z" fill="#c86ad8" ${ORI_FOLD}/><path d="M170 85Q206 120 190 196L156 196Q180 150 160 110Z" fill="#c86ad8" ${ORI_FOLD}/>${oriFace("#ffe6d6","#f0b8a0")}<path d="M28 88Q100 40 172 88L164 112Q140 92 112 100Q100 86 88 100Q60 92 36 112Z" fill="#d97ae8" ${ORI_FOLD}/><polygon points="66,72 74,48 88,62 100,36 112,62 126,48 134,72" fill="#ffd54d" stroke="#c49000" stroke-width="2" stroke-linejoin="round"/>${ORI_STAR(100,58,9,"#ff5cb0")}${ORI_STAR(160,96,10,"#ffe066")}<circle cx="160" cy="96" r="3" fill="#fff"/>${ORI_EYES(126,"#7a2a9a")}<path d="M60 112l-8 -6M140 112l8 -6" stroke="#5a2a6a" stroke-width="3" stroke-linecap="round"/>${ORI_CHEEK}${ORI_SMILE("#c03a7a")}${ORI_STAR(26,40,7,"#fff6a0")}${ORI_STAR(178,30,6,"#fff6a0")}`,
    done:"반짝반짝 별빛 마법! 시크릿 쥬쥬 완성! 긴 머리랑 별 왕관이 예뻐요! 가위랑 풀로 더 꾸며 볼까요?"},
  {id:"bunny",n:"토끼",e:"🐰",F:"#ffffff",B:"#ffe0ea",kind:"face",says:["하얀 종이를 반으로 접어 세모를 만들어요!","왼쪽 뾰족한 곳을 접어요. 토끼 귀가 될 거예요!","오른쪽도 접어서 귀 하나 더!","아래 뾰족한 곳을 위로 접어요. 토끼 입이 돼요!"],
    art:`<polygon points="64,92 44,6 90,84" fill="#fff" ${ORI_FOLD}/><polygon points="66,82 52,28 80,80" fill="#ffc2d6"/><polygon points="136,92 156,6 110,84" fill="#fff" ${ORI_FOLD}/><polygon points="134,82 148,28 120,80" fill="#ffc2d6"/>${oriFace("#ffffff","#d8d0e8")}${ORI_EYES(120)}<path d="M92 138l8 8l8-8z" fill="#ff7aa2"/><path d="M100 146v8M100 154q-8 7-14 1M100 154q8 7 14 1" stroke="#7a4a5a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M62 146h-30M62 154l-28 7M138 146h30M138 154l28 7" stroke="#bbb" stroke-width="2.5" stroke-linecap="round"/>${ORI_CHEEK}`,
    done:"깡총깡총! 토끼 완성! 귀가 쫑긋! 가위랑 풀로 예쁘게 꾸며 줘요!"},
  {id:"dress",n:"다이아나핑 드레스",e:"👗",F:"#c9b6ff",B:"#e8dfff",kind:"rect",says:["보라 종이를 위에서 아래로 반 접어요!","왼쪽 위 모서리를 가운데로 접어요. 드레스 어깨가 돼요!","오른쪽 위 모서리도 접어요!","아래를 접어 올려요. 이제 펼치면 드레스!"],
    art:DRESS_ART,done:"짜잔! 다이아나핑 드레스 완성! 가위로 하트랑 별을 오려서 풀로 붙여 꾸며요!"},
  {id:"shoe",n:"다이아나핑 구두",e:"👠",F:"#c9b6ff",B:"#e8dfff",kind:"rect",says:["보라 종이를 반 접어요!","왼쪽 위 모서리를 접어요. 구두 앞코가 돼요!","오른쪽 위 모서리도 접어요. 뾰족 굽이 돼요!","아래를 접어 올리면... 구두!"],
    art:SHOE_ART,done:"또각또각! 다이아나핑 구두 완성! 리본이랑 보석을 붙여 꾸며요!"},
  {id:"crown",n:"공주 왕관",e:"👑",F:"#ffd54d",B:"#fff0a8",kind:"rect",says:["노란 종이를 반 접어요!","왼쪽 위 모서리를 가운데로 접어요!","오른쪽 위 모서리도 접어요!","아래 띠를 접어 올리면 왕관!"],
    art:`<polygon points="26,154 26,74 62,112 100,52 138,112 174,74 174,154" fill="#ffd54d" ${ORI_FOLD}/><polygon points="26,154 26,74 62,112 100,52 100,154" fill="#e0a800" opacity=".25"/><rect x="22" y="148" width="156" height="22" rx="6" fill="#ffc21a" ${ORI_FOLD}/><circle cx="26" cy="72" r="8" fill="#ff5c9a"/><circle cx="100" cy="48" r="9" fill="#8fe8ff"/><circle cx="174" cy="72" r="8" fill="#ff5c9a"/><polygon points="100,104 112,118 100,134 88,118" fill="#ff3b6a"/><circle cx="56" cy="159" r="5" fill="#fff"/><circle cx="100" cy="159" r="5" fill="#fff"/><circle cx="144" cy="159" r="5" fill="#fff"/>`,
    done:"공주 왕관 완성! 소이 공주님 머리에 쏙! 보석을 더 붙여 볼까요?"}];
ORI_NEW.forEach(m=>m.steps=m.kind==="face"?oriFaceSteps(m.F,m.B,m.says):oriRectSteps(m.F,m.B,m.says));
FR_ORI.forEach((m,i)=>m.id=m.id||["frog","dog","boat","heart"][i]);
const ORI_ALL=[...ORI_NEW,...FR_ORI];
const ORI_CUT=[["하트","M50 88C10 60 5 30 25 18C38 10 48 18 50 30C52 18 62 10 75 18C95 30 90 60 50 88Z"],["별","M50 8L61 38L93 38L67 57L77 88L50 69L23 88L33 57L7 38L39 38Z"],["리본","M50 50L14 22Q6 50 14 78L50 50L86 22Q94 50 86 78Z"],["꽃","M50 22Q62 2 72 24Q96 24 82 46Q98 64 74 68Q70 94 50 78Q30 94 26 68Q2 64 18 46Q4 24 28 24Q38 2 50 22Z"],
  ["다이아","M30 22L70 22L90 42L50 90L10 42Z"],["달","M62 10A40 40 0 1 0 92 72A32 32 0 1 1 62 10Z"],["왕관","M10 80L10 30L30 50L50 16L70 50L90 30L90 80Z"],["동그라미","M50 12A38 38 0 1 1 49.9 12Z"]];
const ORI_COL=[["#ff5c9a","분홍"],["#ffd23f","노랑"],["#5cc8ff","하늘"],["#9b7bff","보라"],["#4fd17a","초록"],["#ff8a3d","주황"],["#ff3b3b","빨강"],["#ffffff","하양"]];
function oriGal(){try{return JSON.parse(localStorage.getItem("soiOriGallery")||"[]");}catch(e){return [];}}
function oriGalSave(it){try{const g=oriGal();g.unshift(it);localStorage.setItem("soiOriGallery",JSON.stringify(g.slice(0,12)));}catch(e){}}
function oriDia(){try{return JSON.parse(localStorage.getItem("soiOriDiana")||"{}");}catch(e){return {};}}
function oriSnip(){tone(2200,.03,"square",.05);tone(1400,.04,"square",.05,.04);}
function frOrigami(){
  mode="frog";clearGame();show(null);field.className="frog";hud("✂️ 종이접기 공작소");
  const gal=oriGal();
  const w=el(`<div class="fr-w fr-ori"><div class="ori-pick"><div class="ori-t">무엇을 접을까요?</div><div class="ori-sec">📐 진짜 종이접기 <small>손가락으로 끌어서 접어요</small></div><div class="ori-grid3">${RO.map((m,i)=>`<button class="fr-pad ori-r" data-i="${i}"><span>${m.e}</span>${m.n}<i>${m.steps.length-1}단계</i></button>`).join("")}</div><div class="ori-sec">🎀 캐릭터 종이접기</div><div class="ori-grid3">${ORI_ALL.map((m,i)=>`<button class="fr-pad ori-m" data-i="${i}"><span>${m.e}</span>${m.n}</button>`).join("")}</div>
    <div class="ori-fin">${gal.length?`<button class="pick ori-galb">🖼 내 작품 전시회 (${gal.length})</button>`:""}<button class="pick ori-diab">💎 다이아나핑 옷 입히기</button></div></div></div>`);field.appendChild(w);frBack(w);
  speakAs("frog","종이접기 공작소에 온 걸 환영해요! 진짜 종이접기도 있어요! 강아지, 고양이, 튤립, 종이비행기, 집! 손가락으로 끌어서 접어요! 그리고 하츄핑, 다이아나핑, 이클립스핑, 시크릿 쥬쥬, 토끼, 다이아나핑 드레스랑 구두도 접을 수 있어요! 다 접으면 가위로 오리고 풀로 붙여서 꾸며요!","😄");
  w.querySelectorAll(".ori-m").forEach(b=>b.onclick=()=>{audio();sfx.ding();fold(ORI_ALL[+b.dataset.i]);});
  w.querySelectorAll(".ori-r").forEach(b=>b.onclick=()=>{audio();sfx.ding();fold(RO[+b.dataset.i]);});
  const gb0=w.querySelector(".ori-galb");if(gb0)gb0.onclick=()=>showGallery();
  w.querySelector(".ori-diab").onclick=()=>showDiana();
  function overlay(inner){const ov=el(`<div class="cut-ov"><div class="cut-box">${inner}</div></div>`);w.appendChild(ov);return ov;}
  function showGallery(){const g=oriGal();const ov=overlay(`<div class="cut-t">🖼 소이의 작품 전시회</div><div class="gal-grid">${g.map((it,i)=>`<button data-i="${i}"><svg viewBox="${it.vb||"0 0 200 200"}">${it.svg}</svg>${it.e} ${it.n}</button>`).join("")}</div><button class="pick cut-x">닫기</button>`);
    speakAs("frog",`우와! 소이가 만든 작품이 ${g.length}개나 있어요! 모두 멋져요!`,"🤩");
    ov.querySelectorAll(".gal-grid button").forEach(b=>b.onclick=()=>{const it=g[+b.dataset.i];b.classList.remove("wig");void b.offsetWidth;b.classList.add("wig");sfx.pop();speakAs("frog",`소이가 만든 ${it.n}! 정말 예뻐요!`,"😍");});
    ov.querySelector(".cut-x").onclick=()=>ov.remove();}
  function showDiana(){const d=oriDia();const shoe=d.shoe||SHOE_ART;
    const ov=overlay(`<div class="cut-t">💎 다이아나핑 옷 입기!</div><svg class="dia-svg ori-dance" viewBox="0 0 200 340"><g transform="translate(0 92)">${d.dress||DRESS_ART}</g><g transform="translate(45 28) scale(.55)">${DIANA_ART}</g><g transform="translate(22 262) scale(.38)">${shoe}</g><g transform="translate(178 262) scale(-.38 .38)">${shoe}</g></svg><div class="ori-say">${d.dress||d.shoe?"소이가 만든 옷이에요!":"드레스랑 구두를 접어서 꾸미면 여기서 입혀 줄 수 있어요!"}</div><button class="pick cut-x">닫기</button>`);
    confetti();sfx.yay();speakAs("frog",d.dress||d.shoe?"다이아나핑이 소이가 만든 드레스랑 구두를 입었어요! 진짜 공주님 같아요! 고마워 소이야!":"다이아나핑 드레스랑 구두를 접어서 꾸며 봐요! 그러면 다이아나핑이 입을 수 있어요!","🤩");
    ov.querySelector(".cut-x").onclick=()=>ov.remove();}
  function fold(M){w.querySelector(".ori-pick").remove();
    const st=el(`<div class="ori-stage"><div class="ori-step"></div><div class="ori-paper"><svg viewBox="0 0 200 200"><g class="g-base"></g><polygon class="g-flap"/><g class="g-face"></g></svg><div class="ori-hand">👆</div></div><div class="ori-say"></div></div>`);w.appendChild(st);
    const svg=st.querySelector("svg"),gb=st.querySelector(".g-base"),gf=st.querySelector(".g-flap"),face=st.querySelector(".g-face"),hand=st.querySelector(".ori-hand"),sayEl=st.querySelector(".ori-say"),paper=st.querySelector(".ori-paper");
    const pts=a=>a.map(p=>p.join(",")).join(" ");let si=0,anim=false;
    function drawStep(){const S=M.steps[si];gb.innerHTML=S.base.map(([p,c])=>`<polygon points="${pts(p)}" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="1.5" stroke-linejoin="round"/>`).join("");
      gf.setAttribute("points",pts(S.flap));gf.setAttribute("fill",S.fc);gf.setAttribute("stroke","rgba(0,0,0,.3)");gf.setAttribute("stroke-width","1.5");gf.classList.add("glow");
      const [x1,y1,x2,y2]=S.axis;gb.insertAdjacentHTML("beforeend",`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7a3fa0" stroke-width="2.5" stroke-dasharray="6 5"/>`);
      const cx=S.flap.reduce((a,p)=>a+p[0],0)/S.flap.length,cy=S.flap.reduce((a,p)=>a+p[1],0)/S.flap.length;hand.style.left=(cx/2)+"%";hand.style.top=(cy/2)+"%";hand.hidden=false;
      st.querySelector(".ori-step").textContent=`${M.e} ${M.n} · ${si+1} / ${M.steps.length}`;sayEl.textContent=S.say;speakAs("frog",S.say,"😄");}
    function doFold(){if(anim||si>=M.steps.length)return;anim=true;hand.hidden=true;gf.classList.remove("glow");const S=M.steps[si];const R=frRefl(S.flap,S.axis);const t0=performance.now();const dur=window.__fast?100:700;
      tone(300,.3,"sine",.06,0,700);
      (function an(now){if(!st.isConnected)return;const k=Math.min(1,(now-t0)/dur);const e=(1-Math.cos(Math.PI*k))/2;gf.setAttribute("points",pts(S.flap.map((p,i)=>[p[0]+(R[i][0]-p[0])*e,p[1]+(R[i][1]-p[1])*e])));if(e>.5)gf.setAttribute("fill",S.bc);
        if(k<1)requestAnimationFrame(an);else{sfx.pop();si++;anim=false;if(si<M.steps.length)drawStep();else finish(R,S);}})(t0);}
    function finish(R,S){paper.onclick=null;gf.remove();gb.querySelectorAll("line").forEach(l=>l.remove());gb.insertAdjacentHTML("beforeend",`<polygon points="${pts(R)}" fill="${S.bc}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>`);
      st.querySelector(".ori-step").textContent=`${M.e} ${M.n} 완성!`;
      if(M.art)gb.innerHTML=M.art;
      if(M.boat)gb.innerHTML=`<path d="M20 120L180 120L150 165L50 165Z" fill="#5cb8f0" stroke="#2a7ab0" stroke-width="3"/><path d="M100 120L100 30L150 110Z" fill="#c8ecff" stroke="#2a7ab0" stroke-width="3"/><path d="M100 30l-30 20l30 10" fill="#ff6b9a"/><path d="M0 172q25 -10 50 0t50 0t50 0t50 0V200H0Z" fill="#8fd8ff"/>`;
      if(M.heart)gb.innerHTML=`<path d="M100 175C30 125 15 85 40 55C62 30 92 40 100 62C108 40 138 30 160 55C185 85 170 125 100 175Z" fill="#ff6b9a" stroke="#d0386a" stroke-width="4"/><path d="M60 70q10 -14 24 -10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
      face.innerHTML=M.face||"";svg.classList.add("ori-done");confetti();sfx.yay();sayEl.textContent=M.done;
      speakAs(M.id==="hachu"?"hachu":"frog",M.done,"🎉").then(()=>{if(st.isConnected&&!decoOn)speakAs("frog","가위를 누르면 종이를 오릴 수 있어요!","✂️");});
      deco();}
    // ---------- decorate: scissors + glue ----------
    let decoOn=false;
    function deco(){decoOn=false;let sel=null,cuts=0,sticks=0,finished=false,ci=0,drag=null;
      const NS="http://www.w3.org/2000/svg";const dg=document.createElementNS(NS,"g");dg.setAttribute("class","g-deco");svg.appendChild(dg);
      const bar=el(`<div class="deco-bar"><button class="deco-t cut">✂️<b>오리기</b></button><div class="deco-tray"><button class="tray-p glit">✨<b>반짝이</b></button></div><button class="deco-t done">🎉<b>다 했어요</b></button></div>`);paper.after(bar);
      const tray=bar.querySelector(".deco-tray");
      const toSvg=e=>{const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());return [q.x,q.y];};const U=(svg.viewBox.baseVal&&svg.viewBox.baseVal.width||200)/200;
      function selectP(b){decoOn=true;tray.querySelectorAll(".tray-p").forEach(z=>z.classList.remove("sel","gluing"));sel=b;b.classList.add("sel");paper.classList.add("glue-ready");
        if(b.classList.contains("glit")){speakAs("frog","반짝이 풀! 반짝이고 싶은 곳을 톡톡 눌러요!","✨");return;}
        b.classList.add("gluing");[0,.18,.36].forEach(t=>tone(520+Math.random()*80,.12,"sine",.05,t,300));
        speakAs("frog","쓱쓱 풀칠! 붙이고 싶은 곳을 톡 눌러요!","🧴");}
      tray.querySelector(".glit").onclick=e=>selectP(e.currentTarget);
      function addTray(i,col){const b=el(`<button class="tray-p" data-i="${i}" data-c="${col}"><svg viewBox="0 0 100 100"><path d="${ORI_CUT[i][1]}" fill="${col}" stroke="rgba(0,0,0,.35)" stroke-width="3"/></svg></button>`);tray.appendChild(b);b.onclick=()=>selectP(b);b.scrollIntoView({inline:"end",block:"nearest"});return b;}
      function setT(g){g.setAttribute("transform",`translate(${g.dataset.x} ${g.dataset.y}) rotate(${g.dataset.r}) scale(${g.dataset.s})`);}
      svg.addEventListener("pointerdown",e=>{if(finished)return;const t=e.target.closest&&e.target.closest(".dp");const [x,y]=toSvg(e);
        if(t){e.preventDefault();drag={g:t,sx:x,sy:y,ox:+t.dataset.x,oy:+t.dataset.y,moved:0};svg.setPointerCapture(e.pointerId);return;}
        if(!sel){bubble(e.clientX,e.clientY-30,"✂️ 먼저 오려요!");speakAs("frog","먼저 가위로 종이를 오려요! 아래 가위를 눌러 봐요!","✂️");return;}
        if(sel.classList.contains("glit")){const cols=["#ffe066","#fff","#ff9ad0","#9ee8ff"];let s="";for(let i=0;i<7;i++){const a=Math.random()*6.28,r=4+Math.random()*16;s+=ORI_STAR(x+Math.cos(a)*r*U,y+Math.sin(a)*r*U,(3+Math.random()*4)*U,cols[i%4]);}
          dg.insertAdjacentHTML("beforeend",`<g class="glit-g">${s}</g>`);sticks++;[0,.07,.14,.21].forEach(t=>tone(1500+Math.random()*900,.08,"sine",.04,t));return;}
        const i=+sel.dataset.i,col=sel.dataset.c,rot=Math.round(Math.random()*30-15);
        dg.insertAdjacentHTML("beforeend",`<g class="dp" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" data-r="${rot}" data-s="${(.4*U).toFixed(3)}"><g class="stick"><path d="${ORI_CUT[i][1]}" transform="translate(-50 -50)" fill="${col}" stroke="rgba(0,0,0,.3)" stroke-width="3"/></g></g>`);
        setT(dg.lastElementChild);sel.remove();sel=null;paper.classList.remove("glue-ready");sticks++;tone(160,.14,"sine",.16,0,80);sfx.pop();bubble(e.clientX,e.clientY-30,"착!");
        if(sticks===1)speakAs("frog","착! 잘 붙었어요! 붙인 걸 끌면 옮길 수 있고, 톡 누르면 커져요!","😄");else speakAs("frog",["착! 예뻐요!","와 잘 붙었다!","착 달라붙었어요!","더 예뻐졌어요!"][sticks%4],"😍");});
      svg.addEventListener("pointermove",e=>{if(!drag)return;const [x,y]=toSvg(e);drag.moved=Math.max(drag.moved,Math.hypot(x-drag.sx,y-drag.sy));drag.g.dataset.x=(drag.ox+x-drag.sx).toFixed(1);drag.g.dataset.y=(drag.oy+y-drag.sy).toFixed(1);setT(drag.g);});
      const endDrag=()=>{if(!drag)return;const g=drag.g;if(drag.moved<4){const S=[.3,.4,.55,.7].map(v=>+(v*U).toFixed(3));let ix=S.findIndex(v=>Math.abs(v-g.dataset.s)<.001);g.dataset.s=S[(ix+1)%S.length];g.dataset.r=(+g.dataset.r+15)%360;setT(g);tone(700,.08,"triangle",.08,0,1100);}drag=null;};
      svg.addEventListener("pointerup",endDrag);svg.addEventListener("pointercancel",endDrag);
      // scissors
      bar.querySelector(".cut").onclick=()=>{decoOn=true;openCut();};
      function openCut(){const ov=overlay("");const box=ov.querySelector(".cut-box");
        function pickScreen(){const col=ORI_COL[ci][0];box.innerHTML=`<div class="cut-t">✂️ 무엇을 오릴까요?</div><div class="cut-colors">${ORI_COL.map((c,i)=>`<button class="cc ${i===ci?"on":""}" data-i="${i}" style="background:${c[0]}"></button>`).join("")}</div><div class="cut-shapes">${ORI_CUT.map((s,i)=>`<button class="cs" data-i="${i}"><svg viewBox="0 0 100 100"><path d="${s[1]}" fill="${col}" stroke="#666" stroke-width="3"/></svg><b>${s[0]}</b></button>`).join("")}</div><button class="pick cut-x">닫기</button>`;
          box.querySelectorAll(".cc").forEach(b=>b.onclick=()=>{ci=+b.dataset.i;sfx.ding();speakAs("frog",`${ORI_COL[ci][1]} 색종이!`,"😄");pickScreen();});
          box.querySelectorAll(".cs").forEach(b=>b.onclick=()=>{sfx.ding();cutStage(+b.dataset.i);});box.querySelector(".cut-x").onclick=()=>ov.remove();}
        function cutStage(si2){const [nm,d]=ORI_CUT[si2];const col=ORI_COL[ci][0];
          box.innerHTML=`<div class="cut-t">✂️ ${nm} 오리기! 점선을 따라 쓱쓱!</div><svg class="cut-svg" viewBox="-10 -10 120 120"><rect class="cut-paper" x="-6" y="-6" width="112" height="112" rx="3" fill="${col}" stroke="rgba(0,0,0,.15)"/><path class="cut-shape" d="${d}" fill="${col}" stroke="rgba(0,0,0,.4)" stroke-width="1.5" opacity="0"/><path class="cut-guide" d="${d}" fill="none" stroke="rgba(0,0,0,.6)" stroke-width="1.4" stroke-dasharray="3 3"/><polyline class="cut-trail" fill="none" stroke="#ff2d6a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points=""/><g class="cut-dots"></g><text class="cut-sc" font-size="15" text-anchor="middle" dominant-baseline="middle">✂️</text></svg><div class="ori-say">빨간 점을 따라 손가락으로 쓱 그어요!</div>`;
          const cs=box.querySelector(".cut-svg"),sh=box.querySelector(".cut-shape"),trail=box.querySelector(".cut-trail"),dots=box.querySelector(".cut-dots"),sc=box.querySelector(".cut-sc");
          const L=sh.getTotalLength(),N=28;const P=[...Array(N+1)].map((_,i)=>{const p=sh.getPointAtLength(L*i/N);return [p.x,p.y];});
          dots.innerHTML=P.slice(1).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" stroke="#ff2d6a" stroke-width="1" class="${i===0?"next":""}"/>`).join("");const C=[...dots.children];
          let k=0,down=false,done=false;
          const place=()=>{const [x,y]=P[k],[nx,ny]=P[Math.min(N,k+1)];sc.setAttribute("transform",`translate(${x} ${y}) rotate(${Math.atan2(ny-y,nx-x)*57.3})`);trail.setAttribute("points",P.slice(0,k+1).map(p=>p.join(",")).join(" "));};place();
          window.__cutPts=()=>{const r=cs.getBoundingClientRect();return P.map(([x,y])=>[r.left+(x+10)/120*r.width,r.top+(y+10)/120*r.height]);};
          const feed=e=>{if(done)return;const r=cs.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*120-10,y=(e.clientY-r.top)/r.height*120-10;let adv=false;
            for(let look=1;look<=3&&k<N;look++){const q=P[k+look];if(q&&Math.hypot(q[0]-x,q[1]-y)<14){for(let j=0;j<look;j++){k++;C[k-1].setAttribute("fill","#ff2d6a");}adv=true;look=0;}}
            if(adv){C.forEach(c=>c.classList.remove("next"));if(C[k])C[k].classList.add("next");oriSnip();place();if(k>=N)complete();}};
          cs.addEventListener("pointerdown",e=>{e.preventDefault();down=true;cs.setPointerCapture(e.pointerId);feed(e);});cs.addEventListener("pointermove",e=>{if(down)feed(e);});
          cs.addEventListener("pointerup",()=>down=false);cs.addEventListener("pointercancel",()=>down=false);
          speakAs("frog",`${nm}를 오려요! 점선을 따라 손가락으로 쓱쓱! 싹둑싹둑!`,"✂️");
          function complete(){done=true;cuts++;dots.remove();trail.remove();sc.remove();box.querySelector(".cut-guide").remove();box.querySelector(".cut-paper").classList.add("fall");sh.setAttribute("opacity","1");sh.classList.add("pop");sfx.yay();
            box.querySelector(".ori-say").textContent=`싹둑싹둑! ${nm} 완성!`;speakAs("frog",`싹둑싹둑! ${nm}를 오렸어요! 이제 풀칠해서 붙여 볼까요?`,"🎉");
            timers.push(setTimeout(()=>{if(!ov.isConnected)return;ov.remove();selectP(addTray(si2,col));},window.__fast?150:1400));}}
        pickScreen();speakAs("frog","무슨 색종이로 무엇을 오릴까요? 하트, 별, 리본, 꽃, 다이아, 달, 왕관, 동그라미!","😄");}
      bar.querySelector(".done").onclick=()=>{finished=true;bar.remove();paper.classList.remove("glue-ready");svg.classList.remove("ori-done");svg.classList.add("ori-dance");confetti();sfx.yay();
        const clone=svg.cloneNode(true);const html=clone.innerHTML;oriGalSave({n:M.n,e:M.e,id:M.id,svg:html,vb:svg.getAttribute("viewBox")});
        if(M.id==="dress"||M.id==="shoe"){try{const d=oriDia();d[M.id]=html;localStorage.setItem("soiOriDiana",JSON.stringify(d));}catch(e){}}
        const msg=sticks?`우와! ${M.n} 너무너무 예뻐요! 가위로 ${cuts}개 오리고, 풀로 ${sticks}번 붙였어요! 전시회에 걸어 둘게요!`:`${M.n} 완성! 전시회에 걸어 둘게요!`;
        sayEl.textContent=msg;speakAs(M.id==="hachu"?"hachu":"frog",msg,"🤩");
        const fin=el(`<div class="ori-fin">${M.id==="dress"||M.id==="shoe"?`<button class="pick f-dia">💎 다이아나핑에게 입히기</button>`:""}<button class="pick f-gal">🖼 전시회</button><button class="pick f-again">📄 다른 거 접기</button></div>`);st.appendChild(fin);
        fin.querySelector(".f-again").onclick=()=>frOrigami();fin.querySelector(".f-gal").onclick=()=>showGallery();const fd=fin.querySelector(".f-dia");if(fd)fd.onclick=()=>showDiana();
        if(M.jump){svg.onclick=()=>{svg.classList.remove("ori-jump");void svg.getBoundingClientRect();svg.classList.add("ori-jump");tone(400,.15,"sine",.12,0,1100);bubble(innerWidth/2,innerHeight/2-120,["폴짝!","개굴!","하늘까지!"][Math.floor(Math.random()*3)]);};}};
    }
    // ---------- real origami runner ----------
    function roRun(){hand.remove();gb.remove();gf.remove();paper.classList.add("ro-desk");
      const NS="http://www.w3.org/2000/svg";svg.insertAdjacentHTML("afterbegin",RO_DEFS);
      const mk=c=>{const g=document.createElementNS(NS,"g");g.setAttribute("class",c);return g;};const gU=mk("ro-under"),gP=mk("ro-paper"),gD=mk("ro-diag");
      svg.insertBefore(gU,face);svg.insertBefore(gP,face);svg.appendChild(gD);
      const stepEl=st.querySelector(".ori-step");const lab=el(`<div class="ro-lab"></div>`);paper.appendChild(lab);
      let F=roStart(M),si=0,busy=false,vb=[0,0,200,200],cur=0,sp=null,drag=null,idle=null,done=false;const fast=()=>window.__fast;
      const fit=fs=>{const b=roBox(fs);const W=Math.max(b[2]-b[0],b[3]-b[1])*1.32+14;return [(b[0]+b[2])/2-W/2,(b[1]+b[3])/2-W/2,W,W];};
      const setVB=v=>{vb=v;svg.setAttribute("viewBox",v.map(n=>n.toFixed(2)).join(" "));};
      const animVB=(to,dur=380)=>{const from=vb.slice(),t0=performance.now();return new Promise(res=>{(function an(n){if(!svg.isConnected)return res();const k=fast()?1:Math.min(1,(n-t0)/dur);const e=(1-Math.cos(Math.PI*k))/2;setVB(from.map((v,i)=>v+(to[i]-v)*e));if(k<1)requestAnimationFrame(an);else res();})(t0);});};
      function paperSnd(d=.3,f=2600,v=.16){const a=audio();if(!a)return;const n=a.createBufferSource();n.buffer=noise();const bp=a.createBiquadFilter(),g=a.createGain();bp.type="bandpass";bp.frequency.value=f;bp.Q.value=.8;const t=a.currentTime;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(bp);bp.connect(g);g.connect(a.destination);n.start(t,Math.random()*.5);n.stop(t+d+.05);}
      const toU=e=>{const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());return [q.x,q.y];};
      const NAME=op=>op.flip?"🔄 뒤집기":op.cr?"↔️ 접었다 펴기":op.v==="m"?"⛰️ 산 접기 (뒤로)":"〰️ 골짜기 접기"+(op.top?" (한 장만)":"");
      const P2=p=>p[0].toFixed(2)+" "+p[1].toFixed(2);
      function diag(op){const W=vb[2],sw=W/105;let s="";
        if(op.f){const [a,b,m]=op.f;const t=roRefl(m,a,b);const B=roBox(F),pad=W*.05;const d=[b[0]-a[0],b[1]-a[1]],Ln=Math.hypot(d[0],d[1]),u=[d[0]/Ln,d[1]/Ln];
          const box=[[B[0]-pad,B[1]-pad],[B[2]+pad,B[1]-pad],[B[2]+pad,B[3]+pad],[B[0]-pad,B[3]+pad]];const seg=roSegPoly([[a[0]-u[0]*W*3,a[1]-u[1]*W*3],[b[0]+u[0]*W*3,b[1]+u[1]*W*3]],box)||[a,b];const mt=op.v==="m";
          s+=`<line x1="${seg[0][0]}" y1="${seg[0][1]}" x2="${seg[1][0]}" y2="${seg[1][1]}" stroke="${mt?"#3a6ad8":"#e0307a"}" stroke-width="${sw}" stroke-dasharray="${mt?`${sw*5} ${sw*2} ${sw*.8} ${sw*2}`:`${sw*4} ${sw*3}`}" stroke-linecap="round"/>`;
          const mx=(m[0]+t[0])/2,my=(m[1]+t[1])/2,dx=t[0]-m[0],dy=t[1]-m[1],c=[mx-dy*.32,my+dx*.32],ang=Math.atan2(t[1]-c[1],t[0]-c[0]),hs=sw*4.5;
          s+=`<path d="M${P2(m)} Q${P2(c)} ${P2(t)}" fill="none" stroke="#ff8a00" stroke-width="${sw*1.3}" ${mt?`stroke-dasharray="${sw*2} ${sw*2}"`:""} stroke-linecap="round"/><polygon points="${P2(t)} ${P2([t[0]-hs*Math.cos(ang-.5),t[1]-hs*Math.sin(ang-.5)])} ${P2([t[0]-hs*Math.cos(ang+.5),t[1]-hs*Math.sin(ang+.5)])}" fill="#ff8a00"/>`;
          s+=`<circle class="ro-hdl" cx="${m[0]}" cy="${m[1]}" r="${W/18}" fill="rgba(255,226,80,.55)" stroke="#ffb000" stroke-width="${sw}"/><text class="ro-hand" x="${m[0]}" y="${m[1]+W*.08}" font-size="${W/9}" text-anchor="middle">👆</text>`;}
        else if(op.flip){const B=roBox(F);s+=`<text class="ro-hand" x="${(B[0]+B[2])/2}" y="${(B[1]+B[3])/2}" font-size="${W/5}" text-anchor="middle" dominant-baseline="middle">🔄</text>`;}
        gD.innerHTML=s;}
      function show(){clearTimeout(idle);const op=M.steps[si];if(op.draw)return drawArt(op);busy=true;
        stepEl.innerHTML=`${M.e} ${M.n} <b>${si+1} / ${M.steps.length}</b>`;lab.textContent=NAME(op);sayEl.textContent=op.say;speakAs("frog",op.say,"😄");
        const after=roStep(F,op);animVB(fit([...F,...after])).then(()=>{busy=false;diag(op);});
        idle=setTimeout(()=>{if(svg.isConnected&&si<M.steps.length&&!M.steps[si].draw)speakAs("frog",M.steps[si].flip?"종이를 톡 눌러서 뒤집어요!":"반짝이는 동그라미를 손가락으로 잡고 화살표 쪽으로 쓱 끌어요!","👆");},9000);timers.push(idle);}
      const frame=e=>{gP.innerHTML=roFrame(F,M.steps[si],e,M.C,M.W,sp);};
      const animTo=(target,dur)=>{const from=cur,t0=performance.now();return new Promise(res=>{(function an(n){if(!svg.isConnected)return res();const k=fast()?1:Math.min(1,(n-t0)/Math.max(60,dur));const e=(1-Math.cos(Math.PI*k))/2;cur=from+(target-from)*e;frame(cur);if(k<1)requestAnimationFrame(an);else res();})(t0);});};
      svg.addEventListener("pointerdown",e=>{if(busy||done||si>=M.steps.length)return;const op=M.steps[si];if(op.draw)return;e.preventDefault();clearTimeout(idle);audio();svg.setPointerCapture(e.pointerId);sp=op.f?roSplit(F,op):null;drag={x:e.clientX,y:e.clientY,moved:0};paperSnd(.12,3200,.08);});
      svg.addEventListener("pointermove",e=>{if(!drag)return;drag.moved=Math.max(drag.moved,Math.hypot(e.clientX-drag.x,e.clientY-drag.y));if(drag.moved<8)return;gD.innerHTML="";const op=M.steps[si];let p;
        if(op.f){const [a,b,m]=op.f;const t=roRefl(m,a,b),q=toU(e),dx=t[0]-m[0],dy=t[1]-m[1];p=((q[0]-m[0])*dx+(q[1]-m[1])*dy)/(dx*dx+dy*dy);}else p=Math.abs(e.clientX-drag.x)/(svg.clientWidth*.55);
        const np=Math.max(0,Math.min(1,p));if(Math.abs(np-cur)>.08)paperSnd(.1,2400+np*1200,.06);cur=np;frame(cur);});
      const up=()=>{if(!drag)return;const mv=drag.moved;drag=null;if(mv<8||cur>.4)finishOp();else{busy=true;animTo(0,250).then(()=>{busy=false;diag(M.steps[si]);});}};
      svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
      async function finishOp(){busy=true;const op=M.steps[si];gD.innerHTML="";paperSnd(.4,2200,.2);await animTo(1,620*(1-cur)+120);
        if(op.cr){await new Promise(r=>timers.push(setTimeout(r,fast()?5:200)));paperSnd(.3,3000,.12);await animTo(0,480);}
        F=roStep(F,op);cur=0;sp=null;gP.innerHTML=roDraw(F,M.C,M.W);
        if(op.f)await press(op);sfx.pop();si++;show();}
      function press(op){const [a,b]=op.f;const B=roBox(F),W=vb[2];const d=[b[0]-a[0],b[1]-a[1]],Ln=Math.hypot(d[0],d[1]),u=[d[0]/Ln,d[1]/Ln];
        const seg=roSegPoly([[a[0]-u[0]*W*3,a[1]-u[1]*W*3],[b[0]+u[0]*W*3,b[1]+u[1]*W*3]],[[B[0],B[1]],[B[2],B[1]],[B[2],B[3]],[B[0],B[3]]])||[a,b];
        gD.innerHTML=`<text x="0" y="0" font-size="${W/8}" text-anchor="middle" dominant-baseline="middle">👉</text>`;const tx=gD.firstChild;const t0=performance.now(),dur=fast()?1:520;
        [0,.13,.26,.39].forEach(t=>tone(90,.06,"sine",.12,t));paperSnd(.5,900,.1);
        return new Promise(res=>{(function an(n){if(!svg.isConnected)return res();const k=Math.min(1,(n-t0)/dur);const p=[seg[0][0]+(seg[1][0]-seg[0][0])*k,seg[0][1]+(seg[1][1]-seg[0][1])*k];tx.setAttribute("x",p[0]);tx.setAttribute("y",p[1]);if(k<1)requestAnimationFrame(an);else{gD.innerHTML="";res();}})(t0);});}
      function drawArt(op){done=true;lab.textContent="🖍️ 그리기";stepEl.innerHTML=`${M.e} ${M.n} <b>그리기</b>`;sayEl.textContent=op.say;speakAs("frog",op.say,"🖍️");
        gU.innerHTML=M.under||"";const extra=M.under?[{p:[[100,236]]}]:[];animVB(fit([...F,...extra]));
        face.innerHTML=M.art||"";face.classList.add("ro-drawin");[0,.15,.3,.45,.6].forEach(t=>tone(300+Math.random()*200,.08,"triangle",.03,t));paperSnd(.6,4000,.05);
        timers.push(setTimeout(()=>{if(!svg.isConnected)return;lab.remove();stepEl.textContent=`${M.e} ${M.n} 완성!`;svg.classList.add("ori-done");confetti();sfx.yay();sayEl.textContent=M.done;
          if(M.fly){svg.classList.add("ro-fly");tone(500,1.2,"sine",.06,0,1400);}
          speakAs("frog",M.done,"🎉").then(()=>{if(st.isConnected&&!decoOn)speakAs("frog","가위를 누르면 종이를 오려서 꾸밀 수 있어요!","✂️");});deco();},fast()?30:1100));}
      setVB(fit(F));gP.innerHTML=roDraw(F,M.C,M.W);show();}
    if(M.real)roRun();else{paper.onclick=()=>{audio();doFold();};drawStep();}}
}

// ---------------- 3. lily pad jump (count to twenty in English) ----------------
function frLily(){
  mode="frog";clearGame();show(null);field.className="frog";hud("🪷 연잎 점프");
  const cv=el(`<canvas class="tomicv"></canvas>`);field.appendChild(cv);const x=cv.getContext("2d");
  const ui=el(`<div class="lily-ui"><span class="t-ac lily-n">🐸 0 / 20</span><span class="t-ac lily-st">⭐ 0</span></div>`);field.appendChild(ui);
  const jb=el(`<button class="t-jump">🐸<b>폴짝!</b></button>`);field.appendChild(jb);frBack(field);
  const big=el(`<div class="lily-big" hidden></div>`);field.appendChild(big);
  let W=innerWidth,H=innerHeight,dpr=1;function fit(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;}fit();
  const N=20,ROW=118;const rows=[];
  for(let r=1;r<=N;r++){const n=r<4?3:2+(r%2);const sp=(36+r*2.2)*(r%2?1:-1);const pads=[];for(let i=0;i<n;i++)pads.push({off:i/n,star:Math.random()<.45});rows.push({sp,pads,shift:Math.random(),size:Math.max(44,64-r*.8)});}
  const frogIm=new Image();frogIm.src=svgURL(FROG_SVG("happy",{crown:1}));const turtle={on:false};
  const F={row:0,x:0,jt:0,from:null,splash:0,ride:null,done:false};let cam=0,t=0,last=performance.now(),stars=0;
  window.__lily={F,rows,padX:(r,i)=>padX(r,i)};
  function padX(r,i){const R=rows[r-1];const span=W+160;return ((R.pads[i].off+R.shift)%1+1)%1*span-80;}
  F.x=W/2;
  speakAs("frog","연잎 점프! 연잎이 다가오면 폴짝 버튼을 눌러요! 폴짝 뛸 때마다 영어로 같이 세어요! 스물까지 가 보자!","😄");
  function jump(){if(F.jt>0||F.splash>0||F.done)return;audio();F.from={row:F.row,x:F.x};F.jt=.001;tone(350,.15,"sine",.12,0,900);}
  jb.onpointerdown=e=>{e.preventDefault();e.stopPropagation();jump();};cv.addEventListener("pointerdown",jump);
  const kd=e=>{if(!cv.isConnected){removeEventListener("keydown",kd);return;}if(e.code==="Space"||e.key==="ArrowUp"){e.preventDefault();jump();}};addEventListener("keydown",kd);
  function land(){const r=F.row+1;const R=rows[r-1];let hit=-1;for(let i=0;i<R.pads.length;i++){if(Math.abs(padX(r,i)-F.x)<R.size*.95){hit=i;break;}}
    if(hit<0){F.splash=1.5;tone(200,.4,"sine",.15,0,80);for(let i=0;i<4;i++)tone(900+Math.random()*600,.05,"sine",.05,i*.06);speakAs("frog","풍덩! 거북이가 구해 줬어요! 다시 해 봐요!","😆");return;}
    F.row=r;F.ride=hit;sfx.pop();const P=R.pads[hit];if(P.star){P.star=false;stars++;tone(1300,.08,"square",.05);}
    big.textContent=`${r}  ${SR_EN[r].toUpperCase()}`;big.hidden=false;big.classList.remove("go");void big.offsetWidth;big.classList.add("go");sayEn(SR_EN[r]);
    if(r===10)setTimeout(()=>speakAs("frog","열! 텐! 반이나 왔어요!","🎉"),900);
    if(r===N)finish();}
  function finish(){F.done=true;jb.hidden=true;confetti();sfx.yay();
    const end=el(`<div class="t-end lily-end"><div class="te-t">🎉 연못 건너기 성공!</div><div class="lily-friends">${frChar(FR_CAST[0],"fr-dance")}${frChar(FR_CAST[1],"fr-dance")}${frChar(FR_CAST[2],"fr-dance")}${frChar(FR_CAST[3],"fr-dance")}</div><div class="te-ac">⭐ 별 ${stars}개 · one부터 twenty까지!</div><div class="me-b"><button class="pick" data-a="again">🔁 또 하기</button><button class="pick" data-a="pond">🐸 개구리 연못</button></div></div>`);field.appendChild(end);
    speakAs("frog","우와! 스물까지 폴짝폴짝! 다 같이 세어 볼까?","🤩").then(async()=>{for(let i=1;i<=20;i+=1){if(!end.isConnected)return;await sayEn(SR_EN[i]);}if(end.isConnected)speakAs("frog","트웬티! 소이 최고!","🎉");});
    end.querySelector('[data-a=again]').onclick=()=>frLily();end.querySelector('[data-a=pond]').onclick=()=>startFrog();}
  function step(dt){t+=dt;for(const R of rows)R.shift+=R.sp*dt/(W+160);
    if(F.row>0&&F.ride!=null&&F.jt===0){F.x=padX(F.row,F.ride);if(F.x<20||F.x>W-20){F.ride=null;F.splash=1.5;speakAs("frog","앗 너무 멀리 갔다! 풍덩!","😆");}}
    if(F.jt>0){F.jt+=dt/.42;if(F.jt>=1){F.jt=0;land();}}
    if(F.splash>0){F.splash-=dt;if(F.splash<=0){F.ride=null;if(F.row===0)F.x=W/2;else{const R=rows[F.row-1];let bi=0,bd=1e9;R.pads.forEach((p,i)=>{const d=Math.abs(padX(F.row,i)-W/2);if(d<bd){bd=d;bi=i;}});F.ride=bi;}}}
    const target=F.row*ROW+(F.jt>0?F.jt*ROW:0);cam+=(target-cam)*Math.min(1,dt*5);
    ui.querySelector(".lily-n").textContent=`🐸 ${F.row} / ${N}`;ui.querySelector(".lily-st").textContent=`⭐ ${stars}`;}
  const sy=r=>H*.78-(r*ROW-cam);
  function draw(){x.setTransform(dpr,0,0,dpr,0,0);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#5cc8e8");g.addColorStop(1,"#3aa0c8");x.fillStyle=g;x.fillRect(0,0,W,H);
    x.strokeStyle="rgba(255,255,255,.25)";x.lineWidth=2;for(let i=0;i<14;i++){const yy=((i*90+t*20+cam*.6)%(H+90))-45;x.beginPath();for(let xx=0;xx<=W;xx+=20)x.lineTo(xx,yy+Math.sin(xx*.03+t*2+i)*5);x.stroke();}
    // banks
    const b0=sy(0);x.fillStyle="#7bd66a";x.fillRect(0,b0-10,W,H);x.font="30px serif";x.textAlign="center";x.textBaseline="middle";["🌷","🌼","🌸"].forEach((f,i)=>x.fillText(f,W*(.15+i*.35),b0+40));
    const bN=sy(N+1);if(bN>-200){x.fillStyle="#7bd66a";x.fillRect(0,-10,W,bN+30);x.font="44px serif";["🐰","🐥","🐶","🎉"].forEach((f,i)=>x.fillText(f,W*(.15+i*.23),bN-10+Math.sin(t*4+i)*6));}
    for(let r=1;r<=N;r++){const y=sy(r);if(y<-80||y>H+80)continue;const R=rows[r-1];
      x.fillStyle="rgba(255,255,255,.85)";x.font="bold 16px Jua,sans-serif";x.textAlign="left";x.fillText(`${r} ${SR_EN[r]}`,8,y-R.size*.55);
      R.pads.forEach((p,i)=>{const px=padX(r,i);x.fillStyle="#3f9a45";x.beginPath();x.ellipse(px,y+5,R.size,R.size*.55,0,0.3,Math.PI*2-0.1);x.lineTo(px,y+5);x.fill();x.fillStyle="#5cc85c";x.beginPath();x.ellipse(px,y,R.size,R.size*.55,0,0.3,Math.PI*2-0.1);x.lineTo(px,y);x.fill();
        if(i===0){x.font="20px serif";x.textAlign="center";x.fillText("🪷",px+R.size*.4,y-R.size*.25);}if(p.star){x.font="24px serif";x.textAlign="center";x.fillText("⭐",px,y-6+Math.sin(t*4+i)*3);}});}
    // frog
    let fx=F.x,fy=sy(F.row),hop=0,sc=1;if(F.jt>0){fy=sy(F.row+F.jt);hop=Math.sin(F.jt*Math.PI)*70;sc=1+Math.sin(F.jt*Math.PI)*.25;}
    if(F.splash>0){const k=F.splash;x.strokeStyle="#fff";x.lineWidth=3;for(let i=0;i<3;i++){x.beginPath();x.ellipse(fx,fy,20+(1.5-k)*40+i*14,8+(1.5-k)*14+i*5,0,0,7);x.stroke();}
      x.font="56px serif";x.textAlign="center";x.fillText("🐢",fx,fy+10-Math.min(1,(1.5-k)*2)*20);if(k<1.1&&frogIm.naturalWidth)x.drawImage(frogIm,fx-28,fy-70,56,49);}
    else if(frogIm.naturalWidth){x.fillStyle="rgba(0,0,0,.15)";x.beginPath();x.ellipse(fx,fy+4,24,7,0,0,7);x.fill();const w2=64*sc,h2=56*sc;x.drawImage(frogIm,fx-w2/2,fy-h2+6-hop,w2,h2);}}
  function frame(now){if(!cv.isConnected)return;const dt=Math.max(0,Math.min(.033,(now-last)/1000));last=now;step(dt);draw();raf=requestAnimationFrame(frame);}raf=requestAnimationFrame(frame);
}
// ---------------- 4. animal friends ----------------
const FR_ANI=[["개구리","🐸","개굴개굴","폴짝폴짝 뛰어요","frog","hop"],["오리","🦆","꽥꽥","뒤뚱뒤뚱 걸어요","duck","waddle"],["토끼","🐰","깡총깡총","귀가 길어요","rabbit","hop"],["병아리","🐥","삐약삐약","노란 털이 보송보송해요","chick","wiggle"],
  ["강아지","🐶","멍멍","꼬리를 살랑살랑 흔들어요","dog","wiggle"],["고양이","🐱","야옹","수염이 있어요","cat","wiggle"],["소","🐮","음매","우유를 줘요","cow","waddle"],["돼지","🐷","꿀꿀","코가 동그래요","pig","waddle"],
  ["양","🐑","메에","털이 몽실몽실해요","sheep","wiggle"],["닭","🐔","꼬끼오","아침에 깨워 줘요","chicken","hop"],["사자","🦁","어흥","갈기가 멋져요","lion","roar"],["코끼리","🐘","뿌우","코가 길어요","elephant","waddle"],["말","🐴","히히힝","따그닥 따그닥 달려요","horse","hop"],["부엉이","🦉","부엉부엉","밤에 눈을 떠요","owl","wiggle"]];
function frAnimals(){
  mode="frog";clearGame();show(null);field.className="frog";hud("🐰 동물 친구들");
  const w=el(`<div class="fr-w fr-ani"><div class="ani-top"><div class="ani-host">${FROG_SVG("happy",{crown:1})}</div><div class="ani-q"></div><button class="gq-say ani-say">🔊</button></div><div class="ani-stage"></div><div class="ani-opts"></div><div class="ani-cnt"></div></div>`);field.appendChild(w);frBack(w);
  let n=0,busy=false,cur=null;const order=srShuffle(FR_ANI);let oi=0;
  function round(){if(!w.isConnected)return;busy=false;const A=order[oi++%order.length];cur=A;const others=srShuffle(FR_ANI.filter(z=>z!==A)).slice(0,2);const opts=srShuffle([A,...others]);
    const kind=n%3;const q=kind===0?`'${A[2]}!' 하고 우는 친구는 누구일까요?`:kind===1?`${A[3]}. 누구일까요?`:`'${A[2]}' 소리 내는 친구를 찾아요!`;
    w.querySelector(".ani-q").textContent=q;w.querySelector(".ani-stage").innerHTML="";w.querySelector(".ani-cnt").textContent=`🐾 ${n}`;
    const box=w.querySelector(".ani-opts");box.innerHTML=opts.map((o,i)=>`<button class="ani-b" data-i="${i}"><span>${o[1]}</span>${o[0]}</button>`).join("");
    const bs=[...box.querySelectorAll(".ani-b")];let tok=0;
    const read=async()=>{const me=++tok;await speakAs("frog",q,"❗");const ORD=["첫 번째","두 번째","세 번째"];for(let i=0;i<3;i++){if(me!==tok||busy)return;bs[i].classList.add("reading");await speakAs("narr",`${ORD[i]}, ${opts[i][0]}!`,"😄");bs[i].classList.remove("reading");}};
    read();w.querySelector(".ani-say").onclick=()=>read();
    bs.forEach((b,i)=>b.onclick=async()=>{if(busy)return;tok++;bs.forEach(z=>z.classList.remove("reading"));const o=opts[i];
      if(o===A){busy=true;n++;b.classList.add("ok");sfx.yay();const st=w.querySelector(".ani-stage");st.innerHTML=`<span class="ani-star ani-${A[5]}">${A[1]}</span>`;
        await speakAs("frog",`${A[0]}! 딩동댕! ${A[0]}는 ${A[2]}!`,"🎉");if(!w.isConnected)return;await sayEn(A[4]);if(!w.isConnected)return;
        await speakAs("frog",`${A[0]}는 영어로 ${A[4]}! 소이도 따라 해 봐요! ${A[2]}!`,"😄");if(!w.isConnected)return;
        if(n%5===0){confetti();await speakAs("frog",`우와! 동물 친구 ${n}마리를 찾았어요! 모두 폴짝폴짝 춤춰요!`,"🤩");st.innerHTML=order.slice(0,6).map(z=>`<span class="ani-star ani-hop">${z[1]}</span>`).join("");await new Promise(r=>timers.push(setTimeout(r,window.__fast?100:2000)));}
        round();}
      else{b.classList.add("no");b.disabled=true;sfx.boo();await speakAs("frog",`${o[0]}는 ${o[2]}! 다른 친구를 찾아봐요!`,"😆");}});}
  speakAs("frog","동물 친구들 놀이! 내가 소리를 내면 누군지 맞혀 봐요!","😄").then(round);
}
