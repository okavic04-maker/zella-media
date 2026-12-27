/* Zella — clearer, shorter checkout (2026-11-21). Only on /checkout and /thanks.
   1) The theme summary above "إتمام الطلب" (items, products, shipping, total) opens by itself once, so the jump from the
      product price is never a surprise.
   2) Shorter page: the free-shipping bar is hidden on checkout (the side cart still shows it); the big
      coupon ("إضافة خصم" / coupon input) was hidden 2026-11-21, shown again 2026-11-28 (owner).
   3) "اختر وسيلة الدفع" (a title that looked like a button, dead clicks in Clarity) becomes a plain
      "طريقة الدفع" title + "مختارة تلقائياً ✓" under cash on delivery.
   4) Phone help while typing (bogo.js already converts Arabic digits and shows "✓ رقم صحيح"): spaces/+20 removed, a hint until the number
      is an Egyptian mobile (01x + 8 digits), then a green ✓. It never blocks the order button.
   5) Trust: adds "التوصيل خلال 2–3 أيام عمل" to the two lines checkout-bundles.js shows under "إتمام الطلب".
   6) First time the customer presses Back on checkout: a small sheet "عندك سؤال قبل ما تطلب؟" with a WhatsApp link
      and "كمّل طلبك". Shown once per visit, no timer, no pressure.
   8) Autofill: id + aria-label on name/phone/governorate/address (autocomplete tokens were already right).
   9) Every page: the free-shipping line number is rounded up ("250.00" -> "250").
   7) Thanks page: one line asking to keep the phone available for the confirmation call. */
