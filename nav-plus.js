/* nav-plus.js — bottom menu: cart count badge, slimmer bar, header cart count orange, current page in turquoise; while the customer scrolls with the moving add-to-cart bar showing, the menu folds away; 500 ms after the scroll stops it comes back */
(function () {
  if (window.__zNavPlus) return; window.__zNavPlus = 1;
  var css = document.createElement('style'); css.id = 'znp-css';
  css.textContent =
    '#tabs{padding-top:6px!important;padding-bottom:6px!important}' +
    '#tabs>a,#tabs>button{gap:3px!important;position:relative}' +
    '#tabs svg{width:22px;height:22px}' +
    '#tabs .znp-on{color:#14b8a6!important}' +
    '#tabs .znp-on svg *{stroke:#14b8a6}' +
    '.znp-b{position:absolute;top:-2px;left:calc(50% + 4px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#f97316;color:#fff;font:700 11px/18px Almarai,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff}' +
    '.znp-b.znp-pop{animation:znpPop .45s ease}' +
    '@keyframes znpPop{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}' +
    'header button>div.absolute.rounded-full[class*="F44336"]{background:#f97316!important}' +
    '#tabs{max-height:90px;transition:max-height .28s ease,padding .28s ease,opacity .2s ease}' +
    'html.znp-bar #tabs{max-height:0;padding-top:0!important;padding-bottom:0!important;opacity:0;overflow:hidden;pointer-events:none}' +
    '@media (prefers-reduced-motion:reduce){#tabs{transition:none}}' +
    '@media (prefers-reduced-motion:reduce){.znp-b.znp-pop{animation:none}}';
  document.head.appendChild(css);

  var last = -1;
  function count() {
    var b = [].find.call(document.querySelectorAll('header button'), function (x) { return /items in cart/.test(x.innerText || x.getAttribute('aria-label') || ''); });
    if (!b) return 0;
    var m = (b.innerText || '').match(/\d+/); return m ? +m[0] : 0;
  }
  function tick() {
    var tabs = document.getElementById('tabs'); if (!tabs) return;
    var p = location.pathname;
    [].forEach.call(tabs.children, function (a) {
      var h = a.getAttribute('href');
      var on = h && (h === '/' ? p === '/' : p.indexOf(h) === 0);
      a.classList.toggle('znp-on', !!on);
    });
    var cart = [].find.call(tabs.querySelectorAll('button'), function (x) { return /Cart|سلة/.test(x.innerText); });
    if (cart) {
      var n = count(), b = cart.querySelector('.znp-b');
      if (n > 0) {
        if (!b) { b = document.createElement('span'); b.className = 'znp-b'; cart.appendChild(b); }
        if (n !== last) { b.textContent = n; if (last >= 0) { b.classList.remove('znp-pop'); void b.offsetWidth; b.classList.add('znp-pop'); } }
      } else if (b) b.remove();
      last = n;
    }
  }
  var stopT, H = document.documentElement;
  function hasBar() { return !!document.querySelector('section.fixed.inset-x-5>div.zck-mbar-show'); }
  document.addEventListener('scroll', function () {
    H.classList.toggle('znp-bar', hasBar());
    clearTimeout(stopT); stopT = setTimeout(function () { H.classList.remove('znp-bar'); }, 500);
  }, { passive: true });
  tick(); setInterval(tick, 500);
})();
