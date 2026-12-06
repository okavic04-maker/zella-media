/* Zella — offer-nudge (LIVE 2026-12-06, owner «الاتنين»). Two ways to turn a one-piece order into an offer order:
   A) /checkout: one line right above «إتمام الطلب» with a tick box: «ضيف <perfume> بـ <what it really adds> ج.م بس 🎁»
      (the price shown = how much the total goes up, after EasyOrders' discount). Tick = add to cart, untick = remove it.
   B) product page: tapping «اضغط هنا للشراء» with no offer piece in the cart first opens a sheet
      «عارف إن القطعة التانية بنص التمن؟» + 3 example perfumes with their real price; «اختار من الرجالي/الحريمي»
      (by the perfume's gender) puts this perfume in the cart and opens that collection (an example opens its page);
      «لأ، كمّل بقطعة واحدة» goes on to the checkout as before (owner 2026-12-06: don't pick for him, let him choose). «لأ» = not again this visit.
   Offer = Men/Women pieces. 1 piece -> 2nd half price; 2, 5, 8 -> next one free; otherwise nothing is shown (an extra piece
   would add no discount: EasyOrders' two discounts don't combine). Suggestions = closest by notes (notes.json), same gender,
   available, not minis, not in the cart. */
(function () {
  if (window.__zNudge) return; window.__zNudge = 1;
  var GROUPS = [['eed6365c-4905-402f-8821-db78741bd33f', 'm'], ['551a0087-fe26-4fcf-b4ac-8f4083704041', 'w']];
  var API = 'https://api.easy-orders.net/api/v1/';
  var listP = null, notesP = null, qc = null;
  function clarity(ev) { try { if (window.clarity) window.clarity('event', ev); } catch (e) {} }
  function guest() { try { return JSON.parse(localStorage.getItem('guest-id')).state || {}; } catch (e) { return {}; } }
  function money(n) { return Math.round(n).toLocaleString('en-US'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { return p.sp && p.sp < p.p ? p.sp : p.p; }
  function hdr(g) { return { 'Content-Type': 'application/json', 'Accept': 'application/json, text/plain, */*', 'currencyId': g.currencyId, 'Currency-Id': g.currencyId }; }
  function loadList() {
    if (listP) return listP;
    try { var lc = JSON.parse(localStorage.getItem('zella-all-products-ls2') || 'null'); if (lc && lc.l && lc.l.length && Date.now() - lc.t < 1800000) return (listP = Promise.resolve(lc.l.filter(function (p) { return p.g === 'mw'; }))); } catch (e) {}
    listP = Promise.all(GROUPS.map(function (g) {
      return fetch(API + 'products?limit=500&page=1&fields=id,name,slug,thumb,price,sale_price,hidden,quantity,track_stock,disable_orders_for_no_stock&category_id=' + g[0])
        .then(function (r) { return r.json(); })
        .then(function (j) { return (j.data || []).filter(function (p) { return !p.hidden; }).map(function (p) { return { i: p.id, n: p.name.trim(), s: p.slug, t: p.thumb, p: p.price, sp: p.sale_price, g: 'mw', x: g[1], out: p.track_stock && p.disable_orders_for_no_stock && p.quantity <= 0 ? 1 : 0 }; }); });
    })).then(function (ls) { var seen = {}, out = []; ls.forEach(function (l) { l.forEach(function (p) { if (!seen[p.s]) { seen[p.s] = p; out.push(p); } else if (seen[p.s].x.indexOf(p.x) < 0) seen[p.s].x += p.x; }); }); return out; })
      .catch(function () { listP = null; return []; });
    return listP;
  }
  function loadNotes() {
    if (notesP) return notesP;
    var day = new Date().toISOString().slice(0, 10);
    try { var c = JSON.parse(localStorage.getItem('zrel-notes-v1') || 'null'); if (c && c.day === day && c.d && c.d.p) return (notesP = Promise.resolve(c.d)); } catch (e) {}
    notesP = fetch('https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@main/notes.json?d=' + day).then(function (r) { return r.json(); })
      .then(function (d) { try { localStorage.setItem('zrel-notes-v1', JSON.stringify({ day: day, d: d })); } catch (e) {} return d; }).catch(function () { return null; });
    return notesP;
  }
  function picks(base, list, skip, N, k) {
    var cx = base.x || 'mw', mp = price(base) || 1;
    var pool = list.filter(function (p) { return !p.out && !skip[p.i] && p.i !== base.i && !/mini|ميني/i.test(p.n) && (!p.x || p.x.split('').some(function (g) { return cx.indexOf(g) >= 0; })); });
    var tiers = function (s) { var v = N && N.p[String(s).toLowerCase()]; return v ? v.split('|').map(function (t) { return t ? t.split(',') : []; }) : null; };
    var mine = tiers(base.s), hits = [];
    if (mine) {
      var df = {}, total = 0, my = {};
      Object.keys(N.p).forEach(function (key) { total++; var seen = {}; N.p[key].split(/[|,]/).forEach(function (id) { if (id && !seen[id]) { seen[id] = 1; df[id] = (df[id] || 0) + 1; } }); });
      mine.forEach(function (t, i) { t.forEach(function (id) { my[id] = Math.max(my[id] || 0, i === 2 ? 1.3 : 1); }); });
      pool.forEach(function (p) { var t = tiers(p.s); if (!t) return; var seen = {}, sc = 0; t.forEach(function (a) { a.forEach(function (id) { if (my[id] && !seen[id]) { seen[id] = 1; sc += Math.log(total / df[id]) * my[id]; } }); }); if (sc > 0) hits.push({ p: p, v: sc - Math.abs(price(p) - mp) / mp * 1.5 }); });
      hits.sort(function (a, b) { return b.v - a.v; });
    }
    var out = hits.slice(0, k).map(function (h) { return h.p; });
    if (out.length < k) pool.slice().sort(function (a, b) { return Math.abs(price(a) - mp) - Math.abs(price(b) - mp); }).forEach(function (p) { if (out.length < k && out.indexOf(p) < 0) out.push(p); });
    return out;
  }
  // EasyOrders: exactly 2 offer pieces -> cheaper one half price; 3+ -> one free per 3 (the cheapest ones)
  function disc(prices) { var a = prices.slice().sort(function (x, y) { return x - y; }), n = a.length; if (n === 2) return a[0] / 2; var d = 0; for (var i = 0; i < Math.floor(n / 3); i++) d += a[i]; return d; }
  function extraFor(prices, s) { var sum = prices.reduce(function (t, v) { return t + v; }, 0); return (sum + s - disc(prices.concat([s]))) - (sum - disc(prices)); }
  function modeFor(n) { return n === 1 ? 'half' : n % 3 === 2 ? 'free' : ''; }
  function findQC() {
    if (qc) return qc;
    var root = document.getElementById('__next'); if (!root) return null;
    var key = Object.keys(root).filter(function (k) { return k.indexOf('__reactContainer') === 0; })[0];
    var f = key && root[key]; if (f && f.stateNode && f.stateNode.current) f = f.stateNode.current;
    var st = [f], n = 0;
    while (st.length && n < 6000) { var x = st.pop(); n++; if (!x) continue; var pr = x.memoizedProps; if (pr && pr.client && typeof pr.client.invalidateQueries === 'function') { qc = pr.client; break; } if (x.child) st.push(x.child); if (x.sibling) st.push(x.sibling); }
    return qc;
  }
  function refresh() { var c = findQC(); if (c) c.invalidateQueries({ queryKey: ['cart-items'] }); }
  function getCart() { var g = guest(); if (!g.guestId) return Promise.resolve([]); return fetch(API + 'cart-items/guest?guest_id=' + g.guestId, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { return Array.isArray(j) ? j : (j && j.data) || []; }).catch(function () { return []; }); }
  function addItem(p) {
    var g = guest(); if (!g.guestId) return Promise.reject();
    return fetch(API + 'cart-items/guest', { method: 'POST', headers: hdr(g), body: JSON.stringify({ product_id: p.i, quantity: 1, guest_id: g.guestId }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json().catch(function () { return {}; }); })
      .then(function (j) {
        try { if (window.ttq) window.ttq.track('AddToCart', { content_id: p.i, value: price(p), currency: 'EGP' }); } catch (e) {}
        try { if (window.fbq) window.fbq('track', 'AddToCart', { content_ids: [p.i], content_type: 'product', value: price(p), currency: 'EGP' }); } catch (e) {}
        return j && (j.id || (j.data && j.data.id));
      });
  }
  function removeItem(id) { var g = guest(); return fetch(API + 'cart-items/' + id, { method: 'PATCH', headers: hdr(g), body: JSON.stringify({ quantity: 0 }) }); }
  function offerState(cart, list) {
    var byId = {}; list.forEach(function (p) { byId[p.i] = p; });
    var st = { prices: [], inCart: {}, base: null, all: 0 };
    cart.forEach(function (c) { var q = c.quantity || 1; st.all += q; st.inCart[c.product_id] = c.id; var p = byId[c.product_id]; if (p) { for (var i = 0; i < q; i++) st.prices.push(price(p)); st.base = p; } });
    return st;
  }

  var CSS = '#zbump{display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:8px 10px;border:1.5px dashed #fdba74;background:#fff7ed;border-radius:14px;cursor:pointer;direction:rtl;font-family:Almarai,inherit;text-align:right;-webkit-tap-highlight-color:transparent}' +
    '#zbump .zb-x{flex:0 0 22px;height:22px;border:2px solid #f97316;border-radius:6px;background:#fff;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;font-weight:900}' +
    '#zbump img{flex:0 0 44px;width:44px;height:44px;border-radius:9px;object-fit:cover;background:#f3f3f3}' +
    '#zbump .zb-t{flex:1;min-width:0;font-size:13.5px;line-height:1.45;color:#111;font-weight:700}#zbump .zb-t b{color:#f97316}' +
    '#zbump .zb-t small{display:block;font-size:11.5px;color:#6b7280;font-weight:400}#zbump .zb-t s{color:#9ca3af}' +
    '#zbump .zb-nm{unicode-bidi:isolate;direction:ltr;display:inline}' +
    '#zbump.on{border-style:solid;border-color:#14b8a6;background:#f0fdfa}#zbump.on .zb-x{background:#14b8a6;border-color:#14b8a6}#zbump.on .zb-t b{color:#0f766e}' +
    '#zbump.wait{opacity:.6;pointer-events:none}' +
    '#zbs-o{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .2s}#zbs-o.in{opacity:1}' +
    '#zbs{width:100%;max-width:480px;background:#fff;border-radius:22px 22px 0 0;padding:10px 16px calc(16px + env(safe-area-inset-bottom));direction:rtl;font-family:Almarai,inherit;transform:translateY(40px);transition:transform .25s}#zbs-o.in #zbs{transform:none}' +
    '#zbs .zbs-g{width:40px;height:4px;border-radius:2px;background:#e5e7eb;margin:0 auto 10px}' +
    '#zbs .zbs-h{font-size:17px;font-weight:800;color:#111;line-height:1.5}#zbs .zbs-h b{color:#f97316}' +
    '#zbs .zbs-s{font-size:12.5px;color:#6b7280;margin-top:2px}' +
    '#zbs .zbs-r{display:flex;gap:10px;margin:14px 0}' +
    '#zbs .zbs-c{flex:1 1 0;min-width:0;border:1.5px solid #eee;border-radius:14px;padding:8px;text-align:center}' +
    '#zbs .zbs-c img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;background:#f3f3f3}' +
    '#zbs .zbs-n{font-size:12.5px;line-height:1.35;height:34px;overflow:hidden;margin-top:6px;color:#111;unicode-bidi:plaintext;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' +
    '#zbs .zbs-p{font-size:12.5px;margin-top:4px;color:#111}#zbs .zbs-p b{color:#f97316;font-size:14px}#zbs .zbs-p s{color:#9ca3af;font-size:11.5px;margin-inline-start:4px}' +
    '#zbs .zbs-a{margin-top:8px;width:100%;border:1.5px solid #14b8a6;border-radius:10px;background:#fff;color:#0f766e;font-weight:800;font-size:14px;padding:8px 0;font-family:inherit}' +
    '#zbs .zbs-c.on{border-color:#14b8a6;background:#f0fdfa}#zbs .zbs-c.on .zbs-a{background:#14b8a6;color:#fff}' +
'#zbs .zbs-ex{gap:8px}#zbs .zbs-ex .zbs-c{padding:6px;text-decoration:none;display:block}#zbs .zbs-ex .zbs-n{font-size:11.5px;height:31px}#zbs .zbs-ex .zbs-p{font-size:11.5px}#zbs .zbs-ex .zbs-p b{font-size:13px}' +
    '#zbs .zbs-cols{display:flex;gap:8px}#zbs .zbs-cols .zbs-go{flex:1;font-size:15px;padding:13px 0}' +
    '#zbs .zbs-note{text-align:center;font-size:12.5px;color:#0f766e;margin-top:8px;unicode-bidi:plaintext}' +
    '#zbs .zbs-go{width:100%;border:0;border-radius:14px;background:linear-gradient(90deg,#14b8a6,#0d9488);color:#fff;font-weight:800;font-size:16px;padding:14px 0;font-family:inherit}' +
    '#zbs .zbs-no{display:block;width:100%;border:0;background:none;color:#4b5563;font-size:14px;padding:12px 0 2px;font-family:inherit;text-decoration:underline}';
  function css() { if (document.getElementById('znudge-css')) return; var s = document.createElement('style'); s.id = 'znudge-css'; s.textContent = CSS; document.head.appendChild(s); }

  function formEls() { return [].slice.call(document.querySelectorAll('[id^="shipping-"], textarea.zckf-ta')).filter(function (e) { return /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) && e.type !== 'hidden'; }).map(function (e) { if (!e.id && !e.name) e.dataset.zk = 'zckf-ta'; return e; }); }
  function saveForm() { var o = {}; formEls().forEach(function (e) { if (e.value) o[e.id || e.name || e.dataset.zk] = e.value; }); try { sessionStorage.setItem('znudge-form', JSON.stringify(o)); } catch (er) {} }
  function restoreForm() {
    var o; try { o = JSON.parse(sessionStorage.getItem('znudge-form') || 'null'); } catch (er) {} if (!o) return;
    var t = 0, iv = setInterval(function () {
      var els = formEls(); if (!els.length && t++ < 40) return; clearInterval(iv); try { sessionStorage.removeItem('znudge-form'); } catch (er) {}
      els.forEach(function (e) { var v = o[e.id || e.name || e.dataset.zk]; if (v == null || e.value === v) return; var pr = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : e.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(pr, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); });
    }, 250);
  }
  /* ---------- A) checkout line ---------- */
  var bump = { added: null, busy: false, key: '', last: 0 };
  function orderBtn() { return [].slice.call(document.querySelectorAll('button')).filter(function (b) { return /إتمام الطلب/.test(b.textContent) && !b.closest('#zbs'); }).pop(); }
  function bumpRender() {
    if (!/^\/checkout/.test(location.pathname) || bump.busy) return;
    bump.busy = true; bump.last = Date.now();
    Promise.all([getCart(), loadList(), loadNotes()]).then(function (r) {
      bump.busy = false;
      var cart = r[0], list = r[1], N = r[2], st = offerState(cart, list), el = document.getElementById('zbump'), btn = orderBtn();
      var cnt = document.querySelector('button.checkout_mobile_total_toggle .text-xs.text-gray-500');
      if (cnt && st.all && cnt.dataset.zq && +cnt.dataset.zq !== st.all) { cnt.textContent = String(st.all); delete cnt.dataset.zh; }
      if (!btn) return;
      if (bump.added && st.inCart[bump.added.p.i]) {   // ticked: keep showing it, ticked
        var p0 = bump.added.p, others = st.prices.slice(); others.splice(others.indexOf(price(p0)), 1);
        var sv = price(p0) - extraFor(others, price(p0));
        draw(el, btn, p0, true, '<b>اتضافت</b> <span class="zb-nm">' + esc(p0.n) + '</span><small>وفّرت ' + money(sv) + ' ج.م مع العرض ✓</small>');
        return;
      }
      bump.added = null;
      var mode = modeFor(st.prices.length);
      if (!mode || !st.base) { if (el) el.remove(); bump.key = ''; return; }
      var c = picks(st.base, list, st.inCart, N, 4); if (!c.length) { if (el) el.remove(); return; }
      if (mode === 'half') { var cheap = c.filter(function (p) { return price(p) <= price(st.base); })[0]; if (cheap) c = [cheap]; }
      var p = c[0], ex = extraFor(st.prices, price(p));
      if (ex >= price(p)) { if (el) el.remove(); return; }
      var why = mode === 'half' ? 'التانية بنص التمن' : 'التالتة مجاناً';
      if (!el) clarity('bump_show_' + mode);
      draw(el, btn, p, false, 'ضيف <span class="zb-nm">' + esc(p.n) + '</span> بـ <b>' + money(ex) + ' ج.م</b> بس 🎁<small>بدل <s>' + money(price(p)) + '</s> · ' + why + '</small>');
    }).catch(function () { bump.busy = false; });
  }
  function draw(el, btn, p, on, html) {
    css();
    if (!el) { el = document.createElement('div'); el.id = 'zbump'; el.setAttribute('role', 'checkbox'); }
    el.className = on ? 'on' : ''; el.setAttribute('aria-checked', on ? 'true' : 'false'); el.dataset.id = p.i;
    var h = '<span class="zb-x">' + (on ? '✓' : '') + '</span><img src="' + esc(p.t) + '" alt=""><span class="zb-t">' + html + '</span>';
    if (el.innerHTML !== h) el.innerHTML = h;
    el._p = p;
    if (btn.previousElementSibling !== el) btn.parentNode.insertBefore(el, btn);
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('#zbump'); if (!el) return;
    e.preventDefault(); e.stopPropagation();
    if (el.classList.contains('wait')) return;
    el.classList.add('wait');
    var done = function () { el.classList.remove('wait'); refresh(); setTimeout(bumpRender, 250); };
    if (bump.added) {
      // the theme's checkout summary never drops a removed piece until a full reload, so keep what was typed and reload
      removeItem(bump.added.id).then(function () { clarity('bump_remove'); saveForm(); location.reload(); }, done);
    }
    else { var p = el._p; addItem(p).then(function (id) { clarity('bump_add'); bump.added = { p: p, id: id }; if (!id) getCart().then(function (c) { c.forEach(function (x) { if (x.product_id === p.i) bump.added.id = x.id; }); done(); }); else done(); }, done); }
  }, true);

  /* ---------- B) question before the checkout ---------- */
  var sheet = { pass: false, cart: null };
  function curProduct(list) { var m = location.pathname.match(/^\/products\/([^/?#]+)/); if (!m) return null; var s = decodeURIComponent(m[1]).toLowerCase(); return list.filter(function (p) { return p.s.toLowerCase() === s; })[0] || null; }
  function prefetch() { if (!/^\/products\//.test(location.pathname)) return; loadList(); loadNotes(); getCart().then(function (c) { sheet.cart = c; }); }
  function closeSheet() { var o = document.getElementById('zbs-o'); if (!o) return; o.classList.remove('in'); setTimeout(function () { o.remove(); }, 220); document.documentElement.style.overflow = ''; }
  function go(btn) { closeSheet(); sheet.pass = true; try { btn.click(); } finally { setTimeout(function () { sheet.pass = false; }, 0); } }
  document.addEventListener('click', function (e) {
    if (sheet.pass) return;
    var btn = e.target.closest && e.target.closest('button'); if (!btn || !/اضغط هنا للشراء/.test(btn.textContent)) return;
    if (!/^\/products\//.test(location.pathname)) return;
    try { if (sessionStorage.getItem('zbs-no')) return; } catch (er) {}
    // only decide synchronously with data we already have; otherwise let the theme go on
    if (!sheet.cart || !window.__zNudgeList) return;
    var list = window.__zNudgeList, p = curProduct(list); if (!p || p.out) return;
    var st = offerState(sheet.cart, list), after = st.prices.concat([price(p)]), mode = modeFor(after.length);
    if (!mode) return;
    var skip = {}; Object.keys(st.inCart).forEach(function (k) { skip[k] = 1; }); skip[p.i] = 1;
    var c = picks(p, list, skip, window.__zNudgeNotes, 3); if (!c.length) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    openSheet(btn, p, mode, after, c);
  }, true);
  function openSheet(btn, p, mode, after, c) {
    css(); clarity('sheet_show_' + mode);
    var o = document.createElement('div'); o.id = 'zbs-o';
    var head = mode === 'half' ? 'عارف إن <b>القطعة التانية بنص التمن</b>؟ 🎁' : 'فاضلك قطعة و<b>التالتة مجاناً</b> 🎁';
    var sub = mode === 'half' ? 'ضيف أي برفيوم تاني من الرجالي أو الحريمي، والأرخص فيهم بنص التمن. زي مثلاً:' : 'ضيف أي برفيوم من الرجالي أو الحريمي، والأرخص في التلاتة مجاناً. زي مثلاً:';
    var g = p.x || 'mw', cols = [];
    if (g.indexOf('m') >= 0) cols.push(['/collections/men', 'اختار من الرجالي']);
    if (g.indexOf('w') >= 0) cols.push(['/collections/women', 'اختار من الحريمي']);
    if (!cols.length) cols.push(['/collections/men', 'اختار من الرجالي']);
    o.innerHTML = '<div id="zbs" role="dialog" aria-modal="true"><div class="zbs-g"></div><div class="zbs-h">' + head + '</div><div class="zbs-s">' + sub + '</div><div class="zbs-r zbs-ex">' +
      c.map(function (q, i) { var ex = extraFor(after, price(q)); return '<a class="zbs-c" data-i="' + i + '" href="/products/' + encodeURIComponent(q.s) + '"><img src="' + esc(q.t) + '" alt=""><div class="zbs-n" dir="auto">' + esc(q.n) + '</div><div class="zbs-p"><b>' + money(ex) + '</b> ج.م بدل <s>' + money(price(q)) + '</s></div></a>'; }).join('') +
      '</div><div class="zbs-cols">' + cols.map(function (x) { return '<button type="button" class="zbs-go" data-u="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="zbs-note">' + esc(p.n) + ' هتفضل في سلتك ✓</div>' +
      '<button type="button" class="zbs-no">لأ، كمّل بقطعة واحدة</button></div>';
    document.body.appendChild(o); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { o.classList.add('in'); });
    var leaving = false;
    function leave(url, ev) {
      if (leaving) return; leaving = true; clarity(ev);
      [].forEach.call(o.querySelectorAll('button,a'), function (b) { b.style.pointerEvents = 'none'; });
      var t = o.querySelector('.zbs-note'); t.textContent = 'بنحط ' + p.n + ' في سلتك…';
      addItem(p).then(function () {
        refresh(); t.textContent = 'اتضافت ' + p.n + ' في سلتك ✓';
        setTimeout(function () { closeSheet(); try { if (window.next && window.next.router) { window.next.router.push(url).then(function () { window.scrollTo(0, 0); }); return; } } catch (er) {} location.href = url; }, 450);
      }, function () { leaving = false; closeSheet(); go(btn); });   // could not add: carry on like before
    }
    o.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t === o) { clarity('sheet_close'); closeSheet(); return; }
      if (t.classList.contains('zbs-no')) { clarity('sheet_no'); try { sessionStorage.setItem('zbs-no', '1'); } catch (er) {} go(btn); return; }
      if (t.classList.contains('zbs-go')) { leave(t.dataset.u, /women/.test(t.dataset.u) ? 'sheet_pick_w' : 'sheet_pick_m'); return; }
      var a = t.closest('a.zbs-c'); if (a) { ev.preventDefault(); ev.stopPropagation(); leave(a.getAttribute('href'), 'sheet_pick_ex'); }
    }, true);
  }

  var lastPath = '';
  setInterval(function () {
    var p = location.pathname;
    if (p !== lastPath) { lastPath = p; var b = document.getElementById('zbump'); if (b) b.remove(); bump.added = null; closeSheet(); prefetch(); if (/^\/checkout/.test(p)) { bumpRender(); setTimeout(bumpRender, 1500); } }
    else if (/^\/checkout/.test(p)) { var el = document.getElementById('zbump'), btn = orderBtn(); if (el && btn && btn.previousElementSibling !== el) btn.parentNode.insertBefore(el, btn); if (!el && Date.now() - bump.last > 5000) bumpRender(); }
  }, 700);
  if (/^\/checkout/.test(location.pathname)) restoreForm();
  loadList().then(function (l) { window.__zNudgeList = l; }); loadNotes().then(function (n) { window.__zNudgeNotes = n; });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) prefetch(); });
  window.addEventListener('pageshow', prefetch);
  setInterval(function () { if (/^\/products\//.test(location.pathname)) getCart().then(function (c) { sheet.cart = c; }); }, 8000);
})();
