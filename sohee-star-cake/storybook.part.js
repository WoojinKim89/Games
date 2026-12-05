// =====================================================================
//  STORY LIBRARY: animated storybooks with character voices + quizzes + morals
// =====================================================================
// ---------- voices ----------
const VOX={list:[],male:null,female:null,best:null};
function loadVoices(){try{const all=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang));
  const score=v=>{const n=v.name;let s=0;if(/premium|enhanced|향상|natural|neural|wavenet/i.test(n))s+=50;if(/google/i.test(n))s+=20;if(/yuna|sora|heami|sunhi|jimin/i.test(n))s+=15;if(/siri/i.test(n))s+=30;if(!v.localService)s+=5;return s;};
  all.sort((a,b)=>score(b)-score(a));VOX.list=all;VOX.best=all[0]||null;
  VOX.male=all.find(v=>/minsu|injoon|hyunsu|jinho|male|남/i.test(v.name))||null;VOX.female=all.find(v=>v!==VOX.male)||VOX.best;}catch(e){}}
try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}catch(e){}
const ROLE={narr:{p:1.02,r:.94},grandpa:{p:.62,r:.82,m:1},bunny:{p:1.75,r:1.08},soi:{p:1.5,r:1.02},jun:{p:1.35,r:1.04},mom:{p:1.12,r:.94},dad:{p:.78,r:.92,m:1},rion:{p:1.6,r:1.12},
  elsa:{p:1.2,r:.93},cind:{p:1.28,r:.95},santa:{p:.55,r:.8,m:1},snow:{p:1.4,r:1.05},duck:{p:1.7,r:1.12},doctor:{p:.98,r:.93},police:{p:.82,r:.95,m:1},hachu:{p:1.8,r:1.1},rainbow:{p:.7,r:.95,m:1},mamaduck:{p:1.25,r:.92},owl:{p:.75,r:.85,m:1}};