(function () {
  if (window.__zellaCheckoutClear) return;
  window.__zellaCheckoutClear = 1;
  var PHONE = '6285659440745'; // same WhatsApp number as wa-help.js

  var css = document.createElement('style');
  css.textContent =
    '.zck-hide{display:none!important}' +
    '.zck-mbar.zck-mbar-hide{display:none!important}' +
    '@media(max-width:767px){' +
    '.zck-mbar>div{padding:10px 12px!important}' +
    '.zck-mbar .flex-1{gap:10px!important;align-items:center;min-width:0}' +
    '.zck-mbar .h-16.w-16{display:block!important;width:48px!important;height:48px!important;flex:none;border-radius:10px}' +
    '.zck-mbar img.h-16{display:block!important;width:48px!important;height:48px!important}' +
    '.zck-mbar p.font-bold{display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;white-space:normal;font-size:13px!important;line-height:1.25;max-width:none!important;direction:ltr;text-align:right;unicode-bidi:plaintext}' +
    '.zck-mbar .text-xl{font-size:16px!important}' +
    '.zck-mbar button{padding:11px 14px!important;font-size:14px!important;flex:none}' +
    '.zck-mbar .flex-col{min-width:0;flex:1}}' +
    '.zck-lbl{display:block;margin:0 4px 6px;font-size:14px;font-weight:400;color:#4b5563;text-align:right;direction:rtl}' +
    'body.zck-typing .checkout_button{position:static!important}' +
    '.zck-paytitle{background:transparent!important;padding:0!important;cursor:default!important;pointer-events:none}' +
    '.zck-paytitle svg{display:none}.zck-paytitle h3{font-size:18px!important}' +
    '#zck-pick{display:block;margin-top:4px;color:#0f766e;font-size:13px;font-weight:700}' +
    '.zck-coupon{border:0!important;background:none!important;box-shadow:none!important;padding:2px 0!important;' +
    'font-size:13px!important;color:#6b7280!important;text-decoration:underline!important;min-height:0!important}' +
    '.zck-coupon svg{display:none}' +
    '#zck-ph{display:block;margin:6px 4px 0;font-size:13px;color:#b45309}' +
    '#zck-ph.ok{color:#15803d}#zck-ph.w{color:#6b7280}' +
    '#zck-nh{display:block;margin:6px 4px 0;font-size:13px;color:#b45309}#zck-nh:empty{display:none}' +
    '.zck-gift:after{content:" 🎁"}' +
    // 2026-12-01 (owner «صلّح 1 و2»): phones: the theme's grey «ملخص طلبك» bar at the top repeated our «إجمالي طلبك» card -> hidden;
    // the 80 px sticky logo header -> 52 px and scrolls away; open summary shows one toggle only (no «عرض المنتجات» line)
    '@media (max-width:1023px){#checkout-order-summary{display:none!important}' +
    'header.sticky:has(>.checkout_header){position:static!important}' +
    '.checkout_header{padding-top:8px!important;padding-bottom:8px!important}' +
    '.checkout_header a>div,.checkout_header img{height:36px!important}' +
    'button.checkout_mobile_total_toggle[aria-expanded="true"] .zsm-d{display:none!important}}' +
    // 2026-11-27: while our hint («فاضل 6 أرقام» …) shows, the theme's own «يجب ان يحتوي علي الاقل علي 11 ارقام» is hidden (one message only)
    '#zck-ph:not(:empty)~p.text-red-600{display:none}' +
    '#zck-back{position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.45);display:flex;align-items:flex-end}' +
    '#zck-back>div{width:100%;background:#fff;border-radius:18px 18px 0 0;padding:20px 18px 24px;direction:rtl;text-align:center}' +
    '#zck-back h4{font-size:18px;font-weight:800;margin:0 0 6px;color:#0f172a}' +
    '#zck-back p{font-size:14px;color:#475569;margin:0 0 14px}' +
    '#zck-back a,#zck-back button{display:block;width:100%;padding:13px;border-radius:12px;font-size:15px;font-weight:800;margin-top:8px}' +
    '#zck-back a{background:#16a34a;color:#fff;text-decoration:none}' +
    '#zck-back button{background:#f97316;color:#fff;border:0}' +
    '#zck-back .zck-leave{background:none;color:#64748b;font-weight:500;font-size:13px}';
  document.head.appendChild(css);

  function leaf(re) {
    return [].find.call(document.querySelectorAll('h2,h3,p,span,div,button'), function (e) {
      return e.childElementCount === 0 && re.test(e.textContent.trim());
    });
  }
  function num(sel) {
    var el = document.querySelector(sel);
    if (!el) return null;
    var n = parseFloat((el.firstChild && el.firstChild.nodeValue || el.textContent).replace(/[^\d.]/g, ''));
    return isNaN(n) ? null : n;
  }
  function shipping() {
    var dts = document.querySelectorAll('dt');
    for (var i = 0; i < dts.length; i++) {
      if (dts[i].textContent.trim() !== 'تكلفة الشحن') continue;
      var dd = dts[i].nextElementSibling;
      if (!dd) continue;
      if (/مجان/.test(dd.textContent)) return 0;
      var n = parseFloat(dd.textContent.replace(/[^\d.]/g, ''));
      if (!isNaN(n)) return n;
    }
    return null;
  }

  // ---------- phone ----------
  var AR = '٠١٢٣٤٥٦٧٨٩', FA = '۰۱۲۳۴۵۶۷۸۹';
  function cleanPhone(v) {
    v = v.replace(/[٠-٩۰-۹]/g, function (d) { var i = AR.indexOf(d); return String(i < 0 ? FA.indexOf(d) : i); });
    v = v.replace(/[^\d+]/g, '');
    if (/^\+?20(1\d{9})$/.test(v)) v = '0' + v.replace(/^\+?20/, '');
    return v;
  }
  function setNative(inp, v) {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, v);
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function phoneHint(inp) {
    var v = inp.value, hint = document.getElementById('zck-ph');
    if (!hint) { hint = document.createElement('small'); hint.id = 'zck-ph'; inp.parentElement.insertAdjacentElement('afterend', hint); }
    if (!v) { hint.textContent = ''; hint.className = ''; return; }
    if (/^01[0125]\d{8}$/.test(v)) { hint.textContent = ''; hint.className = ''; } // bogo.js already shows "✓ رقم صحيح"
    else if (!/^0/.test(v)) { hint.textContent = 'الرقم لازم يبدأ بـ 01'; hint.className = ''; }
    else if (v.length < 11) { var left = 11 - v.length; hint.textContent = left === 1 ? 'فاضل رقم واحد' : left === 2 ? 'فاضل رقمين' : 'فاضل ' + left + ' أرقام'; hint.className = document.activeElement === inp && !inp.dataset.zckBad ? 'w' : ''; }
    else { hint.textContent = 'الرقم المصري 11 رقم بيبدأ بـ 010 أو 011 أو 012 أو 015'; hint.className = ''; }
  }
  // 2026-12-01: a name with digits (phone typed in the name field) got a ✓: no ✓, and a hint under the field
  function nameOk(v) { v = String(v || '').trim(); return v.length >= 3 && !/[0-9٠-٩]/.test(v); }
  function bindName() {
    var inp = document.getElementById('shipping-name');
    if (!inp || inp.dataset.zckn) return;
    inp.dataset.zckn = '1';
    function hint() {
      var h = document.getElementById('zck-nh'), w = inp.closest('.zckf-w') || inp.parentElement;
      if (!h) { h = document.createElement('small'); h.id = 'zck-nh'; w.insertAdjacentElement('afterend', h); }
      var t = /[0-9٠-٩]/.test(inp.value) ? 'اكتب اسمك بس، الرقم في الخانة اللي تحت' : '';
      if (h.textContent !== t) h.textContent = t;
    }
    inp.addEventListener('input', hint); inp.addEventListener('blur', hint); hint();
  }
  function bindPhone() {
    var inp = document.querySelector('input[name="phone"]');
    if (!inp || inp.dataset.zck) return;
    inp.dataset.zck = '1';
    inp.setAttribute('inputmode', 'numeric');
    ['focus', 'blur'].forEach(function (n) { inp.addEventListener(n, function () { setTimeout(function () { phoneHint(inp); }, 0); }); });
    inp.addEventListener('input', function () { delete inp.dataset.zckBad; }, true);
    inp.addEventListener('input', function () {
      var c = cleanPhone(inp.value);
      if (c !== inp.value) setNative(inp, c);
      phoneHint(inp);
    });
    inp.addEventListener('blur', function () { phoneHint(inp); });
  }

  // ---------- back button sheet ----------
  var trapped = false, shown = false;
  function seen() { try { return sessionStorage.getItem('zck-back') === '1'; } catch (e) { return shown; } }
  function trapBack() {
    return;   // 2026-12-22 owner: the Back sheet «عندك سؤال قبل ما تطلب؟» is off, Back leaves checkout at once
    if (trapped || seen()) return;
    trapped = true;
    history.pushState({ zck: 1 }, '', location.href);
    window.addEventListener('popstate', function onPop() {
      window.removeEventListener('popstate', onPop);
      if (!/^\/checkout/.test(location.pathname) || seen()) return;
      shown = true;
      try { sessionStorage.setItem('zck-back', '1'); } catch (e) {}
      history.pushState({ zck: 1 }, '', location.href); // stay on checkout while the sheet is open
      var s = document.createElement('div');
      s.id = 'zck-back';
      s.innerHTML = '<div><h4>عندك سؤال قبل ما تطلب؟</h4>' +
        '<p>كلمنا واتساب وهنرد عليك، أو نعملّك الطلب بنفسنا 💬</p>' +
        '<a target="_blank" rel="noopener" href="https://wa.me/' + PHONE + '?text=' +
        encodeURIComponent('السلام عليكم، عندي سؤال قبل ما أطلب') + '">كلمنا واتساب</a>' +
        '<button type="button" class="zck-stay">كمّل طلبك</button>' +
        '<button type="button" class="zck-leave">لا شكراً، ارجع</button></div>';
      document.body.appendChild(s);
      s.addEventListener('click', function (e) {
        if (e.target === s || e.target.closest('.zck-stay')) s.remove();
        else if (e.target.closest('.zck-leave')) { s.remove(); history.go(-2); }
      });
    });
  }

  var ZF_CSS = '.zckf-w{position:relative}.zck-lbl{display:none!important}' +
    '.zckf-w>input,.zckf-w>select{height:58px!important;padding-top:22px!important;padding-bottom:6px!important;padding-inline-start:58px!important;border-radius:16px!important;border:1.5px solid #e5e7eb!important;background-color:#f8fafb!important;font-size:15px!important;font-weight:700;transition:border-color .2s,box-shadow .2s,background-color .2s}' +
    '.zckf-w>input{padding-inline-end:42px!important;text-overflow:ellipsis}#shipping-address{font-size:14px!important}' +
    '.zckf-hasta>input{position:absolute!important;inset:0;opacity:0!important;pointer-events:none}' +
    '.zckf-ta{display:block;width:100%;text-align:start;height:58px;min-height:58px;resize:none;overflow:hidden;padding:24px 58px 8px 42px;border-radius:16px;border:1.5px solid #e5e7eb;background:#f8fafb;font:700 14px/1.45 Almarai,sans-serif;color:#111827;outline:none;transition:border-color .2s,box-shadow .2s,background-color .2s}' +
    '.zckf-ta::placeholder{font-weight:400;font-size:13px;color:#9aa3b2}' +
    '.zckf-ta:focus{background:#fff;border-color:#14b8a6;box-shadow:0 0 0 4px rgba(20,184,166,.13)}' +
    '.zckf-w.zckf-ok>.zckf-ta{border-color:#99e2d9}' +
    '.zckf-hasta>div.pointer-events-none{top:0;bottom:auto!important;height:58px}' +
    '.zckf-w>input::placeholder{font-weight:400;font-size:13px;color:#9aa3b2}' +
    '.zckf-w>input:focus,.zckf-w>select:focus{background-color:#fff!important;border-color:#14b8a6!important;box-shadow:0 0 0 4px rgba(20,184,166,.13)!important}' +
    '.zckf-l{position:absolute;top:8px;right:58px;font:700 11px/1 Almarai,sans-serif;color:#6b7280;pointer-events:none;transition:color .2s}' +
    '.zckf-w:focus-within .zckf-l{color:#0d9488}' +
    '.zckf-w>div.pointer-events-none{right:10px!important;padding:0!important}' +
    '.zckf-w>div.pointer-events-none>svg{box-sizing:content-box;width:18px;height:18px;padding:9px;border-radius:50%;background:#e6f7f5;color:#14b8a6;transition:background .25s,color .25s,transform .25s}' +
    '.zckf-w.zckf-ok>div.pointer-events-none>svg{background:#14b8a6;color:#fff;transform:scale(1.05)}' +
    '.zckf-w.zckf-ok>div.pointer-events-none>svg *{stroke:#fff}' +
    '.zckf-w.zckf-ok>input,.zckf-w.zckf-ok>select{border-color:#99e2d9!important}' +
    '.zckf-w{margin-top:10px!important}' +
    '.checkout_mobile_bottom_summary{background:#fff;border:1.5px solid #e5e7eb;border-radius:16px;padding:10px 12px!important;margin-top:16px!important}' +
    '#checkout-mobile-add-discount-button{border:0!important;background:none!important;padding:2px 0!important;font-size:12px!important;color:#0d9488!important;text-decoration:underline;text-underline-offset:3px}' +
    '#checkout-mobile-add-discount-button svg{width:13px;height:13px}' +
    'button.checkout_mobile_total_toggle>span:last-child>*:not(:first-child){font-size:11px!important;white-space:nowrap}' +
    '.zckt-free{color:#0d9488;font-weight:700}' +
    '.zckt-save{display:inline-block;margin-top:4px;padding:2px 8px;border-radius:10px;background:#fff1e6;color:#ea580c;font-size:11px;font-weight:700}' +
    '.zc-trust{display:flex!important;flex-wrap:nowrap!important;justify-content:center!important;gap:0!important;margin-top:8px!important;padding:0!important}' +
    '.zc-trust>span{display:inline-flex!important;align-items:center;margin:0!important;padding:0 8px!important;background:none!important;font-size:11.5px!important;font-weight:700;line-height:1.3!important;white-space:nowrap;color:#0f766e!important}' +
    '.zc-trust>span+span{border-right:1px solid #cbd5e1}';
  // (2026-11-30, owner) coupon below the total row, bigger picture + product name in the closed summary, turquoise order button with an orange arrow
  ZF_CSS += '.checkout_mobile_bottom_summary{display:flex!important;flex-direction:column}.checkout_mobile_bottom_summary>div.flex.justify-end{order:2;justify-content:flex-start!important;border-top:1px dashed #e5e7eb;padding-top:8px;margin-top:6px}.checkout_mobile_bottom_summary>div.mt-4{order:3}' +
    '.zsm-n{display:flex;align-items:baseline;gap:4px;font-size:12.5px;font-weight:700;color:#0f172a;max-width:170px;margin-top:2px;white-space:nowrap}.zsm-t{min-width:0;overflow:hidden;text-overflow:ellipsis}.zsm-m{flex:none;color:#0d9488;font-size:11.5px}.zsm-m:empty{display:none}' +
    '.checkout_button button.checkout_buy_now{background:linear-gradient(135deg,#14b8a6,#0d9488)!important;border-radius:16px!important;height:54px;box-shadow:0 6px 16px rgba(13,148,136,.35);font-size:16px!important;font-weight:800!important}' +
    '.checkout_button button.checkout_buy_now:before{content:"←";order:9;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#f97316;color:#fff;font-size:15px;margin-inline-start:8px;font-weight:800}';
  ZF_CSS += '.checkout_button .zc-trust{display:none!important}';   // (2026-11-30, owner «شيل دي») no trust line under the order button
  ZF_CSS += '.zck-dhide{display:none!important}li.checkout_cart_item p:has(>.zck-dsave){flex-wrap:wrap}.zck-dsave{flex-basis:100%;color:#ea580c;font-weight:700;margin-top:2px;white-space:nowrap}';
  // (2026-11-30, owner: «الجزء دا محتاج تطوير») closed summary row v2 = stacked pictures + count badge, «إجمالي طلبك»,
  // «قطعتين · شحن مجاني», total + orange «وفّرت X ج.م» pill, and a clear «عرض المنتجات ⌄» line (no truncated product name)
  ZF_CSS += 'button.checkout_mobile_total_toggle{flex-wrap:wrap!important;row-gap:8px}button.checkout_mobile_total_toggle .zsm-n{display:none!important}' +
    'button.checkout_mobile_total_toggle>span:first-child{gap:12px!important}button.checkout_mobile_total_toggle>span:first-child>span.relative{width:68px!important;height:56px!important}' +
    'button.checkout_mobile_total_toggle>span:first-child>span.relative>span:not(.zsm-c){width:52px!important;height:52px!important;border-radius:12px!important}' +
    '.zsm-c{position:absolute;bottom:-4px;right:-2px;z-index:40;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#0f172a;color:#fff;font:800 11px/20px Almarai,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff}' +
    'button.checkout_mobile_total_toggle>span:first-child>span.min-w-0>span:first-child{font-size:0!important}button.checkout_mobile_total_toggle>span:first-child>span.min-w-0>span:first-child:after{content:"إجمالي طلبك";font-size:15px;font-weight:800;color:#0f172a}' +
    'button.checkout_mobile_total_toggle>span.flex-col svg{display:none!important}' +
    'button.checkout_mobile_total_toggle [data-invoice=checkout-mobile-total-savings]{margin-top:4px;padding:2px 8px;border-radius:10px;background:#fff1e6;color:#ea580c!important;font-size:0!important;font-weight:800!important}' +
    'button.checkout_mobile_total_toggle [data-invoice=checkout-mobile-total-savings]>*{display:none!important}button.checkout_mobile_total_toggle [data-invoice=checkout-mobile-total-savings][data-zs]:after{content:attr(data-zn);font-size:11px}button.checkout_mobile_total_toggle [data-invoice=checkout-mobile-total-savings][data-zs]:not([data-zn]){display:none!important}' +
    '.zsm-d{flex-basis:100%;display:flex;align-items:center;justify-content:center;gap:6px;border-top:1px dashed #e5e7eb;padding-top:8px;font-size:12px;font-weight:700;color:#0d9488}' +
    '.zsm-d i{font-style:normal;display:inline-block;transition:transform .2s}button.checkout_mobile_total_toggle[aria-expanded=true] .zsm-d i{transform:rotate(180deg)}';
  var ZF = [['shipping-name', 'اسمك بالكامل'], ['shipping-tel', 'رقم الموبايل'], ['shipping-region', 'المحافظة'], ['shipping-address', 'العنوان']];
  // the theme gives the address field no icon: a house (the pin is already on the governorate, like most Egyptian stores)
  var ZF_HOUSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>';
  function zNum(x) { return +String(x || '').replace(/[^\d.]/g, '') || 0; }
  // 2026-12-07 (owner): on /checkout the theme shows the total BEFORE the offer discount (2430) and «شحن مجاني» for a moment, and only
  // after its POST coupons/validate answers it writes the real total (1680). html.zck-tw hides the total + the count/shipping line until
  // that answer (+150 ms), 5 s max; set again on an in-site move to /checkout.
  var zTw = { t: 0, path: '' };
  function zTwOn() { document.documentElement.classList.add('zck-tw'); clearTimeout(zTw.t); zTw.t = setTimeout(zTwOff, 5000); }
  function zTwOff() { clearTimeout(zTw.t); document.documentElement.classList.remove('zck-tw'); }
  function zTwDone(u) { if (/\/coupons\/validate/.test(u || '')) { clearTimeout(zTw.t); zTw.t = setTimeout(zTwOff, 150); } }
  (function () {
    var st = document.createElement('style'); st.id = 'zck-tw-css';
    st.textContent = 'html.zck-tw button.checkout_mobile_total_toggle>span.shrink-0,html.zck-tw button.checkout_mobile_total_toggle .text-xs.text-gray-500,html.zck-tw .checkout_order_summary_toggle>span.shrink-0{visibility:hidden}';
    (document.head || document.documentElement).appendChild(st);
    var xo = XMLHttpRequest.prototype.open; XMLHttpRequest.prototype.open = function (m, u) { this.addEventListener('loadend', function () { zTwDone(String(u)); }); return xo.apply(this, arguments); };
    if (window.fetch) { var fo = window.fetch; window.fetch = function (i) { var u = typeof i === 'string' ? i : i && i.url; var r = fo.apply(this, arguments); r.then(function () { zTwDone(u); }, function () { zTwDone(u); }); return r; }; }
    function chk() { var p = location.pathname, on = /^\/checkout/.test(p); if (on && zTw.path !== p) zTwOn(); if (!on) zTwOff(); zTw.path = on ? p : ''; }
    chk(); setInterval(chk, 100);
    // in-site move (the buy sheet sends to /checkout with the router): start the wait at the URL change itself, before the theme draws
    ['pushState', 'replaceState'].forEach(function (k) { var o = history[k]; history[k] = function () { var r = o.apply(this, arguments); chk(); return r; }; });
    window.addEventListener('popstate', chk);
  })();
  function zOk() {
    ZF.forEach(function (f) {
      var i = document.getElementById(f[0]); if (!i || !i.parentElement.classList.contains('zckf-w')) return;
      var v = (i.value || '').trim();
      var ok = f[0] === 'shipping-tel' ? /^01\d{9}$/.test(cleanPhone(v)) : f[0] === 'shipping-name' ? nameOk(v) : f[0] === 'shipping-address' ? v.length >= 6 : !!v;
      i.parentElement.classList.toggle('zckf-ok', ok);
    });
  }
  // address: the theme field is one line, a long address ran out of sight. A textarea that grows (1-3 lines)
  // sits on top and writes into the theme input (native setter + input event), so React / validation stay the same.
  function zAddr() {
    var i = document.getElementById('shipping-address'); if (!i) return;
    var w = i.parentElement, ta = w.querySelector('textarea.zckf-ta');
    if (!ta) {
      ta = document.createElement('textarea'); ta.className = 'zckf-ta'; ta.rows = 1; ta.placeholder = i.placeholder;
      ta.setAttribute('aria-label', 'العنوان'); ta.setAttribute('dir', 'auto'); ta.setAttribute('enterkeyhint', 'done');
      w.classList.add('zckf-hasta'); w.insertBefore(ta, i.nextSibling);
      var fit = function () { ta.style.height = 'auto'; ta.style.height = Math.max(58, Math.min(ta.scrollHeight + 2, 104)) + 'px'; };
      ta.addEventListener('input', function () { setNative(i, ta.value); fit(); });
      ta.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ta.blur(); } });   // Enter = done, no new line
      ta.addEventListener('blur', function () { i.dispatchEvent(new Event('blur', { bubbles: true })); i.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); });
      i.addEventListener('input', function () { if (ta.value !== i.value) { ta.value = i.value; fit(); } });   // autofill
      i.addEventListener('focus', function () { ta.focus(); });
      ta._fit = fit;
    }
    if (ta.value !== i.value && document.activeElement !== ta) { ta.value = i.value; ta._fit(); }
  }
  function zForm() {
    if (!document.getElementById('zckf-css')) {
      var s = document.createElement('style'); s.id = 'zckf-css'; s.textContent = ZF_CSS; document.head.appendChild(s);
      document.addEventListener('input', zOk, true); document.addEventListener('change', zOk, true);
    }
    ZF.forEach(function (f) {
      var i = document.getElementById(f[0]); if (!i) return;
      var w = i.parentElement; if (!w.classList.contains('relative')) return;
      w.classList.add('zckf-w');
      if (!w.querySelector('div.pointer-events-none')) { var ic = document.createElement('div'); ic.className = 'pointer-events-none absolute inset-y-0 flex items-center'; ic.innerHTML = ZF_HOUSE; w.appendChild(ic); }
      if (!w.querySelector('.zckf-l')) { var l = document.createElement('span'); l.className = 'zckf-l'; l.textContent = f[1]; w.appendChild(l); }
    });
    zAddr();
    zOk();
    // total row: pieces + shipping (+ savings)
    var tg = document.querySelector('button.checkout_mobile_total_toggle'), ship = null, save = 0, total = 0;
    [].forEach.call(document.querySelectorAll('dt'), function (d) {
      var t = d.textContent.trim(), v = d.nextElementSibling ? d.nextElementSibling.textContent : '';
      if (/الشحن/.test(t)) ship = /مجان/.test(v) ? 0 : zNum(v);
      if (/خصم|وفر/.test(t)) save = Math.max(save, zNum(v));
      if (/^الاجمالي$/.test(t)) total = zNum(v);
    });
    // EasyOrders writes the offer discount inside each item row «(-ج.م800)», not as a summary line
    var rows = document.querySelectorAll('#checkout-mobile-order-summary-content li.checkout_cart_item'), rs = 0;
    [].forEach.call(rows, function (li) { (li.textContent.match(/\(-[^)]*?\)/g) || []).forEach(function (m) { rs += +m.replace(/[^\d]/g, '') || 0; }); });
    save = Math.max(save, rs);
    var cnt = tg && tg.querySelector('.text-xs.text-gray-500');
    if (cnt) {
      if (!cnt.dataset.zh || cnt.innerHTML !== cnt.dataset.zh) cnt.dataset.zq = zNum(cnt.textContent) || cnt.dataset.zq || 1;
      // pieces = the qty badges of the item rows (owner saw «قطعتين» with 3 pieces: our text replaced React's node, so its later count never showed)
      var qs = 0; [].forEach.call(rows, function (li) { var b = li.querySelector('a>span.absolute'); qs += b ? (zNum(b.textContent) || 1) : 1; });
      var q = qs || +cnt.dataset.zq;
      var pcs = q === 1 ? 'قطعة واحدة' : q === 2 ? 'قطعتين' : q + ' قطع';
      var sh = ship === 0 ? '<span class="zckt-free">شحن مجاني</span>' : ship ? 'الشحن ' + ship + ' ج.م' : '';
      var h = pcs + (sh ? ' · ' + sh : '');   // savings: checkout-bundles.js already shows «وفّرت مع العرض» under the price
      if (cnt.innerHTML !== h) cnt.innerHTML = h;
      cnt.dataset.zh = cnt.innerHTML;
    }
    // item rows (owner 2026-11-30): the theme's «(-ج.م375)» showed as «(375 ج.م -)» in RTL -> our «وفّرت 375 ج.م»;
    // Latin names cut at the end, not the start («...age Eau de Parfum»)
    [].forEach.call(document.querySelectorAll('li.checkout_cart_item'), function (li) {
      var nmP = li.querySelector('p.truncate'); if (nmP && !nmP.dir && /^[A-Za-z0-9]/.test(nmP.textContent.trim())) { nmP.dir = 'ltr'; nmP.style.textAlign = 'right'; }
      [].forEach.call(li.querySelectorAll('span[dir="ltr"]'), function (sp) {
        if (!/^\(-/.test(sp.textContent.trim())) return;
        sp.classList.add('zck-dhide');
        var v = +sp.textContent.replace(/[^\d]/g, '') || 0, own = sp.parentNode.querySelector('.zck-dsave'), tx = 'وفّرت ' + v + ' ج.م';
        if (!own) { own = document.createElement('span'); own.className = 'zck-dsave'; sp.parentNode.insertBefore(own, sp); }
        if (own.textContent !== tx) own.textContent = tx;
      });
    });
    if (tg) {
      var cntN = 0; [].forEach.call(document.querySelectorAll('#checkout-mobile-order-summary-content li.checkout_cart_item'), function (li) { var b = li.querySelector('a>span.absolute'); cntN += b ? (zNum(b.textContent) || 1) : 1; });   // 2026-12-22: pieces (qty badges), was the number of products (2 of one perfume showed «1»)
      var stk = tg.querySelector('span.relative'), cb = stk && stk.querySelector('.zsm-c');
      if (stk && cntN) { if (!cb) { cb = document.createElement('span'); cb.className = 'zsm-c'; stk.appendChild(cb); } if (cb.textContent !== String(cntN)) cb.textContent = cntN; }
      var svd = tg.querySelector('[data-invoice=checkout-mobile-total-savings]'); if (svd) { var sn = 'وفّرت ' + (svd.textContent.replace(/[^\d]/g, '') || 0) + ' ج.م'; if (svd.dataset.zs !== sn) svd.dataset.zs = sn; var zn = window.__zOfferName ? window.__zOfferName + ' ✓' : ''; if (zn) { if (svd.dataset.zn !== zn) svd.dataset.zn = zn; } else if (svd.dataset.zn) delete svd.dataset.zn; }
      if (!tg.querySelector('.zsm-d')) { var dl2 = document.createElement('span'); dl2.className = 'zsm-d'; dl2.innerHTML = 'عرض المنتجات <i>⌄</i>'; tg.appendChild(dl2); }
    }
    // product name in the closed summary row («+ N كمان» when more items)
    var col = tg && tg.querySelector('span.min-w-0.text-start'), lis = document.querySelectorAll('#checkout-mobile-order-summary-content li.checkout_cart_item');
    var nm0 = lis[0] && lis[0].querySelector('p.truncate');
    if (col && nm0) {
      var ne = col.querySelector('.zsm-n'), more = lis.length > 1 ? '+ ' + (lis.length - 1) + ' كمان' : '';
      if (ne && !ne.querySelector('.zsm-t')) { ne.remove(); ne = null; }
      if (!ne) { ne = document.createElement('span'); ne.className = 'zsm-n'; ne.innerHTML = '<span class="zsm-t" dir="ltr"></span><span class="zsm-m"></span>'; col.insertBefore(ne, col.children[1] || null); }
      var t1 = ne.firstChild, t2 = ne.lastChild, nm = nm0.textContent.trim();   // the count never gets cut by the ellipsis
      if (t1.textContent !== nm) t1.textContent = nm; if (t2.textContent !== more) t2.textContent = more;
    }
    // total on the order button
    var b = [].find.call(document.querySelectorAll('.checkout_button button'), function (x) { return /إتمام الطلب/.test(x.textContent); });
    // shown by CSS ::after so the button text stays exactly «إتمام الطلب» (bogo.js / checkout-plus.js look for it)
    if (b && b.dataset.zamt) delete b.dataset.zamt;   // (2026-11-30, owner) button says «إتمام الطلب» only
    // trust pills
    var M = [['مش هتدفع', 'الدفع عند الاستلام ✓'], ['استبدال', 'استبدال 48 ساعة ✓'], ['التوصيل', 'توصيل 2–3 أيام ✓']];
    [].forEach.call(document.querySelectorAll('.zc-trust>span'), function (sp) {
      M.forEach(function (m) { if (sp.textContent.indexOf(m[0]) === 0 && sp.textContent !== m[1]) sp.textContent = m[1]; });
    });
  }

  function checkout() {
    // 1) total: open the theme's own summary above the order button once (items, products, shipping, total),
    //    instead of our own box (owner, 2026-11-21). If the customer closes it, it stays closed.
    //    (2026-11-30 owner: no more auto-open, the summary stays closed like the theme's default)

    // 2) shorter page: free-shipping bar off, coupon as a small link
    //    (2026-11-28: also the theme's «مبروك! لقد حصلت على شحن مجاني!» box, more common since free shipping is 1500)
    [].forEach.call(document.querySelectorAll('span'), function (sp) {
      if (sp.childElementCount > 2 || !/الشحن المجاني|شحن مجاني/.test(sp.textContent)) return;
      var w = sp.parentElement && sp.parentElement.parentElement;
      if (w && w.querySelector('[style*="width"]') && !w.classList.contains('zck-hide')) w.classList.add('zck-hide');
    });
    // coupon: shown again (owner 2026-11-28 wants customers to enter discount codes; it was hidden since 2026-11-21)
    [].forEach.call(document.querySelectorAll('.zck-hide'), function (e) {
      if (/إضافة خصم/.test(e.textContent) || e.querySelector('input[name$="coupon-input"]')) e.classList.remove('zck-hide');
    });

    // 3) payment title
    [].forEach.call(document.querySelectorAll('h3'), function (h) {
      if (h.textContent.replace(/\s+/g, ' ').trim() !== 'اختر وسيلة الدفع') return;
      h.parentElement.classList.add('zck-paytitle');
      var spans = h.querySelectorAll('span');
      if (spans.length === 2) spans[0].textContent = 'طريقة';
    });
    var cod = leaf(/^ادفع عند استلام طلبك$/);
    if (cod && !document.getElementById('zck-pick')) {
      var pk = document.createElement('span'); pk.id = 'zck-pick'; pk.textContent = 'مختارة تلقائياً ✓';
      cod.parentNode.appendChild(pk);
    }
    // only one way to pay (cash on delivery): hide the whole payment block, like rifq-essentials (owner, 2026-11-21).
    // If a second payment method is ever added, the block shows again by itself.
    var pc = document.querySelector('.payments_container');
    if (pc && pc.parentElement) {
      var one = pc.children.length === 1 && cod;
      pc.parentElement.classList.toggle('zck-hide', !!one);
    }

    // 3b) a label above each field (the placeholder disappears once the customer types)
    [['full_name', 'اسمك بالكامل', 'shipping-name', 'برجاء كتابة اسمك بالكامل..'], ['phone', 'رقم الموبايل', 'shipping-tel', 'برجاء كتابة رقم موبايلك'],
      ['government', 'المحافظة', 'shipping-region', ''], ['address', 'العنوان بالتفصيل', 'shipping-address', 'اكتب عنوانك بالتفصيل']]
      .forEach(function (f) {
        var el = document.querySelector('[name="' + f[0] + '"]');
        if (!el) return;
        if (!el.id) el.id = f[2];
        if (f[3] && el.getAttribute('placeholder') !== f[3]) el.setAttribute('placeholder', f[3]);
        var box = el.closest('div.relative') || el.parentElement;
        if (box.previousElementSibling && box.previousElementSibling.classList.contains('zck-lbl')) return;
        var lb = document.createElement('label');
        lb.className = 'zck-lbl';
        if (el.id) lb.htmlFor = el.id;
        lb.textContent = f[1];
        box.parentNode.insertBefore(lb, box);
      });

    // 4) phone
    bindPhone(); bindName();

    // 5) trust lines under the order button: checkout-bundles.js already writes .zc-trust (cash on delivery +
    //    exchange); add the delivery time as a third line in the same style.
    var zt = document.querySelector('.checkout_button .zc-trust');
    if (zt && !zt.querySelector('.zck-del')) {
      var dl = document.createElement('span'); dl.className = 'zck-del'; dl.textContent = 'التوصيل خلال 2–3 أيام عمل 🚚';
      zt.appendChild(dl);
    }

    // 5b) (2026-11-30, owner) fields look: name inside the field at the top, icon in a round chip that turns
    //     turquoise when the field is right; total row says pieces + shipping (+ savings); total on the order
    //     button; trust lines = one row of 3 small pills.
    zForm();

    // 6) back button sheet
    trapBack();

    // 8) autofill hints: the theme fields already have the right autocomplete tokens; give them an id and a
    //    label name too, so phone/browser autofill recognises them more reliably. Nothing visible changes.
    [['full_name', 'shipping-name', 'الاسم بالكامل'], ['phone', 'shipping-tel', 'رقم الموبايل'],
      ['government', 'shipping-region', 'المحافظة'], ['address', 'shipping-address', 'العنوان بالتفصيل']]
      .forEach(function (f) {
        var el = document.querySelector('[name="' + f[0] + '"]');
        if (!el || el.dataset.zckAf) return;
        el.dataset.zckAf = '1';
        if (!el.id) el.id = f[1];
        if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', f[2]);
      });

    // 7) keyboard: while a field is focused the sticky order bar (≈124px) covered the field being typed on small
    //    phones (tested 360px wide with ~350px left above the keyboard). Unstick it while typing and keep the field
    //    in view; it sticks again when the keyboard closes.
    var form = document.querySelector('.checkout_form');
    if (form && !form.dataset.zck) {
      form.dataset.zck = '1';
      form.addEventListener('focusin', function (e) {
        if (!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        document.body.classList.add('zck-typing');
        setTimeout(function () { try { e.target.scrollIntoView({ block: 'center' }); } catch (er) {} }, 300);
      });
      form.addEventListener('focusout', function () {
        setTimeout(function () {
          var a = document.activeElement;
          if (!a || !form.contains(a) || !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) document.body.classList.remove('zck-typing');
        }, 150);
      });
      // 2026-12-01: the phone's Back key closes the keyboard but the field keeps focus, so the order button stayed unstuck
      // until a scroll. The visual viewport grows back when the keyboard closes: blur the field then (only after the keyboard
      // was really seen open, so a URL-bar resize right after the focus does nothing).
      var vv = window.visualViewport;
      if (vv) {
        var maxH = vv.height, kb = 0, seeT;
        vv.addEventListener('resize', function () {
          if (vv.height > maxH) maxH = vv.height;
          if (!document.body.classList.contains('zck-typing')) { kb = 0; return; }
          if (vv.height < maxH - 150) {
            kb = 1; clearTimeout(seeT);
            seeT = setTimeout(function () {
              var a = document.activeElement; if (!a || !form.contains(a) || !/^(INPUT|TEXTAREA)$/.test(a.tagName)) return;
              var r = a.getBoundingClientRect(), b = vv.offsetTop + vv.height;
              if (r.bottom > b - 26) window.scrollBy(0, r.bottom - b + 40);
              else if (r.top < vv.offsetTop + 4) window.scrollBy(0, r.top - vv.offsetTop - 60);
            }, 180);
            return;
          }
          if (kb && vv.height > maxH - 80) {
            kb = 0; var a = document.activeElement;
            if (a && form.contains(a) && /^(INPUT|TEXTAREA)$/.test(a.tagName)) a.blur();
            document.body.classList.remove('zck-typing');
          }
        });
      }
    }
  }

  function thanks() {
    // (2026-11-30, owner) theme text: fixed thank-you line, the «خدمة العملاء سوف تتواصل…» line hidden (the journey card says
    // «هتوصلك رسالة واتساب نأكد بيها الطلب»), «الذهاب للرئيسية» in the turquoise look of the order button
    if (!document.getElementById('zck-thx-css')) {
      var tc = document.createElement('style'); tc.id = 'zck-thx-css';
      tc.textContent = '.zck-thx-hide{display:none!important}a.zck-home{background:linear-gradient(135deg,#14b8a6,#0d9488)!important;border-radius:16px!important;padding:12px 28px!important;font-weight:800!important;box-shadow:0 6px 16px rgba(13,148,136,.3)!important}';
      document.head.appendChild(tc);
    }
    [].forEach.call(document.querySelectorAll('p'), function (x) {
      var t = x.textContent;
      if (/شكرا جدا لأختيارك/.test(t)) { var st = x.querySelector('strong') || x; if (st.textContent !== 'شكراً إنك اخترت زيلا ستور') st.textContent = 'شكراً إنك اخترت زيلا ستور'; }
      if (/خدمة العملاء سوف تتواصل/.test(t)) x.classList.add('zck-thx-hide');
    });
    var hb = [].find.call(document.querySelectorAll('a'), function (x) { return x.textContent.trim() === 'الذهاب للرئيسية'; });
    if (hb) hb.classList.add('zck-home');
    // 2026-12-03 (owner «نضف»): the line «خلّي موبايلك متاح…» (#zck-thx) is gone, motion-plus's journey card says it
  }

  // every page: "أنت على بُعد 250.00 ج.م ..." -> "250" (the theme prints decimals; React keeps the number in its own text node)
  function roundShip() {
    [].forEach.call(document.querySelectorAll('span'), function (sp) {
      if (sp.childElementCount > 2 || !/الشحن المجاني/.test(sp.textContent)) return;
      [].forEach.call(sp.childNodes, function (tn) {
        if (tn.nodeType !== 3) return;
        var v = tn.nodeValue.replace(/(\d[\d,]*)\.\d+/g, function (m, a) { return String(Math.ceil(parseFloat(m.replace(/,/g, '')))); });
        if (v !== tn.nodeValue) tn.nodeValue = v;
      });
      // theme text «🚚 أنت على بُعد … من الشحن المجاني! 🚚»: one truck, at the end (owner's emoji rule, 2026-11-27)
      var t = sp.textContent.trim();
      if (/^🚚/.test(t) && /🚚$/.test(t)) {
        var w = document.createTreeWalker(sp, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) { if (/\S/.test(n.nodeValue)) { if (/^\s*🚚/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/^\s*🚚\s*/, ''); break; } }
      }
    });
  }

  // product pages: EasyOrders' own moving buy bar (section.fixed.inset-x-5 > div.bottom-0.w-full) becomes an
  // add-to-cart bar (owner, 2026-11-21): its button says "أضف للسلة" and clicks the page's own add-to-cart button
  // instead of going to checkout. Needs the Header line that hid this bar to be removed.
  function pageAdd() {
    return [].find.call(document.querySelectorAll('.mt-5.flex.flex-col button'), function (b) {
      return b.textContent.trim() === 'أضف للسلة' && b.offsetParent;
    });
  }
  var mbObs = null, mbWatched = null;
  function movingBar() {
    if (!/^\/products\//.test(location.pathname)) { var f0 = document.querySelector('footer'); if (f0 && f0.style.paddingBottom) f0.style.paddingBottom = ''; return; }
    var bar = document.querySelector('section.fixed.inset-x-5 > div.bottom-0.w-full');
    var btn = bar && bar.querySelector('button');
    if (!btn) return;
    // show the small image + name on phones too, and only show the bar once the page's own buttons are off screen
    if (!bar.classList.contains('zck-mbar')) bar.classList.add('zck-mbar');
    // owner (2026-11-21): show it as soon as the customer scrolls past the page's own "أضف للسلة" a little
    // (after the first one or two swipes), i.e. once that button has moved up above the bar's area.
    if (!mbWatched) {
      mbWatched = true;
      var check = function () {
        var b = document.querySelector('section.fixed.inset-x-5 > div.bottom-0.w-full');
        var a = pageAdd();
        if (!b) return;
        // owner 2026-11-27 (seen on his phone: two «أضف للسلة» at once, and the bar covered the end of the page):
        // show it only once the page's own button has left the screen at the top, and give the page room under it
        var show = !!a && a.getBoundingClientRect().bottom < 0;
        b.classList.toggle('zck-mbar-hide', !show);
        b.classList.toggle('zck-mbar-show', show); // Header CSS keeps the bar hidden until this class is set (no flash on load)
        var pad = show ? Math.max(0, Math.round(window.innerHeight - b.getBoundingClientRect().top)) + 12 + 'px' : '';   // bar + the bottom nav under it
        var ft = document.querySelector('footer');   // body has a fixed height here, the footer carries the room (theme gives it 90px for the nav)
        if (ft && ft.style.paddingBottom !== pad) ft.style.paddingBottom = pad;
      };
      window.addEventListener('scroll', check, { passive: true });
      window.addEventListener('resize', check);
      mbObs = check;
    }
    if (mbObs) mbObs();
    var lab = btn.querySelector('p') || btn;
    if (lab.textContent.trim() !== 'أضف للسلة' && lab.textContent.trim() !== 'اتضاف ✓') lab.textContent = 'أضف للسلة';
    if (btn.dataset.zck) return;
    btn.dataset.zck = '1';
    btn.addEventListener('click', function (e) {
      var add = pageAdd();
      if (!add) return; // no add-to-cart on this page: let the theme do its normal buy
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      add.click();
      var l = btn.querySelector('p') || btn;
      l.textContent = 'اتضاف ✓';
      setTimeout(function () { l.textContent = 'أضف للسلة'; }, 1800);
    }, true);
  }

  // smooth navigation (2026-11-22): links our scripts add (home collection circles, brands, offer box, bundles…)
  // are plain <a> tags, so a click reloaded the whole site. Same-site plain links now go through the site's own
  // router (no reload). Links React already handles, new-tab clicks and other sites are left alone.
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    if (Object.keys(a).some(function (k) { return k.indexOf('__react') === 0; })) return; // the theme's own link
    var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (er) { return; }
    if (u.origin !== location.origin || /^\/(checkout|thanks)/.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.search === location.search && u.hash) return; // in-page anchor
    var rt = window.next && window.next.router;
    if (!rt || !rt.push) return;
    e.preventDefault();
    var to = u.pathname + u.search + u.hash;
    rt.push(to).then(function () { window.scrollTo(0, 0); }).catch(function () { location.href = to; });
  }, true);

  // Keyboard down when the finger scrolls (owner, 2026-11-23; same as the search dropdown): on every page, a vertical
  // drag of more than 12px while a text field is focused closes the keyboard so the page can be seen. Owner found 24px
  // + "not when the drag starts on the field" needed too many swipes: checkout fields are full width, so swipes often
  // start on the focused field. Only a multi-line box (textarea) keeps the drag-inside rule (moving the cursor there).
  // On /checkout this also brings the sticky order button back (focusout above removes body.zck-typing).
  (function () {
    var y0 = null, x0 = 0, inside = false;
    function textField(a) {
      return a && (a.tagName === 'TEXTAREA' || a.tagName === 'INPUT' && !/^(checkbox|radio|range|button|submit|file|color)$/i.test(a.type));
    }
    document.addEventListener('touchstart', function (e) {
      var a = document.activeElement;
      if (!textField(a) || !e.touches[0]) { y0 = null; return; }
      y0 = e.touches[0].clientY;
      x0 = e.touches[0].clientX;
      inside = a.tagName === 'TEXTAREA' && a.contains(e.target);
    }, { passive: true, capture: true });
    document.addEventListener('touchmove', function (e) {
      if (y0 === null || inside || !e.touches[0]) return;
      var dy = Math.abs(e.touches[0].clientY - y0), dx = Math.abs(e.touches[0].clientX - x0);
      if (dy > 12 && dy > dx) {   // up/down, not a sideways cursor move
        y0 = null;
        var a = document.activeElement;
        if (textField(a)) a.blur();
      }
    }, { passive: true, capture: true });
  })();

  // owner's rule: emojis at the END of a sentence. checkout-bundles.js (old zella repo, jsDelivr can't serve a new copy)
  // still writes these two with the emoji first, so they are turned around here (2026-11-27).
  // 2026-12-01: «وفّرت مع العرض» is followed by its amount in the next span, so the 🎁 goes after the amount (.zck-gift:after), not between them
  var EMOJI_END = { '🎁 وفّرت مع العرض': 'وفّرت مع العرض', '🎁 عرض الباندل': 'عرض الباندل 🎁' };
  function emojiEnd() {
    try {
      var x = document.evaluate("//text()[starts-with(normalize-space(.),'🎁 ')]", document.body, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
      for (var i = 0; i < x.snapshotLength; i++) {
        var tn = x.snapshotItem(i), k = tn.nodeValue.trim(); if (!EMOJI_END[k]) continue;
        tn.nodeValue = tn.nodeValue.replace(k, EMOJI_END[k]);
        var amt = tn.parentElement && tn.parentElement.nextElementSibling;
        if (k === '🎁 وفّرت مع العرض') { if (amt) amt.classList.add('zck-gift'); else tn.nodeValue += ' 🎁'; }
      }
      // bogo.js renames the theme's «إجمالي التوفير» row to «وفّرت مع العرض 🎁» (amount right after it): gift after the amount there too
      [].forEach.call(document.querySelectorAll('[data-invoice$="total-savings"] span'), function (s) {
        if (s.children.length || s.textContent.trim() !== 'وفّرت مع العرض 🎁' || !s.nextElementSibling) return;
        s.textContent = 'وفّرت مع العرض'; s.nextElementSibling.classList.add('zck-gift');
      });
    } catch (e) { }
  }
  // 2026-12-01: a wrong coupon showed the same formal message twice (theme popup on top + red line under the field):
  // the popup is hidden, the line under the field says it in our words
  function couponMsg() {
    [].forEach.call(document.querySelectorAll('[role="status"]'), function (s) {
      if (/الكوبون|كوبون/.test(s.textContent)) { var box = s.parentElement || s; if (/خطأ|غير موجود|منتهي|غير صالح|invalid/i.test(s.textContent)) box.style.display = 'none'; }
    });
    [].forEach.call(document.querySelectorAll('.checkout_discount_section p.text-red-600'), function (p) {
      if (/غير موجود|منتهي|غير صالح/.test(p.textContent)) p.textContent = 'الكود ده مش شغال، اتأكد منه وجرّب تاني';
    });
  }
  function run() {
    var p = location.pathname;
    roundShip();
    emojiEnd();
    movingBar();
    if (/^\/checkout/.test(p)) { checkout(); couponMsg(); }
    else if (/^\/thanks/.test(p)) thanks();
  }
  var t, now = 0;
  new MutationObserver(function () {
    // 2026-11-27 (checkout CLS 0.25–0.56): on /checkout apply the changes in the same frame the theme draws the form
    // (MutationObserver runs before the paint), so labels / summary / hidden blocks never move the page after it shows.
    if (/^\/checkout/.test(location.pathname) && !now) {
      now = 1; try { run(); } catch (e) { }
      (window.requestAnimationFrame || setTimeout)(function () { try { run(); } catch (e) { } now = 0; });   // again right before the paint
    }
    if (t) return; t = setTimeout(function () { t = 0; run(); }, 120);
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  run();
})();

/* governorate field -> bottom sheet (search + quick picks Cairo/Giza/Alex + full list); theme <select> stays underneath. Owner «انشر» 2026-12-01 */
(function () {
  if (window.__zGov) return; window.__zGov = 1;
  var css = document.createElement('style'); css.id = 'zgov-css';
  css.textContent =
    '.zgov-w>select{background-image:none!important;padding-inline-end:84px!important}' +
    '.zgov-btn{position:absolute;inset:0;z-index:2;background:transparent;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.zgov-ch{position:absolute;left:12px;top:50%;transform:translateY(-50%);z-index:1;pointer-events:none;padding:5px 11px;border-radius:999px;background:#e6f7f5;color:#0d9488;font:700 12px/1 Almarai,sans-serif}' +
    '#zgov{position:fixed;inset:0;z-index:2147483000;display:none}' +
    '#zgov.on{display:block}' +
    '#zgov .zg-bg{position:absolute;inset:0;background:rgba(17,24,39,.45);opacity:0;transition:opacity .25s}' +
    '#zgov.in .zg-bg{opacity:1}' +
    '#zgov .zg-s{position:absolute;left:0;right:0;bottom:0;height:78vh;display:flex;flex-direction:column;background:#fff;border-radius:22px 22px 0 0;transform:translateY(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1);font-family:Almarai,sans-serif;direction:rtl;padding-bottom:env(safe-area-inset-bottom)}' +
    '#zgov.in .zg-s{transform:none}' +
    '#zgov .zg-h{padding:8px 16px 10px;touch-action:none}' +
    '#zgov .zg-hd{width:40px;height:4px;border-radius:2px;background:#d1d5db;margin:0 auto 10px}' +
    '#zgov .zg-t{display:flex;align-items:center;justify-content:space-between}' +
    '#zgov .zg-t b{font-size:17px;color:#111827}' +
    '#zgov .zg-x{width:32px;height:32px;border-radius:50%;border:0;background:#f3f4f6;color:#4b5563;font-size:18px;line-height:32px}' +
    '#zgov .zg-sub{font-size:12px;color:#0d9488;margin-top:4px}' +
    '#zgov .zg-q{margin-top:10px;width:100%;height:46px;border-radius:14px;border:1.5px solid #e5e7eb;background:#f8fafb;padding:0 14px;font:400 15px Almarai,sans-serif;outline:none}' +
    '#zgov .zg-q:focus{border-color:#14b8a6;background:#fff;box-shadow:0 0 0 4px rgba(20,184,166,.13)}' +
    '#zgov .zg-top{display:flex;gap:8px;margin-top:10px}' +
    '#zgov .zg-top button{flex:1;height:42px;border-radius:12px;border:1.5px solid #99e2d9;background:#f0fbf9;color:#0f766e;font:700 14px Almarai,sans-serif}' +
    '#zgov .zg-l{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:4px 16px 16px;border-top:1px solid #f1f5f9}' +
    '#zgov .zg-r{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:50px;border:0;border-bottom:1px solid #f1f5f9;background:none;font:400 15px Almarai,sans-serif;color:#111827;text-align:right;padding:0 4px}' +
    '#zgov .zg-r i{font-style:normal;width:22px;height:22px;border-radius:50%;border:1.5px solid #d1d5db;flex:none}' +
    '#zgov .zg-r.sel{color:#0f766e;font-weight:700}' +
    '#zgov .zg-r.sel i{border:0;background:#14b8a6 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27white%27 stroke-width=%273.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12l5 5 9-10%27/%3E%3C/svg%3E") center/14px no-repeat}' +
    '#zgov .zg-top button.sel{background:#14b8a6;border-color:#14b8a6;color:#fff}' +
    '#zgov .zg-no{padding:22px 4px;text-align:center;color:#6b7280;font-size:14px}' +
    '@media (prefers-reduced-motion:reduce){#zgov .zg-s,#zgov .zg-bg{transition:none}}';
  document.head.appendChild(css);

  var TOP = ['القاهرة', 'الجيزة', 'الاسكندرية'];
  var LAT = { 'القاهرة': 'cairo kahera qahera masr', 'الجيزة': 'giza geza october اكتوبر زايد', 'الاسكندرية': 'alexandria alex eskendria اسكندريه', 'البحيرة': 'beheira behera دمنهور', 'الدقهلية': 'dakahlia mansoura منصوره', 'القليوبية': 'qalyubia kalyoubia بنها شبرا الخيمه', 'الغربية': 'gharbia tanta طنطا المحله', 'كفر الشيخ': 'kafr el sheikh kafrelsheikh', 'المنوفية': 'menofia monufia شبين', 'الشرقية': 'sharqia sharkia الزقازيق zagazig', 'دمياط': 'damietta domyat', 'الاسماعيلية': 'ismailia', 'بورسعيد': 'port said portsaid بور سعيد', 'السويس': 'suez', 'الفيوم': 'fayoum faiyum', 'بني سويف': 'beni suef benisuef', 'المنيا': 'minya menya', 'اسيوط': 'assiut asyut', 'سوهاج': 'sohag', 'قنا': 'qena kena', 'الاقصر': 'luxor', 'اسوان': 'aswan', 'البحر الاحمر': 'red sea hurghada الغردقه', 'مطروح': 'matrouh marsa', 'الساحل الشمالي': 'north coast sahel الساحل', 'جنوب سيناء': 'south sinai sharm شرم', 'الوادي الجديد': 'new valley wadi kharga الخارجه' };
  function nz(s) { return String(s || '').toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/(^|\s)ال/g, '$1').replace(/\s+/g, ' ').trim(); }
  function setSel(sel, v) {
    var d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
    d.set.call(sel, v); sel.dispatchEvent(new Event('change', { bubbles: true })); sel.dispatchEvent(new Event('input', { bubbles: true }));
  }

  var box, sel;
  function opts() { return [].slice.call(sel.options).filter(function (o) { return o.value; }); }
  function build() {
    box = document.createElement('div'); box.id = 'zgov';
    box.innerHTML = '<div class="zg-bg"></div><div class="zg-s" role="dialog" aria-label="اختار المحافظة"><div class="zg-h"><div class="zg-hd"></div>' +
      '<div class="zg-t"><b>اختار المحافظة</b><button type="button" class="zg-x" aria-label="إغلاق">×</button></div>' +
      '<div class="zg-sub">بنوصّل لكل المحافظات 🚚</div>' +
      '<input class="zg-q" type="search" placeholder="اكتب اسم المحافظة…" autocomplete="off" enterkeyhint="search">' +
      '<div class="zg-top"></div></div><div class="zg-l"></div></div>';
    document.body.appendChild(box);
    box.querySelector('.zg-bg').onclick = close; box.querySelector('.zg-x').onclick = close;
    var q = box.querySelector('.zg-q'); q.oninput = function () { list(q.value); };
    q.onkeydown = function (e) { if (e.key === 'Enter') { var f = box.querySelector('.zg-l .zg-r'); if (f) f.click(); } };
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) pick(b.dataset.v); });
    // swipe down on the top part closes
    var h = box.querySelector('.zg-h'), s = box.querySelector('.zg-s'), y0 = null;
    h.addEventListener('touchstart', function (e) { if (e.target.closest('input,button')) return; y0 = e.touches[0].clientY; s.style.transition = 'none'; }, { passive: true });
    h.addEventListener('touchmove', function (e) { if (y0 == null) return; var d = Math.max(0, e.touches[0].clientY - y0); s.style.transform = 'translateY(' + d + 'px)'; }, { passive: true });
    h.addEventListener('touchend', function (e) { if (y0 == null) return; var d = e.changedTouches[0].clientY - y0; y0 = null; s.style.transition = ''; s.style.transform = ''; if (d > 80) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('on')) close(); });
  }
  function row(o) { return '<button type="button" class="zg-r' + (o.value === sel.value ? ' sel' : '') + '" data-v="' + o.value + '"><span>' + o.text + '</span><i></i></button>'; }
  function list(qs) {
    var all = opts(), k = nz(qs), out;
    if (k) {
      out = all.filter(function (o) { var hay = nz(o.text) + ' ' + nz(LAT[o.text.trim()] || ''); return k.split(' ').every(function (w) { return hay.indexOf(w) >= 0; }); });
      out.sort(function (a, b) { return (nz(a.text).indexOf(k) === 0 ? 0 : 1) - (nz(b.text).indexOf(k) === 0 ? 0 : 1); });
    } else out = all.slice().sort(function (a, b) { return nz(a.text).localeCompare(nz(b.text), 'ar'); });
    box.querySelector('.zg-top').style.display = k ? 'none' : '';
    box.querySelector('.zg-l').innerHTML = out.length ? out.map(row).join('') : '<div class="zg-no">مش لاقيين «' + qs.replace(/[<>&"]/g, '') + '»، جرّب تكتبها بطريقة تانية</div>';
  }
  function open() {
    if (!box) build();
    var top = TOP.map(function (t) { return opts().find(function (o) { return o.text.trim() === t; }); }).filter(Boolean);
    box.querySelector('.zg-top').innerHTML = top.map(function (o) { return '<button type="button" data-v="' + o.value + '"' + (o.value === sel.value ? ' class="sel"' : '') + '>' + o.text + '</button>'; }).join('');
    box.querySelector('.zg-q').value = ''; list('');
    box.classList.add('on'); void box.offsetWidth; box.classList.add('in');
    document.documentElement.style.overflow = 'hidden';
    var c = box.querySelector('.zg-r.sel'); if (c) c.scrollIntoView({ block: 'center' });
    if (typeof window.clarity === 'function') window.clarity('event', 'gov_open');
  }
  function close() {
    if (!box) return; box.classList.remove('in'); document.documentElement.style.overflow = '';
    setTimeout(function () { box.classList.remove('on'); }, 300);
  }
  function pick(v) {
    if (v !== sel.value) setSel(sel, v);
    if (typeof window.clarity === 'function') window.clarity('event', 'gov_pick');
    setTimeout(close, 120);
    var a = document.getElementById('shipping-address');
    setTimeout(function () { if (a && !(a.value || '').trim()) { var t = document.querySelector('textarea.zckf-ta') || a; t.focus({ preventScroll: false }); } }, 420);
  }
  function wire() {
    if (location.pathname.indexOf('/checkout') !== 0) { if (box && box.classList.contains("on")) close(); return; }
    sel = document.getElementById('shipping-region'); if (!sel) return;
    var w = sel.parentElement; if (w.querySelector('.zgov-btn')) return;
    w.classList.add('zgov-w');
    var ch = document.createElement('span'); ch.className = 'zgov-ch'; ch.textContent = 'تغيير'; w.appendChild(ch);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'zgov-btn'; b.setAttribute('aria-label', 'اختار المحافظة'); b.onclick = open; w.appendChild(b);
    function lab() { ch.textContent = sel.value ? 'تغيير' : 'اختار'; } lab(); sel.addEventListener('change', lab);
    // 2026-12-01: the phone keyboard's «next» key after the phone field lands on the hidden select: open our sheet instead
    sel.addEventListener('focus', function (e) {
      if (box && box.classList.contains('on')) return;
      var t = document.querySelector('input[name="phone"]');
      if (t && e.relatedTarget === t && !/^01\d{9}$/.test(t.value)) {
        t.dataset.zckBad = '1'; t.focus();
        if (typeof window.clarity === 'function') window.clarity('event', 'next_early');
        return;
      }
      sel.blur(); open();
    });
  }
  wire(); setInterval(wire, 600);
  window.__zGovOpen = open;
})();

