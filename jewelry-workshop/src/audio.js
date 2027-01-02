// Original synthesised sound: music box, gems, wind, siren. Plus spoken Korean lines.
let ac, out, music, noiseBuf, windNode, sirenNode, muted = false;
export function audio() {
  if (!ac) {
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
    out = ac.createDynamicsCompressor(); out.connect(ac.destination);
    music = ac.createGain(); music.gain.value = .5; music.connect(out);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state === 'suspended') ac.resume(); return ac;
}
export function tone(f, d = .2, type = 'sine', v = .15, when = 0, slide, dest) {
  if (muted || !audio()) return; const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(dest || out); o.start(t); o.stop(t + d + .03);
}
function hiss(d, f, v, when = 0, type = 'bandpass', q = 1) {
  if (muted || !audio()) return; const t = ac.currentTime + when, n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
  n.buffer = noiseBuf; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  n.connect(b).connect(g).connect(out); n.start(t, Math.random()); n.stop(t + d);
}
const P = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];
export const sfx = {
  pick() { tone(880, .12, 'triangle', .12, 0, 1250); },
  tick(i = 0) { tone(2100 + i * 60, .03, 'triangle', .05); hiss(.02, 5200, .1); },
  clack(i = 0) { hiss(.035, 3400, .5); tone(P[i % 8] * 2, .5, 'sine', .13); tone(P[i % 8] * 4.02, .25, 'sine', .04); },
  gem(i = 0) { hiss(.05, 2200, .4); [0, 2, 4].forEach((k, n) => tone(P[(i + k) % 8] * 2, .7, 'sine', .1, n * .06)); },
  soft() { tone(330, .2, 'sine', .12, 0, 250); },
  yay() { [0, 2, 3, 5, 7].forEach((k, i) => { tone(P[k], .45, 'triangle', .13, i * .09); tone(P[k] * 2, .5, 'sine', .05, i * .09); }); },
  shine() { for (let i = 0; i < 4; i++) tone(1800 + Math.random() * 2200, .3, 'sine', .035, i * .05); },
  rub() { hiss(.09, 4200, .07); },
  poof() { hiss(.5, 500, .5, 0, 'lowpass'); tone(180, .4, 'sine', .2, 0, 420); },
  boing() { tone(190, .4, 'triangle', .22, 0, 520); },
  crash() { hiss(.3, 900, .5); for (let i = 0; i < 12; i++) tone(1500 + Math.random() * 3000, .25 + Math.random() * .3, 'sine', .06, i * .035); },
  step() { tone(140, .09, 'sine', .2, 0, 90); },
  button() { tone(260, .12, 'square', .07); tone(390, .2, 'triangle', .14, .08); },
  powerDown() { tone(520, 1, 'sine', .14, 0, 90); },
  shutter() { hiss(.05, 3000, .6); hiss(.06, 2000, .5, .09); },
  count(n) { tone(n ? 660 : 1320, n ? .15 : .6, 'triangle', .16); },
  horn() { tone(440, .16, 'square', .05); tone(554, .22, 'square', .05, .18); },
};
export function wind(on) {
  if (!audio()) return;
  if (on && !windNode) {
    const n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
    n.buffer = noiseBuf; n.loop = true; b.type = 'bandpass'; b.frequency.value = 520; b.Q.value = .9; l.frequency.value = .35; lg.gain.value = 260; l.connect(lg).connect(b.frequency);
    g.gain.value = .0001; g.gain.exponentialRampToValueAtTime(muted ? .0001 : .22, ac.currentTime + 1); n.connect(b).connect(g).connect(out); n.start(); l.start(); windNode = { n, l, g };
  } else if (!on && windNode) { const w = windNode; windNode = null; w.g.gain.setTargetAtTime(.0001, ac.currentTime, .3); setTimeout(() => { w.n.stop(); w.l.stop(); }, 1500); }
}
export function siren(on) { // soft and musical, not the real alarming one
  clearInterval(sirenNode); sirenNode = null; if (!on) return; let k = 0;
  const f = () => { tone(k++ % 2 ? 494 : 659, .42, 'sine', .06); }; f(); sirenNode = setInterval(f, 450);
}
// Original little music-box loop
const MEL = [0, 2, 4, 2, 5, 4, 2, -1, 1, 2, 4, 1, 0, -1, 2, -1, 4, 5, 7, 5, 4, 2, 4, -1, 2, 4, 1, 2, 0, -1, 0, -1], BASS = [0, 3, 4, 0, 2, 3, 4, 0];
let mt, mi = 0, tempo = 300;
export function bgm(on, sneaky = false) {
  clearInterval(mt); tempo = sneaky ? 360 : 300; if (!on) return; audio();
  mt = setInterval(() => {
    if (muted || document.hidden) return; const n = MEL[mi % 32], k = sneaky ? .595 : 1;
    if (n >= 0) tone(P[n] * k, .8, 'sine', .05, 0, 0, music), tone(P[n] * 2 * k, .4, 'triangle', .012, 0, 0, music);
    if (mi % 4 === 0) tone(P[BASS[(mi / 4 | 0) % 8]] / 4 * k, 1.1, 'triangle', .07, 0, 0, music); mi++;
  }, tempo);
}
function duck(d) { if (music) music.gain.setTargetAtTime(d ? .16 : .5, ac.currentTime, .15); }

