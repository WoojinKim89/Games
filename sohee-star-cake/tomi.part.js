// =====================================================================
//  BABY SQUIRREL TOMI: stormy forest jump adventure (auto-run platformer)
//  hold-to-charge jumps, teenieping helpers, monster/dino riddle gates
// =====================================================================
function drawSquirrel(x,px,py,sc,st,t,mom){
  x.save();x.translate(px,py);x.scale(sc,sc);
  const sq=st.squash||0;x.scale(1+sq*.25,1-sq*.25);
  const body=mom?"#a86a3a":"#c47a45",belly="#ffe3c4",dark=mom?"#7a4a22":"#8a5228";
  // tail (big fluffy curl)
  const tw=Math.sin(t*10)*.15+(st.air?-.3:0);
  x.save();x.translate(-14,-22);x.rotate(tw);x.fillStyle=dark;x.beginPath();x.ellipse(-12,-22,16,26,-.4,0,7);x.fill();x.fillStyle=body;x.beginPath();x.ellipse(-12,-24,13,23,-.4,0,7);x.fill();
  x.fillStyle=belly;x.beginPath();x.ellipse(-8,-34,6,10,-.4,0,7);x.fill();x.restore();
  // legs
  const run=st.run?Math.sin(t*22):0;x.fillStyle=dark;
  x.beginPath();x.ellipse(-6+run*5,-3,6,4,0,0,7);x.fill();x.beginPath();x.ellipse(8-run*5,-3,6,4,0,0,7);x.fill();
  // body
  x.fillStyle=body;x.beginPath();x.ellipse(0,-18,15,16,0,0,7);x.fill();x.fillStyle=belly;x.beginPath();x.ellipse(3,-15,9,11,0,0,7);x.fill();
  // acorn backpack
  if(!mom){x.fillStyle="#7a4a22";x.beginPath();x.ellipse(-12,-20,6,7,0,0,7);x.fill();x.fillStyle="#c8964a";x.beginPath();x.arc(-12,-16,5,0,Math.PI);x.fill();}
  else{x.fillStyle="#fff";x.fillRect(-6,-22,16,12);x.fillStyle="#ff9ad5";x.fillRect(-6,-22,16,3);}
  // head
  x.fillStyle=body;x.beginPath();x.arc(6,-38,13,0,7);x.fill();
  x.beginPath();x.moveTo(-2,-46);x.lineTo(-4,-58);x.lineTo(5,-49);x.fill();x.beginPath();x.moveTo(10,-48);x.lineTo(14,-60);x.lineTo(17,-46);x.fill();
  x.fillStyle="#ffb3c8";x.beginPath();x.moveTo(12,-49);x.lineTo(14,-56);x.lineTo(15,-48);x.fill();
  x.fillStyle=belly;x.beginPath();x.ellipse(12,-34,7,6,0,0,7);x.fill();
  const blink=(t%3)<.12;x.fillStyle="#2b1f2b";if(st.hurt){x.font="10px serif";x.fillText("x",8,-38);}else if(blink)x.fillRect(6,-40,6,1.6);else{x.beginPath();x.arc(9,-40,3.2,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(10,-41,1.2,0,7);x.fill();}
  x.fillStyle="#5a2a2a";x.beginPath();x.arc(18,-35,2,0,7);x.fill();
  x.fillStyle="rgba(255,120,150,.5)";x.beginPath();x.arc(4,-33,3,0,7);x.fill();
  if(mom){x.fillStyle="#ff5fa8";x.beginPath();x.arc(2,-50,4,0,7);x.arc(-4,-50,4,0,7);x.fill();}
  x.restore();
}
const RIDDLES=[
  {mon:"monster",n:"보라 괴물",q:"나는 겨울에 하늘에서 내려와요. 하얗고 차가워요. 뭉쳐서 눈사람도 만들어요. 나는 누구일까요?",opts:[["눈","❄️",1],["불","🔥",0],["꽃","🌸",0]],ok:"딩동댕! 정답은 눈이에요!"},
  {mon:"dino",n:"공룡",q:"멍멍 짖고, 꼬리를 살랑살랑 흔들어요. 소이네 집에도 있어요! 나는 누구일까요?",opts:[["고양이","🐱",0],["강아지","🐶",1],["병아리","🐥",0]],ok:"딩동댕! 정답은 강아지! 리온이 같은 강아지예요!"},
  {mon:"cloud",n:"천둥 구름 괴물",q:"비가 오면 쫙 펴고, 비가 그치면 접어요. 머리 위에서 비를 막아 줘요. 무엇일까요?",opts:[["우산","☂️",1],["신발","👟",0],["숟가락","🥄",0]],ok:"딩동댕! 정답은 우산이에요!"}
];
function startTomi(){
  mode="tomi";clearGame();show(null);field.className="tomi";hud("🐿️ 아기다람쥐 또미");
  const cv=el(`<canvas class="tomicv"></canvas>`);field.appendChild(cv);const x=cv.getContext("2d");
  const ui=el(`<div class="tui"><span class="t-ac">🌰 0</span><div class="t-prog"><i></i><b class="t-me">🐿️</b>${["👾","🦖","⛈️","🏠"].map((e,i)=>`<em style="left:${[24,50,76,99][i]}%">${e}</em>`).join("")}</div><span class="t-pw"></span></div>`);field.appendChild(ui);
  const jb=el(`<button class="t-jump">⬆️<b>점프!</b><small>꾹 누르면 높이</small></button>`);field.appendChild(jb);
  let W=innerWidth,H=innerHeight,dpr=1;function fit(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;}fit();addEventListener("resize",fit);
  const GY=()=>H*.78;const pingIm={};["hachu","diana","aurora","eclipse"].forEach(k=>pingIm[k]=rpgImg(k));const dinoIm=Object.assign(new Image(),{src:svgURL(DINO_SVG)});
  // ---------- level ----------
  const plats=[],acorns=[],bolts=[],items=[],gates=[];let X=0;
  const ground=(len)=>{plats.push({x:X,w:len,y:0,g:1});for(let i=60;i<len-40;i+=90)if(Math.random()<.6)acorns.push({x:X+i,y:-40,got:0});X+=len;};
  const gap=(w)=>{X+=w;};
  const branch=(w,h,a=1)=>{plats.push({x:X,w,y:-h});if(a)for(let i=30;i<w-10;i+=50)acorns.push({x:X+i,y:-h-40,got:0});X+=w;};
  const bolt=()=>bolts.push({x:X-120,w:90,state:0,t:0});
  // section A
  ground(520);gap(80);ground(260);gap(95);branch(150,60);gap(80);ground(300);bolt();gap(100);ground(240);branch(120,90);gap(70);branch(130,150);gap(110);ground(380);
  gates.push({x:X-120,r:0,done:0});ground(200);
  // section B
  items.push({x:X+60,y:-60,k:"star"});ground(260);gap(120);branch(140,80);gap(90);ground(220);bolt();gap(150);ground(200);items.push({x:X-120,y:-60,k:"rainbow"});gap(260);ground(260);bolt();gap(110);branch(110,120);gap(90);ground(380);
  gates.push({x:X-120,r:1,done:0});ground(200);
  // section C (darker storm)
  items.push({x:X+60,y:-60,k:"wings"});ground(240);gap(130);branch(100,70);gap(90);branch(100,140);gap(90);branch(100,210);gap(140);ground(240);bolt();gap(170);ground(220);bolt();gap(120);branch(130,100);gap(140);ground(400);
  gates.push({x:X-120,r:2,done:0});ground(220);
  items.push({x:X+40,y:-60,k:"moon"});ground(300);gap(130);branch(120,90);gap(120);ground(260);bolt();gap(150);ground(500);
  const HOME=X-180;const END=X;
  // ---------- state ----------
  const P={x:40,y:0,vy:0,air:false,charge:0,charging:false,jumps:0,squash:0,hurt:0,shield:0,wings:0,lastSafe:40,bubble:0,stop:false,done:false};
  let acc=0,t=0,last=performance.now(),cam=0,flash=0,dark=0,speed=210,combo=0,comboT=0,rainbowOn=false;
  const parts=[],floaters=[],rain=[...Array(90)].map(()=>({x:Math.random()*W,y:Math.random()*H,v:500+Math.random()*300}));
  const say2=(t2,role="narr",emo)=>speakAs(role,t2,emo);window.__tomi={P,gates,plats,HOME};
  say2("아기 다람쥐 또미가 도토리 도시락을 들고 집으로 가요. 그런데 천둥번개가 쳐요! 화면을 누르면 점프! 꾹 누르면 더 높이 점프해요!","narr","❗");
  // ---------- input ----------
  const press=e=>{if(e)e.preventDefault();audio();if(P.stop||P.done||P.bubble>0)return;
    if(!P.air){P.charging=true;P.charge=0;}else if(P.wings>0&&P.jumps<2){P.vy=-680;P.jumps=2;tone(900,.15,"triangle",.12,0,1400);puff(P.x,P.y,"🪽");}};
  const release=()=>{if(!P.charging)return;P.charging=false;if(P.air)return;const c=Math.min(1,P.charge);P.vy=-(470+c*430);P.air=true;P.jumps=1;P.squash=-.6;
    tone(380+c*500,.16,"sine",.13,0,900+c*800);if(c>.75){floaters.push({t:"슈퍼 점프!",x:P.x,y:P.y-90,l:1});}for(let i=0;i<6;i++)parts.push({x:P.x,y:P.y,vx:(Math.random()-.5)*160,vy:-Math.random()*60,l:.4,c:"#c8a878",r:4});};
  cv.addEventListener("pointerdown",press);addEventListener("pointerup",release);cv.addEventListener("pointercancel",release);
  jb.addEventListener("pointerdown",e=>{e.stopPropagation();press(e);});
  const kd=e=>{if(e.code==="Space"||e.key==="ArrowUp"){if(e.type==="keydown"&&!e.repeat)press();if(e.type==="keyup")release();}};addEventListener("keydown",kd);addEventListener("keyup",kd);
  function puff(px,py,e){for(let i=0;i<5;i++)parts.push({x:px,y:py,vx:(Math.random()-.5)*120,vy:-60-Math.random()*80,l:.7,e});}
  function setPw(){ui.querySelector(".t-pw").textContent=(P.shield>0?"⭐":"")+(P.wings>0?"🪽":"")+(rainbowOn?"🌈":"")+(dark<0?"🌙":"");}
  // ---------- riddle gate ----------
  function riddle(g){
    P.stop=true;const R=RIDDLES[g.r];const ov=el(`<div class="t-rid"><div class="tr-mon tr-${R.mon}"></div><div class="tr-box"><div class="tr-n">${R.n}가 길을 막았어요!</div><div class="tr-q">❓ ${R.q} <button class="gq-say">🔊</button></div><div class="gq-o">${R.opts.map(([tt,e],k)=>`<button class="gq-b" data-k="${k}" style="animation-delay:${k*.12}s"><span>${e}</span>${tt}</button>`).join("")}</div></div></div>`);
    field.appendChild(ov);const mon=ov.querySelector(".tr-mon");
    mon.innerHTML=R.mon==="dino"?DINO_SVG:R.mon==="cloud"?`<span class="cloudmon">⛈️<i>😠</i></span>`:`<canvas width="200" height="180"></canvas>`;
    if(R.mon==="monster"){const c=mon.querySelector("canvas").getContext("2d");drawSeaMonster(c,100,90,0,1.6,false);}
    tone(110,.8,"sawtooth",.2,0,60);
    const ORD=["첫 번째","두 번째","세 번째"];let tok=0;
    const readAll=async()=>{const me=++tok;await speakAs(R.mon==="dino"?"owl":"rainbow",`크아앙! 수수께끼를 맞혀야 지나갈 수 있어!`,"😈");if(me!==tok)return;await speakAs("narr",R.q,"❗");
      const bs=[...ov.querySelectorAll(".gq-b")];for(let k=0;k<bs.length;k++){if(me!==tok)return;bs[k].classList.add("reading");await speakAs("narr",`${ORD[k]}, ${R.opts[k][0]}!`,"😄");bs[k].classList.remove("reading");}};
    readAll();ov.querySelector(".gq-say").onclick=e=>{e.stopPropagation();readAll();};
    ov.querySelectorAll(".gq-b").forEach(b=>b.onclick=async()=>{tok++;ov.querySelectorAll(".gq-b").forEach(z=>z.classList.remove("reading"));const [tt,,ok]=R.opts[+b.dataset.k];
      if(ok){b.classList.add("ok");sfx.yay();mon.classList.add("happy");for(let i=0;i<10;i++){const h=el(`<i class="dk-heart">${["💖","⭐","🌰"][i%3]}</i>`);h.style.left=(10+Math.random()*80)+"%";ov.appendChild(h);}
        acc+=5;floaters.push({t:"🌰 +5",x:P.x,y:P.y-80,l:1.2});await speakAs("narr",`${tt}! ${R.ok} ${R.n}가 길을 비켜 줬어요!`,"🎉");
        await speakAs(R.mon==="dino"?"owl":"rainbow","헤헤, 똑똑하구나! 잘 가, 또미야!","😄");ov.classList.add("bye");setTimeout(()=>{ov.remove();g.done=1;P.stop=false;},700);}
      else{b.classList.add("no");sfx.boo();mon.classList.remove("shake");void mon.offsetWidth;mon.classList.add("shake");await speakAs(R.mon==="dino"?"owl":"rainbow",`${tt}? 땡! 크크크, 다시 생각해 봐!`,"😆");b.classList.remove("no");}});
  }
  // ---------- items ----------
  function getItem(it){it.got=1;sfx.yay();
    if(it.k==="star"){P.shield=30;floaters.push({t:"⭐ 다이아나핑 별 방패!",x:P.x,y:P.y-90,l:1.6});say2("다이아나핑이 별 방패를 줬어요! 번개도 막아 줄 거예요!","hachu","✨");}
    if(it.k==="rainbow"){rainbowOn=true;floaters.push({t:"🌈 오로라핑 무지개 다리!",x:P.x,y:P.y-90,l:1.6});say2("오로라핑이 무지개 다리를 놓아 줬어요! 큰 구멍도 건널 수 있어요!","hachu","🌈");}
    if(it.k==="wings"){P.wings=40;floaters.push({t:"🪽 하츄핑 날개! 공중에서 한 번 더 점프!",x:P.x,y:P.y-90,l:1.8});say2("하츄핑이 날개를 줬어요! 공중에서 한 번 더 누르면 또 점프해요!","hachu","💖");}
    if(it.k==="moon"){dark=-1;floaters.push({t:"🌙 이클립스핑 달빛!",x:P.x,y:P.y-90,l:1.6});say2("이클립스핑이 달빛으로 깜깜한 숲을 환하게 비춰 줘요!","hachu","🌙");}
    setPw();}
  // ---------- loop ----------
  function platAt(px){return plats.find(p=>px>=p.x-6&&px<=p.x+p.w+6);}
  function step(dt){
    t+=dt;P.squash*=.85;if(P.hurt>0)P.hurt-=dt;if(P.shield>0)P.shield-=dt;if(P.wings>0)P.wings-=dt;if(comboT>0)comboT-=dt;else combo=0;flash=Math.max(0,flash-dt*3);
    if(P.done)return;
    if(P.bubble>0){P.bubble-=dt;P.y+=(-120-P.y)*dt*2;if(P.bubble<=0){P.x=P.lastSafe;P.y=-80;P.vy=0;P.air=true;}return;}
    if(P.charging){P.charge+=dt/.6;P.squash=Math.min(.45,P.charge*.4);}
    // gates
    const g=gates.find(z=>!z.done&&P.x>=z.x-60&&P.x<z.x);if(g&&!P.stop&&!P.air){riddle(g);}
    if(!P.stop&&!P.charging)P.x+=speed*dt*(P.hurt>0?.4:1);
    // physics
    P.vy+=2300*dt;P.y+=P.vy*dt;
    const pl=platAt(P.x);let floor=pl?pl.y:Infinity;
    if(rainbowOn&&!pl){const nx=plats.find(p=>p.x>P.x);const pv=[...plats].reverse().find(p=>p.x+p.w<P.x);if(nx&&pv&&nx.x-(pv.x+pv.w)>220)floor=Math.min(pv.y,nx.y);}
    if(P.vy>=0&&P.y>=floor&&P.y-P.vy*dt<=floor+8){if(P.air){P.squash=.5;for(let i=0;i<5;i++)parts.push({x:P.x,y:P.y,vx:(Math.random()-.5)*140,vy:-Math.random()*50,l:.35,c:"#d8c098",r:3});tone(180,.06,"sine",.1);}
      P.y=floor;P.vy=0;P.air=false;P.jumps=0;if(pl)P.lastSafe=Math.max(pl.x+10,P.x-40);}
    else if(P.y>floor+10||floor===Infinity)P.air=true;
    if(P.y>260){P.bubble=1.4;acc=Math.max(0,acc-2);tone(600,.4,"sine",.12,0,1200);floaters.push({t:"💖 하츄핑 하트 버블 구조!",x:P.x,y:-160,l:1.6});say2("앗! 떨어졌다! 하츄핑이 하트 비눗방울로 구해 줬어요! 다시 해 봐요!","hachu","💖");}
    // acorns
    for(const a of acorns)if(!a.got&&Math.abs(a.x-P.x)<26&&Math.abs(a.y-(P.y-30))<34){a.got=1;acc++;combo++;comboT=1.2;tone(1200+Math.min(combo,8)*90,.08,"square",.06);if(combo>=4&&combo%2===0)floaters.push({t:`콤보 ${combo}!`,x:P.x,y:P.y-90,l:.9});}
    for(const it of items)if(!it.got&&Math.abs(it.x-P.x)<34&&Math.abs(it.y-(P.y-30))<46)getItem(it);
    // lightning
    for(const b of bolts){if(b.state===0&&b.x-P.x<420&&b.x-P.x>0){b.state=1;b.t=1.3;tone(1400,.1,"square",.06);tone(1400,.1,"square",.06,.2);}
      if(b.state===1){b.t-=dt;if(b.t<=0){b.state=2;b.t=.5;flash=1;tone(60,1.2,"sawtooth",.3,0,30);const a2=audio();const n2=a2.createBufferSource();n2.buffer=noise();const g2=a2.createGain();g2.gain.setValueAtTime(.4,a2.currentTime);g2.gain.exponentialRampToValueAtTime(.001,a2.currentTime+1.2);n2.connect(g2);g2.connect(a2.destination);n2.start();n2.stop(a2.currentTime+1.2);
        if(P.x>b.x-12&&P.x<b.x+b.w+12&&P.y>-70){if(P.shield>0){floaters.push({t:"⭐ 방패로 막았다!",x:P.x,y:P.y-90,l:1.2});tone(900,.2,"triangle",.12);}else{P.hurt=1;acc=Math.max(0,acc-1);floaters.push({t:"앗 찌릿! 💫",x:P.x,y:P.y-90,l:1.2});say2("앗 찌릿찌릿! 번개 조심! 경고 표시가 보이면 점프해서 피해요!","hachu","💦");}}else floaters.push({t:"휴~ 피했다!",x:P.x,y:P.y-90,l:1});}}
      if(b.state===2){b.t-=dt;if(b.t<=0)b.state=3;}}
    if(P.x>END-900&&dark===0)dark=1;
    if(P.x>=HOME&&!P.done)finish();
    cam+=((P.x-W*.3)-cam)*Math.min(1,dt*6);
    for(const r of rain){r.y+=r.v*dt;r.x-=120*dt;if(r.y>H){r.y=-10;r.x=Math.random()*W*1.2;}}
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=400*dt;if(q.l<=0)parts.splice(i,1);}
    for(let i=floaters.length-1;i>=0;i--){floaters[i].l-=dt;if(floaters[i].l<=0)floaters.splice(i,1);}
    ui.querySelector(".t-ac").textContent=`🌰 ${acc}`;const pr=Math.min(1,P.x/HOME);ui.querySelector(".t-prog i").style.width=pr*100+"%";ui.querySelector(".t-me").style.left=pr*100+"%";setPw();
  }
  function finish(){P.done=true;jb.hidden=true;sfx.yay();confetti();
    const end=el(`<div class="t-end"><div class="te-t">🏠 또미가 집에 도착했어요! 🎉</div><canvas width="360" height="180"></canvas>
      <div class="te-p">${Object.values(pingIm).map(i=>`<img src="${i.src}">`).join("")}</div><div class="te-ac">🌰 도토리 ${acc}개로 다 같이 도토리 소풍!</div>
      <div class="me-b"><button class="pick" data-a="again">🔁 다시 하기</button><button class="pick" data-a="menu">📋 놀이 목록</button></div></div>`);field.appendChild(end);
    const c=end.querySelector("canvas").getContext("2d");let tt=0;(function an(){if(!end.isConnected)return;tt+=.03;c.clearRect(0,0,360,180);drawSquirrel(c,120,165,2,{run:1},tt,true);drawSquirrel(c,230,165-Math.abs(Math.sin(tt*6))*20,1.6,{air:1},tt);requestAnimationFrame(an);})();
    speakAs("mom","또미야! 비바람 속에서 무사히 왔구나! 티니핑 친구들도 고마워!","😭").then(()=>speakAs("narr",`또미는 도토리를 ${acc}개나 모았어요! 엄마랑 친구들이랑 맛있는 도토리 소풍을 했답니다. 천둥번개가 쳐도 침착하게, 친구들과 힘을 모으면 무섭지 않아요!`,"🎉"));
    end.querySelector('[data-a=again]').onclick=()=>startTomi();end.querySelector('[data-a=menu]').onclick=()=>{clearGame();show("#menu");};}
  // ---------- draw ----------
  function draw(){
    x.setTransform(dpr,0,0,dpr,0,0);const gy=GY();
    const g=x.createLinearGradient(0,0,0,H);const storm=dark>0?.45:0;g.addColorStop(0,dark>0?"#1a1838":"#3a4a6a");g.addColorStop(.6,dark>0?"#2a2a50":"#5a6a8a");g.addColorStop(1,"#4a5a6a");x.fillStyle=g;x.fillRect(0,0,W,H);
    // clouds & mountains parallax
    x.fillStyle="rgba(40,50,70,.8)";for(let i=0;i<8;i++){const cx=((i*260-cam*.1)%(W+400)+W+400)%(W+400)-200;x.beginPath();x.ellipse(cx,60+(i%3)*24,120,40,0,0,7);x.fill();}
    x.fillStyle="#3a4a5a";x.beginPath();x.moveTo(0,gy);for(let i=0;i<=12;i++){const mx=i*W/12;x.lineTo(mx,gy-120-Math.sin(i*1.7+cam*.002)*60);}x.lineTo(W,gy);x.fill();
    x.fillStyle="#2f4a3a";for(let i=0;i<14;i++){const tx=((i*170-cam*.4)%(W+300)+W+300)%(W+300)-150;x.beginPath();x.moveTo(tx,gy);x.lineTo(tx+40,gy-180-(i%3)*40);x.lineTo(tx+80,gy);x.fill();}
    x.save();x.translate(-cam,gy);
    // rainbow bridges
    if(rainbowOn){for(let i=1;i<plats.length;i++){const a=plats[i-1],b=plats[i];const gw2=b.x-(a.x+a.w);if(gw2>220){const cols=["#ff6b8b","#ffb04d","#ffe066","#7fe08a","#6cc8f5","#b48cf0"];cols.forEach((c,k)=>{x.strokeStyle=c;x.lineWidth=5;x.beginPath();x.moveTo(a.x+a.w,Math.min(a.y,b.y)+k*5-12);x.quadraticCurveTo(a.x+a.w+gw2/2,Math.min(a.y,b.y)-60+k*5,b.x,Math.min(a.y,b.y)+k*5-12);x.stroke();});}}}
    // platforms
    for(const p of plats){if(p.x+p.w<cam-50||p.x>cam+W+50)continue;
      if(p.g){x.fillStyle="#6a4a2a";x.fillRect(p.x,p.y,p.w,H);x.fillStyle="#5fae4a";x.beginPath();x.roundRect(p.x-4,p.y-6,p.w+8,16,8);x.fill();x.fillStyle="#7fd06a";for(let i=p.x;i<p.x+p.w;i+=14){x.beginPath();x.moveTo(i,p.y-4);x.lineTo(i+4,p.y-12);x.lineTo(i+8,p.y-4);x.fill();}}
      else{x.fillStyle="#5a3a22";x.fillRect(p.x+p.w/2-10,p.y,20,-p.y+H);x.fillStyle="#8a5a35";x.beginPath();x.roundRect(p.x,p.y-8,p.w,18,9);x.fill();x.strokeStyle="#6a4228";x.lineWidth=2;x.stroke();
        x.fillStyle="#3f8a45";for(const k of[0,1,2]){x.beginPath();x.arc(p.x+p.w*(.2+k*.3),p.y-14,12,0,7);x.fill();}}}
    // bolts warnings & strikes
    for(const b of bolts){if(b.state===1){x.fillStyle=`rgba(255,230,80,${.25+.25*Math.sin(t*20)})`;x.fillRect(b.x,-300,b.w,320);x.font="30px serif";x.textAlign="center";x.fillText("⚠️",b.x+b.w/2,-120);}
      if(b.state===2){x.strokeStyle="#fff9a0";x.lineWidth=8;x.shadowColor="#fff";x.shadowBlur=20;x.beginPath();let bx=b.x+b.w/2,by=-gy;x.moveTo(bx,by);while(by<0){by+=40;bx+=(Math.random()-.5)*50;x.lineTo(bx,by);}x.stroke();x.shadowBlur=0;}}
    // acorns, items
    x.textAlign="center";x.textBaseline="middle";
    for(const a of acorns)if(!a.got&&a.x>cam-40&&a.x<cam+W+40){x.font="24px serif";x.fillText("🌰",a.x,a.y+Math.sin(t*4+a.x)*4);}
    for(const it of items)if(!it.got){x.font="44px serif";const e={star:"⭐",rainbow:"🌈",wings:"🪽",moon:"🌙"}[it.k];x.fillText(e,it.x,it.y+Math.sin(t*3)*6);const k={star:"diana",rainbow:"aurora",wings:"hachu",moon:"eclipse"}[it.k];const im=pingIm[k];if(im.complete){const h=46,w=h*im.naturalWidth/im.naturalHeight;x.drawImage(im,it.x-w/2,it.y-90+Math.sin(t*3)*6,w,h);}}
    // gate monsters waiting
    for(const g2 of gates)if(!g2.done){const gx=g2.x+20;const R=RIDDLES[g2.r];if(R.mon==="dino"&&dinoIm.complete)x.drawImage(dinoIm,gx-60,-110,170,102);else if(R.mon==="cloud"){x.font="80px serif";x.fillText("⛈️",gx,-80+Math.sin(t*3)*6);}else drawSeaMonster(x,gx,-50,t,1,false);
      x.font="22px serif";x.fillText("❓",gx,-140+Math.sin(t*5)*5);}
    // home tree
    x.fillStyle="#6a4a2a";x.fillRect(HOME+40,-260,70,260);x.fillStyle="#3f8a45";x.beginPath();x.arc(HOME+75,-280,110,0,7);x.fill();x.fillStyle="#2a1a10";x.beginPath();x.ellipse(HOME+75,-150,18,24,0,0,7);x.fill();x.font="26px serif";x.fillText("🏠",HOME+75,-200);
    drawSquirrel(x,HOME+120,0,1.2,{},t,true);
    // tomi
    if(P.bubble>0){x.fillStyle="rgba(255,150,200,.35)";x.strokeStyle="#ff7ab8";x.lineWidth=3;x.beginPath();x.arc(P.x,P.y-30,44,0,7);x.fill();x.stroke();x.font="20px serif";x.fillText("💖",P.x+30,P.y-70);}
    if(P.charging){x.strokeStyle=`rgba(255,220,80,${.5+.4*Math.sin(t*30)})`;x.lineWidth=5;x.beginPath();x.arc(P.x,P.y-24,34,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,P.charge));x.stroke();}
    if(P.shield>0){x.strokeStyle="rgba(255,240,120,.7)";x.lineWidth=3;x.beginPath();x.arc(P.x,P.y-26,36,0,7);x.stroke();}
    if(P.wings>0&&P.air){x.font="26px serif";x.fillText("🪽",P.x-20,P.y-36+Math.sin(t*30)*4);}
    if(!(P.hurt>0&&Math.floor(t*12)%2))drawSquirrel(x,P.x,P.y,1.3,{run:!P.air&&!P.stop,air:P.air,squash:P.squash,hurt:P.hurt>0},t);
    for(const q of parts){x.globalAlpha=Math.min(1,q.l*2);if(q.e){x.font="18px serif";x.fillText(q.e,q.x,q.y);}else{x.fillStyle=q.c;x.beginPath();x.arc(q.x,q.y,q.r,0,7);x.fill();}}x.globalAlpha=1;
    for(const f of floaters){x.globalAlpha=Math.min(1,f.l);x.font="bold 18px Jua,sans-serif";x.lineWidth=4;x.strokeStyle="#2b1f40";x.fillStyle="#ffe066";x.strokeText(f.t,f.x,f.y-(1.6-f.l)*30);x.fillText(f.t,f.x,f.y-(1.6-f.l)*30);}x.globalAlpha=1;
    x.restore();
    // rain
    x.strokeStyle="rgba(200,220,255,.5)";x.lineWidth=1.5;for(const r of rain){x.beginPath();x.moveTo(r.x,r.y);x.lineTo(r.x-6,r.y+16);x.stroke();}
    // darkness with moon light
    if(dark>0){x.fillStyle="rgba(5,5,20,.55)";x.fillRect(0,0,W,H);}
    if(dark<0){const sx=P.x-cam,sy=gy+P.y-30;const lg=x.createRadialGradient(sx,sy,40,sx,sy,W*.7);lg.addColorStop(0,"rgba(255,250,200,.18)");lg.addColorStop(1,"rgba(0,0,30,.3)");x.fillStyle=lg;x.fillRect(0,0,W,H);}
    if(flash>0){x.fillStyle=`rgba(255,255,255,${flash*.7})`;x.fillRect(0,0,W,H);}
    if(combo>=3){x.font="bold 20px Jua,sans-serif";x.fillStyle="#ffe066";x.textAlign="right";x.fillText(`🌰 콤보 ${combo}`,W-14,150);}
  }
  function frame(now){const dt=Math.min(.04,(now-last)/1000);last=now;step(dt);draw();raf=requestAnimationFrame(frame);}
  raf=requestAnimationFrame(frame);
}
