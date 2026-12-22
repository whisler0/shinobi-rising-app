/**
 * ui/particles.js
 * =====================================================================
 * Partículas sutiles de brasas y energía en tonos #E85D04 y #D4A338
 * sobre un canvas ligero para el Lobby.
 * =====================================================================
 */

export function initEmberParticles(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  let rafId = 0;
  let width = 0;
  let height = 0;

  const palette = ['#E85D04', '#FF8533', '#D4A338', '#F4CE6A'];
  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2.2,
    vy: 0.00055 + Math.random() * 0.00125,
    vx: (Math.random() - 0.5) * 0.00045,
    drift: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.55,
    color: palette[Math.floor(Math.random() * palette.length)],
  }));

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame(ts) {
    ctx.clearRect(0, 0, width, height);
    const t = ts * 0.001;
    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx + Math.sin(t + p.drift) * 0.00022;
      if (p.y < -0.04) {
        p.y = 1.04;
        p.x = Math.random();
      }
      if (p.x < -0.04) p.x = 1.04;
      if (p.x > 1.04) p.x = -0.04;

      const px = p.x * width;
      const py = p.y * height;
      const twinkle = 0.72 + Math.sin(t * 2.6 + p.drift) * 0.28;
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(frame);
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  rafId = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(rafId);
    ro.disconnect();
  };
}
