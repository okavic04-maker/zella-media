// zella-store.com exchange page (site chat #7, owner 2026-12-08). Opens on any page whose URL has ?exchange / #exchange,
// or from window.zellaExchange(). Customer: phone -> worker /exchange/lookup (the order, when it arrived, the delivery fee)
// -> pieces to send back + reason -> condition ticks + 2 photos -> replacement (Men/Women, in stock) with the live difference under
// the order's own offer -> review -> POST /exchange. The owner approves in «فريق زيلا»; the worker re-checks every number.
// 2027-01-02 (a customer with an order from Instagram messages got «مش لاقيين أوردر من الموقع»): every order that left us is found, also those that came in
// messages; «بوكس الفرحة» is swapped inside its own list; a broken or a wrong one can be replaced by the same perfume; the search knows Arabic and typos (the
// site's own search); every «no» says why and opens WhatsApp with the words ready. Built with build.py: this file + css + links + myorders.js + menu-plus.js
(function () {
  function zexWanted() { return /[?&#]exchange\b/.test(location.search + location.hash); }
  var PRE = {};   // «أوردراتي» opens the exchange with the phone + order already known
  window.zellaExchange = function (ph, no) { if (window.__zEx) return; window.__zEx = 1; PRE = { ph: typeof ph === 'string' ? ph : '', no: typeof no === 'string' ? no : '' }; start(); };
  if (zexWanted()) { if (document.body) window.zellaExchange(); else document.addEventListener('DOMContentLoaded', window.zellaExchange); }
  function start() {
  var OURS = /غلط|عيب/, WK = window.__zexWorker || 'https://zella-cost-sync.amrxvv.workers.dev', WA = 'https://wa.me/6285659440745';
  var ORDER = { no: '', src: '', phone: '', gov: '', addr: '', at: 0, offer: '', rule: 'bogo', cut: 0, box: null, pick: null, items: [] }, EX_SHIP = 0;   // EX_SHIP = the delivery fee of his governorate, from the worker; paid by him when he changed his mind, not when it is our mistake
  var curK = null, CAT = [], picks = {}, reason = {}, repl = {}, rules = [0, 0, 0], photos = [0, 0], step = 0, busy = false, err = '', addr = '', query = '', found = null, seq = 0;
  // 2026-12-16 new offer (worker lookup rule 'ladder'): every offer perfume = 750, 2 = 1,250, 3+ = 1,650 once, more at 750.
  // Order lines of the offer count as 750 (the line that took the discount was paid under 750); replacements only when priced exactly 750.
  function priceLadder(list) {
    var n = 0, sum = 0;
    list.forEach(function (x) { if (x.offer === false || x.bx) return; if (x.i == null && +x.price !== 750) { sum += +x.price || 0; return; } n++; sum += 750; });
    // 2026-12-15 the offer repeats: EasyOrders applies the biggest of family 3 (600 each) / friends 2 (250) / packs 5 (850), 8 (1450), 11 (2050)
    return { total: sum - Math.max(600 * Math.floor(n / 3), n >= 2 ? 250 : 0, 850 * Math.floor(n / 5), n >= 8 ? 1450 : 0, n >= 11 ? 2050 : 0), tag: {} };
  }
  // EasyOrders' rule over the offer pieces only (minis, original and the perfumes of a box stay outside): exactly 2 = the cheaper at half; 3+ = one free per 3, the cheapest
  function price(list) {
    if (ORDER.rule === 'ladder') return priceLadder(list);
    var L = list.map(function (x, i) { return { i: i, p: +x.price || 0, o: x.offer !== false && !x.bx }; }).filter(function (x) { return x.o; }).sort(function (a, b) { return a.p - b.p; });
    var n = L.length, sum = L.reduce(function (a, x) { return a + x.p; }, 0), off = 0, tag = {};
    if (n === 2) { off = L[0].p / 2; tag[L[0].i] = 'half'; }
    else if (n >= 3) for (var j = 0; j < Math.floor(n / 3); j++) { off += L[j].p; tag[L[j].i] = 'free'; }
    return { total: sum - off, tag: tag };
  }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function day(t) { return new Date(t).toLocaleDateString('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long' }); }
  function ev(n) { try { window.clarity && window.clarity('event', n); } catch (x) { } }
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
    '#zex .pr2{border:1px dashed #e2e8f0;border-radius:12px;padding:6px 10px;margin-top:8px}#zex .pr2 .ar{color:#14b8a6;font-size:16px;line-height:1;margin:2px 10px}#zex .sum .li span small{display:block;font-size:11px;color:#64748b;font-weight:700}' +
    '#zex .sum .lh{font-size:12.5px;color:#64748b;font-weight:700}#zex .sum .li{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13.5px;line-height:1.4;margin-top:6px}#zex .sum .li img{width:34px;height:34px;border-radius:8px;object-fit:cover;flex:none}' +
    '#zex .ok{text-align:center;padding-top:30px}#zex .ok .c{width:74px;height:74px;border-radius:50%;background:#14b8a6;color:#fff;font-size:40px;display:flex;align-items:center;justify-content:center;margin:0 auto 14px}' +
    // a «no» with the way out under it, and the state beside each order he can choose
    '#zex .er{background:#fff7ed;border:1.5px solid #fed7aa;border-radius:16px;padding:12px 14px;margin:2px 0 14px}#zex .er p{margin:0;font-size:14px;font-weight:700;line-height:1.7;color:#9a3412}#zex .er a{display:block;text-align:center;margin-top:10px;background:#14b8a6;color:#fff;border-radius:12px;padding:11px;font-weight:800;font-size:14.5px;text-decoration:none}' +
    '#zex .sc{display:inline-block;font-size:11.5px;font-weight:800;border-radius:999px;padding:2px 9px;margin-inline-start:8px;background:#f1f5f9;color:#475569;white-space:nowrap}#zex .sc.ok{background:#dcfce7;color:#15803d;padding:2px 9px;text-align:center}' +
    '#zex .n{unicode-bidi:plaintext;text-align:right}#zex .st{padding-bottom:6px}';
  document.head.appendChild(css);

  var root = el('<div id="zex"><div class="hd"><b>استبدال طلب</b><button type="button" aria-label="إغلاق">×</button></div><div class="st"><i></i><i></i><i></i><i></i><i></i></div><div class="bd"></div><div class="ft"></div></div>');
  document.body.appendChild(root); root.querySelector('.hd button').onclick = function () { root.remove(); css.remove(); window.__zEx = 0; if (zexWanted()) try { history.replaceState(history.state, '', location.pathname); } catch (x) { } };
  var bd = root.querySelector('.bd'), ft = root.querySelector('.ft');
  if (PRE.ph) ORDER.phone = PRE.ph;
  setTimeout(function () { draw(); ev('ex_open'); if (PRE.ph) lookup(PRE.no); }, 0);

  function catName(p) { return (p.categories || []).map(function (c) { return c.name; }).join(' '); }
  function inOffer(p) { return /men collection|women collection/i.test(catName(p)) && !/mini|original/i.test(catName(p)); }
  function avail(p) { return !(p.disable_orders_for_no_stock && p.quantity <= 0); }
  function pr(p) { return +(p.sale_price || p.price); }
  (function load(n) {
    fetch('https://api.easy-orders.net/api/v1/products?join=categories&limit=1000').then(function (r) { return r.json(); }).then(function (j) {
      var a = Array.isArray(j) ? j : j.data || [];
      CAT = a.filter(function (p) { return inOffer(p) && avail(p) && !p.is_hidden && pr(p) > 0; }).map(function (p) { return { id: p.id, name: p.name, slug: p.slug, th: p.thumb, price: pr(p), g: /women/i.test(catName(p)) ? (/(^|\s)men collection/i.test(catName(p).replace(/women collection/ig, '')) ? 'mw' : 'w') : 'm' }; });
      if (step === 3) { same(); draw(); }
    }).catch(function () { if (n < 3) setTimeout(function () { load(n + 1); }, 1500); });
  })(0);

  // ---------- money ----------
  function items2(k, p) { return ORDER.items.map(function (x, i) { var r = String(i) === String(k) ? p : picks[i] && repl[i]; return r ? { price: r.slug === x.slug ? x.price : r.price, offer: true, bx: x.bx } : x; }); }
  // cut = he had a special price: what he did not pay is not given back when he takes something cheaper (the worker counts it the same way)
  function diffOf(list) { var old = price(ORDER.items).total, nw = price(list).total, cut = ORDER.cut, back = Math.max(0, old - cut - nw); return nw >= old ? nw - old : cut && back < 25 ? 0 : -back; }
  function diffNow() { return diffOf(items2()); }
  function ours() { var c = chosen(); return c.length > 0 && c.every(function (i) { return OURS.test(reason[i] || ''); }); }
  function feeNow() { return ours() ? 0 : EX_SHIP; }
  function netNow() { return diffNow() + feeNow(); }
  function moneyLine() {
    var d = netNow();
    if (d > 0) return '<div class="money"><span>المندوب هياخد منك</span><span class="v up">' + fmt(d) + ' ج.م</span></div>';
    if (d < 0) return '<div class="money"><span>المندوب هيرجعلك</span><span class="v dn">' + fmt(-d) + ' ج.م</span></div>';
    return '<div class="money"><span>الفرق</span><span class="v">من غير أي فلوس ✓</span></div>';
  }
  function badge(d) { return '<span class="d ' + (d > 0 ? 'up' : d < 0 ? 'dn' : 'eq') + '">' + (d > 0 ? '+' + fmt(d) : d < 0 ? '−' + fmt(-d) : 'نفس السعر') + '</span>'; }

  // ---------- pieces of the page ----------
  function bar() { [].forEach.call(root.querySelectorAll('.st i'), function (x, i) { x.classList.toggle('on', i <= step); }); }
  function foot(label, ok, next, money) { ft.innerHTML = (money ? moneyLine() : '') + '<button class="go" type="button"' + (ok ? '' : ' disabled') + '>' + label + '</button>'; ft.querySelector('.go').onclick = function () { if (!this.disabled) next(); }; }
  function chosen() { return Object.keys(picks).filter(function (k) { return picks[k]; }); }
  function go(n) { step = n; err = ''; ev('ex_step' + n); draw(); }
  function wa(why) { return WA + '?text=' + encodeURIComponent('أهلاً Zella Store، عايز أستبدل أوردر.\nرقم الموبايل اللي طلبت بيه: ' + ORDER.phone + (ORDER.no ? '\n' + (ORDER.src === 'parcel' ? 'رقم الشحنة: ' : 'رقم الأوردر: ') + ORDER.no : '') + (why ? '\n' + why : '')); }
  // a «no» says why, and the way out is one tap with the words ready
  function box(text, link, why) { return '<div class="er"><p>' + text + '</p>' + (link ? '<a href="' + wa(why) + '" target="_blank" rel="noopener" data-wa>كلّمنا على واتساب</a>' : '') + '</div>'; }
  var NO = {
    none: ['مش لاقيين أوردر بالرقم ده. لو طلبت برقم تاني جرّبه، أو كلّمنا وهنعملهولك.', 1],
    transit: ['الاستبدال بيبدأ بعد ما تستلم الأوردر، ولسه ما وصلناش من شركة الشحن إنه اتسلّم. لو استلمته فعلاً جرّب كمان ساعة، أو كلّمنا.', 1],
    late: ['عدّت 48 ساعة من استلام الأوردر ده، فمش هينفع نستبدله من هنا.', 1],
    offer: ['الأوردر ده كان بالعرض اللي فات، فاستبداله بيبقى معانا على واتساب.', 1],
    shop: ['الأوردر ده استلمته من الفرع، فاستبداله بيبقى في الفرع: 9 عبد الحميد لطفي، آخر مكرم عبيد، مدينة نصر.', 1],
    hand: ['الأوردر ده محتاج نراجعه معاك بنفسنا. كلّمنا وهنخلّصهولك.', 1],
    pieces: ['القطع اللي في الأوردر ده مش داخلة في الاستبدال من الموقع.', 1],
    new: ['عندك طلب استبدال للأوردر ده، وبنراجعه دلوقتي.', 1], ok: ['الأوردر ده اتوافق على استبداله قبل كده.', 1],
    rate: ['جرّبت كتير، استنى شوية وجرّب تاني.', 0], phone: ['اكتب رقم الموبايل صح (11 رقم يبدأ بـ 01).', 0], net: ['النت فيه مشكلة، جرّب تاني.', 0] };
  function no(k) { var x = NO[k] || NO.hand; err = box(x[0], x[1]); ev('ex_no_' + k); draw(); }
  function title(o) { return o.src === 'parcel' ? 'أوردر يوم ' + day(o.at) : 'أوردر رقم ' + o.no; }
  var STATE = { open: ['ينفع يتبدّل', 'ok'], road: ['لسه في الطريق', ''], late: ['عدّت 48 ساعة', ''], shop: ['من الفرع', ''], unsure: ['', ''] };

  function draw() {
    bar(); bd.scrollTop = 0;
    if (step === 0) {
      bd.innerHTML = '<h3>أهلاً بيك 👋</h3><p class="s">اكتب رقم الموبايل اللي طلبت بيه، وهنجيب آخر أوردر ليك على طول، سواء كان من الموقع أو من الرسايل.</p>' + SWAP +
        '<input type="tel" id="zexph" inputmode="tel" enterkeyhint="search" placeholder="رقم الموبايل اللي طلبت بيه" value="' + esc(ORDER.phone) + '">' + err +
        (ORDER.pick ? '<h3 style="margin-top:6px">عندك كذا أوردر، اختار اللي عايز تبدّل منه:</h3>' + ORDER.pick.map(function (o) { var s = STATE[o.st] || ['', '']; return '<div class="card" data-no="' + esc(o.no) + '"><div class="t"><div class="n">' + title(o) + (o.src === 'parcel' ? '' : ' · ' + day(o.at)) + (s[0] ? '<span class="sc ' + s[1] + '">' + s[0] + '</span>' : '') + '</div><div class="pr">' + (o.items || []).map(function (n) { return '<bdi>' + esc(n) + '</bdi>'; }).join('، ') + '</div></div></div>'; }).join('') : '') +
        '<p class="s">الاستبدال متاح خلال 48 ساعة من الاستلام، والمبلغ اللي هتشوفه هو اللي هيتحسب بالظبط.</p>';
      [].forEach.call(bd.querySelectorAll('.card[data-no]'), function (c) { c.onclick = function () { if (!busy) lookup(c.dataset.no); }; });
      foot(busy ? 'لحظة…' : 'هات طلبي', !busy, lookup);
      bd.querySelector('#zexph').onkeydown = function (e) { if (e.key === 'Enter' && !busy) { e.preventDefault(); this.blur(); lookup(); } };   // keyboard ✓ / Enter (phone test 2026-12-09)
    } else if (step === 1) {
      var pz = price(ORDER.items), ch1 = chosen(), stuck = ORDER.box && ORDER.box.fixed && ch1.length && !ours() && ch1.every(function (k) { return reason[k]; });
      bd.innerHTML = '<h3>' + title(ORDER) + '</h3><p class="s">' + (ORDER.box ? esc(ORDER.box.name) + '. ' : ORDER.offer ? 'اتطلب بعرض «' + esc(ORDER.offer) + '». ' : '') + 'اختار البرفيوم اللي عايز تبدّله:</p>' +
        ORDER.items.map(function (x, i) { return '<div class="card' + (picks[i] ? ' sel' : '') + (x.offer === false ? ' dis' : '') + '" data-i="' + i + '"><span class="chk"></span><img src="' + esc(x.th) + '" alt=""><div class="t"><div class="n">' + esc(x.name) + '</div><div class="pr">' + (x.bx ? 'من ' + esc(ORDER.box.name) : fmt(x.price) + ' ج.م') + (pz.tag[i] === 'free' ? '<span class="tg free">مجاناً في العرض</span>' : pz.tag[i] === 'half' ? '<span class="tg half">بنص التمن</span>' : '') + (x.offer === false ? '<span class="tg">مش داخلة في الاستبدال</span>' : '') + '</div></div></div>'; }).join('') +
        (ch1.length ? '<h3 style="margin-top:16px">ليه عايز تبدّل؟</h3><div class="chips">' + ['مش عاجباني الريحة', 'مش مناسبة ليا', 'وصلني غلط', 'فيها عيب أو تسريب'].map(function (r) { var on = ch1.every(function (k) { return reason[k] === r; }); return '<span class="' + (on ? 'on' : '') + '">' + r + '</span>'; }).join('') + '</div>' : '') +
        (stuck ? box('أنواع ' + esc(ORDER.box.name) + ' ثابتة، فالتبديل بنوع تاني بيبقى معانا على واتساب.', 1, 'عايز أبدّل: ' + ch1.map(function (k) { return ORDER.items[k].name; }).join(' + ')) : '') +
        (ORDER.items.some(function (x) { return x.offer === false; }) ? '<p class="s">الميني والأوريجينال مش داخلين في الاستبدال.</p>' : '');
      [].forEach.call(bd.querySelectorAll('.card'), function (c) { c.onclick = function () { if (c.classList.contains('dis')) return; var i = c.dataset.i, y = bd.scrollTop; picks[i] = !picks[i]; if (!picks[i]) { delete repl[i]; delete reason[i]; } else { var r = chosen().filter(function (k) { return reason[k]; })[0]; if (r != null) reason[i] = reason[r]; } draw(); bd.scrollTop = y; }; });
      [].forEach.call(bd.querySelectorAll('.chips span'), function (s) { s.onclick = function () { var y = bd.scrollTop, was = ours(); chosen().forEach(function (k) { reason[k] = s.textContent; }); if (was !== ours()) repl = {}; draw(); bd.scrollTop = bd.querySelector('.er') ? 1e6 : y; }; });
      foot('التالي', ch1.length && !stuck && ch1.every(function (k) { return reason[k]; }), function () { go(2); });
    } else if (step === 2) {
      var dmg = ours(), R = dmg ? [] : ['كاملة وفي علبتها', 'بنفس حالتها وقت الاستلام', 'اتجرّبت بخّة أو اتنين بس'];
      bd.innerHTML = '<h3>حالة القطعة</h3><p class="s">' + (dmg ? 'آسفين إن ده حصل 🙏 صوّرلنا المشكلة علشان نبعتلك البديل بسرعة، والشحن علينا.' : 'قبل ما نكمّل، أكّد على حالة القطعة:') + '</p>' +
        R.map(function (r, i) { return '<div class="rule' + (rules[i] ? ' on' : '') + '" data-i="' + i + '"><span class="chk" style="' + (rules[i] ? 'background:#14b8a6;border-color:#14b8a6' : '') + '"></span>' + r + '</div>'; }).join('') +
        '<h3 style="margin-top:14px">صورتين للقطعة</h3><div class="ph">' + (dmg ? ['صورة المشكلة', 'صورة العلبة'] : ['القزازة من الجنب (تبان الكمية)', 'العلبة']).map(function (t, i) { return '<label class="' + (photos[i] ? 'ok' : '') + '" style="' + (photos[i] ? 'background-image:url(' + photos[i] + ')' : '') + '"><span style="font-size:26px">📷</span>' + t + '<input type="file" accept="image/*" data-i="' + i + '"></label>'; }).join('') + '</div>' + err;
      [].forEach.call(bd.querySelectorAll('.rule'), function (r) { r.onclick = function () { var y = bd.scrollTop; rules[r.dataset.i] = !rules[r.dataset.i]; draw(); bd.scrollTop = y; }; });
      [].forEach.call(bd.querySelectorAll('.ph input'), function (inp) { inp.onchange = function () { var f = inp.files[0]; if (f) shrink(f, function (d) { var y = bd.scrollTop; err = d ? '' : box('الصورة دي مافتحتش. جرّب صورة تانية أو صوّر دلوقتي.'); if (d) photos[inp.dataset.i] = d; draw(); bd.scrollTop = y; }); }; });
      foot('التالي', (dmg || rules.every(Boolean)) && photos[0] && photos[1], function () { same(); go(3); });
    } else if (step === 3) {
      var ch = chosen(); if (ch.indexOf(String(curK)) < 0) curK = ch.filter(function (x) { return !repl[x]; })[0] || ch[0];
      var cur = ORDER.items[curK];
      bd.innerHTML = (ch.length > 1 ? '<div class="chips">' + ch.map(function (x, n) { return '<span data-k="' + x + '" class="' + (x == curK ? 'on' : '') + '">' + (repl[x] ? '✓ ' : (n + 1) + '. ') + esc(ORDER.items[x].name) + '</span>'; }).join('') + '</div>' : '') +
        '<h3>' + (ours() ? 'نبعتلك إيه بدل ' : 'اختار البديل لـ ') + esc(cur.name) + (ours() ? '؟' : '') + '</h3><p class="s">' + (cur.bx ? (ORDER.box.fixed ? 'هنبعتلك قطعة جديدة من نفس البرفيوم.' : (ours() ? 'نفس البرفيوم، أو نوع تاني من ' : 'اختار أي نوع تاني من ') + esc(ORDER.box.name) + '، من غير أي فرق.') : 'جنب كل برفيوم مكتوب الفرق بالظبط' + (ORDER.offer ? ' بنفس عرض الأوردر' : '') + '.') + '</p>' +
        (cur.bx ? '' : '<input type="text" id="zexq" enterkeyhint="search" autocomplete="off" placeholder="دوّر بالاسم، عربي أو إنجليزي…" value="' + esc(query) + '">') + '<div id="zexl"></div>';
      [].forEach.call(bd.querySelectorAll('.chips span[data-k]'), function (c) { c.onclick = function () { curK = c.dataset.k; query = ''; found = null; draw(); }; });
      var qi = bd.querySelector('#zexq'), tm = 0;
      if (qi) { qi.oninput = function () { query = qi.value.trim(); clearTimeout(tm); tm = setTimeout(search, 220); }; qi.onkeydown = function (e) { if (e.key === 'Enter') qi.blur(); }; qi.onfocus = function () { setTimeout(function () { bd.scrollTop = qi.offsetTop - bd.offsetTop - 8; }, 260); }; }
      list(); next3();
    } else if (step === 4) {
      var o = price(ORDER.items), n2 = price(items2()), dd = diffNow(), fe = feeNow(), d = dd + fe, far = ORDER.src === 'parcel', bxs = chosen().every(function (k) { return ORDER.items[k].bx; });
      bd.innerHTML = '<h3>راجع طلب الاستبدال</h3>' +
        '<div class="sum"><div class="lh">هتبدّل</div>' + chosen().map(function (k) { return '<div class="pr2"><div class="li"><img src="' + esc(ORDER.items[k].th) + '" alt=""><span><small>هتسلّم</small>' + esc(ORDER.items[k].name) + '</span></div><div class="ar">⇣</div><div class="li"><img src="' + esc(repl[k].th) + '" alt=""><span><small>هتستلم</small>' + esc(repl[k].name) + '</span></div></div>'; }).join('') + '</div>' +
        '<div class="sum">' + (bxs || ORDER.cut ? '' : '<div class="row"><span>الأوردر كان</span><span>' + fmt(o.total) + ' ج.م</span></div><div class="row"><span>بعد الاستبدال' + (ORDER.offer ? ' (بنفس العرض)' : '') + '</span><span>' + fmt(n2.total) + ' ج.م</span></div>') +
        '<div class="row"><span>فرق البرفيومات</span><span class="d ' + (dd > 0 ? 'up' : dd < 0 ? 'dn' : 'eq') + '">' + (dd > 0 ? '+' + fmt(dd) : dd < 0 ? '−' + fmt(-dd) : '0') + '</span></div>' + (fe ? '<div class="row"><span>شحن الاستبدال' + (ORDER.gov ? ' (' + esc(ORDER.gov) + ')' : '') + '</span><span class="d up">+' + fmt(fe) + '</span></div>' : '') + '<div class="row" style="border-top:1px dashed #e2e8f0;margin-top:4px;padding-top:4px"><b>' + (d > 0 ? 'هتدفع للمندوب' : d < 0 ? 'المندوب هيرجعلك' : 'الفرق') + '</b><b style="color:' + (d > 0 ? '#c2410c' : d < 0 ? '#15803d' : '#0f172a') + '">' + (d ? fmt(Math.abs(d)) + ' ج.م' : 'من غير أي فلوس') + '</b></div></div>' + SWAP +
        '<h3>العنوان</h3><p class="s">' + (far ? 'اكتب العنوان اللي المندوب هييجي عليه:' : 'المندوب هييجي على نفس عنوان الأوردر. لو عايز عنوان تاني اكتبه هنا:') + '</p><textarea id="zexad" rows="' + (far ? 3 : 2) + '" placeholder="' + (far ? 'المحافظة، المنطقة، الشارع، رقم العمارة والدور' : 'عنوان تاني (اختياري)') + '">' + esc(addr) + '</textarea>' + err + '<p class="s">هنراجع طلبك ونرد عليك واتساب.</p>';
      var ad = bd.querySelector('#zexad'), full = function () { return !far || ad.value.trim().length >= 12; };
      var lab = function () { return busy ? 'بنبعت…' : full() ? 'ابعت طلب الاستبدال' : 'اكتب العنوان'; };
      ad.oninput = function () { addr = ad.value; var g = ft.querySelector('.go'); if (g && !busy) g.textContent = lab(); };
      foot(lab(), !busy, function () { if (full()) return submit(); ad.scrollIntoView({ block: 'center' }); ad.focus(); }, true);
    } else {
      var d2 = netNow(), money = d2 > 0 ? 'هتدفع للمندوب ' + fmt(d2) + ' ج.م' : d2 < 0 ? 'المندوب هيرجعلك ' + fmt(-d2) + ' ج.م' : 'من غير أي فلوس';
      bd.innerHTML = '<div class="ok"><div class="c">✓</div><h3>طلبك وصلنا</h3><p class="s">هنراجع الصور ونرد عليك واتساب خلال ساعات العمل. بعد الموافقة المندوب هييجي بالبديل ويستلم منك القطعة في نفس الزيارة، و' + money + '.</p></div>';
      ft.innerHTML = '<button class="go" type="button">تمام</button>'; ft.querySelector('.go').onclick = function () { root.querySelector('.hd button').click(); };
    }
  }
  var SWAP = '<div class="swap"><span class="ic">🔁</span><div><b>تبديل في نفس الزيارة</b><br>المندوب بييجي معاه البديل، يستلم منك القطعة ويسلّمك الجديدة في نفس اللحظة.</div></div>';

  // ---------- the new perfume ----------
  function bySlug(s) { return CAT.filter(function (p) { return p.slug === s; })[0]; }
  function same() { if (ours()) chosen().forEach(function (k) { if (!repl[k]) { var p = bySlug(ORDER.items[k].slug); if (p) repl[k] = p; } }); }   // our mistake: the same perfume is chosen until he says otherwise
  function choices() {
    var x = ORDER.items[curK], mine = ours() && bySlug(x.slug), rest;
    if (x.bx) {   // a box is swapped inside its own list, and its perfumes are all different
      var used = ORDER.items.filter(function (y, i) { return String(i) !== String(curK) && y.bx; }).map(function (y) { return y.slug; }).concat(chosen().filter(function (k) { return k !== String(curK) && repl[k]; }).map(function (k) { return repl[k].slug; }));
      rest = (ORDER.box.slugs || []).map(bySlug).filter(function (p) { return p && p.slug !== x.slug && used.indexOf(p.slug) < 0; });
    } else if (query.length > 1 && found) rest = found.map(bySlug).filter(function (p) { return p && (mine || p.slug !== x.slug); }).slice(0, 20);
    else rest = CAT.filter(function (p) { return p.slug !== x.slug && (p.g === x.g || p.g === 'mw' || x.g === 'mw'); }).sort(function (a, b) { return Math.abs(a.price - x.price) - Math.abs(b.price - x.price); }).slice(0, 12);
    return (mine && !(query.length > 1 && found) ? [mine] : []).concat(rest);
  }
  function list() {
    var to = bd.querySelector('#zexl'), x = ORDER.items[curK], l = choices(); if (!to) return;
    to.innerHTML = !CAT.length ? '<p class="s">لحظة…</p>' : l.map(function (p) {
      var it = items2(curK, p), it0 = diffOf(it), pz = price(it), own = p.slug === x.slug;
      return '<div class="card' + (repl[curK] && repl[curK].id === p.id ? ' sel' : '') + '" data-s="' + esc(p.slug) + '"><img src="' + esc(p.th) + '" alt=""><div class="t"><div class="n">' + esc(p.name) + '</div><div class="pr">' + (own ? (/غلط/.test(reason[curK]) ? 'البرفيوم اللي طلبته' : 'نفس البرفيوم، قطعة جديدة') : x.bx ? 'من غير فرق' : fmt(p.price) + ' ج.م' + (pz.tag[curK] === 'free' ? '<span class="tg free">هتبقى مجاناً</span>' : '')) + '</div></div>' + (own || x.bx ? '' : badge(it0)) + '</div>';
    }).join('') || (x.bx ? box('البرفيوم ده خلص دلوقتي. كلّمنا وهنشوفلك بديل.', 1, 'عايز أبدّل: ' + x.name) : '<p class="s">مفيش برفيوم بالاسم ده دلوقتي، جرّب اسم تاني.</p>');
    [].forEach.call(to.querySelectorAll('.card'), function (c) { c.onclick = function () { repl[curK] = bySlug(c.dataset.s); [].forEach.call(to.querySelectorAll('.card'), function (y) { y.classList.toggle('sel', y === c); }); next3(); }; });
  }
  function next3() { var left = chosen().filter(function (x) { return !repl[x]; }); foot(left.length && repl[curK] ? 'البديل اللي بعده' : 'التالي', !!repl[curK], function () { if (left.length) { curK = left[0]; query = ''; found = null; draw(); } else go(4); }, true); }
  // the site's own search (smart-search.js): Arabic, typos, perfume notes. By the letters of the name while it is not there
  function search() {
    var q = query, my = ++seq, z = window.__zss, done = function (l) { if (my !== seq || step !== 3) return; found = l; list(); };
    if (q.length < 2) { found = null; return list(); }
    var plain = function () { var w = q.toLowerCase().split(/\s+/); done(CAT.filter(function (p) { var n = p.name.toLowerCase(); return w.every(function (x) { return n.indexOf(x) >= 0; }); }).map(function (p) { return p.slug; })); };
    if (!z || !z.getCatalog || !z.search) return plain();
    Promise.all([z.getCatalog(), z.getNotes ? z.getNotes().catch(function () { return null; }) : null]).then(function (r) { done((z.searchAll && r[1] ? z.searchAll(r[0], q, 40, r[1]) : z.search(r[0], q, 40)).map(function (p) { return p.slug; })); }).catch(plain);
  }

  // ---------- the worker ----------
  function post(path, body) { return fetch(WK + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }
  function lookup(sel) {
    var en = function (v) { return String(v || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }); };
    var ph = en((bd.querySelector('#zexph') || {}).value || ORDER.phone), n = typeof sel === 'string' ? sel : '';
    ORDER.phone = ph; ORDER.no = n; err = ''; if (!n) ORDER.pick = null;
    if (!/^(\+?20|0020|0)?1[0125]\d{8}$/.test(ph.replace(/[^\d+]/g, ''))) return no('phone');
    busy = true; draw();
    post('/exchange/lookup', { phone: ph, no: n, v: 2 }).then(function (j) {
      busy = false;
      if (!j.ok) { ORDER.no = j.no || ''; ORDER.src = /^ARV/i.test(ORDER.no) ? 'parcel' : ''; return no(NO[j.err] ? j.err : 'none'); }
      if (j.pick) { ORDER.pick = j.pick; ev('ex_pick'); return draw(); }
      ORDER.no = j.no; ORDER.src = j.src || 'site'; if (j.transit || j.late) return no(j.transit ? 'transit' : 'late'); if (j.open) return no(j.open === 'new' ? 'new' : 'ok');
      ORDER.pick = null; ORDER.at = j.at; ORDER.gov = j.gov; ORDER.offer = j.offer; ORDER.rule = j.rule || 'bogo'; ORDER.cut = +j.cut || 0; ORDER.box = j.box || null; EX_SHIP = +j.fee || 0;
      ORDER.items = j.pieces.map(function (x) { return { i: x.i, name: x.n, price: +x.p || 0, th: x.th, slug: x.slug, g: x.g, offer: !!x.offer, bx: !!x.bx }; });
      if (!ORDER.items.some(function (x) { return x.offer; })) return no('pieces');
      picks = {}; reason = {}; repl = {}; query = ''; found = null; if (ORDER.items.length === 1) picks[0] = true; go(1);
    }).catch(function () { busy = false; no('net'); });
  }
  function shrink(f, cb) {   // ≤ 1080 px JPEG; cb() = a picture this browser cannot open
    var im = new Image(), u = URL.createObjectURL(f);
    im.onload = function () { var k = Math.min(1, 1080 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); cb(c.toDataURL('image/jpeg', 0.8)); };
    im.onerror = function () { URL.revokeObjectURL(u); cb(''); };
    im.src = u;
  }
  function submit() {
    err = ''; busy = true; draw();
    post('/exchange', { phone: ORDER.phone, no: ORDER.no, v: 2, reason: reason[chosen()[0]], ticks: rules.map(Boolean), photos: photos, addr: addr.trim(), net: netNow(),
      picks: chosen().map(function (k) { return { i: ORDER.items[k].i, slug: repl[k].slug }; }) }).then(function (j) {
      busy = false; if (j.ok) { ev('exchange_sent'); return go(5); }
      var T = { open: 'عندك طلب استبدال للأوردر ده وصلنا بالفعل، وبنراجعه ✓', late: NO.late[0], transit: NO.transit[0], offer: NO.offer[0], rate: 'بعت طلبات كتير، جرّب بعد شوية.', repl: 'البديل اللي اخترته مابقاش متاح، ارجع واختار غيره.', photo: 'الصور مش واضحة، صوّرها تاني.' };
      err = box(T[j.err] || 'حصلت مشكلة ومقدرناش نبعت الطلب. كلّمنا وهنعملهولك.', !/open|rate|repl|photo/.test(j.err), 'هبدّل: ' + chosen().map(function (k) { return ORDER.items[k].name + ' بـ ' + repl[k].name; }).join(' + ')); ev('ex_fail_' + (j.err || 'x'));
      if (j.err === 'repl') { repl = {}; same(); step = 3; } draw(); if (step === 3) bd.insertAdjacentHTML('afterbegin', err);
    }).catch(function () { busy = false; err = box(NO.net[0]); draw(); });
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
    // footer line «استبدال أوردر» removed 2026-12-09 (owner: «شيل دول»; the side menu has HELP → Exchange)
  }
  tick(); setInterval(tick, 600);
})();
// zella-store.com «أوردراتي» (site chat #7, owner 2026-12-09 «أيوه ابدأ»; idea from mavin-wear.com «Track your order», kept on our site).
// 2027-01-02: orders that came in messages show too (the worker finds them by their parcel); Arrive's numbers open no Bosta page; a parcel that came back,
// an order taken in the shop and a date that passed say what is true.
// Opens on ?orders / #orders or window.zellaOrders(). Phone -> worker POST /myorders -> each order of the last 45 days:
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
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function en(v) { return String(v || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }); }
    function load() {
      var p = en(ph).replace(/[^\d]/g, '').replace(/^(0020|20)(?=1)/, '0');
      if (!/^01[0125]\d{8}$/.test(p)) { err = 'اكتب رقم الموبايل صح (11 رقم يبدأ بـ 01).'; return draw(); }
      busy = true; err = ''; draw();
      fetch(WK + '/myorders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: p }) }).then(function (r) { return r.json(); }).then(function (j) {
        busy = false;
        if (!j.ok) { err = j.err === 'rate' ? 'جرّبت كتير، استنى شوية وجرّب تاني.' : 'مش لاقيين أوردرات بالرقم ده في آخر 45 يوم. لو طلبت برقم تاني جرّبه، أو <a href="' + WA + '" target="_blank" rel="noopener">كلّمنا واتساب</a>'; data = null; return draw(); }
        data = j.orders; try { localStorage.setItem('zmo-ph', p); } catch (x) { }
        draw();
        try { window.clarity && window.clarity('event', 'myorders_show'); } catch (x) { }
      }).catch(function () { busy = false; err = 'النت فيه مشكلة، جرّب تاني.'; draw(); });
    }
    function card(o) {
      var far = o.src === 'parcel', late = Date.parse(o.eta) + 864e5 < Date.now(), by = late ? '' : ' بحد أقصى <b>' + day(Date.parse(o.eta)) + '</b>', today = o.out && dm(o.out) === dm(Date.now()), stage = o.del || o.shop ? 3 : o.ship ? 2 : o.conf ? 1 : 0;
      var pill = o.shop ? '<span class="pill ok">من الفرع ✓</span>' : o.back ? '<span class="pill bad">رجعت لنا</span>' : o.del ? '<span class="pill ok">اتسلّم ✓</span>' : o.fail ? '<span class="pill bad">محاولة ما نجحتش</span>' : today ? '<span class="pill go2">خارجلك النهارده</span>' : o.ship ? '<span class="pill go2">في الطريق</span>' : o.conf ? '<span class="pill wt">بنجهّزه</span>' : '<span class="pill wt">مستني تأكيدك</span>';
      var S = [['اتطلب', o.at], ['اتأكد', o.conf > 1 ? o.conf : 0], ['اتشحن', o.ship], ['اتسلّم', o.del]];
      var trk = '<div class="trk"><i class="ln" style="width:' + (stage / 3 * 75) + '%"></i>' + S.map(function (s, k) {
        var on = k <= stage, now = k === stage + 1;
        return '<div class="st' + (on ? ' on' : '') + (now ? ' now' : '') + '"><div class="d">' + (on ? '✓' : '') + '</div><b>' + s[0] + '</b><small>' + (k <= stage && s[1] > 1 ? dm(s[1]) : k === 3 && !o.del && !o.shop && !o.back && !late ? 'بحد أقصى ' + dm(Date.parse(o.eta)) : '') + '</small></div>'; }).join('') + '</div>';
      var line = o.shop ? 'استلمته من الفرع. نتمنى البرفيوم يعجبك 🤍'
        : o.back ? 'الشحنة رجعت لنا. لو لسه عايز الأوردر <a class="sm" href="' + WA + '" target="_blank" rel="noopener">كلّمنا على واتساب</a>.'
        : o.del ? 'اتسلّم ' + day(o.del) + '. نتمنى البرفيوم يعجبك 🤍'
        : o.fail ? 'المندوب ماعرفش يوصلك. رد علينا على الواتساب بالميعاد اللي يناسبك وهنبعتهولك تاني.'
        : today ? 'المندوب خارجلك النهارده، خلّي موبايلك جنبك 🛵'
        : o.ship ? late ? 'في الطريق لك مع شركة الشحن، وخلّي موبايلك جنبك.' : 'اتسلّم لشركة الشحن، وهيوصلك' + by + '.'
        : o.conf ? late ? 'أوردرك اتأكد وبنجهّزه للشحن.' : 'أوردرك اتأكد وبنجهّزه للشحن، وهيوصلك' + by + '.'
        : o.need ? 'طلبت تعديل على الأوردر، هنكلّمك نظبطه.'
        : 'بعتنالك رسالة واتساب، رد بـ <b>1</b> علشان نأكد الأوردر ونشحنه.';
      var ex = '';
      if (o.ex) ex = o.ex.st === 'new' ? '<div class="exs new">طلب الاستبدال وصلنا وبنراجعه، هنرد عليك واتساب ⏳</div>'
        : o.ex.st === 'ok' ? '<div class="exs ok">اتوافق على الاستبدال ✓ المندوب هييجي بالبديل ويستلم منك القطعة في نفس الزيارة.</div>'
        : '<div class="exs no">طلب الاستبدال اترفض' + (o.ex.why ? ': ' + esc(o.ex.why) : '') + '.</div>';
      else if (o.canEx) ex = '<div class="exb"><span>عايز تبدّل حاجة؟ لسه معاك ' + Math.max(1, Math.round(o.exLeft / 36e5)) + ' ساعة</span><button type="button" data-ex="' + esc(o.no) + '">ابدأ الاستبدال</button></div>';
      return '<div class="oc"><div class="top"><b>' + (far ? 'أوردر من الرسايل' : 'أوردر رقم ' + esc(o.no)) + '</b><small>' + dm(o.at) + '</small>' + pill + '</div>' +
        '<div class="pics">' + o.items.map(function (i) { return i.th ? '<img src="' + esc(i.th) + '" alt="">' : ''; }).join('') + '</div>' +
        '<div class="nms">' + o.items.map(function (i) { return '<bdi>' + esc(i.n) + '</bdi>' + (i.q > 1 ? ' ×' + i.q : ''); }).join(' · ') + '</div>' + (o.back ? '' : trk) +
        '<div class="line">' + line + '</div>' +
        (!o.del && !o.back && !o.shop && o.amt ? '<div class="row"><span>المطلوب عند الاستلام</span><b>' + M(o.amt) + ' ج.م</b></div>' : '') +
        (o.tn ? '<div class="row"><span>رقم الشحنة <span class="tn">' + esc(o.tn) + '</span></span>' + (/^\d+$/.test(o.tn) ? '<a class="sm" href="https://bosta.co/ar-eg/tracking-shipments?shipment-number=' + o.tn + '" target="_blank" rel="noopener">تتبّعها على بوسطة</a>' : '') + '</div>' : '') + ex + '</div>';
    }
    function draw() {
      if (!data) {
        bd.innerHTML = '<h3>تابع أوردرك 📦</h3><p class="s">اكتب رقم الموبايل اللي طلبت بيه، سواء من الموقع أو من الرسايل، وهتشوف أوردرك وصل لفين. ولو حابب تبدّل حاجة تبدأ من هنا.</p>' +
          '<input type="tel" id="zmoph" inputmode="tel" enterkeyhint="search" placeholder="رقم الموبايل" value="' + esc(ph) + '">' + (err ? '<p class="err">' + err + '</p>' : '') +
          '<button class="go" type="button"' + (busy ? ' disabled' : '') + '>' + (busy ? 'لحظة…' : 'هات أوردراتي') + '</button>';
        bd.querySelector('#zmoph').oninput = function (e) { ph = e.target.value; };
        bd.querySelector('#zmoph').onkeydown = function (e) { if (e.key === 'Enter' && !busy) { e.preventDefault(); this.blur(); load(); } };
        bd.querySelector('.go').onclick = function () { if (!busy) load(); };
        return;
      }
      bd.innerHTML = '<div class="row" style="margin:0 0 12px"><span>أوردرات <span class="tn">' + esc(en(ph)) + '</span></span><button class="chg" type="button">رقم تاني؟</button></div>' + data.map(card).join('') +
        '<p class="s" style="text-align:center">عندك سؤال؟ <a class="sm" href="' + WA + '" target="_blank" rel="noopener">كلّمنا واتساب</a></p>';
      bd.querySelector('.chg').onclick = function () { data = null; err = ''; ph = ''; try { localStorage.removeItem('zmo-ph'); } catch (x) { } draw(); var i = bd.querySelector('#zmoph'); if (i) i.focus(); };
      [].forEach.call(bd.querySelectorAll('[data-ex]'), function (b) { b.onclick = function () { if (window.zellaExchange) window.zellaExchange(en(ph), b.dataset.ex); }; });
    }
    draw();
    if (ph) load();
  }
  // footer line «أوردراتي» removed 2026-12-09 (owner: «شيل دول»; the side menu has HELP → My Orders)
})();
// Side menu, owner's pick «أ» (2026-12-09): bogo.js's .zh-drawer list stays as it is (English rows), minus «Home» and
// «All Collections»; under it a small HELP block: My Orders (أوردراتي) · Exchange · WhatsApp. English only (owner).
// bogo.js keeps opening / closing it (.zh-close, .zh-overlay, .zh-drawer a). Rejected before: picture tiles
// (preview/exchange-2026-12-08/menu-plus.rejected-tiles.js).
(function () {
  if (window.__zMenuPlus) return; window.__zMenuPlus = 1;
  var WA = 'https://wa.me/6285659440745';
  var css = document.createElement('style'); css.id = 'zmp2-css';
  css.textContent = '.zh-drawer .zmi-sec{margin:22px 20px 6px;font:800 12px system-ui,sans-serif;color:#94a3b8;letter-spacing:1px;direction:ltr;text-align:left}' +
    '.zh-drawer a.zmi-h{display:flex;align-items:center;gap:12px}.zmi-h i{color:#0d9488;display:flex}.zmi-h small{color:#94a3b8;font-size:12px;margin-inline-start:auto}';
  document.head.appendChild(css);
  var ic = function (p) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  var H = [['orders', 'My Orders', 'Track your order', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 11h18M8 7V4h8v3"/>', '/?orders'],
    ['exchange', 'Exchange', 'Within 48 hours', '<path d="M4 7h13l-3-3M20 17H7l3 3"/>', '/?exchange'],
    ['wa', 'WhatsApp', 'Chat with us', '<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/>', WA]];
  function fix() {
    var d = document.querySelector('.zh-drawer'); if (!d || d.querySelector('.zmi-sec')) return;
    [].forEach.call(d.querySelectorAll(':scope > a'), function (a) { var h = a.getAttribute('href'); if (h === '/' || h === '/collections') a.remove(); });
    d.insertAdjacentHTML('beforeend', '<div class="zmi-sec">HELP</div>' + H.map(function (h) {
      return '<a class="zmi-h" href="' + h[4] + '" data-z="' + h[0] + '"' + (h[0] === 'wa' ? ' target="_blank" rel="noopener"' : '') + '><i>' + ic(h[3]) + '</i>' + h[1] + '<small>' + h[2] + '</small></a>'; }).join(''));
    [].forEach.call(d.querySelectorAll('[data-z]'), function (a) {
      a.addEventListener('click', function (e) { var z = a.dataset.z; try { window.clarity && window.clarity('event', 'menu_' + z); } catch (x) { }
        if (z === 'wa') return; e.preventDefault();
        setTimeout(function () { if (z === 'orders' && window.zellaOrders) window.zellaOrders(); if (z === 'exchange' && window.zellaExchange) window.zellaExchange(); }, 250); });
    });
  }
  // 2026-12-09 owner: tapping «Mini Collection» opened the page but the menu stayed open — unbox.js catches men/women/minisize
  // links (capture + stopPropagation) before bogo.js's close handler. Close the menu first, on window capture.
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.zh-drawer a'); if (!a) return;
    var d = document.querySelector('.zh-drawer'), o = document.querySelector('.zh-overlay');
    if (d) d.classList.remove('on'); if (o) o.classList.remove('on');
  }, true);
  new MutationObserver(fix).observe(document.body, { childList: true });
  fix();
})();
