(() => {
  document.body.classList.add('js');
  const config = window.SN_CONFIG || { discordInvite: "", demoMode: true };
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }
  document.querySelectorAll('[data-discord-link]').forEach((link) => {
    const invite = (config.discordInvite || '').trim();
    if (invite) link.href = invite;
    else {
      link.href = '#contacto';
      link.addEventListener('click', (event) => {
        event.preventDefault();
        showToast('Añade tu invitación real de Discord en assets/config.js.');
      });
    }
  });
  const menuButton = document.getElementById('mobile-menu-button');
  const nav = document.getElementById('main-nav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((element) => observer.observe(element));
  } else revealItems.forEach((element) => element.classList.add('visible'));
  document.getElementById('year').textContent = new Date().getFullYear();
})();
