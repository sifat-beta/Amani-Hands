let ctx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx || ctx.state === 'closed') {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch { return null; }
}

function tone(freq, start, dur, audioCtx, gainNode, type = 'sine') {
  try {
    const osc = audioCtx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    osc.connect(gainNode);
    osc.start(start);
    osc.stop(start + dur);
  } catch {}
}

export function playSuccess() {
  const a = getCtx(); if (!a) return;
  try {
    const g = a.createGain();
    g.gain.setValueAtTime(0.28, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.7);
    g.connect(a.destination);
    [523, 659, 784, 1047].forEach((f, i) => tone(f, a.currentTime + i * 0.11, 0.14, a, g));
  } catch {}
}

export function playWrong() {
  const a = getCtx(); if (!a) return;
  try {
    const g = a.createGain();
    g.gain.setValueAtTime(0.18, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.35);
    g.connect(a.destination);
    tone(220, a.currentTime, 0.15, a, g);
    tone(196, a.currentTime + 0.15, 0.2, a, g);
  } catch {}
}

export function playPop() {
  const a = getCtx(); if (!a) return;
  try {
    const g = a.createGain();
    g.gain.setValueAtTime(0.35, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.18);
    g.connect(a.destination);
    const osc = a.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(700, a.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, a.currentTime + 0.12);
    osc.connect(g);
    osc.start(a.currentTime);
    osc.stop(a.currentTime + 0.18);
  } catch {}
}

export function playCelebration() {
  const a = getCtx(); if (!a) return;
  try {
    const g = a.createGain();
    g.gain.setValueAtTime(0.25, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 2);
    g.connect(a.destination);
    [523,587,659,698,784,880,988,1047,1175,1319].forEach((f, i) =>
      tone(f, a.currentTime + i * 0.09, 0.12, a, g)
    );
  } catch {}
}

export function playTap() {
  const a = getCtx(); if (!a) return;
  try {
    const g = a.createGain();
    g.gain.setValueAtTime(0.2, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.1);
    g.connect(a.destination);
    tone(880, a.currentTime, 0.1, a, g);
  } catch {}
}

export function playCount(num) {
  const a = getCtx(); if (!a) return;
  const freqs = [262, 294, 330, 349, 392, 440, 494, 523];
  try {
    const g = a.createGain();
    g.gain.setValueAtTime(0.25, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.3);
    g.connect(a.destination);
    tone(freqs[(num - 1) % freqs.length], a.currentTime, 0.25, a, g);
  } catch {}
}
