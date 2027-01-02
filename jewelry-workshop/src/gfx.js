// All 3D art is modelled here from simple shapes: jewels, crown, necklace, and the cast.
import * as T from 'three';
import { RoundedBoxGeometry } from 'rounded';

export const COL = { pink: '#ff3f7f', sky: '#2fb4ff', lemon: '#ffc91f', mint: '#1fd18a', red: '#ff2f3f', blue: '#2f62ff', grape: '#a04bff', pearl: '#fff3ea' };
export const KO = { pink: '분홍', sky: '하늘', lemon: '노랑', mint: '초록', red: '빨강', blue: '파랑', grape: '보라', pearl: '하양' };

export function makeEnv(renderer) { // jeweller's light box: soft panels + many small lamps, which is what makes facets twinkle
  const s = new T.Scene(); s.background = new T.Color('#1c2b2c');
  const lamp = (x, y, z, w, h, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  lamp(0, 9, 2, 10, 5, '#fff6e6', 9); lamp(-9, 2, 4, 4, 8, '#ffd9e6', 5); lamp(9, 3, 4, 4, 8, '#d6f1ff', 5); lamp(0, -8, 3, 10, 4, '#ffb870', 1.4); lamp(0, 1, 11, 5, 2.5, '#ffffff', 4);
  for (let i = 0; i < 26; i++) { const a = i * 2.4, y = -5 + (i * 3.7) % 12; lamp(Math.cos(a) * 9, y, Math.sin(a) * 9, .7, .7, i % 3 ? '#ffffff' : '#ffe2a8', 26); }
  const g = new T.PMREMGenerator(renderer), t = g.fromScene(s, .008).texture; g.dispose(); return t;
}
export const clay = (c, o = {}) => new T.MeshPhysicalMaterial({ color: c, roughness: .5, clearcoat: .35, clearcoatRoughness: .4, envMapIntensity: .3, ...o });
export const gold = () => new T.MeshStandardMaterial({ color: '#ffc44a', metalness: 1, roughness: .2, envMapIntensity: 1.25 });
export const gemMat = (k) => k === 'pearl'
  ? new T.MeshPhysicalMaterial({ color: '#fff4ec', roughness: .18, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6, sheen: 1, sheenColor: new T.Color('#ffc6dc'), envMapIntensity: .8 })
  : new T.MeshPhysicalMaterial({ color: COL[k], roughness: .03, metalness: .35, flatShading: true, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 2.1, emissive: COL[k], emissiveIntensity: .34, iridescence: .25, iridescenceIOR: 1.8 });
export const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); return o; };
const add = (g, ...c) => { c.forEach(x => g.add(x)); return g; };
export const box = (w, h, d, r, m, x, y, z) => mesh(new RoundedBoxGeometry(w, h, d, 5, r), m, x, y, z);
const ball = (r, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = mesh(new T.SphereGeometry(r, 32, 24), m, x, y, z); o.scale.set(sx, sy, sz); return o; };
const cap = (r, l, m, x, y, z, rz = 0, rx = 0) => { const o = mesh(new T.CapsuleGeometry(r, l, 6, 18), m, x, y, z); o.rotation.set(rx, 0, rz); return o; };

