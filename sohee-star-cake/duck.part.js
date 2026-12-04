// =====================================================================
//  DUCK NOSEBLEED → EARTHQUAKE → FAIRY & HEARTS FLY EVERYONE HOME
// =====================================================================
const DUCK_SVG=(bleed)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="186" rx="70" ry="10" fill="rgba(0,0,0,.15)"/>
  <path d="M40 120Q30 170 100 176Q170 172 166 128Q160 96 120 100Q90 104 70 96Q44 92 40 120Z" fill="#ffd84d" stroke="#e0a800" stroke-width="3"/>
  <path d="M60 128Q90 150 120 132" stroke="#f0b800" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M150 112Q176 96 172 126Q166 132 156 126Z" fill="#ffd84d" stroke="#e0a800" stroke-width="3"/>
  <circle cx="92" cy="66" r="42" fill="#ffd84d" stroke="#e0a800" stroke-width="3"/>
  <path d="M58 50q-6 -26 14 -30q-2 14 6 18" fill="#ffd84d" stroke="#e0a800" stroke-width="3"/>
  <circle cx="78" cy="58" r="8" fill="#2b1f2b"/><circle cx="81" cy="55" r="3" fill="#fff"/>
  <circle cx="108" cy="58" r="8" fill="#2b1f2b"/><circle cx="111" cy="55" r="3" fill="#fff"/>
  <ellipse cx="70" cy="78" rx="9" ry="5" fill="#ff9ab0" opacity=".6"/><ellipse cx="118" cy="78" rx="9" ry="5" fill="#ff9ab0" opacity=".6"/>
  <path d="M84 76Q100 68 130 78Q136 86 128 92Q104 98 86 90Q80 84 84 76Z" fill="#ff9a3d" stroke="#d96a00" stroke-width="3"/>
  <ellipse cx="118" cy="80" rx="2.5" ry="1.8" fill="#9a4a00"/>
  ${bleed?`<g class="drip"><path d="M120 84q-3 8 0 12q3 -4 0 -12z" fill="#e0303a"/><circle cx="120" cy="100" r="3" fill="#e0303a"/></g>`:""}
  <path d="M74 176l-8 12h20zM120 176l-8 12h20z" fill="#ff9a3d"/>