/* 2026-12-02 (owner «انشر»): /checkout governorate hint: the address names a city of another governorate -> orange box «المنصورة تبع الدقهلية، مش القاهرة» + «خليها الدقهلية» / «لأ، العنوان صح». Never blocks the order. Source preview/govhint-prev.js */
(function () {
  if (window.__zGovHint) return; window.__zGovHint = 1;
  var css = document.createElement('style'); css.id = 'zgh-css';
  css.textContent =
    '#zgh{margin:8px 2px 0;padding:10px 12px;border-radius:14px;background:#fff7ed;border:1.5px solid #fed7aa;font:400 13px/1.6 Almarai,sans-serif;color:#9a3412;direction:rtl;animation:zghIn .25s ease}' +
    '#zgh b{font-weight:700;color:#7c2d12}' +
    '#zgh .zgh-a{display:flex;gap:8px;margin-top:8px}' +
    '#zgh button{height:36px;padding:0 14px;border-radius:10px;font:700 13px Almarai,sans-serif}' +
    '#zgh .zgh-y{border:0;background:#f97316;color:#fff}' +
    '#zgh .zgh-n{border:1.5px solid #fdba74;background:#fff;color:#9a3412}' +
    '#zgh-ok{margin:8px 4px 0;font:700 13px Almarai,sans-serif;color:#0d9488}' +
    '@keyframes zghIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){#zgh{animation:none}}';
  document.head.appendChild(css);

  function nz(s) { return ' ' + String(s || '').toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; }).replace(/(^|\s)ال/g, '$1').replace(/[،,.\-\/\\()]+/g, ' ').replace(/\s+/g, ' ').trim() + ' '; }

  // governorate -> [[shown name, words...], ...]
  var C = {
    'القاهرة': [['القاهرة', 'القاهره', 'cairo'], ['مدينة نصر', 'مدينه نصر', 'nasr city'], ['مصر الجديدة', 'مصر الجديده', 'heliopolis'], ['المعادي', 'maadi'], ['التجمع', 'التجمع الخامس', 'tagamoa'], ['القاهرة الجديدة', 'new cairo'], ['الرحاب', 'rehab'], ['مدينتي', 'madinaty'], ['الشروق', 'shorouk'], ['العبور', 'obour'], ['حلوان', 'helwan'], ['المقطم', 'mokattam'], ['عين شمس'], ['المرج'], ['الزيتون'], ['حدائق القبة', 'حدائق القبه'], ['السيدة زينب', 'السيده زينب'], ['الزمالك', 'zamalek'], ['المطرية', 'المطريه'], ['النزهة', 'النزهه'], ['المنيل'], ['دار السلام'], ['البساتين'], ['شبرا مصر'], ['بدر']],
    'الجيزة': [['الجيزة', 'الجيزه', 'giza'], ['6 أكتوبر', '6 اكتوبر', 'مدينه اكتوبر', 'october'], ['الشيخ زايد', 'زايد', 'zayed'], ['الهرم', 'haram'], ['فيصل', 'faisal'], ['الدقي', 'dokki'], ['المهندسين', 'mohandessin'], ['العجوزة', 'العجوزه', 'agouza'], ['إمبابة', 'امبابه', 'imbaba'], ['بولاق الدكرور'], ['الوراق'], ['حدائق الأهرام', 'حدائق الاهرام'], ['البدرشين'], ['العياط'], ['الحوامدية', 'الحوامديه'], ['أوسيم', 'اوسيم'], ['كرداسة', 'كرداسه']],
    'الاسكندرية': [['الإسكندرية', 'الاسكندريه', 'اسكندريه', 'alexandria', 'alex'], ['سموحة', 'سموحه', 'smouha'], ['سيدي جابر'], ['ميامي', 'miami'], ['المنتزه', 'montaza'], ['العجمي', 'agami'], ['محرم بك'], ['العصافرة', 'العصافره'], ['سيدي بشر'], ['ستانلي', 'stanley'], ['المندرة', 'المندره'], ['برج العرب'], ['الإبراهيمية', 'الابراهيميه']],
    'القليوبية': [['بنها', 'banha'], ['شبرا الخيمة', 'شبرا الخيمه'], ['قليوب'], ['الخانكة', 'الخانكه'], ['القناطر الخيرية', 'القناطر'], ['طوخ'], ['الخصوص']],
    'الدقهلية': [['المنصورة', 'المنصوره', 'منصوره', 'mansoura'], ['ميت غمر'], ['طلخا'], ['السنبلاوين'], ['دكرنس'], ['المنزلة', 'المنزله'], ['بلقاس']],
    'الغربية': [['طنطا', 'tanta'], ['المحلة الكبرى', 'المحله الكبري', 'المحله', 'mahalla'], ['كفر الزيات'], ['زفتى', 'زفتي'], ['السنطة', 'السنطه']],
    'الشرقية': [['الزقازيق', 'zagazig'], ['العاشر من رمضان', 'العاشر'], ['بلبيس'], ['منيا القمح'], ['فاقوس'], ['أبو حماد', 'ابو حماد'], ['ههيا']],
    'المنوفية': [['شبين الكوم'], ['منوف'], ['مدينة السادات', 'مدينه السادات', 'sadat city'], ['أشمون', 'اشمون'], ['قويسنا'], ['الباجور'], ['تلا']],
    'البحيرة': [['دمنهور'], ['كفر الدوار'], ['إدكو', 'ادكو'], ['رشيد'], ['إيتاي البارود', 'ايتاي البارود'], ['وادي النطرون']],
    'كفر الشيخ': [['كفر الشيخ'], ['دسوق'], ['بيلا'], ['سيدي سالم']],
    'دمياط': [['دمياط', 'damietta'], ['دمياط الجديدة', 'دمياط الجديده'], ['رأس البر', 'راس البر'], ['فارسكور']],
    'الاسماعيلية': [['الإسماعيلية', 'الاسماعيليه', 'ismailia'], ['فايد'], ['القنطرة', 'القنطره']],
    'بورسعيد': [['بورسعيد', 'بور سعيد', 'port said'], ['بورفؤاد', 'بور فؤاد']],
    'السويس': [['السويس', 'suez']],
    'الفيوم': [['الفيوم', 'fayoum'], ['سنورس'], ['إطسا', 'اطسا']],
    'بني سويف': [['بني سويف', 'beni suef'], ['ببا'], ['الواسطى', 'الواسطي']],
    'المنيا': [['المنيا', 'minya'], ['ملوي'], ['مغاغة', 'مغاغه'], ['سمالوط'], ['بني مزار'], ['أبو قرقاص', 'ابو قرقاص']],
    'اسيوط': [['أسيوط', 'اسيوط', 'assiut'], ['ديروط'], ['منفلوط'], ['القوصية', 'القوصيه'], ['أبنوب', 'ابنوب']],
    'سوهاج': [['سوهاج', 'sohag'], ['طهطا'], ['جرجا'], ['أخميم', 'اخميم'], ['المراغة', 'المراغه']],
    'قنا': [['قنا', 'qena'], ['نجع حمادي'], ['قوص'], ['دشنا']],
    'الاقصر': [['الأقصر', 'الاقصر', 'luxor'], ['إسنا', 'اسنا'], ['أرمنت', 'ارمنت']],
    'اسوان': [['أسوان', 'اسوان', 'aswan'], ['كوم أمبو', 'كوم امبو'], ['إدفو', 'ادفو']],
    'البحر الاحمر': [['الغردقة', 'الغردقه', 'hurghada'], ['سفاجا'], ['القصير'], ['مرسى علم', 'مرسي علم']],
    'مطروح': [['مرسى مطروح', 'مرسي مطروح', 'مطروح'], ['الضبعة', 'الضبعه'], ['سيوة', 'سيوه']],
    'جنوب سيناء': [['شرم الشيخ', 'شرم', 'sharm'], ['دهب', 'dahab'], ['نويبع'], ['الطور']],
    'الوادي الجديد': [['الخارجة', 'الخارجه'], ['الداخلة', 'الداخله']]
  };
  var STOP = /(?:^| )(?:شارع|ش|ميدان|كوبري|طريق|محور|برج|مول|عماره|عمارة) $/;
  var LIST = [];
  Object.keys(C).forEach(function (g) { C[g].forEach(function (e) { e.forEach(function (w) { LIST.push({ k: nz(w), name: e[0], gov: g }); }); }); });
  LIST.sort(function (a, b) { return b.k.length - a.k.length; });

  // cities found in the address: [{name, gov}]
  function find(addr) {
    var t = nz(addr), out = [];
    LIST.forEach(function (x) {
      var i = t.indexOf(x.k); if (i < 0) return;
      if (STOP.test(t.slice(0, i + 1))) return;
      out.push(x); t = t.slice(0, i) + ' # ' + t.slice(i + x.k.length);   // longest first: «شبرا الخيمه» is not read again as a shorter word
    });
    return out;
  }
  function sel() { return document.querySelector('.zgov-w>select') || [].find.call(document.querySelectorAll('form select'), function (s) { return s.options.length > 10; }); }
  function chosen(s) { var o = s && s.options[s.selectedIndex]; return o && o.value ? o.text.trim() : ''; }
  function optFor(s, gov) { var k = nz(gov); return [].find.call(s.options, function (o) { return o.value && nz(o.text) === k; }); }
  function setSel(s, v) { Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); s.dispatchEvent(new Event('input', { bubbles: true })); }
  function cl(e) { var c = window.clarity; if (typeof c === 'function') c('event', e); }

  var dismissed = '';
  function check() {
    var ta = document.querySelector('textarea.zckf-ta'), s = sel(); if (!ta || !s) return;
    var box = document.getElementById('zgh'), w = ta.closest('.zckf-w') || ta.parentElement;
    var g = chosen(s), hits = find(ta.value), gk = nz(g);
    var own = hits.some(function (h) { return nz(h.gov) === gk; });
    var other = !own && hits.filter(function (h) { return nz(h.gov) !== gk && optFor(s, h.gov); })[0];
    var key = other ? other.name + '|' + g : '';
    if (!other || key === dismissed) { if (box) box.remove(); return; }
    if (box && box.dataset.k === key) return;
    if (box) box.remove();
    var ok = document.getElementById('zgh-ok'); if (ok) ok.remove();
    box = document.createElement('div'); box.id = 'zgh'; box.dataset.k = key;
    box.innerHTML = g
      ? '<b>' + other.name + '</b> تبع <b>' + other.gov.replace(/^ال/, 'ال') + '</b>، مش ' + g + '. تغيّر المحافظة؟'
      : '<b>' + other.name + '</b> تبع <b>' + other.gov + '</b>. نختارها لك؟';
    box.innerHTML += '<div class="zgh-a"><button type="button" class="zgh-y">خليها ' + optFor(s, other.gov).text.trim() + '</button><button type="button" class="zgh-n">لأ، العنوان صح</button></div>';
    w.insertAdjacentElement('afterend', box);
    cl('gov_hint');
    box.querySelector('.zgh-y').onclick = function () {
      var o = optFor(s, other.gov); setSel(s, o.value); box.remove(); cl('gov_hint_fix');
      var m = document.createElement('div'); m.id = 'zgh-ok'; m.textContent = 'تمام، المحافظة بقت ' + o.text.trim() + ' ✓';
      w.insertAdjacentElement('afterend', m); setTimeout(function () { m.remove(); }, 3000);
    };
    box.querySelector('.zgh-n').onclick = function () { dismissed = key; box.remove(); cl('gov_hint_no'); };
  }
  var t;
  document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('textarea.zckf-ta')) { clearTimeout(t); t = setTimeout(check, 700); } }, true);
  document.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT') setTimeout(check, 50); }, true);
  document.addEventListener('blur', function (e) { if (e.target.matches && e.target.matches('textarea.zckf-ta')) check(); }, true);
  window.__zGovHintFind = find; window.__zGovHintCheck = check;
})();

