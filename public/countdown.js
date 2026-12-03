// Dec 16, 2026 at 7:00 PM EST (UTC-5)
const EVENT = new Date('2026-12-16T19:00:00-05:00').getTime();
const box = document.getElementById('countdown');
const pad = n => String(n).padStart(2, '0');

function tick() {
  const diff = EVENT - Date.now();
  if (diff <= 0) {
    box.innerHTML = '<div class="live">♠ It\'s game time! Shuffle up and deal. ♠</div>';
    return clearInterval(timer);
  }
  const s = Math.floor(diff / 1000);
  const parts = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s % 86400 / 3600)],
                 ['Minutes', Math.floor(s % 3600 / 60)], ['Seconds', s % 60]];
  box.innerHTML = parts.map(([l, n]) =>
    `<div class="unit"><div class="n">${pad(n)}</div><div class="l">${l}</div></div>`).join('');
}
const timer = setInterval(tick, 1000);
tick();
