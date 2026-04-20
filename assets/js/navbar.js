
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const drawer    = document.getElementById('drawer');
  if (!navbar || !hamburger || !drawer) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  hamburger.addEventListener('click', () => {
    drawer.classList.toggle('open');
  });

  document.addEventListener('click', e => {
    if (!drawer.contains(e.target) && !hamburger.contains(e.target)) {
      drawer.classList.remove('open');
    }
  });
}

window.closeDrawer = function () {
  const drawer = document.getElementById('drawer');
  if (drawer) drawer.classList.remove('open');
};

window.initNavbar = initNavbar;