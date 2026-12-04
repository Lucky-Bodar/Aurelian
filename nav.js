/* Shared mobile navigation drawer & scroll-header controller */
(function () {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const mobDrawer = document.getElementById('mobDrawer');
  const bar = document.getElementById('bar');
  let lastY = 0;

  function setMenu(open) {
    if (!burger || !mobDrawer) return;
    burger.classList.toggle('x', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobDrawer.classList.toggle('open', open);
    mobDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (nav) {
      nav.classList.toggle('menu-open', open);
      if (open) nav.classList.remove('hide');
    }
    document.body.classList.toggle('menu-locked', open);
  }

  function onScrollUI() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) {
      bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    if (nav) {
      const isGlassNav = !nav.classList.contains('solid');
      if (isGlassNav) nav.classList.toggle('glass', y > 40);
      const drawerOpen = mobDrawer && mobDrawer.classList.contains('open');
      nav.classList.toggle('hide', y > lastY && y > 200 && !drawerOpen);
    }
    lastY = y;
  }

  window.addEventListener('scroll', onScrollUI, { passive: true });
  onScrollUI();

  if (burger && mobDrawer) {
    burger.addEventListener('click', function () {
      setMenu(!mobDrawer.classList.contains('open'));
    });
    mobDrawer.addEventListener('click', function (e) {
      if (e.target.closest('a') || e.target === mobDrawer) setMenu(false);
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobDrawer.classList.contains('open')) setMenu(false);
    });
    window.addEventListener(
      'resize',
      function () {
        if (window.innerWidth > 960 && mobDrawer.classList.contains('open')) setMenu(false);
      },
      { passive: true }
    );
  }
})();
