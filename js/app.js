/* Mira Nitro — interactions */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- loader ---------- */
  var loader = $('#loader'), countEl = $('#loaderCount'), barEl = $('#loaderBar');
  var started = Date.now();
  function finishLoad() {
    if (!loader || loader.classList.contains('is-done')) return;
    loader.classList.add('is-done');
    document.body.classList.add('is-loaded');
    setTimeout(function () { if (loader && loader.parentNode) loader.parentNode.removeChild(loader); }, 1200);
    startReveals();
    runCounters();
  }
  if (reduce || !loader) {
    document.body.classList.add('is-loaded');
    if (loader) loader.style.display = 'none';
    startReveals(); runCounters();
  } else {
    var p = 0;
    (function tick() {
      p += Math.max(1.6, (100 - p) * 0.09);
      if (p > 99.4) p = 100;
      if (countEl) countEl.textContent = Math.round(p);
      if (barEl) barEl.style.transform = 'scaleX(' + (p / 100) + ')';
      if (p < 100) requestAnimationFrame(tick);
      else setTimeout(finishLoad, Math.max(0, 420 - (Date.now() - started)));
    })();
  }

  /* ---------- reveal on scroll ---------- */
  function startReveals() {
    $$('.section-label').forEach(function (el) { el.classList.add('reveal'); });
    var items = $$('.reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      var proc = $('.process'); if (proc) proc.classList.add('is-in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var sibs = Array.prototype.slice.call(el.parentNode.children).filter(function (n) { return n.classList && n.classList.contains('reveal'); });
        var i = sibs.indexOf(el);
        el.style.transitionDelay = (Math.min(i, 5) * 70) + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });

    var proc = $('.process');
    if (proc) {
      var pio = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) { proc.classList.add('is-in'); pio.disconnect(); } });
      }, { threshold: 0.25 });
      pio.observe(proc);
    }
  }

  /* ---------- counters ---------- */
  function runCounters() {
    var nodes = $$('[data-count]');
    nodes.forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      if (reduce) { el.textContent = target + suffix; return; }
      var t0 = performance.now(), dur = 1500;
      (function step(now) {
        var k = Math.min(1, (now - t0) / dur);
        var eased = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }

  /* ---------- nav + progress ---------- */
  var nav = $('#nav'), progressBar = $('#progressBar'), contactSec = $('.contact'), stage = $('#stage');
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('is-stuck', y > 40);
    if (nav && contactSec) {
      var cr = contactSec.getBoundingClientRect();
      nav.classList.toggle('is-dark', cr.top < 64 && cr.bottom > 64);
    }
    if (progressBar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    if (stage && !reduce) {
      var sr = stage.getBoundingClientRect();
      if (sr.bottom > -160 && sr.top < window.innerHeight + 160) {
        var k = (sr.top + sr.height / 2 - window.innerHeight / 2) / window.innerHeight;
        k = Math.max(-1, Math.min(1, k));
        stage.style.setProperty('--sp', (k * 30).toFixed(2) + 'px');
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- cursor ---------- */
  var cursor = $('#cursor'), cursorLabel = $('#cursorLabel');
  if (cursor && !reduce && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var cx = window.innerWidth / 2, cy = window.innerHeight / 2, tx = cx, ty = cy;
    document.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.add('is-on');
    });
    (function loop() {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('[data-cursor]');
      if (t) {
        if (cursorLabel) cursorLabel.textContent = t.getAttribute('data-cursor');
        cursor.classList.add('is-big');
      } else {
        cursor.classList.remove('is-big');
      }
    });
    document.addEventListener('mouseleave', function () { cursor.classList.remove('is-on'); });
  }

  /* ---------- magnetic buttons ---------- */
  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.transform = 'translate(' + (dx * 7).toFixed(2) + 'px,' + (dy * 5).toFixed(2) + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = 'translate(0,0)'; });
    });
  }

  /* ---------- hero parallax ---------- */
  var aura = $('#aura'), portrait = $('#portrait');
  if (!reduce && aura) {
    var hero = $('.hero');
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      aura.style.transform = 'translate(calc(-50% + ' + (px * 60) + 'px),' + (py * 40) + 'px)';
      if (portrait) portrait.style.transform = 'translate(' + (px * 9) + 'px,' + (py * 7) + 'px)';
    });
    hero.addEventListener('mouseleave', function () {
      aura.style.transform = 'translate(-50%,0)';
      if (portrait) portrait.style.transform = 'translate(0,0)';
    });
  }

  /* ---------- project filters ---------- */
  var chips = $$('.chip'), cards = $$('.card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      var f = chip.getAttribute('data-filter');
      cards.forEach(function (card) {
        var match = f === 'all' || card.getAttribute('data-cat') === f;
        if (match) {
          card.classList.remove('is-hidden');
          card.classList.remove('is-in');
          void card.offsetWidth;
          card.classList.add('is-in');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });


  /* ---------- theme ---------- */
  var rootEl = document.documentElement;
  var themeBtn = $('#themeToggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('mn-theme'); } catch (e) {}
  function paintTheme(t, animate) {
    rootEl.setAttribute('data-theme', t);
    if (themeMeta) themeMeta.setAttribute('content', t === 'dark' ? '#101014' : '#EDE9E1');
    if (themeBtn) {
      var dark = t === 'dark';
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      themeBtn.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
    }
    if (animate) {
      rootEl.classList.add('theme-anim');
      window.setTimeout(function () { rootEl.classList.remove('theme-anim'); }, 560);
    }
  }
  paintTheme(rootEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      paintTheme(next, true);
      try { localStorage.setItem('mn-theme', next); } catch (e) {}
    });
  }
  if (!savedTheme && window.matchMedia) {
    var scheme = window.matchMedia('(prefers-color-scheme: dark)');
    var onScheme = function (e) { paintTheme(e.matches ? 'dark' : 'light', true); };
    if (scheme.addEventListener) scheme.addEventListener('change', onScheme);
    else if (scheme.addListener) scheme.addListener(onScheme);
  }

  /* ---------- word-by-word section titles ---------- */
  function splitTitle(el) {
    var idx = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var span = document.createElement('span');
            span.className = 'tw';
            span.style.setProperty('--wi', idx++);
            var inner = document.createElement('i');
            inner.textContent = part;
            span.appendChild(inner);
            frag.appendChild(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    })(el);
  }
  if (!reduce) $$('.section-title').forEach(splitTitle);

  /* ---------- nav: current section ---------- */
  var navLinks = $$('.nav-links a');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var linkMap = {};
    navLinks.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) === '#') linkMap[href.slice(1)] = a;
    });
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('is-current'); });
        var link = linkMap[e.target.id];
        if (link) link.classList.add('is-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    Object.keys(linkMap).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) secIO.observe(sec);
    });
  }

  /* ---------- project card tilt + light sweep ---------- */
  if (!reduce && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $$('.card-link').forEach(function (link) {
      var shot = $('.shot', link);
      if (!shot) return;
      link.addEventListener('mousemove', function (e) {
        var r = link.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        shot.style.transform = 'rotateX(' + (-py * 4).toFixed(2) + 'deg) rotateY(' + (px * 5).toFixed(2) + 'deg) translateY(-4px)';
        shot.style.setProperty('--mx', (px * 100 + 50).toFixed(1) + '%');
        shot.style.setProperty('--my', (py * 100 + 50).toFixed(1) + '%');
      });
      link.addEventListener('mouseleave', function () { shot.style.transform = ''; });
    });
  }

  /* ---------- year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