function speakAs(role,text){return new Promise(res=>{let done=false;const fin=()=>{if(!done){done=true;res();}};
  try{speechSynthesis.cancel();const R=ROLE[role]||ROLE.narr;const u=new SpeechSynthesisUtterance(text.replace(/['’"“”]/g,""));u.lang="ko-KR";
    const v=R.m&&VOX.male?VOX.male:VOX.best;if(v)u.voice=v;u.pitch=R.p;u.rate=R.r;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);}catch(e){}
  setTimeout(fin,Math.max(1800,text.length*165));});}
// ---------- characters ----------
const _cache={};const cache=(k,f)=>_cache[k]||(_cache[k]=f());
const CHAR={
  soi:{n:"소이",h:()=>`<img src="${cache("soi",()=>kidPNG("sohee"))}">`},
  jun:{n:"준이",h:()=>`<img src="${cache("jun",()=>kidPNG("jun"))}">`},
  rion:{n:"리온",h:()=>`<img src="${cache("rion",()=>dogPNG())}">`,bark:1},
  mom:{n:"엄마",h:()=>`<img class="round" src="${IMG.eunface}">`},
  dad:{n:"아빠",h:()=>`<span class="ch-emo">👨</span>`},
  elsa:{n:"엘사",h:()=>`<img class="soft" src="${IMG.elsa2}">`},
  cind:{n:"신데렐라",h:()=>`<img src="${IMG.cinderella}">`},
  santa:{n:"산타 할아버지",h:()=>`<img class="round" src="${IMG.santaface}">`},
  hachu:{n:"하츄핑",h:()=>`<img src="${rpgImg("hachu").src}">`},
  rainbow:{n:"무지개 괴물",h:()=>`<img src="${IMG.rainbow}">`},
  grandpa:{n:"할아버지",h:(o)=>GRANDPA_SVG(o||{cane:1})},
  bunny:{n:"토끼",h:()=>BUNNY_SVG},
  duck:{n:"아기 오리",h:()=>DUCK_SVG(false)},
  mamaduck:{n:"엄마 오리",h:()=>DUCK_SVG(false)},
  snow:{n:"눈사람",h:()=>`<span class="ch-emo">⛄</span>`},
  doctor:{n:"의사 선생님",h:()=>`<span class="ch-emo">👩‍⚕️</span>`},
  police:{n:"경찰관",h:()=>`<span class="ch-emo">👮</span>`},
  owl:{n:"부엉이 선생님",h:()=>`<span class="ch-emo">🦉</span>`}
};
// ---------- the stories ----------
// page: {bg, fx, cast:[{c,x,y,w,in,idle,o,flip}], props:[{e,x,y,w,cls}], lines:[[who,text,emo]], quiz:{q,opts:[[t,e,ok]],ok,no,all}}
const STORIES=[
 {id:"grandpa",title:"할아버지와 토끼",cover:"👴🐰🚤",col:"#5fae6a",moral:"길을 걸을 때는 앞을 잘 보고 천천히! 다치면 꼭 어른에게 도움을 요청해요.",pages:[
  {bg:"meadow",fx:"petals",cast:[{c:"grandpa",x:6,y:26,w:40,in:"slideL",idle:"breathe"},{c:"bunny",x:58,y:44,w:28,in:"hopIn",idle:"hop"}],props:[{e:"🌳",x:78,y:4,w:16},{e:"🌼",x:4,y:82,w:7}],
   lines:[["narr","햇살 좋은 날, 할아버지가 지팡이를 짚고 숲길을 산책했어요."],["bunny","안녕하세요, 할아버지! 저랑 같이 놀아요!","💕"],["grandpa","허허, 귀여운 토끼로구나!"]],
   quiz:{q:"토끼의 귀는 어떻게 생겼을까요?",opts:[["길쭉한 귀","🐰",1],["동그란 귀","🐻",0]],ok:"딩동댕! 토끼는 귀가 길쭉해요!",no:"그건 곰 귀예요. 다시 골라 볼까요?"}},
  {bg:"forest",fx:"leaves",cast:[{c:"grandpa",o:{sad:1,hurt:1},x:22,y:34,w:40,in:"fallOver"},{c:"bunny",x:66,y:46,w:26,in:"hopIn",idle:"shake"}],props:[{e:"🪨",x:10,y:78,w:12},{e:"💥",x:30,y:58,w:12,cls:"pop"}],
   lines:[["narr","토끼를 따라가던 할아버지가 돌부리에 걸려 꽈당! 넘어졌어요."],["grandpa","아이고, 배야... 너무 아프구나.","💦"],["bunny","큰일 났다! 제가 도움을 불러올게요!","❗"]],
   quiz:{q:"많이 다쳤을 때는 누구를 불러야 할까요?",opts:[["구급차 119","🚑",1],["아이스크림 트럭","🍦",0]],ok:"맞아요! 119에 전화해서 구급차를 불러요!",no:"아이스크림은 나중에! 아플 때는 누구를 부를까요?"}},
  {bg:"hospital",fx:"sparkle",cast:[{c:"grandpa",o:{gown:1,bed:1},x:30,y:30,w:38,in:"popIn",idle:"sleep"},{c:"doctor",x:4,y:30,w:24,in:"slideL",idle:"breathe"}],props:[{e:"🩺",x:72,y:28,w:12},{e:"💤",x:58,y:14,w:10,cls:"float"}],
   lines:[["narr","구급차를 타고 병원에 왔어요. 의사 선생님이 할아버지 배를 살펴보았어요."],["doctor","걱정 마세요. 푹 자는 동안 배를 깨끗이 고쳐 드릴게요."],["narr","할아버지는 쿨쿨 자면서 수술을 받았어요."]],
   quiz:{q:"다 고친 배에 무엇을 붙여 줄까요?",opts:[["반창고 붕대","🩹",1],["사탕","🍭",0]],ok:"맞아요! 반창고를 붙이면 상처가 빨리 나아요.",no:"사탕은 다 나은 다음에~ 상처에는 무엇을 붙일까요?"}},
  {bg:"hospital",fx:"hearts",cast:[{c:"grandpa",o:{gown:1,band:1},x:26,y:24,w:40,in:"popIn",idle:"bounce"},{c:"bunny",x:68,y:46,w:24,in:"hopIn",idle:"hop"}],props:[{e:"🎉",x:6,y:8,w:14,cls:"pop"}],
   lines:[["grandpa","하나도 안 아프다! 이제 새 배를 사러 가야겠다!","😆"],["bunny","새 배요? 배가 또 있어요?","❓"]],
   quiz:{q:"할아버지가 산 '배'는 어떤 배일까요?",opts:[["타는 배","🚤",1],["먹는 배","🍐",1],["몸의 배","🫃",1]],all:1,ok:"정답은 바다에 타는 배! 우리말 '배'는 타는 배, 먹는 배, 몸의 배 모두 '배'예요!"}},
  {bg:"sea",fx:"bubbles",cast:[{c:"grandpa",o:{band:1},x:34,y:20,w:24,in:"sailIn",idle:"rock"},{c:"bunny",x:54,y:30,w:14,in:"sailIn",idle:"rock"}],props:[{e:"⛵",x:22,y:34,w:46,cls:"rock"},{e:"🌞",x:78,y:4,w:14},{e:"🐬",x:4,y:58,w:14,cls:"jump"}],
   lines:[["narr","할아버지는 반짝반짝 새 배에 토끼를 태우고 바다로 놀러 갔어요."],["grandpa","토끼야, 도와줘서 정말 고맙다!","💖"],["bunny","할아버지, 이제는 천천히 조심조심 걸어요!"]],
   quiz:{q:"다치지 않으려면 어떻게 걸어야 할까요?",opts:[["앞을 보고 천천히","👀",1],["눈 감고 뛰기","🙈",0]],ok:"딩동댕! 앞을 잘 보고 천천히 걸어요!",no:"눈 감고 뛰면 넘어져요! 다시 골라 볼까요?"}}]},
 {id:"teeth",title:"리온이의 양치 대작전",cover:"🐶🪥🦠",col:"#7fd6ff",moral:"밥 먹고 나면 꼭 이를 닦아요! 치카치카 하면 충치 세균이 도망가요.",pages:[
  {bg:"home",fx:"sparkle",cast:[{c:"rion",x:30,y:44,w:34,in:"hopIn",idle:"wag"},{c:"soi",x:4,y:30,w:24,in:"slideL",idle:"breathe"}],props:[{e:"🍰",x:70,y:56,w:14},{e:"🍬",x:84,y:66,w:10},{e:"🍭",x:72,y:30,w:12}],
   lines:[["narr","리온이는 달콤한 간식을 정말 좋아해요. 케이크, 사탕, 젤리까지 냠냠냠!"],["rion","멍멍! 너무 맛있어! 양치는 귀찮아!","😋"],["soi","리온아, 그러다 이가 아플 거야!"]],
   quiz:{q:"간식을 먹고 나면 무엇을 해야 할까요?",opts:[["이를 닦아요","🪥",1],["바로 잠자요","🛌",0]],ok:"딩동댕! 간식 먹고 나면 이를 닦아요!",no:"그냥 자면 세균이 좋아해요! 다시 골라 볼까요?"}},
  {bg:"night",fx:"stars",cast:[{c:"rion",x:34,y:44,w:32,in:"popIn",idle:"sleep"}],props:[{e:"🦠",x:20,y:30,w:12,cls:"wiggle"},{e:"🦠",x:60,y:24,w:10,cls:"wiggle"},{e:"🦠",x:74,y:40,w:12,cls:"wiggle"},{e:"🌙",x:80,y:4,w:12}],
   lines:[["narr","그날 밤, 리온이 입속에 충치 세균들이 몰려왔어요."],["rainbow","크크크! 이 안 닦은 이빨은 우리 놀이터다! 콕콕콕!","😈"],["narr","세균들이 이빨에 구멍을 콕콕 팠어요."]],
   quiz:{q:"충치 세균이 좋아하는 것은 무엇일까요?",opts:[["단 음식 찌꺼기","🍬",1],["깨끗한 이","✨",0]],ok:"맞아요! 세균은 이에 남은 단 음식을 좋아해요.",no:"깨끗한 이는 세균이 싫어해요! 다시 볼까요?"}},
  {bg:"home",fx:"rain",cast:[{c:"rion",x:30,y:42,w:34,in:"popIn",idle:"shake"},{c:"soi",x:4,y:30,w:24,in:"slideL",idle:"breathe"}],props:[{e:"😭",x:56,y:24,w:10,cls:"float"}],
   lines:[["rion","끄응... 이가 너무 아파! 낑낑!","😭"],["soi","리온아! 치과에 가 보자. 의사 선생님이 도와주실 거야."]],
   quiz:{q:"이가 아프면 어디에 가야 할까요?",opts:[["치과","🦷",1],["놀이터","🛝",0]],ok:"딩동댕! 이가 아프면 치과에 가요!",no:"놀이터는 다 나은 다음에~ 어디로 갈까요?"}},
  {bg:"hospital",fx:"bubbles",cast:[{c:"doctor",x:6,y:28,w:24,in:"slideL",idle:"breathe"},{c:"rion",x:40,y:40,w:32,in:"popIn",idle:"wag"}],props:[{e:"🪥",x:76,y:30,w:14,cls:"brush"},{e:"🫧",x:66,y:46,w:10,cls:"float"}],
   lines:[["doctor","리온아, 아~ 해 보자. 충치 세균을 치카치카 쫓아내자!"],["rion","아~! 멍! 하나도 안 무서워요!","💪"],["narr","치카치카 폭폭! 세균들이 으악 하고 도망갔어요."]],
   quiz:{q:"하루에 이를 몇 번 닦으면 좋을까요?",opts:[["밥 먹고 매번","🪥",1],["일주일에 한 번","📅",0]],ok:"맞아요! 밥 먹고 나면 매번 닦아요. 하루 세 번!",no:"일주일에 한 번이면 세균이 신나요! 다시 골라 볼까요?"}},
  {bg:"home",fx:"sparkle",cast:[{c:"rion",x:34,y:40,w:34,in:"hopIn",idle:"wag"},{c:"soi",x:4,y:30,w:24,in:"slideL",idle:"bounce"},{c:"jun",x:72,y:30,w:24,in:"slideR",idle:"bounce"}],props:[{e:"✨",x:46,y:30,w:10,cls:"pop"}],
   lines:[["narr","그날부터 리온이는 밥 먹고 나면 꼭 이를 닦았어요."],["rion","치카치카! 내 이빨 반짝반짝 보여?","😁"],["jun","우와! 리온이 이빨이 별처럼 반짝여!"]],
   quiz:{q:"이를 닦을 때 꼭 필요한 것은?",opts:[["칫솔과 치약","🪥",1],["숟가락","🥄",0]],ok:"딩동댕! 칫솔에 치약을 콩알만큼 짜서 닦아요!",no:"숟가락은 밥 먹을 때! 다시 골라 볼까요?"}}]},
 {id:"share",title:"소이의 나눔 쿠키",cover:"🍪💖👫",col:"#ffb04d",moral:"맛있는 건 나눠 먹으면 두 배로 행복해요!",pages:[
  {bg:"kitchen",fx:"sparkle",cast:[{c:"soi",x:20,y:30,w:28,in:"hopIn",idle:"breathe"},{c:"mom",x:62,y:22,w:24,in:"slideR",idle:"breathe"}],props:[{e:"🍪",x:44,y:62,w:12,cls:"pop"},{e:"🍪",x:52,y:66,w:10,cls:"pop"},{e:"🥛",x:84,y:62,w:10}],
   lines:[["mom","소이야, 엄마가 쿠키를 구웠어. 맛있게 먹으렴!","🍪"],["soi","우와! 쿠키다! 이거 다 내 거야!","😋"]],
   quiz:{q:"쿠키가 많으면 어떻게 하면 좋을까요?",opts:[["친구랑 나눠요","🤝",1],["혼자 다 먹어요","🙅",0]],ok:"딩동댕! 나눠 먹으면 더 맛있어요!",no:"혼자 다 먹으면 배가 아플 수도 있어요. 다시 볼까요?"}},
  {bg:"meadow",fx:"leaves",cast:[{c:"soi",x:6,y:30,w:26,in:"slideL",idle:"breathe"},{c:"jun",x:40,y:32,w:26,in:"slideR",idle:"shake"},{c:"hachu",x:70,y:44,w:22,in:"hopIn",idle:"shake"}],props:[],
   lines:[["narr","놀이터에 가니 준이와 하츄핑이 배가 고파 보였어요."],["jun","꼬르륵... 배고프다.","😢"],["hachu","하츄~ 나도 배고파...","💧"]],
   quiz:{q:"친구가 배고파 보이면 어떤 마음이 들까요?",opts:[["도와주고 싶어요","💗",1],["모른 척해요","😑",0]],ok:"맞아요! 친구를 도와주고 싶은 마음, 정말 예뻐요.",no:"모른 척하면 친구가 슬퍼요. 다시 생각해 볼까요?"}},
  {bg:"meadow",fx:"hearts",cast:[{c:"soi",x:30,y:28,w:30,in:"popIn",idle:"bounce"}],props:[{e:"🍪",x:20,y:60,w:12,cls:"pop"},{e:"🍪",x:66,y:60,w:12,cls:"pop"},{e:"🤔",x:56,y:20,w:10,cls:"float"}],
   lines:[["soi","음... 내 쿠키를 나눠 줄까? 내가 덜 먹게 되는데...","🤔"],["narr","소이는 잠깐 고민했어요. 그리고 마음을 정했어요!"],["soi","얘들아! 우리 같이 쿠키 먹자!","💖"]],
   quiz:{q:"쿠키 6개를 3명이 똑같이 나누면 한 명에 몇 개?",opts:[["2개","🍪🍪",1],["5개","🍪🍪🍪🍪🍪",0]],ok:"딩동댕! 똑같이 2개씩이에요!",no:"다시 세어 볼까요? 6개를 세 명이 나눠요!"}},
  {bg:"meadow",fx:"hearts",cast:[{c:"soi",x:4,y:30,w:26,in:"popIn",idle:"bounce"},{c:"jun",x:38,y:30,w:26,in:"popIn",idle:"bounce"},{c:"hachu",x:70,y:42,w:22,in:"popIn",idle:"bounce"}],props:[{e:"😄",x:46,y:12,w:10,cls:"pop"}],
   lines:[["jun","고마워 소이야! 정말 맛있어!","😄"],["hachu","하츄! 너 최고야!","💖"],["soi","같이 먹으니까 더 맛있다!","🥰"]],
   quiz:{q:"나눠 먹으니 소이 마음은 어땠을까요?",opts:[["행복해요","😊",1],["화나요","😠",0]],ok:"맞아요! 나누면 마음이 따뜻하고 행복해져요.",no:"함께 웃으니까 어떤 마음일까요? 다시 볼까요?"}}]},
 {id:"honest",title:"준이의 용기 있는 사과",cover:"🏺💔🙏",col:"#5b8fd8",moral:"실수했을 때는 숨기지 말고 솔직하게 말해요. '미안해요'는 용기 있는 말이에요.",pages:[
  {bg:"home",fx:"sparkle",cast:[{c:"jun",x:30,y:30,w:28,in:"hopIn",idle:"bounce"}],props:[{e:"⚽",x:62,y:62,w:12,cls:"roll"},{e:"🏺",x:80,y:34,w:12}],
   lines:[["narr","준이가 거실에서 공놀이를 하고 있었어요."],["jun","얍! 슛! 골인!","😆"]],
   quiz:{q:"공놀이는 어디에서 하면 좋을까요?",opts:[["놀이터","🛝",1],["거실 안","🛋️",0]],ok:"딩동댕! 공놀이는 넓은 놀이터에서 해요!",no:"집 안에서는 물건이 깨질 수 있어요. 다시 볼까요?"}},
  {bg:"home",fx:"none",cast:[{c:"jun",x:28,y:30,w:28,in:"popIn",idle:"shake"}],props:[{e:"💥",x:72,y:34,w:14,cls:"pop"},{e:"💔",x:76,y:58,w:12,cls:"drop"}],
   lines:[["narr","쨍그랑! 공이 엄마가 아끼는 꽃병에 맞았어요."],["jun","어떡하지... 엄마한테 혼나면 어떡해. 숨길까?","😰"]],
   quiz:{q:"준이는 어떻게 하면 좋을까요?",opts:[["솔직하게 말해요","🗣️",1],["몰래 숨겨요","🙈",0]],ok:"맞아요! 솔직하게 말하는 게 진짜 용기예요.",no:"숨기면 마음이 더 무거워져요. 다시 생각해 볼까요?"}},
  {bg:"home",fx:"none",cast:[{c:"jun",x:10,y:32,w:26,in:"slideL",idle:"shake"},{c:"mom",x:56,y:22,w:26,in:"slideR",idle:"breathe"}],props:[{e:"🏺",x:44,y:66,w:10}],
   lines:[["jun","엄마... 제가 공놀이하다가 꽃병을 깨뜨렸어요. 죄송해요.","🙏"],["mom","준아, 솔직하게 말해 줘서 고마워. 다친 데는 없니?","💗"]],
   quiz:{q:"엄마는 준이의 어떤 점을 칭찬했을까요?",opts:[["솔직하게 말한 것","🗣️",1],["꽃병을 깬 것","🏺",0]],ok:"딩동댕! 솔직하게 말한 용기를 칭찬했어요.",no:"꽃병이 깨진 건 속상한 일이죠. 무엇을 칭찬했을까요?"}},
  {bg:"home",fx:"hearts",cast:[{c:"jun",x:10,y:30,w:26,in:"popIn",idle:"bounce"},{c:"mom",x:52,y:22,w:26,in:"popIn",idle:"bounce"}],props:[{e:"🌻",x:40,y:60,w:12,cls:"pop"}],
   lines:[["narr","준이와 엄마는 함께 깨진 조각을 조심조심 치우고, 새 꽃을 심었어요."],["jun","이제 공놀이는 놀이터에서 할게요!","😊"],["mom","우리 준이, 정말 멋지다!","💖"]],
   quiz:{q:"깨진 유리 조각은 누가 치워야 안전할까요?",opts:[["어른이 함께","🧑‍🍼",1],["아이 혼자 맨손으로","✋",0]],ok:"맞아요! 날카로운 건 어른이 함께 치워요.",no:"맨손으로 만지면 다칠 수 있어요! 다시 볼까요?"}}]},
 {id:"veggie",title:"엘사와 편식쟁이 눈사람",cover:"⛄🥕🥦",col:"#8fd8f5",moral:"채소도 골고루 먹으면 튼튼하고 건강해져요!",pages:[
  {bg:"snowy",fx:"snow",cast:[{c:"snow",x:34,y:30,w:30,in:"hopIn",idle:"shake"},{c:"elsa",x:66,y:16,w:32,in:"slideR",idle:"breathe"}],props:[{e:"🥦",x:10,y:66,w:10},{e:"🥕",x:22,y:70,w:10}],
   lines:[["snow","나는 브로콜리도 당근도 싫어! 과자만 먹을 거야!","😤"],["elsa","눈사람아, 채소를 먹어야 튼튼해진단다."]],
   quiz:{q:"몸을 튼튼하게 해 주는 음식은?",opts:[["채소와 과일","🥦",1],["과자만","🍟",0]],ok:"딩동댕! 채소와 과일이 몸을 튼튼하게 해 줘요.",no:"과자만 먹으면 힘이 안 나요. 다시 골라 볼까요?"}},
  {bg:"snowy",fx:"snow",cast:[{c:"snow",x:34,y:36,w:28,in:"popIn",idle:"sleep"}],props:[{e:"💫",x:52,y:22,w:12,cls:"float"}],
   lines:[["narr","과자만 먹은 눈사람은 기운이 하나도 없었어요. 눈싸움도 못 했어요."],["snow","힘이 없어... 어지러워...","💫"]],
   quiz:{q:"눈사람은 왜 힘이 없을까요?",opts:[["골고루 안 먹어서","🍽️",1],["너무 많이 자서","🛌",0]],ok:"맞아요! 골고루 먹지 않아서 힘이 없어요.",no:"음~ 무엇을 먹었는지 생각해 볼까요?"}},
  {bg:"snowy",fx:"sparkle",cast:[{c:"elsa",x:4,y:16,w:32,in:"slideL",idle:"breathe"},{c:"snow",x:54,y:34,w:28,in:"popIn",idle:"shake"}],props:[{e:"🥕",x:40,y:60,w:12,cls:"pop"}],
   lines:[["elsa","딱 한 입만 먹어 볼까? 당근은 아삭아삭 달콤하단다.","🥕"],["snow","음... 한 입만... 아삭! 어? 맛있다!","😮"]],
   quiz:{q:"처음 먹어 보는 음식은 어떻게 할까요?",opts:[["한 입 먹어 봐요","👅",1],["무조건 싫다고 해요","🙅",0]],ok:"딩동댕! 한 입 용기를 내 보면 좋아하게 될 수도 있어요!",no:"먹어 보지도 않고 싫다고 하면 아쉬워요. 다시 볼까요?"}},
  {bg:"snowy",fx:"snow",cast:[{c:"snow",x:30,y:30,w:30,in:"hopIn",idle:"bounce"},{c:"elsa",x:66,y:16,w:30,in:"popIn",idle:"bounce"}],props:[{e:"💪",x:20,y:20,w:12,cls:"pop"},{e:"❄️",x:50,y:10,w:10,cls:"float"}],
   lines:[["narr","눈사람은 채소를 골고루 먹고 기운이 펄펄 났어요!"],["snow","나 이제 힘이 세졌어! 엘사 언니, 눈싸움하자!","💪"],["elsa","좋아! 얼음 마법 눈싸움이다!","😄"]],
   quiz:{q:"당근은 무슨 색일까요?",opts:[["주황색","🟠",1],["파란색","🔵",0]],ok:"딩동댕! 당근은 주황색이에요!",no:"다시 볼까요? 당근 색깔은?"}}]},
 {id:"lost",title:"길 잃은 아기 오리",cover:"🦆🎡👮",col:"#ffd84d",moral:"길을 잃으면 그 자리에서 기다리거나 경찰관·직원에게 도움을 요청해요. 낯선 사람은 따라가지 않아요!",pages:[
  {bg:"park",fx:"balloons",cast:[{c:"duck",x:30,y:44,w:28,in:"hopIn",idle:"shake"},{c:"soi",x:4,y:30,w:24,in:"slideL",idle:"breathe"}],props:[{e:"🎡",x:72,y:8,w:22,cls:"spin"},{e:"🎈",x:60,y:20,w:8,cls:"float"}],
   lines:[["narr","놀이공원에서 아기 오리가 엄마를 잃어버렸어요."],["duck","꽥꽥... 엄마가 어디 있지? 무서워...","😢"],["soi","오리야, 울지 마! 내가 도와줄게."]],
   quiz:{q:"길을 잃었을 때 가장 먼저 할 일은?",opts:[["그 자리에서 기다려요","🧍",1],["막 뛰어다녀요","🏃",0]],ok:"딩동댕! 엄마가 찾으러 올 수 있게 그 자리에서 기다려요.",no:"막 뛰어다니면 더 멀어질 수 있어요. 다시 볼까요?"}},
  {bg:"park",fx:"none",cast:[{c:"duck",x:30,y:44,w:26,in:"popIn",idle:"shake"},{c:"soi",x:4,y:30,w:24,in:"popIn",idle:"breathe"}],props:[{e:"🕴️",x:70,y:28,w:18,cls:"slideR"},{e:"🍭",x:62,y:40,w:8}],
   lines:[["narr","그때 모르는 아저씨가 다가와 말했어요."],["narr","얘야, 사탕 줄게. 아저씨랑 같이 가자."],["duck","꽥? 사탕 좋은데...","🤔"]],
   quiz:{q:"모르는 사람이 같이 가자고 하면?",opts:[["안 돼요! 하고 따라가지 않아요","🙅",1],["사탕 받고 따라가요","🍭",0]],ok:"딩동댕! 모르는 사람은 절대 따라가지 않아요!",no:"위험해요! 모르는 사람은 따라가면 안 돼요. 다시 볼까요?"}},
  {bg:"park",fx:"sparkle",cast:[{c:"police",x:56,y:26,w:26,in:"slideR",idle:"breathe"},{c:"duck",x:24,y:46,w:24,in:"popIn",idle:"shake"},{c:"soi",x:2,y:30,w:22,in:"popIn",idle:"breathe"}],props:[{e:"🚓",x:76,y:62,w:16}],
   lines:[["soi","경찰관 아저씨! 아기 오리가 엄마를 잃어버렸어요!"],["police","알려 줘서 고마워요. 아저씨가 방송으로 엄마를 찾아 줄게요."]],
   quiz:{q:"길을 잃으면 누구에게 도움을 요청할까요?",opts:[["경찰관이나 직원","👮",1],["처음 보는 아무나","❓",0]],ok:"맞아요! 경찰관이나 놀이공원 직원에게 도움을 요청해요.",no:"아무에게나 말하면 위험할 수 있어요. 다시 볼까요?"}},
  {bg:"park",fx:"hearts",cast:[{c:"mamaduck",x:56,y:30,w:34,in:"hopIn",idle:"bounce"},{c:"duck",x:28,y:48,w:24,in:"hopIn",idle:"bounce"},{c:"soi",x:2,y:30,w:22,in:"popIn",idle:"bounce"}],props:[{e:"💖",x:46,y:20,w:10,cls:"pop"}],
   lines:[["mamaduck","아가야! 여기 있었구나! 얼마나 찾았는데!","😭"],["duck","엄마! 꽥꽥! 소이 언니랑 경찰관 아저씨가 도와줬어요!","🥰"]],
   quiz:{q:"엄마 전화번호를 외워 두면 좋을까요?",opts:[["네, 좋아요","📞",1],["아니요","❌",0]],ok:"딩동댕! 엄마 아빠 전화번호를 외워 두면 길을 잃어도 금방 찾을 수 있어요.",no:"전화번호를 알면 도움이 많이 돼요. 다시 볼까요?"}}]},
 {id:"tidy",title:"신데렐라의 정리정돈 마법",cover:"🧸🧹✨",col:"#ff9ad5",moral:"놀고 난 장난감은 내가 정리해요. 제자리에 두면 다음에 금방 찾을 수 있어요.",pages:[
  {bg:"room",fx:"none",cast:[{c:"soi",x:30,y:30,w:28,in:"hopIn",idle:"shake"}],props:[{e:"🧸",x:6,y:66,w:12,cls:"tilt"},{e:"🚂",x:64,y:70,w:12},{e:"🧩",x:80,y:56,w:10},{e:"📚",x:14,y:44,w:10,cls:"tilt"}],
   lines:[["narr","소이 방이 장난감으로 엉망진창이 되었어요."],["soi","어? 내 왕관 어디 갔지? 아무리 찾아도 없어!","😫"]],
   quiz:{q:"방이 지저분하면 어떤 일이 생길까요?",opts:[["물건을 못 찾아요","🔍",1],["아무 일도 없어요","🤷",0]],ok:"맞아요! 어지러우면 필요한 물건을 찾기 어려워요.",no:"음~ 소이가 왕관을 찾을 수 있었나요? 다시 볼까요?"}},
  {bg:"room",fx:"sparkle",cast:[{c:"cind",x:58,y:14,w:30,in:"slideR",idle:"breathe"},{c:"soi",x:6,y:30,w:26,in:"popIn",idle:"breathe"}],props:[{e:"🧹",x:46,y:60,w:12,cls:"sweep"}],
   lines:[["cind","소이 공주님, 정리정돈 마법을 알려 줄게요. 노래 부르면서 하면 재밌어요!","✨"],["cind","정리 정리, 제자리에! 하나씩 하나씩 쏙쏙!"]],
   quiz:{q:"인형은 어디에 정리할까요?",opts:[["장난감 상자","📦",1],["냉장고","🧊",0]],ok:"딩동댕! 인형은 장난감 상자에 쏙!",no:"냉장고는 음식을 넣는 곳이에요! 다시 볼까요?"}},
  {bg:"room",fx:"sparkle",cast:[{c:"soi",x:30,y:30,w:28,in:"popIn",idle:"bounce"}],props:[{e:"📦",x:6,y:62,w:14},{e:"📚",x:70,y:40,w:12,cls:"pop"},{e:"👑",x:50,y:20,w:12,cls:"pop"}],
   lines:[["narr","소이는 장난감을 상자에, 책은 책꽂이에 하나씩 정리했어요."],["soi","어! 찾았다! 내 왕관이 책 밑에 있었네!","😆"]],
   quiz:{q:"책은 어디에 정리할까요?",opts:[["책꽂이","📚",1],["욕조","🛁",0]],ok:"딩동댕! 책은 책꽂이에 가지런히!",no:"욕조에 넣으면 책이 젖어요! 다시 볼까요?"}},
  {bg:"room",fx:"hearts",cast:[{c:"soi",x:6,y:28,w:28,in:"popIn",idle:"bounce"},{c:"cind",x:56,y:14,w:30,in:"popIn",idle:"bounce"}],props:[{e:"✨",x:44,y:16,w:10,cls:"pop"}],
   lines:[["cind","방이 반짝반짝 깨끗해졌네요! 정말 잘했어요, 소이 공주님!","💖"],["soi","내가 정리하니까 기분이 좋아요! 이제 매일 할래요!","😊"]],
   quiz:{q:"장난감 정리는 누가 할까요?",opts:[["가지고 논 내가","🙋",1],["엄마가 다 해요","🙅",0]],ok:"맞아요! 내가 가지고 논 건 내가 정리해요.",no:"엄마도 힘들어요~ 누가 정리할까요?"}}]},
 {id:"thanks",title:"산타 할아버지의 고마워 편지",cover:"🎅💌🎁",col:"#e53950",moral:"도움을 받거나 선물을 받으면 '고맙습니다'라고 말해요. 고마운 마음은 모두를 행복하게 해요.",pages:[
  {bg:"snowy",fx:"snow",cast:[{c:"santa",x:30,y:20,w:30,in:"popIn",idle:"breathe"}],props:[{e:"🛷",x:6,y:62,w:20},{e:"🎁",x:70,y:60,w:12},{e:"🎁",x:82,y:66,w:10}],
   lines:[["santa","호호호! 올해도 착한 아이들에게 선물을 나눠 줄 시간이구나!","🎁"],["narr","그런데 산타 할아버지는 조금 피곤해 보였어요."]],
   quiz:{q:"산타 할아버지가 피곤해 보이면 무엇을 해 드릴까요?",opts:[["고맙다고 인사해요","💌",1],["선물만 달라고 해요","🙄",0]],ok:"딩동댕! 고마운 마음을 전하면 힘이 나요!",no:"선물만 달라고 하면 할아버지가 서운할 거예요. 다시 볼까요?"}},
  {bg:"home",fx:"sparkle",cast:[{c:"soi",x:10,y:30,w:26,in:"slideL",idle:"breathe"},{c:"jun",x:56,y:30,w:26,in:"slideR",idle:"breathe"}],props:[{e:"✏️",x:40,y:60,w:10},{e:"💌",x:44,y:44,w:12,cls:"pop"}],
   lines:[["soi","준아, 우리 산타 할아버지께 고맙습니다 편지를 쓰자!","💡"],["jun","좋아! 그림도 그려서 드리자!","🎨"]],
   quiz:{q:"편지에 어떤 말을 쓰면 좋을까요?",opts:[["고맙습니다, 사랑해요","💖",1],["선물 더 주세요","🎁",0]],ok:"딩동댕! 고맙다는 말이 최고의 선물이에요!",no:"음~ 산타 할아버지가 더 기뻐할 말은 뭘까요?"}},
  {bg:"snowy",fx:"hearts",cast:[{c:"santa",x:34,y:18,w:30,in:"popIn",idle:"bounce"}],props:[{e:"💌",x:16,y:40,w:14,cls:"pop"},{e:"🦌",x:70,y:50,w:18}],
   lines:[["narr","산타 할아버지가 소이와 준이의 편지를 읽었어요."],["santa","고맙다는 말을 들으니 힘이 펄펄 나는구나! 호호호!","😭"]],
   quiz:{q:"누가 도와주면 뭐라고 말할까요?",opts:[["고맙습니다","🙇",1],["흥","😤",0]],ok:"맞아요! 고맙습니다! 하고 예쁘게 인사해요.",no:"'흥' 하면 도와준 사람이 속상해요. 다시 볼까요?"}},
  {bg:"night",fx:"stars",cast:[{c:"soi",x:6,y:30,w:24,in:"popIn",idle:"sleep"},{c:"jun",x:60,y:30,w:24,in:"popIn",idle:"sleep"}],props:[{e:"🎁",x:40,y:60,w:14,cls:"pop"},{e:"🌙",x:80,y:4,w:12},{e:"🛷",x:30,y:6,w:16,cls:"flyby"}],
   lines:[["narr","그날 밤, 산타 할아버지가 몰래 선물과 함께 답장을 놓고 갔어요."],["santa","소이야, 준아, 고마운 마음을 가진 너희가 진짜 선물이란다.","💖"]],
   quiz:{q:"산타 할아버지는 무엇을 타고 다닐까요?",opts:[["썰매","🛷",1],["자전거","🚲",0]],ok:"딩동댕! 루돌프가 끄는 썰매를 타요!",no:"하늘을 나는 산타 할아버지는 무엇을 탈까요?"}}]}
];
// ---------- library ----------
function startLibrary(){
  mode="library";clearGame();show(null);field.className="library";hud("📚 동화 도서관");
  const done=(()=>{try{return JSON.parse(localStorage.getItem("storyDone")||"{}")}catch(e){return{}}})();
  const w=el(`<div class="lib"><div class="lib-t">📚 오늘은 어떤 동화를 읽어 볼까?</div><div class="shelf">${STORIES.map(s=>`<button class="bookcv" data-id="${s.id}" style="--bc:${s.col}"><span class="cv-e">${s.cover}</span><b>${s.title}</b>${done[s.id]?`<i>⭐ ${done[s.id]}</i>`:""}</button>`).join("")}</div></div>`);
  field.appendChild(w);say("동화 도서관에 온 걸 환영해요! 읽고 싶은 책을 골라 봐요!");
  w.querySelectorAll(".bookcv").forEach(b=>b.onclick=()=>{sfx.ding();startStory(b.dataset.id);});
}
function startStory(id){
  const S=STORIES.find(s=>s.id===id)||STORIES[0];
  mode="story";clearGame();show(null);field.className="library";hud(`📖 ${S.title}`);window.__musicHold=true;stopMusic();
  const ov=el(`<div class="book gpbook sb"><div class="bk-reader"><span>📖 ${S.title}</span><b class="gp-stars">⭐ 0</b></div>
    <div class="bk-open"><div class="bk-page"></div></div><div class="bk-text sb-text"></div><div class="gp-quiz"></div>
    <div class="bk-nav"><button class="pick" data-a="prev">◀</button><span class="bk-no"></span><button class="pick" data-a="replay">🔁</button><button class="pick" data-a="next" hidden>▶ 다음</button></div></div>`);
  field.appendChild(ov);
  const pageEl=ov.querySelector(".bk-page"),textEl=ov.querySelector(".sb-text"),quizEl=ov.querySelector(".gp-quiz"),noEl=ov.querySelector(".bk-no"),nextB=ov.querySelector('[data-a=next]');
  let pi=0,stars=0,token=0;const solved={};
  // soft music-box BGM
  let bgmT=null;const loopBgm=()=>{const s=playSong({musicBox:true,bpm:76});bgmT=setTimeout(loopBgm,(s.end-audio().currentTime)*1000);timers.push(bgmT);};stopSong();loopBgm();
  if(songBus)songBus.gain.value=.55;
  function castHTML(m,k){const ch=CHAR[m.c];const W2=Math.min(62,m.w*1.3),X=Math.max(0,Math.min(100-W2,m.x)),Y=Math.min(80,m.y);
    return `<button class="sb-ch in-${m.in||"popIn"}" data-k="${k}" data-c="${m.c}" style="left:${X}%;top:${Y}%;width:${W2}%;animation-delay:${k*.18}s;${ch.h===CHAR.snow.h||/ch-emo/.test(ch.h(m.o))?`font-size:${W2*.8}cqw`:""}"><div class="sb-idle idle-${m.idle||"breathe"}"${m.flip?' style="transform:scaleX(-1)"':""}>${ch.h(m.o)}</div><div class="sb-bub" hidden></div><div class="sb-emo" hidden></div></button>`;}
  function propHTML(p){const W2=Math.min(40,p.w*1.3);return `<span class="sb-prop ${p.cls||""}" style="left:${p.x}%;top:${p.y}%;font-size:${W2*.7}cqw">${p.e}</span>`;}
  function fxHTML(fx){const E={petals:"🌸",leaves:"🍃",snow:"❄️",rain:"💧",stars:"✨",hearts:"💖",bubbles:"🫧",sparkle:"✨",balloons:"🎈"}[fx];if(!E)return"";
    return `<div class="sb-fx fx-${fx}">${[...Array(12)].map((_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${-(i*.9)}s;animation-duration:${5+(i%5)}s">${E}</i>`).join("")}</div>`;}
  async function playLines(pg,my){
    const chEls=[...pageEl.querySelectorAll(".sb-ch")];
    textEl.innerHTML=pg.lines.map(([who,t],k)=>`<span data-k="${k}" class="${who==="narr"?"nar":"say"}">${who==="narr"?"":`<b>${CHAR[who]?.n||""}</b> `}${who==="narr"?t:`“${t}”`} </span>`).join("");
    await new Promise(r=>timers.push(setTimeout(r,900)));
    for(let k=0;k<pg.lines.length;k++){if(my!==token)return;const [who,t,emo]=pg.lines[k];
      textEl.querySelectorAll("span").forEach((s,j)=>s.classList.toggle("on",j===k));
      const el2=chEls.find(e=>e.dataset.c===who);
      chEls.forEach(e=>e.classList.remove("talk"));
      if(el2){el2.classList.add("talk");const b=el2.querySelector(".sb-bub");b.textContent=t;b.hidden=false;if(emo){const m=el2.querySelector(".sb-emo");m.textContent=emo;m.hidden=false;m.classList.remove("go");void m.offsetWidth;m.classList.add("go");}
        if(CHAR[who].bark)sfx.bark();}
      await speakAs(who,t);
      if(el2){el2.classList.remove("talk");el2.querySelector(".sb-bub").hidden=true;}
      await new Promise(r=>timers.push(setTimeout(r,280)));}
    if(my===token)quiz(pg,my);
  }
  function showPage(i,dir){
    pi=Math.max(0,Math.min(S.pages.length-1,i));const pg=S.pages[pi];const my=++token;try{speechSynthesis.cancel();}catch(e){}
    pageEl.className="bk-page bg-"+pg.bg+(dir?" flip"+(dir>0?"N":"P"):"");
    pageEl.innerHTML=`<div class="sb-bg"></div>`+fxHTML(pg.fx)+(pi===0?`<div class="bk-title">${S.title}</div>`:"")+(pg.props||[]).map(propHTML).join("")+pg.cast.map(castHTML).join("");
    pageEl.querySelectorAll(".sb-ch").forEach(b=>b.onclick=e=>{e.stopPropagation();const c=b.dataset.c;b.classList.remove("poke");void b.offsetWidth;b.classList.add("poke");
      const lines=pg.lines.filter(l=>l[0]===c);if(CHAR[c].bark)sfx.bark();else tone(700+Math.random()*300,.12,"triangle",.1);
      if(lines.length){const t=lines[Math.floor(Math.random()*lines.length)][1];const bb=b.querySelector(".sb-bub");bb.textContent=t;bb.hidden=false;setTimeout(()=>bb.hidden=true,2200);speakAs(c,t);}});
    pageEl.querySelectorAll(".sb-prop").forEach(p=>p.onclick=()=>{p.classList.remove("poke");void p.offsetWidth;p.classList.add("poke");tone(900,.1,"sine",.1);});
    noEl.textContent=`${pi+1} / ${S.pages.length}`;quizEl.innerHTML="";nextB.hidden=!solved[pi];
    playLines(pg,my);
  }
  function quiz(pg,my){
    const q=pg.quiz;quizEl.innerHTML=`<div class="gq-q">❓ ${q.q}</div><div class="gq-o">${q.opts.map(([t,e],k)=>`<button class="gq-b" data-k="${k}" style="animation-delay:${k*.12}s"><span>${e}</span>${t}</button>`).join("")}</div>`;
    speakAs("narr",q.q);
    quizEl.querySelectorAll(".gq-b").forEach(b=>b.onclick=async()=>{if(my!==token||solved[pi]===2)return;const ok=q.opts[+b.dataset.k][2];
      if(ok){b.classList.add("ok");if(!solved[pi]){stars++;ov.querySelector(".gp-stars").textContent=`⭐ ${stars}`;}solved[pi]=2;sfx.yay();
        if(q.all)quizEl.querySelectorAll(".gq-b").forEach(x=>x.classList.add("ok"));
        pageEl.querySelectorAll(".sb-ch").forEach(c=>{c.classList.remove("cheer2");void c.offsetWidth;c.classList.add("cheer2");});
        for(let i=0;i<8;i++){const s=el(`<i class="dk-heart">${["⭐","✨","💖"][i%3]}</i>`);s.style.left=(10+Math.random()*80)+"%";pageEl.appendChild(s);setTimeout(()=>s.remove(),2000);}
        textEl.innerHTML=`<span class="on nar">✅ ${q.ok}</span>`;await speakAs("narr",q.ok);if(my!==token)return;nextB.hidden=false;nextB.classList.add("glow");if(pi===S.pages.length-1)theEnd();}
      else{b.classList.add("no");sfx.boo();textEl.innerHTML=`<span class="on nar">🤔 ${q.no}</span>`;speakAs("narr",q.no);setTimeout(()=>b.classList.remove("no"),600);}});
  }
  function theEnd(){
    try{const d=JSON.parse(localStorage.getItem("storyDone")||"{}");d[S.id]=Math.max(d[S.id]||0,stars);localStorage.setItem("storyDone",JSON.stringify(d));}catch(e){}
    const end=el(`<div class="bk-end sb-end"><div class="me-t">📖 끝! ⭐ ${stars} / ${S.pages.length}</div><div class="moral"><b>🌟 오늘의 교훈</b><p>${S.moral}</p></div>
      <div class="me-b"><button class="pick" data-a="lib">📚 다른 동화</button><button class="pick" data-a="again">🔁 다시 읽기</button><button class="pick" data-a="menu">📋 놀이 목록</button></div></div>`);
    ov.appendChild(end);confetti();sfx.yay();speakAs("narr",`오늘의 교훈! ${S.moral}`);
    end.querySelector('[data-a=lib]').onclick=()=>startLibrary();end.querySelector('[data-a=again]').onclick=()=>startStory(S.id);end.querySelector('[data-a=menu]').onclick=()=>{clearGame();show("#menu");};
  }
  ov.querySelector('[data-a=prev]').onclick=()=>showPage(pi-1,-1);
  ov.querySelector('[data-a=replay]').onclick=()=>showPage(pi,0);
  nextB.onclick=()=>{nextB.classList.remove("glow");if(pi<S.pages.length-1)showPage(pi+1,1);else theEnd();};
  showPage(0);
}
