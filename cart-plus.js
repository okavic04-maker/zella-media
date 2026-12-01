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

  function shipText() {
    var s = document.querySelector('#zella-bogo-bar .zb-ship');
    if (!s || !s.firstChild || s.firstChild.nodeType !== 3) return;
    var t = s.firstChild.nodeValue, n;
    if (/لقد حصلت على شحن مجاني/.test(t)) n = 'الشحن مجاني على طلبك 🚚';
    else { var m = t.match(/على بُعد\s*([\d,.]+)\s*ج\.م/); if (m) n = 'فاضلك ' + m[1].replace(/\.00$/, '') + ' ج.م والشحن يبقى مجاني 🚚'; }
    if (n && t !== n) s.firstChild.nodeValue = n;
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
  // the «الاجمالي» line only when qty > 1, smaller steppers) + a pill «↓ N منتجات كمان» while pieces are hidden below the fold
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
    '#zcap-more{position:sticky;bottom:-22px;z-index:3;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;margin-top:-58px;height:58px;padding-bottom:6px;background:linear-gradient(rgba(255,255,255,0),#fff 72%)}' +
    '#zcap-more button{pointer-events:auto;border:0;border-radius:999px;background:#0f766e;color:#fff;font:700 12px/1 Almarai,sans-serif;padding:8px 14px;box-shadow:0 4px 14px rgba(15,118,110,.35)}' +
    '#zcap-more.off{display:none}}';
  document.head.appendChild(CC);
  function compact() {
    var items = document.querySelectorAll('[data-cart="item"]');
    [].forEach.call(items, function (li) {
      var q = li.querySelector('[data-cart="item-quantity"]'), one = q && +q.textContent.trim() === 1;
      li.classList.toggle('zcap-q1', !!one);
    });
    var list = document.querySelector('[data-cart="items-list"]'), sc = list && list.closest('.overflow-y-auto');
    var pill = document.getElementById('zcap-more');
    if (!list || !sc || innerWidth > 767) { if (pill) pill.classList.add('off'); return; }
    if (!pill) {
      pill = document.createElement('div'); pill.id = 'zcap-more'; pill.innerHTML = '<button type="button"></button>';
      pill.firstChild.addEventListener('click', function () {
        var r = sc.getBoundingClientRect(), next = [].find.call(document.querySelectorAll('[data-cart="item"]'), function (li) { return li.getBoundingClientRect().bottom > r.bottom + 4; });
        if (next) sc.scrollBy({ top: next.getBoundingClientRect().bottom - r.bottom + 12, behavior: 'smooth' });
        var c = window.clarity; if (typeof c === 'function') c('event', 'cart_more');
      });
    }
    if (pill.parentElement !== list.parentElement || pill.previousElementSibling !== list) list.insertAdjacentElement('afterend', pill);
    // a piece counts as hidden when at least 40% of it is under the fold (a few px under it is still readable)
    var box = sc.getBoundingClientRect(), hid = [].filter.call(items, function (li) { var r = li.getBoundingClientRect(); return r.bottom - box.bottom > r.height * 0.4; }).length;
    pill.classList.toggle('off', !hid);
    if (hid) { var t = '↓ ' + (hid === 1 ? 'منتج كمان' : hid === 2 ? 'منتجين كمان' : hid + ' منتجات كمان'); if (pill.firstChild.textContent !== t) pill.firstChild.textContent = t; }
  }
  document.addEventListener('scroll', function (e) { if (e.target && e.target.classList && e.target.classList.contains('overflow-y-auto')) compact(); }, true);

  function tick() { try { tags(); shipText(); empty(); compact(); } catch (e) {} }
  var q = false;
  new MutationObserver(function () { if (q) return; q = true; requestAnimationFrame(function () { q = false; tick(); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  tick();
})();
