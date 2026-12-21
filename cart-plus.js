/* Zella — cart-plus (2026-11-27, owner kept parts 1-4 of the tour + empty-cart button; «كمّل العرض» suggestions kept in preview/cart-plus.full.js). Runs next to bogo.js (which keeps all the offer maths: it
   matched the real checkout at 1-8 pieces) and only changes how the side cart looks and helps:
   1) Compact offer bar: one message line + thin progress, details (dots, second line) hidden -> more room for items.
   2) Item tags: emoji at the END («مجاناً 🎁»), «الاتنين مجاناً» instead of «2 من 2 مجاناً», and once a set is done
      the other offer pieces say «في العرض ✓» instead of «اشتري 2 واحصل على 1 مجاناً».
   3) Theme lines in our words: «الشحن مجاني على طلبك 🚚», «فاضلك X ج.م والشحن يبقى مجاني 🚚».
   4) Empty cart: «تسوق دلوقتي» button.
   Motion: the free tag pops once when it first appears; off under prefers-reduced-motion. */
(function () {
  if (window.__zCartPlus) return;
  window.__zCartPlus = 1;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.id = 'zcap-css';
  css.textContent =
    '#zella-bogo-bar{padding:8px 10px!important;margin-bottom:8px!important}' +
    '#zella-bogo-bar .zb-msg{font-size:13px!important;line-height:1.45!important}' +
    '#zella-bogo-bar .zb-msg br,#zella-bogo-bar .zb-sub,#zella-bogo-bar .zb-dots{display:none!important}' +
    '#zella-bogo-bar .zb-msg .zb-ok{display:block}' +
    '#zella-bogo-bar .zb-progress{margin:6px 0 4px!important;height:auto!important;padding:0!important}' +
    '#zella-bogo-bar .zb-progress .zb-track{height:6px!important}' +
    '#zella-bogo-bar .zb-next{font-size:12px!important;margin:0!important}' +
    '#zella-bogo-bar .zb-ship{font-size:12px!important;margin-top:4px!important}' +
    '#zella-bogo-bar .zb-ship .zb-track{height:4px!important;margin-top:3px!important}' +
    '.zb-tag:not(.zcap-t){display:none!important}.zcap-t>span{display:inline-block}' +
    '.zcap-pop{animation:zcapPop .5s ease 1}@keyframes zcapPop{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}' +
    '#zcap-e{display:block;margin:14px auto 0;width:max-content;padding:11px 26px;border-radius:12px;background:#14b8a6;color:#fff;font:800 15px Almarai,inherit;text-decoration:none}' +
    /* 2026-11-28 (owner «انشر»): with 2 items on a 737 px phone the second row was hidden under the totals. Compact: drop the struck
       «اجمالي المنتجات» row when #zella-totals repeats it, less padding, and no «مبروك!…» line in the bar (the row tag says it). */
    '[data-invoice="invoice"]:has(#zella-totals)>div:first-child{display:none!important}' +
    '#zella-totals .zt-row{margin:2px 0!important}' +
    '[data-cart="panel-inner"]>div:last-child{padding-top:10px!important;padding-bottom:10px!important}' +
    '[data-cart="panel-inner"] li.cart-item{padding-top:12px!important;padding-bottom:12px!important}' +
    '[data-cart="panel-inner"]>div:first-child{padding-top:14px!important}' +
    '#zella-bogo-bar .zb-msg .zb-ok{display:none!important}' +
    '.zb-tag-gift{display:inline-block;background:#dcfce7;color:#15803d;font-weight:800;font-size:12px;padding:2px 8px;border-radius:999px}' +
    '.zb-tag-mini{display:inline-block;background:#fff7ed;color:#c2410c;font-weight:700;font-size:11.5px;padding:2px 8px;border-radius:999px}' +
    /* 2026-12-13 mini gift line in the offer bar (bogo.js .zb-mini) */
    '#zella-bogo-bar .zb-mini{font-size:12px;font-weight:700;color:#c2410c;margin-top:4px;line-height:1.5}' +
    '#zella-bogo-bar .zb-mini-ok{color:#15803d}' +
    '#zella-bogo-bar .zb-mini-need{background:#fff7ed;border:1px dashed #fb923c;border-radius:10px;padding:5px 8px;color:#9a3412}' +
    '#zella-bogo-bar .zb-mini small{display:block;font-size:11px;font-weight:600;color:#78716c;margin-top:1px}' +
    '#zella-bogo-bar .zb-mini a{color:#f97316;text-decoration:underline;font-weight:800}' +
    '@media (prefers-reduced-motion:reduce){.zcap-pop{animation:none}}';
  document.head.appendChild(css);

  function cartLines() {
    return [].map.call(document.querySelectorAll('[data-cart="item"]'), function (li) {
      var a = li.querySelector('a[href*="/products/"]'), q = li.querySelector('[data-cart="item-quantity"]');
      return { li: li, slug: a ? decodeURIComponent(a.getAttribute('href').split('/products/')[1].split(/[?#]/)[0]) : '', qty: q ? parseInt(q.textContent, 10) || 0 : 0 };
    });
  }

  // bogo.js rewrites .zb-tag's innerHTML whenever it differs from its own, so we never edit it: its span is hidden
  // by CSS and our own copy sits right after it.
  function tags() {
    var lines = cartLines(), anyFree = false;
    lines.forEach(function (l) { if (l.li.querySelector('.zb-tag-free')) anyFree = true; });
    lines.forEach(function (l) {
      var tag = l.li.querySelector('.zb-tag'); if (!tag) return;
      var src = tag.firstElementChild; if (!src) return;
      var cls = src.className, t = src.textContent.replace(/[🎁🏷️]/gu, '').replace(/️/g, '').trim(), want;
      if (cls === 'zb-tag-free' && /عرض/.test(t)) want = t;
      else if (cls === 'zb-tag-free') { var m = t.match(/^(\d+) من (\d+) مجاناً$/); want = (m && m[1] === m[2] ? (m[1] === '2' ? 'الاتنين' : 'الـ' + m[1]) + ' مجاناً' : t) + ' 🎁'; }
      else if (cls === 'zb-tag-offer') want = t;
      else if (cls === 'zb-tag-half') want = t + ' 🏷️';
      else if (cls === 'zb-tag-gift' || cls === 'zb-tag-mini') want = t + ' 🎁';
      else want = t;
      var mine = tag.nextElementSibling && tag.nextElementSibling.classList.contains('zcap-t') ? tag.nextElementSibling : null;
      if (!mine) { mine = document.createElement('div'); mine.className = 'zb-tag zcap-t'; tag.insertAdjacentElement('afterend', mine); }
      var html = '<span class="' + cls + '">' + want + '</span>';
      if (mine.innerHTML !== html) {
        var pop = (cls === 'zb-tag-free' || cls === 'zb-tag-gift') && mine.dataset.c !== 'zb-tag-free' && !RM;
        mine.innerHTML = html; mine.dataset.c = cls;
        if (pop) mine.firstChild.classList.add('zcap-pop');
      }
    });
  }

  // 2026-12-04 (owner «احذف الشحن المجاني خالص»): no free shipping any more, so no shipping line in the offer bar.
  function shipText() {
    var bar = document.getElementById('zella-bogo-bar'); if (!bar) return;
    bar.querySelectorAll('.zb-ship').forEach(function (s) { if (s.style.display !== 'none') s.style.display = 'none'; });
  }

  function empty() {
    var p = document.querySelector('[data-cart="panel-inner"]') || document.body;
    var h = [].find.call(p.querySelectorAll('h1,h2,h3,p,div'), function (e) { return !e.children.length && /سلة المشتريات فارغة/.test(e.textContent); });
    if (!h || document.getElementById('zcap-e')) return;
    var a = document.createElement('a'); a.id = 'zcap-e'; a.href = '/'; a.textContent = 'تسوق دلوقتي';
    var host = h.parentElement.parentElement || h.parentElement;
    host.appendChild(a);
  }

  // 2026-12-01 (owner: «حل احترافي» for the 3rd piece cut under the fold): compact rows on phones (picture 72px, name 2 lines,
  // the «الاجمالي» line only when qty > 1, smaller steppers) + picture strip and a round arrow for pieces hidden below the fold (see below)
  var CC = document.createElement('style'); CC.id = 'zcap-compact';
  CC.textContent = '@media (max-width:767px){' +
    '[data-cart="item"]{padding-top:12px!important;padding-bottom:12px!important}' +
    '[data-cart="item-image-wrapper"]{width:72px!important;height:72px!important}' +
    '[data-cart="item-body"]{margin-inline-start:12px!important}' +
    '[data-cart="item-name"]{font-size:14px!important;line-height:1.35!important;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}' +
    '[data-cart="item-price"]{font-size:14px!important}' +
    '[data-cart="item"].zcap-q1 [data-cart="item-total-wrapper"]{display:none!important}' +
    '[data-cart="item-footer"]{gap:6px!important;margin-top:6px}' +
    '[data-cart="item-increase"],[data-cart="item-decrease"]{padding:3px!important}' +
    '[data-cart="item-increase"] svg,[data-cart="item-decrease"] svg{width:16px;height:16px}' +
    '[data-cart="item-quantity"]{width:32px!important}' +
    // owner picked ideas 2 + 3 of preview/cartmore-ideas.js: a strip of small pictures under the offer bar (free one green,
    // hidden ones with an orange dot, a tap scrolls to that piece) + a round arrow at the bottom edge while a piece is hidden
    '#zcap-st{display:flex;gap:8px;align-items:center;margin:10px 0 2px;overflow-x:auto;scrollbar-width:none}#zcap-st::-webkit-scrollbar{display:none}' +
    '#zcap-st .t{font:700 12px Almarai,sans-serif;color:#374151;white-space:nowrap;margin-inline-end:2px}' +
    '#zcap-st button{position:relative;flex:none;width:38px;height:38px;border-radius:10px;border:1.5px solid #e5e7eb;padding:0;overflow:hidden;background:#fff}' +
    '#zcap-st button img{width:100%;height:100%;object-fit:cover}#zcap-st button.fr{border-color:#16a34a}' +
    '#zcap-st button.hid{border-color:#14b8a6}#zcap-st button.fr,#zcap-st button.fr.hid{border-color:#16a34a;border-width:2px}#zcap-st button.hid:after{content:"";position:absolute;top:3px;left:3px;width:8px;height:8px;border-radius:50%;background:#f97316;box-shadow:0 0 0 2px #fff}' +
    '#zcap-ar{position:sticky;bottom:-14px;height:0;display:flex;justify-content:flex-end;padding-inline-end:2px;pointer-events:none;z-index:3}' +
    '#zcap-ar button{pointer-events:auto;transform:translateY(-22px);width:32px;height:32px;border-radius:50%;border:1.5px solid #99e2d9;background:#fff;color:#0d9488;box-shadow:0 6px 16px rgba(15,23,42,.18);display:flex;align-items:center;justify-content:center;transition:opacity .2s}' +
    '#zcap-ar button svg{width:17px;height:17px}#zcap-ar.off button{opacity:0;pointer-events:none}' +
    '#zcap-ar.bnc button{animation:zcapB 1s ease 2}@keyframes zcapB{0%,100%{transform:translateY(-22px)}50%{transform:translateY(-15px)}}' +
    '@media (prefers-reduced-motion:reduce){#zcap-ar.bnc button{animation:none}}' +
    '#zcap-st.off{display:none}}';
  document.head.appendChild(CC);
  function compact() {
    var items = document.querySelectorAll('[data-cart="item"]');
    [].forEach.call(items, function (li) {
      var q = li.querySelector('[data-cart="item-quantity"]'), one = q && +q.textContent.trim() === 1;
      li.classList.toggle('zcap-q1', !!one);
    });
    var list = document.querySelector('[data-cart="items-list"]'), sc = list && list.closest('.overflow-y-auto');
    var ar = document.getElementById('zcap-ar'), st = document.getElementById('zcap-st');
    if (!list || !sc || innerWidth > 767) { if (ar) ar.classList.add('off'); if (st) st.classList.add('off'); return; }
    var box = sc.getBoundingClientRect();
    // a piece counts as hidden when at least 40% of it is under the fold (a few px under it is still readable)
    var hidEls = [].filter.call(items, function (li) { var r = li.getBoundingClientRect(); return r.bottom - box.bottom > r.height * 0.4; });
    function flash(li) { if (li && li.animate) li.animate([{ background: '#e6f7f5' }, { background: 'rgba(230,247,245,0)' }], { duration: 900 }); }
    var clar = function (e) { var c = window.clarity; if (typeof c === 'function') c('event', e); };
    // round arrow at the bottom edge
    if (!ar) {
      ar = document.createElement('div'); ar.id = 'zcap-ar'; ar.className = 'bnc';
      ar.innerHTML = '<button type="button" aria-label="باقي المنتجات"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>';
      ar.firstChild.addEventListener('click', function () {
        var b = sc.getBoundingClientRect(), next = [].find.call(document.querySelectorAll('[data-cart="item"]'), function (li) { var r = li.getBoundingClientRect(); return r.bottom - b.bottom > r.height * 0.4; });
        if (next) { sc.scrollBy({ top: next.getBoundingClientRect().bottom - b.bottom + 16, behavior: 'smooth' }); flash(next); }
        clar('cart_more');
      });
    }
    if (ar.previousElementSibling !== list) list.insertAdjacentElement('afterend', ar);
    ar.classList.toggle('off', !hidEls.length);
    // strip of small pictures (2+ pieces)
    var bar = document.getElementById('zella-bogo-bar');
    if (!st) st = document.createElement('div'), st.id = 'zcap-st';
    // after the offer bar; without it, before the list box (the list itself has a negative top margin)
    if (bar) { if (st.previousElementSibling !== bar) bar.insertAdjacentElement('afterend', st); }
    else { var lb = list.parentElement; if (st.nextElementSibling !== lb) lb.insertAdjacentElement('beforebegin', st); }
    st.classList.toggle('off', items.length < 2);
    var n = [].reduce.call(items, function (s, li) { var q = li.querySelector('[data-cart="item-quantity"]'); return s + (q ? +q.textContent.trim() || 1 : 1); }, 0);
    var key = [].map.call(items, function (li) { var im = li.querySelector('img'), fr = /مجان/.test((li.querySelector('.zcap-t') || {}).textContent || ''); return (im ? im.src : '') + (fr ? 'f' : '') + (hidEls.indexOf(li) >= 0 ? 'h' : ''); }).join('|') + n;
    if (st.dataset.k !== key) {
      st.dataset.k = key;
      st.innerHTML = '<span class="t">' + (n === 1 ? 'قطعة واحدة' : n === 2 ? 'قطعتين' : n + ' قطع') + '</span>' + [].map.call(items, function (li, i) {
        var im = li.querySelector('img'), fr = /مجان/.test((li.querySelector('.zcap-t') || {}).textContent || '');
        return '<button type="button" data-i="' + i + '" class="' + (hidEls.indexOf(li) >= 0 ? 'hid' : '') + (fr ? ' fr' : '') + '"><img src="' + (im ? im.src : '') + '" alt=""></button>';
      }).join('');
    }
    if (!st.dataset.zb) {
      st.dataset.zb = '1';
      st.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-i]'); if (!b) return;
        var li = document.querySelectorAll('[data-cart="item"]')[+b.dataset.i]; if (!li) return;
        var r = li.getBoundingClientRect(), c = sc.getBoundingClientRect();
        sc.scrollBy({ top: r.top - c.top - 160, behavior: 'smooth' }); flash(li); clar('cart_strip');
      });
    }
  }
  document.addEventListener('scroll', function (e) { if (e.target && e.target.classList && e.target.classList.contains('overflow-y-auto')) compact(); }, true);

  // 2026-12-01 (owner rule: emoji at the END): in the offer bar a long line wrapped and the 🎁 went down alone to the start of
  // the next line. The space before an emoji becomes a no-break space, so the emoji stays with the word before it.
  function emojiGlue() {
    var bar = document.getElementById('zella-bogo-bar'); if (!bar) return;
    var w = document.createTreeWalker(bar, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) { var v = t.nodeValue, n = v.replace(/ (?=\p{Extended_Pictographic})/gu, ' '); if (n !== v) t.nodeValue = n; }
  }

  // 2026-12-04 (owner, 3 things only): (a) less white space between «سلة التسوق» and the offer bar, (b) a first totals row
  // «سعر N قطع ~~X~~» above bogo's «خصم العرض» when there is a discount, (c) «سلتك مستنياك» card on the first page of a
  // visit when the cart already holds pieces (sessionStorage zcap-ret, once per visit, 9 s, × closes, tap opens the cart).
  var GC = document.createElement('style'); GC.id = 'zcap-more';
  GC.textContent = '[data-cart="header"]{padding-bottom:6px!important;margin-bottom:0!important}[data-cart="items-section"]{margin-top:-14px!important}' +
    '#zcap-pr{display:flex;justify-content:space-between;direction:rtl;font:13px Almarai,sans-serif;color:#475569;padding:2px 0 4px}#zcap-pr s{color:#94a3b8}' +
    '#zcap-ret{position:fixed;left:12px;right:12px;top:112px;z-index:60;direction:rtl;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #fed7aa;border-radius:14px;padding:9px 10px;box-shadow:0 10px 30px rgba(15,23,42,.16);font-family:Almarai,sans-serif;cursor:pointer}' +
    '#zcap-ret .ic{flex:none;width:34px;height:34px;border-radius:50%;background:#fff7ed;display:flex;align-items:center;justify-content:center;font-size:18px}' +
    '#zcap-ret .tx{flex:1;min-width:0;font-size:13px;font-weight:800;color:#0f172a;line-height:1.45}#zcap-ret .tx b{color:#c2410c}#zcap-ret .tx small{display:block;font-size:11.5px;color:#64748b;font-weight:700}' +
    '#zcap-ret .go{flex:none;background:#0f172a;color:#fff;border-radius:10px;padding:7px 10px;font-size:12px;font-weight:800}' +
    '#zcap-ret .x{flex:none;border:0;background:none;color:#94a3b8;font-size:18px;padding:0 2px;cursor:pointer}' +
    '@media (prefers-reduced-motion:no-preference){#zcap-ret{animation:zcapIn .45s ease-out}@keyframes zcapIn{from{opacity:0;transform:translateY(-14px)}}}';
  document.head.appendChild(GC);
  function priceRow() {
    var zt = document.getElementById('zella-totals'), r = document.getElementById('zcap-pr');
    if (!zt || !zt.parentElement || getComputedStyle(zt).display === 'none') { if (r) r.remove(); return; }
    var full = 0, pcs = 0;
    document.querySelectorAll('[data-cart="item"]').forEach(function (li) {
      var q = +String((li.querySelector('[data-cart="item-quantity"]') || {}).textContent || 1).replace(/\D/g, '') || 1;
      full += (+String((li.querySelector('[data-cart="item-price"]') || {}).textContent || 0).replace(/[^\d.]/g, '') || 0) * q; pcs += q;
    });
    if (!full) { if (r) r.remove(); return; }
    var h = '<span>' + (pcs === 1 ? 'سعر القطعة' : pcs === 2 ? 'سعر القطعتين' : 'سعر ' + pcs + ' قطع') + '</span><s>' + Math.round(full).toLocaleString('en-US') + ' ج.م</s>';
    if (!r) { r = document.createElement('div'); r.id = 'zcap-pr'; }
    if (r.nextElementSibling !== zt) zt.parentElement.insertBefore(r, zt);
    if (r.innerHTML !== h) r.innerHTML = h;
  }
  function cartBtn() { return [].slice.call(document.querySelectorAll('header button')).filter(function (x) { return /items in cart/.test(x.innerText); })[0]; }
  var retDone = false;
  function ret() {
    retDone = true; return;   // 2026-12-22 owner «شيل 8»: the «سلتك مستنياك» card is off (shown 110 times in 7 days, opened 4)
    if (retDone || /^\/(checkout|thanks)/.test(location.pathname)) return;
    try { if (sessionStorage.getItem('zcap-ret') && !window.__zcapRetForce) { retDone = true; return; } } catch (e) { }
    var b = cartBtn(), m = b && b.innerText.match(/(\d+)/), n = m ? +m[1] : 0;
    if (!b || (!n && performance.now() < 5000)) return; /* the count can arrive a bit after the header */
    retDone = true; try { sessionStorage.setItem('zcap-ret', '1'); } catch (e) { }
    if (!n) return;
    /* the header number counts PRODUCTS; read the real number of pieces from the cart API */
    var g = {}; try { g = JSON.parse(localStorage.getItem('guest-id')).state || {}; } catch (e) { }
    if (!g.guestId) return;
    fetch('https://api.easy-orders.net/api/v1/cart-items/guest?guest_id=' + encodeURIComponent(g.guestId) + '&limit=100')
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var list = (j && (j.data || j)) || []; if (!list.length) return;
        /* (2026-12-08) count only rows whose product the store still shows: an old row of a hidden product stays in the
           cart API but not in the side cart (owner's phone: card said 3 pieces, cart showed 2) */
        var ids = list.map(function (x) { return x.product_id; }).filter(Boolean);
        function count(ok) { return list.reduce(function (a, x) { return a + (!ok || ok[x.product_id] ? (x.quantity || 0) : 0); }, 0); }
        function go(q) { if (!q || document.getElementById('zcap-ret') || document.querySelector('[data-cart="items-section"]')) return; showRet(q); }
        fetch('https://api.easy-orders.net/api/v1/products?filter=id||$in||' + ids.join(',') + '&limit=100')
          .then(function (r) { return r.ok ? r.json() : null; }).then(function (p) {
            var a = p && (p.data || p); if (!a || !a.length) return go(0);
            var ok = {}; a.forEach(function (x) { ok[x.id] = 1; }); go(count(ok));
          }).catch(function () { go(count(null)); });
      }).catch(function () { });
  }
  function showRet(q) {
    var t = q === 1 ? 'سلتك مستنياك: معاك برفيوم، <b>اختار التاني والـ 2 بـ 1,250 ج.م</b><small>أو 3 برفيوم بـ 1,650 ج.م ✨</small>' : q === 2 ? 'سلتك مستنياك: معاك 2 برفيوم، <b>اختار التالت والـ 3 بـ 1,650 ج.م</b><small>عرض العيلة ✨</small>' : 'سلتك مستنياك: معاك ' + q + ' قطع<small>كمّل طلبك، العرض محسوب ✓</small>';
    var d = document.createElement('div'); d.id = 'zcap-ret';
    d.innerHTML = '<span class="ic">🛍️</span><div class="tx">' + t + '</div><span class="go">افتح السلة</span><button type="button" class="x" aria-label="إغلاق">×</button>';
    d.addEventListener('click', function (e) { var x = e.target.closest('.x'); d.remove(); if (!x) { var cb = cartBtn(); if (cb) cb.click(); } try { if (window.clarity) window.clarity('event', x ? 'cart_return_close' : 'cart_return_open'); } catch (er) { } });
    document.body.appendChild(d);
    try { if (window.clarity) window.clarity('event', 'cart_return_show'); } catch (er) { }
    setTimeout(function () { if (d.parentElement) d.remove(); }, 9000);
  }

  function tick() { try { tags(); shipText(); empty(); compact(); emojiGlue(); priceRow(); ret(); } catch (e) {} }
  var q = false;
  new MutationObserver(function () { if (q) return; q = true; requestAnimationFrame(function () { q = false; tick(); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  tick();
})();