</svg>`;
const svgURL=s=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
function startDuck(){
  mode="duck";clearGame();show(null);field.className="duck";hud("🦆 오리 코피 대소동");
  const st=el(`<div class="dk"><div class="dk-scene"></div><div class="dk-cap"></div><div class="dk-act"></div></div>`);field.appendChild(st);
  const scene=st.querySelector(".dk-scene"),cap=st.querySelector(".dk-cap"),act=st.querySelector(".dk-act");
  const SOI=kidPNG(who==="jun"?"jun":"sohee");
  const narr=(t,after)=>{cap.textContent=t;speakSeq([[t,"ko"]]);if(after)timers.push(setTimeout(after,Math.max(2200,t.length*150)));};
  const btns=list=>{act.innerHTML="";list.forEach(([lab,fn,cls])=>{const b=el(`<button class="pick ${cls||""}">${lab}</button>`);b.onclick=()=>{sfx.pop();fn(b);};act.appendChild(b);});};
  // ---------- scene 1: nosebleed first aid ----------
  function s1(){
    scene.className="dk-scene pond";
    scene.innerHTML=`<div class="pond-water"></div><img class="dk-duck tilt0" src="${svgURL(DUCK_SVG(true))}"><img class="dk-cind" src="${IMG.cinderella}"><img class="dk-soi" src="${SOI}"><div class="dk-hand"></div><div class="dk-ring" hidden><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#fff" stroke-width="10" opacity=".4"/><circle class="rg" cx="50" cy="50" r="44" fill="none" stroke="#ff5fa8" stroke-width="10" stroke-dasharray="276" stroke-dashoffset="276" transform="rotate(-90 50 50)"/></svg><b>0</b></div>`;
    const duck=scene.querySelector(".dk-duck");
    narr("연못가에서 놀던 오리가 꽥! 코피가 났어요! 신데렐라 언니가 달려왔어요. 오리야, 어떻게 해야 할까?",()=>{
      narr("코피가 나면 고개를 어느 쪽으로 해야 할까요?");
      btns([["⬇️ 고개를 앞으로 숙여요",()=>{duck.className="dk-duck tiltF";tone(880,.2,"triangle",.12);narr("딩동댕! 고개를 앞으로 살짝 숙여야 해요. 이제 코를 꼭 잡아 줘요!",pinch);act.innerHTML="";}],
            ["⬆️ 고개를 뒤로 젖혀요",(b)=>{duck.className="dk-duck tiltB";sfx.boo();b.disabled=true;narr("앗, 뒤로 젖히면 피가 목으로 넘어가요! 앞으로 숙여 볼까요?");setTimeout(()=>duck.className="dk-duck tilt0",1200);}]]);});
    function pinch(){
      const ring=scene.querySelector(".dk-ring"),rg=ring.querySelector(".rg"),num=ring.querySelector("b"),hand=scene.querySelector(".dk-hand");
      narr("오리 부리 위의 반짝이는 곳을 손가락으로 꾹 누르고 있어요! 신데렐라 언니가 코를 막아 줘요.");
      ring.hidden=false;let held=false,prog=0,cnt=0;const KO=["하나","둘","셋","넷","다섯"];
      const down=e=>{e.preventDefault();held=true;hand.classList.add("on");};const up=()=>{held=false;hand.classList.remove("on");};
      ring.addEventListener("pointerdown",down);addEventListener("pointerup",up);ring.addEventListener("pointerleave",up);
      const iv=setInterval(()=>{if(!field.contains(ring)){clearInterval(iv);return;}if(held){prog+=.05;const c=Math.floor(prog);if(c>cnt&&c<=5){cnt=c;num.textContent=c;speakSeq([[KO[c-1],"ko"]]);tone(500+c*80,.12,"triangle",.12);}
          rg.style.strokeDashoffset=276*(1-Math.min(1,prog/5));if(prog>=5){clearInterval(iv);ring.hidden=true;hand.classList.remove("on");removeEventListener("pointerup",up);done();}}},50);
      timers.push(iv);
    }
    function done(){scene.querySelector(".dk-duck").src=svgURL(DUCK_SVG(false));scene.querySelector(".dk-duck").className="dk-duck happy";sfx.yay();
      for(let i=0;i<6;i++){const h=el(`<i class="dk-heart">💖</i>`);h.style.left=(30+Math.random()*40)+"%";h.style.animationDelay=i*.15+"s";scene.appendChild(h);setTimeout(()=>h.remove(),2200);}
      narr("코피가 멈췄어요! 꽥꽥! 고마워요 신데렐라 언니! 잘했어요. 코피가 나면 앞으로 숙이고, 코를 꼭 잡아요.",()=>btns([["다음 ▶",s2]]));}
  }
  // ---------- scene 2: earthquake! run to the amusement park ----------
  function s2(){
    act.innerHTML="";scene.className="dk-scene pond quake";scene.querySelectorAll(".dk-hand,.dk-ring").forEach(e=>e.remove());
    const a=audio();const n=a.createBufferSource();n.buffer=noise();n.loop=true;const f=a.createBiquadFilter(),g=a.createGain();f.type="lowpass";f.frequency.value=110;g.gain.value=.45;n.connect(f);f.connect(g);g.connect(a.destination);n.start();n.stop(a.currentTime+2.6);
    narr("그런데 그때! 우르르 쾅쾅! 갑자기 지진이 났어요! 머리를 보호해요!");
    btns([["🙆 머리 보호!",()=>{scene.classList.add("protect");tone(880,.15,"triangle",.12);narr("잘했어요! 흔들림이 멈추면 넓은 놀이공원 광장으로 달려가요!",()=>{scene.classList.remove("quake","protect");runner();});act.innerHTML="";},"big"]]);
  }
  function runner(){
    scene.className="dk-scene run";scene.innerHTML="";act.innerHTML="";
    const cv=el(`<canvas class="dk-cv"></canvas>`);scene.appendChild(cv);const x=cv.getContext("2d");
    let W=scene.clientWidth,H=scene.clientHeight,dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;
    const duckIm=Object.assign(new Image(),{src:svgURL(DUCK_SVG(false))}),cIm=Object.assign(new Image(),{src:IMG.cinderella}),sIm=Object.assign(new Image(),{src:SOI});
    const ground=H*.78;let t=0,last=performance.now(),dist=0,vy=0,y=0,cracks=[],next=1.2,passed=0,done=false,stumble=0;const NEED=5;
    narr("화면을 누르면 폴짝! 갈라진 땅을 뛰어넘어요!");
    const jump=()=>{if(y===0&&!done){vy=-560;tone(600,.1,"sine",.1,0,900);}};cv.addEventListener("pointerdown",jump);
    btns([["⬆️ 폴짝!",jump,"big"]]);
    function fr(now){if(!field.contains(cv))return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
      const sp=stumble>0?120:230;dist+=sp*dt;stumble=Math.max(0,stumble-dt);
      vy+=1500*dt;y=Math.min(0,y+vy*dt);if(y===0)vy=0;
      next-=dt;if(next<=0&&passed+cracks.length<NEED){cracks.push({x:W+40,hit:false});next=1.4+Math.random()*.8;}
      cracks.forEach(c=>{c.x-=sp*dt;if(!c.hit&&c.x<W*.3+30&&c.x>W*.3-30){if(y>-20){c.hit=true;stumble=.7;sfx.boo();}}});
      const before=cracks.length;cracks=cracks.filter(c=>c.x>-60);passed+=before-cracks.length;
      // draw
      x.setTransform(dpr,0,0,dpr,0,0);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#bfe8ff");g.addColorStop(1,"#fff3e0");x.fillStyle=g;x.fillRect(0,0,W,H);
      x.font="40px serif";x.textAlign="center";x.textBaseline="bottom";for(let i=0;i<6;i++){const xx=((i*170-dist*.4)%1020+1020)%1020-60;x.fillText(["🌳","🏠","🌳","🏢","🌳","🌼"][i],xx,ground);}
      x.fillStyle="#e9cfa2";x.fillRect(0,ground,W,H-ground);x.fillStyle="#d9b98a";for(let i=0;i<20;i++){const xx=((i*60-dist)%1200+1200)%1200-60;x.fillRect(xx,ground+10,30,4);}
      cracks.forEach(c=>{x.fillStyle="#4a2f1a";x.beginPath();x.moveTo(c.x-26,ground);for(let k=0;k<=6;k++)x.lineTo(c.x-26+k*9,ground+(k%2?18:4));x.lineTo(c.x+26,ground);x.fill();});
      const gateX=W+(NEED-passed-cracks.length)*300-((dist*0)%1);if(passed>=NEED){x.font="90px serif";x.fillText("🎡",W*.82,ground);x.fillText("🏰",W*.6,ground);}
      const bob=Math.abs(Math.sin(t*14))*-5;const by=ground+y;
      if(cIm.complete)x.drawImage(cIm,W*.3-110,by-96+bob,60,90);if(sIm.complete)x.drawImage(sIm,W*.3-56,by-80+bob,60,70);if(duckIm.complete)x.drawImage(duckIm,W*.3,by-64+bob,64,64);
      if(stumble>0){x.font="22px serif";x.fillText("💫",W*.3+32,by-62);}
      x.textBaseline="middle";x.fillStyle="#7a3fa0";x.font="bold 18px Jua,sans-serif";x.fillText(`🏰 놀이공원까지 ${Math.max(0,NEED-passed)}`,W/2,40);
      if(passed>=NEED&&!done){done=true;act.innerHTML="";narr("놀이공원 광장에 도착했어요! 넓은 곳이라 안전해요!",s3);}
      raf=requestAnimationFrame(fr);}
    raf=requestAnimationFrame(fr);
  }
  // ---------- scene 3: fairy & hearts ----------
  function s3(){
    cancelAnimationFrame(raf);scene.className="dk-scene park";act.innerHTML="";
    scene.innerHTML=`<div class="park-castle">🏰</div><div class="park-wheel">🎡</div><div class="fairy">🧚‍♀️<i>✨</i></div>
      <div class="dk-group"><img src="${IMG.cinderella}"><img src="${SOI}"><img src="${svgURL(DUCK_SVG(false))}"></div><div class="hcount">💖 0 / 10</div><div class="bigheart"><i></i></div>`;
    narr("그때 반짝반짝! 하늘에서 요정이 나타났어요! 요정이 하트를 뿌려요. 하트를 10개 모으면 집으로 데려다 준대요!");
    let got=0;const spawn=()=>{if(got>=10||!field.contains(scene))return;const h=el(`<button class="fheart">💖</button>`);h.style.left=(8+Math.random()*80)+"%";h.style.animationDuration=(4+Math.random()*3)+"s";
      h.onpointerdown=e=>{e.stopPropagation();if(h.dataset.g)return;h.dataset.g=1;got++;h.classList.add("got");tone(800+got*60,.12,"triangle",.12);scene.querySelector(".hcount").textContent=`💖 ${got} / 10`;
        scene.querySelector(".bigheart i").style.height=(got*10)+"%";setTimeout(()=>h.remove(),400);if(got>=10)fly();};
      scene.appendChild(h);setTimeout(()=>h.remove(),7000);timers.push(setTimeout(spawn,650));};
    timers.push(setTimeout(spawn,1500));
  }
  // ---------- scene 4: fly home ----------
  function fly(){
    sfx.yay();narr("하트가 가득 찼어요! 커다란 하트 풍선이 되었어요! 요정이랑 하트를 타고 집으로 날아가요!");
    scene.querySelectorAll(".fheart").forEach(e=>e.remove());
    timers.push(setTimeout(()=>{scene.className="dk-scene sky";scene.innerHTML=`${[...Array(7)].map((_,i)=>`<i class="cloud" style="top:${10+i*12}%;animation-delay:${-i*1.3}s">☁️</i>`).join("")}
      <div class="flyer"><div class="hb">💖</div><div class="ropes"></div><div class="dk-group"><img src="${IMG.cinderella}"><img src="${SOI}"><img src="${svgURL(DUCK_SVG(false))}"></div><div class="fairy2">🧚‍♀️</div></div>
      <div class="home"><div class="house">🏠</div><div class="family"><img src="${IMG.eunface}"><img src="${kidPNG(who==="jun"?"sohee":"jun")}"><img src="${dogPNG()}"></div></div>`;
      [523,659,784,1047,1319].forEach((f,i)=>tone(f,.4,"sine",.08,i*.35));
      narr("구름 위로 슈웅~ 날아가요! 저기 우리 집이 보여요!",()=>{
        scene.classList.add("arrive");timers.push(setTimeout(()=>{confetti();sfx.bark();
          narr("집에 도착했어요! 엄마랑 리온이가 기다리고 있었어요. 모두 안전하게 집에 왔어요! 요정아, 고마워!",()=>{
            win("오리도, 신데렐라도, 모두 안전하게 집에 왔어요! 💖");});},2600));});},2500));
  }
  s1();
}
