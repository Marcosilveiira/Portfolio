/* ============================================================
   codebg.js — Chuva de símbolos de programação (fundo, bem sutil)
   ============================================================ */
(() => {
  const canvas = document.getElementById('codeBg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const CHARS = '{}[]()<>/\\;:=+-*&|!?#$%_01'.split('');
  const SIZE = 18, GAP = 26, TRAIL = 14;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, cols = [], last = 0;
  const rnd = a => a[Math.floor(Math.random() * a.length)];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = [];
    for (let x = 0; x < w; x += GAP) {
      if (Math.random() < 0.55) {
        cols.push({
          x, y: Math.random() * (h + TRAIL * SIZE) - TRAIL * SIZE,
          speed: 0.5 + Math.random() * 1.1,
          chars: Array.from({ length: TRAIL }, () => rnd(CHARS))
        });
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.font = `${SIZE}px "DM Sans", monospace`;
    for (const c of cols) {
      for (let i = 0; i < TRAIL; i++) {
        const y = c.y - i * SIZE;
        if (y < -SIZE || y > h + SIZE) continue;
        const a = (1 - i / TRAIL);
        ctx.fillStyle = i === 0 ? `rgba(255,170,110,${a})` : `rgba(255,107,26,${a * 0.75})`;
        ctx.fillText(c.chars[i], c.x, y);
      }
    }
  }

  function tick(t) {
    requestAnimationFrame(tick);
    if (document.hidden || t - last < 40) return; // ~25 fps
    last = t;
    for (const c of cols) {
      c.y += c.speed * 2;
      if (Math.random() < 0.08) c.chars[Math.floor(Math.random() * TRAIL)] = rnd(CHARS);
      if (c.y - TRAIL * SIZE > h) { c.y = -SIZE; c.speed = 0.5 + Math.random() * 1.1; }
    }
    draw();
  }

  resize(); draw();
  addEventListener('resize', resize);
  if (!reduce) requestAnimationFrame(tick);
})();
