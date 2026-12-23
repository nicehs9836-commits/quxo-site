// Synth sound effects (WebAudio, no recordings)
'use strict';
const A = (() => {
  let ac, master, noiseBuf, droneOsc, droneGain;
  function ctx() {
    if (ac) return ac;
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0.6; master.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 1.5, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ac;
  }
  function noise(dur, freq, q, vol, type = 'lowpass', attack = 0.002) {
    if (!ac || A.muted) return; const s = ac.createBufferSource(); s.buffer = noiseBuf;
    const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain(); const t = ac.currentTime; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  function tone(f0, f1, dur, vol, type = 'sine') {
    if (!ac || A.muted) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  const att = d => Math.max(0.03, 1 / (1 + d * 0.06));
  return {
    muted: false,
    unlock() { ctx(); if (ac.state === 'suspended') ac.resume(); },
    shot(d) { const v = att(d); noise(0.18 + d * 0.004, d > 5 ? 900 : 2400, 0.8, 0.9 * v); tone(160, 50, 0.12, 0.5 * v, 'triangle'); },
    crack() { noise(0.05, 4000, 2, 0.35, 'highpass'); },
    whiz() { tone(2400, 900, 0.12, 0.08, 'sawtooth'); },
    boom(d) { const v = att(d * 0.5); noise(1.4, 260, 0.6, 1.2 * v, 'lowpass', 0.01); tone(90, 28, 0.9, 0.8 * v); },
    click() { noise(0.03, 3000, 4, 0.25, 'bandpass'); },
    reload() { setTimeout(() => this.click(), 300); setTimeout(() => noise(0.08, 1800, 3, 0.3, 'bandpass'), 1200); setTimeout(() => this.click(), 1800); },
    pin() { tone(1800, 1500, 0.08, 0.1, 'square'); },
    zip() { noise(0.5, 2500, 1, 0.12, 'bandpass'); },
    hurt() { tone(110, 70, 0.2, 0.35, 'sine'); },
    whistle() { tone(1400, 500, 1.6, 0.12, 'sine'); },
    droneOn() { if (!ac || droneOsc || A.muted) return; droneOsc = ac.createOscillator(); droneOsc.type = 'sawtooth'; droneOsc.frequency.value = 190; droneGain = ac.createGain(); droneGain.gain.value = 0; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 600; droneOsc.connect(f); f.connect(droneGain); droneGain.connect(master); droneOsc.start(); },
    droneLevel(d) { if (!droneGain) return; const v = d > 1e8 ? 0 : Math.max(0, 0.22 - d / 300); droneGain.gain.setTargetAtTime(v, ac.currentTime, 0.1); droneOsc.frequency.setTargetAtTime(170 + Math.max(0, 60 - d) * 2, ac.currentTime, 0.2); },
    droneOff() { if (droneOsc) { try { droneOsc.stop(); } catch (e) {} droneOsc = null; droneGain = null; } },
  };
})();
