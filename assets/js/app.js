function setupNavbarAndHero() {
  const navbar = document.getElementById('navbar');
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  const glow = document.getElementById('glow');
  if (glow) {
    window.addEventListener('pointermove', e => {
      glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }, { passive: true });
  }

  const words = ['Tes Praktik', 'Deployment Web', 'Uji Kompetensi', 'Portal Resmi'];
  const rotEl = document.getElementById('rot');
  if (rotEl) {
    let wordIdx = 0;
    setInterval(() => {
      rotEl.classList.add('out');
      setTimeout(() => {
        wordIdx = (wordIdx + 1) % words.length;
        rotEl.textContent = words[wordIdx];
        rotEl.classList.remove('out');
        rotEl.classList.add('enter');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => rotEl.classList.remove('enter'));
        });
      }, 380);
    }, 3200);
  }
}

function setupHeroCanvas() {
  const canvas = document.getElementById('net');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  const nodes = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00035,
    vy: (Math.random() - 0.5) * 0.00035
  }));

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function tick() {
    ctx.clearRect(0, 0, width, height);
    nodes.forEach((n, i) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > 1) n.vx *= -1;
      if (n.y < 0 || n.y > 1) n.vy *= -1;

      const px = n.x * width;
      const py = n.y * height;

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const qx = m.x * width;
        const qy = m.y * height;
        const dist = Math.hypot(px - qx, py - qy);
        if (dist < 150) {
          ctx.strokeStyle = `rgba(61, 127, 196, ${(1 - dist / 150) * 0.18})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(qx, qy);
          ctx.stroke();
        }
      }

      ctx.fillStyle = 'rgba(27, 92, 170, 0.35)';
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  tick();
}

document.addEventListener('DOMContentLoaded', () => {
  setupNavbarAndHero();
  setupHeroCanvas();
});
