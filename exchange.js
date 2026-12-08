// zella-store.com exchange page (site chat #7, owner 2026-12-08). Opens on any page whose URL has ?exchange / #exchange,
// or from window.zellaExchange(). Customer: phone + order number -> worker /exchange/lookup (the order, delivered time, Bosta fee)
// -> pieces to send back + reason -> condition ticks + 2 photos -> replacement (Men/Women, in stock) with the live difference under
// the order's own offer -> review -> POST /exchange. The owner approves in «فريق زيلا»; the worker re-checks every number.
(function () {
  function zexWanted() { return /[?&#]exchange\b/.test(location.search + location.hash); }
  var PRE = {};   // «أوردراتي» opens the exchange with the phone + order already known
  window.zellaExchange = function (ph, no) { if (window.__zEx) return; window.__zEx = 1; PRE = { ph: typeof ph === 'string' ? ph : '', no: typeof no === 'string' ? no : '' }; start(); };
  if (zexWanted()) { if (document.body) window.zellaExchange(); else document.addEventListener('DOMContentLoaded', window.zellaExchange); }
  function start() {
  // Bosta «تبديل» price, size small/medium, pickup Cairo, with 14% VAT (business.bosta.co → خطط الأسعار, read 2026-12-08), rounded UP to a whole pound
  var EX_ZONES = [[108, /القاهر|الجيز/], [114, /الاسكندري|الإسكندري|البحير/], [124, /الدقهلي|القليوبي|الغربي|كفر الشيخ|المنوفي|الشرقي|دمياط|الاسماعيلي|الإسماعيلي|بورسعيد|بور سعيد|السويس/],
    [141, /الفيوم|بني سويف|بنى سويف|المنيا|اسيوط|أسيوط|سوهاج/], [160, /قنا|الاقصر|الأقصر|اسوان|أسوان|البحر الاحمر|البحر الأحمر|مطروح/], [165, /الساحل/], [181, /سيناء|الوادي الجديد/]];
  function zoneFee(g) { for (var i = 0; i < EX_ZONES.length; i++) if (EX_ZONES[i][1].test(g || '')) return EX_ZONES[i][0]; return EX_ZONES[0][0]; }
  var EX_SHIP = 0;   // set from the order's governorate below; paid by the customer when he changed his mind (not our mistake)
  var OFFERS = [{ k: 'bogo', name: 'اشتري 2 وخد التالتة مجاناً', from: '2026-11-01', to: null, cats: /men collection|women collection/i }];
  // EasyOrders' rule: exactly 2 offer pieces = the cheaper at half; 3+ = one free per 3, the cheapest
  function price(list) {   // EasyOrders BOGO over the offer pieces only (minis / original stay outside)
    var L = list.map(function (x, i) { return { i: i, p: +x.price || 0, o: x.offer !== false }; }).filter(function (x) { return x.o; }).sort(function (a, b) { return a.p - b.p; });
    var n = L.length, sum = L.reduce(function (a, x) { return a + x.p; }, 0), off = 0, tag = {};
    if (n === 2) { off = L[0].p / 2; tag[L[0].i] = 'half'; }
    else if (n >= 3) for (var j = 0; j < Math.floor(n / 3); j++) { off += L[j].p; tag[L[j].i] = 'free'; }
    return { total: sum - off, tag: tag };
  }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  var css = document.createElement('style'); css.id = 'zex-css';
  css.textContent =
    '#zex{position:fixed;inset:0;z-index:9999;background:#f8fafc;direction:rtl;font-family:Almarai,sans-serif;color:#0f172a;display:flex;flex-direction:column}' +
    '#zex .hd{display:flex;align-items:center;gap:10px;padding:12px 16px;background:#fff;border-bottom:1px solid #e2e8f0}#zex .hd b{flex:1;font-size:17px}#zex .hd button{border:0;background:#f1f5f9;border-radius:50%;width:34px;height:34px;font-size:18px}' +
    '#zex .st{display:flex;gap:4px;padding:10px 16px 0}#zex .st i{flex:1;height:4px;border-radius:9px;background:#e2e8f0}#zex .st i.on{background:#14b8a6}' +
    '#zex .bd{flex:1;overflow:auto;padding:14px 16px 140px}#zex h3{font-size:16px;margin:4px 0 10px}#zex p.s{color:#64748b;font-size:13px;margin:0 0 12px;line-height:1.6}' +
    '#zex input[type=tel],#zex input[type=text],#zex textarea{width:100%;box-sizing:border-box;border:1.5px solid #e2e8f0;border-radius:14px;padding:13px 14px;font:600 15px Almarai,sans-serif;margin-bottom:10px;background:#fff}' +
    '#zex .card{background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;padding:10px;display:flex;gap:10px;align-items:center;margin-bottom:10px}#zex .card img{width:62px;height:62px;border-radius:12px;object-fit:cover;background:#f1f5f9}' +
    '#zex .card .t{flex:1;min-width:0}#zex .card .n{font-weight:800;font-size:14px}#zex .card .pr{font-size:12.5px;color:#64748b;margin-top:3px}#zex .card.sel{border-color:#14b8a6;background:#f0fdfa}#zex .card.dis{opacity:.5}' +
    '#zex .tg{display:inline-block;font-size:11.5px;font-weight:800;border-radius:999px;padding:2px 8px;margin-inline-start:6px}#zex .tg.free{background:#dcfce7;color:#15803d}#zex .tg.half{background:#ffedd5;color:#c2410c}' +
    '#zex .chk{width:24px;height:24px;border-radius:8px;border:2px solid #cbd5e1;flex:none}#zex .sel .chk{background:#14b8a6;border-color:#14b8a6}' +
    '#zex .chips{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px}#zex .chips span{border:1.5px solid #e2e8f0;background:#fff;border-radius:999px;padding:8px 12px;font-size:13px;font-weight:700}#zex .chips span.on{border-color:#f97316;background:#fff7ed;color:#c2410c}' +
    '#zex .rule{background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:12px;display:flex;gap:10px;align-items:center;margin-bottom:8px;font-size:14px;font-weight:700}#zex .rule.on{border-color:#14b8a6;background:#f0fdfa}' +
    '#zex .ph{display:flex;gap:10px;margin-top:6px}#zex .ph label{flex:1;aspect-ratio:1;border:2px dashed #cbd5e1;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:12.5px;color:#64748b;background:#fff;background-size:cover;background-position:center;text-align:center;padding:6px}#zex .ph label.ok{border:2px solid #14b8a6;color:transparent}#zex .ph input{display:none}' +
    '#zex img{opacity:.97}' + /* bottle-fx skips imgs under opacity .98 */
    '#zex .d{direction:ltr;unicode-bidi:isolate;font-size:12.5px;font-weight:800;border-radius:999px;padding:4px 9px;white-space:nowrap}#zex .d.up{background:#fff7ed;color:#c2410c}#zex .d.dn{background:#dcfce7;color:#15803d}#zex .d.eq{background:#f1f5f9;color:#475569}' +
    '#zex .ft{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #e2e8f0;padding:10px 16px 14px;box-shadow:0 -6px 20px rgba(15,23,42,.06)}' +
    '#zex .money{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:800;margin-bottom:8px}#zex .money .v{font-size:17px}#zex .money .v.up{color:#c2410c}#zex .money .v.dn{color:#15803d}' +
    '#zex .go{width:100%;border:0;border-radius:14px;padding:14px;font:800 16px Almarai,sans-serif;color:#fff;background:linear-gradient(135deg,#14b8a6,#0d9488)}#zex .go[disabled]{background:#cbd5e1}' +
    '#zex .sum{background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;padding:12px 14px;margin-bottom:12px;font-size:14px;line-height:1.9}#zex .sum b{color:#0f172a}#zex .sum .row{display:flex;justify-content:space-between}' +
    '#zex .swap{display:flex;gap:10px;align-items:flex-start;background:#f0fdfa;border:1.5px solid #99f6e4;border-radius:16px;padding:12px;margin:12px 0;font-size:13.5px;line-height:1.7;color:#134e4a}#zex .swap .ic{flex:none;width:36px;height:36px;border-radius:50%;background:#14b8a6;color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px}#zex .swap b{font-size:14.5px;color:#0f172a}' +
    '#zex .sum .lh{font-size:12.5px;color:#64748b;font-weight:700}#zex .sum .li{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13.5px;line-height:1.4;margin-top:6px}#zex .sum .li img{width:34px;height:34px;border-radius:8px;object-fit:cover;flex:none}' +
    '#zex .ok{text-align:center;padding-top:30px}#zex .ok .c{width:74px;height:74px;border-radius:50%;background:#14b8a6;color:#fff;font-size:40px;display:flex;align-items:center;justify-content:center;margin:0 auto 14px}' +
    '#zex .pv{background:#ecfdf5;border:1px solid #a7f3d0;border-radius:14px;padding:12px;font:13px/1.7 monospace;white-space:pre-wrap;direction:rtl;text-align:right;margin-top:12px}';
  document.head.appendChild(css);

  // ---- sample order (real products, real prices) ----
  var ORDER = { no: '', name: '', phone: '', gov: '', addr: '', items: [] }, WK = 'https://zella-cost-sync.amrxvv.workers.dev', WA = 'https://wa.me/6285659440745', busy = false, err = '';
  var curK = null, CAT = [], picks = {}, reason = {}, repl = {}, rules = [0, 0, 0], photos = [0, 0], step = 0;
  var root = el('<div id="zex"><div class="hd"><b>استبدال طلب</b><button type="button" aria-label="إغلاق">×</button></div><div class="st"><i></i><i></i><i></i><i></i><i></i></div><div class="bd"></div><div class="ft"></div></div>');
  document.body.appendChild(root); root.querySelector('.hd button').onclick = function () { root.remove(); css.remove(); window.__zEx = 0; if (zexWanted()) try { history.replaceState(history.state, '', location.pathname); } catch (x) { } };
  var bd = root.querySelector('.bd'), ft = root.querySelector('.ft');
  if (PRE.ph) ORDER.phone = PRE.ph;
  setTimeout(function () { draw(); if (PRE.ph) lookup(PRE.no); }, 0);

  function catName(p) { return (p.categories || []).map(function (c) { return c.name; }).join(' '); }
  function inOffer(p) { return OFFERS[0].cats.test(catName(p)) && !/mini|original/i.test(catName(p)); }
  function avail(p) { return !(p.disable_orders_for_no_stock && p.quantity <= 0); }
  function pr(p) { return +(p.sale_price || p.price); }
  fetch('https://api.easy-orders.net/api/v1/products?join=categories&limit=1000').then(function (r) { return r.json(); }).then(function (j) {
    var a = Array.isArray(j) ? j : j.data || [];
    CAT = a.filter(function (p) { return inOffer(p) && avail(p) && !p.is_hidden && pr(p) > 0; }).map(function (p) { return { id: p.id, name: p.name, slug: p.slug, th: p.thumb, price: pr(p), g: /women/i.test(catName(p)) ? (/(^|\s)men collection/i.test(catName(p).replace(/women collection/ig, '')) ? 'mw' : 'w') : 'm' }; });
    if (step === 3) draw();
  });

  function diffNow() {
    var old = price(ORDER.items).total;
    var nw = price(ORDER.items.map(function (x, i) { return picks[i] && repl[i] ? repl[i] : x; })).total;
    return nw - old;
  }
  function feeNow() { return chosen().some(function (i) { return /مش عاجباني|مش مناسبة/.test(reason[i] || ''); }) ? EX_SHIP : 0; }
  function netNow() { return diffNow() + feeNow(); }
  function moneyLine() {
    var d = netNow();
    if (d > 0) return '<div class="money"><span>المندوب هياخد منك</span><span class="v up">' + fmt(d) + ' ج.م</span></div>';
    if (d < 0) return '<div class="money"><span>المندوب هيرجعلك</span><span class="v dn">' + fmt(-d) + ' ج.م</span></div>';
    return '<div class="money"><span>الفرق</span><span class="v">من غير أي فلوس ✓</span></div>';
  }
  function bar() { [].forEach.call(root.querySelectorAll('.st i'), function (x, i) { x.classList.toggle('on', i <= step); }); }
  function foot(label, ok, next, money) { ft.innerHTML = (money ? moneyLine() : '') + '<button class="go" type="button"' + (ok ? '' : ' disabled') + '>' + label + '</button>'; ft.querySelector('.go').onclick = function () { if (ok) next(); }; }
  function chosen() { return Object.keys(picks).filter(function (k) { return picks[k]; }); }

  function draw() {
    bar(); bd.scrollTop = 0;
    if (step === 0) {
      bd.innerHTML = '<h3>أهلاً بيك 👋</h3><p class="s">اكتب رقم الموبايل اللي طلبت بيه، وهنجيب آخر أوردر ليك على طول.</p>' + '<div class="swap"><span class="ic">🔁</span><div><b>تبديل في نفس الزيارة</b><br>المندوب بييجي معاه البديل، يستلم منك القطعة ويسلّمك الجديدة في نفس اللحظة. مفيش مشوار تاني ولا هتستنى البديل يتبعت بعدين.</div></div>' +
        '<input type="tel" id="zexph" inputmode="tel" placeholder="رقم الموبايل اللي طلبت بيه" value="' + ORDER.phone + '">' +
        (err ? '<p class="s" style="color:#c2410c;font-weight:700">' + err + '</p>' : '') +
        (ORDER.pick ? '<h3 style="margin-top:6px">عندك كذا أوردر، اختار اللي عايز تبدّل منه:</h3>' + ORDER.pick.map(function (o) { return '<div class="card" data-no="' + o.no + '"><div class="t"><div class="n">أوردر رقم ' + o.no + ' · ' + new Date(o.at).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long' }) + '</div><div class="pr">' + o.items.join('، ') + '</div></div></div>'; }).join('') : '') +
        '<p class="s">الاستبدال متاح خلال 48 ساعة من الاستلام، والمبلغ اللي هتشوفه هو اللي هيتحسب بالظبط.</p>';
      [].forEach.call(bd.querySelectorAll('.card[data-no]'), function (c) { c.onclick = function () { if (!busy) lookup(c.dataset.no); }; });
      foot(busy ? 'لحظة…' : 'هات طلبي', !busy, lookup);
    } else if (step === 1) {
      var pz = price(ORDER.items);
      bd.innerHTML = '<h3>أوردر رقم ' + ORDER.no + '</h3><p class="s">اتطلب بعرض «' + ORDER.offer + '». اختار البرفيوم اللي عايز تبدّله:</p>' +
        ORDER.items.map(function (x, i) { return '<div class="card' + (picks[i] ? ' sel' : '') + (x.offer === false ? ' dis' : '') + '" data-i="' + i + '"><span class="chk"></span><img src="' + x.th + '"><div class="t"><div class="n">' + x.name + '</div><div class="pr">' + fmt(x.price) + ' ج.م' + (pz.tag[i] === 'free' ? '<span class="tg free">مجاناً في العرض</span>' : pz.tag[i] === 'half' ? '<span class="tg half">بنص التمن</span>' : '') + (x.offer === false ? '<span class="tg">مش داخلة في الاستبدال</span>' : '') + '</div></div></div>'; }).join('') +
        (chosen().length ? '<h3 style="margin-top:16px">ليه عايز تبدّل؟</h3><div class="chips">' + ['مش عاجباني الريحة', 'مش مناسبة ليا', 'وصلني غلط', 'فيها عيب أو تسريب'].map(function (r) { var on = chosen().every(function (k) { return reason[k] === r; }); return '<span class="' + (on ? 'on' : '') + '">' + r + '</span>'; }).join('') + '</div>' : '') +
        '<p class="s">الميني والأوريجينال مش داخلين في الاستبدال.</p>';
      [].forEach.call(bd.querySelectorAll('.card'), function (c) { c.onclick = function () { if (c.classList.contains('dis')) return; var i = c.dataset.i; picks[i] = !picks[i]; if (!picks[i]) { delete repl[i]; } draw(); }; });
      [].forEach.call(bd.querySelectorAll('.chips span'), function (s) { s.onclick = function () { chosen().forEach(function (k) { reason[k] = s.textContent; }); draw(); }; });
      foot('التالي', chosen().length && chosen().every(function (k) { return reason[k]; }), function () { step = 2; draw(); });
    } else if (step === 2) {
      var dmg = chosen().some(function (k) { return /عيب|غلط/.test(reason[k]); });
      var R = dmg ? [] : ['القطعة في علبتها الأصلية وكاملة', 'مفيش حاجة ناقصة (الغطا، الكرتونة، الهدية)', 'اتجرّبت بخّة أو اتنين بس'];
      bd.innerHTML = '<h3>حالة القطعة</h3><p class="s">' + (dmg ? 'آسفين إن ده حصل 🙏 صوّرلنا المشكلة علشان نبعتلك البديل بسرعة، والشحن علينا.' : 'علشان نقدر نستبدلها لازم ترجع بنفس حالتها وقت الاستلام. أكّد على النقط دي:') + '</p>' +
        R.map(function (r, i) { return '<div class="rule' + (rules[i] ? ' on' : '') + '" data-i="' + i + '"><span class="chk" style="' + (rules[i] ? 'background:#14b8a6;border-color:#14b8a6' : '') + '"></span>' + r + '</div>'; }).join('') +
        '<h3 style="margin-top:14px">صورتين للقطعة</h3><div class="ph">' + (dmg ? ['صورة المشكلة', 'صورة العلبة'] : ['القزازة من الجنب (تبان الكمية)', 'العلبة']).map(function (t, i) { return '<label class="' + (photos[i] ? 'ok' : '') + '" style="' + (photos[i] ? 'background-image:url(' + photos[i] + ')' : '') + '"><span style="font-size:26px">📷</span>' + t + '<input type="file" accept="image/*" capture="environment" data-i="' + i + '"></label>'; }).join('') + '</div>';
      [].forEach.call(bd.querySelectorAll('.rule'), function (r) { r.onclick = function () { rules[r.dataset.i] = !rules[r.dataset.i]; draw(); }; });
      [].forEach.call(bd.querySelectorAll('.ph input'), function (inp) { inp.onchange = function () { var f = inp.files[0]; if (f) shrink(f, function (d) { photos[inp.dataset.i] = d; draw(); }); }; });
      foot('التالي', (dmg || rules.slice(0, 3).every(Boolean)) && photos[0] && photos[1], function () { step = 3; draw(); });
    } else if (step === 3) {
      var ch = chosen(); if (ch.indexOf(String(curK)) < 0) curK = ch.filter(function (x) { return !repl[x]; })[0] || ch[0];
      var k = curK, cur = ORDER.items[k], q = (bd.querySelector('#zexq') || {}).value || '';
      var bad = /مش عاجباني/.test(reason[k] || '');
      var list = CAT.filter(function (p) { return p.slug !== cur.slug && (p.g === cur.g || p.g === 'mw' || cur.g === 'mw'); });
      if (q) { var w = q.toLowerCase().split(/\s+/); list = list.filter(function (p) { return w.every(function (x) { return p.name.toLowerCase().indexOf(x) >= 0; }); }); }
      else list.sort(function (a, b) { return Math.abs(a.price - cur.price) - Math.abs(b.price - cur.price); });
      list = list.slice(0, 12);
      var base = price(ORDER.items).total;
      bd.innerHTML = (ch.length > 1 ? '<div class="chips">' + ch.map(function (x, n) { return '<span data-k="' + x + '" class="' + (x == k ? 'on' : '') + '">' + (repl[x] ? '✓ ' : (n + 1) + '. ') + ORDER.items[x].name + '</span>'; }).join('') + '</div>' : '') + '<h3>اختار البديل لـ ' + cur.name + '</h3><p class="s">' + (bad ? 'جنب كل برفيوم مكتوب الفرق بالظبط بنفس عرض طلبك.' : 'جنب كل برفيوم مكتوب الفرق بالظبط بنفس عرض طلبك.') + '</p>' +
        '<input type="text" id="zexq" placeholder="دوّر بالاسم…" value="' + q + '">' +
        list.map(function (p) {
          var items = ORDER.items.map(function (x, i) { return i == k ? p : (picks[i] && repl[i] ? repl[i] : x); });
          var d = price(items).total - base, pz = price(items);
          return '<div class="card' + (repl[k] && repl[k].id === p.id ? ' sel' : '') + '" data-id="' + p.id + '"><img src="' + p.th + '"><div class="t"><div class="n">' + p.name + '</div><div class="pr">' + fmt(p.price) + ' ج.م' + (pz.tag[k] === 'free' ? '<span class="tg free">هتبقى مجاناً</span>' : '') + '</div></div><span class="d ' + (d > 0 ? 'up' : d < 0 ? 'dn' : 'eq') + '">' + (d > 0 ? '+' + fmt(d) : d < 0 ? '−' + fmt(-d) : 'نفس السعر') + '</span></div>';
        }).join('');
      var qi = bd.querySelector('#zexq'); qi.oninput = function () { var v = qi.value, pos = qi.selectionStart; draw(); var n = bd.querySelector('#zexq'); n.value = v; n.focus(); n.setSelectionRange(pos, pos); };
      [].forEach.call(bd.querySelectorAll('.chips span[data-k]'), function (c) { c.onclick = function () { curK = c.dataset.k; draw(); }; });
      [].forEach.call(bd.querySelectorAll('.card'), function (c) { c.onclick = function () { repl[k] = CAT.filter(function (p) { return p.id === c.dataset.id; })[0]; draw(); }; });
      var left = ch.filter(function (x) { return !repl[x]; });
      foot(left.length ? 'البديل اللي بعده' : 'التالي', !!repl[k], function () { if (left.length) { curK = left[0]; draw(); } else { step = 4; draw(); } }, true);
    } else if (step === 4) {
      var newItems = ORDER.items.map(function (x, i) { return picks[i] && repl[i] ? repl[i] : x; }), o = price(ORDER.items), n2 = price(newItems), dd = diffNow(), fe = feeNow(), d = dd + fe;
      bd.innerHTML = '<h3>راجع طلب الاستبدال</h3>' +
        '<div class="sum"><div class="lh">هتسلّم للمندوب</div>' + chosen().map(function (k) { return '<div class="li"><img src="' + ORDER.items[k].th + '">' + ORDER.items[k].name + '</div>'; }).join('') + '<div class="lh" style="margin-top:8px">هيسلّمك</div>' + chosen().map(function (k) { return '<div class="li"><img src="' + repl[k].th + '">' + repl[k].name + '</div>'; }).join('') + '</div>' +
        '<div class="sum"><div class="row"><span>طلبك كان</span><span>' + fmt(o.total) + ' ج.م</span></div><div class="row"><span>بعد الاستبدال (بنفس العرض)</span><span>' + fmt(n2.total) + ' ج.م</span></div>' +
        '<div class="row"><span>فرق البرفيومات</span><span class="d ' + (dd > 0 ? 'up' : dd < 0 ? 'dn' : 'eq') + '">' + (dd > 0 ? '+' + fmt(dd) : dd < 0 ? '−' + fmt(-dd) : '0') + '</span></div>' + (fe ? '<div class="row"><span>رسوم الاستبدال (شحن ' + ORDER.gov + ')</span><span class="d up">+' + fmt(fe) + '</span></div>' : '') + '<div class="row" style="border-top:1px dashed #e2e8f0;margin-top:4px;padding-top:4px"><b>' + (d > 0 ? 'هتدفع للمندوب' : d < 0 ? 'المندوب هيرجعلك' : 'الفرق') + '</b><b style="color:' + (d > 0 ? '#c2410c' : d < 0 ? '#15803d' : '#0f172a') + '">' + (d ? fmt(Math.abs(d)) + ' ج.م' : 'من غير أي فلوس') + '</b></div></div>' +
        '<div class="swap"><span class="ic">🔁</span><div><b>تبديل في نفس الزيارة</b><br>المندوب بييجي معاه البديل، يستلم منك القطعة ويسلّمك الجديدة في نفس اللحظة. مفيش مشوار تاني ولا هتستنى البديل يتبعت بعدين.</div></div>' + '<h3>العنوان</h3><p class="s">المندوب هييجي على نفس عنوان الأوردر. لو عايز عنوان تاني اكتبه هنا:</p><textarea id="zexad" rows="2" placeholder="عنوان تاني (اختياري)">' + ORDER.addr + '</textarea>' + (err ? '<p class="s" style="color:#c2410c;font-weight:700">' + err + '</p>' : '') + '<p class="s">هنراجع طلبك ونرد عليك واتساب.</p>';
      foot(busy ? 'بنبعت…' : 'ابعت طلب الاستبدال', !busy, submit, true);
    } else {
      var d2 = netNow();
      var money = d2 > 0 ? 'هتدفع للمندوب ' + fmt(d2) + ' ج.م' : d2 < 0 ? 'المندوب هيرجعلك ' + fmt(-d2) + ' ج.م' : 'من غير أي فلوس';
      bd.innerHTML = '<div class="ok"><div class="c">✓</div><h3>طلبك وصلنا</h3><p class="s">هنراجع الصور ونرد عليك واتساب خلال ساعات العمل. بعد الموافقة المندوب هييجي بالبديل ويستلم منك القطعة في نفس الزيارة، و' + money + '.</p></div>';
      ft.innerHTML = '<button class="go" type="button">تمام</button>'; ft.querySelector('.go').onclick = function () { root.querySelector('.hd button').click(); };
    }
  }
  function post(path, body) { return fetch(WK + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }
  function waLine(t) { return t + ' <a href="' + WA + '" target="_blank" rel="noopener" style="color:#0d9488">كلّمنا واتساب</a>'; }
  function lookup(sel) {
    var en = function (v) { return String(v || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }); };
    var ph = en((bd.querySelector('#zexph') || {}).value), no = typeof sel === 'string' ? sel : '';
    ORDER.phone = ph; ORDER.no = no; err = '';
    if (!/^(\+?20|0)?1[0125]\d{8}$/.test(ph.replace(/[^\d+]/g, ''))) { err = 'اكتب رقم الموبايل صح (11 رقم يبدأ بـ 01).'; return draw(); }
    busy = true; draw();
    post('/exchange/lookup', { phone: ph, no: no }).then(function (j) {
      busy = false;
      if (!j.ok) { err = j.err === 'rate' ? 'جرّبت كتير، استنى شوية وجرّب تاني.' : waLine('مش لاقيين أوردر من الموقع بالرقم ده. اتأكد منه، أو'); return draw(); }
      if (j.pick) { ORDER.pick = j.pick; return draw(); }
      ORDER.pick = null;
      if (j.late) { err = waLine('عدّت 48 ساعة من استلام الأوردر، فمش هينفع نستبدله من هنا.'); return draw(); }
      if (j.open) { err = waLine(j.open === 'new' ? 'عندك طلب استبدال للأوردر ده لسه بنراجعه.' : 'الأوردر ده اتوافق على استبداله قبل كده.'); return draw(); }
      ORDER.no = j.no; ORDER.name = j.nm; ORDER.gov = j.gov; ORDER.addr = j.addr; ORDER.offer = j.offer; EX_SHIP = +j.fee || 0;
      ORDER.items = j.pieces.map(function (x) { return { id: 'o' + x.i, i: x.i, name: x.n, price: +x.p || 0, th: x.th, slug: x.slug, g: x.g, offer: !!x.offer }; });
      if (!ORDER.items.some(function (x) { return x.offer; })) { err = waLine('القطع اللي في الأوردر ده مش داخلة في الاستبدال من الموقع.'); return draw(); }
      picks = {}; reason = {}; repl = {}; step = 1; draw();
    }).catch(function () { busy = false; err = 'النت فيه مشكلة، جرّب تاني.'; draw(); });
  }
  function shrink(f, cb) {   // ≤ 1080 px JPEG
    var im = new Image(), u = URL.createObjectURL(f);
    im.onload = function () { var k = Math.min(1, 1080 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); cb(c.toDataURL('image/jpeg', 0.8)); };
    im.onerror = function () { URL.revokeObjectURL(u); };
    im.src = u;
  }
  function submit() {
    err = ''; busy = true;
    var ad = ((bd.querySelector('#zexad') || {}).value || '').trim(), r0 = reason[chosen()[0]];
    ORDER.addr = ad; draw();
    post('/exchange', { phone: ORDER.phone, no: ORDER.no, reason: r0, ticks: rules.slice(0, 3).map(Boolean), photos: photos, addr: ad, net: netNow(),
      picks: chosen().map(function (k) { return { i: ORDER.items[k].i, slug: repl[k].slug }; }) }).then(function (j) {
      busy = false;
      if (!j.ok) { err = j.err === 'late' ? 'عدّت 48 ساعة من الاستلام.' : j.err === 'repl' ? 'البديل اللي اخترته خلص دلوقتي، اختار غيره.' : j.err === 'photo' ? 'الصور مش واضحة، صوّرها تاني.' : waLine('حصلت مشكلة ومقدرناش نبعت الطلب.'); return draw(); }
      step = 5; draw();
      try { window.clarity && window.clarity('event', 'exchange_sent'); } catch (x) { }
    }).catch(function () { busy = false; err = 'النت فيه مشكلة، جرّب تاني.'; draw(); });
  }
  function groupMsg() {
    var d = netNow();
    return '🔁 استبدال · أوردر #' + ORDER.no + '\n' + ORDER.name + '\n' + ORDER.phone + '\nعنوان الشحن\n' + ORDER.addr + '\n\n' + ORDER.gov + '\n\n' +
      (d > 0 ? d + ' (هنحصّله)' : d < 0 ? d + ' (هنرجعله)' : '0') + (feeNow() ? '\n(فرق ' + diffNow() + ' + رسوم ' + feeNow() + ')' : '') + '\nهنبعتله:\n' + chosen().map(function (k) { return '1 ' + repl[k].name; }).join('\n') + '\nهنرجع منه:\n' + chosen().map(function (k) { return '1 ' + ORDER.items[k].name; }).join('\n');
  }
  }
})();
// Links to the exchange page (owner «انشر» 2026-12-09): (1) product page row «الاستبدال والاسترجاع»
// gets a button «ابدأ الاستبدال من هنا»; (2) the footer gets a line «استبدال أوردر». Both open window.zellaExchange().
(function () {
  if (window.__zExLinks) return; window.__zExLinks = 1;
  var css = document.createElement('style'); css.id = 'zexl-css';
  css.textContent = '.zexl{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;background:#f0fdfa;border:1.5px solid #99f6e4;border-radius:14px;padding:10px 12px;font:700 13.5px Almarai,sans-serif;color:#134e4a;text-decoration:none;cursor:pointer}' +
    '.zexl b{background:#14b8a6;color:#fff;border-radius:999px;padding:6px 12px;font-size:13px;white-space:nowrap}' +
    '.zexf{display:block;text-align:center;margin:14px auto 6px;font:700 14px Almarai,sans-serif;color:#14b8a6;text-decoration:underline;text-underline-offset:4px;cursor:pointer}';
  document.head.appendChild(css);
  function open(e) { e.preventDefault(); if (window.zellaExchange) window.zellaExchange(); }
  function tick() {
    var d = document.querySelector('#zeta details[data-k="2"] .zm-b');
    if (d && !d.querySelector('.zexl')) { var a = document.createElement('a'); a.className = 'zexl'; a.href = '/?exchange'; a.innerHTML = '<span>استلمت أوردرك وعايز تبدّل؟</span><b>ابدأ الاستبدال</b>'; a.onclick = open; d.appendChild(a); }
    var f = document.querySelector('footer');
    if (f && !f.querySelector('.zexf')) { var b = document.createElement('a'); b.className = 'zexf'; b.href = '/?exchange'; b.textContent = 'استبدال أوردر'; b.onclick = open; f.insertBefore(b, f.firstChild); }
  }
  tick(); setInterval(tick, 600);
})();
// zella-store.com «أوردراتي» (site chat #7, owner 2026-12-09 «أيوه ابدأ»; idea from mavin-wear.com «Track your order», kept on our site).
// Opens on ?orders / #orders or window.zellaOrders(). Phone -> worker POST /myorders -> each site order of the last 45 days:
// pictures, journey اتطلب -> اتأكد -> اتشحن -> اتسلّم (from the shipping WhatsApp moments), expected day, amount at the door,
// Bosta number, and after delivery (48 h) «ابدأ الاستبدال» (opens exchange.js with the phone + order filled) + the exchange status.
(function () {
  function want() { return /[?&#]orders\b/.test(location.search + location.hash); }
  window.zellaOrders = function () { if (window.__zMo) return; window.__zMo = 1; start(); };
  if (want()) { if (document.body) window.zellaOrders(); else document.addEventListener('DOMContentLoaded', window.zellaOrders); }
  function start() {
    var WK = window.__zmoWorker || 'https://zella-cost-sync.amrxvv.workers.dev', WA = 'https://wa.me/6285659440745';
    var css = document.createElement('style'); css.id = 'zmo-css';
    css.textContent =
      '#zmo{position:fixed;inset:0;z-index:9998;background:#f8fafc;direction:rtl;font-family:Almarai,sans-serif;color:#0f172a;display:flex;flex-direction:column}' +
      '#zmo .hd{display:flex;align-items:center;gap:10px;padding:12px 16px;background:#fff;border-bottom:1px solid #e2e8f0}#zmo .hd b{flex:1;font-size:17px}#zmo .hd button{border:0;background:#f1f5f9;border-radius:50%;width:34px;height:34px;font-size:18px}' +
      '#zmo .bd{flex:1;overflow:auto;padding:14px 16px 40px}#zmo h3{font-size:16px;margin:4px 0 10px}#zmo p.s{color:#64748b;font-size:13px;margin:0 0 12px;line-height:1.6}' +
      '#zmo input{width:100%;box-sizing:border-box;border:1.5px solid #e2e8f0;border-radius:14px;padding:13px 14px;font:600 15px Almarai,sans-serif;margin-bottom:10px;background:#fff}' +
      '#zmo .go{width:100%;border:0;border-radius:14px;padding:14px;font:800 16px Almarai,sans-serif;color:#fff;background:linear-gradient(135deg,#14b8a6,#0d9488)}#zmo .go[disabled]{background:#cbd5e1}' +
      '#zmo .oc{background:#fff;border:1.5px solid #e2e8f0;border-radius:18px;padding:14px;margin-bottom:14px}' +
      '#zmo .top{display:flex;align-items:center;gap:8px}#zmo .top b{flex:1;font-size:15px}#zmo .top small{color:#64748b;font-size:12.5px}' +
      '#zmo .pill{font-size:12px;font-weight:800;border-radius:999px;padding:4px 10px;white-space:nowrap}#zmo .pill.ok{background:#dcfce7;color:#15803d}#zmo .pill.go2{background:#fff7ed;color:#c2410c}#zmo .pill.wt{background:#f1f5f9;color:#475569}#zmo .pill.bad{background:#fee2e2;color:#b91c1c}' +
      '#zmo .pics{display:flex;gap:8px;margin:12px 0 4px;overflow-x:auto}#zmo .pics img{width:54px;height:54px;border-radius:12px;object-fit:cover;background:#f1f5f9;flex:none;opacity:.97}' +
      '#zmo .nms{font-size:12.5px;color:#475569;line-height:1.6}' +
      '#zmo .trk{display:flex;margin:16px 0 6px;position:relative}#zmo .trk:before{content:"";position:absolute;top:13px;right:12.5%;left:12.5%;height:3px;background:#e2e8f0;border-radius:3px}' +
      '#zmo .trk i.ln{position:absolute;top:13px;right:12.5%;height:3px;background:#14b8a6;border-radius:3px;transition:width .8s}' +
      '#zmo .st{flex:1;text-align:center;position:relative;z-index:1}#zmo .st .d{width:28px;height:28px;border-radius:50%;margin:0 auto 6px;background:#fff;border:3px solid #e2e8f0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#fff;font-weight:800;box-sizing:border-box}' +
      '#zmo .st.on .d{background:#14b8a6;border-color:#14b8a6}#zmo .st.now .d{background:#fff;border-color:#f97316;box-shadow:0 0 0 4px #ffedd5}#zmo .st b{display:block;font-size:12px}#zmo .st small{display:block;font-size:11px;color:#64748b;margin-top:2px;direction:rtl}' +
      '#zmo .line{background:#f8fafc;border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.7;margin-top:10px}#zmo .line b{color:#0f172a}' +
      '#zmo .row{display:flex;justify-content:space-between;align-items:center;font-size:13px;margin-top:10px;color:#475569}#zmo .row b{color:#0f172a}' +
      '#zmo .tn{direction:ltr;unicode-bidi:isolate;font-weight:800;color:#0f172a}#zmo a.sm{color:#0d9488;font-size:12.5px;font-weight:700}' +
      '#zmo .exb{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;background:#f0fdfa;border:1.5px solid #99f6e4;border-radius:14px;padding:10px 12px;font-size:13px;color:#134e4a;font-weight:700}' +
      '#zmo .exb button{border:0;background:#14b8a6;color:#fff;border-radius:999px;padding:8px 14px;font:800 13px Almarai,sans-serif;white-space:nowrap}' +
      '#zmo .exs{margin-top:12px;border-radius:14px;padding:10px 12px;font-size:13px;font-weight:700}#zmo .exs.new{background:#fff7ed;color:#9a3412}#zmo .exs.ok{background:#dcfce7;color:#166534}#zmo .exs.no{background:#fee2e2;color:#991b1b}' +
      '#zmo .err{color:#c2410c;font-weight:700;font-size:13px;margin:0 0 10px}#zmo .err a{color:#0d9488}' +
      '#zmo .chg{color:#0d9488;font-size:12.5px;font-weight:700;background:none;border:0;padding:0;font-family:inherit}';
    document.head.appendChild(css);
    var root = document.createElement('div'); root.id = 'zmo';
    root.innerHTML = '<div class="hd"><b>أوردراتي</b><button type="button" aria-label="إغلاق">×</button></div><div class="bd"></div>';
    document.body.appendChild(root);
    var bd = root.querySelector('.bd');
    root.querySelector('.hd button').onclick = function () { root.remove(); css.remove(); window.__zMo = 0; if (want()) try { history.replaceState(history.state, '', location.pathname); } catch (x) { } };
    var ph = '', data = null, busy = false, err = '';
    try { ph = localStorage.getItem('zmo-ph') || localStorage.getItem('zwa-phone') || sessionStorage.getItem('zwa-phone') || ''; } catch (x) { }
    function M(n) { return Math.round(n || 0).toLocaleString('en-US'); }
    function day(t) { return new Date(t).toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }); }
    function dm(t) { return new Date(t).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long' }); }
    function en(v) { return String(v || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }); }
    function load() {
      var p = en(ph).replace(/[^\d]/g, '').replace(/^(0020|20)(?=1)/, '0');
      if (!/^01[0125]\d{8}$/.test(p)) { err = 'اكتب رقم الموبايل صح (11 رقم يبدأ بـ 01).'; return draw(); }
      busy = true; err = ''; draw();
      fetch(WK + '/myorders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: p }) }).then(function (r) { return r.json(); }).then(function (j) {
        busy = false;
        if (!j.ok) { err = j.err === 'rate' ? 'جرّبت كتير، استنى شوية وجرّب تاني.' : 'مش لاقيين أوردرات من الموقع بالرقم ده في آخر 45 يوم. <a href="' + WA + '" target="_blank" rel="noopener">كلّمنا واتساب</a>'; data = null; return draw(); }
        data = j.orders; try { localStorage.setItem('zmo-ph', p); } catch (x) { }
        draw();
        try { window.clarity && window.clarity('event', 'myorders_show'); } catch (x) { }
      }).catch(function () { busy = false; err = 'النت فيه مشكلة، جرّب تاني.'; draw(); });
    }
    function card(o) {
      var stage = o.del ? 3 : o.ship ? 2 : o.conf ? 1 : 0;
      var pill = o.del ? '<span class="pill ok">اتسلّم ✓</span>' : o.fail ? '<span class="pill bad">محاولة ما نجحتش</span>' : o.out ? '<span class="pill go2">خارجلك النهارده</span>' : o.ship ? '<span class="pill go2">في الطريق</span>' : o.conf ? '<span class="pill wt">بنجهّزه</span>' : '<span class="pill wt">مستني تأكيدك</span>';
      var S = [['اتطلب', o.at], ['اتأكد', o.conf > 1 ? o.conf : 0], ['اتشحن', o.ship], ['اتسلّم', o.del]];
      var trk = '<div class="trk"><i class="ln" style="width:' + (stage / 3 * 75) + '%"></i>' + S.map(function (s, k) {
        var on = k <= stage, now = k === stage + 1;
        return '<div class="st' + (on ? ' on' : '') + (now ? ' now' : '') + '"><div class="d">' + (on ? '✓' : '') + '</div><b>' + s[0] + '</b><small>' + (k <= stage && s[1] > 1 ? dm(s[1]) : k === 3 && !o.del ? 'بحد أقصى ' + dm(Date.parse(o.eta)) : '') + '</small></div>'; }).join('') + '</div>';
      var line = o.del ? 'اتسلّم ' + day(o.del) + '. نتمنى البرفيوم يعجبك 🤍'
        : o.fail ? 'المندوب ماعرفش يوصلك. رد علينا على الواتساب بالميعاد اللي يناسبك وهنبعتهولك تاني.'
        : o.out ? 'المندوب خارجلك النهارده، خلّي موبايلك جنبك 🛵'
        : o.ship ? 'اتسلّم لشركة الشحن، وهيوصلك بحد أقصى <b>' + day(Date.parse(o.eta)) + '</b>.'
        : o.conf ? 'أوردرك اتأكد وبنجهّزه للشحن، وهيوصلك بحد أقصى <b>' + day(Date.parse(o.eta)) + '</b>.'
        : o.need ? 'طلبت تعديل على الأوردر، هنكلّمك نظبطه.'
        : 'بعتنالك رسالة واتساب، رد بـ <b>1</b> علشان نأكد الأوردر ونشحنه.';
      var ex = '';
      if (o.ex) ex = o.ex.st === 'new' ? '<div class="exs new">طلب الاستبدال وصلنا وبنراجعه، هنرد عليك واتساب ⏳</div>'
        : o.ex.st === 'ok' ? '<div class="exs ok">اتوافق على الاستبدال ✓ المندوب هييجي بالبديل ويستلم منك القطعة في نفس الزيارة.</div>'
        : '<div class="exs no">طلب الاستبدال اترفض' + (o.ex.why ? ': ' + o.ex.why : '') + '.</div>';
      else if (o.canEx) ex = '<div class="exb"><span>عايز تبدّل حاجة؟ لسه معاك ' + Math.max(1, Math.round(o.exLeft / 36e5)) + ' ساعة</span><button type="button" data-ex="' + o.no + '">ابدأ الاستبدال</button></div>';
      return '<div class="oc"><div class="top"><b>أوردر رقم ' + o.no + '</b><small>' + dm(o.at) + '</small>' + pill + '</div>' +
        '<div class="pics">' + o.items.map(function (i) { return i.th ? '<img src="' + i.th + '" alt="">' : ''; }).join('') + '</div>' +
        '<div class="nms">' + o.items.map(function (i) { return i.n + (i.q > 1 ? ' ×' + i.q : ''); }).join(' · ') + '</div>' + trk +
        '<div class="line">' + line + '</div>' +
        (!o.del && o.amt ? '<div class="row"><span>المطلوب عند الاستلام</span><b>' + M(o.amt) + ' ج.م</b></div>' : '') +
        (o.tn ? '<div class="row"><span>رقم الشحنة <span class="tn">' + o.tn + '</span></span><a class="sm" href="https://bosta.co/ar-eg/tracking-shipments?shipment-number=' + o.tn + '" target="_blank" rel="noopener">تتبّعها على بوسطة</a></div>' : '') + ex + '</div>';
    }
    function draw() {
      if (!data) {
        bd.innerHTML = '<h3>تابع أوردرك 📦</h3><p class="s">اكتب رقم الموبايل اللي طلبت بيه، وهتشوف أوردرك وصل لفين، ولو حابب تبدّل حاجة تبدأ من هنا.</p>' +
          '<input type="tel" id="zmoph" inputmode="tel" placeholder="رقم الموبايل" value="' + ph + '">' + (err ? '<p class="err">' + err + '</p>' : '') +
          '<button class="go" type="button"' + (busy ? ' disabled' : '') + '>' + (busy ? 'لحظة…' : 'هات أوردراتي') + '</button>';
        bd.querySelector('#zmoph').oninput = function (e) { ph = e.target.value; };
        bd.querySelector('.go').onclick = function () { if (!busy) load(); };
        return;
      }
      bd.innerHTML = '<div class="row" style="margin:0 0 12px"><span>أوردرات <span class="tn">' + en(ph) + '</span></span><button class="chg" type="button">رقم تاني؟</button></div>' + data.map(card).join('') +
        '<p class="s" style="text-align:center">عندك سؤال؟ <a class="sm" href="' + WA + '" target="_blank" rel="noopener">كلّمنا واتساب</a></p>';
      bd.querySelector('.chg').onclick = function () { data = null; err = ''; try { localStorage.removeItem('zmo-ph'); } catch (x) { } draw(); };
      [].forEach.call(bd.querySelectorAll('[data-ex]'), function (b) { b.onclick = function () { if (window.zellaExchange) window.zellaExchange(en(ph), b.dataset.ex); }; });
    }
    draw();
    if (ph) load();
  }
  // footer line «أوردراتي» next to exchange.js's «استبدال أوردر»
  var t = setInterval(function () {
    var f = document.querySelector('footer'); if (!f || f.querySelector('.zmof')) return;
    var a = document.createElement('a'); a.className = 'zmof'; a.href = '/?orders'; a.textContent = 'أوردراتي · تابع أوردرك';
    a.style.cssText = 'display:block;text-align:center;margin:14px auto 6px;font:700 14px Almarai,sans-serif;color:#14b8a6;text-decoration:underline;text-underline-offset:4px;cursor:pointer';
    a.onclick = function (e) { e.preventDefault(); window.zellaOrders(); };
    f.insertBefore(a, f.firstChild);
  }, 700);
})();
// Side menu redesign (site chat #7, owner 2026-12-09: «حاسه بزيادة… طوّره… حط فيه الاستبدال وأوردراتي»).
// bogo.js builds .zh-drawer (Home + header collection links + All Collections, English rows); here its links are replaced by:
// offer strip, «تسوّق» picture tiles (رجالي / حريمي / ميني / أوريجينال + wide عروض وباكدجات), «طلبي» rows (أوردراتي ·
// استبدال أوردر · واتساب) and a trust line. bogo.js keeps opening / closing it (.zh-close, .zh-overlay, .zh-drawer a).
(function () {
  if (window.__zMenuPlus) return; window.__zMenuPlus = 1;
  var B = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@7d43f04b465f2b5428ff6e472972da28bc8343ab/bottles/', WA = 'https://wa.me/6285659440745';
  var css = document.createElement('style'); css.id = 'zmp2-css';
  css.textContent =
    '.zh-drawer.zmn{direction:rtl;font-family:Almarai,sans-serif;display:flex;flex-direction:column;background:#f8fafc}' +
    '.zh-drawer.zmn .zh-head span{font-family:Almarai,sans-serif}' +
    '.zmn-b{flex:1;overflow:auto;padding:14px 16px 22px}' +
    '.zmn-of{display:flex;align-items:center;justify-content:center;gap:6px;background:#fff7ed;color:#c2410c;border:1.5px solid #fed7aa;border-radius:14px;padding:10px;font-weight:800;font-size:14px;margin-bottom:16px}' +
    '.zmn-h{font-size:12.5px;font-weight:800;color:#64748b;margin:0 2px 8px;letter-spacing:.2px}' +
    '.zmn-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px}' +
    '.zh-drawer.zmn a.zmn-t{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;border-radius:16px;overflow:hidden;aspect-ratio:1/1;background:linear-gradient(165deg,#f0fdfa 0%,#ffffff 55%,#f1f5f9 100%);border:1.5px solid #e2e8f0;padding:8px 6px 10px;text-decoration:none}' +
    '.zmn-t .bt{flex:1;display:flex;align-items:flex-end;justify-content:center;gap:2px;min-height:0;width:100%}' +
    '.zmn-t img{height:100%;max-height:96px;width:auto;object-fit:contain;opacity:.97;filter:drop-shadow(0 6px 8px rgba(15,23,42,.18))}' +
    '.zmn-t b{margin-top:6px;color:#0f172a;font-size:15px;font-weight:800}' +
    '.zh-drawer.zmn a.zmn-t.w{grid-column:1/-1;aspect-ratio:auto;height:118px;flex-direction:row;justify-content:space-between;padding:10px 16px;background:linear-gradient(135deg,#fff7ed,#ffffff 60%,#f0fdfa)}' +
    '.zmn-t.w .bt{flex:none;width:auto;max-width:58%;height:96px;overflow:hidden}.zmn-t.w img{max-height:86px}.zmn-t.w b{margin:0;font-size:16px;text-align:right}.zmn-t.w b small{display:block;font-size:12px;color:#c2410c;margin-top:3px}' +
    '.zh-drawer.zmn a.zmn-t:after,.zh-drawer.zmn a.zmn-r:after{display:none!important}' +
    '.zmn-l{background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;overflow:hidden;margin-bottom:14px}' +
    '.zh-drawer.zmn a.zmn-r{display:flex;align-items:center;gap:12px;padding:13px 14px;border:0;border-bottom:1px solid #f1f5f9;color:#0f172a;text-decoration:none;font-size:14.5px;font-weight:800}' +
    '.zh-drawer.zmn a.zmn-r:last-child{border-bottom:0}' +
    '.zmn-r i{flex:none;width:36px;height:36px;border-radius:50%;background:#f0fdfa;color:#0d9488;display:flex;align-items:center;justify-content:center}' +
    '.zmn-r span{flex:1}.zmn-r small{display:block;font-size:12px;color:#64748b;font-weight:700;margin-top:2px}' +
    '.zmn-r em{font-style:normal;color:#94a3b8;font-size:18px}' +
    '.zmn-tr{text-align:center;font-size:12.5px;color:#64748b;font-weight:700;line-height:1.8}';
  document.head.appendChild(css);
  var ic = function (p) { return '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  var T = [['/collections/men?sort=created_at%2Cdesc', 'رجالي', 'sauvagehigh'], ['/collections/women?sort=created_at%2Cdesc', 'حريمي', 'Delina'],
    ['/collections/minisize', 'ميني', 'noirmini'], ['/collections/arabicperfumes', 'أوريجينال', 'Kahilan']];
  var img = function (s) { return '<img src="' + B + s + '-bottle-s.webp" alt="" loading="lazy">'; };
  function body() {
    return '<div class="zmn-b">' +
      '<div class="zmn-of">اشتري 2 والتالتة مجاناً 🎁</div>' +
      '<div class="zmn-h">تسوّق</div><div class="zmn-g">' +
      T.map(function (t) { return '<a class="zmn-t" href="' + t[0] + '"><span class="bt">' + img(t[2]) + '</span><b>' + t[1] + '</b></a>'; }).join('') +
      '<a class="zmn-t w" href="/collections/savingspackagesoffers"><b>عروض وباكدجات<small>باكدجات بسعر أقل</small></b><span class="bt">' + img('labelle1') + img('sauvagehigh') + '</span></a></div>' +
      '<div class="zmn-h">طلبي</div><div class="zmn-l">' +
      '<a class="zmn-r" href="/?orders" data-z="orders"><i>' + ic('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 11h18M8 7V4h8v3"/>') + '</i><span>أوردراتي<small>تابع أوردرك وصل لفين</small></span></a>' +
      '<a class="zmn-r" href="/?exchange" data-z="exchange"><i>' + ic('<path d="M4 7h13l-3-3M20 17H7l3 3"/>') + '</i><span>استبدال أوردر<small>خلال 48 ساعة من الاستلام</small></span></a>' +
      '<a class="zmn-r" href="' + WA + '" target="_blank" rel="noopener"><i>' + ic('<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/>') + '</i><span>كلّمنا واتساب<small>بنرد عليك بسرعة</small></span></a>' +
      '</div><div class="zmn-tr">الدفع عند الاستلام · معاينة قبل ما تدفع ✓</div></div>';
  }
  function fix() {
    var d = document.querySelector('.zh-drawer'); if (!d || d.classList.contains('zmn')) return;
    var head = d.querySelector('.zh-head'); if (!head) return;
    [].slice.call(d.children).forEach(function (c) { if (c !== head) c.remove(); });
    var s = head.querySelector('span'); if (s) s.textContent = 'القائمة';
    d.insertAdjacentHTML('beforeend', body()); d.classList.add('zmn');
    [].forEach.call(d.querySelectorAll('[data-z]'), function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var z = a.dataset.z;
        setTimeout(function () { if (z === 'orders' && window.zellaOrders) window.zellaOrders(); if (z === 'exchange' && window.zellaExchange) window.zellaExchange(); }, 250);
        try { window.clarity && window.clarity('event', 'menu_' + z); } catch (x) { } });
    });
  }
  new MutationObserver(fix).observe(document.body, { childList: true });
  fix();
})();
