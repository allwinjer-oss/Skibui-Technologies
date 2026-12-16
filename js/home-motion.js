/* Skibui Technologies — home page background motion (vanilla JS) */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TECH = ['html', 'css', 'javascript', 'python', 'java', 'c', 'cpp', 'react', 'nodejs', 'angular'];

  // Brand palettes, one per section (cycled): [blob1, blob2, blob3]
  var PINK = '#f01080', YEL = '#ffd23f', VIO = '#8a1fd6', ORG = '#ff5a1f';
  var PALETTES = [[PINK, YEL, VIO], [VIO, PINK, ORG], [ORG, PINK, VIO], [PINK, VIO, YEL], [YEL, PINK, VIO], [ORG, YEL, PINK], [VIO, PINK, VIO], [PINK, ORG, VIO]];

  function initAmbient() {
    var sections = Array.prototype.slice.call(document.querySelectorAll('main > section'));
    if (!sections.length) return;
    document.body.classList.add('sk-has-ambient');
    var amb = document.createElement('div');
    amb.className = 'sk-ambient';
    amb.setAttribute('aria-hidden', 'true');
    amb.innerHTML = '<i></i><i></i><i></i>';
    document.body.insertBefore(amb, document.body.firstChild);

    function setPalette(i) {
      var pal = PALETTES[i % PALETTES.length];
      amb.style.setProperty('--amb1', pal[0]);
      amb.style.setProperty('--amb2', pal[1]);
      amb.style.setProperty('--amb3', pal[2]);
    }
    setPalette(0);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) setPalette(sections.indexOf(e.target)); });
      }, { rootMargin: '-45% 0px -50% 0px' }); // fires when a section crosses mid-screen
      sections.forEach(function (s) { io.observe(s); });
    }

    var ticking = false;
    function onScroll() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      amb.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  function pauseWhenHidden(host, el) {
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es) { el.classList.toggle('paused', !es[0].isIntersecting); }).observe(host);
  }

  function initHeroBackground() {
    var hero = document.querySelector('.hero');
    if (!hero) return;

    var aurora = document.createElement('div');
    aurora.className = 'sk-aurora';
    aurora.setAttribute('aria-hidden', 'true');
    aurora.innerHTML = '<i></i><i></i><i></i>';
    hero.insertBefore(aurora, hero.firstChild);
    pauseWhenHidden(hero, aurora);
    if (reduce) return;

    var field = document.createElement('div');
    field.className = 'sk-logo-field';
    field.setAttribute('aria-hidden', 'true');
    var count = window.innerWidth < 700 ? 10 : 18;
    var rise = Math.max(hero.clientHeight, 600) + 160;
    for (var i = 0; i < count; i++) {
      var img = new Image();
      img.src = 'assets/tech/' + TECH[i % TECH.length] + '.png';
      img.alt = '';
      var depth = Math.random(); // 0 = far, 1 = near
      img.style.left = (4 + Math.random() * 90).toFixed(1) + '%';
      img.style.setProperty('--s', (26 + depth * 38).toFixed(0) + 'px');
      img.style.setProperty('--o', (0.10 + depth * 0.2).toFixed(2));
      img.style.setProperty('--b', ((1 - depth) * 2.2).toFixed(1) + 'px');
      img.style.setProperty('--d', (30 - depth * 14 + Math.random() * 6).toFixed(1) + 's');
      img.style.setProperty('--dl', (-Math.random() * 30).toFixed(1) + 's');
      img.style.setProperty('--sway', ((Math.random() - .5) * 120).toFixed(0) + 'px');
      img.style.setProperty('--rot', ((Math.random() - .5) * 120).toFixed(0) + 'deg');
      img.style.setProperty('--rise', rise + 'px');
      field.appendChild(img);
    }
    hero.insertBefore(field, hero.firstChild);
    pauseWhenHidden(hero, field);
  }

  function boot() { initAmbient(); initHeroBackground(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
