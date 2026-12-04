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
      if (cls === 'zb-tag-free') { var m = t.match(/^(\d+) من (\d+) مجاناً$/); want = (m && m[1] === m[2] ? (m[1] === '2' ? 'الاتنين' : 'الـ' + m[1]) + ' مجاناً' : t) + ' 🎁'; }
      else if (cls === 'zb-tag-offer') want = anyFree ? 'في العرض ✓' : t + ' 🏷️';
      else if (cls === 'zb-tag-half') want = t + ' 🏷️';
      else want = t;
      var mine = tag.nextElementSibling && tag.nextElementSibling.classList.contains('zcap-t') ? tag.nextElementSibling : null;
      if (!mine) { mine = document.createElement('div'); mine.className = 'zb-tag zcap-t'; tag.insertAdjacentElement('afterend', mine); }
      var html = '<span class="' + cls + '">' + want + '</span>';
      if (mine.innerHTML !== html) {
        var pop = cls === 'zb-tag-free' && mine.dataset.c !== 'zb-tag-free' && !RM;
        mine.innerHTML = html; mine.dataset.c = cls;
        if (pop) mine.firstChild.classList.add('zcap-pop');
      }
    });
  }

  // 2026-12-04 (owner): free shipping from 6 Men/Women pieces (EasyOrders free-shipping discount, min quantity 6), not by amount.
  // Our own line in the offer bar; counts rows bogo.js marks as in the offer (a .zb-tag without .zb-tag-out).
  var SHIPN = 6;
  function shipText() {
    var bar = document.getElementById('zella-bogo-bar'); if (!bar) return;
    var n = 0;
    document.querySelectorAll('[data-cart="item"]').forEach(function (li) {
      if (!li.querySelector('.zb-tag') || li.querySelector('.zb-tag-out')) return;
      var q = li.querySelector('[data-cart="item-quantity"]'); n += q ? (+q.textContent.trim() || 1) : 1;
    });
    var left = SHIPN - n;
    var t = left <= 0 ? 'الشحن مجاني على طلبك 🚚' : 'فاضلك ' + (left === 1 ? 'برفيوم واحد' : left === 2 ? 'برفيومين' : left + ' برفيومز') + ' والشحن يبقى مجاني 🚚';
    var old = bar.querySelector('.zb-ship:not(#zcap-ship)'); if (old) old.style.display = 'none';
    var s = document.getElementById('zcap-ship');
    if (!s) { s = document.createElement('div'); s.id = 'zcap-ship'; s.className = 'zb-ship'; }
    if (s.parentElement !== bar) bar.appendChild(s);
    if (s.textContent !== t) s.textContent = t;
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
    '#zcap-ar{position:sticky;bottom:-14px;height:0;display:flex;justify-content:center;pointer-events:none;z-index:3}' +
    '#zcap-ar button{pointer-events:auto;transform:translateY(-46px);width:40px;height:40px;border-radius:50%;border:1.5px solid #99e2d9;background:#fff;color:#0d9488;box-shadow:0 6px 16px rgba(15,23,42,.18);display:flex;align-items:center;justify-content:center;transition:opacity .2s}' +
    '#zcap-ar button svg{width:20px;height:20px}#zcap-ar.off button{opacity:0;pointer-events:none}' +
    '#zcap-ar.bnc button{animation:zcapB 1s ease 2}@keyframes zcapB{0%,100%{transform:translateY(-46px)}50%{transform:translateY(-38px)}}' +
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

  function tick() { try { tags(); shipText(); empty(); compact(); emojiGlue(); } catch (e) {} }
  var q = false;
  new MutationObserver(function () { if (q) return; q = true; requestAnimationFrame(function () { q = false; tick(); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  tick();
})();