// ---- speech: the viewer's Claude voice where the page has it, otherwise the best Korean voice on this computer ----
let tts = null, ttsFails = 0, cur = 0;
export const TEST = { fast: false };
window.claude?.use?.('tts').then(t => { tts = t; }).catch(() => {});
function voice() {
  const v = (window.speechSynthesis?.getVoices() || []).filter(v => /^ko/i.test(v.lang)); const score = x => (/premium|프리미엄/i.test(x.name) ? 5 : 0) + (/enhanced|고품질/i.test(x.name) ? 4 : 0) + (/google/i.test(x.name) ? 3 : 0) + (/yuna|유나/i.test(x.name) ? 2 : 0);
  return v.sort((a, b) => score(b) - score(a))[0];
}
window.speechSynthesis?.getVoices();
const sleep = ms => new Promise(r => setTimeout(r, ms));
export async function speak(text, pitch = 1.15, who = 'airy') {
  const id = ++cur, guess = TEST.fast ? 60 : 900 + text.length * 120; stopSpeech();
  if (muted || TEST.fast) return sleep(TEST.fast ? 60 : guess * .8);
  duck(true);
  try {
    if (tts && ttsFails < 2) {
      let started = false; const off = tts.onState(s => { if (s.state === 'speaking') started = true; });
      const p = tts.speak(text, { voice: who, language: 'ko', rate: .95 }).then(() => 1, e => { if (e?.code !== 'interrupted' && id === cur) ttsFails++; return 0; });
      const ok = await Promise.race([p, sleep(3500).then(() => started ? p : -1), sleep(guess + 6000).then(() => 1)]);
      if (typeof off === 'function') off();
      if (ok === 1 || id !== cur) return; if (ok === -1) { ttsFails++; tts.stop(); }
    }
    const v = voice(); if (!v) return await sleep(guess * .8);
    await Promise.race([sleep(guess + 2500), new Promise(r => { const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = 'ko-KR'; u.rate = .95; u.pitch = pitch; u.onend = u.onerror = r; speechSynthesis.speak(u); })]);
  } finally { if (id === cur) duck(false); }
}
export function stopSpeech() { try { window.speechSynthesis?.cancel(); } catch (e) {} if (tts && ttsFails < 2) try { tts.stop(); } catch (e) {} }
export function setMuted(m) { muted = m; if (m) { stopSpeech(); wind(false); siren(false); } }
