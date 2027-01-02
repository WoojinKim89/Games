import * as T from 'three';
import * as G from './gfx.js';
import { Tracker } from './hands.js';
import { audio, sfx, wind, siren, bgm, speak, stopSpeech, setMuted, TEST } from './audio.js';

const $ = s => document.querySelector(s);
const NAME = ['소이', '준이'], HUE = ['#ff5d86', '#38b6ff'], rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// ================= stage =================
const canvas = $('#c'), video = $('#v');
const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: false });
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.setClearColor(0, 0);
const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 100), H = 10;
cam.position.z = H / 2 / Math.tan(14 * Math.PI / 180); scene.environment = G.makeEnv(R);
const key = new T.DirectionalLight('#fff3e0', 1.6); key.position.set(3, 8, 9); scene.add(key, new T.HemisphereLight('#ffffff', '#a86b4a', .6));
const sparks = new G.Sparks(scene); let W = 16, S = 1;
function resize() { const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); W = H * w / h; S = clamp(W / 18, .5, 1); layout?.(); }
let layout = null; addEventListener('resize', resize);
const nToWorld = (x, y) => [(x - .5) * W, (.5 - y) * H];
function vidToWorld(nx, ny) { // the picture fills the window (object-fit: cover)
  const va = (video.videoWidth || 16) / (video.videoHeight || 9), sa = W / H; const sx = va > sa ? va / sa : 1, sy = va > sa ? 1 : sa / va;
  return [(nx - .5) * W * sx, (.5 - ny) * H * sy];
}
const sideX = who => (who === seat ? -1 : 1) * W / 4; let seat = 0; // who sits on the left
const whoAt = x => x < 0 ? seat : 1 - seat;

// ================= time =================
let now = 0, speed = 1; const tweens = new Set(), ticks = new Set();
const ease = k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, back = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
const tw = (d, f, e = ease) => new Promise(r => tweens.add({ t: 0, d, f, e, r }));
const wait = d => tw(d, () => {});
const until = f => new Promise(r => { const k = () => { if (f()) { ticks.delete(k); r(); } }; ticks.add(k); });
const onTick = f => { ticks.add(f); return () => ticks.delete(f); };
const move = (o, to, d = .6, e = ease) => { const a = o.position.clone(), b = new T.Vector3(to[0], to[1], to[2] ?? a.z); return tw(d, k => o.position.lerpVectors(a, b, k), e); };
const scaleTo = (o, s, d = .4, e = back) => { const a = o.scale.x; return tw(d, k => o.scale.setScalar(Math.max(.001, a + (s - a) * k)), e); };
const show = async (o, s = 1, d = .5) => { o.scale.setScalar(.001); scene.add(o); await scaleTo(o, s, d); };
const hide = async (o, d = .35) => { await scaleTo(o, .001, d, ease); o.removeFromParent(); };

// ================= words =================
const CAST = { n: ['', 1.1, 'airy'], g: ['도깨비', .7, 'rounded'], p: ['경찰관', 1, 'buttery'] };
async function say(who, text) { const [n, pitch, v] = CAST[who]; $('#who').textContent = n; $('#who').hidden = !n; $('#line').textContent = text; $('#cap').classList.add('on'); await speak(text, pitch, v); }
const stars = [0, 0], goal = [0, 0];
function progress(w, n, of) { stars[w] = n; goal[w] = of; const e = $('#p' + w + ' .dots'); e.replaceChildren(...[...Array(of)].map((_, i) => { const d = document.createElement('i'); if (i < n) d.className = 'on'; return d; })); }
function chips() { for (const w of [0, 1]) $('#p' + w).style.order = w === seat ? 0 : 1; }

// ================= pointers: hands, mouse, touch, big movement =================
const tracker = new Tracker(video), ptr = new Map(), mouse = { on: false, x: 0, y: 0, click: 0 }; let lastProgress = 0, bots = [];
const glow = c => { const g = new T.Group(), ring = new T.Mesh(new T.TorusGeometry(.42, .05, 12, 48), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .95 })), fill = new T.Mesh(new T.CircleGeometry(.4, 40), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .4, depthWrite: false })); g.add(ring, fill); g.userData = { ring, fill }; g.position.z = 2.4; return g; };
function feed(id, x, y, src) {
  let p = ptr.get(id); if (!p) { p = { id, src, x, y, hover: 0, on: null, item: null, cool: 0, v: 0, viz: glow('#fff') }; scene.add(p.viz); ptr.set(id, p); }
  p.px = p.x; p.py = p.y; p.x = x; p.y = y; p.who = whoAt(x); p.live = now; p.v = p.v * .8 + Math.hypot(x - p.px, y - p.py) * .2; return p;
}
addEventListener('pointermove', e => { mouse.on = true; mouse.t = performance.now();[mouse.x, mouse.y] = nToWorld(e.clientX / innerWidth, e.clientY / innerHeight); });
addEventListener('pointerdown', e => { if (e.target.closest('button,a,label')) return; mouse.on = true; mouse.t = performance.now();[mouse.x, mouse.y] = nToWorld(e.clientX / innerWidth, e.clientY / innerHeight); mouse.click = now + .25; });
addEventListener('keydown', e => { if (e.repeat || e.metaKey || e.ctrlKey || e.target.closest?.('button,input')) return; if (/^(Escape|F\d+|Tab|Shift|Alt)$/.test(e.key)) return; e.preventDefault(); assist?.(1); });
let aim = null, assist = null, handSeen = [-9, -9];
function pointers() {
  for (const h of tracker.hands) if (h.n > 1) { const [x, y] = vidToWorld(h.x, h.y); const p = feed(h.id, x, y, 'hand'); handSeen[p.who] = now; }
  if (mouse.on && performance.now() - mouse.t < 6000) { const p = feed('mouse', mouse.x, mouse.y, 'mouse'); p.click = mouse.click > now; }
  const m = tracker.live && tracker.motion[seat === 1 ? 'L' : 'R']; // helper for Juni when no hand is recognised
  if (m && now - handSeen[1] > 2.5) { const [x, y] = vidToWorld(m.x, m.y), o = ptr.get('wave'); feed('wave', o ? o.x + (x - o.x) * .12 : x, o ? o.y + (y - o.y) * .12 : y, 'wave'); }
  for (const b of bots) feed(b.id, b.x, b.y, 'bot');
  for (const [id, p] of ptr) {
    if (now - p.live > .45) { if (p.item) letGo(p); p.viz.removeFromParent(); ptr.delete(id); continue; }
    const u = p.viz.userData, c = HUE[p.who]; p.viz.position.x = p.x; p.viz.position.y = p.y; u.ring.material.color.set(c); u.fill.material.color.set(c);
    u.fill.scale.setScalar(p.item ? .001 : clamp(p.hover, .001, 1)); p.viz.scale.setScalar(p.item ? 1.5 : 1.15 + Math.sin(now * 5) * .05); p.viz.visible = playing;
  }
}
const near = (x, y, r) => [...ptr.values()].find(p => Math.hypot(p.x - x, p.y - y) < r);

