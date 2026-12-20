// NEON OUTLAWS · original synthwave soundtrack, played live with Web Audio (no audio files)
// Three songs written for this game: two cruising tracks that alternate, one chase track for wanted stars.
'use strict';
const SONGS = {
  drive: { name: 'Neon Drive', bpm: 96, root: 57, minor: true, seed: 11,
    prog: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], drums: 'cruise', lead: 'saw' },
  canal: { name: 'Midnight Canal', bpm: 88, root: 52, minor: true, seed: 29,
    prog: [[52, 55, 59], [48, 52, 55], [55, 59, 62], [50, 54, 57], [52, 55, 59], [45, 48, 52], [47, 50, 54], [47, 51, 54]], drums: 'half', lead: 'square' },
  pursuit: { name: 'Red Light Run', bpm: 142, root: 50, minor: true, seed: 47,
    prog: [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]], drums: 'chase', lead: 'saw' },
};
const MUS = { on: true, cur: null, want: 'drive', step: 0, next: 0, bus: null, cruiseTurn: 0, mel: {} };
try { MUS.on = localStorage.getItem('neonOutlaws.music') !== '0'; } catch {}
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

function musicInit() {
  if (!AC || MUS.bus) return;
  const out = AC.createGain(); out.gain.value = 0; out.connect(AC.destination);
  const comp = AC.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4; comp.connect(out);
  const dry = AC.createGain(); dry.connect(comp);
  // tempo delay for arps and lead
  const dl = AC.createDelay(1), fb = AC.createGain(), dlf = AC.createBiquadFilter(), dsend = AC.createGain();
  dlf.type = 'lowpass'; dlf.frequency.value = 2600; fb.gain.value = .32; dsend.gain.value = .35;
  dsend.connect(dl); dl.connect(dlf); dlf.connect(fb); fb.connect(dl); dlf.connect(comp);
  // small generated reverb
  const rv = AC.createConvolver(), rlen = AC.sampleRate * 1.8, ir = AC.createBuffer(2, rlen, AC.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < rlen; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / rlen, 2.6); }
  rv.buffer = ir; const rsend = AC.createGain(); rsend.gain.value = .22; rsend.connect(rv); rv.connect(comp);
  const nb = AC.createBuffer(1, AC.sampleRate, AC.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  MUS.bus = { out, dry, dsend, dl, rsend, noise: nb };
  MUS.next = AC.currentTime + .15;
}

// ---- instruments ----
function env(g, t, a, peak, d, sus, rel, end) {
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.setTargetAtTime(peak * sus, t + a, d); g.gain.setTargetAtTime(0.0001, end, rel);
}
function voice(type, f, t, dur, o) {
  const B = MUS.bus, osc = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter();
  osc.type = type; osc.frequency.setValueAtTime(f, t); if (o.detune) osc.detune.value = o.detune;
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(o.cut || 2000, t); lp.Q.value = o.q || .7;
  if (o.sweep) lp.frequency.setTargetAtTime(o.sweep, t, dur * .5);
  if (o.vib) { const v = AC.createOscillator(), vg = AC.createGain(); v.frequency.value = 5.2; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .006, t + .25); v.connect(vg); vg.connect(osc.frequency); v.start(t); v.stop(t + dur + .6); }
  osc.connect(lp); lp.connect(g); g.connect(B.dry);
  if (o.dly) { const s = AC.createGain(); s.gain.value = o.dly; g.connect(s); s.connect(B.dsend); }
  if (o.rev) { const s = AC.createGain(); s.gain.value = o.rev; g.connect(s); s.connect(B.rsend); }
  env(g, t, o.a || .005, o.v, o.d || .1, o.s ?? .6, o.r || .08, t + dur);
  osc.start(t); osc.stop(t + dur + (o.r || .08) * 6 + .05);
}
function noiseHit(t, hp, dur, v, bp) {
  const B = MUS.bus, s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = B.noise; f.type = bp ? 'bandpass' : 'highpass'; f.frequency.value = hp; s.connect(f); f.connect(g); g.connect(B.dry);
  if (bp) { const r = AC.createGain(); r.gain.value = .5; g.connect(r); r.connect(B.rsend); }
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
}
function kick(t, v = .9) {
  const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + .14);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .32); o.connect(g); g.connect(MUS.bus.dry); o.start(t); o.stop(t + .34);
}
function snare(t, v = .45) { noiseHit(t, 1800, .19, v, true); voice('triangle', 190, t, .05, { v: v * .5, cut: 1200, s: .2, r: .04 }); }
const hat = (t, open, v = .12) => noiseHit(t, 7500, open ? .14 : .035, v);

