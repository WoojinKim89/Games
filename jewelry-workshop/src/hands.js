// Camera + hand / face tracking. Everything runs on this computer: no frame is ever sent anywhere.
import { HandLandmarker, FaceLandmarker } from 'vision';

// Model files travel as plain script files (see build.py), so the game also opens by double-clicking index.html.
const script = (src) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = () => no(new Error('could not load ' + src)); document.head.append(e); });
async function bytes(name) {
  const A = window.__ASSETS ||= {}; if (!A[name]) await script('assets/' + name + '.js');
  const b = atob(A[name]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  delete A[name]; return u;
}

export class Tracker {
  constructor(video) {
    this.video = video; this.hands = []; this.faces = []; this.ready = false; this.live = false;
    this.wantFaces = false; this.turn = 0; this.hold = 350; this.nextId = 1; this.motion = { L: null, R: null };
    this.crop = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = 448; c.height = 448; return c; });
    this.small = document.createElement('canvas'); this.small.width = 64; this.small.height = 36;
    this.sctx = this.small.getContext('2d', { willReadFrequently: true });
  }
  async startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('no camera api'), { name: 'NotFoundError' });
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } });
    this.video.srcObject = this.stream; await this.video.play(); this.live = true;
  }
  stop() { this.live = false; this.stream?.getTracks().forEach(t => t.stop()); this.video.srcObject = null; this.hands = []; this.faces = []; }
  async load(progress = () => {}) {
    progress(.05);
    if (!self.ModuleFactory) await script('assets/vision_loader.js'); this.factory = self.ModuleFactory; progress(.15);
    this.wasm = await bytes('vision_wasm'); progress(.5);
    this.files = { wasmLoaderPath: '', wasmBinaryPath: 'vision.wasm' };
    const model = await bytes('hand_model'); progress(.75);
    const make = (delegate) => this.arm() && HandLandmarker.createFromOptions(this.files, {
      baseOptions: { modelAssetBuffer: model.slice(), delegate }, runningMode: 'VIDEO', numHands: 2,
      minHandDetectionConfidence: .45, minHandPresenceConfidence: .45, minTrackingConfidence: .4 });
    // Two trackers, one per half of the picture: small hands that are further away look twice as big to the model.
    try { this.lm = [await make('GPU'), await make('GPU')]; this.delegate = 'GPU'; }
    catch (e) { this.lm = [await make('CPU'), await make('CPU')]; this.delegate = 'CPU'; }
    progress(1); this.ready = true;
  }
  arm() { const f = this.factory, wasmBinary = this.wasm; self.ModuleFactory = (m) => f(Object.assign(m, { wasmBinary })); return true; } // each tracker needs a fresh engine
  async loadFaces() {
    if (this.fl || !this.files) return;
    const model = await bytes('face_model');
    const make = (delegate) => this.arm() && FaceLandmarker.createFromOptions(this.files, { baseOptions: { modelAssetBuffer: model.slice(), delegate }, runningMode: 'VIDEO', numFaces: 2, minFaceDetectionConfidence: .4, minTrackingConfidence: .4 });
    try { this.fl = await make('GPU'); } catch (e) { this.fl = await make('CPU'); }
  }
  // Called once per drawn frame; does at most one model run per call.
  tick(now) {
    const v = this.video; if (!this.live || v.readyState < 2) return;
    this.hands = this.hands.filter(h => now - h.seen < this.hold);
    if (v.currentTime === this.lastT) return; this.lastT = v.currentTime;
    const gap = now - (this.lastRun || now); this.lastRun = now; this.gap = (this.gap || 40) * .8 + Math.min(gap, 900) * .2; this.hold = Math.min(1800, Math.max(350, this.gap * 5)); // slow computer: remember hands longer
    const ts = this.ts = Math.max((this.ts || 0) + 1, Math.round(now));
    if (this.wantFaces && this.fl) {
      const r = this.fl.detectForVideo(v, ts);
      this.faces = r.faceLandmarks.map(l => l.map(p => ({ x: 1 - p.x, y: p.y })));
      return;
    }
    if (!this.ready) return;
    const i = this.turn ^= 1, W = v.videoWidth, H = v.videoHeight, c = this.crop[i], w = W * .56, x0 = i ? W - w : 0, side = Math.max(w, H);
    const k = 448 / side, g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 448, 448); g.drawImage(v, x0, 0, w, H, 0, 0, w * k, H * k);
    const r = this.lm[i].detectForVideo(c, ts);
    for (const l of r.landmarks) {
      const q = l.map(p => ({ x: 1 - (x0 + p.x * 448 / k) / W, y: p.y * 448 / k / H }));
      const mid = [9, 9, 8, 4].reduce((a, n) => ({ x: a.x + q[n].x / 4, y: a.y + q[n].y / 4 }), { x: 0, y: 0 });
      this.#merge(mid, Math.hypot(q[0].x - q[9].x, (q[0].y - q[9].y) * H / W), now);
    }
    this.#motion(v);
  }
  #merge(p, size, now) {
    let best = null, bd = .16;
    for (const h of this.hands) { const d = Math.hypot(h.x - p.x, h.y - p.y); if (d < bd) { bd = d; best = h; } }
    if (best) { // smooth when still, quick when moving
      const a = Math.min(.9, .35 + bd * 9); best.x += (p.x - best.x) * a; best.y += (p.y - best.y) * a; best.seen = now; best.n++; best.size = size;
    } else this.hands.push({ id: 'h' + this.nextId++, x: p.x, y: p.y, size, seen: now, n: 1 });
  }
  // Coarse movement in each half of the picture: a helper for a toddler whose hands are not recognised.
  #motion(v) {
    const s = this.sctx; s.drawImage(v, 0, 0, 64, 36); const d = s.getImageData(0, 0, 64, 36).data, n = new Float32Array(64 * 36);
    for (let i = 0; i < n.length; i++) n[i] = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3;
    if (this.prev) for (const key of ['L', 'R']) {
      let sx = 0, sy = 0, sw = 0;
      for (let y = 0; y < 36; y++) for (let x = 0; x < 64; x++) {
        const mx = 63 - x; if ((mx < 32) !== (key === 'L')) continue;
        const df = Math.abs(n[y * 64 + x] - this.prev[y * 64 + x]); if (df < 26) continue;
        const w = df * (1.6 - y / 36); sx += mx * w; sy += y * w; sw += w;
      }
      this.motion[key] = sw > 1500 ? { x: sx / sw / 64, y: sy / sw / 36 } : null;
    }
    this.prev = n;
  }
}
