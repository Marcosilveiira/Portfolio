/* ============================================================
   animations.js — IntersectionObserver scroll reveal
   ============================================================ */

// ── Stagger helper: reveals children with a delay cascade ──
function staggerReveal(parent, childSelector, baseDelay = 80) {
  const children = parent.querySelectorAll(childSelector);
  children.forEach((el, i) => {
    el.style.transitionDelay = `${i * baseDelay}ms`;
  });
}

// ── Main reveal observer ────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target); // fire once
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Stagger project cards ───────────────────────────────────
staggerReveal(document.querySelector('.projects-grid') || document.body, '.project-card', 90);
staggerReveal(document.querySelector('.certs-grid')    || document.body, '.cert-card',    60);
staggerReveal(document.querySelector('.timeline')      || document.body, '.timeline-item', 100);
