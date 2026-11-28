/* nav-plus.js — bottom menu: cart count badge, slimmer bar, header cart count orange, current page in turquoise; while the customer scrolls with the moving add-to-cart bar showing, the menu folds away; 500 ms after the scroll stops it comes back (collections pages: same while scrolling); footer colon fix; Clarity mbar_add / nav_* */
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
    /* product page (phones): «اضغط هنا للشراء» + «أضف للسلة» side by side so both sit above the menu */
    '@media(max-width:767px){.p_details_container .mt-5.flex.flex-col:has(>button+button){flex-direction:row;gap:8px;align-items:stretch}.p_details_container .mt-5.flex.flex-col:has(>button+button)>button{margin:0!important;min-width:0}.p_details_container .mt-5.flex.flex-col:has(>button+button)>button:first-child{flex:1.4 1 0;white-space:nowrap}.p_details_container .mt-5.flex.flex-col:has(>button+button)>button:nth-child(2){flex:1 1 0}}' +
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
    H.classList.toggle('znp-bar', hasBar() || /^\/collections\/./.test(location.pathname));   // collections: menu folds while scrolling too
    clearTimeout(stopT); stopT = setTimeout(function () { H.classList.remove('znp-bar'); }, 500);
  }, { passive: true });
  // footer «Address: / Phone: / WhatsApp:» — the Almarai colon looks stuck to the value («Address :9»): colon in a system font
  function colons() {
    [].forEach.call(document.querySelectorAll('footer p[dir="ltr"] > span:first-child:not([data-znp])'), function (sp) {
      var t = sp.textContent; if (!/^\s*(Address|Phone|WhatsApp|العنوان|الهاتف|واتساب)\s*:\s*$/.test(t)) return;
      sp.dataset.znp = 1; sp.innerHTML = t.replace(/\s*:\s*$/, '') + '<span style="font-family:system-ui,Arial,sans-serif">:</span>&nbsp;';
    });
  }
  // Clarity: moving-bar add, bottom-menu taps
  document.addEventListener('click', function (e) {
    var c = window.clarity; if (typeof c !== 'function' || !e.target.closest) return;
    if (e.target.closest('.zck-mbar button')) c('event', 'mbar_add');
    var t = e.target.closest('#tabs > a, #tabs > button'); if (!t) return;
    var h = t.getAttribute('href');
    c('event', h === '/' ? 'nav_home' : h === '/collections' ? 'nav_collections' : t.tagName === 'BUTTON' ? (count() ? 'nav_cart_full' : 'nav_cart') : 'nav_other');
  }, true);
  // emoji at the END (owner rule): short Arabic labels on product pages that start with an emoji («🎁 هدية» on bundle pages)
  function emojiEnd() {
    if (!/^\/products\//.test(location.pathname)) return;
    var w = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var m = n.nodeValue.match(/^(\s*)(\p{Extended_Pictographic}️?)\s+([؀-ۿ][^]{0,40})$/u);
      if (m && n.parentElement && !n.parentElement.closest('#zella-marquee')) n.nodeValue = m[1] + m[3].replace(/\s+$/, '') + ' ' + m[2];
    }
  }
  setInterval(emojiEnd, 1000);
  tick(); colons(); setInterval(colons, 1000); setInterval(tick, 500);
})();
