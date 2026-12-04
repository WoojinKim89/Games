// =====================================================================
//  EARTHQUAKE ESCAPE at the amusement park
//  friends run to the safe plaza; police car & ambulance help; dodge Taegukgi
// =====================================================================
let FLAG_CANVAS=null;
function taegukgi(){
  if(FLAG_CANVAS)return FLAG_CANVAS;const W=300,H=200;const [c,x]=makeCanvas(W,H);
  x.fillStyle="#fff";x.fillRect(0,0,W,H);x.strokeStyle="#ccc";x.lineWidth=2;x.strokeRect(1,1,W-2,H-2);
  const cx=W/2,cy=H/2,r=H/4,ang=Math.atan2(H,W);
  x.save();x.translate(cx,cy);x.rotate(ang);
  x.fillStyle="#0047a0";x.beginPath();x.arc(0,0,r,0,Math.PI*2);x.fill();
  x.fillStyle="#cd2e3a";x.beginPath();x.arc(0,0,r,Math.PI,Math.PI*2);x.fill();
  x.beginPath();x.arc(-r/2,0,r/2,0,Math.PI*2);x.fill();
  x.fillStyle="#0047a0";x.beginPath();x.arc(r/2,0,r/2,0,Math.PI*2);x.fill();
  x.restore();
  // trigrams: [angle, pattern] pattern: 1=solid 0=broken (from center outward)
  const tri=[[-Math.PI+ang,[1,1,1]],[-ang,[0,1,0]],[Math.PI-ang,[1,0,1]],[ang,[0,0,0]]];
  const bw=r*1.0,bh=r/6,gap=r/12,dist=r*1.6;
  x.fillStyle="#000";
  for(const [a,pat] of tri){x.save();x.translate(cx+Math.cos(a)*dist,cy+Math.sin(a)*dist);x.rotate(a+Math.PI/2);
    pat.forEach((s,i)=>{const yy=(i-1)*(bh+gap)-bh/2;if(s)x.fillRect(-bw/2,yy,bw,bh);else{x.fillRect(-bw/2,yy,bw*.45,bh);x.fillRect(bw*.05,yy,bw*.45,bh);}});x.restore();}
  FLAG_CANVAS=c;return c;
}
function drawWavyFlag(x,img,px,py,w,t,rot){
  const h=w*img.height/img.width,N=12;x.save();x.translate(px,py);x.rotate(rot||0);
  for(let i=0;i<N;i++){const sx=img.width*i/N,sw=img.width/N+1,dx=-w/2+w*i/N,off=Math.sin(t*8+i*.6)*h*.08*(i/N);
    x.drawImage(img,sx,0,sw,img.height,dx,-h/2+off,w/N+1,h);}
  x.restore();
}
function startQuake(){
  mode="quake";clearGame();show(null);field.className="quake";
  hud("🚨 지진 대피 대작전");
  const cv=el(`<canvas class="quakecv"></canvas>`);field.appendChild(cv);const x=cv.getContext("2d");
  const ui=el(`<div class="qui"><div class="q-hp"></div><div class="q-prog"><i></i><span class="q-me">🏃</span><span class="q-goal">🏟️</span></div></div>`);field.appendChild(ui);
  const protect=el(`<button class="q-protect" hidden>🙆<b>머리 보호!</b></button>`);field.appendChild(protect);
  const alertEl=el(`<div class="q-alert"></div>`);field.appendChild(alertEl);
  let W=innerWidth,H=innerHeight,dpr=1;function fit(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;}fit();addEventListener("resize",fit);
  const cind=Object.assign(new Image(),{src:IMG.cinderella});const flag=taegukgi();
  const pingIm=["hachu","diana","aurora"].map(k=>rpgImg(k));
  const GOAL=6200;
  const S={dist:0,x:W/2,tx:W/2,hp:3,inv:0,crouch:0,escort:0,speed:120,quake:0,warn:0,nextQuake:7,shake:0,done:false,trail:[],dizzy:{}};
  const objs=[],parts=[];let t=0,last=performance.now(),flagT=2,copT=9,ambT=999,crackT=1.5,sideT=0;
  const side=[];for(let i=0;i<40;i++)side.push({y:i*260+Math.random()*120,l:Math.random()<.5,e:["🎡","🎢","🎠","🏰","🎪","🍿","🍦","🎈"][i%8]});
  const FR=[{k:"sohee"},{k:"jun"},{k:"rion"},{k:"cind"},{k:"p0"},{k:"p1"},{k:"p2"}];
  for(let i=0;i<200;i++)S.trail.push({x:W/2,y:0});
  const roadL=()=>W*.16,roadR=()=>W*.84;
  const steer=e=>{S.tx=Math.max(roadL()+20,Math.min(roadR()-20,e.clientX));};
  cv.addEventListener("pointerdown",e=>{audio();steer(e);});cv.addEventListener("pointermove",e=>{if(e.buttons||e.pointerType==="touch")steer(e);});
  function shout(txt,col){alertEl.textContent=txt;alertEl.style.background=col||"rgba(205,46,58,.9)";alertEl.classList.remove("go");void alertEl.offsetWidth;alertEl.classList.add("go");}
  function siren(kind){const a=audio();for(let i=0;i<4;i++){const t0=a.currentTime+i*.45;tone(kind==="amb"?960:700,.22,"square",.05,i*.45);tone(kind==="amb"?770:1000,.22,"square",.05,i*.45+.22);}}
  function rumble(sec){const a=audio();const n=a.createBufferSource();n.buffer=noise();n.loop=true;const f=a.createBiquadFilter(),g=a.createGain();f.type="lowpass";f.frequency.value=120;g.gain.setValueAtTime(.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(.5,a.currentTime+.3);g.gain.setValueAtTime(.5,a.currentTime+sec-.4);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+sec);n.connect(f);f.connect(g);g.connect(a.destination);n.start();n.stop(a.currentTime+sec+.1);}
  say("큰일 났어요! 놀이공원에 지진이 났어요! 친구들을 데리고 넓은 광장으로 대피해요! 손가락으로 좌우로 움직이고, 날아오는 태극기를 피해요!");
  protect.onpointerdown=e=>{e.stopPropagation();if(S.warn>0||S.quake>0){S.crouch=Math.max(S.crouch,S.quake+S.warn+.3);protect.classList.add("ok");tone(880,.15,"triangle",.12);tone(1175,.2,"triangle",.12,.1);
      shout("👍 잘했어요! 머리를 보호해요!","rgba(46,160,90,.92)");say("잘했어요! 머리를 보호해요!");}};
  function hurt(why,who){if(S.inv>0||S.escort>0||S.crouch>0)return false;S.hp--;S.inv=1.6;S.shake=Math.max(S.shake,.3);const k=who||FR[Math.floor(Math.random()*FR.length)].k;S.dizzy[k]=2;
    tone(220,.25,"square",.12,0,120);bubble(S.x-30,H*.62,why);if(S.hp<=0)rescue();else if(S.hp<3&&ambT>2)ambT=2;return true;}
  function rescue(){S.hp=3;S.inv=3;siren("amb");shout("🚑 구급차 출동! 모두 괜찮아요!","rgba(255,255,255,.95)");say("삐뽀삐뽀! 구급차가 왔어요! 다친 친구들을 치료해 줬어요. 다시 힘내요!");
    objs.push({k:"amb",x:S.x,y:-80,drive:1,heal:0});}
  function step(dt){
    t+=dt;for(const k of["inv","crouch","escort","shake"])S[k]=Math.max(0,S[k]-dt);for(const k in S.dizzy)S.dizzy[k]=Math.max(0,S.dizzy[k]-dt);
    if(S.done)return;
    // quake cycle
    S.nextQuake-=dt;
    if(S.nextQuake<=0&&S.warn<=0&&S.quake<=0){S.warn=1.6;protect.hidden=false;protect.classList.remove("ok");shout("⚠️ 흔들흔들! 지진이다!");say("지진이다! 머리 보호 버튼을 눌러요!");tone(1400,.15,"square",.1);tone(1400,.15,"square",.1,.25);}
    if(S.warn>0){S.warn-=dt;if(S.warn<=0){S.quake=3.2;rumble(3.2);for(let i=0;i<5;i++){const fx=roadL()+Math.random()*(roadR()-roadL());objs.push({k:"fall",x:fx,y:H*(.35+Math.random()*.4),tel:1+Math.random()*.8,e:["🪧","🍿","🍦","🎈","🧸","🪣"][i%6]});}}}
    if(S.quake>0){S.quake-=dt;S.shake=Math.max(S.shake,.1);if(S.quake<=0){S.nextQuake=9+Math.random()*4;protect.hidden=true;if(S.crouch<=0)say("휴, 흔들림이 멈췄어요. 계속 대피해요!");else say("휴~ 잘 버텼어요! 다시 대피해요!");}}
    // movement (stop while crouching in a quake)
    const moving=!(S.crouch>0&&S.quake>0);const sp=S.escort>0?S.speed*1.5:S.speed;if(moving)S.dist+=sp*dt;
    S.x+=(S.tx-S.x)*Math.min(1,dt*6);
    S.trail.unshift({x:S.x,y:S.dist});S.trail.length=200;
    // spawns
    flagT-=dt;if(flagT<=0){flagT=Math.max(1.1,2.6-S.dist/GOAL*1.4);const fromL=Math.random()<.5;objs.push({k:"flag",x:fromL?-80:W+80,y:H*(.12+Math.random()*.5),vx:(fromL?1:-1)*(110+Math.random()*90+S.dist/GOAL*60),ph:Math.random()*6,w:60+Math.random()*30,rot:0});}
    copT-=dt;if(copT<=0){copT=13+Math.random()*5;objs.push({k:"copItem",x:roadL()+40+Math.random()*(roadR()-roadL()-80),y:-60});}
    ambT-=dt;if(ambT<=0){ambT=999;if(S.hp<3)objs.push({k:"ambItem",x:roadL()+40+Math.random()*(roadR()-roadL()-80),y:-60});}
    crackT-=dt;if(crackT<=0){crackT=2.2+Math.random()*1.5;const cw=60+Math.random()*60;objs.push({k:"crack",x:roadL()+cw/2+Math.random()*(roadR()-roadL()-cw),y:-40,w:cw});}
    const py=H*.66;
    for(let i=objs.length-1;i>=0;i--){const o=objs[i];
      if(o.k==="flag"){o.x+=o.vx*dt;o.y+=Math.sin(t*2+o.ph)*40*dt+(moving?sp*dt*.3:0);o.rot=Math.sin(t*3+o.ph)*.3;
        if(S.escort>0&&Math.abs(o.x-S.x)<200&&o.y>py-260&&!o.blown){o.blown=1;o.vx*=-2.5;bubble(o.x,o.y,"휘이잉~");}
        if(!o.blown&&Math.abs(o.x-S.x)<o.w*.6&&Math.abs(o.y-py)<46){if(hurt("태극기에 펄럭! 앗!"))o.blown=1;}
        if(o.x<-200||o.x>W+200||o.y>H+100)objs.splice(i,1);continue;}
      if(o.k==="fall"){o.tel-=dt;if(o.tel<=0&&!o.landed){o.landed=1;parts.push({e:"💥",x:o.x,y:o.y,l:.6});if(Math.abs(o.x-S.x)<55&&Math.abs(o.y-py)<60)hurt(`${o.e} 떨어졌다! 아야!`);}
        if(moving)o.y+=sp*dt;if(o.landed&&(o.tel<-1.2||o.y>H+60))objs.splice(i,1);continue;}
      if(moving)o.y+=sp*dt;
      if(o.k==="crack"&&!o.hit&&Math.abs(o.y-py)<18&&Math.abs(o.x-S.x)<o.w/2+10&&S.escort<=0){o.hit=1;if(S.inv<=0&&S.crouch<=0){S.speed=70;setTimeout(()=>S.speed=120,900);bubble(S.x,py-60,"쿵! 땅이 갈라졌어!");tone(150,.2,"sine",.12,0,80);}}
      if(o.k==="copItem"&&Math.abs(o.y-py)<50&&Math.abs(o.x-S.x)<60){objs.splice(i,1);S.escort=6;siren("cop");shout("🚓 경찰차 출동! 따라오세요!","rgba(0,71,160,.92)");say("경찰관 아저씨가 왔어요! 이쪽으로 따라오세요! 안전하게 길을 열어 줄게요!");continue;}
      if(o.k==="ambItem"&&Math.abs(o.y-py)<50&&Math.abs(o.x-S.x)<60){objs.splice(i,1);S.hp=3;S.dizzy={};siren("amb");shout("🚑 구급차 도착! 치료 완료!","rgba(255,255,255,.95)");say("삐뽀삐뽀! 구급차가 다친 친구를 치료해 줬어요!");continue;}
      if(o.k==="amb"){o.y+=200*dt;if(o.y>H+100)objs.splice(i,1);continue;}
      if(o.y>H+80)objs.splice(i,1);}
    for(let i=parts.length-1;i>=0;i--){parts[i].l-=dt;if(parts[i].l<=0)parts.splice(i,1);}
    ui.querySelector(".q-hp").textContent="💖".repeat(S.hp)+"🤍".repeat(3-S.hp);
    const pr=Math.min(1,S.dist/GOAL);ui.querySelector(".q-prog i").style.width=pr*100+"%";ui.querySelector(".q-me").style.left=pr*100+"%";
    if(S.dist>=GOAL&&!S.done)finish();
  }
  function finish(){S.done=true;protect.hidden=true;S.quake=0;
    siren("cop");setTimeout(()=>siren("amb"),1800);confetti();sfx.yay();
    const end=el(`<div class="q-end"><div class="qe-t">🏟️ 대피 성공! 모두 안전해요! 🎉</div>
      <div class="qe-row"><span>🚓</span><img src="${kidPNG("sohee")}"><img src="${kidPNG("jun")}"><img src="${dogPNG()}"><img src="${IMG.cinderella}"><img src="${rpgImg("hachu").src}"><span>🚑</span></div>
      <div class="qe-tip"><b>지진이 나면 이렇게 해요!</b><br>① 🙆 머리를 보호해요<br>② 🚶 뛰지 말고 침착하게<br>③ 🏟️ 넓은 곳으로 대피해요<br>④ 👮 경찰관·구급대원 말씀을 잘 들어요</div>
      <div class="qe-btn"><button class="pick" data-a="again">🔁 다시 하기</button><button class="pick" data-a="world">🗺️ 마을로</button></div></div>`);
    field.appendChild(end);
    say("대피 성공! 모두 안전해요! 경찰관 아저씨, 구급대원 선생님 고맙습니다! 지진이 나면, 머리를 보호하고, 침착하게, 넓은 곳으로 대피해요!");
    end.querySelector('[data-a=again]').onclick=()=>startQuake();end.querySelector('[data-a=world]').onclick=()=>goWorld();
    const q=QUESTS.find(z=>z.id==="quake");if(q)setTimeout(()=>rewardOverlay(completeQuest("quake"),`${q.icon} ${q.place}`),2500);}
  const kidImg={sohee:Object.assign(new Image(),{src:kidPNG("sohee")}),jun:Object.assign(new Image(),{src:kidPNG("jun")}),rion:Object.assign(new Image(),{src:dogPNG()})};
  function drawFriend(k,px,py,i){
    const crouch=S.crouch>0&&S.quake>0;const hop=crouch?0:Math.abs(Math.sin(t*10+i))*-5;let img,w;
    if(k==="sohee"||k==="jun"){img=kidImg[k];w=54;}else if(k==="rion"){img=kidImg.rion;w=62;}else if(k==="cind"){img=cind;w=44;}else{img=pingIm[+k[1]];w=42;}
    if(!img.complete)return;const h=w*img.height/img.width*(crouch?.75:1);
    x.fillStyle="rgba(0,0,0,.18)";x.beginPath();x.ellipse(px,py+2,w*.4,6,0,0,7);x.fill();
    x.drawImage(img,px-w/2,py-h+hop,w,h);
    if(crouch){x.font="18px serif";x.textAlign="center";x.fillText("🙆",px,py-h-6);}
    if(S.dizzy[k]>0){x.font="16px serif";x.textAlign="center";x.fillText("💫",px+Math.sin(t*10)*8,py-h-8);}
  }
  function draw(){
    x.setTransform(dpr,0,0,dpr,0,0);
    const sh=S.shake>0||S.quake>0?(S.quake>0?7:4):0;x.translate((Math.random()-.5)*sh*2,(Math.random()-.5)*sh*2);
    x.fillStyle="#9be07f";x.fillRect(-20,-20,W+40,H+40);
    // plaza tiles on road
    const L=roadL(),R=roadR();x.fillStyle="#f3dfb8";x.fillRect(L,-20,R-L,H+40);
    const off=S.dist%60;x.strokeStyle="rgba(200,170,120,.5)";x.lineWidth=2;for(let yy=-60+off;yy<H+60;yy+=60){x.beginPath();x.moveTo(L,yy);x.lineTo(R,yy);x.stroke();}
    for(let xx=L;xx<R;xx+=60){x.beginPath();x.moveTo(xx,0);x.lineTo(xx,H);x.stroke();}
    x.fillStyle="#ff8fb8";x.fillRect(L-8,-20,8,H+40);x.fillRect(R,-20,8,H+40);
    // side attractions
    x.textAlign="center";x.textBaseline="middle";
    for(const s of side){const yy=H*.66-(s.y-S.dist);const wy=((yy%10400)+10400)%10400-200;if(wy<-80||wy>H+80)continue;const wob=S.quake>0?Math.sin(t*30+s.y)*.12:0;
      x.save();x.translate(s.l?L/2:R+(W-R)/2,wy);x.rotate(wob);x.font=`${Math.min(64,L*.8)}px serif`;x.fillText(s.e,0,0);x.restore();}
    // goal plaza
    const gy=H*.66-(GOAL-S.dist);if(gy>-200){x.fillStyle="#7fd06a";x.fillRect(L,gy-160,R-L,160);x.fillStyle="#2ea05a";x.beginPath();x.roundRect(W/2-90,gy-150,180,50,12);x.fill();x.fillStyle="#fff";x.font="bold 22px Jua,sans-serif";x.fillText("🏟️ 대피 장소",W/2,gy-125);
      x.font="40px serif";x.fillText("🚓",W/2-120,gy-60);x.fillText("🚑",W/2+120,gy-60);}
    // cracks
    for(const o of objs)if(o.k==="crack"){x.strokeStyle="#5a3a1a";x.lineWidth=5;x.beginPath();x.moveTo(o.x-o.w/2,o.y);for(let k=1;k<=6;k++)x.lineTo(o.x-o.w/2+o.w*k/6,o.y+(k%2?-8:8));x.stroke();x.strokeStyle="#2a1a0a";x.lineWidth=2;x.stroke();}
    for(const o of objs){
      if(o.k==="copItem"||o.k==="ambItem"){x.font="52px serif";x.fillText(o.k==="copItem"?"🚓":"🚑",o.x,o.y);const blink=Math.floor(t*6)%2;x.fillStyle=o.k==="copItem"?(blink?"#ff3d3d":"#3d7dff"):(blink?"#ff3d3d":"#fff");x.beginPath();x.arc(o.x,o.y-30,7,0,7);x.fill();
        x.font="13px Jua,sans-serif";x.fillStyle="#fff";x.strokeStyle="#000";x.lineWidth=3;const tx=o.k==="copItem"?"경찰차":"구급차";x.strokeText(tx,o.x,o.y+34);x.fillText(tx,o.x,o.y+34);}
      if(o.k==="fall"){if(!o.landed){const k=Math.max(0,1-o.tel/1.8);x.strokeStyle=`rgba(205,46,58,${.4+.4*Math.sin(t*20)})`;x.lineWidth=3;x.beginPath();x.ellipse(o.x,o.y,40,14,0,0,7);x.stroke();x.font="44px serif";x.fillText(o.e,o.x,o.y-260*(1-k));}
        else{x.font="44px serif";x.fillText(o.e,o.x,o.y);}}
      if(o.k==="amb"){x.font="64px serif";x.fillText("🚑",o.x,o.y);}
    }
    // friends conga line
    const py=H*.66;const line=[];FR.forEach((f,i)=>{const tp=S.trail[Math.min(S.trail.length-1,i*7)];line.push({f,i,x:tp.x,y:py+(S.dist-tp.y)});});
    line.slice().reverse().forEach(o=>drawFriend(o.f.k,o.x,o.y,o.i));
    if(S.escort>0){const cy=py-120;x.font="60px serif";x.fillText("🚓",S.x,cy);const b=Math.floor(t*6)%2;x.fillStyle=b?"#ff3d3d":"#3d7dff";x.beginPath();x.arc(S.x-10,cy-30,8,0,7);x.fill();x.fillStyle=b?"#3d7dff":"#ff3d3d";x.beginPath();x.arc(S.x+10,cy-30,8,0,7);x.fill();
      x.strokeStyle="rgba(120,180,255,.5)";x.lineWidth=4;for(let k=0;k<3;k++){x.beginPath();x.arc(S.x,cy,60+((t*80+k*30)%90),Math.PI*1.1,Math.PI*1.9);x.stroke();}}
    if(S.inv>0&&Math.floor(t*10)%2){x.fillStyle="rgba(255,255,255,.25)";x.beginPath();x.arc(S.x,py-30,50,0,7);x.fill();}
    // flags on top
    for(const o of objs)if(o.k==="flag")drawWavyFlag(x,flag,o.x,o.y,o.w,t+o.ph,o.rot+(o.blown?t*6:0));
    for(const p of parts){x.globalAlpha=p.l/.6;x.font="40px serif";x.fillText(p.e,p.x,p.y);}x.globalAlpha=1;
    if(S.quake>0){x.fillStyle="rgba(120,60,20,.08)";x.fillRect(0,0,W,H);}
  }
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);draw();raf=requestAnimationFrame(frame);}
  raf=requestAnimationFrame(frame);
}