// (2026-12-08, owner «انشر») address field: orange «مطلوب» once name + phone are filled, an order press with an empty name/phone/address goes to that field (source preview/addr-2026-12-08/addr-prev.js)
(function () {
  if (window.__zAddr) return; window.__zAddr = 1;
  var css = document.createElement('style'); css.id = 'zad-css';
  css.textContent =
    '.zckf-w.zad-need>.zckf-ta,.zckf-w.zad-need>input{border:2px dashed #f97316!important;background:#fff7ed!important}' +
    '.zckf-w.zad-need>div.pointer-events-none>svg{background:#ffedd5!important;color:#f97316!important}' +
    '.zad-tag{position:absolute;left:12px;top:8px;z-index:2;pointer-events:none;padding:4px 9px;border-radius:999px;background:#f97316;color:#fff;font:700 12px/1 Almarai,sans-serif;display:none}' +
    '.zckf-w.zad-need .zad-tag{display:block}' +
    '.zckf-w.zad-shake{animation:zadSh .5s}' +
    '@keyframes zadSh{0%,100%{transform:none}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}' +
    '#zad-msg{display:none;margin:0 0 8px;padding:9px 12px;border-radius:12px;background:#fff7ed;border:1.5px solid #fdba74;color:#9a3412;font:700 13.5px/1.5 Almarai,sans-serif;text-align:center;direction:rtl}' +
    '#zad-msg.on{display:block}' +
    '@media (prefers-reduced-motion:reduce){.zckf-w.zad-shake{animation:none}}';
  (document.head || document.documentElement).appendChild(css);

  function clar(e) { try { window.clarity && window.clarity('event', e); } catch (x) {} }
  function el(id) { return document.getElementById(id); }
  function addrBox() { var ta = document.querySelector('textarea.zckf-ta'); return ta || el('shipping-address'); }
  function val(i) { return i ? String(i.value || '').trim() : ''; }
  function addrVal() { var a = val(document.querySelector('textarea.zckf-ta')); return a || val(el('shipping-address')); }
  var NAMES = { name: 'الاسم', tel: 'رقم الموبايل', address: 'العنوان' };
  function missing() {
    var m = [];
    if (!val(el('shipping-name'))) m.push('name');
    if (!val(el('shipping-tel'))) m.push('tel');
    if (!addrVal()) m.push('address');
    return m;
  }
  function fieldOf(k) { return k === 'address' ? addrBox() : el(k === 'name' ? 'shipping-name' : 'shipping-tel'); }
  function wrapOf(i) { return i && (i.closest('.zckf-w') || i.parentElement); }

  var shown = 0, blocked = 0;
  function tick() {
    if (!/^\/checkout/.test(location.pathname)) return;
    var a = addrBox(); if (!a) return;
    var w = wrapOf(a);
    if (w && !w.querySelector('.zad-tag')) { var t = document.createElement('span'); t.className = 'zad-tag'; t.textContent = 'مطلوب'; w.appendChild(t); }
    var need = !addrVal() && val(el('shipping-name')) && /^01\d{9}$/.test(val(el('shipping-tel')));
    if (w) w.classList.toggle('zad-need', !!need);
    if (need && !shown) { shown = 1; clar('addr_need_show'); }
    var msg = el('zad-msg');
    if (msg && msg.classList.contains('on')) {
      var m = missing();
      if (!m.length) { msg.classList.remove('on'); if (blocked) { clar('addr_filled_after_block'); blocked = 0; } }
      else msg.textContent = text(m);
    }
  }
  function text(m) {
    if (m.length === 1 && m[0] === 'address') return 'فاضل العنوان بس، اكتب المنطقة والشارع ✍️';
    if (m.length === 1) return 'فاضل ' + NAMES[m[0]] + ' بس ✍️';
    return 'فاضل: ' + m.map(function (k) { return NAMES[k]; }).join(' و') + ' ✍️';
  }
  function showMsg(m) {
    var btn = document.querySelector('.checkout_button button.checkout_buy_now'); if (!btn) return;
    var msg = el('zad-msg');
    if (!msg) { msg = document.createElement('div'); msg.id = 'zad-msg'; btn.parentElement.insertBefore(msg, btn); }
    msg.textContent = text(m); msg.classList.add('on');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.checkout_button button.checkout_buy_now'); if (!b) return;
    var m = missing(); if (!m.length) return;
    e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
    blocked = 1; clar('addr_block_' + m[0]);
    showMsg(m);
    var f = fieldOf(m[0]), w = wrapOf(f);
    if (f) {
      try { f.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) { f.scrollIntoView(); }
      if (w) { w.classList.remove('zad-shake'); void w.offsetWidth; w.classList.add('zad-shake'); setTimeout(function () { w.classList.remove('zad-shake'); }, 600); }
      setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (x) { f.focus(); } }, 380);
    }
  }, true);
  // after a governorate pick, bring the (still empty) address to the middle of the screen
  document.addEventListener('change', function (e) {
    if (!/^\/checkout/.test(location.pathname) || !e.target.matches || !e.target.matches('form select')) return;
    setTimeout(function () { var a = addrBox(); if (a && !addrVal()) { try { a.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) {} } }, 450);
  }, true);
  document.addEventListener('input', function () { setTimeout(tick, 0); }, true);
  setInterval(tick, 400); tick();
})();

