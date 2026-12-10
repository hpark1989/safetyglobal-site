// SafetyGlobal — navigation: mobile menu and dropdowns (click, keyboard, outside click, Escape)
(function () {
  var body = document.body;
  var menuBtn = document.querySelector('.menu-btn');
  var subs = Array.prototype.slice.call(document.querySelectorAll('.has-sub'));

  function closeSubs(except) {
    subs.forEach(function (li) {
      if (li === except) return;
      li.classList.remove('open');
      var b = li.querySelector('.sub-btn'); if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  function setMenu(open) {
    body.classList.toggle('nav-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) closeSubs();
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!body.classList.contains('nav-open')); });

  subs.forEach(function (li) {
    var btn = li.querySelector('.sub-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !li.classList.contains('open');
      closeSubs(li);
      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    li.querySelectorAll('.sub a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-sub')) closeSubs();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var openLi = document.querySelector('.has-sub.open');
      closeSubs();
      if (body.classList.contains('nav-open')) { setMenu(false); if (menuBtn) menuBtn.focus(); }
      else if (openLi) { openLi.querySelector('.sub-btn').focus(); }
    }
  });
  window.matchMedia('(min-width: 960px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
})();
