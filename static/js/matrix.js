(function () {
  const canvas = document.getElementById('matrix-bg');
  const ctx = canvas.getContext('2d');
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*<>{}[]|/\\';
  let W, H, cols, drops;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols  = Math.floor(W / 18);
    drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -50));
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.fillStyle = 'rgba(2, 12, 4, 0.04)';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = '#00ff41';
      ctx.font = '14px Share Tech Mono, monospace';
      if (drops[i] > 0) { ctx.shadowBlur = 8; ctx.shadowColor = '#00ff41'; }
      ctx.fillText(char, i * 18, drops[i] * 18);
      ctx.shadowBlur = 0;
      if (drops[i] * 18 > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(draw, 55);
})();