// (2026-12-08, owner «انشر») «إجمالي طلبك» deal motion, no new rows: struck old price above the total, total counts down once, «-N%» chip, light sweep on «وفّرت» (source preview/sum-2026-12-08/sum-prev.js)
(function () {
  if (window.__zSum) return; window.__zSum = 1;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style'); css.id = 'zsp-css';
  css.textContent =
    '.zsp-op{position:relative}' +
    '.zsp-old{position:absolute;left:0;bottom:100%;white-space:nowrap;font-size:12px;font-weight:700;color:#9ca3af;line-height:1.3;opacity:0;transition:opacity .35s}' +
    '.zsp-old.in{opacity:1}' +
    '.zsp-old:after{content:"";position:absolute;left:-2px;right:-2px;top:52%;height:1.5px;background:#ef4444;border-radius:2px;transform:scaleX(0);transform-origin:right;transition:transform .45s .15s ease-out}' +
    '.zsp-old.in:after{transform:scaleX(1)}' +
    '.zsp-pct{display:inline-block;margin-inline-end:6px;padding:2px 7px;border-radius:999px;background:#f97316;color:#fff;font:800 11px/1.4 Almarai,sans-serif;direction:ltr;vertical-align:middle;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.6,.5,1)}' +
    '.zsp-pct.in{transform:scale(1)}' +
    'button.checkout_mobile_total_toggle [data-zs].zsp-sh{background-image:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.85) 50%,transparent 70%)!important;background-size:250% 100%!important;background-repeat:no-repeat!important;animation:zspSh 1.1s .9s ease-in-out 1 both}' +
    '@keyframes zspSh{from{background-position:130% 0}to{background-position:-30% 0}}' +
    '@media (prefers-reduced-motion:reduce){.zsp-old,.zsp-old:after,.zsp-pct{transition:none}}';
  document.head.appendChild(css);
  function num(t) { var m = String(t || '').replace(/[,٬]/g, '').match(/\d+(\.\d+)?/); return m ? Math.round(+m[0]) : 0; }
  function fmt(n) { return n.toLocaleString('en-US'); }
  var busy = 0;
  function run() {
    if (!/^\/checkout/.test(location.pathname) || busy) return;
    var tg = document.querySelector('button.checkout_mobile_total_toggle'); if (!tg) return;
    var zs = tg.querySelector('[data-zs]'), save = zs ? num(zs.dataset.zs) : 0;
    var totEl = [].find.call(tg.querySelectorAll('span,p,div'), function (e) { return !e.children.length && /^\d[\d,]*$/.test(e.textContent.trim()) && !e.closest('.zsm-c'); });
    var total = totEl ? num(totEl.textContent) : 0;
    var old = tg.querySelector('.zsp-old'), pc = tg.querySelector('.zsp-pct');
    if (!(save > 0 && total)) { if (old) old.remove(); if (pc) pc.remove(); return; }
    var sm = String(tg.textContent).match(/الشحن\s*([\d,]+)/), ship = sm ? num(sm[1]) : 0;
    var before = total - ship + save, pct = before ? Math.round(save * 100 / before) : 0;
    var box = totEl.parentElement; box.classList.add('zsp-op');
    if (!old) { old = document.createElement('span'); old.className = 'zsp-old'; box.appendChild(old); }
    var t1 = fmt(total + save); if (old.textContent !== t1) old.textContent = t1;
    if (pct >= 5) {
      if (!pc) { pc = document.createElement('span'); pc.className = 'zsp-pct'; box.insertBefore(pc, box.firstChild); }
      var t2 = '-' + pct + '%'; if (pc.textContent !== t2) pc.textContent = t2;
    } else if (pc) pc.remove();
    var key = 'zsp-' + total, seen = 0; try { seen = sessionStorage.getItem(key); } catch (e) {}
    var r = tg.getBoundingClientRect(), vis = r.top < innerHeight && r.bottom > 0;
    if (seen || RM) { old.classList.add('in'); if (pc) pc.classList.add('in'); return; }
    if (!vis || old.classList.contains('in')) return;
    try { sessionStorage.setItem(key, 1); } catch (e) {}
    busy = 1;
    // (1) old price + strike
    old.classList.add('in');
    // (2) count down from old to real total: a copy laid over the real number (the theme/checkout-clear rewrite the real one)
    var from = total + save, t0 = 0, D = 900, cnt = document.createElement('span'), rr = totEl.getBoundingClientRect(), br = tg.getBoundingClientRect();
    cnt.className = 'zsp-cnt'; cnt.textContent = String(from);
    cnt.style.cssText = 'position:absolute;top:' + (rr.top - br.top) + 'px;right:' + (br.right - rr.right) + 'px;font:' + getComputedStyle(totEl).font + ';color:' + getComputedStyle(totEl).color + ';white-space:nowrap;pointer-events:none';
    if (getComputedStyle(tg).position === 'static') tg.style.position = 'relative'; tg.appendChild(cnt); totEl.style.visibility = 'hidden';
    var done = 0;
    function fin() {
      if (done) return; done = 1; var t3 = [].find.call(tg.querySelectorAll('span,p,div'), function (e) { return !e.children.length && /^\d[\d,]*$/.test(e.textContent.trim()) && !e.closest('.zsm-c') && !e.classList.contains('zsp-cnt'); }); if (t3) t3.style.visibility = ''; totEl.style.visibility = ''; cnt.remove(); busy = 0; }
    // safety: whatever happens to the animation frames (app switched, page not painting), the real amount is back by 1.7 s
    setTimeout(fin, 1700);
    setTimeout(function () {
      requestAnimationFrame(function f(now) {
        if (done) return;
        if (!t0) t0 = now; var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
        cnt.textContent = String(Math.round(from - save * e));
        if (k < 1) requestAnimationFrame(f); else fin();
      });
    }, 350);
    // (3) chip pop  (4) pill sweep
    setTimeout(function () { if (pc) pc.classList.add('in'); }, 1250);
    if (zs) zs.classList.add('zsp-sh');
  }
  setInterval(run, 300); run();
})();

