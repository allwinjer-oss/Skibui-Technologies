/* ==========================================================================
   Skibui Technologies - Navigation, Single-Page ScrollSpy & Sticky Header
   ========================================================================== */

(function () {
  function initNavigation() {
    var navbar = document.getElementById('navbar');
    var navToggle = document.getElementById('navToggle');
    var mobileMenu = document.getElementById('mobileMenu');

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

    var path = window.location.pathname.split('/').pop() || 'index.html';
    if (path === '' || path === '/') {
      path = 'index.html';
    }

    var isHome = path === 'index.html';

    // Single-page ScrollSpy on Home (index.html)
    var sections = isHome
      ? Array.from(document.querySelectorAll('main > section[id]')).filter(function (s) {
          return ['home', 'services', 'training', 'projects', 'electronics', 'contact'].indexOf(s.id) !== -1;
        })
      : [];

    function setActiveHash(hash) {
      document.querySelectorAll('.nav-link[data-section]').forEach(function (link) {
        var target = link.getAttribute('data-section');
        if (target === hash) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    }

    if (isHome && sections.length) {
      function updateScrollSpy() {
        var scrollPos = window.scrollY + 130;
        var currentId = 'home';
        sections.forEach(function (sec) {
          if (scrollPos >= sec.offsetTop) {
            currentId = sec.id;
          }
        });
        setActiveHash(currentId);
      }

      window.addEventListener('scroll', updateScrollSpy, { passive: true });
      updateScrollSpy();
    } else {
      document.querySelectorAll('.nav-link[data-page]').forEach(function (link) {
        var target = link.getAttribute('data-page');
        if (target === path) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
        }
      });
    }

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

    // Smooth scrolling for same-page hash anchors
    document.addEventListener('click', function (e) {
      var anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      var id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      var targetEl = document.querySelector(id);
      if (targetEl) {
        e.preventDefault();
        var offset = 82;
        var top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
        if (isHome) {
          setActiveHash(id.slice(1));
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initNavigation);
})();
