/* ============================================================
   contact.js — Contact form: validation + mailto trigger
   ============================================================ */

function sendEmail() {
  const nome    = document.getElementById('cf-nome')?.value.trim()    || '';
  const email   = document.getElementById('cf-email')?.value.trim()   || '';
  const assunto = document.getElementById('cf-assunto')?.value.trim() || '';
  const msg     = document.getElementById('cf-msg')?.value.trim()     || '';
  const status  = document.getElementById('form-status');

  // Basic validation
  if (!nome || !email || !msg) {
    status.style.color   = '#e05c5c';
    status.textContent   = '⚠️ Preencha nome, e-mail e mensagem.';
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    status.style.color = '#e05c5c';
    status.textContent = '⚠️ Informe um e-mail válido.';
    return;
  }

  // Build mailto
  const subject = assunto || 'Contato via Portfólio';
  const body    = `Nome: ${nome}\nE-mail: ${email}\n\n${msg}`;
  const mailto  = `mailto:marcosilveiira94@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;

  status.style.color = 'var(--orange)';
  status.textContent = '✓ Abrindo seu cliente de e-mail…';
}
