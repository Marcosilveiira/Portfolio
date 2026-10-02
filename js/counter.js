/* ============================================================
   counter.js — Animate hero stat numbers on load
   ============================================================ */

function animateCounter(el, target, duration = 1400) {
  const start    = performance.now();
  const startVal = 0;

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(startVal + (target - startVal) * eased);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

// Fire when hero stats enter view
const statsEl = document.querySelector('.hero-stats');
if (statsEl) {
  const counterObs = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    document.querySelectorAll('.hero-stat-val[data-target]').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target, 10));
    });
    counterObs.disconnect();
  }, { threshold: 0.5 });
  counterObs.observe(statsEl);
}