// ================= jewels to pick up and fit together =================
let items = [], slots = [], playing = false; const wp = new T.Vector3();
function addItem(kind, color, r, who, home, scale = 1) {
  const o = G.jewel(kind, color, r), it = { o, kind, color, r, who, home, scale, st: 'home', reach: (who ? 1.5 : .95) * Math.max(.8, S), ph: rnd(0, 6) };
  o.position.set(home[0], home[1] + 1, .8); o.scale.setScalar(.001); scene.add(o); scaleTo(o, scale, .5); move(o, [home[0], home[1], .8], .5, back); items.push(it); return it;
}
function letGo(p) { const it = p.item; p.item = null; p.cool = now + .35; p.hover = 0; if (it && it.st === 'held') { it.st = 'back'; move(it.o, [it.home[0], it.home[1], .8], .55).then(() => { if (it.st === 'back') it.st = 'home'; }); } }
function take(p, it) { it.st = 'held'; it.by = p; it.rest = now; it.ax = p.x; it.ay = p.y; p.item = it; p.hover = 0; it.o.scale.setScalar(it.scale * 1.2); sfx.pick(); sparks.emit(it.o.position.x, it.o.position.y, 6, G.COL[it.color], 2.5, .5, 1.5); }
const slotPos = s => { s.at.getWorldPosition(wp); return wp; };
function jewels(dt) {
  for (const it of items) {
    if (it.st === 'home' || it.st === 'held') { if (it.kind === 'bead') { it.o.userData.spin.rotation.x += dt * .6; it.o.rotation.y = .55 + Math.sin(now + it.ph) * .25; } else it.o.rotation.y = Math.sin(now * 1.3 + it.ph) * .55; }
    if (it.st === 'home') it.o.position.y = it.home[1] + Math.sin(now * 2 + it.ph) * .06 + (now - lastProgress > 9 && want(it) ? Math.abs(Math.sin(now * 5)) * .35 : 0);
    if (it.st === 'held') {
      const p = it.by, k = 1 - Math.exp(-dt * 16); if (Math.hypot(p.x - it.ax, p.y - it.ay) > .9) { it.rest = now; it.ax = p.x; it.ay = p.y; } if (now - it.rest > 5) { letGo(p); p.idle = [p.x, p.y]; continue; } // a resting hand gives the jewel back
      it.o.position.x += (p.x - it.o.position.x) * k; it.o.position.y += (p.y - it.o.position.y) * k; it.o.position.z = 1.6;
      for (const s of slots) { if (s.full) continue; const q = slotPos(s), d = Math.hypot(q.x - it.o.position.x, q.y - it.o.position.y), lim = s.who ? 1.9 * S : 1.05 * S; if (d > lim) { if (s.warned === it) s.warned = null; continue; }
        if (s.ok(it)) { p.item = null; p.cool = now + .3; fit(it, s); break; } else if (s.warned !== it && !slots.some(z => z !== s && !z.full && z.ok(it) && (slotPos(z), Math.hypot(wp.x - it.o.position.x, wp.y - it.o.position.y) < lim))) { s.warned = it; sfx.soft(); s.hint?.(it); } }
    }
  }
  if (!playing) return;
  for (const p of ptr.values()) { if (p.item || p.cool > now) continue; if (p.idle) { if (Math.hypot(p.x - p.idle[0], p.y - p.idle[1]) < .9 && !p.click) continue; p.idle = null; } let best = null, bd = 9; for (const it of items) { if (it.st !== 'home') continue; const d = Math.hypot(it.o.position.x - p.x, it.o.position.y - p.y); if (d < it.reach && d < bd) { bd = d; best = it; } }
    if (best !== p.on) { p.on = best; p.hover = 0; } if (best) { p.hover += dt / (p.click ? .01 : best.who ? .22 : .38); if (p.hover >= 1) take(p, best); } }
}
const want = it => slots.some(s => !s.full && s.ok(it));
async function fit(it, s) { // the satisfying part: slide, drop, clack
  it.st = 'fit'; s.full = it; lastProgress = now; const n = slots.filter(z => z.who === s.who && z.full).length; const o = it.o, k = s.size;
  if (s.neck && it.kind === 'bead') { const nk = s.neck; nk.g.attach(o); const from = s.t < .5 ? 0 : 1, a = o.position.clone(), z = nk.at(from), rz = o.rotation.z; o.rotation.set(0, 0, 0); 
    await tw(.22, e => { o.position.lerpVectors(a, z, e); o.scale.setScalar(k * (1.15 - .15 * e)); }); let last = 0;
    await tw(.45, e => { const t = from + (s.t - from) * e; o.position.copy(nk.at(t)); o.rotation.z = nk.tan(t); if (e - last > .2) { last = e; sfx.tick(e * 5); } }); nk.load += .5; nk.bump(); }
  s.at.attach(o); const a = o.position.clone(), q = o.quaternion.clone(), id = new T.Quaternion(), sc = o.scale.x, z = s.z ?? 0;
  await tw(.16, e => { o.position.set(a.x * (1 - e), a.y * (1 - e), a.z + (z - a.z) * e); o.quaternion.slerpQuaternions(q, id, e); o.scale.setScalar(sc + (k - sc) * e); });
  s.ghost && (s.ghost.visible = false); (it.kind === 'bead' ? sfx.clack : sfx.gem)(n); slotPos(s); sparks.emit(wp.x, wp.y, 16, G.COL[it.color], 5, .8, 1.5); s.pop?.(); it.st = 'done'; s.done = true;
  progress(s.who, slots.filter(z => z.who === s.who && z.done).length, slots.filter(z => z.who === s.who).length);
  if (s.who && Math.random() < .5) sfx.yay();
}
function autoFit(who) { const s = slots.find(s => s.who === who && !s.full), it = s && (items.find(i => i.st === 'home' && s.ok(i)) || items.find(i => i.st === 'held' && s.ok(i))); if (!it) return; if (it.by?.item === it) it.by.item = null; fit(it, s); }
const filled = () => slots.every(s => s.done);
async function assemble() { playing = true; lastProgress = now; assist = autoFit; const off = onTick(() => { if (now - lastProgress > 24) { lastProgress = now; autoFit(slots.some(s => s.who && !s.full) ? 1 : 0); } }); await until(filled); off(); assist = null; playing = false; }

