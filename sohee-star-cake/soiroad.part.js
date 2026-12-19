// =====================================================================
//  SOI PRINCESS ROAD: home -> kindergarten -> amusement-park parade
//  Mario-like platformer (left/right/jump), endless riddle bank read aloud,
//  English numbers 1-20, common sense & kindness, lots of rainbows,
//  teenieping friends who play and sing
// =====================================================================
const SR_EN=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"];
const SR_KO=["","하나","둘","셋","넷","다섯","여섯","일곱","여덟","아홉","열","열하나","열둘","열셋","열넷","열다섯","열여섯","열일곱","열여덟","열아홉","스물"];
const SR_BANK={
 riddle:[
  ["코가 길~고 귀가 커다래요. 코로 물을 뿜어요. 나는 누구일까요?",[["코끼리","🐘",1],["기린","🦒"],["토끼","🐰"]],"코끼리는 코가 손처럼 길어요!"],
  ["목이 아주아주 길어서 높은 나무의 잎을 먹어요. 나는 누구일까요?",[["하마","🦛"],["기린","🦒",1],["펭귄","🐧"]],"기린은 목이 제일 긴 동물이에요!"],
  ["깡총깡총 뛰고, 귀가 길고, 당근을 좋아해요. 나는 누구일까요?",[["토끼","🐰",1],["거북이","🐢"],["돼지","🐷"]],"토끼는 당근을 냠냠!"],
  ["밤하늘에서 반짝반짝 빛나요. 모양이 뾰족뾰족해요. 나는 무엇일까요?",[["별","⭐",1],["사과","🍎"],["구름","☁️"]],"반짝반짝 작은 별!"],
  ["비가 그친 뒤 하늘에 생기는 일곱 색깔 다리! 무엇일까요?",[["무지개","🌈",1],["번개","⚡"],["달","🌙"]],"빨주노초파남보 무지개!"],
  ["노랗고 길쭉해요. 껍질을 벗겨 먹어요. 원숭이가 제일 좋아해요!",[["포도","🍇"],["바나나","🍌",1],["수박","🍉"]],"원숭이는 바나나를 좋아해요!"],
  ["빨갛고 동그래요. 백설공주가 한 입 먹었어요. 무엇일까요?",[["사과","🍎",1],["딸기","🍓"],["귤","🍊"]],"백설공주가 먹은 건 사과예요!"],
  ["입으로 후~ 불면 커지고, 손을 놓으면 하늘로 날아가요. 무엇일까요?",[["풍선","🎈",1],["공","⚽"],["모자","🎩"]],"퍼레이드에도 풍선이 가득!"],
  ["이를 닦을 때 써요. 치카치카! 무엇일까요?",[["숟가락","🥄"],["칫솔","🪥",1],["연필","✏️"]],"밥 먹고 치카치카 칫솔!"],
  ["꽥꽥! 연못에서 헤엄치고 뒤뚱뒤뚱 걸어요. 나는 누구일까요?",[["오리","🦆",1],["닭","🐔"],["고양이","🐱"]],"꽥꽥 오리!"],
  ["야옹야옹! 수염이 있고 쥐를 잘 잡아요. 나는 누구일까요?",[["강아지","🐶"],["고양이","🐱",1],["곰","🐻"]],"야옹 고양이!"],
  ["째깍째깍, 지금 몇 시인지 알려 줘요. 무엇일까요?",[["시계","⏰",1],["텔레비전","📺"],["의자","🪑"]],"째깍째깍 시계!"],
  ["겨울에 눈을 굴려서 만들어요. 당근 코를 달아 줘요. 무엇일까요?",[["눈사람","⛄",1],["모래성","🏰"],["케이크","🎂"]],"동글동글 눈사람!"],
  ["바다에 살아요. 다리가 여덟 개! 먹물을 쭉 뿜어요. 누구일까요?",[["문어","🐙",1],["게","🦀"],["고래","🐳"]],"다리 여덟 개 문어!"],
  ["놀이공원에서 빙글빙글 돌면서 하늘 높이 올라가요. 무엇일까요?",[["관람차","🎡",1],["자전거","🚲"],["배","⛵"]],"높이높이 관람차!"],
  ["삐뽀삐뽀! 아픈 사람을 병원에 빨리 데려가요. 무엇일까요?",[["버스","🚌"],["구급차","🚑",1],["트럭","🚚"]],"삐뽀삐뽀 구급차!"],
  ["빨간 차를 타고, 불이 나면 물을 뿌려 꺼 줘요. 무엇일까요?",[["소방차","🚒",1],["택시","🚕"],["경찰차","🚓"]],"용감한 소방차!"],
  ["손가락 다섯 개가 쏙 들어가요. 오늘 소이 공주님 손에도 끼었어요!",[["양말","🧦"],["장갑","🧤",1],["모자","👒"]],"하얀 공주 장갑!"],
  ["꼬끼오! 아침마다 큰 소리로 깨워 줘요. 나는 누구일까요?",[["닭","🐔",1],["부엉이","🦉"],["물고기","🐟"]],"꼬끼오 닭!"],
  ["차갑고 달콤해요. 여름에 먹으면 시원~ 녹기 전에 빨리 먹어요!",[["아이스크림","🍦",1],["국","🍲"],["빵","🍞"]],"시원한 아이스크림!"],
  ["생일날 초를 꽂고 후~ 불어요. 무엇일까요?",[["케이크","🎂",1],["김밥","🍙"],["피자","🍕"]],"생일 축하 케이크!"],
  ["윙윙! 꽃에서 꽃으로 날아다니며 꿀을 모아요. 누구일까요?",[["꿀벌","🐝",1],["개미","🐜"],["거미","🕷️"]],"부지런한 꿀벌!"],
  ["등에 동글동글 집을 지고 느릿느릿 기어가요. 누구일까요?",[["달팽이","🐌",1],["토끼","🐰"],["말","🐴"]],"느릿느릿 달팽이!"],
  ["얼음 나라에 살아요. 뒤뚱뒤뚱 걷고, 날개는 있지만 날지 못해요!",[["펭귄","🐧",1],["독수리","🦅"],["앵무새","🦜"]],"뒤뚱뒤뚱 펭귄!"],
  ["머리에 쓰는 반짝반짝 보석! 공주님과 왕이 써요. 무엇일까요?",[["왕관","👑",1],["신발","👠"],["가방","👜"]],"반짝반짝 왕관! 오늘 소이처럼요!"],
  ["둥둥 두드리면 쿵짝쿵짝 소리가 나요. 퍼레이드에서 신나게 쳐요!",[["북","🥁",1],["책","📕"],["베개","🛏️"]],"둥둥둥 북소리!"],
  ["밤이 되면 하늘에 둥실 떠서 어두운 길을 비춰 줘요. 무엇일까요?",[["해","☀️"],["달","🌙",1],["무지개","🌈"]],"밤에는 달님이 떠요!"],
  ["어흥! 숲속의 왕이에요. 줄무늬 옷을 입었어요. 누구일까요?",[["호랑이","🐯",1],["양","🐑"],["다람쥐","🐿️"]],"어흥 호랑이!"],
  ["뾰족뾰족 가시가 있는 옷을 입고, 속은 빨갛고 씨가 까매요. 여름 과일!",[["수박","🍉",1],["바나나","🍌"],["복숭아","🍑"]],"시원한 수박!"],
  ["손님을 태우고 하늘을 날아요. 슈웅~ 구름 위를 지나가요!",[["비행기","✈️",1],["기차","🚂"],["자동차","🚗"]],"슈웅 비행기!"],
  ["물속에서 살고, 지느러미로 헤엄쳐요. 뻐끔뻐끔! 누구일까요?",[["물고기","🐟",1],["새","🐦"],["강아지","🐶"]],"뻐끔뻐끔 물고기!"],
  ["멍멍! 꼬리를 살랑살랑 흔들어요. 소이네 집에도 있어요! 이름은 리온이!",[["강아지","🐶",1],["병아리","🐥"],["사자","🦁"]],"리온이는 강아지!"]
 ],
 sense:[
  ["불이 나면 몇 번에 전화할까요?",[["일일구","🚒",1],["일이삼","🔢"],["칠칠칠","🎰"]],"불이 나면 119! 소방관 아저씨가 와요."],
  ["신호등이 빨간불이에요. 어떻게 할까요?",[["멈춰요","✋",1],["뛰어가요","🏃"],["건너요","🚶"]],"빨간불은 멈춰요! 초록불에 건너요."],
  ["초록불이 켜졌어요. 길을 건널 때는?",[["손 들고 좌우 보고 건너요","🙋",1],["눈 감고 뛰어요","🙈"],["휴대폰 보며 걸어요","📱"]],"손 들고, 왼쪽 오른쪽 보고 건너요!"],
  ["밥 먹기 전에 꼭 해야 하는 건?",[["손 씻기","🧼",1],["낮잠 자기","😴"],["뛰어놀기","🤸"]],"손을 깨끗이 씻어요!"],
  ["무지개는 몇 가지 색깔일까요?",[["일곱","🌈",1],["둘","✌️"],["열","🔟"]],"빨주노초파남보, 일곱 색깔!"],
  ["비가 올 때 꼭 필요한 건?",[["우산","☂️",1],["선글라스","🕶️"],["부채","🪭"]],"비 오는 날엔 우산!"],
  ["자동차를 타면 꼭 해야 하는 건?",[["안전벨트","🔒",1],["창문 밖으로 손 내밀기","🖐️"],["서서 가기","🧍"]],"차를 타면 딸깍! 안전벨트!"],
  ["병아리가 크면 무엇이 될까요?",[["닭","🐔",1],["오리","🦆"],["독수리","🦅"]],"삐약삐약 병아리가 크면 꼬끼오 닭!"],
  ["올챙이가 크면 무엇이 될까요?",[["개구리","🐸",1],["물고기","🐟"],["뱀","🐍"]],"올챙이가 자라면 개굴개굴 개구리!"],
  ["애벌레가 크면 무엇이 될까요?",[["나비","🦋",1],["벌","🐝"],["새","🐦"]],"꿈틀꿈틀 애벌레가 훨훨 나비가 돼요!"],
  ["우리 몸에서 냄새를 맡는 곳은?",[["코","👃",1],["귀","👂"],["발","🦶"]],"킁킁, 코로 냄새를 맡아요!"],
  ["우리 몸에서 소리를 듣는 곳은?",[["눈","👀"],["귀","👂",1],["손","✋"]],"쫑긋, 귀로 소리를 들어요!"],
  ["얼음이 녹으면 무엇이 될까요?",[["물","💧",1],["돌","🪨"],["불","🔥"]],"얼음이 녹으면 물이 돼요!"],
  ["경찰관 아저씨를 부르는 번호는?",[["일일이","🚓",1],["일일구","🚒"],["영영영","⭕"]],"도움이 필요하면 112!"],
  ["지진이 나서 땅이 흔들려요! 가장 먼저 할 일은?",[["머리를 보호해요","🙆",1],["창문으로 가요","🪟"],["엘리베이터 타요","🛗"]],"지진이 나면 머리를 보호해요!"],
  ["코피가 나요. 고개를 어떻게 할까요?",[["앞으로 숙여요","⬇️",1],["뒤로 젖혀요","⬆️"],["옆으로 누워요","↔️"]],"앞으로 숙이고 코를 꼭 잡아요!"],
  ["여름 날씨는 어때요?",[["더워요","☀️",1],["눈이 와요","❄️"],["얼음이 얼어요","🧊"]],"여름은 덥고, 겨울은 추워요!"],
  ["밤에 잘 때 하면 좋은 건?",[["이 닦고 일찍 자기","🪥",1],["사탕 먹고 자기","🍭"],["밤새 놀기","🎮"]],"이 닦고 쿨쿨 일찍 자요!"],
  ["식물이 쑥쑥 자라려면 무엇이 필요할까요?",[["물과 햇빛","🌱",1],["사탕","🍬"],["장난감","🧸"]],"물과 햇빛이 있으면 쑥쑥!"],
  ["일주일은 며칠일까요?",[["칠일","📅",1],["삼일","3️⃣"],["백일","💯"]],"월화수목금토일, 칠 일!"]
 ],
 heart:[
  ["친구가 넘어져서 울고 있어요. 어떻게 할까요?",[["괜찮아? 하고 도와줘요","🤝",1],["깔깔 웃어요","😆"],["모른 척 가요","🙈"]],"친구를 도와주는 마음이 최고예요!"],
  ["장난감을 다 가지고 놀았어요. 그 다음엔?",[["제자리에 정리해요","🧸",1],["그냥 두고 가요","💨"],["던져요","🤾"]],"내가 논 장난감은 내가 정리!"],
  ["동생이 같이 놀자고 해요. 어떻게 할까요?",[["같이 놀아요","👫",1],["싫어! 하고 가요","😤"],["장난감을 숨겨요","🫣"]],"같이 놀면 두 배로 재밌어요!"],
  ["실수로 컵을 깼어요. 어떻게 할까요?",[["솔직하게 미안해요","🙏",1],["몰래 숨겨요","🤫"],["동생이 그랬다고 해요","👉"]],"솔직하게 말하는 게 용기예요!"],
  ["선물을 받았어요. 뭐라고 말할까요?",[["고맙습니다!","💝",1],["또 줘!","🫴"],["아무 말 안 해요","😶"]],"고맙습니다! 마음이 따뜻해져요."],
  ["유치원에서 선생님을 만났어요. 뭐라고 할까요?",[["안녕하세요!","🙇",1],["흥!","😠"],["숨어요","🫥"]],"인사는 밝게! 안녕하세요!"],
  ["미끄럼틀 앞에 친구들이 줄을 서 있어요. 어떻게 할까요?",[["차례를 기다려요","🧍‍♀️",1],["새치기해요","🏃"],["친구를 밀어요","👐"]],"차례차례 기다리면 모두 즐거워요!"],
  ["퍼레이드 구경하다가 엄마를 잃어버렸어요! 어떻게 할까요?",[["그 자리에서 기다리고 직원에게 말해요","🧑‍✈️",1],["혼자 찾으러 다녀요","🏃"],["모르는 사람을 따라가요","🚶"]],"그 자리에서 기다리고, 직원 선생님께 도와달라고 해요!"],
  ["친구가 그린 그림이 정말 멋져요. 뭐라고 할까요?",[["와 멋지다! 칭찬해요","👏",1],["내 게 더 좋아!","😏"],["찢어요","💢"]],"칭찬하면 친구도 나도 기분 좋아요!"],
  ["할머니가 무거운 짐을 들고 계세요. 어떻게 할까요?",[["도와드려요","💪",1],["구경만 해요","👀"],["뛰어가 버려요","💨"]],"어른을 도와드리는 착한 마음!"],
  ["과자 봉지 쓰레기가 생겼어요. 어디에 버릴까요?",[["쓰레기통","🗑️",1],["길바닥","🛣️"],["친구 가방","🎒"]],"쓰레기는 쓰레기통에 쏙!"],
  ["엄마가 아파서 누워 계세요. 어떻게 할까요?",[["조용히 하고 물 갖다드려요","🥛",1],["시끄럽게 뛰어요","🥁"],["놀아 달라고 졸라요","😫"]],"아픈 엄마를 돌봐 주는 예쁜 마음!"],
  ["친구와 맛있는 쿠키가 하나 있어요. 어떻게 할까요?",[["반씩 나눠 먹어요","🍪",1],["혼자 다 먹어요","😋"],["숨겨요","🫣"]],"나눠 먹으면 더 맛있어요!"],
  ["친구 장난감을 갖고 놀고 싶어요. 어떻게 할까요?",[["빌려줄래? 하고 물어봐요","🙋",1],["그냥 뺏어요","✊"],["울어요","😭"]],"먼저 물어보는 게 예의예요!"]
 ]};
