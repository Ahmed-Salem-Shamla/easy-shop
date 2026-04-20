

function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-group]').dataset.group;
      const tab   = btn.dataset.tab;
      document.querySelectorAll(`[data-group="${group}"] .tab-btn`).forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`[data-panel="${group}"]`).forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.querySelector(`[data-panel="${group}"][data-tab="${tab}"]`);
      if (panel) panel.classList.add('active');
    });
  });

  document.querySelectorAll('.ss-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-group]').dataset.group;
      const tab   = btn.dataset.tab;
      document.querySelectorAll(`[data-group="${group}"] .ss-tab`).forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`[data-panel="${group}"]`).forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.querySelector(`[data-panel="${group}"][data-tab="${tab}"]`);
      if (panel) panel.classList.add('active');
    });
  });
}

window.initTabs = initTabs;