// 2026-12-16 new offer: EasyOrders puts the whole «عرض الصحاب / العيلة» discount on ONE line (e.g. 750 -> 150), which reads like
// a cheap perfume. On /checkout every offer line keeps its 750 (struck price shown plain, the reduced price and the per-line
// coupon row hidden), and ONE line under the products names the offer. The total, «وفّرت» and the totals rows stay EasyOrders' own.
(function () {
  if (window.__zOfl) return; window.__zOfl = 1;
  // 2026-12-22 BOGO is back: only the offer NAME is shown; the half / free piece keeps its own reduced price
  var RX = /خصم 50%|احصل على 1 مجان/;
  function nm(t) { return /خصم 50%/.test(t) ? 'التانية بنص التمن' : 'التالتة مجاناً'; }
  var st = document.createElement('style'); st.id = 'zofl-css';
  st.textContent = 'li.zck-ofl p.mt-1{display:none!important}'
    + 'li.zck-ofl .flex-col.items-end>span.line-through{text-decoration:none!important;color:#111827!important;font-weight:600!important}'
    + 'li.zck-ofl .flex-col.items-end>span.line-through~span{display:none!important}'
    + '.zofl-line{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 2px;padding:9px 12px;border-radius:12px;background:#f0fdfa;border:1px solid #99f6e4;color:#0f766e;font-size:13px;font-weight:700}'
    + '.zofl-line b{color:#f97316;white-space:nowrap}';
  (document.head || document.documentElement).appendChild(st);
  function tick() {
    if (!/^\/checkout/.test(location.pathname)) return;
    [].forEach.call(document.querySelectorAll('ul'), function (ul) {
      var lis = ul.querySelectorAll(':scope>li.checkout_cart_item'); if (!lis.length) return;
      var name = '', off = 0, names = {};
      [].forEach.call(lis, function (li) {
        var p = li.querySelector('p.mt-1'), t = p ? p.textContent : '';
        if (!RX.test(t)) { li.classList.remove('zck-ofl'); return; }
        var sp = p.querySelector('span.truncate'), nm1 = nm(t); names[nm1] = (names[nm1] || 0) + 1; name = Object.keys(names).map(function (k) { return k + (''); }).join(' + ');
        var d = p.querySelector('span[dir="ltr"]'); off += d ? (+d.textContent.replace(/[^\d]/g, '') || 0) : 0;
      });
      var ln = ul.nextElementSibling && ul.nextElementSibling.classList.contains('zofl-line') ? ul.nextElementSibling : null;
      if (!name) { if (ln) ln.remove(); window.__zOfferName = ''; return; }
      var html = '<span>' + name + ' ✓</span>';   // 2026-12-22 owner: no «وفّرت X» at checkout, the offer name only
      var n1 = name.split(' + ')[0]; window.__zOfferName = (n1.indexOf(':') > 0 ? n1.split(':')[0] : n1.split('(')[0]).trim();
      if (!ln) { ln = document.createElement('div'); ln.className = 'zofl-line'; ul.parentNode.insertBefore(ln, ul.nextSibling); }
      if (ln.innerHTML !== html) ln.innerHTML = html;
    });
  }
  function pill() {   // 2026-12-22: the closed card's pill = offer name (set here too: the summary code can run before the name is known)
    var svd = document.querySelector('button.checkout_mobile_total_toggle [data-invoice=checkout-mobile-total-savings]'); if (!svd) return;
    var zn = window.__zOfferName ? window.__zOfferName + ' ✓' : '';
    if (zn) { if (svd.dataset.zn !== zn) svd.dataset.zn = zn; } else if (svd.dataset.zn) delete svd.dataset.zn;
  }
  tick(); pill(); setInterval(function () { tick(); pill(); }, 300);
})();