function srNumQ(){const n=1+Math.floor(Math.random()*20);const pick=k=>{const s=new Set([n]);while(s.size<3){const d=Math.max(1,Math.min(20,n+(Math.floor(Math.random()*7)-3)));s.add(d);}return [...s];};
  const ns=pick();const kind=Math.floor(Math.random()*4);
  if(kind===0)return{c:"num",q:[[`${SR_KO[n]}! 숫자 ${n}은 영어로 뭘까요?`,"ko"]],o:ns.map(m=>({t:SR_EN[m],e:String(m),ok:m===n,en:1})),ex:`${SR_KO[n]}은 영어로 ${SR_EN[n]}!`,exEn:SR_EN[n]};
  if(kind===1)return{c:"num",q:[["영어로","ko"],[SR_EN[n],"en"],["는 몇일까요?","ko"]],o:ns.map(m=>({t:String(m),e:"🔢",ok:m===n,say:SR_KO[m]})),ex:`${SR_EN[n]}은 ${SR_KO[n]}!`};
  if(kind===2){const m=Math.min(n,12);const ns2=(()=>{const s=new Set([m]);while(s.size<3)s.add(Math.max(1,Math.min(15,m+(Math.floor(Math.random()*5)-2))));return[...s];})();const em=["🍓","⭐","🎈","🌸","🍭","🦋","🐥"][Math.floor(Math.random()*7)];
    return{c:"num",q:[[`${em} 몇 개일까요? 영어로 세어 봐요!`,"ko"]],show:em.repeat(m),o:ns2.map(k=>({t:SR_EN[k],e:String(k),ok:k===m,en:1})),ex:`${SR_KO[m]}개! 영어로 ${SR_EN[m]}!`,exEn:SR_EN[m]};}
  const a=Math.max(1,Math.min(18,n));const nx=a+2;const s=new Set([nx]);while(s.size<3)s.add(Math.max(1,Math.min(20,nx+(Math.floor(Math.random()*5)-2))));
  return{c:"num",q:[[SR_EN[a]+", "+SR_EN[a+1]+",","en"],["다음 숫자는 뭘까요?","ko"]],o:[...s].map(k=>({t:SR_EN[k],e:String(k),ok:k===nx,en:1})),ex:`${SR_EN[a]}, ${SR_EN[a+1]}, ${SR_EN[nx]}!`,exEn:SR_EN[nx]};}
