// Animated "tech waves" background: a few clean sine lines with flowing data pulses.
(() => {
  const canvas = document.getElementById('waves');
  const ctx = canvas.getContext('2d');

  const BLUE = [11, 57, 84];
  const CORAL = [232, 115, 90];

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPEED = reduceMotion ? 0 : 1;

  // color, alpha, amplitude, wavelength, speed, vertical position (fraction of height), line width
  const waves = [
    { c: BLUE,  a: 0.18, amp: 70, len: 1100, speed: 0.0006, y: 0.70, phase: 0,   lw: 1.4 },
    { c: CORAL, a: 0.55, amp: 50, len: 760,  speed: 0.0009, y: 0.76, phase: 2.0, lw: 2 },
    { c: BLUE,  a: 0.28, amp: 60, len: 900,  speed: 0.0007, y: 0.82, phase: 4.1, lw: 1.6 },
    { c: CORAL, a: 0.22, amp: 40, len: 560,  speed: 0.0011, y: 0.88, phase: 1.1, lw: 1.4 },
  ];

  let w, h, dpr;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const yAt = (wv, x, t) =>
    h * wv.y +
    Math.sin((x / wv.len) * Math.PI * 2 + t * wv.speed + wv.phase) * wv.amp +
    Math.sin((x / (wv.len * 0.47)) * Math.PI * 2 - t * wv.speed * 0.7) * wv.amp * 0.25;

  function draw(now) {
    const t = now * SPEED;
    ctx.clearRect(0, 0, w, h);

    // faint dot grid
    ctx.fillStyle = 'rgba(11,57,84,0.05)';
    for (let x = 24; x < w; x += 36) for (let y = 24; y < h; y += 36) ctx.fillRect(x, y, 1.2, 1.2);

    waves.forEach((wv, i) => {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = yAt(wv, x, t);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${wv.c.join(',')},${wv.a})`;
      ctx.lineWidth = wv.lw;
      ctx.stroke();

      // two data pulses travel along each wave
      for (let k = 0; k < 2; k++) {
        const x = ((t * (0.06 + i * 0.015) + k * (w / 2) + i * 180) % (w + 40)) - 20;
        ctx.beginPath();
        ctx.arc(x, yAt(wv, x, t), 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${wv.c.join(',')},${Math.min(wv.a * 2, 0.9)})`;
        ctx.fill();
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  if (reduceMotion) draw(0);
  else requestAnimationFrame(draw);

  // Section reveal on scroll. threshold 0 so a tall article (taller than
  // the viewport) can still intersect and become visible. If the observer
  // never fires, show everything after a short fallback.
  const revealNow = (el) => el.classList.add('visible');
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(revealNow);
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { revealNow(e.target); io.unobserve(e.target); } });
    }, { threshold: 0 });
    reveals.forEach((el) => io.observe(el));
    setTimeout(() => reveals.forEach(revealNow), 1200);
  }
})();
