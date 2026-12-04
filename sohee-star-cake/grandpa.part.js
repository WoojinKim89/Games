// =====================================================================
//  STORYBOOK QUIZ: 할아버지와 토끼 (배 · 배 · 배 말놀이)
// =====================================================================
const GRANDPA_SVG=(o={})=>`<svg viewBox="0 0 200 270" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="262" rx="60" ry="8" fill="rgba(0,0,0,.15)"/>
  ${o.bed?"":`<rect x="76" y="190" width="20" height="66" rx="8" fill="#6a5a8a"/><rect x="104" y="190" width="20" height="66" rx="8" fill="#6a5a8a"/>
  <ellipse cx="84" cy="258" rx="16" ry="7" fill="#4a3a2a"/><ellipse cx="116" cy="258" rx="16" ry="7" fill="#4a3a2a"/>`}
  <path d="M58 120Q100 104 142 120L150 200Q100 214 50 200Z" fill="${o.gown?"#bfe0ff":"#5fae6a"}" stroke="${o.gown?"#7fb0e0":"#3f8a4a"}" stroke-width="3"/>
  ${o.gown?`<path d="M80 130h40M80 150h40M80 170h40" stroke="#9ac8f0" stroke-width="3"/>`:`<path d="M100 120V200" stroke="#3f8a4a" stroke-width="3"/>${[140,160,180].map(y=>`<circle cx="106" cy="${y}" r="3.5" fill="#ffd34d"/>`).join("")}`}
  ${o.band?`<rect x="66" y="160" width="68" height="22" rx="8" fill="#fff" stroke="#e0c8a8" stroke-width="2"/><path d="M92 164v14M108 164v14M86 171h28" stroke="#ff7a8a" stroke-width="3"/>`:""}
  ${o.hurt?`<text x="100" y="178" text-anchor="middle" font-size="26">💫</text>`:""}
  <path d="M60 128Q36 160 44 196" stroke="#f2c9a8" stroke-width="16" stroke-linecap="round" fill="none"/>
  <path d="M140 128Q164 160 156 196" stroke="#f2c9a8" stroke-width="16" stroke-linecap="round" fill="none"/>
  ${o.cane?`<path d="M160 196L170 258" stroke="#8a5a35" stroke-width="7" stroke-linecap="round"/><path d="M160 196q-2 -14 12 -12" stroke="#8a5a35" stroke-width="7" fill="none" stroke-linecap="round"/>`:""}
  <rect x="90" y="96" width="20" height="18" rx="6" fill="#f2c9a8"/>
  <circle cx="100" cy="66" r="40" fill="#f7d6bd" stroke="#e0b494" stroke-width="2"/>
  <ellipse cx="100" cy="38" rx="26" ry="12" fill="#ffe9d8" opacity=".7"/>
  <path d="M62 66q-8 -22 10 -30M138 66q8 -22 -10 -30" stroke="#f4f4f4" stroke-width="12" fill="none" stroke-linecap="round"/>
  <circle cx="84" cy="64" r="11" fill="rgba(200,230,255,.5)" stroke="#5a4a3a" stroke-width="3"/><circle cx="116" cy="64" r="11" fill="rgba(200,230,255,.5)" stroke="#5a4a3a" stroke-width="3"/><path d="M95 64h10" stroke="#5a4a3a" stroke-width="3"/>
  <circle cx="84" cy="65" r="3.5" fill="#2b1f2b"/><circle cx="116" cy="65" r="3.5" fill="#2b1f2b"/>
  <path d="M74 52q10 -6 20 0M106 52q10 -6 20 0" stroke="#e8e8e8" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M100 74q-4 8 0 10" stroke="#d99a7a" stroke-width="3" fill="none"/>
  <path d="M74 86q14 -10 26 0q12 -10 26 0q-4 12 -26 8q-22 4 -26 -8Z" fill="#ffffff" stroke="#e0e0e0" stroke-width="2"/>
  ${o.sad?`<path d="M90 98q10 -6 20 0" stroke="#8a4a3a" stroke-width="3" fill="none"/>`:`<path d="M88 94q12 10 24 0" stroke="#8a4a3a" stroke-width="3" fill="none"/>`}
  <ellipse cx="70" cy="80" rx="7" ry="4" fill="#ff9ab0" opacity=".5"/><ellipse cx="130" cy="80" rx="7" ry="4" fill="#ff9ab0" opacity=".5"/>
</svg>`;
const BUNNY_SVG=`<svg viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="80" cy="192" rx="44" ry="7" fill="rgba(0,0,0,.12)"/>
  <ellipse cx="58" cy="44" rx="14" ry="42" fill="#fff" stroke="#e6dce6" stroke-width="3" transform="rotate(-10 58 44)"/><ellipse cx="58" cy="46" rx="7" ry="30" fill="#ffc0d6" transform="rotate(-10 58 46)"/>
  <ellipse cx="102" cy="44" rx="14" ry="42" fill="#fff" stroke="#e6dce6" stroke-width="3" transform="rotate(12 102 44)"/><ellipse cx="102" cy="46" rx="7" ry="30" fill="#ffc0d6" transform="rotate(12 102 46)"/>
  <ellipse cx="80" cy="150" rx="46" ry="42" fill="#fff" stroke="#e6dce6" stroke-width="3"/>
  <circle cx="80" cy="98" r="36" fill="#fff" stroke="#e6dce6" stroke-width="3"/>
  <circle cx="67" cy="94" r="5" fill="#2b1f2b"/><circle cx="93" cy="94" r="5" fill="#2b1f2b"/><circle cx="69" cy="92" r="1.8" fill="#fff"/><circle cx="95" cy="92" r="1.8" fill="#fff"/>
  <path d="M76 106l4 4l4 -4z" fill="#ff8fb0"/><path d="M80 110q-6 6 -10 2M80 110q6 6 10 2" stroke="#c48a9a" stroke-width="2" fill="none"/>
  <ellipse cx="58" cy="108" rx="7" ry="4" fill="#ffb3c8" opacity=".6"/><ellipse cx="102" cy="108" rx="7" ry="4" fill="#ffb3c8" opacity=".6"/>
  <path d="M108 140l26 -10l-6 8l10 -2z" fill="#ff8a2a"/><path d="M132 128l6 -8M134 130l8 -4" stroke="#4caf50" stroke-width="3"/>
  <ellipse cx="60" cy="186" rx="14" ry="8" fill="#fff" stroke="#e6dce6" stroke-width="2"/><ellipse cx="100" cy="186" rx="14" ry="8" fill="#fff" stroke="#e6dce6" stroke-width="2"/>
</svg>`;
const GP_STORY=[
  {bg:"meadow",title:"할아버지와 토끼",text:"햇살 좋은 날, 할아버지가 지팡이를 짚고 숲길을 산책했어요. 그때 깡총깡총! 하얀 토끼를 만났어요.",
   art:[{svg:GRANDPA_SVG({cane:1}),x:6,y:26,w:40},{svg:BUNNY_SVG,x:56,y:46,w:28,say:"안녕하세요 할아버지!"},{e:"🌳",x:76,y:6,w:18},{e:"🌼",x:4,y:80,w:8}],
   quiz:{q:"토끼의 귀는 어떻게 생겼을까요?",opts:[["길쭉한 귀","🐰",1],["동그란 귀","🐻",0]],ok:"딩동댕! 토끼는 귀가 길쭉해요!",no:"음~ 그건 곰 귀예요. 토끼 귀를 다시 볼까요?"}},
  {bg:"forest",text:"토끼를 따라가던 할아버지가 그만 돌부리에 걸려 꽈당! 넘어졌어요. 아이쿠, 배가 아파요!",
   art:[{svg:GRANDPA_SVG({hurt:1,sad:1}),x:24,y:30,w:40,cls:"tilt"},{svg:BUNNY_SVG,x:66,y:46,w:26,say:"할아버지 괜찮아요?"},{e:"🪨",x:12,y:76,w:12},{e:"💥",x:30,y:60,w:12}],
   quiz:{q:"다쳐서 많이 아플 때는 누구를 불러야 할까요?",opts:[["구급차","🚑",1],["아이스크림 트럭","🍦",0]],ok:"맞아요! 삐뽀삐뽀 구급차를 불러요! 119에 전화해요.",no:"아이스크림은 나중에 먹어요~ 아플 때는 누구를 부를까요?"}},
  {bg:"road",text:"토끼가 깡총깡총 달려가 도움을 불렀어요. 삐뽀삐뽀! 구급차가 와서 할아버지를 병원에 데려다 주었어요.",
   art:[{e:"🚑",x:20,y:38,w:40,cls:"drive"},{svg:BUNNY_SVG,x:68,y:52,w:22,say:"빨리빨리!"},{e:"🏥",x:72,y:8,w:24}],
   quiz:{q:"병원에서 우리를 치료해 주는 사람은 누구일까요?",opts:[["의사 선생님","👩‍⚕️",1],["요리사","👨‍🍳",0]],ok:"딩동댕! 의사 선생님과 간호사 선생님이 치료해 줘요!",no:"요리사는 맛있는 요리를 만들어요. 치료해 주는 사람은?"}},
  {bg:"hospital",text:"의사 선생님이 할아버지 배를 꼼꼼히 살펴보았어요. '배 속을 고쳐야 해요!' 할아버지는 쿨쿨 잠들고, 수술을 받았어요.",
   art:[{svg:GRANDPA_SVG({gown:1,bed:1}),x:30,y:30,w:38,cls:"sleep"},{e:"👩‍⚕️",x:6,y:28,w:22},{e:"🩺",x:70,y:30,w:14},{e:"💤",x:58,y:16,w:10}],
   quiz:{q:"의사 선생님이 다 고친 배에 붙여 주는 것은?",opts:[["반창고 붕대","🩹",1],["사탕","🍭",0]],ok:"맞아요! 반창고로 잘 붙여 주었어요. 수술 끝! 할아버지 배가 다 나았어요!",no:"사탕은 다 나은 다음에~ 상처에는 무엇을 붙일까요?"}},
  {bg:"hospital",text:"할아버지가 눈을 떴어요. 배가 하나도 안 아파요! 할아버지가 말했어요. '이제 새 배를 사러 가야겠다!'",
   art:[{svg:GRANDPA_SVG({gown:1,band:1}),x:28,y:24,w:40},{svg:BUNNY_SVG,x:68,y:46,w:24,say:"할아버지 최고!"},{e:"🎉",x:6,y:10,w:14}],
   quiz:{q:"할아버지가 새로 산 '배'는 어떤 배일까요?",opts:[["바다에 타는 배","🚤",1],["먹는 배","🍐",1],["우리 몸의 배","🫃",1]],all:1,
     ok:"정답은... 바다에 타는 배! 우리말 '배'는 타는 배, 먹는 배, 우리 몸의 배, 모두 '배'라고 불러요! 재밌지요?"}},
  {bg:"sea",text:"할아버지는 반짝반짝 새 배를 샀어요! 토끼를 태우고 바다로 신나게 놀러 갔답니다. 배도 튼튼, 배도 새것! 끝!",
   art:[{e:"⛵",x:24,y:34,w:46,cls:"sail"},{svg:GRANDPA_SVG({band:1}),x:36,y:20,w:22,cls:"sail"},{svg:BUNNY_SVG,x:54,y:30,w:14,cls:"sail"},{e:"🌞",x:76,y:4,w:16},{e:"🐬",x:6,y:56,w:14}],
   quiz:{q:"마지막 퀴즈! 할아버지가 다치지 않으려면 산책할 때 어떻게 할까요?",opts:[["앞을 잘 보고 천천히 걸어요","👀",1],["눈 감고 뛰어요","🙈",0]],ok:"딩동댕! 앞을 잘 보고 천천히 걸어요. 그럼 꽈당 안 넘어져요!",no:"눈 감고 뛰면 넘어질 수 있어요! 다시 골라 볼까요?"}}
];
function startGrandpa(){
  mode="grandpa";clearGame();show(null);field.className="elsa";hud("📖 할아버지와 토끼");
  const ov=el(`<div class="book gpbook"><div class="bk-reader"><span>📖 동화책 퀴즈</span><b class="gp-stars">⭐ 0</b></div>
    <div class="bk-open"><div class="bk-page"></div></div><div class="bk-text"></div><div class="gp-quiz"></div>
    <div class="bk-nav"><button class="pick" data-a="prev">◀</button><span class="bk-no"></span><button class="pick" data-a="next" hidden>▶ 다음</button></div></div>`);
  field.appendChild(ov);
  const pageEl=ov.querySelector(".bk-page"),textEl=ov.querySelector(".bk-text"),quizEl=ov.querySelector(".gp-quiz"),noEl=ov.querySelector(".bk-no"),nextB=ov.querySelector('[data-a=next]');
  let pi=0,stars=0,token=0;const solved={};
  const read=(txt,cb)=>{let done=false;const fin=()=>{if(!done){done=true;cb&&cb();}};try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt.replace(/['’]/g,""));u.lang="ko-KR";u.rate=.92;u.pitch=1.15;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);}catch(e){}timers.push(setTimeout(fin,Math.max(2400,txt.length*170)));};
  function artHTML(a){const W2=Math.min(60,a.w*1.3),X=Math.max(0,Math.min(100-W2,a.x)),Y=Math.min(80,a.y);const inner=a.svg?a.svg:`<span class="bk-emo">${a.e}</span>`;
    return `<button class="bk-it ${a.cls||""}" style="left:${X}%;top:${Y}%;width:${W2}%;${a.e?`font-size:${W2*.6}cqw`:""}">${inner}</button>`;}
  function showPage(i,dir){
    pi=Math.max(0,Math.min(GP_STORY.length-1,i));const pg=GP_STORY[pi];const my=++token;
    pageEl.className="bk-page bg-"+pg.bg+(dir?" flip"+(dir>0?"N":"P"):"");
    pageEl.innerHTML=(pg.title?`<div class="bk-title">${pg.title}</div>`:"")+pg.art.map(artHTML).join("");
    pageEl.querySelectorAll(".bk-it").forEach((b,k)=>{const a=pg.art[k];b.onclick=e=>{e.stopPropagation();b.classList.remove("wig");void b.offsetWidth;b.classList.add("wig");tone(700+k*120,.12,"triangle",.12);if(a.say){const r=b.getBoundingClientRect();bubble(r.left+r.width/2-30,r.top+10,a.say);}};});
    textEl.textContent=pg.text;noEl.textContent=`${pi+1} / ${GP_STORY.length}`;quizEl.innerHTML="";nextB.hidden=!solved[pi];
    read(pg.text,()=>{if(my!==token)return;quiz(pg,my);});
  }
  function quiz(pg,my){
    const q=pg.quiz;quizEl.innerHTML=`<div class="gq-q">❓ ${q.q}</div><div class="gq-o">${q.opts.map(([t,e],k)=>`<button class="gq-b" data-k="${k}"><span>${e}</span>${t}</button>`).join("")}</div>`;
    speakSeq([[q.q,"ko"]]);
    quizEl.querySelectorAll(".gq-b").forEach(b=>b.onclick=()=>{if(my!==token||solved[pi]===2)return;const [t,e,ok]=q.opts[+b.dataset.k];
      if(ok){b.classList.add("ok");if(!solved[pi]){stars++;ov.querySelector(".gp-stars").textContent=`⭐ ${stars}`;}solved[pi]=2;sfx.yay();
        for(let i=0;i<6;i++){const s=el(`<i class="dk-heart">⭐</i>`);s.style.left=(20+Math.random()*60)+"%";pageEl.appendChild(s);setTimeout(()=>s.remove(),2000);}
        if(q.all)quizEl.querySelectorAll(".gq-b").forEach(x=>x.classList.add("ok"));
        textEl.textContent=q.ok;read(q.ok,()=>{if(my!==token)return;nextB.hidden=false;if(pi===GP_STORY.length-1)theEnd();});}
      else{b.classList.add("no");sfx.boo();textEl.textContent=q.no;read(q.no);setTimeout(()=>b.classList.remove("no"),600);}});
  }
  function theEnd(){
    const end=el(`<div class="bk-end"><div>📖 끝! ⭐ ${stars} / ${GP_STORY.length}</div><div style="font-size:20px">배 · 배 · 배 🚤🍐🫃 — 모두 '배'예요!</div><button class="pick" data-a="again">📖 처음부터</button><button class="pick" data-a="menu">📋 놀이 목록</button></div>`);
    ov.appendChild(end);confetti();sfx.yay();say(`우와! 퀴즈 별을 ${stars}개 모았어요! 할아버지랑 토끼가 고맙대요!`);
    end.querySelector('[data-a=again]').onclick=()=>startGrandpa();end.querySelector('[data-a=menu]').onclick=()=>{clearGame();show("#menu");};
  }
  ov.querySelector('[data-a=prev]').onclick=()=>{try{speechSynthesis.cancel();}catch(e){}showPage(pi-1,-1);};
  nextB.onclick=()=>{try{speechSynthesis.cancel();}catch(e){}if(pi<GP_STORY.length-1)showPage(pi+1,1);else theEnd();};
  showPage(0);
}