const SR_Q={pools:{},order:["riddle","num","sense","riddle","heart","num","riddle","sense","heart"],i:0};
function srShuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function srNext(){const c=SR_Q.order[SR_Q.i++%SR_Q.order.length];if(c==="num")return srNumQ();
  if(!SR_Q.pools[c]||!SR_Q.pools[c].length)SR_Q.pools[c]=srShuffle(SR_BANK[c]);const [q,o,ex]=SR_Q.pools[c].pop();
  return{c,q:[[q,"ko"]],o:srShuffle(o.map(([t,e,ok])=>({t,e,ok:!!ok}))),ex};}
function sayEn(t){return new Promise(res=>{let done=false;const fin=()=>{if(!done){done=true;res();}};
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.8;u.pitch=1.2;const v=speechSynthesis.getVoices().find(v=>/^en[-_]US/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);}catch(e){}
  setTimeout(fin,window.__fast?60:Math.max(1200,t.length*140));});}
const SR_CAT={riddle:["🧩","수수께끼"],num:["🔢","영어 숫자"],sense:["💡","똑똑 상식"],heart:["💖","예쁜 마음"]};
const SR_PINGS=[["hachu","하츄핑"],["diana","다이아나핑"],["aurora","오로라핑"],["eclipse","이클립스핑"]];
// riddle overlay; resolves true when solved (first try or later), with tries count
function srAsk(host,Q,pingIdx){return new Promise(resolve=>{
  const [pk,pn]=SR_PINGS[pingIdx%4];const [ce,cn]=SR_CAT[Q.c];
  const qtext=Q.q.map(p=>p[0]).join(" ");
  const ov=el(`<div class="sr-rid"><div class="sr-card"><div class="sr-top"><img class="sr-ping" src="${rpgImg(pk).src}"><div><div class="sr-chip">${ce} ${cn}</div><div class="sr-who">${pn}의 문제!</div></div><button class="gq-say sr-say">🔊</button></div>
    <div class="sr-q">${qtext}</div>${Q.show?`<div class="sr-show">${Q.show}</div>`:""}
    <div class="gq-o sr-o">${Q.o.map((o,k)=>`<button class="gq-b" data-k="${k}"><span>${o.e.length<=2&&/\d/.test(o.e)?`<b class="sr-num">${o.e}</b>`:o.e}</span>${o.t}</button>`).join("")}</div></div></div>`);
  host.appendChild(ov);let tok=0,tries=0,over=false;const ORD=["첫 번째","두 번째","세 번째"];const bs=[...ov.querySelectorAll(".gq-b")];
  const readParts=async(me)=>{for(const [t,l] of Q.q){if(me!==tok)return;l==="en"?await sayEn(t):await speakAs("hachu",t,"❗");}};
  const sayOpt=async(o)=>{if(o.en)await sayEn(o.t);else await speakAs("narr",o.say||o.t,"😄");};
  const readAll=async()=>{const me=++tok;await readParts(me);for(let k=0;k<bs.length;k++){if(me!==tok||over)return;if(bs[k].disabled)continue;bs[k].classList.add("reading");await speakAs("narr",ORD[k],"😄");if(me!==tok){bs[k].classList.remove("reading");return;}await sayOpt(Q.o[k]);bs[k].classList.remove("reading");}};
  tone(660,.12,"triangle",.1);tone(990,.18,"triangle",.1,.1);readAll();
  ov.querySelector(".sr-say").onclick=e=>{e.stopPropagation();readAll();};
  bs.forEach(b=>b.onclick=async()=>{if(over||b.disabled)return;tok++;bs.forEach(z=>z.classList.remove("reading"));const o=Q.o[+b.dataset.k];tries++;
    if(o.ok){over=true;b.classList.add("ok");sfx.yay();for(let i=0;i<12;i++){const h=el(`<i class="dk-heart">${["🌈","⭐","💖","✨"][i%4]}</i>`);h.style.left=(8+Math.random()*84)+"%";ov.appendChild(h);}
      const me=++tok;await sayOpt(o);if(me!==tok)return;await speakAs("hachu","딩동댕! "+(Q.ex||"정답!"),"🎉");if(Q.exEn)await sayEn(Q.exEn);
      ov.classList.add("bye");setTimeout(()=>{ov.remove();resolve({tries});},450);}
    else{b.classList.add("no");b.disabled=true;sfx.boo();const me=++tok;await sayOpt(o);if(me!==tok)return;await speakAs("hachu",["음~ 아니야! 다시 골라 볼까?","땡! 괜찮아, 한 번 더!","아깝다! 다른 걸 골라 봐!"][tries%3],"😆");
      if(tries>=2){const r=bs.find((z,k)=>Q.o[k].ok);r.classList.add("hint");}}});
  ov._cancel=()=>{tok++;over=true;};
});}
// sing selected song lines (karaoke callback per syllable)
function srSing(lines,onSyl){const a=audio();const beat=60/SONG.bpm;let t0=a.currentTime+.2;const marks=[];
  lines.forEach(li=>{const ln=SONG.lines[li];let t=t0;const ch=CHORD[ln.ch];
    for(let b=0;b<4;b++){const tb=t0+b*beat;drum("k",tb);if(b%2)drum("s",tb);drum("h",tb+beat/2);instr("triangle",mf(ch[0]),tb,beat*.9,.2);ch.forEach((m,i)=>instr("sine",mf(m+12),tb+beat/2+i*.02,beat*.45,.05));}
    ln.n.forEach(([m,d],si)=>{singNote(mf(m),t,d*beat*.96,.16);instr("triangle",mf(m+12),t,d*beat*.5,.03);marks.push({li,si,at:t});t+=d*beat;});t0+=4*beat;});
  marks.forEach(mk=>timers.push(setTimeout(()=>onSyl&&onSyl(mk),Math.max(0,(mk.at-a.currentTime)*1000))));
  return (t0-a.currentTime)*1000;}
function drawSoiP(x,px,py,sc,dir,t,st,head){
  x.save();x.translate(px,py);x.scale(sc*dir,sc);
  const run=st.run?Math.sin(t*18):0,air=st.air;
  // shoes
  x.fillStyle="#ff8ac0";if(st.run||air){x.beginPath();x.ellipse(-7+run*6,-2,6,3.5,0,0,7);x.fill();x.beginPath();x.ellipse(7-run*6,-2,6,3.5,0,0,7);x.fill();}
  // ball gown
  const sw=run*2+(air?3:0);const g=x.createLinearGradient(0,-40,0,0);g.addColorStop(0,st.rb?`hsl(${(t*300)%360},90%,80%)`:"#cdbff5");g.addColorStop(1,st.rb?`hsl(${(t*300+120)%360},90%,70%)`:"#9d8ee0");
  x.fillStyle=g;x.beginPath();x.moveTo(-8,-38);x.quadraticCurveTo(-24-sw,-14,-26-sw,-3);x.quadraticCurveTo(0,4,26+sw,-3);x.quadraticCurveTo(24+sw,-14,8,-38);x.closePath();x.fill();
  x.strokeStyle="#fff";x.lineWidth=2;x.beginPath();x.moveTo(-25-sw,-4);x.quadraticCurveTo(0,3,25+sw,-4);x.stroke();
  x.fillStyle="rgba(255,255,255,.85)";for(let i=0;i<6;i++){const sx=-16+i*6.5,sy=-8-((i*7)%13);x.font="6px serif";x.fillText("❄",sx,sy);}
  // bodice
  x.fillStyle="#b6a8ee";x.beginPath();x.roundRect(-8,-50,16,14,4);x.fill();x.fillStyle="#e8f4ff";x.fillRect(-2,-50,4,13);
  // puffy sleeves + gloves
  const arm=air?-1:run*.4;x.fillStyle="#c8bcf2";x.beginPath();x.arc(-10,-46,6,0,7);x.arc(10,-46,6,0,7);x.fill();
  x.strokeStyle="#fff";x.lineWidth=5;x.lineCap="round";x.beginPath();x.moveTo(-12,-43);x.lineTo(-17,-36+arm*10);x.moveTo(12,-43);x.lineTo(17,-36-arm*10);x.stroke();
  // collar
  x.fillStyle="#dff0ff";x.beginPath();x.moveTo(-12,-50);x.quadraticCurveTo(-14,-62,-4,-56);x.lineTo(4,-56);x.quadraticCurveTo(14,-62,12,-50);x.fill();
  // head photo
  if(head&&head.naturalWidth){const hh=50,hw=hh*head.naturalWidth/head.naturalHeight;x.save();if(dir<0)x.scale(-1,1);x.drawImage(head,-hw/2,-52-hh+4,hw,hh);x.restore();}
  x.restore();
}
function drawSlime(x,px,py,t,sq,col){x.save();x.translate(px,py);const b=Math.abs(Math.sin(t*8))*3;x.scale(1+sq*.5,1-sq*.7);
  x.fillStyle=col||"#9a7ae0";x.beginPath();x.moveTo(-20,0);x.quadraticCurveTo(-22,-30-b,0,-32-b);x.quadraticCurveTo(22,-30-b,20,0);x.closePath();x.fill();
  x.fillStyle="rgba(255,255,255,.35)";x.beginPath();x.ellipse(-8,-22-b,4,6,-.4,0,7);x.fill();
  x.fillStyle="#fff";x.beginPath();x.arc(-7,-16-b,5,0,7);x.arc(7,-16-b,5,0,7);x.fill();x.fillStyle="#2b1f40";x.beginPath();x.arc(-6,-15-b,2.4,0,7);x.arc(8,-15-b,2.4,0,7);x.fill();
  x.strokeStyle="#2b1f40";x.lineWidth=2;x.beginPath();x.moveTo(-12,-23-b);x.lineTo(-3,-20-b);x.moveTo(12,-23-b);x.lineTo(3,-20-b);x.stroke();
  x.beginPath();x.arc(0,-7-b,3,Math.PI,0);x.stroke();x.restore();}
