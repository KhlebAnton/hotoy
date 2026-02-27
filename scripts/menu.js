(function () {
  const menuBtn = document.querySelector('.menu_btn');
  const headerMenu = document.querySelector('.header_menu');

  function toggleMenu() {
    headerMenu?.classList.toggle('is-open');
    document.body.style.overflow = headerMenu?.classList.contains('is-open') ? 'hidden' : '';
  }

  function closeMenu() {
    headerMenu?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  menuBtn?.addEventListener('click', toggleMenu);

  headerMenu?.addEventListener('click', function (e) {
    const target = e.target;
    if (target === headerMenu) return closeMenu();
    if (target.closest('.header_menu_wrapper') && !target.closest('.header_menu_nav')) return closeMenu();
    if (target.closest('.header_menu_nav a, .header_menu_nav .btn')) return closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && headerMenu?.classList.contains('is-open')) {
      closeMenu();
    }
  });
})();
