/* tier-prev.js — PREVIEW only (2026-12-04): new offer «وفّر أكتر لما تاخد أكتر».
   Product prices stay as they are; EasyOrders will take a fixed amount off EVERY offer perfume, by how many offer perfumes
   are in the cart (automatic product discounts with «حد أدنى لعدد المنتجات»; the biggest one wins, they don't combine).
   Offer perfume (preview rule, owner to confirm) = Men/Women Collection, not mini, price >= 750.
   This preview only changes what the customer SEES; the cart/checkout totals of EasyOrders are still the old BOGO ones. */
(function () {
  if (window.__zTierPrev) return; window.__zTierPrev = 1;
  var OFF = { 2: 100, 3: 150, 4: 200, 5: 240, 6: 275 }, MAXOFF = 275, MINP = 750;
  var NAMES = { 2: 'عرض الصحاب', 3: 'عرض العيلة', 4: 'عرض الكبار', 5: 'عرض الكومبو', 6: 'عرض الملوك' };
  function off(n) { return n >= 6 ? MAXOFF : (OFF[n] || 0); }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function cat() { try { return JSON.parse(localStorage.getItem('zella-all-products-ls2')).l || []; } catch (e) { try { return JSON.parse(sessionStorage.getItem('zella-all-products4')) || []; } catch (x) { return []; } } }
  var bySlug = null;
  function prod(slug) {
    if (!bySlug) { var l = cat(); if (!l.length) return null; bySlug = {}; l.forEach(function (p) { bySlug[String(p.s).toLowerCase()] = p; }); }
    return bySlug[String(slug || '').toLowerCase()] || null;
  }
  function price(p) { return p.sp && p.sp < p.p ? p.sp : p.p; }
  function inOffer(p) { return !!p && /[mw]/.test(p.x || '') && !/mini/i.test(p.n) && price(p) >= MINP; }

  var css = document.createElement('style'); css.id = 'ztr-css';
  css.textContent =
    /* old BOGO bits hidden in the preview */
    '#zella-bogo-bar,#zella-totals,.zb-tag,.zb-tag-out,[data-c^="zb-tag"],.zcap-t,details.zof>:not(summary):not(.ztr-pp){display:none!important}' +
    '#zofr.ztr-on>:not(.ztr-b){display:none!important}' +
    '#zofr .ztr-b{direction:rtl;text-align:center;font-family:Almarai,sans-serif}' +
    '#zofr .ztr-k{color:#f5c26b;font-size:12px;letter-spacing:.12em;font-weight:800}' +
    '#zofr .ztr-h{color:#fff;font-size:24px;font-weight:800;margin:6px 0 12px;line-height:1.35}#zofr .ztr-h b{color:#f5c26b}' +
    '#zofr .ztr-g{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:0 2px 12px}' +
    '#zofr .ztr-g div{border:1px solid rgba(245,194,107,.45);border-radius:12px;padding:8px 2px;color:#fff}' +
    '#zofr .ztr-g div.hot{background:#f5c26b;color:#111;border-color:#f5c26b}' +
    '#zofr .ztr-g i{display:block;font-style:normal;font-size:11px;opacity:.85}#zofr .ztr-g b{display:block;font-size:17px;margin:2px 0}#zofr .ztr-g s{text-decoration:none;font-size:10.5px;opacity:.85}' +
    '#zofr .ztr-s{color:#d1d5db;font-size:12px;margin-bottom:12px}' +
    '.ztr-c{direction:rtl;margin:-8px auto 10px;font-size:11.5px;font-weight:800;color:#0f766e;background:#f0fdfa;border:1px solid #99f6e4;border-radius:999px;padding:3px 8px;width:fit-content;max-width:100%;white-space:nowrap}' +
    '.ztr-pp{direction:rtl;padding:4px 12px 14px;font-family:Almarai,sans-serif}' +
    '.ztr-pp table{width:100%;border-collapse:separate;border-spacing:0 6px;font-size:14px}' +
    '.ztr-pp td{background:#fff;padding:9px 8px;border-top:1px solid #fed7aa;border-bottom:1px solid #fed7aa}.ztr-pp td:first-child{border-right:1px solid #fed7aa;border-radius:0 10px 10px 0;font-weight:800}.ztr-pp td:last-child{border-left:1px solid #fed7aa;border-radius:10px 0 0 10px;color:#15803d;font-weight:800;text-align:left}' +
    '.ztr-pp tr.hot td{background:#fff7ed;border-color:#f97316}.ztr-pp tr.hot td:first-child:after{content:" الأكتر طلباً ★";color:#c2410c;font-size:11px}' +
    '.ztr-pp .ztr-n{font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.6}.ztr-pp .ztr-x{font-size:13px;color:#9a3412;font-weight:700}' +
    '#ztr-bar{position:relative;overflow:hidden;direction:rtl;border:1px solid #fed7aa;border-radius:14px;padding:10px 12px 8px;margin:0 0 10px;background:linear-gradient(180deg,#fff7ed,#fff);font-family:Almarai,sans-serif}' +
    '#ztr-bar .h{font-size:14.5px;font-weight:800;color:#0f172a;line-height:1.5}#ztr-bar .h b{color:#fff;background:#f97316;border-radius:999px;padding:1px 9px;display:inline-block}' +
    '#ztr-bar .s{font-size:12px;color:#64748b;margin-top:2px}' +
    '#ztr-bar .st{display:flex;gap:5px;margin:9px 0 4px}#ztr-bar .st div{flex:1;text-align:center}' +
    '#ztr-bar .st span{display:block;height:7px;border-radius:9px;background:#e2e8f0}#ztr-bar .st .on span{background:linear-gradient(90deg,#14b8a6,#0d9488)}#ztr-bar .st .nx span{background:#fdba74}' +
    '#ztr-bar .st i{display:block;font-style:normal;font-size:10.5px;color:#94a3b8;font-weight:700;margin-top:3px}#ztr-bar .st b{display:block;font-size:11px;color:#94a3b8}' +
    '#ztr-bar .st .on i,#ztr-bar .st .on b{color:#0f766e}#ztr-bar .st .nx i,#ztr-bar .st .nx b{color:#c2410c}' +
    '#ztr-bar .l2{font-size:12.5px;font-weight:700;color:#0f766e;margin-top:4px}#ztr-bar .l2 b{font-size:14px}#ztr-bar .sh{font-size:12px;color:#334155;margin-top:2px}' +
    '#ztr-bar.ztr-up{animation:ztrUp .9s}@keyframes ztrUp{30%{box-shadow:0 0 0 4px rgba(249,115,22,.35);transform:scale(1.015)}}' +
    '#ztr-bar .ztr-sp{position:absolute;width:7px;height:7px;border-radius:50%;background:#f97316;pointer-events:none;animation:ztrSp .9s ease-out forwards}#ztr-bar .ztr-sp:nth-child(odd){background:#14b8a6}@keyframes ztrSp{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:translateY(-26px) scale(1.2)}}' +
    '@media (prefers-reduced-motion:no-preference){#ztr-bar .st .nx span{animation:ztrNx 1.4s ease-in-out 2}@keyframes ztrNx{50%{opacity:.45}}}' +
    '#zcap-st{display:none!important}' +
    '#ztr-bar .pk{display:flex;gap:6px;margin:9px 0 2px;overflow-x:auto;scrollbar-width:none;padding:2px 1px 4px}#ztr-bar .pk::-webkit-scrollbar{display:none}' +
    '#ztr-bar .pk button{position:relative;flex:none;width:42px;height:42px;border-radius:10px;border:2px solid #14b8a6;padding:0;overflow:hidden;background:#fff}' +
    '#ztr-bar .pk img{width:100%;height:100%;object-fit:cover}#ztr-bar .pk button.out{border-color:#e2e8f0;opacity:.55}' +
    '#ztr-bar .pk em{position:absolute;left:0;right:0;bottom:0;font:800 9.5px/14px Almarai,sans-serif;font-style:normal;color:#fff;background:rgba(13,148,136,.92);text-align:center}' +
    '#ztr-bar .pk button.hid:after{content:"";position:absolute;top:3px;left:3px;width:8px;height:8px;border-radius:50%;background:#f97316;box-shadow:0 0 0 2px #fff}' +
    '#ztr-bar .pk .slot{border:2px dashed #fb923c;background:#fff7ed;color:#c2410c}#ztr-bar .pk .slot b{display:block;font-size:20px;line-height:26px}#ztr-bar .pk .slot em{background:#f97316}' +
    '#ztr-bar .pk .more{flex:none;align-self:center;font:800 12px Almarai,sans-serif;color:#334155}' +
    '@media (prefers-reduced-motion:no-preference){#ztr-bar .pk .slot{animation:ztrSl 1.6s ease-in-out 2}@keyframes ztrSl{50%{transform:scale(1.08)}}}' +
    '.ztr-it{margin-top:4px;font-size:12px;font-weight:800;direction:rtl}.ztr-it span{display:inline-block;border-radius:8px;padding:2px 7px}.ztr-it .g{background:#f0fdf4;color:#15803d}.ztr-it .g s{color:#94a3b8;font-weight:400}.ztr-it .w{background:#f0fdfa;color:#0f766e}.ztr-it .o{background:#f1f5f9;color:#64748b}' +
    '#ztr-tot{direction:rtl;font-family:Almarai,sans-serif;margin:6px 0 2px;font-size:13px;color:#334155}' +
    '#ztr-tot div{display:flex;justify-content:space-between;padding:2px 0}#ztr-tot s{color:#94a3b8}#ztr-tot .g{color:#15803d;font-weight:800}#ztr-tot .f{font-weight:800;font-size:15px;color:#0f172a}';
  document.head.appendChild(css);

  function marquee() {
    document.querySelectorAll('#zella-marquee .zm-item').forEach(function (s) {
      if (/اشتري 2/.test(s.textContent) && s.textContent.indexOf('وفّر') < 0) s.textContent = 'وفّر أكتر لما تاخد أكتر: لحد 275 ج في كل برفيوم 🎁';
      else if (/Buy 2 Get 1/i.test(s.textContent)) s.textContent = 'Buy more, save more: up to 275 EGP off every perfume 🎁';
      else if (/شحن مجاني على الطلبات من/.test(s.textContent)) s.textContent = 'شحن مجاني من 4 برفيومز 🚚';
      else if (/Free shipping on orders from/i.test(s.textContent)) s.textContent = 'Free shipping from 4 perfumes 🚚';
    });
  }
  function banner() {
    var o = document.getElementById('zofr'); if (!o || o.querySelector('.ztr-b')) return;
    var b = document.createElement('div'); b.className = 'ztr-b';
    b.innerHTML = '<div class="ztr-k">وفّر أكتر لما تاخد أكتر</div>' +
      '<div class="ztr-h">كل ما تزوّد برفيوم<br><b>كل برفيوم يرخص</b></div>' +
      '<div class="ztr-g">' + [2, 3, 4, 5, 6].map(function (n) { return '<div' + (n === 3 ? ' class="hot"' : '') + '><i>' + n + ' برفيومز</i><b dir="ltr">−' + OFF[n] + '</b><s>ج للقطعة</s></div>'; }).join('') + '</div>' +
      '<div class="ztr-s">اخلط رجالي وحريمي براحتك، والخصم بيتحسب لوحده في السلة</div>';
    var bt = o.querySelector('.bt'); if (bt) b.appendChild(bt.cloneNode(true));
    o.appendChild(b); o.classList.add('ztr-on');
  }
  function cards() {
    document.querySelectorAll('main .home_grid_section_card a[href^="/products/"]').forEach(function (a) {
      var card = a.closest('.home_grid_section_card'); if (!card || card.querySelector('.ztr-c')) return;
      var p = prod(decodeURIComponent(a.getAttribute('href').split('/')[2] || '')); if (!p) return;
      if (!inOffer(p)) { card.dataset.ztr = '0'; return; }
      var row = a.querySelector('.flex.flex-wrap.justify-center'); if (!row) return;
      var d = document.createElement('div'); d.className = 'ztr-c';
      d.textContent = 'في العرض لحد ' + fmt(price(p) - MAXOFF) + ' ج';
      row.insertAdjacentElement('afterend', d);
    });
  }
  function pdp() {
    var m = location.pathname.match(/^\/products\/([^\/?#]+)/); if (!m) return;
    var row = document.querySelector('details.zof'); if (!row) return;
    var slug = decodeURIComponent(m[1]); if (row.dataset.ztr === slug) return;
    var p = prod(slug); if (!p) return;
    row.dataset.ztr = slug;
    var old = row.querySelector('.ztr-pp'); if (old) old.remove();
    var sum = row.querySelector('summary'), t = sum && [].slice.call(sum.querySelectorAll('span')).filter(function (s) { return /العرض/.test(s.textContent); })[0];
    if (t && t.childNodes[0]) t.childNodes[0].textContent = 'وفّر أكتر لما تاخد أكتر ';
    var box = document.createElement('div'); box.className = 'ztr-pp';
    if (!inOffer(p)) { box.innerHTML = '<div class="ztr-x">البرفيوم ده برا عرض «وفّر أكتر»، بسعره.</div>'; row.appendChild(box); return; }
    var P = price(p);
    box.innerHTML = '<table>' + [2, 3, 4, 5, 6].map(function (n) {
      return '<tr' + (n === 3 ? ' class="hot"' : '') + '><td>' + n + ' برفيومز</td><td>القطعة بـ ' + fmt(P - OFF[n]) + ' ج</td><td>وفّر ' + fmt(OFF[n] * n) + '</td></tr>';
    }).join('') + '</table>' +
      '<div class="ztr-n">اختار أي برفيومز رجالي أو حريمي من العرض (ممكن نفس البرفيوم)، والخصم بيتحسب لوحده في السلة. الأسعار هنا لو كلهم بسعر البرفيوم ده (' + fmt(P) + ' ج).</div>';
    row.appendChild(box);
  }
  var lastN = -1, lastSave = 0;
  function gainOf(n) { return off(n + 1) * (n + 1) - off(n) * n; }
  function countUp(el, from, to) {
    if (!el) return;
    if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmt(to); return; }
    var t0 = performance.now();
    (function step(t) { var k = Math.min(1, (t - t0) / 700); el.textContent = fmt(from + (to - from) * k); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  function sparkle(host) {
    if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (var i = 0; i < 12; i++) {
      var s = document.createElement('i'); s.className = 'ztr-sp';
      s.style.left = (10 + Math.random() * 80) + '%'; s.style.top = (20 + Math.random() * 50) + '%';
      s.style.animationDelay = (i * 35) + 'ms'; host.appendChild(s);
      setTimeout(function (x) { x.remove(); }.bind(null, s), 1200);
    }
  }
  function cart() {
    var list = document.querySelector('[data-cart="items-section"]');
    var bar = document.getElementById('ztr-bar'), tot = document.getElementById('ztr-tot');
    if (!list) { if (bar) bar.remove(); if (tot) tot.remove(); lastN = -1; return; }
    var n = 0, sumIn = 0, other = 0, rows = [];
    list.querySelectorAll('[data-cart="item"]').forEach(function (li) {
      var a = li.querySelector('a[href^="/products/"]'), q = +((li.querySelector('[data-cart="item-quantity"]') || {}).textContent || 1);
      var pr = +String((li.querySelector('[data-cart="item-price"]') || {}).textContent || '0').replace(/[^\d.]/g, '');
      var p = a && prod(decodeURIComponent(a.getAttribute('href').split('/')[2] || ''));
      var ok = inOffer(p);
      if (ok) { n += q; sumIn += pr * q; } else other += pr * q;
      rows.push({ li: li, ok: ok, pr: pr, q: q });
    });
    var each = off(n), save = each * n, gain = gainOf(n);
    var full = sumIn + other;
    /* 1) hook line: what ONE more perfume gives, in money */
    var hook, sub;
    if (n === 0) { hook = 'خد برفيومين من العرض ووفّر <b>200 ج</b> 🎁'; sub = 'وكل ما تزوّد، كل برفيوم يرخص أكتر'; }
    else if (n < 6) { hook = 'ضيف برفيوم كمان ووفّر <b>' + fmt(gain) + ' ج زيادة</b> 🎁'; sub = n === 1 ? 'التاني يخلّي القطعتين بخصم 100 ج لكل واحدة' : 'الخصم على كل برفيوم يزيد من ' + each + ' لـ ' + off(n + 1) + ' ج'; }
    else { hook = 'وصلت لأعلى خصم: <b>' + MAXOFF + ' ج في كل برفيوم</b> ✓'; sub = 'وأي برفيوم زيادة بيوفّرلك ' + MAXOFF + ' ج كمان'; }
    var line2 = n ? 'معاك ' + n + (n === 1 ? ' برفيوم' : ' برفيومز') + ' من العرض' + (save ? ' · وفّرت <b class="cu">' + fmt(save) + '</b> ج' : '') : '';
    /* 2) steps with the saving per perfume under each */
    var steps = [2, 3, 4, 5, 6].map(function (k) {
      var cls = n >= k ? 'on' : (k === Math.max(2, n + 1) && n < 6 ? 'nx' : '');
      return '<div class="' + cls + '"><span></span><i>' + k + (k === 6 ? '+' : '') + (k === 4 ? ' 🚚' : '') + '</i><b dir="ltr">−' + OFF[k] + '</b></div>';
    }).join('');
    /* 3) shipping */
    /* free shipping by COUNT (owner 2026-12-04: from 4 pieces, not by amount); counts every piece in the cart */
    var all = rows.reduce(function (a, r) { return a + r.q; }, 0), SHIPN = 4;
    var ship = all >= SHIPN ? 'الشحن مجاني على طلبك 🚚' : 'فاضلك ' + (SHIPN - all === 1 ? 'برفيوم واحد' : SHIPN - all === 2 ? 'برفيومين' : (SHIPN - all) + ' برفيومز') + ' والشحن يبقى مجاني 🚚';
    /* 2b) picture strip (from the live cart-plus strip): one picture per piece, its discount on it, out-of-offer grey,
       orange dot = row under the fold, then an empty slot showing what the NEXT perfume brings; tap = go to that row */
    var sc = list.closest('.overflow-y-auto') || list, box = sc.getBoundingClientRect(), pics = [];
    rows.forEach(function (r, i) {
      var im = r.li.querySelector('img'), rr = r.li.getBoundingClientRect(), hid = rr.bottom - box.bottom > rr.height * 0.4;
      for (var k = 0; k < r.q; k++) pics.push('<button type="button" data-i="' + i + '" class="' + (r.ok ? 'ok' : 'out') + (hid ? ' hid' : '') + '"><img src="' + (im ? im.src : '') + '" alt="">' + (r.ok && each ? '<em dir="ltr">−' + each + '</em>' : '') + '</button>');
    });
    if (pics.length > 9) pics = pics.slice(0, 8).concat('<span class="more">+' + (pics.length - 8) + '</span>');
    var slot = n < 6 ? '<button type="button" class="slot" data-go="1"><b>+</b><em dir="ltr">−' + off(Math.max(2, n + 1)) + '</em></button>' : '';
    var strip = '<div class="pk">' + pics.join('') + slot + '</div>';
    var html = '<div class="h">' + hook + '</div><div class="s">' + sub + '</div>' + strip + '<div class="st">' + steps + '</div>' +
      (line2 ? '<div class="l2">' + line2 + '</div>' : '') + '<div class="sh">' + ship + '</div>';
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'ztr-bar'; list.insertBefore(bar, list.firstChild);
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('.pk button'); if (!b) return;
        if (b.dataset.go) { var c = document.querySelector('[data-cart="continue-shopping"]') || document.querySelector('[data-cart="close-button"]'); if (c) c.click(); return; }
        var li = document.querySelectorAll('[data-cart="item"]')[+b.dataset.i], s2 = li && li.closest('.overflow-y-auto'); if (!li || !s2) return;
        s2.scrollBy({ top: li.getBoundingClientRect().top - s2.getBoundingClientRect().top - 200, behavior: 'smooth' });
        if (li.animate) li.animate([{ background: '#fff7ed' }, { background: 'rgba(255,247,237,0)' }], { duration: 900 });
      });
      bar.dataset.h = ''; setTimeout(function () { var pill = bar.querySelector('.h b'); if (pill && !matchMedia('(prefers-reduced-motion: reduce)').matches) pill.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)', boxShadow: '0 0 0 6px rgba(249,115,22,.25)' }, { transform: 'scale(1)' }], { duration: 650 }); }, 800);
    }
    if (bar.dataset.h !== html) {
      bar.innerHTML = html; bar.dataset.h = html;
      countUp(bar.querySelector('.cu'), lastN >= 0 ? lastSave : save, save);
      if (lastN >= 0 && n > lastN && n >= 2) { bar.classList.remove('ztr-up'); void bar.offsetWidth; bar.classList.add('ztr-up'); sparkle(bar); }
      lastN = n; lastSave = save;
    }
    /* 4) every row says what it costs now */
    rows.forEach(function (r) {
      var host = r.li.querySelector('[data-cart="item-info"]'); if (!host) return;
      var t = host.querySelector('.ztr-it'); if (!t) { t = document.createElement('div'); t.className = 'ztr-it'; host.appendChild(t); }
      var h;
      if (!r.ok) h = '<span class="o">برا العرض</span>';
      else if (n < 2) h = '<span class="w">في العرض ✓ مع برفيوم كمان يبقى بـ ' + fmt(r.pr - OFF[2]) + ' ج</span>';
      else h = '<span class="g"><s>' + fmt(r.pr) + '</s> ' + fmt(r.pr - each) + ' ج للقطعة · وفّرت ' + fmt(each * r.q) + ' ✓</span>';
      if (t.dataset.h !== h) { t.innerHTML = h; t.dataset.h = h; }
    });
    /* 5) totals with the sum shown */
    var foot = document.querySelector('[data-cart="footer"]');
    if (foot) {
      if (!tot) { tot = document.createElement('div'); tot.id = 'ztr-tot'; foot.insertBefore(tot, foot.firstChild); }
      var th = save ? '<div><span>سعرهم العادي</span><s>' + fmt(full) + ' ج</s></div><div class="g"><span>خصم العرض (' + n + ' × ' + each + ')</span><span>− ' + fmt(save) + ' ج</span></div><div class="f"><span>الإجمالي</span><span>' + fmt(full - save) + ' ج</span></div>' : '';
      if (tot.dataset.h !== th) { tot.innerHTML = th; tot.dataset.h = th; }
    }
  }
  function run() { try { marquee(); banner(); cards(); pdp(); cart(); } catch (e) { } }
  setInterval(run, 400); run();
})();
