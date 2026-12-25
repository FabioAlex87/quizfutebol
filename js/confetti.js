(function (root) {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let animId = null;

  const COLORS = ["#e0b34c", "#1ea66d", "#f2f6fa", "#5db7de", "#f0c96e"];

  function ensureCanvas() {
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "confetti-canvas";
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
      document.body.appendChild(canvas);
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize);
    }
  }

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function spawn(count, originX, originY, spread = Math.PI * 0.75) {
    ensureCanvas();
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * spread;
      const speed = 5 + Math.random() * 9;
      particles.push({
        x: originX * canvas.width,
        y: originY * canvas.height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 3,
        size: 5 + Math.random() * 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        alpha: 1,
        gravity: 0.22 + Math.random() * 0.08
      });
    }
    if (!animId) loop();
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.rotSpeed;
      p.alpha -= 0.011;

      if (p.alpha <= 0 || p.y > canvas.height + 30) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(loop);
    } else {
      animId = null;
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  root.QuizConfetti = {
    burst() {
      spawn(45, 0.5, 0.58, Math.PI * 0.85);
    },
    milestone() {
      spawn(55, 0.25, 0.6, Math.PI * 0.65);
      spawn(55, 0.75, 0.6, Math.PI * 0.65);
    },
    victory() {
      let waves = 0;
      const timer = setInterval(() => {
        spawn(45, 0.2 + Math.random() * 0.6, 0.45, Math.PI * 1.1);
        waves++;
        if (waves >= 5) clearInterval(timer);
      }, 320);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
