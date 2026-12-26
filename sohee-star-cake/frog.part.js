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
function frOrigami(){
  mode="frog";clearGame();show(null);field.className="frog";hud("📄 종이접기");
  const w=el(`<div class="fr-w fr-ori"><div class="ori-pick"><div class="ori-t">무엇을 접을까요?</div><div class="ori-grid">${FR_ORI.map((m,i)=>`<button class="fr-pad" data-i="${i}"><span>${m.e}</span>${m.n}</button>`).join("")}</div></div></div>`);field.appendChild(w);frBack(w);
  speakAs("frog","종이접기 하자! 종이 개구리, 리온이 얼굴, 종이배, 하트! 무엇을 접을까요?","😄");
  w.querySelectorAll(".ori-pick .fr-pad").forEach(b=>b.onclick=()=>{audio();sfx.ding();fold(FR_ORI[+b.dataset.i]);});
  function fold(M){w.querySelector(".ori-pick").remove();
    const st=el(`<div class="ori-stage"><div class="ori-step"></div><div class="ori-paper"><svg viewBox="0 0 200 200"><g class="g-base"></g><polygon class="g-flap"/><g class="g-face"></g></svg><div class="ori-hand">👆</div></div><div class="ori-say"></div><button class="pick ori-again" hidden>📄 다른 거 접기</button></div>`);w.appendChild(st);
    const svg=st.querySelector("svg"),gb=st.querySelector(".g-base"),gf=st.querySelector(".g-flap"),face=st.querySelector(".g-face"),hand=st.querySelector(".ori-hand"),sayEl=st.querySelector(".ori-say");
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
    function finish(R,S){gb.insertAdjacentHTML("beforeend",`<polygon points="${pts(R)}" fill="${S.bc}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>`);gf.setAttribute("points","");gb.querySelectorAll("line").forEach(l=>l.remove());
      st.querySelector(".ori-step").textContent=`${M.e} ${M.n} 완성!`;
      if(M.boat){gb.innerHTML=`<path d="M20 120L180 120L150 165L50 165Z" fill="#5cb8f0" stroke="#2a7ab0" stroke-width="3"/><path d="M100 120L100 30L150 110Z" fill="#c8ecff" stroke="#2a7ab0" stroke-width="3"/><path d="M100 30l-30 20l30 10" fill="#ff6b9a"/><path d="M0 172q25 -10 50 0t50 0t50 0t50 0V200H0Z" fill="#8fd8ff"/>`;svg.classList.add("ori-float");}
      if(M.heart){gb.innerHTML=`<path d="M100 175C30 125 15 85 40 55C62 30 92 40 100 62C108 40 138 30 160 55C185 85 170 125 100 175Z" fill="#ff6b9a" stroke="#d0386a" stroke-width="4"/><path d="M60 70q10 -14 24 -10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;svg.classList.add("ori-beat");}
      face.innerHTML=M.face;svg.classList.add("ori-done");confetti();sfx.yay();sayEl.textContent=M.done;speakAs("frog",M.done,"🎉");
      if(M.jump){svg.onclick=()=>{svg.classList.remove("ori-jump");void svg.getBoundingClientRect();svg.classList.add("ori-jump");tone(400,.15,"sine",.12,0,1100);bubble(innerWidth/2,innerHeight/2-120,["폴짝!","개굴!","하늘까지!"][Math.floor(Math.random()*3)]);};}
      const ag=st.querySelector(".ori-again");ag.hidden=false;ag.onclick=()=>frOrigami();}
    st.querySelector(".ori-paper").onclick=()=>{audio();doFold();};drawStep();}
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
