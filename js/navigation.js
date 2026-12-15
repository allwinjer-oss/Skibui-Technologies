/* ==========================================================================
   Skibui Technologies - Navigation & Sticky Header
   ========================================================================== */

(function () {
  function initNavigation() {
    var navbar = document.getElementById('navbar');
    var navToggle = document.getElementById('navToggle');
    var mobileMenu = document.getElementById('mobileMenu');

    // Sticky scroll state
    function handleScroll() {
      if (!navbar) return;
      if (window.scrollY > 18) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Active page highlighting
    var path = window.location.pathname.split('/').pop() || 'index.html';
    if (path === '' || path === '/') {
      path = 'index.html';
    }

    var allNavLinks = document.querySelectorAll('.nav-link[data-page]');
    allNavLinks.forEach(function (link) {
      var target = link.getAttribute('data-page');
      if (target === path) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });

    // Mobile hamburger menu
    function closeMobileMenu() {
      if (!mobileMenu || !navToggle) return;
      mobileMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navToggle && mobileMenu) {
      navToggle.addEventListener('click', function () {
        var isOpen = mobileMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });

      mobileMenu.querySelectorAll('a, button').forEach(function (item) {
        item.addEventListener('click', function () {
          closeMobileMenu();
        });
      });

      document.addEventListener('click', function (e) {
        if (
          mobileMenu.classList.contains('open') &&
          !mobileMenu.contains(e.target) &&
          !navToggle.contains(e.target)
        ) {
          closeMobileMenu();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
          closeMobileMenu();
        }
      });
    }

    // Smooth scrolling for internal hash links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        var targetEl = document.querySelector(id);
        if (targetEl) {
          e.preventDefault();
          var offset = 84;
          var top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initNavigation);
})();