// ---- composition: an original melody per song, grown from a seed ----
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function melody(key) {
  if (MUS.mel[key]) return MUS.mel[key];
  const S = SONGS[key], r = rng(S.seed), scale = S.minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11];
  const inScale = m => scale.includes(((m - S.root) % 12 + 12) % 12);
  const rhythms = [[0, 3, 6, 8, 10, 12], [0, 2, 4, 7, 10], [0, 4, 6, 8, 11, 14], [0, 6, 8, 12], [0, 2, 3, 6, 8, 10, 12, 14]];
  const phrase = bar0 => { // two bars
    const notes = []; let prev = S.prog[bar0 % S.prog.length][2] + 12;
    for (let b = 0; b < 2; b++) {
      const ch = S.prog[(bar0 + b) % S.prog.length], rh = rhythms[Math.floor(r() * rhythms.length)];
      rh.forEach((p, i) => {
        let m; if (i === 0 || r() < .55) { const tones = ch.map(n => n + 12).concat(ch.map(n => n + 24)); m = tones.reduce((a, c) => Math.abs(c - prev) < Math.abs(a - prev) ? c : a); if (r() < .4) m = tones[Math.floor(r() * tones.length)]; }
        else { m = prev + (r() < .5 ? -1 : 1) * (1 + Math.floor(r() * 2)); while (!inScale(m)) m++; }
        m = Math.max(S.root + 12, Math.min(S.root + 27, m));
        const nx = rh[i + 1] ?? 16; notes.push([b * 16 + p, m, Math.max(1, nx - p - (r() < .3 ? 1 : 0))]); prev = m;
      });
    }
    return notes;
  };
  const A = phrase(0), Bp = phrase(2), Cp = phrase(0).map(n => [n[0], n[1], n[2]]);
  const end = Cp[Cp.length - 1]; end[1] = S.root + 12; end[2] = 32 - end[0]; // resolve home
  return (MUS.mel[key] = [A, Bp, A, Cp]); // 8-bar AB AC
}

