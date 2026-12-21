(() => {
  const toast = document.getElementById('toast');
  const sidebar = document.getElementById('admin-sidebar');
  const scrim = document.getElementById('mobile-admin-scrim');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3300);
  }
  function setView(viewName) {
    const target = document.getElementById(`view-${viewName}`);
    if (!target) return;
    document.querySelectorAll('.admin-view').forEach((view) => view.classList.remove('active'));
    target.classList.add('active');
    document.querySelectorAll('[data-view]').forEach((button) => button.classList.toggle('active', button.dataset.view === viewName));
    const activeButton = document.querySelector(`[data-view="${viewName}"]`);
    document.getElementById('breadcrumb-current').textContent = activeButton?.textContent.trim() || 'Resumen';
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function closeSidebar() { sidebar?.classList.remove('open'); scrim?.classList.remove('show'); }
  document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
  document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.go)));
  document.querySelectorAll('[data-toast]').forEach((button) => button.addEventListener('click', () => showToast(button.dataset.toast)));
  document.getElementById('sidebar-toggle')?.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    scrim.classList.toggle('show');
  });
  scrim?.addEventListener('click', closeSidebar);
  document.getElementById('help-button')?.addEventListener('click', () => showToast('Esta versión es una maqueta navegable. No está conectada a Discord ni a datos reales.'));

  const memberSearch = document.getElementById('member-search');
  const memberFilter = document.getElementById('member-filter');
  function filterMembers() {
    const query = (memberSearch?.value || '').toLocaleLowerCase('es');
    const rank = memberFilter?.value || 'all';
    document.querySelectorAll('#member-table tr').forEach((row) => {
      const text = row.textContent.toLocaleLowerCase('es');
      const matchesText = text.includes(query);
      const matchesRank = rank === 'all' || text.includes(rank);
      row.hidden = !(matchesText && matchesRank);
    });
  }
  memberSearch?.addEventListener('input', filterMembers);
  memberFilter?.addEventListener('change', filterMembers);
  document.getElementById('ticket-filter')?.addEventListener('change', (event) => {
    const value = event.target.value;
    document.querySelectorAll('#ticket-demo-list [data-status]').forEach((row) => {
      row.hidden = value !== 'all' && row.dataset.status !== value;
    });
  });
  document.getElementById('today-stamp').textContent = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' }).format(new Date()).toUpperCase();
})();
