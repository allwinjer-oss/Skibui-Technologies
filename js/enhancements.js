/* Skibui Technologies — visual & motion enhancements (vanilla JS) */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(pointer:fine)').matches;

  function store(get, key, val) {
    try { return get ? sessionStorage.getItem(key) : (val === null ? sessionStorage.removeItem(key) : sessionStorage.setItem(key, val)); }
    catch (e) { return null; }
  }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Curtain (first-visit loader + page transitions) ---------- */
  var curtain = null;
  var TECH = ['html', 'css', 'javascript', 'python', 'java', 'c', 'cpp', 'react', 'nodejs', 'angular'];
  function isHome() { return !!document.getElementById('home'); }
  function techRow() {
    if (!isHome()) return '';
    return '<div class="sk-loader-techs">' + TECH.map(function (t, i) {
      return '<span style="--k:' + i + '"><img src="assets/tech/' + t + '.png" alt="" /></span>';
    }).join('') + '</div>';
  }
  function buildCurtain(withLogo) {
    curtain = document.createElement('div');
    curtain.className = 'sk-curtain is-active';
    curtain.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 6; i++) {
      var strip = document.createElement('i');
      strip.style.setProperty('--n', i);
      curtain.appendChild(strip);
    }
    if (withLogo) {
      var core = document.createElement('div');
      core.className = 'sk-loader-core';
      if (isHome()) core.style.setProperty('--bar', '1.9s');
      core.innerHTML =
        '<div class="sk-loader-logo"><img src="assets/images/logo.jpg" alt="" /></div>' +
        '<div class="sk-loader-name">Skibui <span>Tech</span></div>' +
        '<div class="sk-loader-bar"><b></b></div>' + techRow();
      curtain.appendChild(core);
    }
    document.body.appendChild(curtain);
  }

  function openCurtain(delay) {
    window.setTimeout(function () {
      root.classList.add('sk-ready');
      if (curtain) {
        curtain.classList.add('is-open');
        window.setTimeout(function () { curtain.classList.remove('is-active'); }, 1200);
      }
      root.classList.remove('sk-cover');
    }, delay);
  }

  function initCurtain() {
    if (reduce) { root.classList.add('sk-ready'); root.classList.remove('sk-cover'); return; }
    var firstVisit = !store(true, 'sk-seen');
    var navigated = !!store(true, 'sk-nav');
    store(false, 'sk-seen', '1');
    store(false, 'sk-nav', null);

    if (firstVisit) {
      buildCurtain(true);
      root.classList.remove('sk-cover'); // overlay now covers the page itself
      var logo = new Image();
      logo.src = 'assets/images/logo.jpg';
      openCurtain(isHome() ? 2200 : 1250);
    } else if (navigated) {
      buildCurtain(false);
      root.classList.remove('sk-cover');
      openCurtain(120);
    } else {
      root.classList.add('sk-ready');
      root.classList.remove('sk-cover');
    }

    // Leaving: curtain closes, then navigate
    document.addEventListener('click', function (event) {
      var link = event.target.closest && event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      var href = link.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#' || link.hasAttribute('download') || link.target === '_blank' ||
          /^(mailto:|tel:|javascript:)/i.test(href)) return;
      var url;
      try { url = new URL(link.href, window.location.href); } catch (e) { return; }
      if (url.origin !== window.location.origin || (url.pathname === window.location.pathname && !url.search)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!curtain) buildCurtain(false);
      curtain.classList.add('is-reset');
      curtain.classList.remove('is-open');
      void curtain.offsetWidth;
      curtain.classList.remove('is-reset');
      curtain.classList.add('is-active', 'is-closing');
      store(false, 'sk-nav', '1');
      window.setTimeout(function () { window.location.href = url.href; }, 640);
    }, true);

    // Back/forward cache: make sure we never come back to a closed curtain
    window.addEventListener('pageshow', function (e) {
      if (e.persisted && curtain) {
        curtain.classList.remove('is-closing', 'is-active');
        curtain.classList.add('is-open');
        store(false, 'sk-nav', null);
      }
    });
  }

  /* ---------- Hero / page-hero stagger items ---------- */
  function tagHeroItems() {
    var groups = [
      $all('.hero-grid > div:first-child > *'),
      $all('.page-hero-content > *')
    ];
    groups.forEach(function (items) {
      items.forEach(function (el, i) { el.classList.add('sk-item'); el.style.setProperty('--i', i); });
    });
  }

  /* ---------- Reveal cleanup so hover transforms work after reveal ---------- */
  function cleanupReveal() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        var wait = 1000 + (parseFloat(el.style.getPropertyValue('--fx-delay')) || 0);
        window.setTimeout(function () {
          el.classList.remove('fx-reveal', 'fx-visible');
          el.style.removeProperty('--fx-delay');
        }, wait);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });
    $all('.fx-reveal').forEach(function (el) {
      // stagger by position inside its own grid, not by global index
      var parent = el.parentElement;
      if (parent && !el.classList.contains('section-header')) {
        var idx = Array.prototype.indexOf.call(parent.children, el);
        el.style.setProperty('--fx-delay', Math.min(idx, 6) * 90 + 'ms');
      }
      io.observe(el);
    });
  }

  /* ---------- Cards that are re-rendered by filters pop in ---------- */
  function watchGrids() {
    ['coursesGrid', 'projectsGrid', 'electronicsGrid', 'servicesGrid'].forEach(function (id) {
      var grid = document.getElementById(id);
      if (!grid || !('MutationObserver' in window)) return;
      var mo = new MutationObserver(function (muts) {
        var n = 0;
        muts.forEach(function (m) {
          Array.prototype.forEach.call(m.addedNodes, function (node) {
            if (node.nodeType !== 1) return;
            node.classList.add('sk-pop');
            node.style.setProperty('--pop-delay', Math.min(n++, 8) * 70 + 'ms');
            bindTilt(node);
            window.setTimeout(function () { node.classList.remove('sk-pop'); }, 1400);
          });
        });
      });
      mo.observe(grid, { childList: true });
    });
  }

  /* ---------- 3D tilt ---------- */
  var TILT_SEL = '.glass-card,.service-card,.course-card,.project-card,.product-card,.dark-card';
  function bindTilt(scope) {
    if (!finePointer || reduce) return;
    var cards = scope.matches && scope.matches(TILT_SEL) ? [scope] : [];
    cards = cards.concat($all(TILT_SEL, scope));
    cards.forEach(function (card) {
      if (card.__skTilt) return;
      card.__skTilt = true;
      card.classList.add('sk-tilt');
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Hero dashboard: tilt + graph draw-in ---------- */
  function initHeroVisual() {
    var visual = document.querySelector('.hero-visual');
    if (!visual) return;
    var frame = visual.querySelector('.dashboard-frame');

    // draw-in graph
    $all('svg path[fill="none"]', visual).forEach(function (p) {
      try {
        var len = p.getTotalLength();
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
      } catch (e) {}
    });
    window.setTimeout(function () {
      $all('svg path[fill="none"]', visual).forEach(function (p) { p.style.strokeDashoffset = 0; });
      visual.classList.add('graph-drawn');
    }, reduce ? 0 : 1900);

    if (!frame || !finePointer || reduce) return;
    var raf = null;
    visual.addEventListener('pointermove', function (e) {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        var r = visual.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        frame.style.setProperty('--ty', (x * 9).toFixed(2) + 'deg');
        frame.style.setProperty('--tx', (-y * 9).toFixed(2) + 'deg');
      });
    });
    visual.addEventListener('pointerleave', function () {
      frame.style.setProperty('--tx', '0deg');
      frame.style.setProperty('--ty', '0deg');
    });
  }

  /* ---------- Particle network canvas ---------- */
  function initParticles() {
    if (reduce) return;
    var hosts = $all('.hero, .page-hero, .section-navy');
    hosts.forEach(function (host) {
      var dark = true;
      var canvas = document.createElement('canvas');
      canvas.className = 'sk-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      host.insertBefore(canvas, host.firstChild);
      var ctx = canvas.getContext('2d');
      var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), pts = [], running = false, raf = null;
      var mouse = { x: -999, y: -999 };
      var dot = dark ? 'rgba(255,210,63,' : 'rgba(240,16,128,';

      function size() {
        w = host.clientWidth; h = host.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var count = Math.max(18, Math.min(60, Math.round(w * h / 22000)));
        pts = [];
        for (var i = 0; i < count; i++) {
          pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8 });
        }
      }
      function tick() {
        ctx.clearRect(0, 0, w, h);
        var link = 130;
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          var mdx = p.x - mouse.x, mdy = p.y - mouse.y, md = Math.sqrt(mdx * mdx + mdy * mdy);
          if (md < 120) { p.x += mdx / md * 1.2; p.y += mdy / md * 1.2; }
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
          ctx.fillStyle = dot + (dark ? '.8)' : '.5)'); ctx.fill();
          for (var j = i + 1; j < pts.length; j++) {
            var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
            if (d < link * link) {
              ctx.strokeStyle = dot + ((1 - Math.sqrt(d) / link) * (dark ? .35 : .22)) + ')';
              ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            }
          }
        }
        raf = requestAnimationFrame(tick);
      }
      function start() { if (!running) { running = true; raf = requestAnimationFrame(tick); } }
      function stop() { running = false; if (raf) cancelAnimationFrame(raf); }
      size();
      var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 200); });
      host.addEventListener('pointermove', function (e) { var r = host.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
      host.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(host);
      } else { start(); }
    });
  }

  /* ---------- Stats band: count up ---------- */
  function initStats() {
    var nums = $all('[data-count]');
    if (!nums.length) return;
    function run(el) {
      var target = parseFloat(el.getAttribute('data-count')), suffix = el.getAttribute('data-suffix') || '';
      if (reduce) { el.textContent = target + suffix; return; }
      var start = performance.now(), dur = 1800;
      (function frame(now) {
        var t = Math.min((now - start) / dur, 1), eased = 1 - Math.pow(1 - t, 4);
        el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
        if (t < 1) requestAnimationFrame(frame);
      })(start);
    }
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Buttons: ripple + magnetic ---------- */
  function initButtons() {
    document.addEventListener('pointerdown', function (e) {
      var btn = e.target.closest && e.target.closest('.btn');
      if (!btn || reduce) return;
      var r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2;
      var s = document.createElement('span');
      s.className = 'sk-ripple';
      s.style.width = s.style.height = size + 'px';
      s.style.left = (e.clientX - r.left - size / 2) + 'px';
      s.style.top = (e.clientY - r.top - size / 2) + 'px';
      btn.appendChild(s);
      setTimeout(function () { s.remove(); }, 700);
    });
    if (!finePointer || reduce) return;
    $all('.btn-lg, .btn-primary').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.translate = ((e.clientX - r.left - r.width / 2) * 0.14).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.22).toFixed(1) + 'px';
      });
      btn.addEventListener('pointerleave', function () { btn.style.translate = ''; });
    });
  }

  /* ---------- Cursor glow ---------- */
  function initCursorGlow() {
    if (!finePointer || reduce) return;
    var glow = document.createElement('div');
    glow.className = 'sk-cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);
    var tx = 0, ty = 0, x = 0, y = 0, running = false;
    function loop() {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      glow.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      if (Math.abs(tx - x) > .5 || Math.abs(ty - y) > .5) requestAnimationFrame(loop); else running = false;
    }
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; glow.classList.add('on');
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { glow.classList.remove('on'); });
  }

  /* ---------- Back to top with progress ring + nav auto-hide ---------- */
  function initScrollUi() {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'sk-top'; btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML =
      '<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><defs><linearGradient id="skTopGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f01080"/><stop offset="1" stop-color="#f5b800"/></linearGradient></defs>' +
      '<circle class="bg" cx="26" cy="26" r="23"/><circle class="fg" cx="26" cy="26" r="23"/></svg>' +
      '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(btn);
    var fg = btn.querySelector('.fg'), navbar = document.getElementById('navbar'), mobile = document.getElementById('mobileMenu');
    var lastY = window.scrollY, ticking = false;
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    function update() {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      btn.classList.toggle('show', y > 500);
      if (fg) fg.style.strokeDashoffset = 144.5 * (1 - (max > 0 ? y / max : 0));
      if (navbar && !reduce) {
        var menuOpen = mobile && mobile.classList.contains('open');
        navbar.classList.toggle('nav-hidden', y > 420 && y > lastY + 4 && !menuOpen);
        if (y < lastY - 4 || y < 420) navbar.classList.remove('nav-hidden');
      }
      lastY = y; ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- Boot ---------- */
  function boot() {
    initCurtain();
    tagHeroItems();
    cleanupReveal();
    watchGrids();
    bindTilt(document);
    initHeroVisual();
    initParticles();
    initStats();
    initButtons();
    initCursorGlow();
    initScrollUi();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