// ---- jewels ----
const brilliant = (r, n = 9) => { // round brilliant cut, table facing the viewer
  const g = new T.LatheGeometry([[0, .42], [.56, .42], [.8, .26], [1, .04], [1, -.04], [.55, -.45], [0, -.85]].map(p => new T.Vector2(p[0] * r, p[1] * r)).reverse(), n); g.rotateX(Math.PI / 2); const q = g.toNonIndexed(); q.computeVertexNormals(); return q;
};
function outline(kind) {
  const s = new T.Shape();
  if (kind === 'heart') { s.moveTo(0, -.95); s.bezierCurveTo(-.5, -.5, -1.05, -.1, -1, .42); s.bezierCurveTo(-.95, .95, -.25, 1, 0, .5); s.bezierCurveTo(.25, 1, .95, .95, 1, .42); s.bezierCurveTo(1.05, -.1, .5, -.5, 0, -.95); }
  else if (kind === 'star') for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .5 : 1.08; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  else if (kind === 'drop') { s.moveTo(0, 1.1); s.bezierCurveTo(.25, .5, .78, .2, .78, -.28); s.bezierCurveTo(.78, -1.1, -.78, -1.1, -.78, -.28); s.bezierCurveTo(-.78, .2, -.25, .5, 0, 1.1); }
  return s;
}
const cutGem = (kind, r) => { const g = new T.ExtrudeGeometry(outline(kind), { depth: .16, bevelEnabled: true, bevelThickness: .3, bevelSize: .3, bevelOffset: -.3, bevelSegments: 2, curveSegments: 5 }); g.translate(0, 0, -.08); g.scale(r, r, r); return g; };
const cache = {}; const geo = (k, f) => cache[k] ||= f();
export function jewel(kind, color, r = .6) {
  const g = new T.Group(); let m;
  if (kind === 'bead') { // real bead with a hole along x, so it can slide on the string
    m = mesh(color === 'pearl' ? geo('pearl' + r, () => new T.TorusGeometry(r * .55, r * .45, 22, 36)) : geo('bead' + r, () => new T.TorusGeometry(r * .55, r * .47, 6, 9)), gemMat(color)); const q = new T.Group(); m.rotation.y = Math.PI / 2; m.scale.z = 1.75; q.add(m); g.add(q); g.userData.spin = q;
  } else if (kind === 'round') g.add(m = mesh(geo('rb' + r, () => brilliant(r)), gemMat(color)));
  else g.add(m = mesh(geo(kind + r, () => cutGem(kind, r)), gemMat(color)));
  if (kind === 'heart' || kind === 'star' || kind === 'drop') { const t = mesh(new T.TorusGeometry(r * .2, r * .06, 10, 24), gold(), 0, r * (kind === 'heart' ? .85 : 1.22), 0); g.add(t); g.userData.ring = t; }
  Object.assign(g.userData, { kind, color, r, gem: m }); return g;
}
export function necklace() { // string that sags with the weight of the beads
  const g = new T.Group(), W = 2.35, strMat = new T.MeshStandardMaterial({ color: '#ffe6b0', roughness: .6, metalness: .3 });
  const str = mesh(new T.BufferGeometry(), strMat); g.add(str);
  const posts = [-1, 1].map(s => { const p = new T.Group(); add(p, ball(.17, gold(), 0, 0, 0), mesh(new T.TorusGeometry(.2, .05, 10, 24), gold(), 0, .3, 0)); p.position.x = s * W; g.add(p); return p; });
  const o = { g, W, sag: .7, vs: 0, load: 0, slots: [], posts,
    at(t) { const x = (t * 2 - 1) * W; return new T.Vector3(x, -this.sag * (1 - (x / W) ** 2), 0); },
    tan(t) { return Math.atan(2 * this.sag * (t * 2 - 1) / W); },
    bump(v = 1.6) { this.vs += v; },
    update(dt) { const goal = .62 + this.load * .1; for (let n = Math.ceil(dt / .02), h = dt / n, i = 0; i < n; i++) { this.vs += ((goal - this.sag) * 70 - this.vs * 5) * h; this.sag += this.vs * h; }
      const c = new T.CatmullRomCurve3([...Array(13)].map((_, i) => this.at(i / 12))); str.geometry.dispose(); str.geometry = new T.TubeGeometry(c, 36, .035, 6);
      for (const s of this.slots) { const p = this.at(s.t); s.ghost.position.copy(p); s.ghost.rotation.z = this.tan(s.t); if (s.pendant) s.ghost.position.y -= s.r * 1.25; } } };
  return o;
}
export function crown(big = 3) {
  const g = new T.Group(), in_ = new T.Group(), m = gold(); g.add(in_); in_.rotation.x = .2; const R = 1.62;
  const band = mesh(new T.CylinderGeometry(R, R * .94, .74, 64, 1, true), m); band.material.side = T.DoubleSide; in_.add(band);
  for (const y of [-.37, .37]) { const t = mesh(new T.TorusGeometry(y < 0 ? R * .945 : R, .07, 12, 72), m, 0, y, 0); t.rotation.x = Math.PI / 2; in_.add(t); }
  const velvet = ball(R * .93, clay('#b3263f', { roughness: .95, clearcoat: 0, sheen: 1, sheenColor: new T.Color('#ff8f9e') }), 0, .22, 0, 1, .42, 1); in_.add(velvet);
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, k = i % 9 === 0 ? 1.25 : 1; const p = new T.Group(); const c = mesh(new T.ConeGeometry(.42, 1.05 * k, 4), m, 0, .84 + (k - 1) * .5, 0); c.scale.z = .22; add(p, c, ball(.14 * k, m, 0, k > 1 ? 1.66 : 1.42, 0)); p.position.set(Math.sin(a) * R, 0, Math.cos(a) * R); p.rotation.y = a; in_.add(p); }
  const slots = (big === 3 ? [0, -.72, .72] : [0, -.72, .72, -1.3, 1.3]).map(a => { const s = new T.Group(); s.position.set(Math.sin(a) * (R + .1), 0, Math.cos(a) * (R + .1)); s.rotation.y = a; const ring = mesh(new T.TorusGeometry(.47, .08, 12, 40), m); const hole = mesh(new T.CircleGeometry(.46, 32), new T.MeshStandardMaterial({ color: '#5a3410', roughness: .9 }), 0, 0, -.03); add(s, ring, hole); in_.add(s); return { o: s, r: .47, full: null }; });
  return { g, in_, slots, band };
}
// ---- cast ----
function eyes(r, gap, y, z, dark = '#2a1712') {
  const g = new T.Group(), list = [-1, 1].map(s => { const e = new T.Group(); const w = ball(r, clay('#ffffff', { roughness: .2 }), 0, 0, 0, 1, 1.12, .55), p = ball(r * .58, clay(dark, { roughness: .1, clearcoat: 1 }), 0, 0, r * .38, 1, 1.1, .5), h = ball(r * .18, new T.MeshBasicMaterial({ color: '#fff' }), r * .2, r * .25, r * .66); const pp = add(new T.Group(), p, h); add(e, w, pp); e.userData.pupil = pp; e.position.set(s * gap, y, z); g.add(e); return e; });
  g.userData = { list, look(x, yy) { list.forEach(e => e.userData.pupil.position.set(x * r * .3, yy * r * .3, 0)); }, blink(k) { list.forEach(e => e.scale.y = k); } }; return g;
}
const smile = (r, c, x, y, z, arc = Math.PI * .8) => { const m = mesh(new T.TorusGeometry(r, r * .17, 10, 28, arc), clay(c, { roughness: .3 }), x, y, z); m.rotation.z = -Math.PI / 2 - arc / 2; const g = add(new T.Group(), m); g.userData.flip = s => { m.rotation.z = s ? Math.PI / 2 - arc / 2 : -Math.PI / 2 - arc / 2; m.position.y = s ? y - r * .9 : y; }; return g; };
export function goblin() { // a round, clumsy dokkaebi of our own: top-knot, patched vest, wooden club
  const g = new T.Group(), b = new T.Group(); g.add(b); const skin = clay('#7fa6e8'), dk = clay('#31405f', { roughness: .8 }), vest = clay('#ff7a4d'), cream = clay('#fff0cf');
  add(b, ball(1.25, skin, 0, 1.5, 0, 1, 1.06, .86), ball(1.28, vest, 0, 1.08, -.02, 1, .74, .9), ball(.8, cream, 0, .95, .52, .78, .72, .8));
  const patch = box(.42, .42, .1, .05, clay('#ffd25a'), -.78, 1.18, .84); patch.rotation.set(0, -.65, .2); b.add(patch);
  add(b, ball(1.14, dk, 0, 2.02, -.16, 1.04, .74, .84)); for (let i = -3; i <= 3; i++) { const t = mesh(new T.ConeGeometry(.2, .46, 10), dk, i * .27, 2.28 - Math.abs(i) * .09, .76 - Math.abs(i) * .06); t.rotation.set(.35, 0, Math.PI - i * .12); b.add(t); }
  add(b, ball(.34, dk, 0, 3, -.1, 1, 1.15, 1), mesh(new T.TorusGeometry(.24, .08, 10, 24), vest, 0, 2.74, -.1)); b.children.at(-1).rotation.x = Math.PI / 2;
  const ey = eyes(.27, .42, 1.78, .98); b.add(ey); const brows = [-1, 1].map(s => { const c = cap(.07, .34, dk, s * .44, 2.14, 1.06, s * -.35 + Math.PI / 2); b.add(c); return c; });
  add(b, ball(.2, clay('#6b8fd4'), 0, 1.5, 1.1, 1.1, .85, .9), ball(.17, clay('#ff9eb0'), -.74, 1.42, .82), ball(.17, clay('#ff9eb0'), .74, 1.42, .82)); [-1, 1].forEach(s => b.add(ball(.28, skin, s * 1.2, 1.65, -.05, .6, 1, .6)));
  const mouth = smile(.3, '#5a2436', 0, 1.28, 1.05); b.add(mouth); const tooth = box(.14, .17, .1, .03, clay('#fff'), .14, 1.05, 1.12); b.add(tooth);
  const arm = s => { const a = new T.Group(); add(a, cap(.2, .55, vest, 0, -.34, 0), ball(.27, skin, 0, -.82, 0)); a.position.set(s * 1.1, 1.3, .15); a.rotation.z = s * .5; b.add(a); return a; }; const L = arm(-1), R = arm(1);
  const club = new T.Group(), wood = clay('#9a5a2c', { roughness: .7 }); const cl = mesh(new T.LatheGeometry([[0, -1], [.13, -1], [.13, -.3], [.3, .5], [.36, 1.1], [.24, 1.4], [0, 1.45]].map(p => new T.Vector2(...p)), 24), wood); club.add(cl); for (let i = 0; i < 14; i++) { const a = i * 2.4, y = .25 + (i % 5) * .24; club.add(ball(.07, clay('#ffcf6b'), Math.cos(a) * (.24 + y * .1), y, Math.sin(a) * (.24 + y * .1))); } club.position.set(0, -.8, .25); club.rotation.x = .5; R.add(club);
  const legs = [-1, 1].map(s => { const l = add(new T.Group(), cap(.25, .25, cream, 0, -.1, 0), ball(.3, clay('#6a3f2a'), 0, -.42, .12, 1, .62, 1.35)); l.position.set(s * .52, .42, 0); b.add(l); return l; });
  return { g, b, ey: ey.userData, L, R, club, legs, sad(k) { mouth.userData.flip(k); tooth.visible = !k; brows.forEach((c, i) => c.rotation.z = Math.PI / 2 + (i ? 1 : -1) * (k ? .45 : -.35)); } };
}
export function officer() {
  const g = new T.Group(), b = new T.Group(); g.add(b); const navy = clay('#24407e'), skin = clay('#ffd2ae'), brass = gold();
  add(b, ball(.86, navy, 0, .95, 0, 1, 1.1, .78), ball(.84, skin, 0, 2.28, 0, 1, .95, .9), box(1.72, .2, 1.34, .09, clay('#101b38'), 0, .72, 0), box(.34, .26, .1, .04, brass, 0, .72, .7));
  const hair = ball(.87, clay('#4a2c20', { roughness: .8 }), 0, 2.38, -.12, 1.02, .9, .88); b.add(hair);
  const hat = new T.Group(); const top = mesh(new T.CylinderGeometry(1.02, .82, .42, 40), navy, 0, .24, 0), bandm = mesh(new T.CylinderGeometry(.84, .84, .22, 40), clay('#101b38'), 0, 0, 0), vis = mesh(new T.CylinderGeometry(.74, .74, .07, 40, 1, false, -Math.PI / 2, Math.PI), clay('#101b38', { clearcoat: 1, roughness: .2 }), 0, -.1, .42); vis.rotation.x = .2; const st = mesh(cutGem('star', .19), brass, 0, .22, .97); add(hat, top, bandm, vis, st); hat.position.set(0, 2.9, .02); hat.rotation.x = -.1; b.add(hat);
  const ey = eyes(.15, .31, 2.3, .7); add(b, ey, ball(.11, clay('#f5b58c'), 0, 2.12, .78), ball(.13, clay('#ff9d94'), -.5, 2.08, .6), ball(.13, clay('#ff9d94'), .5, 2.08, .6), smile(.2, '#8a3a34', 0, 2.03, .71), mesh(cutGem('star', .17), brass, -.38, 1.3, .68));
  const arm = s => { const a = new T.Group(); add(a, cap(.18, .5, navy, 0, -.3, 0), ball(.22, skin, 0, -.72, 0)); a.position.set(s * .8, 1.42, .05); a.rotation.z = s * .35; b.add(a); return a; }; const L = arm(-1), R = arm(1);
  [-1, 1].forEach(s => add(b, cap(.23, .2, clay('#1a2c5c'), s * .36, .1, 0), ball(.26, clay('#101b38'), s * .36, -.16, .12, 1, .6, 1.35))); return { g, b, L, R, ey: ey.userData };
}
export function police() { // open-top car
  const g = new T.Group(), b = new T.Group(); g.add(b); const wh = clay('#ffffff', { clearcoat: 1, roughness: .25 }), bl = clay('#2b63d9', { clearcoat: 1, roughness: .25 }), dark = clay('#26303a');
  add(b, box(5.4, 1.15, 2.2, .45, wh, 0, .95, 0), box(5.5, .34, 2.26, .16, bl, 0, .9, 0), box(2.7, .3, 1.7, .12, dark, -.35, 1.5, 0), box(.32, .9, 1.7, .14, clay('#f0a15c'), -1.9, 1.75, 0), box(.32, .8, 1.7, .14, clay('#f0a15c'), -.35, 1.7, 0));
  const ws = box(.12, .95, 1.8, .05, new T.MeshPhysicalMaterial({ color: '#bfeaff', transparent: true, opacity: .45, roughness: .05 }), 1.2, 1.85, 0); ws.rotation.z = .35; b.add(ws);
  const lights = [['#ff4d5a', -.3], ['#3d8bff', .3]].map(([c, z]) => { const m = ball(.24, new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .6, roughness: .2 }), 2.1, 1.66, z + .35); b.add(m); return m; });
  add(b, ball(.25, new T.MeshStandardMaterial({ color: '#fff4c2', emissive: '#ffe28a', emissiveIntensity: 1 }), 2.6, 1.05, .8, .5, 1, 1)); const star = mesh(cutGem('star', .36), gold(), .5, .95, 1.1); b.add(star);
  const wheels = [-1.65, 1.65].map(x => { const w = add(new T.Group(), mesh(new T.CylinderGeometry(.58, .58, .4, 32), dark), mesh(new T.CylinderGeometry(.3, .3, .44, 20), clay('#dfe6ec'))); w.children.forEach(c => c.rotation.x = Math.PI / 2); w.children.push(); for (let i = 0; i < 4; i++) { const n = box(.1, .42, .46, .03, clay('#9fb0bd')); n.rotation.z = i * Math.PI / 4; w.add(n); } w.position.set(x, .5, .95); g.add(w); return w; });
  return { g, b, wheels, lights };
}
export function aircon() {
  const g = new T.Group(), w = clay('#f7fbfb', { roughness: .3, clearcoat: .8 }); add(g, box(6.2, 1.5, 1.2, .38, w), box(5.5, .34, .2, .1, clay('#2b4648'), 0, -.48, .56)); const flap = new T.Group(); flap.add(box(5.4, .1, .55, .05, w, 0, 0, .26)); flap.position.set(0, -.62, .5); g.add(flap);
  const led = ball(.09, new T.MeshStandardMaterial({ color: '#43f0b0', emissive: '#43f0b0', emissiveIntensity: 2 }), 2.6, .1, .6); g.add(led);
  const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const show = s => { x.clearRect(0, 0, 256, 96); x.fillStyle = '#1aa59a'; x.font = 'bold 76px -apple-system,sans-serif'; x.textAlign = 'center'; x.fillText(s, 128, 76); tx.needsUpdate = true; }; show('18°');
  g.add(mesh(new T.PlaneGeometry(1.1, .41), new T.MeshBasicMaterial({ map: tx, transparent: true }), 1.9, .16, .606)); return { g, flap, led, show };
}
function palm(c) { const g = new T.Group(), m = clay(c); add(g, ball(.42, m, 0, -.14, 0, 1, .95, .4)); [[-.3, .36, .24, .27], [-.1, .47, .07, .32], [.12, .45, -.08, .3], [.32, .31, -.26, .22]].forEach(([x, y, r, l]) => g.add(cap(.1, l, m, x, y, 0, r))); g.add(cap(.11, .24, m, -.46, -.02, 0, .95)); return g; }
export function pad(color) { const g = new T.Group(); const base = mesh(new T.CylinderGeometry(1.12, 1.22, .34, 56), clay('#fff7e6')), top = mesh(new T.CylinderGeometry(.96, .96, .3, 56), new T.MeshPhysicalMaterial({ color, roughness: .3, clearcoat: 1, emissive: color, emissiveIntensity: .1, envMapIntensity: .6 }), 0, 0, .16); base.rotation.x = top.rotation.x = Math.PI / 2; const h = palm('#ffffff'); h.position.z = .4; h.scale.setScalar(1.15); add(g, base, top, h); return { g, top, h }; }
export function hideout(i) { // gift box, clay jar, bush
  const g = new T.Group(), lid = new T.Group();
  if (i === 0) { add(g, box(2.5, 1.9, 1.8, .16, clay('#ff6f91'), 0, .95, 0), box(.42, 1.94, 1.86, .05, clay('#fff0c9'), 0, .95, 0)); add(lid, box(2.75, .5, 2, .14, clay('#ff8aa6'), 0, 0, 0), box(.46, .54, 2.06, .05, clay('#fff0c9'), 0, 0, 0)); [-1, 1].forEach(s => { const t = mesh(new T.TorusGeometry(.33, .12, 12, 28), clay('#ffd25a'), s * .32, .5, .2); t.rotation.z = s * .5; t.scale.y = .7; lid.add(t); }); lid.position.y = 2.05; }
  if (i === 1) { const br = clay('#8a4a2b', { clearcoat: 1, roughness: .35 }); g.add(mesh(new T.LatheGeometry([[0, 0], [.75, 0], [1.25, .7], [1.3, 1.25], [1, 1.95], [.82, 2.1], [.95, 2.2]].map(p => new T.Vector2(...p)), 48), br)); const r = mesh(new T.TorusGeometry(1.27, .05, 8, 48), clay('#c07a45'), 0, 1.1, 0); r.rotation.x = Math.PI / 2; g.add(r); add(lid, mesh(new T.LatheGeometry([[1.08, 0], [1.05, .15], [.5, .34], [0, .38]].map(p => new T.Vector2(...p)), 48), br), ball(.17, br, 0, .5, 0)); lid.position.y = 2.2; }
  if (i === 2) { const a = clay('#2f9e62', { roughness: .8 }), c = clay('#48bd78', { roughness: .8 }); [[-.9, .65, .75], [.9, .65, .75], [0, .7, .95]].forEach(([x, y, r], k) => g.add(ball(r, k % 2 ? c : a, x, y, 0))); [[-.5, 0, .8], [.55, .05, .75], [0, .5, .8]].forEach(([x, y, r], k) => lid.add(ball(r, k % 2 ? a : c, x, y, 0))); [[-.6, .3], [.3, .7], [.8, 0]].forEach(([x, y]) => lid.add(ball(.13, clay('#ffd9e6'), x, y, .74))); lid.position.y = 1.55; }
  g.add(lid); return { g, lid, ly: lid.position.y };
}
export function critter(kind) { const g = new T.Group(), f = kind === 'frog', m = clay(f ? '#63c95c' : '#ffd84d'); add(g, ball(.72, m, 0, .6, 0, 1, .88, .85)); if (f) { [-1, 1].forEach(s => g.add(ball(.24, m, s * .36, 1.2, .2))); const e = eyes(.17, .36, 1.25, .36); add(g, e, smile(.28, '#2b6a2c', 0, .72, .58)); } else { const e = eyes(.12, .25, .82, .54); const k = mesh(new T.ConeGeometry(.14, .28, 12), clay('#ff8a2b'), 0, .62, .7); k.rotation.x = Math.PI / 2; add(g, e, k, ball(.1, m, 0, 1.28, 0, .7, 1.6, .7)); } return g; }
export function bench(W) { const g = new T.Group(), wood = clay('#b86a3a', { roughness: .55, clearcoat: .6 }); add(g, box(W + 4, .5, 4, .2, wood, 0, 0, 0), box(W + 4, 3, 3.4, .2, clay('#7d3f26'), 0, -1.7, -.1)); return g; }
export function tray(c, w = 5.4) { const g = new T.Group(); add(g, box(w, .34, 1.9, .16, gold(), 0, -.08, 0), box(w - .3, .34, 1.62, .15, clay(c, { roughness: 1, clearcoat: 0, envMapIntensity: .25 }), 0, .05, 0)); g.rotation.x = .32; return g; }
export function bust(c) { const g = new T.Group(); g.add(mesh(new T.LatheGeometry([new T.Vector2(0, 0), ...new T.SplineCurve([[1.1, 0], [1.12, .16], [.5, .38], [.4, .8], [1.2, 1.35], [1.36, 1.95], [1.02, 2.5], [.56, 2.9], [.5, 3.4], [.44, 3.58]].map(p => new T.Vector2(...p))).getPoints(60), new T.Vector2(0, 3.62)], 64), clay(c, { roughness: .95, clearcoat: 0, sheen: 1, sheenColor: new T.Color('#fff') }))); return g; }