function rainbowArc(x,cx,cy,r,a=1,lw=10){const cols=["#ff5d7a","#ff9f43","#ffe066","#6ddc7a","#5cc8f5","#6a7cf0","#b07cf0"];x.globalAlpha=Math.max(0,a);cols.forEach((c,i)=>{const rr=r-i*lw;if(rr<=1)return;x.strokeStyle=c;x.lineWidth=lw;x.beginPath();x.arc(cx,cy,rr,Math.PI,0);x.stroke();});x.globalAlpha=1;}
let SR_RUN=0;
function startSoiRoad(){
  mode="soiroad";clearGame();show(null);field.className="soiroad";hud("👸 퍼레이드 가는 길");SR_RUN++;
  const cv=el(`<canvas class="tomicv srcv"></canvas>`);field.appendChild(cv);const x=cv.getContext("2d");
  const ui=el(`<div class="tui sr-ui"><span class="t-ac sr-st">⭐ 0</span><span class="t-ac sr-qn">🧩 0</span><div class="t-prog"><i></i><b class="t-me sr-me">👸</b>${["🏠","🏫","🎡","🎉"].map((e,i)=>`<em style="left:${[0,33,66,99][i]}%">${e}</em>`).join("")}</div><span class="t-pw sr-pw"></span></div>`);field.appendChild(ui);
  const pad=el(`<div class="sr-pad"><button class="sr-b sr-l">◀</button><button class="sr-b sr-r">▶</button></div>`);field.appendChild(pad);
  const jb=el(`<button class="t-jump sr-jump">⬆️<b>점프!</b><small>길게 누르면 높이</small></button>`);field.appendChild(jb);
  const banner=el(`<div class="sr-banner" hidden></div>`);field.appendChild(banner);
  let W=innerWidth,H=innerHeight,dpr=1;function fit(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;}fit();
  const onRs=()=>{if(!cv.isConnected){removeEventListener("resize",onRs);return;}fit();};addEventListener("resize",onRs);
  const GY=()=>Math.min(H*.74,H-150);
  const head=new Image();head.src=IMG.soiprincess;const pingIm={};SR_PINGS.forEach(([k])=>pingIm[k]=rpgImg(k));
  // ---------- seeded level ----------
  let seed=SR_RUN*9301+Math.floor(Math.random()*1000);const rnd=()=>{seed=(seed*16807)%2147483647;return (seed%10000)/10000;};
  const solids=[],oneway=[],springs=[],stars=[],slimes=[],npcs=[],qblocks=[],deco=[],rbridges=[];const WORLDS=[];let X=0;
  const ground=(len)=>{solids.push({x:X,y:0,w:len,h:3000,k:"g"});X+=len;};
  const gapW=(w)=>{X+=w;};
  const starRow=(x0,y,n,arc)=>{for(let i=0;i<n;i++)stars.push({x:x0+i*36,y:y-(arc?Math.sin(i/(n-1)*Math.PI)*60:0),got:0});};
  const qb=(x0,y)=>{const b={x:x0,y,w:42,h:42,k:"q",used:0,bump:0};solids.push(b);qblocks.push(b);return b;};
  const brick=(x0,y)=>solids.push({x:x0,y,w:42,h:42,k:"b",bump:0});
  const CH={
    flatQ(){const x0=X;ground(460);brick(x0+150,-150);qb(x0+192,-150);brick(x0+234,-150);if(rnd()<.5)qb(x0+340,-150);starRow(x0+150,-215,4);},
    gap(){const x0=X;ground(200);starRow(x0+150,-90,3,1);gapW(90+Math.floor(rnd()*50));ground(160);},
    stairs(){const x0=X;ground(520);for(let s=0;s<3;s++)for(let h=0;h<=s;h++)solids.push({x:x0+120+s*42,y:-42*(h+1),w:42,h:42,k:"b"});for(let s=0;s<3;s++)for(let h=0;h<=2-s;h++)solids.push({x:x0+300+s*42,y:-42*(h+1),w:42,h:42,k:"b"});starRow(x0+150,-190,6,1);},
    spring(){const x0=X;ground(520);springs.push({x:x0+130,sq:0});oneway.push({x:x0+190,y:-300,w:220,k:"cloud"});starRow(x0+200,-345,6);qb(x0+290,-450);},
    enemy(){const x0=X;ground(560);const n=rnd()<.5?1:2;for(let i=0;i<n;i++)slimes.push({x:x0+260+i*170,y:0,min:x0+160,max:x0+520,dir:-1,alive:1,sq:0});starRow(x0+180,-110,5,1);},
    rbridge(){const x0=X;ground(180);const w=280;rbridges.push({x:X,w});oneway.push({x:X,y:0,w,k:"rainbow"});starRow(X+40,-110,6,1);X+=w;ground(200);},
    high(){const x0=X;ground(480);oneway.push({x:x0+120,y:-120,w:120,k:"cloud"});oneway.push({x:x0+280,y:-210,w:120,k:"cloud"});qb(x0+320,-350);starRow(x0+130,-170,3);}
  };
  const NAMES=[["home","🏠 소이네 동네"],["kinder","🏫 무지개 유치원"],["park","🎡 놀이공원 퍼레이드"]];
  NAMES.forEach(([k,n],wi)=>{const x0=X;WORLDS.push({k,n,x0});ground(wi===0?560:420);
    if(wi===0)deco.push({k:"house",x:120});if(wi===1)deco.push({k:"school",x:x0+60});if(wi===2)deco.push({k:"gate",x:x0+60});
    const seq=srShuffle(["flatQ","gap","stairs","spring","enemy","rbridge","high"]);let qn=0;
    seq.forEach((c,i)=>{CH[c]();if(i===3){const nx=X;ground(380);npcs.push({x:nx+220,k:SR_PINGS[wi===2?2:wi][0],done:0});}
      if(wi===2&&i===5){const nx=X;ground(380);npcs.push({x:nx+220,k:"eclipse",done:0});}});
    ground(260);WORLDS[wi].x1=X;
    for(let d=x0+300;d<X-200;d+=380+Math.floor(rnd()*200))deco.push({k:wi===0?(rnd()<.5?"tree":"bush"):wi===1?(rnd()<.4?"slide":rnd()<.5?"flowers":"tree"):(rnd()<.35?"balloons":rnd()<.5?"lamp":"carousel"),x:d});
  });
  ground(700);const END=X-500;deco.push({k:"parade",x:END});
  // ---------- state ----------
  const P={x:80,y:0,vx:0,vy:0,dir:1,ground:false,coy:0,buf:0,jumps:0,hurt:0,inv:0,stop:false,done:false,lastSafe:80,bubble:0,wings:0,shield:0,shoes:0,magnet:0,rb:0};
  const keys={l:0,r:0,j:0};let t=0,last=performance.now(),cam=0,starsN=0,solved=0,streak=0,pingTurn=0,curW=-1,shake=0,firstHurt=1;
  const parts=[],floaters=[],trail=[];window.__sr={P,qblocks,npcs,END,WORLDS,keys,solids};
  const say2=(s,r="hachu",e="😄")=>speakAs(r,s,e);
  // ---------- input ----------
  const hold=(btn,k)=>{const dn=e=>{e.preventDefault();e.stopPropagation();audio();try{btn.setPointerCapture(e.pointerId);}catch(_){}keys[k]=1;btn.classList.add("on");if(k==="j")jumpPress();};
    const up=e=>{keys[k]=0;btn.classList.remove("on");if(k==="j")jumpRelease();};btn.addEventListener("pointerdown",dn);btn.addEventListener("pointerup",up);btn.addEventListener("pointercancel",up);btn.addEventListener("lostpointercapture",up);};
  hold(pad.querySelector(".sr-l"),"l");hold(pad.querySelector(".sr-r"),"r");hold(jb,"j");
  const kd=e=>{if(!cv.isConnected){removeEventListener("keydown",kd);removeEventListener("keyup",kd);return;}const dn=e.type==="keydown";
    if(e.key==="ArrowLeft")keys.l=dn?1:0;else if(e.key==="ArrowRight")keys.r=dn?1:0;else if(e.code==="Space"||e.key==="ArrowUp"){if(dn&&!e.repeat)jumpPress();if(!dn)jumpRelease();keys.j=dn?1:0;}else return;e.preventDefault();};
  addEventListener("keydown",kd);addEventListener("keyup",kd);
  function jumpPress(){if(P.stop||P.done||P.bubble>0)return;P.buf=.14;if(!P.ground&&P.coy<=0&&P.wings>0&&P.jumps<2){P.vy=-700;P.jumps=2;tone(900,.15,"triangle",.12,0,1500);puff(P.x,P.y-30,"🪽");P.buf=0;}}
  function jumpRelease(){if(P.vy<-260)P.vy=-260;}
  function doJump(){P.vy=-(P.shoes>0?900:780);P.ground=false;P.coy=0;P.buf=0;P.jumps=1;tone(420,.12,"square",.06,0,900);for(let i=0;i<5;i++)parts.push({x:P.x,y:P.y,vx:(Math.random()-.5)*140,vy:-Math.random()*60,l:.35,c:"#fff",r:3});}
  function puff(px,py,e,n=5){for(let i=0;i<n;i++)parts.push({x:px,y:py,vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,l:.8,e});}
  function setPw(){ui.querySelector(".sr-pw").textContent=(P.wings>0?"🪽":"")+(P.shield>0?"⭐":"")+(P.shoes>0?"👟":"")+(P.magnet>0?"🌙":"")+(P.rb>0?"🌈":"");}
  function showBanner(s,ms=2600){banner.textContent=s;banner.hidden=false;banner.classList.remove("go");void banner.offsetWidth;banner.classList.add("go");timers.push(setTimeout(()=>banner.hidden=true,ms));}
  // ---------- events ----------
  async function hitQ(b){if(b.used)return;b.used=1;b.bump=1;P.stop=true;P.vx=0;tone(520,.08,"square",.1);tone(780,.12,"square",.1,.08);
    puff(b.x+21,b.y-10,"❓",3);const Q=srNext();const pi=pingTurn++;await new Promise(r=>timers.push(setTimeout(r,350)));if(!cv.isConnected)return;
    const res=await srAsk(field,Q,pi);if(!cv.isConnected)return;solved++;streak=res.tries===1?streak+1:0;
    // reward: rainbow burst + stars
    for(let i=0;i<6;i++){stars.push({x:b.x+21+(i-2.5)*34,y:b.y-60-Math.abs(i-2.5)*-8,got:0,pop:1});}
    floaters.push({t:"🌈 딩동댕!",x:b.x+21,y:b.y-40,l:1.6});parts.push({rbw:1,x:b.x+21,y:b.y-10,l:1.6});
    if(streak>0&&streak%3===0){P.rb=9;showBanner("🌈 무지개 파워! 🌈",2200);say2("세 문제 연속 정답! 무지개 파워! 슝슝 달려요!","hachu","🤩");}
    P.stop=false;setPw();}
  async function meetPing(n){n.done=1;P.stop=true;P.vx=0;const nm=SR_PINGS.find(p=>p[0]===n.k)[1];
    const LINES={hachu:[2,3],diana:[4,0],aurora:[5,1],eclipse:[6,7]}[n.k];
    const ov=el(`<div class="sr-play"><div class="sr-stage"><img class="sr-pp" src="${pingIm[n.k].src}"><img class="sr-ps" src="${head.src}"></div><div class="sr-kara"></div><div class="sr-tap">${nm}를 톡톡 눌러 봐요! ♪</div></div>`);field.appendChild(ov);
    const pp=ov.querySelector(".sr-pp"),kara=ov.querySelector(".sr-kara");pp.onpointerdown=e=>{e.stopPropagation();pp.classList.remove("jmp");void pp.offsetWidth;pp.classList.add("jmp");instr("triangle",mf(72+Math.floor(Math.random()*12)),audio().currentTime,.35,.16);const r=pp.getBoundingClientRect();bubble(r.left,r.top,["♪","랄라~","반짝!","💖"][Math.floor(Math.random()*4)]);};
    await say2(`소이야, 안녕! 나는 ${nm}야! 나랑 같이 놀아볼래?`,"hachu","🤗");if(!cv.isConnected)return;await speakAs("soi","와, 재밌겠다!","🤩");if(!cv.isConnected)return;
    await say2("그럼 내가 노래 불러 줄게! 같이 춤춰요!","hachu","🎉");if(!cv.isConnected)return;
    ov.classList.add("dance");const ms=srSing(LINES,mk=>{const ln=SONG.lines[mk.li];if(mk.si===0)kara.innerHTML=[...ln.t].map(c=>c===" "?"&nbsp;":`<span>${c}</span>`).join("");const sp=kara.querySelectorAll("span")[mk.si];if(sp)sp.classList.add("on");
      const no=el(`<i class="sr-note">${["♪","♫","🌈","♬"][mk.si%4]}</i>`);no.style.left=(20+Math.random()*60)+"%";ov.appendChild(no);setTimeout(()=>no.remove(),1500);});
    await new Promise(r=>timers.push(setTimeout(r,window.__fast?300:ms+200)));if(!cv.isConnected)return;
    const gift={hachu:["wings","🪽 하츄핑 날개! 공중에서 한 번 더 점프!"],diana:["shield","⭐ 다이아나핑 별 방패! 슬라임에 닿아도 괜찮아요!"],aurora:["shoes","🌈 오로라핑 무지개 구두! 더 높이 점프!"],eclipse:["magnet","🌙 이클립스핑 달빛 자석! 별이 쏙쏙 따라와요!"]}[n.k];
    if(gift[0]==="wings")P.wings=99999;if(gift[0]==="shield")P.shield=25;if(gift[0]==="shoes")P.shoes=30;if(gift[0]==="magnet")P.magnet=30;
    sfx.yay();confetti();await say2("재밌었다! 선물이야! "+gift[1].slice(2),"hachu","💖");ov.classList.add("bye");setTimeout(()=>ov.remove(),500);floaters.push({t:gift[1],x:P.x,y:P.y-110,l:2.2});P.stop=false;setPw();}
  function enterWorld(i){curW=i;const w=WORLDS[i];showBanner(w.n);
    if(i===0)say2("소이 공주님, 오늘은 놀이공원 퍼레이드 가는 날! 집에서 출발해서 유치원 들렀다가 퍼레이드까지 가요! 물음표 상자를 머리로 콩! 하면 수수께끼가 나와요!","narr","❗");
    if(i===1)say2("유치원에 도착했어요! 선생님, 안녕하세요! 친구들이랑 수수께끼 놀이 하고 가요!","narr","🎉");
    if(i===2)say2("와! 놀이공원이다! 퍼레이드가 곧 시작해요! 끝까지 가 봐요!","narr","🤩");}
  // ---------- physics ----------
  const PW=24,PH=92;
  function rectHit(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
  function step(dt){
    t+=dt;shake=Math.max(0,shake-dt*4);for(const k of["hurt","inv","shield","shoes","magnet","rb"])if(P[k]>0)P[k]-=dt;if(P.coy>0)P.coy-=dt;if(P.buf>0)P.buf-=dt;
    for(const b of solids)if(b.bump>0)b.bump=Math.max(0,b.bump-dt*5);for(const s of springs)s.sq=Math.max(0,s.sq-dt*4);
    const wi=WORLDS.findIndex(w=>P.x>=w.x0&&P.x<w.x1);if(wi>=0&&wi!==curW)enterWorld(wi);
    if(P.done)return;
    if(P.bubble>0){P.bubble-=dt;P.y+=(-200-P.y)*dt*2.5;P.x+=(P.lastSafe-P.x)*dt*2.5;if(P.bubble<=0){P.x=P.lastSafe;P.y=-60;P.vy=0;P.vx=0;}return;}
    const max=(P.rb>0?360:250),acc=1500;
    if(!P.stop){if(keys.l&&!keys.r){P.vx=Math.max(-max,P.vx-acc*dt);P.dir=-1;}else if(keys.r&&!keys.l){P.vx=Math.min(max,P.vx+acc*dt);P.dir=1;}else P.vx*=Math.pow(.0008,dt);
      if(P.buf>0&&(P.ground||P.coy>0))doJump();}else P.vx*=Math.pow(.0001,dt);
    // x move
    P.x+=P.vx*dt;let box={x:P.x-PW/2,y:P.y-PH,w:PW,h:PH};
    for(const b of solids){if(b.x>P.x+300||b.x+b.w<P.x-300)continue;if(rectHit(box,b)){if(P.vx>0)P.x=b.x-PW/2-.01;else if(P.vx<0)P.x=b.x+b.w+PW/2+.01;P.vx=0;box.x=P.x-PW/2;}}
    if(P.x<20)P.x=20;
    // y move
    const prevY=P.y;P.vy+=(P.vy>0?2400:2000)*dt;if(P.vy>1100)P.vy=1100;P.y+=P.vy*dt;box={x:P.x-PW/2,y:P.y-PH,w:PW,h:PH};const wasG=P.ground;P.ground=false;
    for(const b of solids){if(b.x>P.x+300||b.x+b.w<P.x-300)continue;if(rectHit(box,b)){
        if(P.vy>=0||b.k==="g"){P.y=b.y;P.vy=0;P.ground=true;}else{P.y=b.y+b.h+PH;P.vy=60;b.bump=1;if(b.k==="q")hitQ(b);else{tone(200,.06,"square",.08);puff(b.x+21,b.y,"✨",2);}
          for(const s of stars)if(!s.got&&Math.abs(s.x-(b.x+21))<30&&s.y<b.y&&s.y>b.y-60)collect(s);}
        box.y=P.y-PH;}}
    if(P.vy>=0)for(const o of oneway){if(P.x>o.x-6&&P.x<o.x+o.w+6&&prevY<=o.y+2&&P.y>=o.y){P.y=o.y;P.vy=0;P.ground=true;}}
    if(P.ground){if(!wasG){tone(160,.05,"sine",.08);}P.jumps=0;P.coy=.1;const onG=solids.find(b=>b.k==="g"&&P.x>b.x+20&&P.x<b.x+b.w-20&&Math.abs(P.y-b.y)<2);if(onG)P.lastSafe=P.x;}
    // springs
    for(const s of springs)if(Math.abs(P.x-s.x)<28&&P.vy>=0&&P.y>=-22&&P.y<=4){P.vy=-1320;P.ground=false;P.jumps=1;s.sq=1;tone(300,.35,"sine",.14,0,1400);parts.push({rbw:1,x:s.x,y:-10,l:1.2});floaters.push({t:"🌈 무지개 점프!",x:P.x,y:P.y-120,l:1.2});}
    // fall
    if(P.y>500){window.__srFalls=(window.__srFalls||[]).concat([[Math.round(P.x),Math.round(P.lastSafe)]]);P.bubble=1.4;P.vy=0;starsN=Math.max(0,starsN-1);tone(600,.4,"sine",.12,0,1200);floaters.push({t:"💖 하츄핑 비눗방울!",x:P.x,y:-200,l:1.4});say2("앗! 하츄핑이 하트 비눗방울로 구해 줬어요!","hachu","💖");}
    // stars
    for(const s of stars){if(s.got)continue;if(P.magnet>0&&Math.abs(s.x-P.x)<220&&Math.abs(s.y-(P.y-40))<220){s.x+=(P.x-s.x)*dt*6;s.y+=(P.y-40-s.y)*dt*6;}
      if(Math.abs(s.x-P.x)<26&&s.y>P.y-PH-14&&s.y<P.y+10)collect(s);}
    // slimes
    for(const m of slimes){if(!m.alive){m.sq=Math.min(1,m.sq+dt*4);continue;}if(P.stop)continue;m.x+=m.dir*55*dt;if(m.x<m.min||m.x>m.max)m.dir*=-1;
      if(Math.abs(m.x-P.x)<30&&P.y>m.y-40&&P.y-PH<m.y){
        if((P.vy>0&&P.y<m.y-14)||P.rb>0||P.shield>0){m.alive=0;P.vy=P.vy>0?-560:P.vy;sfx.pop();puff(m.x,m.y-20,"⭐",6);floaters.push({t:P.rb>0?"🌈 무지개 쾅!":"콩! 슬라임 안녕~",x:m.x,y:m.y-60,l:1.2});starsN+=2;}
        else if(P.inv<=0){P.inv=1.4;P.hurt=.5;P.vx=(P.x<m.x?-1:1)*380;P.vy=-380;shake=1;starsN=Math.max(0,starsN-1);tone(220,.2,"square",.1,0,120);floaters.push({t:"앗! 💫",x:P.x,y:P.y-110,l:1});
          if(firstHurt){firstHurt=0;say2("앗! 슬라임은 위에서 콩! 밟아 주면 돼요!","hachu","😲");}}}}
    // npcs
    for(const n of npcs)if(!n.done&&Math.abs(n.x-P.x)<40&&!P.stop)meetPing(n);
    if(P.x>=END&&!P.done)finale();
    // camera
    const target=P.x-W*.38+P.dir*40;cam+=(target-cam)*Math.min(1,dt*5);if(cam<0)cam=0;
    if(P.rb>0&&Math.random()<.8)trail.push({x:P.x-P.dir*10,y:P.y-30,l:.6,h:(t*400)%360});
    for(let i=trail.length-1;i>=0;i--){trail[i].l-=dt;if(trail[i].l<=0)trail.splice(i,1);}
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.l-=dt;if(!q.rbw){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=500*dt;}if(q.l<=0)parts.splice(i,1);}
    for(let i=floaters.length-1;i>=0;i--){floaters[i].l-=dt;if(floaters[i].l<=0)floaters.splice(i,1);}
    ui.querySelector(".sr-st").textContent=`⭐ ${starsN}`;ui.querySelector(".sr-qn").textContent=`🧩 ${solved}`;const pr=Math.max(0,Math.min(1,P.x/END));ui.querySelector(".t-prog i").style.width=pr*100+"%";ui.querySelector(".sr-me").style.left=pr*100+"%";setPw();
  }
  function collect(s){s.got=1;starsN++;tone(1100+(starsN%8)*70,.07,"square",.05);puff(s.x,s.y,"✨",2);}
  // ---------- finale: parade ----------
  function finale(){P.done=true;pad.hidden=true;jb.hidden=true;stopSong();
    const fin=el(`<div class="sr-fin"><div class="sr-fw"></div><div class="sr-rbw"></div><div class="sr-float"><div class="sr-car"><img class="sr-fs" src="${head.src}"><div class="sr-gown"></div>${SR_PINGS.map(([k],i)=>`<img class="sr-fp p${i}" src="${pingIm[k].src}">`).join("")}<img class="sr-fk" src="${kidPNG("jun")}"><img class="sr-fd" src="${dogPNG()}"></div><div class="sr-wheel w1"></div><div class="sr-wheel w2"></div></div>
      <div class="sr-kara big"></div><div class="sr-res" hidden><div class="sr-rt">🎉 소이 공주님 퍼레이드 대성공! 🎉</div><div class="sr-rs">⭐ 별 ${starsN}개 · 🧩 수수께끼 ${solved}개</div>
      <div class="me-b"><button class="pick" data-a="again">🔁 새 길로 또 가기</button><button class="pick" data-a="quiz">🧩 수수께끼 계속</button><button class="pick" data-a="menu">📋 놀이 목록</button></div></div></div>`);field.appendChild(fin);
    const fw=fin.querySelector(".sr-fw");const boom=()=>{if(!fin.isConnected)return;const b=el(`<i class="sr-boom">${["🎆","🎇","✨","🌈","💖"][Math.floor(Math.random()*5)]}</i>`);b.style.left=(5+Math.random()*90)+"%";b.style.top=(5+Math.random()*35)+"%";fw.appendChild(b);setTimeout(()=>b.remove(),1300);tone(200+Math.random()*300,.3,"sine",.05,0,60);};
    timers.push(setInterval(boom,450));sfx.yay();confetti();
    const kara=fin.querySelector(".sr-kara");
    say2("짜잔! 드디어 놀이공원 퍼레이드! 소이 공주님이 퍼레이드 마차를 타고 나가요! 티니핑 친구들이 노래를 불러요!","narr","🎉").then(()=>{if(!fin.isConnected)return;
      const ms=srSing([8,9,10,11,12,13,14,15],mk=>{const ln=SONG.lines[mk.li];if(mk.si===0)kara.innerHTML=[...ln.t].map(c=>c===" "?"&nbsp;":`<span>${c}</span>`).join("");const sp=kara.querySelectorAll("span")[mk.si];if(sp)sp.classList.add("on");});
      timers.push(setTimeout(()=>{if(!fin.isConnected)return;kara.hidden=true;fin.querySelector(".sr-res").hidden=false;confetti();sfx.yay();
        say2(`소이 공주님 최고! 별을 ${starsN}개 모으고, 수수께끼를 ${solved}개나 맞혔어요! 퍼레이드에서도 반짝반짝 빛나요!`,"narr","🤩");},window.__fast?400:ms+300));});
    fin.querySelector('[data-a=again]').onclick=()=>startSoiRoad();fin.querySelector('[data-a=quiz]').onclick=()=>startSoiQuiz();fin.querySelector('[data-a=menu]').onclick=()=>{clearGame();show("#menu");};}
  // ---------- draw ----------
  const SKY={home:["#7fd0ff","#e6f8ff"],kinder:["#8fd8ff","#fff3c4"],park:["#5b3f9a","#ff9fc8"]};
  function lerpC(a,b,k){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=(pa>>16)+((pb>>16)-(pa>>16))*k,g=((pa>>8)&255)+(((pb>>8)&255)-((pa>>8)&255))*k,bb=(pa&255)+((pb&255)-(pa&255))*k;return `rgb(${r|0},${g|0},${bb|0})`;}
  function drawDeco(d,gy){const X0=d.x;x.save();x.translate(X0,0);
    if(d.k==="house"){x.fillStyle="#ffd6e8";x.fillRect(0,-170,190,170);x.fillStyle="#ff6fa8";x.beginPath();x.moveTo(-20,-170);x.lineTo(95,-250);x.lineTo(210,-170);x.fill();x.fillStyle="#8a5a3a";x.fillRect(80,-80,40,80);x.fillStyle="#bfe8ff";x.fillRect(20,-130,40,36);x.fillRect(130,-130,40,36);
      x.fillStyle="#fff";x.font="bold 18px Jua,sans-serif";x.textAlign="center";x.fillText("🏠 소이네 집",95,-190);}
    else if(d.k==="school"){x.fillStyle="#fff3a8";x.fillRect(0,-220,300,220);x.fillStyle="#ff9f43";x.beginPath();x.moveTo(-15,-220);x.lineTo(150,-290);x.lineTo(315,-220);x.fill();
      for(let i=0;i<4;i++){x.fillStyle="#bfe8ff";x.fillRect(20+i*70,-180,48,40);}x.fillStyle="#6ac46a";x.fillRect(125,-90,50,90);rainbowArc(x,150,-240,60,1,5);
      x.fillStyle="#7a3fa0";x.font="bold 20px Jua,sans-serif";x.textAlign="center";x.fillText("무지개 유치원",150,-200);}
    else if(d.k==="gate"){x.fillStyle="#ff7ab8";x.fillRect(0,-260,24,260);x.fillRect(236,-260,24,260);rainbowArc(x,130,-250,130,1,9);x.fillStyle="#fff";x.font="bold 22px Jua,sans-serif";x.textAlign="center";x.fillText("🎡 놀이공원",130,-200);}
    else if(d.k==="parade"){x.fillStyle="#ffd54d";x.fillRect(-20,-300,26,300);x.fillRect(260,-300,26,300);rainbowArc(x,133,-290,150,1,11);x.fillStyle="#fff";x.font="bold 26px Jua,sans-serif";x.textAlign="center";x.fillText("🎉 PARADE 🎉",133,-240);
      for(let i=0;i<8;i++){x.font="26px serif";x.fillText(["🎈","🎀","⭐","🎈"][i%4],-10+i*40,-320+Math.sin(t*3+i)*8);}}
    else if(d.k==="tree"){x.fillStyle="#8a5a3a";x.fillRect(-8,-90,16,90);x.fillStyle="#5ec46a";x.beginPath();x.arc(0,-110,42,0,7);x.arc(-28,-90,28,0,7);x.arc(28,-90,28,0,7);x.fill();x.font="16px serif";x.textAlign="center";x.fillText("🍎",-14,-110);x.fillText("🍎",18,-96);}
    else if(d.k==="bush"){x.fillStyle="#6ad07a";x.beginPath();x.arc(0,-18,24,0,7);x.arc(-24,-10,18,0,7);x.arc(24,-10,18,0,7);x.fill();x.font="14px serif";x.textAlign="center";x.fillText("🌼",-10,-24);x.fillText("🌸",14,-18);}
    else if(d.k==="slide"){x.strokeStyle="#ff6b6b";x.lineWidth=8;x.beginPath();x.moveTo(0,0);x.lineTo(0,-120);x.stroke();x.strokeStyle="#ffd54d";x.lineWidth=14;x.beginPath();x.moveTo(0,-110);x.quadraticCurveTo(60,-60,110,0);x.stroke();x.strokeStyle="#5cc8f5";x.lineWidth=5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-14,-20-i*22);x.lineTo(0,-20-i*22);x.stroke();}}
    else if(d.k==="flowers"){x.font="22px serif";x.textAlign="center";["🌷","🌻","🌸","🌼"].forEach((f,i)=>x.fillText(f,i*26-40,-8+Math.sin(t*2+i)*2));}
    else if(d.k==="balloons"){x.strokeStyle="#999";x.lineWidth=1;for(let i=0;i<5;i++){const bx=(i-2)*16,by=-150-Math.abs(i-2)*-10+Math.sin(t*2+i)*6;x.beginPath();x.moveTo(0,-40);x.lineTo(bx,by);x.stroke();x.fillStyle=["#ff6b8b","#ffd54d","#6ddc7a","#5cc8f5","#b07cf0"][i];x.beginPath();x.ellipse(bx,by-14,12,16,0,0,7);x.fill();}x.fillStyle="#ffb3d1";x.fillRect(-14,-40,28,40);}
    else if(d.k==="lamp"){x.fillStyle="#5a4a7a";x.fillRect(-4,-140,8,140);x.fillStyle="#ffe680";x.shadowColor="#ffe680";x.shadowBlur=20;x.beginPath();x.arc(0,-148,12,0,7);x.fill();x.shadowBlur=0;}
    else if(d.k==="carousel"){x.fillStyle="#ff8ac0";x.beginPath();x.moveTo(-70,-130);x.lineTo(0,-180);x.lineTo(70,-130);x.fill();x.fillStyle="#fff1f8";x.fillRect(-64,-130,128,10);for(let i=0;i<4;i++){const hx=-48+i*32;x.strokeStyle="#e0b040";x.lineWidth=3;x.beginPath();x.moveTo(hx,-120);x.lineTo(hx,-20);x.stroke();x.font="22px serif";x.textAlign="center";x.fillText(i%2?"🦄":"🐴",hx,-48+Math.sin(t*4+i)*10);}x.fillStyle="#ffd54d";x.fillRect(-70,-12,140,12);}
    x.restore();}
  function draw(){
    x.setTransform(dpr,0,0,dpr,0,0);const gy=GY();const sx=shake>0?(Math.random()-.5)*10*shake:0;
    // sky blend between worlds
    let wi=Math.max(0,WORLDS.findIndex(w=>P.x<w.x1));if(P.x>=WORLDS[2].x1)wi=2;const w=WORLDS[wi];const nxt=WORLDS[Math.min(2,wi+1)];const k=wi<2?Math.max(0,Math.min(1,(P.x-(w.x1-500))/500)):0;
    const s0=SKY[w.k],s1=SKY[nxt.k];const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,lerpC(s0[0],s1[0],k));g.addColorStop(1,lerpC(s0[1],s1[1],k));x.fillStyle=g;x.fillRect(0,0,W,H);
    // sun / moon, big sky rainbows
    if(w.k!=="park"){x.fillStyle="#fff3a0";x.beginPath();x.arc(W*.82,90,34,0,7);x.fill();}else{x.fillStyle="#fff";x.font="40px serif";x.textAlign="center";x.fillText("🌙",W*.85,100);for(let i=0;i<30;i++){x.fillStyle=`rgba(255,255,255,${.4+.4*Math.sin(t*3+i)})`;x.fillRect((i*137)%W,(i*71)%(gy*.6),2,2);}}
    for(let i=0;i<3;i++){const rx=((i*900+300-cam*.15)%(2700)+2700)%2700-400;rainbowArc(x,rx,gy-40,260+i*30,.35+.1*Math.sin(t+i),12);}
    x.fillStyle="rgba(255,255,255,.9)";for(let i=0;i<7;i++){const cx=((i*330-cam*.25+t*8)%(W+400)+W+400)%(W+400)-200;const cy=60+(i%3)*45;x.beginPath();x.arc(cx,cy,26,0,7);x.arc(cx+26,cy-10,30,0,7);x.arc(cx+54,cy,24,0,7);x.fill();}
    // far hills
    x.fillStyle=w.k==="park"?"#7a5aa8":"#9fe09a";x.beginPath();x.moveTo(0,gy);for(let i=0;i<=16;i++){x.lineTo(i*W/16,gy-60-Math.sin(i*1.3+cam*.003)*30);}x.lineTo(W,gy);x.fill();
    if(w.k==="park"){// ferris wheel far
      const fx=((1400-cam*.3)%1800+1800)%1800-300,fy=gy-200;x.strokeStyle="#ffd6f0";x.lineWidth=3;x.beginPath();x.arc(fx,fy,120,0,7);x.stroke();for(let i=0;i<10;i++){const a=t*.4+i*Math.PI/5;x.beginPath();x.moveTo(fx,fy);x.lineTo(fx+Math.cos(a)*120,fy+Math.sin(a)*120);x.stroke();x.fillStyle=["#ff6b8b","#ffd54d","#6ddc7a","#5cc8f5","#b07cf0"][i%5];x.beginPath();x.arc(fx+Math.cos(a)*120,fy+Math.sin(a)*120+8,10,0,7);x.fill();}
      x.beginPath();x.moveTo(fx-60,gy);x.lineTo(fx,fy);x.lineTo(fx+60,gy);x.stroke();
      const cxx=((2200-cam*.3)%1800+1800)%1800-300;x.fillStyle="#c8a8f0";x.fillRect(cxx-80,gy-180,160,180);[[-80,60],[0,90],[80,60]].forEach(([o,hh])=>{x.fillRect(cxx+o-14,gy-180-hh,28,hh);x.fillStyle="#ff7ab8";x.beginPath();x.moveTo(cxx+o-20,gy-180-hh);x.lineTo(cxx+o,gy-220-hh);x.lineTo(cxx+o+20,gy-180-hh);x.fill();x.fillStyle="#c8a8f0";});}
    x.save();x.translate(-cam+sx,gy);
    for(const d of deco)if(d.x>cam-400&&d.x<cam+W+200)drawDeco(d,gy);
    // rainbow bridges
    for(const r of rbridges)if(r.x<cam+W+50&&r.x+r.w>cam-50){const cols=["#ff5d7a","#ff9f43","#ffe066","#6ddc7a","#5cc8f5","#6a7cf0","#b07cf0"];cols.forEach((c,i)=>{x.strokeStyle=c;x.lineWidth=6;x.beginPath();x.moveTo(r.x,i*6+3);x.quadraticCurveTo(r.x+r.w/2,60+i*6,r.x+r.w,i*6+3);x.stroke();x.fillStyle=c;x.fillRect(r.x,i*5-2,r.w,5);});x.fillStyle="rgba(255,255,255,.6)";x.fillRect(r.x,-3,r.w,2);
      for(let i=0;i<3;i++){x.font="20px serif";x.textAlign="center";x.fillText("✨",r.x+r.w*(.2+i*.3),-16+Math.sin(t*4+i)*5);}}
    // ground & blocks
    const gcol={home:["#7bd66a","#a86a3a"],kinder:["#8fe07a","#c08a5a"],park:["#ff9ad0","#8a5ab0"]};
    for(const b of solids){if(b.x+b.w<cam-60||b.x>cam+W+60)continue;const by=b.y-(b.bump||0)*10;
      if(b.k==="g"){const ww=WORLDS.find(z=>b.x>=z.x0-1&&b.x<z.x1)||WORLDS[2];const [top,dirt]=gcol[ww.k];x.fillStyle=dirt;x.fillRect(b.x,0,b.w,H);x.fillStyle="rgba(0,0,0,.08)";for(let i=b.x+20;i<b.x+b.w;i+=60)x.fillRect(i,30,30,14);
        x.fillStyle=top;x.beginPath();x.roundRect(b.x-2,-6,b.w+4,18,8);x.fill();}
      else if(b.k==="q"){x.fillStyle=b.used?"#c8a878":"#ffc93c";x.strokeStyle=b.used?"#8a6a48":"#c47a00";x.lineWidth=3;x.beginPath();x.roundRect(b.x,by,b.w,b.h,6);x.fill();x.stroke();
        if(!b.used){x.fillStyle="#fff";x.font="bold 28px Jua,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("?",b.x+21,by+22+Math.sin(t*5)*2);x.textBaseline="alphabetic";x.fillStyle=`rgba(255,255,255,${.3+.3*Math.sin(t*6)})`;x.fillRect(b.x+4,by+4,8,8);}
        else{x.fillStyle="#fff";x.font="18px serif";x.textAlign="center";x.textBaseline="middle";x.fillText("🌈",b.x+21,by+22);x.textBaseline="alphabetic";}}
      else{x.fillStyle="#e0805a";x.strokeStyle="#9a4a2a";x.lineWidth=2;x.beginPath();x.roundRect(b.x,by,b.w,b.h,4);x.fill();x.stroke();x.beginPath();x.moveTo(b.x,by+21);x.lineTo(b.x+b.w,by+21);x.moveTo(b.x+21,by);x.lineTo(b.x+21,by+21);x.moveTo(b.x+10,by+21);x.lineTo(b.x+10,by+42);x.moveTo(b.x+32,by+21);x.lineTo(b.x+32,by+42);x.stroke();}}
    for(const o of oneway)if(o.k==="cloud"&&o.x<cam+W+50&&o.x+o.w>cam-50){x.fillStyle="#fff";x.beginPath();for(let i=0;i<=o.w;i+=30)x.arc(o.x+i,o.y+6,18,0,7);x.fill();x.fillStyle="rgba(180,200,255,.5)";x.fillRect(o.x-10,o.y+14,o.w+20,6);}
    // springs
    for(const s of springs){const h=24-s.sq*12;x.fillStyle="#8a8aa0";for(let i=0;i<3;i++)x.fillRect(s.x-12,-h+i*(h/3),24,3);const cols=["#ff5d7a","#ffe066","#6ddc7a","#5cc8f5","#b07cf0"];cols.forEach((c,i)=>{x.fillStyle=c;x.fillRect(s.x-22,-h-14+i*2.6,44,2.8);});x.font="16px serif";x.textAlign="center";x.fillText("⬆",s.x,-h-20+Math.sin(t*6)*3);}
    // stars
    x.textAlign="center";x.textBaseline="middle";for(const s of stars)if(!s.got&&s.x>cam-30&&s.x<cam+W+30){x.font="24px serif";x.fillText("⭐",s.x,s.y+Math.sin(t*4+s.x*.05)*4);}x.textBaseline="alphabetic";
    // slimes
    for(const m of slimes){if(m.x<cam-60||m.x>cam+W+60)continue;if(!m.alive){if(m.sq<1){x.globalAlpha=1-m.sq;drawSlime(x,m.x,m.y,t,m.sq,"#c8b0f0");x.globalAlpha=1;}continue;}drawSlime(x,m.x,m.y,t,0);}
    // npcs
    for(const n of npcs){const im=pingIm[n.k];const by=Math.sin(t*3+n.x)*6;x.fillStyle="rgba(0,0,0,.12)";x.beginPath();x.ellipse(n.x,0,26,6,0,0,7);x.fill();
      if(im.naturalWidth){const h=86,ww=h*im.naturalWidth/im.naturalHeight;x.drawImage(im,n.x-ww/2,-h-6+by,ww,h);}
      if(!n.done){x.fillStyle="#fff";x.beginPath();x.roundRect(n.x-66,-140+by,132,30,14);x.fill();x.fillStyle="#d04a8a";x.font="bold 15px Jua,sans-serif";x.textAlign="center";x.fillText("같이 놀아볼래? 💖",n.x,-120+by);}}
    // rainbow bursts
    for(const q of parts)if(q.rbw){const k2=1-q.l/1.6;rainbowArc(x,q.x,q.y,30+k2*120,Math.min(1,q.l),6);}
    // trail
    for(const tr of trail){x.globalAlpha=tr.l*1.4;x.fillStyle=`hsl(${tr.h},95%,65%)`;x.beginPath();x.arc(tr.x,tr.y,12*tr.l+4,0,7);x.fill();}x.globalAlpha=1;
    // soi
    if(P.bubble>0){x.fillStyle="rgba(255,150,200,.35)";x.strokeStyle="#ff7ab8";x.lineWidth=3;x.beginPath();x.arc(P.x,P.y-50,62,0,7);x.fill();x.stroke();x.font="22px serif";x.textAlign="center";x.fillText("💖",P.x+46,P.y-100);}
    if(P.shield>0){x.strokeStyle=`rgba(255,230,90,${.5+.3*Math.sin(t*10)})`;x.lineWidth=4;x.beginPath();x.arc(P.x,P.y-48,58,0,7);x.stroke();}
    if(P.wings>0&&!P.ground){x.font="28px serif";x.textAlign="center";x.fillText("🪽",P.x-P.dir*26,P.y-70+Math.sin(t*30)*4);}
    if(!(P.inv>0&&Math.floor(t*14)%2))drawSoiP(x,P.x,P.y,1.12,P.dir,t,{run:P.ground&&Math.abs(P.vx)>30,air:!P.ground,rb:P.rb>0},head);
    for(const q of parts){if(q.rbw)continue;x.globalAlpha=Math.min(1,q.l*2);if(q.e){x.font="18px serif";x.textAlign="center";x.fillText(q.e,q.x,q.y);}else{x.fillStyle=q.c;x.beginPath();x.arc(q.x,q.y,q.r,0,7);x.fill();}}x.globalAlpha=1;
    for(const f of floaters){x.globalAlpha=Math.min(1,f.l);x.font="bold 18px Jua,sans-serif";x.textAlign="center";x.lineWidth=4;x.strokeStyle="#4a2a60";x.fillStyle="#fff36a";const yy=f.y-(2-f.l)*24;x.strokeText(f.t,f.x,yy);x.fillText(f.t,f.x,yy);}x.globalAlpha=1;
    x.restore();
    if(P.rb>0){x.fillStyle=`hsla(${(t*200)%360},90%,70%,.12)`;x.fillRect(0,0,W,H);}
  }
  function frame(now){if(!cv.isConnected)return;const dt=Math.max(0,Math.min(.033,(now-last)/1000));last=now;step(dt);draw();raf=requestAnimationFrame(frame);}
  raf=requestAnimationFrame(frame);
}
// endless riddle mode (no platforming) — one after another
function startSoiQuiz(){mode="soiquiz";clearGame();show(null);field.className="soiquiz";hud("🧩 수수께끼 계속!");
  const w=el(`<div class="sq-w"><div class="sq-sky"></div><div class="sq-top"><img class="sq-soi" src="${IMG.soiprincess}"><div class="sq-cnt">🧩 0</div></div><div class="sq-rb"></div></div>`);field.appendChild(w);
  for(let i=0;i<3;i++){const r=el(`<div class="sq-arc a${i}"></div>`);w.querySelector(".sq-rb").appendChild(r);}
  let n=0,pi=Math.floor(Math.random()*4);
  const loop=async()=>{while(w.isConnected){const Q=srNext();await srAsk(w,Q,pi++);if(!w.isConnected)return;n++;w.querySelector(".sq-cnt").textContent=`🧩 ${n}`;
    if(n%5===0){confetti();sfx.yay();await speakAs("hachu",`우와! 벌써 ${n}개나 맞혔어요! 소이 공주님 천재!`,"🤩");}}};
  speakAs("hachu","수수께끼 계속 놀이! 티니핑 친구들이 문제를 계속 내 줄게요!","🎉").then(loop);
}
