/* ICISAML 2027 — shared behaviour for every page. */
(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');

  // Footer year (the conference year, one ahead of today)
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear() + 1;
  });

  // Header: add a shadow / solid background once the page scrolls
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-nav');
  if (btn && menu) {
    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (header && document.body.classList.contains('has-hero')) header.classList.toggle('is-scrolled', open || window.scrollY > 12);
    }
    btn.addEventListener('click', function () { setOpen(!menu.classList.contains('is-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  }

  // Reveal-on-scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Countdown to the conference (home page)
  var cd = document.querySelector('[data-countdown]');
  if (cd) {
    var target = new Date(cd.getAttribute('data-countdown')).getTime();
    var cells = {
      d: cd.querySelector('[data-unit="d"]'), h: cd.querySelector('[data-unit="h"]'),
      m: cd.querySelector('[data-unit="m"]'), s: cd.querySelector('[data-unit="s"]')
    };
    var tick = function () {
      var diff = Math.max(0, target - Date.now());
      var d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24,
          m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
      cells.d.textContent = d;
      cells.h.textContent = String(h).padStart(2, '0');
      cells.m.textContent = String(m).padStart(2, '0');
      cells.s.textContent = String(s).padStart(2, '0');
      if (diff === 0) cd.hidden = true;
    };
    tick();
    setInterval(tick, 1000);
  }

  // Committee search (committee page)
  var search = document.getElementById('committee-search');
  if (search) {
    var people = Array.prototype.slice.call(document.querySelectorAll('.person'));
    var roles = document.querySelectorAll('.role');
    var count = document.getElementById('committee-count');
    var empty = document.getElementById('no-results');
    var total = people.length;
    var update = function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      people.forEach(function (p) {
        var hit = !q || p.textContent.toLowerCase().indexOf(q) !== -1;
        p.hidden = !hit;
        if (hit) shown++;
      });
      roles.forEach(function (r) {
        var roleHit = q && r.querySelector('h2').textContent.toLowerCase().indexOf(q) !== -1;
        if (roleHit) r.querySelectorAll('.person').forEach(function (p) { if (p.hidden) { p.hidden = false; shown++; } });
        r.hidden = !r.querySelector('.person:not([hidden])');
      });
      count.textContent = q ? shown + ' of ' + total + ' members' : total + ' members';
      empty.style.display = shown ? 'none' : 'block';
    };
    search.addEventListener('input', update);
    update();
  }
})();
