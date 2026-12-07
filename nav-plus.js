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
      sp.dataset.znp = 1; sp.innerHTML = t.replace(/\s*:\s*$/, '') + '<span style="font-family:system-ui,Arial,sans-serif">:</span> ';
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
  // 2026-12-01 (owner «السطر الرمادي»): phones: the grey line under the price (meta_description, 22 products have 4+ lines) pushed
  // «اضغط هنا للشراء» under the bottom menu. It shows 2 lines (1 when the button still would not fit) + «… المزيد»; a tap opens it.
  var GL = '.p_details_container p.text-sm[class*="778399"]';
  var glc = document.createElement('style'); glc.id = 'znp-gl';
  glc.textContent = '@media (max-width:767px){' + GL + '{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;position:relative}' +
    GL + '.zgl1{-webkit-line-clamp:1;margin-top:8px!important;margin-bottom:10px!important}' + GL + '.zgl-open{display:block;-webkit-line-clamp:unset}' +
    GL + '.zgl-more{cursor:pointer}' + GL + '.zgl-more:not(.zgl-open)::after{content:"… المزيد";position:absolute;left:0;bottom:0;padding-right:34px;background:linear-gradient(to right,#fff 62%,rgba(255,255,255,0));color:#0d9488;font-weight:700}}';
  document.head.appendChild(glc);
  function greyLine() {
    if (!/^\/products\//.test(location.pathname) || innerWidth > 767) return;
    var p = document.querySelector(GL); if (!p) return;
    if (p.dataset.zglPath !== location.pathname) { p.dataset.zglPath = location.pathname; delete p.dataset.zglFit; p.classList.remove('zgl1', 'zgl-open', 'zgl-more'); }   // React may reuse the node on an in-site move
    if (p.classList.contains('zgl-open')) return;
    if (!p.dataset.zgl) {
      p.dataset.zgl = '1';
      p.addEventListener('click', function () { if (p.classList.contains('zgl-more')) { p.classList.add('zgl-open'); var c = window.clarity; if (typeof c === 'function') c('event', 'grey_more'); } });
    }
    if (!p.dataset.zglFit && scrollY < 5) {
      var buy = [].find.call(document.querySelectorAll('.p_details_container button'), function (b) { return /اضغط هنا للشراء|اشتري الآن/.test(b.innerText); }), tabs = document.getElementById('tabs');
      if (buy && tabs && buy.getBoundingClientRect().height) { p.dataset.zglFit = '1'; if (buy.getBoundingClientRect().bottom > tabs.getBoundingClientRect().top - 4) p.classList.add('zgl1'); }
    }
    p.classList.toggle('zgl-more', p.scrollHeight > p.clientHeight + 2);
  }
  setInterval(greyLine, 400);
  tick(); colons(); setInterval(colons, 1000); setInterval(tick, 500);
})();

/* 2026-12-07 (owner «صلّح وانشر كله»): product pages for ad visitors */
/* the bottom menu (#tabs) slides away while the page buy buttons are on screen, so «اضغط هنا للشراء» is never under it; it comes back once they scroll away */
(function () {
  if (window.__zNoNav) return; window.__zNoNav = 1;
  var st = document.createElement('style'); st.id = 'znonav-css';
  st.textContent = '#tabs{transition:transform .3s ease}html.znonav #tabs{transform:translateY(130%)}';
  document.head.appendChild(st);
  function tick() {
    var on = false;
    if (/^\/products\//.test(location.pathname)) {
      [].forEach.call(document.querySelectorAll('.p_details_container .mt-5.flex.flex-col>button'), function (b) {
        var r = b.getBoundingClientRect(); if (r.height && r.bottom > 0 && r.top < innerHeight) on = true;
      });
    }
    document.documentElement.classList.toggle('znonav', on);
  }
  addEventListener('scroll', tick, { passive: true }); setInterval(tick, 300); tick();
})();
/* «اضغط هنا للشراء» gets a small line «الدفع عند الاستلام · معاينة قبل ما تدفع» (same height); «أضف للسلة» gets «التانية بنص التمن 🎁» on offer perfumes (button text untouched: other scripts read it) */
(function () {
  if (window.__zBtns) return; window.__zBtns = 1;
  var st = document.createElement('style'); st.id = 'zbtns-css';
  st.textContent =
    '.p_details_container .mt-5.flex.flex-col>button.zb-buy{flex-direction:column;justify-content:center;gap:2px;line-height:1.1;height:50px;padding-top:0;padding-bottom:0}' +
    '.zb-buy::after{content:"الدفع عند الاستلام · معاينة قبل ما تدفع";display:block;font:700 11px/1.2 Almarai,sans-serif;color:#5eead4;opacity:.95}' +
    '.p_details_container .mt-5.flex.flex-col>button.zb-add{position:relative}' +
    '.zb-add::after{content:"التانية بنص التمن 🎁";position:absolute;left:10px;top:50%;transform:translateY(-50%);font:800 11px/1 Almarai,sans-serif;color:#c2410c;background:#fff7ed;border:1px solid #fed7aa;border-radius:999px;padding:5px 8px}';
  document.head.appendChild(st);
  function tick() {
    var bs = document.querySelectorAll('.p_details_container .mt-5.flex.flex-col>button');
    [].forEach.call(bs, function (b) {
      var t = b.textContent.trim();
      if (/للشراء|إتمام الطلب/.test(t)) b.classList.add('zb-buy');
      else if (/أضف للسلة/.test(t) && document.querySelector('details.zof')) b.classList.add('zb-add');   // zof = the offer row pdp.js shows on Men/Women products
    });
  }
  setInterval(tick, 400); tick();
})();
