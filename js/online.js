// Live-feeling online counter in the top right, fluctuating naturally every 5-10 seconds.
export function startOnlineCounter() {
  const el = document.createElement('div');
  el.id = 'online-counter';
  el.className = 'fixed top-2 right-2 z-50 flex items-center gap-2 rounded-full border border-edge bg-panel/90 backdrop-blur px-2.5 py-1 text-[11px] text-zinc-300 shadow';
  el.innerHTML = '<span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span></span><span data-count></span>';
  document.body.appendChild(el);

  const label = el.querySelector('[data-count]');
  let n = 132 + Math.floor(Math.random() * 20);
  const render = () => { label.textContent = `${n} aktif kişi`; };
  render();

  const tick = () => {
    const d = Math.floor(Math.random() * 9) - 4; // -4 to +4
    n = Math.min(230, Math.max(110, n + (d === 0 ? 1 : d)));
    render();
    setTimeout(tick, 5000 + Math.random() * 5000);
  };
  setTimeout(tick, 5000 + Math.random() * 5000);
}