// 2026-12-21 (owner «آه جهّزه»): checkout first screen on phones = the order card (picture + total) right under the delivery card,
// above the form, so the customer sees what he is buying first; formal heading -> «بياناتك علشان نوصّلك الطلب». CSS only (no redraw, no jump).
(function () {
  if (window.__zFirst) return; window.__zFirst = 1;
  var P = '.max-w-lg:has(>.checkout_mobile_bottom_summary)';
  var st = document.createElement('style'); st.id = 'zfirst-css';
  st.textContent = '@media (max-width:1023px){' + P + '{display:flex!important;flex-direction:column}' +
    P + '>.checkout_mobile_bottom_summary{order:1;margin-top:10px!important;margin-bottom:4px!important;min-height:162px}' +
    P + '>.contact-info-heading{order:2}' +
    '.contact-info-heading h2.text-lg{font-size:0!important}' +
    '.contact-info-heading h2.text-lg::after{content:"بياناتك علشان نوصّلك الطلب";font-size:18px;line-height:28px}}';
  (document.head || document.documentElement).appendChild(st);
})();

// 2026-12-22 (owner picked idea 2 «شريط صور»): the open «ملخص طلبك» on phones = one row of small pictures with the price under each
// (sideways scroll for many pieces) instead of one big row per perfume; coupon box folded behind a small link «عندك كود خصم؟»;
// tighter totals. With 3 pieces the open card is ~380 px instead of ~670. CSS + one link, theme rows are only restyled.
(function () {
  if (window.__zStrip) return; window.__zStrip = 1;
  var C = '#checkout-mobile-order-summary-content', H = document.documentElement;
  var st = document.createElement('style'); st.id = 'zstrip-css';
  st.textContent = '@media (max-width:1023px){' +
    C + ' ul.checkout_mobile_cart_items_container{display:flex!important;gap:12px;overflow-x:auto;padding:6px 2px 4px!important;border:0!important;scrollbar-width:none}' +
    C + ' ul.checkout_mobile_cart_items_container::-webkit-scrollbar{display:none}' +
    C + ' ul.checkout_mobile_cart_items_container>li{flex:0 0 auto;flex-direction:column!important;align-items:center!important;gap:4px!important;padding:0!important;border:0!important;width:62px}' +
    C + ' ul>li>a{width:56px!important;height:56px!important;border-radius:12px;overflow:visible}' +
    C + ' ul>li>a>div{border-radius:12px}' +
    C + ' ul>li .min-w-0.flex-1>div>div.min-w-0.flex-1{display:none!important}' +
    C + ' ul>li .min-w-0.flex-1{width:100%;text-align:center}' +
    C + ' ul>li .min-w-0.flex-1>div{justify-content:center!important}' +
    C + ' ul>li .min-w-0.flex-1>div>div:last-child{align-items:center!important;font-size:12px;font-weight:700}' +
    C + ' .zofl-line{margin-top:6px!important}' +
    C + ' dl.border-t{padding-top:10px!important;padding-bottom:6px!important}' +
    C + ' dl.space-y-4>*+*{margin-top:8px!important}' +
    C + ' dl>div.border-t.pt-6{padding-top:10px!important}' +
    'html:not(.zcp-on) ' + C + ' #checkout-mobile-discount-section{display:none!important}' +
    C + ' #checkout-mobile-discount-section{margin-bottom:10px!important}' +
    '#zcp-lnk{display:block;background:none;border:0;padding:2px 0 6px;color:#0d9488;font-size:13px;font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
    'html.zcp-on #zcp-lnk{display:none}}' +
    '@media (min-width:1024px){#zcp-lnk{display:none}}';
  (document.head || document.documentElement).appendChild(st);
  function tick() {
    if (!/^\/checkout/.test(location.pathname)) { H.classList.remove('zcp-on'); return; }
    var c = document.querySelector(C), dl = c && c.querySelector('dl'); if (!dl) return;
    // a coupon already typed / applied (or an error under it) keeps the box open
    var ds = c.querySelector('#checkout-mobile-discount-section'), inp = ds && ds.querySelector('input');
    if (inp && inp.value) H.classList.add('zcp-on');
    if (document.getElementById('zcp-lnk') && dl.contains(document.getElementById('zcp-lnk'))) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'zcp-lnk'; b.textContent = 'عندك كود خصم؟';
    b.addEventListener('click', function () {
      H.classList.add('zcp-on'); try { if (window.clarity) window.clarity('event', 'coupon_open'); } catch (e) {}
      setTimeout(function () { var i = c.querySelector('#checkout-mobile-discount-section input'); if (i) i.focus(); }, 50);
    });
    dl.insertBefore(b, dl.firstChild);
  }
  // the theme's own «إضافة خصم» link (closed card) opens the summary at the coupon: keep the box open then
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('button,a,span,div'); if (!t || t.id === 'zcp-lnk') return;
    if (/إضافة خصم/.test(t.textContent || '') && (t.textContent || '').length < 30) H.classList.add('zcp-on');
  }, true);
  setInterval(tick, 400);
})();

