// Matchmaking radar: draws blips and plays a soft ping via WebAudio.
let audioCtx = null;

function getCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  return audioCtx;
}

export function playPing(freq = 880) {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.65);
}

export function renderBlip(container) {
  const blip = document.createElement('div');
  const angle = Math.random() * Math.PI * 2;
  const r = 30 + Math.random() * 90;
  const x = 50 + Math.cos(angle) * (r / 144) * 100;
  const y = 50 + Math.sin(angle) * (r / 144) * 100;
  blip.className = 'absolute w-2.5 h-2.5 rounded-full bg-mint ping';
  blip.style.left = `calc(${x}% - 5px)`;
  blip.style.top = `calc(${y}% - 5px)`;
  container.appendChild(blip);
  playPing(700 + Math.random() * 400);
  setTimeout(() => blip.remove(), 2000);
}

export function startRadar(container, onFound, delayMs = 4000 + Math.random() * 2500) {
  const interval = setInterval(() => renderBlip(container), 700);
  const timer = setTimeout(() => {
    clearInterval(interval);
    onFound();
  }, delayMs);
  return () => { clearInterval(interval); clearTimeout(timer); };
}