// ---- builders ----
const ghostMat = c => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .5, depthWrite: false });
function qMark() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.fillStyle = '#c03a63'; x.font = '900 92px -apple-system,"Apple SD Gothic Neo",sans-serif'; x.textAlign = 'center'; x.fillText('?', 64, 97); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return new T.Sprite(new T.SpriteMaterial({ map: t })); }
function makeNecklace(who, beads, r, pendant) { // beads: colours or null for "any", '?colour' for a pattern gap
  const nk = G.necklace(), n = beads.length, mid = pendant ? 1 : 0; nk.slots = [];
  beads.forEach((c, i) => { const gapAt = (n - 1) / 2, sp = (pendant ? .125 : .2), t = .5 + (i - gapAt) * sp; const q = c?.[0] === '?', col = q ? c.slice(1) : c, holder = new T.Group(); let g;
    if (q) { g = qMark(); g.scale.setScalar(r * 1.9); } else { g = G.jewel('bead', col || 'pearl', r); g.traverse(m => { if (m.isMesh) m.material = ghostMat(col ? G.COL[col] : '#ffffff'); }); }
    holder.add(g); nk.g.add(holder); nk.slots.push({ t, ghost: holder }); slots.push({ who, at: holder, ghost: g, neck: nk, t, size: 1, ok: it => it.kind === 'bead' && (!col || it.color === col), full: null, hint: () => say('n', q ? '분홍, 하늘, 분홍… 다음은 무슨 색일까?' : `여기는 ${G.KO[col]} 자리야!`) }); });
  if (pendant) { const holder = new T.Group(), g = new T.Mesh(new T.CircleGeometry(.5, 4), ghostMat('#fff')); const gh = G.jewel(pendant[0], pendant[1], .55); gh.traverse(m => { if (m.isMesh) m.material = ghostMat(G.COL[pendant[1]]); }); holder.add(gh); nk.g.add(holder); nk.slots.push({ t: .5, ghost: holder, pendant: true, r: .78 }); slots.push({ who, at: holder, ghost: gh, size: 1, ok: it => it.kind === pendant[0], full: null, pop: () => nk.bump(3), hint: () => say('n', '여기는 하트 보석 자리야!') }); }
  const off = onTick(dt => nk.update(dt)); nk.off = off; return nk;
}
function makeCrown(who, kinds) {
  const cr = G.crown(); kinds.forEach((k, i) => { const s = cr.slots[i]; let g = null; if (k) { g = G.jewel(k[0], k[1], .42); g.traverse(m => { if (m.isMesh) m.material = ghostMat(G.COL[k[1]]); }); g.position.z = .06; s.o.add(g); } slots.push({ who, at: s.o, ghost: g, size: k ? .9 : .78, z: .14, ok: it => it.kind !== 'bead' && (!k || it.kind === k[0]), full: null, pop: () => { tw(.4, e => cr.g.rotation.z = Math.sin(e * 9) * .06 * (1 - e)); }, hint: () => say('n', '모양이 똑같은 자리를 찾아볼까?') }); }); return cr;
}
const shuffled = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const spread = (who, n, w) => [...Array(n)].map((_, i) => [sideX(who) + (n > 1 ? (i / (n - 1) - .5) * w : 0) * S, -2.35]);

// ================= big friendly buttons =================
async function pads(latch, label) { // both children hold a hand on their own pad; latch = seconds a pad stays lit
  const P = [0, 1].map(w => { const p = G.pad(HUE[w]); p.g.position.set(sideX(w), -1, .5); show(p.g, 1.25 * S); return { w, ...p, k: 0, lit: -99, on: false }; }); let done = false; playing = true; lastProgress = now;
  aim = w => [P[w].g.position.x, P[w].g.position.y];
  const press = w => { const p = P[w]; if (p.k < 1) sfx.button(); p.k = 1; p.lit = now; p.on = true; lastProgress = now; sparks.emit(p.g.position.x, p.g.position.y, 14, HUE[w], 5, .7); };
  assist = press; progress(0, 0, 1); progress(1, 0, 1);
  const off = onTick(dt => { for (const p of P) { const t = near(p.g.position.x, p.g.position.y, 2.1 * S); p.h.rotation.z = Math.sin(now * 4 + p.w) * .15; if (t && !p.on) { p.k += dt / (t.click ? .01 : .6); if (p.k >= 1) press(p.w); } else if (t) p.lit = now; else if (!p.on) p.k = Math.max(0, p.k - dt);
    if (p.on && now - p.lit > latch) { p.on = false; p.k = 0; } p.top.position.z = .16 - clamp(p.k, 0, 1) * .14; p.h.position.z = .4 - clamp(p.k, 0, 1) * .14; p.top.material.emissiveIntensity = .1 + clamp(p.k, 0, 1) * 1.1; p.g.scale.setScalar(Math.max(.001, p.g.scale.x + ((p.on ? 1.38 : 1.25) * S - p.g.scale.x) * .2)); progress(p.w, p.on ? 1 : 0, 1); }
    if (now - lastProgress > 20) { const q = P.find(p => !p.on); if (q) press(q.w); } done = P[0].on && P[1].on; });
  await until(() => done); off(); assist = aim = null; playing = false; sfx.yay(); await wait(.35); P.forEach(p => hide(p.g));
}

// ================= the story =================
let run = 0; const keep = {};
const ch = (i) => { document.querySelectorAll('#steps i').forEach((e, k) => e.className = k < i ? 'done' : k === i ? 'now' : ''); window.__game.chapter = i; };
function wipe() { items = []; slots = []; for (const o of [...scene.children]) if (o.isGroup || (o.isMesh && !o.isSprite)) o.removeFromParent(); ptr.clear(); }

