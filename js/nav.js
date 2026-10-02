/* ============================================================
   nav.js — Navigation: mobile toggle + scroll class + active link
   ============================================================ */

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// ── Mobile menu toggle ──────────────────────────────────────
function toggleNav() {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleNav);

// Close on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Scroll: add shadow class ────────────────────────────────
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
}, { passive: true });

// ── Active nav link highlighting ────────────────────────────
function updateActiveLink() {
  const sections  = document.querySelectorAll('section[id]');
  const links     = navLinks.querySelectorAll('a');
  const scrollPos = window.scrollY + 120;

  let current = '';
  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop) current = sec.id;
  });

  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
