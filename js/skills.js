/* ============================================================
   skills.js — Animate skill bars when they enter the viewport
   ============================================================ */

const skillsContainer = document.getElementById('skillsContainer');
if (!skillsContainer) throw new Error('skillsContainer not found');

let animated = false;

const skillObserver = new IntersectionObserver((entries) => {
  if (!entries[0].isIntersecting || animated) return;
  animated = true;

  document.querySelectorAll('.skill-fill').forEach((bar, i) => {
    const targetWidth = bar.dataset.width || '0';
    // Stagger each bar slightly
    setTimeout(() => {
      bar.style.width = targetWidth + '%';
    }, i * 100);
  });

  skillObserver.disconnect();
}, { threshold: 0.3 });

skillObserver.observe(skillsContainer);