async function hello() {
  ch(0); bgm(true); await say('n', '어서 와! 여기는 반짝반짝 보석 공방이야.');
  const t = say('n', '소이랑 준이, 동그라미에 손을 올려 봐!'); await pads(999); await t; await say('n', '우와, 잘했어! 이제 손으로 보석을 잡을 수 있어.');
}
function trays() { const t = [0, 1].map(w => { const t = G.tray(w ? '#2f7fa8' : '#b53a62'); t.position.set(sideX(w), -2.95, 0); show(t, S * 1.25); return t; }); return t; }
async function make() {
  ch(1); const tr = trays(), nk = makeNecklace(0, ['pink', 'sky', 'pink', '?sky', '?pink'], .42, null);
  nk.g.position.set(sideX(0), 2.4, 0); show(nk.g, 1.2 * S); const cr = makeCrown(1, [null, null, null]); cr.g.position.set(sideX(1), .95, 0); show(cr.g, 1.25 * S);
  keep.nk = nk; keep.cr = cr; keep.tr = tr; progress(0, 0, 5); progress(1, 0, 3);
  await say('n', '소이는 목걸이, 준이는 왕관을 만들 거야.');
  const h0 = spread(0, 5, 4.9), c0 = shuffled(['pink', 'pink', 'pink', 'sky', 'sky']); c0.forEach((c, i) => addItem('bead', c, .42, 0, h0[i], 1.15 * S));
  const h1 = spread(1, 3, 4);['red', 'lemon', 'mint'].forEach((c, i) => addItem('round', c, .62, 1, h1[i], 1.25 * S)); sfx.shine();
  say('n', '보석에 손을 대면 붙어! 줄까지 데려가면, 찰칵!'); await assemble();
  await say('n', '둘 다 완성! 손으로 쓱쓱 문질러서 반짝반짝 닦아 줘.'); await polish([nk.g, cr.g]);
  await say('n', '반짝반짝! 세상에 하나뿐인 보석이야!');
}
async function polish(gs) {
  const k = [0, 0]; playing = true; aim = w => [gs[w].position.x + Math.sin(now * 5) * 1.5, gs[w].position.y]; progress(0, 0, 5); progress(1, 0, 5); let lastS = 0; assist = w => { k[w] += .2; sfx.shine(); }; const t0 = now;
  const off = onTick(dt => { gs.forEach((g, w) => { for (const p of ptr.values()) if (Math.hypot(p.x - g.position.x, p.y - g.position.y) < 3.1 * S && p.v > .015) { k[w] += dt * clamp(p.v * 5, .12, .4); if (now - lastS > .09) { lastS = now; sfx.rub(); sparks.emit(p.x + rnd(-.6, .6), p.y + rnd(-.6, .6), 2, '#fff6d8', 2, .7, 1.5); } }
    if (now - t0 > 18) k[w] += dt * .25; const n = Math.min(5, Math.floor(k[w] * 5 + .001)); if (n > stars[w]) { progress(w, n, 5); sfx.shine(); } if (n >= 5) g.rotation.y = Math.sin(now * 2) * .25; }); });
  await until(() => k[0] >= 1 && k[1] >= 1); off(); assist = aim = null; playing = false; sfx.yay(); gs.forEach(g => { sparks.emit(g.position.x, g.position.y, 30, '#fff0b8', 7, 1); tw(.5, e => g.rotation.y *= 1 - e); });
}
async function blow() {
  ch(2); const ac = G.aircon(); ac.g.position.set(0, H / 2 + 1.5, -.6); scene.add(ac.g); ac.g.scale.setScalar(S); await move(ac.g, [0, 3.7], .8, back); await say('n', '어? 에어컨이 켜졌네.');
  tw(.8, k => ac.flap.rotation.x = k * 1.1); ac.show('18°'); await wait(.5); ac.show('3°'); wind(true); let gust = 1;
  const lines = [...Array(26)].map(() => { const m = new T.Mesh(new T.PlaneGeometry(rnd(1.2, 3), .045), new T.MeshBasicMaterial({ color: '#dff8ff', transparent: true, opacity: .5 })); m.position.set(rnd(-W / 2, W / 2), rnd(-4, 4), 1); m.userData.v = rnd(9, 17); const g = new T.Group(); g.add(m); scene.add(g); return m; });
  const off = onTick(dt => { lines.forEach(m => { m.position.x += m.userData.v * dt * gust; m.position.y += Math.sin(now * 2 + m.userData.v) * dt; m.material.opacity = .5 * gust; if (m.position.x > W / 2 + 2) m.position.x = -W / 2 - 2; }); ac.g.rotation.z = Math.sin(now * 30) * .012 * gust; keep.nk.g.rotation.z = Math.sin(now * 6) * .14 * gust; });
  await say('n', '으아, 바람이 너무 세! 보석이 날아간다!');
  const fly = items.filter(i => i.st === 'done'); // the same jewels the children just fitted
  for (const c of ['grape', 'blue', 'lemon']) { const o = G.jewel(c === 'blue' ? 'star' : 'round', c, .5); o.position.set(rnd(-3, 3), 3, 1); scene.add(o); fly.push({ o, color: c }); }
  fly.forEach((f, i) => { scene.attach(f.o); f.st = 'fly'; f.a = now; f.s = f.o.position.clone(); f.ph = i * 1.7; f.half = i % 2 ? 1 : -1; f.sz = (whoAt(f.half) ? 1.5 : 1.1) * S; f.o.rotation.set(0, 0, 0); }); sfx.poof(); keep.nk.load = 0;
  const bins = [0, 1].map(w => 0), total = [0, 1].map(w => fly.filter(f => whoAt(f.half) === w).length), got = [0, 0]; progress(0, 0, total[0]); progress(1, 0, total[1]); playing = true; lastProgress = now;
  const grab = f => { if (f.st !== 'fly') return; f.st = 'got'; lastProgress = now; const w = whoAt(f.half), n = bins[w]++; sfx.clack(n + 2); sparks.emit(f.o.position.x, f.o.position.y, 14, G.COL[f.color], 5, .8, 1.5); scaleTo(f.o, S * .9, .3); move(f.o, [sideX(w) + (n - (total[w] - 1) / 2) * .95 * S, -2.45, .9], .55).then(() => { got[w]++; progress(w, got[w], total[w]); sfx.tick(n); }); };
  assist = w => { const f = fly.find(f => f.st === 'fly' && whoAt(f.half) === w) || fly.find(f => f.st === 'fly'); f && grab(f); };
  aim = w => { const f = fly.find(f => f.st === 'fly' && whoAt(f.half) === w); return f && [f.o.position.x, f.o.position.y]; };
  const off2 = onTick(dt => { for (const f of fly) { if (f.st !== 'fly') continue; const t = now - f.a, k = Math.min(1, t / 1.2), slow = whoAt(f.half) ? .55 : .8; const x = f.half * (W / 4 + Math.sin(t * slow + f.ph) * W / 5.2), y = .6 + Math.sin(t * slow * 1.6 + f.ph * 2) * 2.4; f.o.position.set(f.s.x + (x - f.s.x) * k, f.s.y + (y - f.s.y) * k, 1); f.o.rotation.y = Math.sin(t * 2) * .8; f.o.rotation.z += dt * 1.2; f.o.scale.setScalar(f.o.scale.x + (f.sz - f.o.scale.x) * .08); const p = near(f.o.position.x, f.o.position.y, (whoAt(f.half) ? 1.35 : .95) * S); if (p && t > 1) grab(f); } if (now - lastProgress > 12) assist?.(1); });
  say('n', '날아다니는 보석을 손으로 잡아 줘!'); await until(() => fly.every(f => f.st === 'got') && got[0] + got[1] === fly.length); off2(); assist = aim = null; playing = false; keep.fly = fly;
  await say('n', '다 잡았다! 이제 둘이 같이 버튼을 꾹 눌러서 에어컨을 끄자!'); await pads(6); wind(false); sfx.powerDown(); ac.show('OFF'); ac.led.material.emissive.set('#333'); ac.led.material.color.set('#444'); tw(.9, k => ac.flap.rotation.x = 1.1 * (1 - k)); await tw(1, k => gust = 1 - k);
  await say('n', '휴, 조용해졌다. 둘이 힘을 합치니까 금방이네!'); off(); lines.forEach(m => m.parent.removeFromParent()); move(ac.g, [0, H / 2 + 2], .8).then(() => ac.g.removeFromParent()); tw(.4, () => keep.nk.g.rotation.z *= .8);
}
function alive(o, amp = .03) { return onTick(() => { const k = Math.sin(now * 3) * amp; o.b.scale.set(1 - k, 1 + k, 1 - k); o.ey?.blink(Math.sin(now * 1.7) > .985 ? .1 : 1); }); }
async function goblin() {
  ch(3); bgm(true, true); const g = keep.gob = G.goblin(); keep.gobOff = alive(g); g.g.position.set(0, -2.6, -1); sparks.emit(0, 0, 40, '#b9a6ff', 8, 1.6); sfx.poof(); await show(g.g, 1.25 * S); sfx.boing();
  const sway = onTick(() => { g.R.rotation.z = .5 + Math.sin(now * 3) * .25; g.L.rotation.z = -.5 - Math.sin(now * 3) * .25; });
  await say('g', '뚝딱! 나는 장난꾸러기 도깨비다! 우와, 반짝이는 거 나도 써 볼래!');
  const cr = keep.cr.g, nk = keep.nk.g; move(cr, [0, 2.1 * S, .3], .8); scaleTo(cr, .62 * S, .8, ease); move(nk, [0, -.15, 1.2], .8); await scaleTo(nk, .62 * S, .8, ease);
  const spin = onTick(dt => { g.g.rotation.y = Math.sin(now * 5) * .4; cr.rotation.y = nk.rotation.y = g.g.rotation.y; cr.position.y += Math.cos(now * 10) * .02; }); await say('g', '나 예쁘지? 빙글빙글, 어, 어, 어지러워!'); spin(); g.g.rotation.y = cr.rotation.y = nk.rotation.y = 0;
  await tw(.35, k => { g.g.rotation.z = k * 1.2; g.g.position.y = -2.6 - k * .6; }); sfx.crash(); shake = .5;
  const bits = []; for (const src of [cr, nk]) { const p = src.position; for (let i = 0; i < 11; i++) { const c = ['pink', 'sky', 'lemon', 'mint', 'red', 'grape'][i % 6], o = i % 3 ? G.jewel('round', c, rnd(.16, .34)) : new T.Group().add(new T.Mesh(new T.TorusGeometry(.5, .07, 8, 18, 1.4), G.gold())); o.position.copy(p); scene.add(o); bits.push({ o, vx: rnd(-7, 7), vy: rnd(3, 9), r: rnd(-7, 7) }); } src.removeFromParent(); }
  keep.fly.forEach(f => { bits.push({ o: f.o, vx: rnd(-4, 4), vy: rnd(4, 8), r: rnd(-5, 5) }); }); keep.nk.off(); keep.tr.forEach(t => hide(t));
  const off = onTick(dt => bits.forEach(b => { b.vy -= 16 * dt; b.o.position.x += b.vx * dt; b.o.position.y += b.vy * dt; b.o.rotation.z += b.r * dt; if (b.o.position.y < -3.1) { b.o.position.y = -3.1; b.vy *= -.35; b.vx *= .6; b.r *= .5; } })); keep.bits = bits; keep.bitsOff = off;
  await wait(1.2); g.sad(true); await tw(.5, k => { g.g.rotation.z = 1.2 * (1 - k); g.g.position.y = -3.2 + .6 * k; }); await say('g', '앗! 부서졌다! 혼날 것 같아. 숨어야지!'); sway();
  sfx.step(); await tw(.9, k => { g.g.position.x = k * (W / 2 + 3); g.g.position.y = -2.6 + Math.abs(Math.sin(k * 14)) * .6; }); g.g.removeFromParent();
  await say('n', '속상하지? 괜찮아. 도와줄 사람을 불러 볼까? 경찰관님, 도와주세요!');
}
async function police() {
  ch(4); bgm(true); siren(true); const car = G.police(), of = G.officer(), g = keep.gob; car.g.position.set(-W / 2 - 4, -3.45, 1.2); car.g.scale.setScalar(1.05 * S); scene.add(car.g); of.g.position.set(-1.1, 1.55, 0); of.g.scale.setScalar(.85); car.b.add(of.g);
  const ofA = alive(of, .02), lights = onTick(dt => { car.lights.forEach((l, i) => l.material.emissiveIntensity = Math.sin(now * 9 + i * Math.PI) > 0 ? 3 : .3); });
  let px = car.g.position.x; const roll = onTick(() => { const d = car.g.position.x - px; px = car.g.position.x; car.wheels.forEach(w => w.rotation.z -= d / .6); car.b.position.y = Math.sin(now * 14) * Math.min(.05, Math.abs(d)); });
  await move(car.g, [0, -3.45], 1.8); siren(false); sfx.horn(); tw(.5, k => of.R.rotation.z = .35 + k * 2.2); await say('p', '출동! 도깨비가 어디 숨었는지 같이 찾아 주세요!'); siren(true); await move(car.g, [W / 2 + 4, -3.45], 1.4); siren(false); keep.bitsOff(); keep.bits.forEach(b => hide(b.o));
  const hs = [0, 1, 2].map(i => { const h = G.hideout(i); h.g.position.set((i - 1) * W * .31, -3, 0); show(h.g, 1.35 * S); return { ...h, i }; }); await wait(.5); g.sad(false); g.ey.look(0, 0); g.g.rotation.z = 0;
  const order = shuffled([0, 1, 2]), other = ['frog', 'chick']; progress(0, 0, 2); progress(1, 0, 2); let crt = [];
  for (let round = 0; round < 2; round++) {
    const at = hs[order[round]], hx = at.g.position.x, lo = -3.1; g.g.scale.setScalar(.72 * S); g.g.position.set(hx, lo, -1.4); scene.add(g.g); let open = null, hot = 0, hh = null; const seen = new Set(); playing = true; lastProgress = now;
    say('n', round ? '또 숨었다! 이번엔 어디 있을까?' : '꼭꼭 숨어라, 머리카락 보인다! 손으로 콕 찾아봐.');
    const t0 = now; const peek = onTick(dt => { g.g.position.y = lo + Math.max(0, Math.sin((now - t0) * 1.4)) * 1.75 * S; at.g.rotation.z = Math.sin(now * 16) * .025; let h = null; for (const p of ptr.values()) { h = hs.find(h => !seen.has(h.i) && Math.hypot(h.g.position.x - p.x, h.g.position.y + 1.4 * S - p.y) < 2.1 * S); if (h) { if (p.click) hot = 1; break; } } if (h !== hh) { hh = h; hot = 0; } if (h) { hot += dt / .45; if (hot >= 1) open = h; } if (now - lastProgress > 22) open = at; });
    assist = () => { open = at; }; aim = w => { if (w) return null; const h = hs.find(h => !seen.has(h.i)); return [h.g.position.x, h.g.position.y + 1.4 * S]; };
    for (;;) { await until(() => open); const h = open; open = null; hot = 0; seen.add(h.i); lastProgress = now; sfx.boing(); tw(.35, k => { h.lid.position.y = h.ly + k * 1.3; h.lid.rotation.z = k * .6; }, back); if (h === at) break;
      const c = G.critter(other[crt.length % 2]); crt.push(c); c.position.set(h.g.position.x, -2.6, -.6); show(c, 1.1 * S); move(c, [h.g.position.x, -3 + 2.5 * 1.35 * S], .5, back); sfx.pick(); await say('n', crt.length % 2 ? '개굴! 개구리였네! 다시 찾아보자.' : '삐약! 병아리였네! 다시 찾아보자.'); move(c, [h.g.position.x, -3], .5).then(() => hide(c)); tw(.4, k => { h.lid.position.y = h.ly + 1.3 * (1 - k); h.lid.rotation.z = .6 * (1 - k); }); }
    peek(); assist = aim = null; playing = false; g.g.position.z = 1.2; sfx.yay(); sparks.emit(hx, -.5, 24, '#ffe08a', 7, 1); move(g.g, [hx, -1.6 * S, 1.2], .4, back); progress(0, round + 1, 2); progress(1, round + 1, 2); await say('g', round ? '에구구, 또 들켰다!' : '으악, 들켰다! 도망가자!');
    const dir = hx > 0 ? -1 : 1; await tw(1, k => { g.g.position.x = hx + (dir * (W / 2 + 3) - hx) * k; g.g.position.y = -2.6 + Math.abs(Math.sin(k * 15)) * .8; }); tw(.3, k => { at.lid.position.y = at.ly + 1.3 * (1 - k); at.lid.rotation.z = .6 * (1 - k); });
  }
  hs.forEach(h => hide(h.g)); g.g.scale.setScalar(1 * S); g.g.position.z = -1; let running = true; const rn = onTick(() => { if (running) { g.g.position.x = Math.sin(now * 1.5) * W * .17; g.g.position.y = -.6 + Math.abs(Math.sin(now * 8)) * .7; g.g.rotation.y = Math.cos(now * 1.5) * .7; } });
  const t = say('p', '둘이 같이 손바닥을 내밀고 외쳐요. 멈춰!'); await pads(6); running = false; rn(); await t; g.g.rotation.y = 0; sfx.boing(); move(g.g, [0, -2.4], .4); g.sad(true);
  car.g.position.x = -W / 2 - 4; siren(true); await move(car.g, [-W * .24, -3.45, 1.2], 1.1); siren(false);
  const bub = new T.Group().add(new T.Mesh(new T.SphereGeometry(2.5, 48, 32), new T.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .2, roughness: 0, iridescence: 1, iridescenceIOR: 1.7, envMapIntensity: 1.6, depthWrite: false }))); bub.position.set(0, -.7, -.4); sfx.gem(4); await show(bub, S); await say('p', '잡았다! 소이, 준이, 도와줘서 고마워요!');
  await say('g', '잘못했어요. 부숴서 미안해. 내가 고치는 거 도와줄게!'); sfx.pick(); sparks.emit(0, -.6, 40, '#dff6ff', 8, 1); bub.removeFromParent(); g.sad(false); Object.assign(keep, { car, of, carOff: () => { ofA(); lights(); roll(); } });
}
async function repair() {
  ch(5); const g = keep.gob ||= G.goblin(); scene.add(g.g); if (keep.car) move(keep.car.g, [-W / 2 - 5, -4.3], 1.2).then(() => { keep.car.g.removeFromParent(); }); move(g.g, [0, -4.9, -1.4], .6); scaleTo(g.g, .8 * S, .6, ease); items = []; slots = [];
  const tr = trays(), cr = makeCrown(0, [['heart', 'pink'], ['star', 'lemon'], ['drop', 'grape']]), nk = makeNecklace(1, [null, null, null], .62, null); cr.g.position.set(sideX(0), .95, 0); nk.g.position.set(sideX(1), 2.4, 0); show(cr.g, 1.25 * S); show(nk.g, 1.2 * S); progress(0, 0, 3); progress(1, 0, 3);
  await say('n', '이번에는 바꿔서 해 보자! 소이는 왕관, 준이는 목걸이!');
  const h0 = spread(0, 3, 4), h1 = spread(1, 3, 4); shuffled([['heart', 'pink'], ['star', 'lemon'], ['drop', 'grape']]).forEach(([k, c], i) => addItem(k, c, .5, 0, h0[i], 1.15 * S));['red', 'pearl', 'sky'].forEach((c, i) => addItem('bead', c, .62, 1, h1[i], 1.15 * S)); sfx.boing();
  say('g', '여기 보석이야! 모양이 똑같은 자리에 넣어 줘!'); const wv = onTick(() => { g.R.rotation.z = .6 + Math.sin(now * 5) * .2; }); await assemble(); await say('g', '우와, 아까보다 더 예뻐졌다! 나도 다음엔 조심할게.'); wv(); tr.forEach(t => hide(t)); Object.assign(keep, { cr, nk });
}
async function mirror() {
  ch(6); if (!keep.cr) { // opened straight at the mirror
    keep.gob = G.goblin(); keep.cr = makeCrown(0, [['heart', 'pink'], ['star', 'lemon'], ['drop', 'grape']]); keep.nk = makeNecklace(1, [null, null, null], .62, null); scene.add(keep.cr.g, keep.nk.g);
    [['heart', 'pink', .5], ['star', 'lemon', .5], ['drop', 'grape', .5], ['bead', 'red', .62], ['bead', 'pearl', .62], ['bead', 'sky', .62]].forEach(([k, c, r], i) => addItem(k, c, r, i < 3 ? 0 : 1, [0, 0])); for (let i = 0; i < 6; i++) autoFit(i < 3 ? 0 : 1); await wait(1.5); }
  const { cr, nk, gob } = keep; move(gob.g, [0, -8], .5); const live = tracker.live; if (live) { $('#load').hidden = false; $('#load').textContent = '마법 거울 준비 중…'; await tracker.loadFaces().catch(() => {}); $('#load').hidden = true; } const ar = live && !!tracker.fl; let off, swap = false, lost = now, had = false;
  if (ar) { tracker.wantFaces = true; say('n', '이제 마법 거울이야! 얼굴을 보여 주면 보석이 몸에 착 붙어!');
    const sm = [null, null]; off = onTick(() => { const f = tracker.faces.map(l => { const q = i => vidToWorld(l[i].x, l[i].y), a = q(10), c = q(152), l1 = q(234), r1 = q(454); return { x: (l1[0] + r1[0]) / 2, a, c, w: Math.hypot(r1[0] - l1[0], r1[1] - l1[1]), rz: Math.atan2(a[0] - c[0], a[1] - c[1]) * -1 }; }).sort((a, b) => a.x - b.x); if (f.length) { lost = now; had = true; }
      const put = (k, o, x, y, s, rz) => { const v = sm[k] ||= [x, y, s, rz];[x, y, s, rz].forEach((n, i) => v[i] += (n - v[i]) * .4); o.visible = true; o.position.set(v[0], v[1], k ? 0 : .5); o.scale.setScalar(v[2]); o.rotation.set(0, 0, v[3]); };
      const one = f.length === 1, A = f[swap && !one ? 1 : 0], B = one ? f[0] : f[swap ? 0 : 1]; const up = (q, d) => [(q.a[0] - q.c[0]) * d, (q.a[1] - q.c[1]) * d];
      if (A) { const u = up(A, .12); put(0, cr.g, A.a[0] + u[0], A.a[1] + u[1], A.w * 1.12 / 3.24, A.rz); } else if (now - lost > 1) cr.g.visible = false;
      if (B) { const u = up(B, .22); put(1, nk.g, B.c[0] - u[0], B.c[1] - u[1], B.w * 1.45 / 4.7, B.rz); } else if (now - lost > 1) nk.g.visible = false; if (Math.random() < .12 && A) sparks.emit(A.a[0] + rnd(-1, 1), A.a[1] + rnd(0, 1), 1, '#fff2c0', 1, .8, 2); });
    const limit = now + 9; await until(() => had || now > limit); await wait(3); await say('n', '우와, 정말 잘 어울린다! 이번엔 서로 바꿔 볼까?'); swap = true; sm.fill(null); sfx.yay(); await wait(4);
  } else { const bs = [['#8a2f4d', -.5], ['#1f5f7a', .5]].map(([c, k]) => { const b = G.bust(c); b.position.set(k * W / 2, -4.6, -.8); show(b, 1.5 * S); return b; }); nk.g.visible = cr.g.visible = true; move(cr.g, [-W / 4, -4.6 + 5.75 * S, -.6], .8); scaleTo(cr.g, .85 * S, .8, ease); move(nk.g, [W / 4, -.9 * S, 1.6], .8); scaleTo(nk.g, .8 * S, .8, ease); off = onTick(() => { if (Math.random() < .1) sparks.emit((Math.random() < .5 ? -1 : 1) * W / 4 + rnd(-2, 2), rnd(-1, 3), 1, '#fff2c0', 1, .9, 2); }); await say('n', '짜잔! 둘이 함께 만든 보석이 완성됐어!'); }
  await say('n', '기념사진 찍자! 하나, 둘, 셋 하면 웃어!'); for (const n of [3, 2, 1]) { $('#count').textContent = n; $('#count').hidden = false; sfx.count(n); await wait(.85); } $('#count').hidden = true; sfx.shutter(); $('#flash').classList.add('on'); const url = snap(); setTimeout(() => $('#flash').classList.remove('on'), 350);
  $('#shot').src = url; $('#end').hidden = false; window.__game.photo = url.length; sfx.yay(); ch(7); off(); tracker.stop(); await say('n', '오늘 놀이는 여기까지! 소이야, 준이야, 어떤 보석이 제일 예뻤어?');
}
function snap() { R.render(scene, cam); const c = document.createElement('canvas'), w = c.width = 1600, h = c.height = Math.round(1600 * innerHeight / innerWidth), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#12484c'); g.addColorStop(1, '#0b2b30'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  if (tracker.live) { const vw = video.videoWidth, vh = video.videoHeight, k = Math.max(w / vw, h / vh); x.save(); x.translate(w / 2, h / 2); x.scale(-k, k); x.drawImage(video, -vw / 2, -vh / 2); x.restore(); } x.drawImage(canvas, 0, 0, w, h);
  x.strokeStyle = '#ffc44a'; x.lineWidth = 26; x.strokeRect(13, 13, w - 26, h - 26); x.font = '46px Jua,"Apple SD Gothic Neo",sans-serif'; x.textAlign = 'center'; x.lineWidth = 10; x.strokeStyle = '#7a2340'; x.fillStyle = '#fff'; x.strokeText('소이랑 준이의 보석 공방', w / 2, h - 48); x.fillText('소이랑 준이의 보석 공방', w / 2, h - 48); return c.toDataURL('image/jpeg', .9); }

