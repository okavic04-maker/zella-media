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
  // (2026-12-01 grey-line clamp «… المزيد» removed 2026-12-09: since 12-07 the line sits under the buttons, clamped by the Header CSS)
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
    if (on && !window.__zNoNavTag && window.clarity) { window.__zNoNavTag = 1; try { clarity('set', 'pdp_nonav', 'yes'); } catch (e) { } }
  }
  addEventListener('scroll', tick, { passive: true }); setInterval(tick, 300); tick();
})();

/* 2026-12-07 (owner «انشر»): phones, product pages: tighter gaps + rating next to the tag pill, both buy buttons on the
   first screen, the grey line under the buttons (2 lines, tap = full).
   2026-12-09 (CLS): all of it is now CSS in the Header layout <style> (#zpdp0 rules), applied from the first paint; this
   script used to move the grey line into its own #zgl2 under the buttons ~12 s after a slow-phone load, so the buttons
   jumped ~130 px. Here only the tap that opens the line is left. */
(function () {
  if (window.__zBoth) return; window.__zBoth = 1;
  var old = document.getElementById('zgl2'); if (old) old.remove();
  document.addEventListener('click', function (e) {
    var p = e.target.closest && e.target.closest('.p_details_container>div:first-child>div.relative>p');
    if (!p || innerWidth >= 768) return;
    p.classList.toggle('zgl-open');
    if (p.classList.contains('zgl-open')) try { window.clarity && window.clarity('event', 'grey_more'); } catch (x) { }
  });
})();

// 2026-12-22 (owner «ابنيه»): «تحميل المزيد» on collections / search: the 20 new cards arrived ~1 s after the tap and pushed the button
// and footer down at once (CLS 0.52 per press, slow phone). On the tap we add the room of the next 20 cards as bottom padding on the
// cards grid right away (inside the tap's input window, so it is not counted); while the cards come in the padding shrinks by what they
// take, so nothing under the grid moves; then it is removed (or after 10 s).
(function () {
  if (window.__zLoadMore) return; window.__zLoadMore = 1;
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('main button');
    if (!b || !/تحميل المزيد|Load more/i.test(b.textContent || '')) return;
    var main = document.querySelector('main'); if (!main) return;
    var cards = main.querySelectorAll('.home_grid_section_card'); if (!cards.length) return;
    var n0 = cards.length, c0 = cards[0].getBoundingClientRect(), last = cards[n0 - 1].getBoundingClientRect();
    var cols = 0; for (var i = 0; i < n0 && i < 6; i++) { if (Math.abs(cards[i].getBoundingClientRect().top - c0.top) < 4) cols++; }
    cols = Math.max(1, cols);
    var rows = Math.ceil(n0 / cols), rowH = rows > 1 ? (last.top - c0.top) / (rows - 1) : c0.height + 16;
    var grid = cards[0].parentElement; while (grid && grid !== main && !grid.contains(cards[n0 - 1])) grid = grid.parentElement; if (!grid) return;
    var pad0 = parseFloat(getComputedStyle(grid).paddingBottom) || 0;
    var target = grid.getBoundingClientRect().height + Math.ceil(20 / cols) * rowH;   // grid height we keep until the cards are in
    var t0 = Date.now(), seen = n0, stable = 0, done = false;
    function fit() { var inner = grid.getBoundingClientRect().height - (parseFloat(grid.style.paddingBottom) || pad0); grid.style.paddingBottom = Math.max(pad0, Math.round(target - inner)) + 'px'; }
    fit();
    (function loop() { if (done) return; fit(); requestAnimationFrame(loop); })();
    var iv = setInterval(function () {
      var n = main.querySelectorAll('.home_grid_section_card').length;
      if (n > n0) { if (n === seen) stable++; else { seen = n; stable = 0; } }
      if ((n > n0 && stable >= 3) || Date.now() - t0 > 10000) { clearInterval(iv); done = true; grid.style.paddingBottom = ''; }
    }, 150);
  }, true);
})();