// ---- sequencer ----
function playStep(key, step, t) {
  const S = SONGS[key], spb = 60 / S.bpm / 4, bar = Math.floor(step / 16), pos = step % 16, ch = S.prog[bar % S.prog.length];
  const sect = bar % 24; // 0-3 intro, 4-11 groove, 12-19 melody, 20-23 breakdown
  const menu = MUS.menu, full = !menu && sect >= 4 && sect < 20, chase = S.drums === 'chase';
  // pad
  if (pos === 0) for (const n of ch) for (const dt of [-7, 7]) voice('sawtooth', mtof(n), t, spb * 15.5, { v: chase ? .022 : .03, cut: 900, sweep: 1600, a: .35, d: .6, s: .8, r: .35, detune: dt, rev: .5 });
  // bass
  const bassHit = chase ? true : S.drums === 'half' ? pos % 4 === 0 || pos === 14 : pos % 2 === 0;
  if (bassHit && sect >= 2) { const n = ch[0] - 24 + (chase && pos % 4 === 2 ? 12 : !chase && pos % 4 === 2 ? 12 : 0); voice('sawtooth', mtof(n), t, spb * (chase ? .8 : 1.6), { v: chase ? .2 : .24, cut: chase ? 520 : 380, sweep: 160, s: .4, r: .05 }); }
  // arpeggio
  const arp = [0, 1, 2, 1, 2, 0, 1, 2], an = ch[arp[pos % 8]] + 12 + (pos >= 8 && !chase ? 12 : 0);
  if ((chase || pos % 2 === 0 || sect >= 4) && !(sect >= 20 && pos % 4)) voice(chase ? 'square' : 'triangle', mtof(an), t, spb * .7, { v: chase ? .045 : .07, cut: 2400, sweep: 900, s: .2, r: .06, dly: .9 });
  // drums
  if (full || (chase && !menu)) {
    if (chase) { if (pos % 4 === 0) kick(t); if (pos === 4 || pos === 12) snare(t); hat(t, pos % 4 === 2, pos % 2 ? .07 : .11); if (pos === 14 && bar % 4 === 3) snare(t, .3); }
    else if (S.drums === 'half') { if (pos === 0 || pos === 10) kick(t, .8); if (pos === 8) snare(t, .4); if (pos % 2 === 0) hat(t, pos === 14, .08); }
    else { if (pos === 0 || pos === 8 || (pos === 10 && bar % 2)) kick(t); if (pos === 4 || pos === 12) snare(t); if (pos % 2 === 0) hat(t, pos % 8 === 6); }
  } else if (sect >= 2 && !menu && pos === 0) kick(t, .6);
  // lead melody
  if (!menu && (chase ? sect >= 4 : sect >= 12 && sect < 20)) {
    const M = melody(key), mb = (sect - (chase ? 4 : 12)) % 8, ph = M[Math.floor(mb / 2)], off = (mb % 2) * 16 + pos;
    for (const [p, m, len] of ph) if (p === off) voice(S.lead === 'square' ? 'square' : 'sawtooth', mtof(m), t, spb * len * .95, { v: S.lead === 'square' ? .05 : .065, cut: 2200, a: .02, s: .7, r: .12, vib: len > 3, dly: .6, rev: .4 });
  }
}
function musicTick() {
  if (!AC) return; musicInit(); const B = MUS.bus; if (!B) return;
  const titleOn = !$('title').hidden;
  const level = muted || !MUS.on ? 0 : paused || titleOn ? .32 : .55;
  B.out.gain.setTargetAtTime(level, AC.currentTime, .4);
  if (!level) { MUS.next = AC.currentTime + .1; return; }
  MUS.menu = titleOn;
  const chaseNow = !titleOn && wanted.stars >= 1;
  if (MUS.next < AC.currentTime - .5) MUS.next = AC.currentTime + .05; // tab was asleep
  while (MUS.next < AC.currentTime + .14) {
    if (!MUS.cur) startSong(chaseNow ? 'pursuit' : 'drive', 0);
    const S = SONGS[MUS.cur], spb = 60 / S.bpm / 4;
    if (MUS.step % 16 === 0) { // song changes only on bar lines
      if (chaseNow && MUS.cur !== 'pursuit') startSong('pursuit', 64);
      else if (!chaseNow && MUS.cur === 'pursuit') startSong(MUS.cruiseTurn % 2 ? 'canal' : 'drive', 32);
      else if (MUS.cur !== 'pursuit' && MUS.step >= 24 * 16) { MUS.cruiseTurn++; startSong(MUS.cruiseTurn % 2 ? 'canal' : 'drive', 0); }
      else if (MUS.cur === 'pursuit' && MUS.step >= 24 * 16) MUS.step = 64;
    }
    playStep(MUS.cur, MUS.step, MUS.next);
    MUS.next += 60 / SONGS[MUS.cur].bpm / 4; MUS.step++;
  }
}
function startSong(key, fromStep) {
  const changed = MUS.cur !== key; MUS.cur = key; MUS.step = fromStep;
  if (changed && $('title').hidden && MUS.on && !muted && typeof toast === 'function') toast('♪ ' + SONGS[key].name, 1800);
}
