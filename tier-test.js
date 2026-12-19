/* tier2-prev.js — PREVIEW only (2026-12-04): offer = idea 1 + idea 2. Prices never change, no piece under 550.
   Every Men/Women perfume (not mini, Luxury included) is in the offer (owner, after his brother's check).
   1) by how many offer perfumes are in the cart, each piece gets off: 2 → 50, 3 → 100, 4 → 150, 5+ → 200,
      but never below 550 (a 600 perfume gets at most 50, a 550 one none: it still counts and gets the gifts).
   2) gifts: 2 pieces → free shipping, 3 → a mini free, 5 → a second mini.
   Cart v3 (owner: «الكلام جوه كتير»): one hook line, pictures, a thin progress line, one result line; rows show only
   «~~750~~ 600 ج ✓». Display only: checkout maths are still the live BOGO ones. */
(function () {
  if (window.__zTierPrev) return; window.__zTierPrev = 1;
  var OFF = { 2: 50, 3: 100, 4: 150, 5: 200 }, MAXOFF = 200, FLOOR = 550;
  var GIFT = { 2: 'شحن مجاني', 3: 'ميني هدية', 5: 'ميني تاني' }, GIC = { 2: '🚚', 3: '🎁', 5: '🎁' };
  function off(n) { return n >= 5 ? MAXOFF : (OFF[n] || 0); }
  function cut(P, n) { return Math.max(0, Math.min(off(n), P - FLOOR)); }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function pieces(k) { return k === 1 ? 'برفيوم واحد' : k === 2 ? 'برفيومين' : k + ' برفيومز'; }
  function cat() { try { return JSON.parse(localStorage.getItem('zella-all-products-ls2')).l || []; } catch (e) { try { return JSON.parse(sessionStorage.getItem('zella-all-products4')) || []; } catch (x) { return []; } } }
  var bySlug = null;
  function prod(slug) {
    if (!bySlug) { var l = cat(); if (!l.length) return null; bySlug = {}; l.forEach(function (p) { bySlug[String(p.s).toLowerCase()] = p; }); }
    return bySlug[String(slug || '').toLowerCase()] || null;
  }
  function price(p) { return p.sp && p.sp < p.p ? p.sp : p.p; }
  function inOffer(p) { return !!p && /[mw]/.test(p.x || '') && !/mini/i.test(p.n); }
  function rm() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }

  var css = document.createElement('style'); css.id = 'ztr-css';
  css.textContent =
    '#zella-bogo-bar,#zella-totals,.zb-tag,.zb-tag-out,[data-c^="zb-tag"],.zcap-t,#zcap-st,details.zof>:not(summary):not(.ztr-pp){display:none!important}' +
    '#zofr.ztr-on>:not(.ztr-b){display:none!important}' +
    '#zofr .ztr-b{direction:rtl;text-align:center;font-family:Almarai,sans-serif}' +
    '#zofr .ztr-k{color:#f5c26b;font-size:12px;letter-spacing:.12em;font-weight:800}' +
    '#zofr .ztr-h{color:#fff;font-size:24px;font-weight:800;margin:6px 0 12px;line-height:1.35}#zofr .ztr-h b{color:#f5c26b}' +
    '#zofr .ztr-g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 2px 12px}' +
    '#zofr .ztr-g div{border:1px solid rgba(245,194,107,.45);border-radius:12px;padding:8px 2px;color:#fff}#zofr .ztr-g div.hot{background:#f5c26b;color:#111;border-color:#f5c26b}' +
    '#zofr .ztr-g i{display:block;font-style:normal;font-size:11px;opacity:.85}#zofr .ztr-g b{display:block;font-size:17px;margin:2px 0}#zofr .ztr-g s{text-decoration:none;font-size:10.5px;opacity:.85}' +
    '#zofr .ztr-g u{display:block;text-decoration:none;font-size:10.5px;font-weight:800;color:#f5c26b;margin-top:3px}#zofr .ztr-g div.hot u{color:#9a3412}' +
    '#zofr .ztr-s{color:#d1d5db;font-size:12px;margin-bottom:12px}' +
    '.ztr-c{direction:rtl;margin:-8px auto 10px;font-size:11.5px;font-weight:800;color:#0f766e;background:#f0fdfa;border:1px solid #99f6e4;border-radius:999px;padding:3px 8px;width:fit-content;max-width:100%;white-space:nowrap}' +
    '.ztr-pp{direction:rtl;padding:4px 12px 14px;font-family:Almarai,sans-serif}' +
    '.ztr-pp table{width:100%;border-collapse:separate;border-spacing:0 6px;font-size:14px}' +
    '.ztr-pp td{background:#fff;padding:9px 8px;border-top:1px solid #fed7aa;border-bottom:1px solid #fed7aa;white-space:nowrap}.ztr-pp td:first-child{border-right:1px solid #fed7aa;border-radius:0 10px 10px 0;font-weight:800}.ztr-pp td:last-child{border-left:1px solid #fed7aa;border-radius:10px 0 0 10px;text-align:left}' +
    '.ztr-pp td.gt{color:#c2410c;font-weight:800;font-size:12.5px}' +
    '.ztr-pp tr.hot td{background:#fff7ed;border-color:#f97316}.ztr-pp tr.hot td:first-child:after{content:" الأكتر طلباً ★";color:#c2410c;font-size:11px}' +
    '.ztr-pp .ztr-n{font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.6;white-space:normal}' +
    /* cart bar: short */
    '#ztr-bar{position:relative;overflow:hidden;direction:rtl;border:1px solid #fed7aa;border-radius:14px;padding:9px 11px 8px;margin:0 0 10px;background:linear-gradient(180deg,#fff7ed,#fff);font-family:Almarai,sans-serif}' +
    '#ztr-bar .h{font-size:14px;font-weight:800;color:#0f172a;line-height:1.5}#ztr-bar .h b{color:#fff;background:#f97316;border-radius:999px;padding:1px 9px;display:inline-block}' +
    '#ztr-bar .pk{display:flex;gap:6px;margin:8px 0 0;overflow-x:auto;scrollbar-width:none;padding:2px 1px 2px}#ztr-bar .pk::-webkit-scrollbar{display:none}' +
    '#ztr-bar .pk button{position:relative;flex:none;width:36px;height:36px;border-radius:9px;border:2px solid #14b8a6;padding:0;overflow:hidden;background:#fff}' +
    '#ztr-bar .pk img{width:100%;height:100%;object-fit:cover}' +
    '#ztr-bar .pk em{position:absolute;left:0;right:0;bottom:0;font:800 9px/12px Almarai,sans-serif;font-style:normal;color:#fff;background:rgba(13,148,136,.92);text-align:center}' +
    '#ztr-bar .pk button.hid:after{content:"";position:absolute;top:2px;left:2px;width:7px;height:7px;border-radius:50%;background:#f97316;box-shadow:0 0 0 2px #fff}' +
    '#ztr-bar .pk .slot{border:2px dashed #fb923c;background:#fff7ed;color:#c2410c;font:800 18px/30px Almarai,sans-serif}' +
    '#ztr-bar .pk .more{flex:none;align-self:center;font:800 12px Almarai,sans-serif;color:#334155}' +
    '#ztr-bar .st{display:flex;gap:4px;margin:8px 0 0}#ztr-bar .st span{flex:1;height:6px;border-radius:9px;background:#e2e8f0}#ztr-bar .st span.on{background:linear-gradient(90deg,#14b8a6,#0d9488)}#ztr-bar .st span.nx{background:#fdba74}' +
    '#ztr-bar .r{font-size:12.5px;font-weight:800;color:#0f766e;margin-top:6px}' +
    '#ztr-bar.ztr-up{animation:ztrUp .9s}@keyframes ztrUp{30%{box-shadow:0 0 0 4px rgba(249,115,22,.35);transform:scale(1.015)}}' +
    '#ztr-bar .ztr-sp{position:absolute;width:7px;height:7px;border-radius:50%;background:#f97316;pointer-events:none;animation:ztrSp .9s ease-out forwards}#ztr-bar .ztr-sp:nth-child(odd){background:#14b8a6}@keyframes ztrSp{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:translateY(-26px) scale(1.2)}}' +
    '@media (prefers-reduced-motion:no-preference){#ztr-bar .st span.nx{animation:ztrNx 1.4s ease-in-out 2}@keyframes ztrNx{50%{opacity:.45}}#ztr-bar .pk .slot{animation:ztrSl 1.6s ease-in-out 2}@keyframes ztrSl{50%{transform:scale(1.08)}}}' +
    '.ztr-it{margin-top:3px;font-size:12px;font-weight:800;direction:rtl;color:#15803d}.ztr-it s{color:#94a3b8;font-weight:400;margin-inline-end:4px}' +
    '#ztr-tot{direction:rtl;font-family:Almarai,sans-serif;margin:6px 0 2px;font-size:13px;color:#334155}' +
    '#ztr-tot div{display:flex;justify-content:space-between;padding:2px 0}#ztr-tot s{color:#94a3b8}#ztr-tot .g{color:#15803d;font-weight:800}#ztr-tot .f{font-weight:800;font-size:15px;color:#0f172a}';
  document.head.appendChild(css);

  function marquee() {
    document.querySelectorAll('#zella-marquee .zm-item').forEach(function (s) {
      if (/اشتري 2/.test(s.textContent) && s.textContent.indexOf('وفّر') < 0) s.textContent = 'خد أكتر وفّر أكتر: لحد 200 ج على كل برفيوم + هدايا 🎁';
      else if (/Buy 2 Get 1/i.test(s.textContent)) s.textContent = 'Buy more, save more: up to 200 EGP off every perfume + gifts 🎁';
      else if (/شحن مجاني على الطلبات من/.test(s.textContent)) s.textContent = 'شحن مجاني من برفيومين 🚚';
      else if (/Free shipping on orders from/i.test(s.textContent)) s.textContent = 'Free shipping from 2 perfumes 🚚';
    });
  }
  function banner() {
    var o = document.getElementById('zofr'); if (!o || o.querySelector('.ztr-b')) return;
    var b = document.createElement('div'); b.className = 'ztr-b';
    b.innerHTML = '<div class="ztr-k">خد أكتر · وفّر أكتر · هدايا</div>' +
      '<div class="ztr-h">كل ما تزوّد برفيوم<br><b>يرخص… وتاخد هدايا</b></div>' +
      '<div class="ztr-g">' + [2, 3, 4, 5].map(function (n) { return '<div' + (n === 3 ? ' class="hot"' : '') + '><i>' + n + (n === 5 ? ' وأكتر' : ' برفيومز') + '</i><b dir="ltr">−' + OFF[n] + '</b><s>ج للقطعة</s>' + (GIFT[n] ? '<u>+ ' + GIFT[n] + '</u>' : '<u>&nbsp;</u>') + '</div>'; }).join('') + '</div>' +
      '<div class="ztr-s">اخلط رجالي وحريمي براحتك، والخصم والهدايا بيتحسبوا لوحدهم في السلة</div>';
    var bt = o.querySelector('.bt'); if (bt) b.appendChild(bt.cloneNode(true));
    o.appendChild(b); o.classList.add('ztr-on');
  }
  function cards() {
    document.querySelectorAll('main .home_grid_section_card a[href^="/products/"]').forEach(function (a) {
      var card = a.closest('.home_grid_section_card'); if (!card || card.querySelector('.ztr-c')) return;
      var p = prod(decodeURIComponent(a.getAttribute('href').split('/')[2] || '')); if (!inOffer(p)) return;
      var row = a.querySelector('.flex.flex-wrap.justify-center'); if (!row) return;
      var d = document.createElement('div'); d.className = 'ztr-c';
      var P = price(p), low = P - cut(P, 5);
      d.textContent = low < P ? 'في العرض لحد ' + fmt(low) + ' ج' : 'في العرض + هدايا 🎁';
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
    var sum = row.querySelector('summary'), t = sum && [].slice.call(sum.querySelectorAll('span')).filter(function (s) { return /العرض|وفّر/.test(s.textContent); })[0];
    if (t && t.childNodes[0]) t.childNodes[0].textContent = 'خد أكتر وفّر أكتر ';
    var box = document.createElement('div'); box.className = 'ztr-pp';
    if (!inOffer(p)) { box.innerHTML = '<div class="ztr-n">البرفيوم ده برا العرض، بسعره.</div>'; row.appendChild(box); return; }
    var P = price(p), anyCut = cut(P, 2) > 0;
    box.innerHTML = '<table>' + [2, 3, 4, 5].map(function (n) {
      var g = GIFT[n] ? (n === 2 ? '' : '+ ') + GIFT[n] + ' ' + GIC[n] : '';
      return '<tr' + (n === 3 ? ' class="hot"' : '') + '><td>' + n + (n === 5 ? ' وأكتر' : ' برفيومز') + '</td>' +
        (anyCut ? '<td>القطعة بـ ' + fmt(P - cut(P, n)) + ' ج</td>' : '') + '<td class="gt">' + g + '</td></tr>';
    }).join('') + '</table>' +
      '<div class="ztr-n">اختار أي برفيومز رجالي أو حريمي (ممكن نفس البرفيوم)، والخصم والهدايا بيتحسبوا لوحدهم في السلة.</div>';
    row.appendChild(box);
  }

  var lastN = -1;
  function sparkle(host) {
    if (!host || rm()) return;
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
    var n = 0, all = 0, full = 0, rows = [];
    list.querySelectorAll('[data-cart="item"]').forEach(function (li) {
      var a = li.querySelector('a[href^="/products/"]'), q = +((li.querySelector('[data-cart="item-quantity"]') || {}).textContent || 1);
      var pr = +String((li.querySelector('[data-cart="item-price"]') || {}).textContent || '0').replace(/[^\d.]/g, '');
      var p = a && prod(decodeURIComponent(a.getAttribute('href').split('/')[2] || ''));
      var c = inOffer(p); if (c) n += q; all += q; full += pr * q;
      rows.push({ li: li, c: c, pr: pr, q: q });
    });
    function saveAt(k) { return rows.reduce(function (s, r) { return s + (r.c ? cut(r.pr, k) * r.q : 0); }, 0); }
    var save = saveAt(n), minis = (n >= 3 ? 1 : 0) + (n >= 5 ? 1 : 0), shipFree = all >= 2;
    /* ONE hook line: what the next perfume brings (assumes a 750+ one: +off(n+1) for it) */
    var hook;
    if (n === 0) hook = 'خد برفيومين: <b>شحن مجاني + خصم</b> 🎁';
    else if (n < 5) {
      var gain = saveAt(n + 1) - save + off(n + 1), g = GIFT[n + 1];
      hook = 'ضيف برفيوم كمان: <b>وفّر ' + fmt(gain) + ' ج</b>' + (g ? ' + ' + g + ' ' + GIC[n + 1] : '');
    } else hook = 'وصلت لأعلى عرض ✓ <b>200 ج على كل برفيوم</b>';
    /* ONE result line: saving + gifts already won */
    var won = []; if (save) won.push('وفّرت ' + fmt(save) + ' ج'); if (shipFree) won.push('شحن مجاني'); if (minis) won.push(minis === 2 ? 'ميني هديتين' : 'ميني هدية');
    var result = won.length ? '✓ ' + won.join(' · ') : '';
    /* pictures: discount on each, dashed slot for the next one */
    var sc = list.closest('.overflow-y-auto') || list, box = sc.getBoundingClientRect(), pics = [];
    rows.forEach(function (r, i) {
      var im = r.li.querySelector('img'), rr = r.li.getBoundingClientRect(), hid = rr.bottom - box.bottom > rr.height * 0.4, c2 = r.c ? cut(r.pr, n) : 0;
      for (var k = 0; k < r.q; k++) pics.push('<button type="button" data-i="' + i + '"' + (hid ? ' class="hid"' : '') + ' style="' + (r.c ? '' : 'border-color:#e2e8f0;opacity:.55') + '"><img src="' + (im ? im.src : '') + '" alt="">' + (c2 ? '<em dir="ltr">−' + c2 + '</em>' : '') + '</button>');
    });
    if (pics.length > 9) pics = pics.slice(0, 8).concat('<span class="more">+' + (pics.length - 8) + '</span>');
    var slot = n < 5 ? '<button type="button" class="slot" data-go="1">+</button>' : '';
    var steps = [2, 3, 4, 5].map(function (k) { return '<span class="' + (n >= k ? 'on' : (k === Math.max(2, n + 1) && n < 5 ? 'nx' : '')) + '"></span>'; }).join('');
    var html = '<div class="h">' + hook + '</div><div class="pk">' + pics.join('') + slot + '</div><div class="st">' + steps + '</div>' + (result ? '<div class="r">' + result + '</div>' : '');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'ztr-bar'; list.insertBefore(bar, list.firstChild);
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('.pk button'); if (!b) return;
        if (b.dataset.go) { var c = document.querySelector('[data-cart="continue-shopping"]') || document.querySelector('[data-cart="close-button"]'); if (c) c.click(); return; }
        var li = document.querySelectorAll('[data-cart="item"]')[+b.dataset.i], s2 = li && li.closest('.overflow-y-auto'); if (!li || !s2) return;
        s2.scrollBy({ top: li.getBoundingClientRect().top - s2.getBoundingClientRect().top - 200, behavior: 'smooth' });
        if (li.animate) li.animate([{ background: '#fff7ed' }, { background: 'rgba(255,247,237,0)' }], { duration: 900 });
      });
      setTimeout(function () { var pill = bar.querySelector('.h b'); if (pill && !rm()) pill.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)', boxShadow: '0 0 0 6px rgba(249,115,22,.25)' }, { transform: 'scale(1)' }], { duration: 650 }); }, 800);
    }
    if (bar.dataset.h !== html) {
      bar.innerHTML = html; bar.dataset.h = html;
      if (lastN >= 0 && n > lastN && n >= 2) { bar.classList.remove('ztr-up'); void bar.offsetWidth; bar.classList.add('ztr-up'); sparkle(bar); }
      lastN = n;
    }
    /* rows: only the new price */
    rows.forEach(function (r) {
      var host = r.li.querySelector('[data-cart="item-info"]'); if (!host) return;
      var t = host.querySelector('.ztr-it'); if (!t) { t = document.createElement('div'); t.className = 'ztr-it'; host.appendChild(t); }
      var c2 = r.c ? cut(r.pr, n) : 0;
      var h = !r.c ? '<span style="color:#64748b">برا العرض</span>' : c2 ? '<s>' + fmt(r.pr) + '</s>' + fmt(r.pr - c2) + ' ج ✓' : 'في العرض ✓';
      if (t.dataset.h !== h) { t.innerHTML = h; t.dataset.h = h; }
    });
    /* totals: short */
    var foot = document.querySelector('[data-cart="footer"]');
    if (foot) {
      if (!tot) { tot = document.createElement('div'); tot.id = 'ztr-tot'; foot.insertBefore(tot, foot.firstChild); }
      var th = save || minis ? '<div><span>سعرهم العادي</span><s>' + fmt(full) + ' ج</s></div>' +
        (save ? '<div class="g"><span>خصم العرض</span><span>− ' + fmt(save) + ' ج</span></div>' : '') +
        (minis ? '<div class="g"><span>' + (minis === 2 ? 'ميني هديتين' : 'ميني هدية') + ' 🎁</span><span>مجاناً</span></div>' : '') +
        '<div class="f"><span>الإجمالي' + (shipFree ? ' · شحن مجاني' : '') + '</span><span>' + fmt(full - save) + ' ج</span></div>' : '';
      if (tot.dataset.h !== th) { tot.innerHTML = th; tot.dataset.h = th; }
    }
  }
  function run() { try { marquee(); banner(); cards(); pdp(); cart(); } catch (e) { } }
  setInterval(run, 400); run();
})();