async function story(from = 0) { const id = ++run; heroOff?.(); heroOff = null; wipe(); document.body.classList.add('play'); chips(); const parts = [hello, make, blow, goblin, police, repair, mirror]; for (let i = from; i < parts.length; i++) { if (id !== run) return; await parts[i](); } }

// ================= loop =================
let shake = 0, t0 = performance.now(), slow = 0, pr = 2;
function frame(t) {
  requestAnimationFrame(frame); const real = Math.min(.1, (t - t0) / 1000); t0 = t; const dt = Math.min(.05, real) * speed; now += dt;
  if (tracker.live) try { tracker.tick(t); } catch (e) { console.warn('tracking', e); }
  pointers(); jewels(dt); for (const f of [...ticks]) f(dt); for (const w of [...tweens]) { w.t += dt; const k = Math.min(1, w.t / w.d); w.f(w.e(k)); if (k >= 1) { tweens.delete(w); w.r(); } }
  sparks.update(dt); shake = Math.max(0, shake - dt); cam.position.x = Math.sin(now * 60) * shake * .3; R.render(scene, cam);
  if (real > .045) { if (++slow > 90 && pr > 1) { pr = 1; R.setPixelRatio(1); R.setSize(innerWidth, innerHeight, false); } } else slow = Math.max(0, slow - 2);
}

