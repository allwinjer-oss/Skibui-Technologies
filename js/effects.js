/* Skibui Technologies — shared visual interactions (Vanilla JS) */
(function () {
  'use strict';

  function addProgressBar() {
    if (document.querySelector('.page-progress')) return;
    var bar = document.createElement('div');
    bar.className = 'page-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var ticking = false;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var value = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = value + '%';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  function enhanceReveal() {
    var selectors = '.glass-card,.service-card,.course-card,.project-card,.product-card,.feature-card,.testimonial-card,.contact-card,.section-header';
    var nodes = Array.prototype.slice.call(document.querySelectorAll(selectors));
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('fx-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });
    nodes.forEach(function (node, index) {
      if (node.hasAttribute('data-reveal')) return;
      node.classList.add('fx-reveal');
      node.style.setProperty('--fx-delay', Math.min(index % 4, 3) * 65 + 'ms');
      observer.observe(node);
    });
  }

  function animateStats() {
    var stats = document.querySelectorAll('.floating-stat-title');
    if (!stats.length || !('IntersectionObserver' in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        if (el.dataset.counted) return;
        el.dataset.counted = 'true';
        var original = el.textContent;
        var match = original.match(/^(\D*)([\d,]+)(.*)$/);
        if (!match) return;
        var target = parseInt(match[2].replace(/,/g, ''), 10);
        if (!target || target > 99999) return;
        var start = performance.now();
        var duration = 1150;
        function frame(now) {
          var progress = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = Math.round(target * eased).toLocaleString('en-IN');
          el.textContent = match[1] + current + match[3];
          if (progress < 1) window.requestAnimationFrame(frame);
        }
        window.requestAnimationFrame(frame);
        observer.unobserve(el);
      });
    }, { threshold: 0.6 });
    stats.forEach(function (el) { observer.observe(el); });
  }

  function initOrbitParallax() {
    var orbit = document.querySelector('.orbit-system');
    if (!orbit || !window.matchMedia('(pointer:fine)').matches) return;
    var frame = null;
    window.addEventListener('pointermove', function (event) {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        var rect = orbit.getBoundingClientRect();
        var dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
        var dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
        orbit.style.setProperty('--orbit-x', (dx * -13).toFixed(1) + 'px');
        orbit.style.setProperty('--orbit-y', (dy * -13).toFixed(1) + 'px');
      });
    }, { passive: true });
    var hero = orbit.closest('.hero');
    if (hero) hero.addEventListener('pointerleave', function () {
      orbit.style.setProperty('--orbit-x', '0px');
      orbit.style.setProperty('--orbit-y', '0px');
    });
  }

  function initCardSpotlight() {
    var cards = document.querySelectorAll('.glass-card,.service-card,.course-card,.project-card,.product-card,.feature-card');
    cards.forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', ((event.clientX - rect.left) / rect.width * 100) + '%');
        card.style.setProperty('--spot-y', ((event.clientY - rect.top) / rect.height * 100) + '%');
      });
    });
  }

  function initPageEntrance() {
    document.body.classList.add('page-entered');
    var links = document.querySelectorAll('a[href]');
    links.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (!href || link.hasAttribute('download') || href.charAt(0) === '#' || href.indexOf('://') !== -1 || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0 || href.indexOf('javascript:') === 0 || link.target === '_blank') return;
      link.addEventListener('click', function (event) {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        var destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
        event.preventDefault();
        document.body.classList.add('page-leaving');
        window.setTimeout(function () { window.location.href = destination.href; }, 180);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    addProgressBar();
    enhanceReveal();
    animateStats();
    initOrbitParallax();
    initCardSpotlight();
    initPageEntrance();
  });
})();