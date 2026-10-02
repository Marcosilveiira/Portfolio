/* ============================================================
   carousel.js — Carrosséis dos projetos
   Setas, pontos, arrastar/swipe, teclado e autoplay (pausa no hover)
   ============================================================ */
document.querySelectorAll('[data-carousel]').forEach(root => {
  const viewport = root.querySelector('.carousel-viewport');
  const track    = root.querySelector('.carousel-track');
  const slides   = [...root.querySelectorAll('.carousel-slide')];
  const prevBtn  = root.querySelector('.prev');
  const nextBtn  = root.querySelector('.next');
  const dotsBox  = root.querySelector('.carousel-dots');
  const reduce   = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0, timer = null, startX = 0, dx = 0, dragging = false;

  const dots = slides.map((_, i) => {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'carousel-dot';
    d.setAttribute('aria-label', `Ir para imagem ${i + 1}`);
    d.addEventListener('click', () => { go(i); restart(); });
    dotsBox.appendChild(d);
    return d;
  });

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(${-index * 100}%)`;
    dots.forEach((d, n) => d.classList.toggle('active', n === index));
  }
  const stop    = () => { clearInterval(timer); timer = null; };
  const restart = () => { stop(); if (!reduce) timer = setInterval(() => go(index + 1), 5500); };

  prevBtn.addEventListener('click', () => { go(index - 1); restart(); });
  nextBtn.addEventListener('click', () => { go(index + 1); restart(); });

  // Arrastar / swipe
  viewport.addEventListener('pointerdown', e => {
    dragging = true; startX = e.clientX; dx = 0;
    track.classList.add('no-anim'); viewport.classList.add('dragging');
    viewport.setPointerCapture(e.pointerId); stop();
  });
  viewport.addEventListener('pointermove', e => {
    if (!dragging) return;
    dx = e.clientX - startX;
    track.style.transform = `translateX(calc(${-index * 100}% + ${dx}px))`;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('no-anim'); viewport.classList.remove('dragging');
    if (Math.abs(dx) > viewport.offsetWidth * 0.15) go(index + (dx < 0 ? 1 : -1)); else go(index);
    restart();
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  // Teclado
  root.tabIndex = 0;
  root.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { go(index - 1); restart(); }
    if (e.key === 'ArrowRight') { go(index + 1); restart(); }
  });

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', restart);
  go(0); restart();
});
