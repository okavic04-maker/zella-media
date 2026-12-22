/* Zella — offer-nudge (LIVE 2026-12-06, owner «الاتنين»). Two ways to turn a one-piece order into an offer order:
   A) (OFF since 2026-12-07, owner) /checkout: one line right above «إتمام الطلب» with a tick box: «ضيف <perfume> بـ <what it really adds> ج.م بس 🎁»
      (the price shown = how much the total goes up, after EasyOrders' discount). Tick = add to cart, untick = remove it.
   B) product page (v3 2026-12-07, see openSheet): tapping «اضغط هنا للشراء» with no offer piece in the cart first opens a sheet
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
  // 2026-12-07 (owner idea 2): session tags, so Clarity can compare visits that saw / used the sheet with the others (filter by tag)
  function ctag(k, v) { try { if (window.clarity) window.clarity('set', k, v || 'yes'); } catch (e) {} }
  function guest() { try { return JSON.parse(localStorage.getItem('guest-id')).state || {}; } catch (e) { return {}; } }
  function money(n) { return Math.round(n).toLocaleString('en-US'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { return p.sp && p.sp < p.p ? p.sp : p.p; }
  function hdr(g) { return { 'Content-Type': 'application/json', 'Accept': 'application/json, text/plain, */*', 'currencyId': g.currencyId, 'Currency-Id': g.currencyId }; }
  function loadList() {
    if (listP) return listP;
    try { var lc = JSON.parse(localStorage.getItem('zella-all-products-ls4') || 'null'); if (lc && lc.l && lc.l.length && Date.now() - lc.t < 1800000) return (listP = Promise.resolve(lc.l.filter(function (p) { return p.g === 'mw' && price(p) === 750; }))); } catch (e) {}
    listP = Promise.all(GROUPS.map(function (g) {
      return fetch(API + 'products?limit=500&page=1&fields=id,name,slug,thumb,price,sale_price,hidden,quantity,track_stock,disable_orders_for_no_stock&category_id=' + g[0])
        .then(function (r) { return r.json(); })
        .then(function (j) { return (j.data || []).filter(function (p) { return !p.hidden; }).map(function (p) { return { i: p.id, n: p.name.trim(), s: p.slug, t: p.thumb, p: p.price, sp: p.sale_price, g: 'mw', x: g[1], out: p.track_stock && p.disable_orders_for_no_stock && p.quantity <= 0 ? 1 : 0 }; }); });
    })).then(function (ls) { var seen = {}, out = []; ls.forEach(function (l) { l.forEach(function (p) { if (!seen[p.s]) { seen[p.s] = p; out.push(p); } else if (seen[p.s].x.indexOf(p.x) < 0) seen[p.s].x += p.x; }); }); return out.filter(function (p) { return price(p) === 750; }); })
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
  // 2026-12-15 the offer repeats (EasyOrders: biggest of family 3 / friends 2 / packs 5, 8, 11)
  function zLadN(n){var o=[600*Math.floor(n/3),n>=2?250:0,850*Math.floor(n/5),n>=8?1450:0,n>=11?2050:0];return Math.max.apply(null,o);}
  function disc(prices) { return zLadN(prices.length); }
  function extraFor(prices, s) { var sum = prices.reduce(function (t, v) { return t + v; }, 0); return (sum + s - disc(prices.concat([s]))) - (sum - disc(prices)); }
  function modeFor(n) { return n === 1 ? 'half' : n === 2 ? 'free' : ''; }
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
    '#zbs-o{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}#zbs-o.in{opacity:1}' +
    '#zbs{position:relative;width:100%;max-width:480px;background:#fff;border-radius:24px 24px 0 0;padding:10px 16px calc(14px + env(safe-area-inset-bottom));direction:rtl;font-family:Almarai,inherit;transform:translateY(105%);transition:transform .45s cubic-bezier(.2,.9,.25,1.08);box-shadow:0 -10px 30px rgba(0,0,0,.18)}#zbs-o.in #zbs{transform:none}' +
    '#zbs .zbs-g{width:42px;height:5px;border-radius:9px;background:#e2e8f0;margin:0 auto 10px}' +
    '#zbs .zbs-me{display:flex;align-items:center;gap:10px;padding:8px;border:1px solid #e2e8f0;border-radius:14px}' +
    '#zbs .zbs-im{position:relative;width:54px;height:54px;flex:none;border-radius:12px;background:radial-gradient(circle at 50% 70%,#fde7c7,#f4efe8 70%);display:flex;align-items:center;justify-content:center}' +
    '#zbs .zbs-im{overflow:hidden}#zbs .zbs-im img.zth{opacity:.97;width:100%;height:100%;object-fit:cover}' +
    '#zbs .zbs-ok{position:absolute;bottom:-4px;left:-4px;width:20px;height:20px;border-radius:50%;background:#14b8a6;color:#fff;font:800 12px/20px sans-serif;text-align:center;box-shadow:0 0 0 2px #fff;transform:scale(0);transition:transform .35s .35s cubic-bezier(.2,.9,.3,1.6)}#zbs-o.in .zbs-ok{transform:scale(1)}' +
    '#zbs .zbs-mn{font-size:13px;font-weight:800;color:#0f172a;unicode-bidi:plaintext;text-align:right}#zbs .zbs-ms{font-size:11.5px;color:#64748b}#zbs .zbs-mp{margin-right:auto;font-weight:800;font-size:14px;white-space:nowrap}' +
    '#zbs .zbs-pr{margin:12px 0 4px;padding:10px 12px;border-radius:14px;background:linear-gradient(135deg,#fff7ed,#f0fdfa);border:1px solid #fde7c7}' +
    '#zbs .zbs-pt{font-size:12.5px;font-weight:800;margin-bottom:8px;min-height:18px;color:#0f172a}#zbs .zbs-pt b{color:#f97316}' +
    '#zbs .zbs-st{position:relative;display:flex;justify-content:space-between;align-items:center;height:26px}' +
    '#zbs .zbs-ln{position:absolute;left:13px;right:13px;top:12px;height:3px;border-radius:3px;background:#e2e8f0}' +
    '#zbs .zbs-fl{position:absolute;right:13px;top:12px;height:3px;border-radius:3px;background:linear-gradient(270deg,#14b8a6,#f97316);width:0;max-width:calc(100% - 26px);transition:width .6s cubic-bezier(.3,.8,.3,1)}' +
    '#zbs .zbs-d{position:relative;z-index:1;width:26px;height:26px;border-radius:50%;background:#fff;border:2px solid #e2e8f0;font:800 12px/22px Almarai,inherit;text-align:center;color:#94a3b8;transition:all .35s}' +
    '#zbs .zbs-d.on{background:#14b8a6;border-color:#14b8a6;color:#fff}#zbs .zbs-d.gift.on{background:#f97316;border-color:#f97316}' +
    '#zbs .zbs-d.pop{animation:zbsPop .5s}@keyframes zbsPop{40%{transform:scale(1.35)}}' +
    '#zbs .zbs-lb{display:flex;justify-content:space-between;font-size:10px;color:#64748b;margin-top:4px}#zbs .zbs-lb span{width:76px;text-align:center}#zbs .zbs-lb span:first-child{text-align:right}#zbs .zbs-lb span:last-child{text-align:left}' +
    '#zbs .zbs-uh{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;margin:12px 0 0;color:#0f172a}#zbs .zbs-uh small{font-size:11px;color:#64748b;font-weight:700}' +
    '#zbs .zbs-r{display:flex;gap:8px;padding:8px 0 2px}' +
    '#zbs .zbs-c{flex:1 1 0;min-width:0;border:1px solid #e2e8f0;border-radius:14px;padding:7px;text-align:center;position:relative;opacity:0;transform:translateY(10px);transition:opacity .35s,transform .35s,border-color .2s,box-shadow .2s}' +
    '#zbs-o.in .zbs-c{opacity:1;transform:none}#zbs-o.in .zbs-c:nth-child(1){transition-delay:.3s}#zbs-o.in .zbs-c:nth-child(2){transition-delay:.4s}#zbs-o.in .zbs-c:nth-child(3){transition-delay:.5s}' +
    '#zbs .zbs-c .zbs-im{width:100%;height:auto;aspect-ratio:1/1;border-radius:10px}' +
    '#zbs .zbs-n{font-size:10.5px;font-weight:700;margin:5px 0 2px;height:28px;overflow:hidden;line-height:1.3;color:#0f172a;unicode-bidi:plaintext;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' +
    '#zbs .zbs-p{font-size:12px;font-weight:800;color:#f97316}#zbs .zbs-p s{color:#94a3b8;font-weight:400;font-size:10px;margin-right:3px}' +
    '#zbs .zbs-add{display:block;width:100%;margin-top:7px;height:32px;border-radius:10px;border:1.5px solid #0f172a;background:#fff;color:#0f172a;font:800 12.5px Almarai,inherit;cursor:pointer;padding:0;transition:background .2s,color .2s,border-color .2s}' +
    '#zbs .zbs-add:after{content:"+ أضف"}#zbs .zbs-c.on{border-color:#14b8a6;box-shadow:0 0 0 2px rgba(20,184,166,.2)}#zbs .zbs-c.on .zbs-add{background:#14b8a6;border-color:#14b8a6;color:#fff}#zbs .zbs-c.on .zbs-add:after{content:"✓ اتضافت"}#zbs .zbs-c.wait{opacity:.6;pointer-events:none}' +
    '#zbs .zbs-tt{display:flex;align-items:center;justify-content:space-between;margin:14px 2px 10px;font-size:13px;color:#0f172a}#zbs .zbs-tt b{font-size:18px}' +
    '#zbs .zbs-sv{font-size:11.5px;font-weight:800;color:#0f766e;background:#ccfbf1;border-radius:999px;padding:3px 9px;opacity:0;transform:scale(.8);transition:all .3s}#zbs .zbs-sv.on{opacity:1;transform:none}' +
    '#zbs .zbs-buy{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:54px;border:0;border-radius:16px;background:linear-gradient(135deg,#14b8a6,#0d9488);color:#fff;font:800 17px Almarai,inherit;cursor:pointer;position:relative;overflow:hidden;box-shadow:0 10px 24px rgba(20,184,166,.35)}' +
    '#zbs .zbs-buy:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%);transform:translateX(-120%);animation:zbsShine 2.6s 1s infinite}@keyframes zbsShine{to{transform:translateX(120%)}}' +
    '#zbs .zbs-buy i{font-style:normal;background:rgba(255,255,255,.2);border-radius:999px;padding:2px 9px;font-size:13px}#zbs .zbs-buy.bump{animation:zbsBump .4s}@keyframes zbsBump{50%{transform:scale(1.05)}}' +
    '#zbs .zbs-alt{display:block;width:100%;margin-top:8px;height:42px;border:1.5px solid #e2e8f0;border-radius:14px;background:#fff;font:800 14px Almarai,inherit;color:#0f172a;cursor:pointer}' +
    '#zbs .zbs-busy{opacity:.6;pointer-events:none}' +
    '#zbs.zbs3 .zbs3-h{font-size:17px;font-weight:800;color:#0f172a;text-align:center;margin:2px 0 4px}#zbs.zbs3 .zbs3-h b{color:#f97316}#zbs.zbs3 .zbs3-s{font-size:13px;color:#475569;text-align:center;line-height:1.6;margin-bottom:10px}#zbs.zbs3 .zbs3-s b{color:#0f172a}' +
    '#zbs.zbs3 .zbs3-r{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 6px;scrollbar-width:none}#zbs.zbs3 .zbs3-i{flex:0 0 calc((100% - 16px)/3);border:1px solid #e2e8f0;border-radius:14px;padding:7px;text-align:center}#zbs.zbs3 .zbs3-i.me{border-color:#14b8a6;box-shadow:0 0 0 2px rgba(20,184,166,.2)}' +
    '#zbs.zbs3 .zbs3-i .zbs-im{position:relative;width:100%;height:auto;aspect-ratio:1/1;border-radius:10px;overflow:hidden}#zbs.zbs3 .zbs3-new{position:absolute;top:5px;right:5px;background:#14b8a6;color:#fff;font-size:10.5px;font-weight:800;border-radius:999px;padding:2px 7px}' +
    '#zbs .zbs-free{color:#16a34a;font-weight:800}#zbs .zbs-mp s{display:block;color:#94a3b8;font-weight:400;font-size:12px;text-align:left}' +
    '#zbs .zbs-c.full{opacity:.45!important;filter:grayscale(.6);pointer-events:none;transition-delay:0s!important}#zbs .zbs-c.full .zbs-add{border-color:#cbd5e1;color:#64748b}#zbs .zbs-c.full .zbs-add:after{content:"العرض كامل"}' +
    '.zbs-fly{position:fixed;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;z-index:2147483001;transition:all .6s cubic-bezier(.5,-0.2,.3,1.2);pointer-events:none}.zbs-fly{overflow:hidden}.zbs-fly img{opacity:.97;width:100%;height:100%;object-fit:cover}' +
    '.zbs-cf{position:fixed;width:7px;height:7px;border-radius:2px;pointer-events:none;z-index:2147483001;animation:zbsCf .9s ease-out forwards}@keyframes zbsCf{to{transform:translate(var(--x),var(--y)) rotate(260deg);opacity:0}}' +
    '@media (prefers-reduced-motion:reduce){#zbs,#zbs .zbs-c,#zbs .zbs-fl{transition:none!important}#zbs .zbs-buy:after{animation:none}}';
  function ntLine(q, base, pref) {   // (2026-12-07 owner «انشر») idea 1: «فيها …» = up to 3 notes, the ones shared with this perfume first (turquoise)
    var N = window.__zNudgeNotes; if (!N || !N.p || !N.n) return '';
    var ids = function (s) { var v = N.p[String(s).toLowerCase()], o = []; if (v) v.split(/[|,]/).forEach(function (id) { if (id && o.indexOf(id) < 0) o.push(id); }); return o; };
    var mine = ids(base.s), all = ids(q.s); if (!all.length) return '';
    var pf = all.filter(function (id) { return pref && pref.indexOf(+id) >= 0; });   // a notes search («فانيليا»): that note first
    var sh = pf.concat(all.filter(function (id) { return pf.indexOf(id) < 0 && mine.indexOf(id) >= 0; })), rest = all.filter(function (id) { return sh.indexOf(id) < 0; });
    var nm = function (id) { var t = N.n[id] || ''; return t.indexOf(' ') < 0 ? t.replace(/^ال(?=..)/, '') : t; };
    var pick = sh.concat(rest).slice(0, 3).filter(function (id) { return N.n[id]; });
    if (!pick.length) return '';
    return '<div class="zbs-nt" dir="rtl">فيها ' + pick.map(function (id) { return sh.indexOf(id) >= 0 ? '<b>' + esc(nm(id)) + '</b>' : esc(nm(id)); }).join(' · ') + '</div>';
  }
  var CSS2 = '#zbs .zbs-nt{font-size:10.5px;line-height:1.45;color:#64748b;margin:2px 0 3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#zbs .zbs-nt b{color:#0d9488;font-weight:700}' +
    '#zbs .zbs-q{margin:8px 0 2px}#zbs .zbs-qb{display:flex;align-items:center;gap:6px;border:1.5px solid #e2e8f0;border-radius:12px;padding:0 10px;height:42px;background:#f8fafc}#zbs .zbs-qb:focus-within{border-color:#14b8a6;background:#fff}' +
    '#zbs .zbs-qi-ic{color:#14b8a6;font-size:18px;line-height:1}#zbs .zbs-qb input{unicode-bidi:plaintext;text-align:right;flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:14px;color:#0f172a}' +
    '#zbs .zbs-qr{display:flex;flex-direction:column;gap:6px;margin-top:6px;max-height:220px;overflow:auto}#zbs .zbs-qm{font-size:12px;color:#64748b;text-align:center;padding:6px}' +
    '#zbs .zbs-c.zbs-qi{display:flex;align-items:center;gap:8px;text-align:right;padding:6px 8px;opacity:1;transform:none;transition-delay:0s!important}#zbs .zbs-c.zbs-qi .zbs-im{width:46px;min-width:46px;height:46px;aspect-ratio:auto}' +
    '#zbs .zbs-qt{flex:1;min-width:0}#zbs .zbs-qi .zbs-n{text-align:right}#zbs .zbs-qi .zbs-nt{-webkit-line-clamp:1}#zbs .zbs-qi .zbs-p{white-space:nowrap;font-size:13px}#zbs .zbs-qi .zbs-add{width:auto;padding:0 10px;margin:0;flex:none}' +
    '#zbs.zfull .zbs-q{display:none}' +
    '#zbs .zbs-q,#zbs .zbs-sv{display:none!important}' +
    '#zbs.zstep1 .zbs-pr,#zbs.zstep1 .zbs-uh,#zbs.zstep1 .zbs-r,#zbs.zstep1 .zbs-tt,#zbs.zstep1 .zbs-buy,#zbs.zstep1 .zbs-alt{display:none!important}#zbs:not(.zstep1) .zbs-c1{display:none}' +
    '#zbs .zbs-c1{display:flex;flex-direction:column;gap:10px;margin:14px 0 4px}' +
    '#zbs .zbs-1me{display:flex;align-items:center;justify-content:center;gap:10px;height:56px;border:0;border-radius:16px;background:linear-gradient(135deg,#14b8a6,#0d9488);color:#fff;font:800 17px Almarai,inherit;box-shadow:0 8px 22px rgba(13,148,136,.28)}' +
    '#zbs .zbs-1me i{font-style:normal;background:rgba(255,255,255,.2);border-radius:999px;padding:3px 10px;font-size:14px}' +
    '#zbs .zbs-1more{height:52px;border:1.5px solid #fdba74;border-radius:16px;background:#fff7ed;color:#c2410c;font:800 16px Almarai,inherit}' +
    '#zbs .zbs-1alt{height:36px;border:0;background:none;color:#64748b;font:700 14px Almarai,inherit;text-decoration:underline;text-underline-offset:3px}';
  function css() { if (!document.getElementById('znudge-css2')) { var s2 = document.createElement('style'); s2.id = 'znudge-css2'; s2.textContent = CSS2; document.head.appendChild(s2); } if (document.getElementById('znudge-css')) return; var s = document.createElement('style'); s.id = 'znudge-css'; s.textContent = CSS; document.head.appendChild(s); }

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
  var BUMP_OFF = true;   // owner 2026-12-07: the checkout line is not needed any more (the buy sheet does the job)
  function bumpRender() {
    if (BUMP_OFF) { var ob = document.getElementById('zbump'); if (ob) ob.remove(); return; }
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
      var why = mode === 'half' ? 'الـ 2 بـ 1,250' : 'الـ 3 بـ 1,650';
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
  function prefetch() { if (!/^\/products\//.test(location.pathname)) return; loadList(); loadNotes(); getCart().then(function (c) { sheet.cart = c; setTimeout(warm, 300); }); }
  function closeSheet() { var o = document.getElementById('zbs-o'); if (!o) return; o.classList.remove('in'); setTimeout(function () { o.remove(); }, 220); document.documentElement.style.overflow = ''; }
  // 2026-12-21 (owner): «اضغط هنا للشراء» on a perfume ALREADY in the cart = open the checkout with the same quantity (the theme's buy-now added one more = 2 of the same)
  function pid() { var e = document.getElementById('product-id'); var v = e && e.getAttribute('data-product-id'); if (v) return v; var p = window.__zNudgeList && curProduct(window.__zNudgeList); return p ? p.i : ''; }
  function has(c) { var id = pid(); return !!id && (c || []).some(function (x) { return x.product_id === id && +x.quantity > 0; }); }
  function toCk() { closeSheet(); clarity('buy_in_cart'); try { if (window.next && window.next.router) { window.next.router.push('/checkout'); return; } } catch (er) {} location.href = '/checkout'; }
  function rawGo(btn) { closeSheet(); sheet.pass = true; try { btn.click(); } finally { setTimeout(function () { sheet.pass = false; }, 0); } }
  function go(btn, c) { if (c) { sheet.cart = c; return has(c) ? toCk() : rawGo(btn); } var done = false; var f = function (c2) { if (done) return; done = true; if (c2) sheet.cart = c2; if (c2 && has(c2)) toCk(); else rawGo(btn); }; getCart().then(f, function () { f(null); }); setTimeout(function () { f(null); }, 2500); }
  document.addEventListener('click', function (e) {
    if (sheet.pass) return;
    var btn = e.target.closest && e.target.closest('button'); if (!btn || !/اضغط هنا للشراء/.test(btn.textContent)) return;
    if (!/^\/products\//.test(location.pathname)) return;
    var slug = (location.pathname.match(/^\/products\/([^/?#]+)/) || [])[1] || '';
    // 2026-12-07 (owner: Hug Scent went straight to checkout): once per PERFUME per visit (was once per visit for all),
    // and when the list / cart are not loaded yet the tap waits for them (max 2.5 s) instead of skipping the sheet
    var no = false; try { no = !!sessionStorage.getItem('zbs-no-all') || !!sessionStorage.getItem('zbs-no-' + slug.toLowerCase()); } catch (er) {}   // 2026-12-22 owner: the sheet once per VISIT
    if (no) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); if (!btn.dataset.zwait) { btn.dataset.zwait = '1'; go(btn); setTimeout(function () { delete btn.dataset.zwait; }, 2600); } return; }
    function decide() {
      var list = window.__zNudgeList, p = curProduct(list); if (!p || p.out) return null;
      var st = offerState(sheet.cart, list), after = st.prices.concat([price(p)]), mode = modeFor(after.length);
      if (!mode) { if (after.length === 3 && !st.inCart[p.i]) return [p, 'done', after, null]; return null; }
      var skip = {}; Object.keys(st.inCart).forEach(function (k) { skip[k] = 1; }); skip[p.i] = 1;
      var c = picks(p, list, skip, window.__zNudgeNotes, 3); if (!c.length) return null;
      return [p, mode, after, c];
    }
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    if (btn.dataset.zwait) return; btn.dataset.zwait = '1';
    var gone = false, t0 = Date.now(), fresh = null;
    var fin = function (open) { if (gone) return; gone = true; delete btn.dataset.zwait; var d = open && decide(); if (d) openAny(btn, d); else go(btn, fresh); };
    Promise.all([loadList().then(function (l) { window.__zNudgeList = window.__zNudgeList || l; }), loadNotes().then(function (n) { window.__zNudgeNotes = window.__zNudgeNotes || n; }), getCart().then(function (c) { sheet.cart = c; fresh = c; })])
      .then(function () { if (fresh && has(fresh)) { if (!gone) { gone = true; delete btn.dataset.zwait; toCk(); } return; } fin(Date.now() - t0 < 2500); }, function () { fin(false); });
    setTimeout(function () { fin(false); }, 2500);
  }, true);
  // owner 2026-12-07 («ابنيها»): the sheet is about FINISHING the order. Top = his perfume ✓, offer steps bar (طلبك ← التانية بنص التمن ← التالتة مجاناً),
  // 3 perfumes with a one-tap «+» (really added to the cart, picture flies in, total + «وفّرت» update), big «إتمام الطلب · N قطع», then «استمر في التسوق».
  // pictures = the product's own picture, WHOLE (owner: the zoomed crop cut the bottles); bottle cut-outs were missing for some products (blank boxes)
  function pic(q) { return '<img alt="" class="zth" decoding="async" src="' + esc(q.t) + '">'; }
  var pre = {};
  function preload(list) { list.forEach(function (q) { if (q && q.t && !pre[q.t]) { pre[q.t] = 1; var im = new Image(); im.src = q.t; } }); }
  function warm() {   // product page: get the 3 suggestions' pictures (and this perfume's) ready before the sheet opens
    var list = window.__zNudgeList, p = list && curProduct(list); if (!p || !sheet.cart) return;
    var skip = {}; offerState(sheet.cart, list); sheet.cart.forEach(function (x) { skip[x.product_id] = 1; }); skip[p.i] = 1;
    preload([p].concat(picks(p, list, skip, window.__zNudgeNotes, 3)));
  }
  function openSheet(btn, p, mode, after, c) {
    css(); clarity('sheet_show_' + mode); ctag('sheet_seen'); ctag('sheet_mode', mode); try { sessionStorage.setItem('zbs-no-' + String(p.s).toLowerCase(), '1'); sessionStorage.setItem('zbs-no-all', '1'); } catch (er) {}   // once per visit (2026-12-22)
    var o = document.createElement('div'); o.id = 'zbs-o';
    var base = after.slice(), added = {}, lastN = after.length;
    o.innerHTML = '<div id="zbs" role="dialog" aria-modal="true"><div class="zbs-g"></div>' +
      '<div class="zbs-me"><div class="zbs-im">' + pic(p) + '<span class="zbs-ok">✓</span></div><div><div class="zbs-mn">' + esc(p.n) + '</div><div class="zbs-ms">في طلبك</div></div><div class="zbs-mp">' + money(price(p)) + ' ج.م</div></div>' +
      '<div class="zbs-pr"><div class="zbs-pt"></div><div class="zbs-st"><div class="zbs-ln"></div><div class="zbs-fl"></div><div class="zbs-d" data-k="1">1</div><div class="zbs-d" data-k="2">2</div><div class="zbs-d gift" data-k="3">🎁</div></div>' +
      '<div class="zbs-lb"><span>طلبك</span><span>2 برفيوم بـ 1,250</span><span>3 برفيوم بـ 1,650</span></div></div>' +
      '<div class="zbs-uh"><div>ضيف من دول</div><small>اختياري</small></div><div class="zbs-r">' +
      c.map(function (q, i) { return '<div class="zbs-c" data-i="' + i + '"><div class="zbs-im">' + pic(q) + '</div><div class="zbs-n" dir="auto">' + esc(q.n) + '</div>' + ntLine(q, p) + '<div class="zbs-p">' + money(extraFor(after, price(q))) + ' <s>' + money(price(q)) + '</s></div><button type="button" class="zbs-add" aria-label="أضف ' + esc(q.n) + '"></button></div>'; }).join('') +
      '</div><div class="zbs-q"><div class="zbs-qb"><span class="zbs-qi-ic">⌕</span><input type="search" enterkeyhint="search" autocomplete="off" dir="rtl" placeholder="أو دوّر على برفيوم تاني بالاسم…"></div><div class="zbs-qr"></div></div>' +
      '<div class="zbs-tt"><div>الإجمالي <b class="zbs-tv">0</b> ج.م</div><span class="zbs-sv"></span></div>' +
      '<button type="button" class="zbs-buy">إتمام الطلب <i class="zbs-cn"></i></button><button type="button" class="zbs-alt">استمر في التسوق</button></div>';
    document.body.appendChild(o);
    // 2026-12-22 (owner picked idea 1): the sheet opens on ONE question: «اطلب ده بس» (one tap = checkout as before) or «ضيف التاني بـ 500 بس»
    // (shows the 3 close perfumes, total and «إتمام الطلب»). Search box and «وفّرت» line removed (owner).
    (function () {
      var z = o.querySelector('#zbs'), one = after.length === 1, nxt = money(extraFor(after, 750));
      var tot0 = after.reduce(function (t, v) { return t + v; }, 0) - disc(after);
      z.classList.add('zstep1');
      var q = document.createElement('div'); q.className = 'zbs-c1';
      q.innerHTML = '<button type="button" class="zbs-1me">' + (one ? 'اطلب ده بس' : 'كمّل طلبك') + ' <i>' + money(tot0) + ' ج.م</i></button>' +
        '<button type="button" class="zbs-1more">' + (one ? 'ضيف التاني بـ ' : 'ضيف التالت بـ ') + nxt + ' بس 🎁</button>' +
        '<button type="button" class="zbs-1alt">استمر في التسوق</button>';
      z.insertBefore(q, z.querySelector('.zbs-me').nextSibling);
      q.addEventListener('click', function (ev) {
        var t = ev.target.closest('button'); if (!t) return;
        if (t.classList.contains('zbs-1me')) { clarity('sheet_one'); z.querySelector('.zbs-buy').click(); }
        else if (t.classList.contains('zbs-1more')) { clarity('sheet_more'); ctag('sheet_more', 'yes'); z.classList.remove('zstep1'); }
        else if (t.classList.contains('zbs-1alt')) { z.querySelector('.zbs-alt').click(); }
      });
    })();
    (function () {   // (2026-12-07 owner «انشر») idea 2: search inside the sheet (smart-search's own searchAll = names + notes like the header search, owner: «فانليا» found nothing; only offer perfumes that are in stock and not in the cart)
      var inp = o.querySelector('.zbs-q input'), box = o.querySelector('.zbs-qr'), tm = 0, seq = 0, pref = null;
      function rows(list, msg) {
        var keep = Object.keys(added).filter(function (k) { return c[k] && c[k]._q; }).map(function (k) { return +k; });
        var ids = keep.slice(); list.forEach(function (q) { var i = c.indexOf(q); if (i < 0) { q._q = 1; c.push(q); i = c.length - 1; } if (ids.indexOf(i) < 0) ids.push(i); });
        box.innerHTML = ids.map(function (i) { var q = c[i]; return '<div class="zbs-c zbs-qi' + (added[i] ? ' on' : '') + '" data-i="' + i + '"><div class="zbs-im">' + pic(q) + '</div><div class="zbs-qt"><div class="zbs-n" dir="auto">' + esc(q.n) + '</div>' + ntLine(q, p, pref) + '</div><div class="zbs-p"></div><button type="button" class="zbs-add" aria-label="أضف ' + esc(q.n) + '"></button></div>'; }).join('') + (msg ? '<div class="zbs-qm">' + msg + '</div>' : '');
        upd();
      }
      function find(qs) {
        var L = window.__zNudgeList || [], inCart = {}; (sheet.cart || []).forEach(function (x) { inCart[x.product_id] = 1; });
        var ok = function (q) { return q && !q.out && !inCart[q.i] && q.i !== p.i && !/mini|ميني/i.test(q.n); };
        var z = window.__zss;
        if (z && z.getCatalog && z.search) return Promise.all([z.getCatalog(), z.getNotes ? z.getNotes().catch(function () { return null; }) : null]).then(function (r) { var cat = r[0]; pref = null; try { var sq = r[1] && z.scentQuery && z.scentQuery(qs, cat); if (sq) { pref = []; sq.gs.forEach(function (g) { pref = pref.concat(g.ids || []); }); } } catch (er) {} return (z.searchAll && r[1] ? z.searchAll(cat, qs, 30, r[1]) : z.search(cat, qs, 20)).map(function (x) { return L.filter(function (q) { return q.s.toLowerCase() === String(x.slug).toLowerCase(); })[0]; }).filter(ok).slice(0, 8); });
        var w = qs.toLowerCase().split(/\s+/).filter(Boolean);
        return Promise.resolve(L.filter(function (q) { var n = q.n.toLowerCase(); return ok(q) && w.every(function (x) { return n.indexOf(x) >= 0; }); }).slice(0, 8));
      }
      inp.addEventListener('input', function () {
        clearTimeout(tm); var qs = inp.value.trim(), my = ++seq;
        if (qs.length < 2) { rows([]); return; }
        tm = setTimeout(function () { find(qs).then(function (r) { if (my !== seq) return; clarity('sheet_search'); rows(r, r.length ? '' : 'مفيش برفيوم بالاسم ده في العرض، جرّب اسم تاني'); }); }, 220);
      });
      inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') inp.blur(); });
    })(); document.documentElement.style.overflow = 'hidden';
    var $ = function (q) { return o.querySelector(q); };
    function now() { var a = base.slice(); Object.keys(added).forEach(function (k) { a.push(price(c[k])); }); return a; }
    function countTo(el, to) { var from = +el.textContent.replace(/\D/g, '') || 0, t0 = performance.now(); (function f(t) { var k = Math.min(1, (t - t0) / 450); el.textContent = money(from + (to - from) * k); if (k < 1) requestAnimationFrame(f); })(t0); }
    function confetti() {
      var g = $('.zbs-d.gift').getBoundingClientRect(), C = ['#14b8a6', '#f97316', '#facc15', '#ec4899'];
      for (var k = 0; k < 22; k++) { var d = document.createElement('i'); d.className = 'zbs-cf'; d.style.left = (g.left + 10) + 'px'; d.style.top = (g.top + 10) + 'px'; d.style.background = C[k % 4];
        var an = Math.random() * Math.PI * 2, r = 40 + Math.random() * 60; d.style.setProperty('--x', Math.cos(an) * r + 'px'); d.style.setProperty('--y', (Math.sin(an) * r - 30) + 'px'); document.body.appendChild(d); setTimeout(function (x) { return function () { x.remove(); }; }(d), 950); }
    }
    function upd() {
      var a = now(), n = a.length, sum = a.reduce(function (t, v) { return t + v; }, 0), off = disc(a);
      var pt = n === 1 ? 'كمّل بـ <b>عرض الصحاب</b>: 2 برفيوم بـ <b>1,250 ج.م</b> ✨' : n === 2 ? 'كمّل بـ <b>عرض العيلة</b>: 3 برفيوم بـ <b>1,650 ج.م</b> ✨' : n === 3 ? '<b>عرض العيلة</b> اتفعّل ✓' : '<b>' + n + ' برفيوم</b> بـ <b>' + money(sum - off) + ' ج.م</b> ✓';
      $('.zbs-pt').innerHTML = pt; $('.zbs-fl').style.width = (n <= 1 ? 0 : n === 2 ? 50 : 100) + '%';
      [].forEach.call(o.querySelectorAll('.zbs-d'), function (d) { var on = n >= +d.dataset.k; if (on && !d.classList.contains('on')) { d.classList.add('on'); d.classList.remove('pop'); void d.offsetWidth; d.classList.add('pop'); } if (!on) d.classList.remove('on'); });
      if (n >= 3 && lastN < 3 && !matchMedia('(prefers-reduced-motion: reduce)').matches) confetti(); lastN = n;
      countTo($('.zbs-tv'), sum - off); var sv = $('.zbs-sv'); sv.textContent = 'وفّرت ' + money(off) + ' ج.م'; sv.classList.toggle('on', off > 0);
      var ext = Object.keys(added).length; $('.zbs-cn').textContent = ext === 0 ? 'قطعة واحدة' : ext === 1 ? 'قطعتين' : (ext + 1) + ' قطع';
      var b = $('.zbs-buy'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
      // the price on each card not yet added = what it would add NOW (after the others), so the 3rd shows as free
      // 2026-12-07 (owner): once the 3 pieces are in (offer complete) a card not added would cost its FULL price (900) — it is greyed out instead
      var full = n >= 3; $('#zbs').classList.toggle('zfull', full);
      $('.zbs-uh').innerHTML = full ? '<div>العرض اكتمل ✓</div><small>كمّل طلبك</small>' : '<div>ضيف من دول</div><small>اختياري</small>';
      // 2026-12-07 (owner): show each piece at what EasyOrders really charges for it: 2 pieces = the cheaper one at half,
      // 3+ = one free per 3 (the cheapest) -> «مجاناً» with the old price struck, so the cards + his row add up to the total and «وفّرت»
      var its = base.map(function (v, i) { return { k: i === base.length - 1 ? 'me' : 'h' + i, v: v, o: i === base.length - 1 ? 1 : 2 }; });
      Object.keys(added).forEach(function (k) { its.push({ k: 'a' + k, v: price(c[k]), o: 0 }); });
      var srt = its.slice().sort(function (x, y) { return x.v - y.v || x.o - y.o; }), fin = {};
      its.forEach(function (x) { fin[x.k] = x.v; });
      var sN = srt.length >= 3 ? 3 : srt.length === 2 ? 2 : 0, sOff = disc(srt.slice(0, sN).map(function (x) { return x.v; })); for (var fi = 0; fi < sN; fi++) fin[srt[fi].k] = srt[fi].v - sOff / sN;
      var fmt = function (f, v, cur) { return f < v && f === 0 ? (f === 0 ? '<b class="zbs-free">مجاناً</b>' : money(f) + (cur ? ' ج.م' : '')) + ' <s>' + money(v) + '</s>' : money(v) + (cur ? ' ج.م' : ''); };
      var mp = $('.zbs-mp'), mh = fmt(fin.me, price(p), 1); if (mp.innerHTML !== mh) mp.innerHTML = mh;
      [].forEach.call(o.querySelectorAll('.zbs-c'), function (cd) { var i = cd.dataset.i; cd.classList.toggle('full', full && !added[i]); if (added[i]) { cd.querySelector('.zbs-p').innerHTML = fmt(fin['a' + i], price(c[i])); return; } var ex = extraFor(a, price(c[i])); cd.querySelector('.zbs-p').innerHTML = full ? '&nbsp;' : ex < price(c[i]) ? money(ex) + ' <s>' + money(price(c[i])) + '</s>' : money(price(c[i])); });
    }
    function fly(card) {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var a = card.querySelector('.zbs-im').getBoundingClientRect(), t = $('.zbs-me .zbs-im').getBoundingClientRect(), f = document.createElement('div');
      f.className = 'zbs-fly'; f.innerHTML = card.querySelector('.zbs-im').innerHTML; f.style.left = (a.left + a.width / 2 - 22) + 'px'; f.style.top = (a.top + 8) + 'px'; document.body.appendChild(f);
      requestAnimationFrame(function () { f.style.left = (t.left + 5) + 'px'; f.style.top = (t.top + 5) + 'px'; f.style.transform = 'scale(.5)'; f.style.opacity = '.2'; }); setTimeout(function () { f.remove(); }, 650);
    }
    upd(); requestAnimationFrame(function () { o.classList.add('in'); });
    function busy(on) { $('#zbs .zbs-buy').classList.toggle('zbs-busy', on); $('#zbs .zbs-alt').classList.toggle('zbs-busy', on); }
    function finish(ev) {   // checkout: no extras = the theme's own buy-now; with extras = put this perfume in the cart too and open the checkout
      clarity(ev); ctag('sheet_checkout', String(Object.keys(added).length + 1)); busy(true);
      if (!Object.keys(added).length) { go(btn); return; }
      var inCart = sheet.cart && sheet.cart.some(function (x) { return x.product_id === p.i; });
      (inCart ? Promise.resolve() : addItem(p)).then(function () { refresh(); closeSheet(); try { if (window.next && window.next.router) { window.next.router.push('/checkout'); return; } } catch (er) {} location.href = '/checkout'; },
        function () { busy(false); go(btn); });
    }
    o.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t === o) { clarity('sheet_close'); closeSheet(); return; }
      var add = t.closest('.zbs-add'); if (add) {
        var card = add.closest('.zbs-c'), i = card.dataset.i, q = c[i]; card.classList.add('wait');
        if (added[i]) { removeItem(added[i]).then(function () { delete added[i]; card.classList.remove('on', 'wait'); refresh(); upd(); clarity('sheet_minus'); }, function () { card.classList.remove('wait'); }); return; }
        addItem(q).then(function (id) { added[i] = id || 'x'; card.classList.remove('wait'); card.classList.add('on'); fly(card); refresh(); upd(); clarity('sheet_plus'); ctag('sheet_added');
          if (!id) getCart().then(function (cc) { cc.forEach(function (x) { if (x.product_id === q.i) added[i] = x.id; }); }); }, function () { card.classList.remove('wait'); });
        return;
      }
      if (t.closest('.zbs-buy')) { finish('sheet_checkout_' + (Object.keys(added).length + 1)); return; }
      if (t.closest('.zbs-alt')) {   // keep shopping: this perfume goes in the cart, the sheet closes, the page stays
        clarity('sheet_continue'); ctag('sheet_continue'); busy(true);
        var inCart = sheet.cart && sheet.cart.some(function (x) { return x.product_id === p.i; });
        (inCart ? Promise.resolve() : addItem(p)).then(function () { refresh(); closeSheet(); }, function () { busy(false); closeSheet(); });
      }
    }, true);
  }

  function openAny(btn, d) { if (d[1] === 'done') openDone(btn, d[0]); else openSheet(btn, d[0], d[1], d[2], d[3]); }
  // 2026-12-07 (owner idea 3): cart already has 2 offer pieces (or 5, 8…) and he taps «اضغط هنا للشراء» on another one = this piece
  // completes a set. Small card: every piece with what EasyOrders charges for it (cheapest = «مجاناً»), total + «وفّرت», then checkout.
  function openDone(btn, p) {
    css(); clarity('sheet3_show'); ctag('sheet_seen'); ctag('sheet_mode', 'done'); try { sessionStorage.setItem('zbs-no-' + String(p.s).toLowerCase(), '1'); } catch (er) {}
    var list = window.__zNudgeList, byId = {}; list.forEach(function (q) { byId[q.i] = q; });
    var its = []; (sheet.cart || []).forEach(function (x) { var q = byId[x.product_id]; if (!q) return; for (var k = 0; k < (x.quantity || 1); k++) its.push({ q: q, v: price(q), o: 0 }); });
    its.push({ q: p, v: price(p), o: 1, me: 1 });
    var srt = its.slice().sort(function (x, y) { return x.v - y.v || x.o - y.o; }), sOff3 = disc(srt.map(function (x) { return x.v; }));
    srt.forEach(function (x) { x.f = x.v - sOff3 / srt.length; });
    var sum = 0, tot = 0; its.forEach(function (x) { sum += x.v; tot += x.f; });
    var me = its[its.length - 1], extra = me.f === 0 ? 0 : tot - (sum - me.v - disc(its.slice(0, -1).map(function (x) { return x.v; })));
    var sub = 'هتدفع <b>' + money(extra) + ' ج.م</b> بس زيادة بدل ' + money(me.v) + '، والـ ' + its.length + ' برفيوم بـ ' + money(tot) + ' ج.م ✨';
    var o = document.createElement('div'); o.id = 'zbs-o';
    o.innerHTML = '<div id="zbs" class="zbs3" role="dialog" aria-modal="true"><div class="zbs-g"></div>' +
      '<div class="zbs3-h">بكده <b>عرض العيلة</b> اتفعّل ✓</div><div class="zbs3-s">' + sub + '</div><div class="zbs3-r">' +
      its.map(function (x) { return '<div class="zbs3-i' + (x.me ? ' me' : '') + '"><div class="zbs-im">' + pic(x.q) + (x.me ? '<span class="zbs3-new">ده</span>' : '') + '</div><div class="zbs-n" dir="auto">' + esc(x.q.n) + '</div><div class="zbs-p">' + (x.f < x.v && x.f === 0 ? (x.f === 0 ? '<b class="zbs-free">مجاناً</b>' : money(x.f)) + ' <s>' + money(x.v) + '</s>' : money(x.v)) + '</div></div>'; }).join('') +
      '</div><div class="zbs-tt"><div>الإجمالي <b>' + money(tot) + '</b> ج.م</div><span class="zbs-sv on">وفّرت ' + money(sum - tot) + ' ج.م</span></div>' +
      '<button type="button" class="zbs-buy">إتمام الطلب <i>' + its.length + ' قطع</i></button><button type="button" class="zbs-alt">استمر في التسوق</button></div>';
    document.body.appendChild(o); document.documentElement.style.overflow = 'hidden'; requestAnimationFrame(function () { o.classList.add('in'); });
    function busy(on) { [].forEach.call(o.querySelectorAll('.zbs-buy,.zbs-alt'), function (b) { b.classList.toggle('zbs-busy', on); }); }
    o.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t === o) { clarity('sheet3_close'); closeSheet(); return; }
      if (t.closest('.zbs-buy')) { clarity('sheet3_checkout'); ctag('sheet_checkout', 'done'); busy(true);
        addItem(p).then(function () { refresh(); closeSheet(); try { if (window.next && window.next.router) { window.next.router.push('/checkout'); return; } } catch (er) {} location.href = '/checkout'; }, function () { busy(false); go(btn); }); return; }
      if (t.closest('.zbs-alt')) { clarity('sheet3_continue'); ctag('sheet_continue'); busy(true); addItem(p).then(function () { refresh(); closeSheet(); }, function () { busy(false); closeSheet(); }); }
    }, true);
  }

  var lastPath = '';
  setInterval(function () {
    var p = location.pathname;
    if (p !== lastPath) { lastPath = p; var b = document.getElementById('zbump'); if (b) b.remove(); bump.added = null; closeSheet(); prefetch(); if (/^\/checkout/.test(p)) { bumpRender(); setTimeout(bumpRender, 1500); } }
    else if (/^\/checkout/.test(p)) { var el = document.getElementById('zbump'), btn = orderBtn(); if (el && btn && btn.previousElementSibling !== el) btn.parentNode.insertBefore(el, btn); if (!el && Date.now() - bump.last > 5000) bumpRender(); }
  }, 700);
  if (/^\/checkout/.test(location.pathname)) restoreForm();
  Promise.all([loadList(), loadNotes()]).then(function (r) { window.__zNudgeList = r[0]; window.__zNudgeNotes = r[1]; warm(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) prefetch(); });
  window.addEventListener('pageshow', prefetch);
  setInterval(function () { if (/^\/products\//.test(location.pathname)) getCart().then(function (c) { sheet.cart = c; }); }, 8000);
})();