// 2026-12-22 (owner picked «هـ»): phones: the checkout logo row = logo centered between two thin turquoise lines, tighter (card 72 -> 50 px from the top)
(function () {
  if (window.__zLogoRow) return; window.__zLogoRow = 1;
  var H = 'html body header.sticky:has(>.checkout_header)';
  var st = document.createElement('style'); st.id = 'zlogo-css';
  st.textContent = '@media (max-width:1023px){' +
    H + '>.checkout_header{justify-content:center!important;align-items:center;gap:10px;padding:6px 14px 0!important}' +
    H + '>.checkout_header::before,' + H + '>.checkout_header::after{content:"";display:block;flex:1 1 0;min-width:40px;height:1.5px;background:linear-gradient(270deg,transparent,#5eead4)}' +
    H + '>.checkout_header::after{background:linear-gradient(90deg,transparent,#5eead4)}' +
    H + '>.checkout_header>a{flex:0 0 auto}' +
    H + ' img{height:28px!important}' +
    'html body form.checkout_form{padding-top:8px!important}}';
  (document.head || document.documentElement).appendChild(st);
})();

// 2026-12-22 (owner «شيل وفّرت وحط اسم العرض»): no saved-amount lines at checkout: «وفّرت مع العرض X» rows and the per-item «وفّرت X» are hidden;
// the closed card's orange pill now says the offer's name («عرض العيلة ✓»), the offer line inside says only «<offer> ✓».
(function () {
  if (window.__zNoSave) return; window.__zNoSave = 1;
  var st = document.createElement('style'); st.id = 'znosave-css';
  st.textContent = 'div:has(>.zck-gift):not([data-invoice=checkout-mobile-total-savings]),.zck-dsave{display:none!important}';
  (document.head || document.documentElement).appendChild(st);
})();
