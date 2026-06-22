// ============================================================
//  THE BORING PORTFOLIO — shared nav + utils
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── Active nav link based on current page ──
  const links = document.querySelectorAll('.nav-links a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    if (href === current) link.classList.add('active');
  });

  // ── Tiny timestamp in footer ──
  const ts = document.getElementById('timestamp');
  if (ts) {
    const now = new Date();
    ts.textContent = now.getFullYear() + '.' +
      String(now.getMonth()+1).padStart(2,'0') + '.' +
      String(now.getDate()).padStart(2,'0');
  }

});