// ---- sparkles ----
export class Sparks {
  constructor(scene, n = 220) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, '#fff'); gr.addColorStop(.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 7 : 31; x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } x.fill();
    const t = new T.CanvasTexture(c); this.i = 0; this.p = [...Array(n)].map(() => { const s = new T.Sprite(new T.SpriteMaterial({ map: t, blending: T.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true })); s.visible = false; s.renderOrder = 20; scene.add(s); return { s, life: 0 }; });
  }
  emit(x, y, n = 8, color = '#ffe9a8', sp = 3, size = .5, z = 1) { for (let k = 0; k < n; k++) { const p = this.p[this.i = (this.i + 1) % this.p.length], a = Math.random() * 6.28, v = sp * (.3 + Math.random() * .7); p.s.position.set(x, y, z); p.v = [Math.cos(a) * v, Math.sin(a) * v]; p.life = p.max = .4 + Math.random() * .7; p.size = size * (.5 + Math.random()); p.s.material.color.set(color); p.s.visible = true; } }
  update(dt) { for (const p of this.p) if (p.life > 0) { p.life -= dt; if (p.life <= 0) { p.s.visible = false; continue; } p.v[1] -= 2.2 * dt; p.s.position.x += p.v[0] * dt; p.s.position.y += p.v[1] * dt; const k = p.life / p.max; p.s.scale.setScalar(p.size * Math.sin(k * Math.PI) + .01); p.s.material.rotation += dt * 3; } }
}