// ================= doors: start, end, settings =================
const msg = t => { $('#msg').textContent = t; $('#msg').hidden = !t; };
let busy = false;
async function begin(camera) {
  if (busy) return; busy = true; audio(); stopSpeech(); msg(''); $('#load').hidden = false;
  if (camera) {
    try { $('#load').textContent = '카메라 켜는 중…'; await tracker.startCamera(); document.body.classList.add('cam'); } catch (e) { busy = false; $('#load').hidden = true; msg(e.name === 'NotFoundError' ? '이 컴퓨터에서 카메라를 찾지 못했어요. 마우스로 놀 수 있어요.' : e.name === 'NotAllowedError' ? '카메라가 아직 꺼져 있어요. 방금 허용했다면 한 번 더 눌러 주세요. 그래도 안 되면 주소창 옆 카메라 표시에서 허용해 주세요.' : '다른 앱이 카메라를 쓰고 있을 수 있어요. 그 앱을 닫고 다시 눌러 주세요.'); return; }
    if (!tracker.ready) try { await tracker.load(k => $('#load').textContent = `손 알아보는 마법 준비 중… ${Math.round(k * 100)}%`); } catch (e) { console.warn(e); window.__game.trackError = String(e); tracker.ready = false; msg('손 인식을 켜지 못해서 큰 움직임과 마우스로 놀게요.'); }
  }
  $('#load').hidden = true; $('#start').hidden = true; $('#end').hidden = true; busy = false; story(+window.__game.from || 0);
}
$('#goCam').onclick = () => begin(true); $('#goMouse').onclick = () => begin(false);
$('#seat').onclick = () => { seat = 1 - seat; $('#s0').textContent = NAME[seat]; $('#s1').textContent = NAME[1 - seat]; $('#s0').dataset.w = seat; $('#s1').dataset.w = 1 - seat; chips(); };
$('#mute').onclick = e => { const m = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', m); e.currentTarget.textContent = m ? '소리 켜기' : '소리 끄기'; setMuted(m); };
$('#full').onclick = () => { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}); };
$('#again').onclick = () => location.reload();
let dl = null; window.claude?.use?.('downloads').then(d => { dl = d; if (!d) $('#save').hidden = true; }).catch(() => {});
$('#save').onclick = async () => { const src = $('#shot').src, name = 'jewelry-workshop.jpg'; if (window.claude) { try { await dl?.save({ filename: name, data: await (await new Promise(r => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); c.toBlob(r, 'image/jpeg', .9); }; i.src = src; })) }); } catch (e) { $('#save').textContent = '저장하지 못했어요'; } } else { const a = document.createElement('a'); a.href = src; a.download = name; a.click(); } };
window.__game = { chapter: -1, from: 0, TEST, tracker, ptr, get items() { return items; }, get slots() { return slots; }, get playing() { return playing; }, get size() { return { W, H, S }; }, set speed(v) { speed = v; }, set bots(b) { bots = b; }, assist: w => assist?.(w), aim: w => aim?.(w), sideX, slotPos: s => slotPos(s).clone(), scene, get now() { return now; } };
function hero() { // first screen: the troublemaker shows off the jewels
  const g = G.goblin(), cr = G.crown(), nk = G.necklace(), all = new T.Group(); const k = [['round', 'red'], ['round', 'sky'], ['round', 'mint']]; k.forEach(([a, c], i) => { const j = G.jewel(a, c, .46); j.position.z = .14; cr.slots[i].o.add(j); });
  ['pink', 'lemon', 'sky', 'lemon', 'pink'].forEach((c, i) => { const h = new T.Group(); h.add(G.jewel('bead', c, .4)); nk.g.add(h); nk.slots.push({ t: .5 + (i - 2) * .2, ghost: h }); }); nk.load = 4; cr.g.position.set(0, 3.15, 0); cr.g.scale.setScalar(.62); nk.g.position.set(0, 1.15, 1.35); nk.g.scale.setScalar(.56); all.add(g.g, cr.g, nk.g); scene.add(all);
  const fl = ['heart', 'star', 'drop', 'round', 'round', 'heart'].map((kd, i) => { const j = G.jewel(kd, ['pink', 'lemon', 'grape', 'mint', 'sky', 'red'][i], .5); scene.add(j); return j; }); const a = alive(g);
  const place = () => { const narrow = innerWidth < 820, x = narrow ? 0 : W * .255, s = narrow ? .5 : 1.28 * S; all.position.set(x, narrow ? 2.2 : -2.9, 0); all.scale.setScalar(s); return [x, s]; }; 
  const off = onTick(dt => { const [x, s] = place(); nk.update(dt); all.rotation.y = Math.sin(now * .9) * .25; g.R.rotation.z = .9 + Math.sin(now * 3) * .3; g.L.rotation.z = -.5 - Math.sin(now * 2) * .15; fl.forEach((j, i) => { const t = now * .35 + i * Math.PI / 3; j.position.set(x + Math.cos(t) * 3.1 * s, -.1 * s + Math.sin(t) * 3 * s + (innerWidth < 820 ? 2.8 : 0), Math.sin(t) * .6 - .5); j.rotation.y = Math.sin(now * 1.4 + i) * .7; j.scale.setScalar(s * .95); }); if (Math.random() < .05) sparks.emit(x + rnd(-3, 3), rnd(-3, 4), 1, '#fff2c0', 1, .8); });
  return () => { off(); a(); };
}
resize(); let heroOff = hero(); requestAnimationFrame(frame); chips();
