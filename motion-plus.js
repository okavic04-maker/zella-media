/* Zella — motion-plus (2026-11-28, owner «انشر»). Three small motions the owner asked for (ideas 4, 1, 3).
   Same rules as the other motion files: each runs once, transform/opacity only, off under prefers-reduced-motion,
   nothing stays hidden if a motion doesn't run (content is visible by default; the motion class only plays an entry).
   4) /checkout (2026-11-28 v2, owner): order-journey card «الطلب ← التأكيد ← الشحن ← التسليم» (truck drives once when seen),
      personal headline («فاضل خطوة واحدة على طلبك» -> «تمام يا <name>، طلبك هيوصل <gov>» -> «جاهز يا <name>!…») + date line;
      free shipping = orange truck + «الشحن علينا 🎁». A progress strip above the sticky «إتمام الطلب» moves a small truck one
      step per valid field (line + truck only, no text: owner). Inserted from a MutationObserver (before the paint).
   1) /thanks: a turquoise circle whose ✓ draws itself, then the theme lines, our WhatsApp line and phone note come in one
      after another, then a card «التوصيل المتوقع <dates>».
   3) Search dropdown #zdd (smart-search.js): rows that were not in the previous list slide in one after another
      (fast, 30 ms apart, max 8), so typing does not replay rows that stay. */
(function () {
  if (window.__zMotionPlus) return; window.__zMotionPlus = 1;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var DAYS = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  var TRUCK = '<svg viewBox="0 0 22 22" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="transform:scaleX(-1)"><path d="M2 6h11v9H2zM13 9h4l3 3v3h-7z"/><circle cx="6" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/></svg>';

  var css = document.createElement('style'); css.id = 'zmp-css';
  css.textContent =
    /* 4 checkout card (2026-11-28, owner: ideas 1 + 2) — the truck moves WITH the customer: it starts at «طلبك» (pulsing
       «انت هنا») and goes one step for each valid field (name, phone, governorate, address) up to «في الطريق»; «عندك»
       comes after the order. The headline talks to them: «فاضل خطوة واحدة على طلبك» -> «تمام يا <name>، طلبك هيوصل <gov>»
       -> «جاهز يا <name>! دوس إتمام الطلب». Date line under it. Free shipping: orange truck + «الشحن علينا 🎁». */
    ':is(#zmp-d,#zmp-tj){direction:rtl;margin:0 0 14px;border:1px solid #99f6e4;background:linear-gradient(180deg,#f0fdfa,#fff);border-radius:16px;padding:12px 14px 10px;font-family:Almarai,sans-serif}' +
    ':is(#zmp-d,#zmp-tj) .hd{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}' +
    ':is(#zmp-d,#zmp-tj) .hd b{display:block;font-size:14px;color:#0f172a;font-weight:800;line-height:1.4}:is(#zmp-d,#zmp-tj) .hd small{display:block;font-size:12px;color:#0f766e;font-weight:700;margin-top:2px}' +
    '#zmp-d{padding:8px 12px 6px}#zmp-d .hd b{font-size:13px}#zmp-d .tr{margin-top:6px!important;height:16px!important}#zmp-d .tr em{width:8px!important;height:8px!important}#zmp-d .tr span svg{width:18px!important;height:14px!important}#zmp-d .lb,#zmp-tj .lb{margin-top:14px!important}#zmp-d .lb span{font-size:10px!important}' +
    ':is(#zmp-d,#zmp-tj) .lb .zmp-dt{display:block;text-decoration:none;font-style:normal;font-size:11px;font-weight:800;color:#0f172a;line-height:1.35}:is(#zmp-d,#zmp-tj) .lb span:last-child .zmp-dt{color:#ea580c}' +
    ':is(#zmp-d,#zmp-tj) .lb span:nth-child(2) .zmp-dt{color:#16a34a}' +
    ':is(#zmp-d,#zmp-tj) .lb .zmp-mx{display:block;text-decoration:none;font-style:normal;font-size:9.5px;font-weight:800;color:#fff;background:#f97316;border-radius:6px;width:max-content;margin:0 auto 2px;padding:0 5px;line-height:15px}' +
    ':is(#zmp-d,#zmp-tj) .lb span{display:flex;flex-direction:column;justify-content:flex-end}' +
    '.zmp-cal{display:flex;align-items:center;gap:9px;margin-top:6px}.zmp-cal i{display:flex;flex-direction:column;width:38px;border-radius:9px;overflow:hidden;box-shadow:0 2px 6px rgba(15,118,110,.18);background:#fff;font-style:normal;text-align:center;flex:none}' +
    '.zmp-cal i em{display:block;background:#f97316;color:#fff;font:700 9px/15px Almarai,sans-serif;font-style:normal}.zmp-cal i strong{display:block;font:800 17px/22px Almarai,sans-serif;color:#0f172a}' +
    '.zmp-cal>span{display:flex;flex-direction:column;line-height:1.35}.zmp-cal u{text-decoration:none;font-size:11px;color:#64748b;font-weight:700}.zmp-cal b{display:inline!important;font-size:14px!important;color:#0f766e!important;font-weight:800}' +
    ':is(#zmp-d,#zmp-tj) .hd b.zch{animation:zmpTxt .35s ease}@keyframes zmpTxt{from{opacity:.2;transform:translateY(4px)}to{opacity:1;transform:none}}' +
    ':is(#zmp-d,#zmp-tj) .fr{display:none;font-size:12px;font-weight:800;color:#c2410c;background:#ffedd5;border-radius:999px;padding:3px 10px;white-space:nowrap;flex:none}' +
    ':is(#zmp-d,#zmp-tj).zfree .fr{display:inline-block;animation:zmpChip .5s cubic-bezier(.3,1.6,.5,1) both}' +
    '@keyframes zmpChip{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}' +
    ':is(#zmp-d,#zmp-tj) .tr{position:relative;height:30px;margin:10px 0 0}' +
    ':is(#zmp-d,#zmp-tj) .tr:before{content:"";position:absolute;left:12.5%;right:12.5%;top:21px;border-top:2px dashed #5eead4}' +
    ':is(#zmp-d,#zmp-tj) .tr span{position:absolute;top:0;right:calc(12.5% - 11px);color:#0f766e;line-height:0;z-index:1}' +
    ':is(#zmp-d,#zmp-tj).go .tr span{animation:zmpDrive 2.1s ease-in-out .2s 1 both}@keyframes zmpDrive{from{right:calc(12.5% - 11px)}to{right:calc(87.5% - 11px)}}' +
    ':is(#zmp-d,#zmp-tj).zdone .tr span{animation:none;right:calc(87.5% - 11px)}' +
    ':is(#zmp-d,#zmp-tj).zfree .tr span{color:#f97316}' +
    ':is(#zmp-d,#zmp-tj) .tr em{position:absolute;top:16px;width:12px;height:12px;margin-right:-6px;border-radius:50%;background:#fff;border:2px solid #5eead4;box-sizing:border-box;transition:background .3s,border-color .3s}' +
    ':is(#zmp-d,#zmp-tj) .tr em:nth-of-type(1){right:12.5%}:is(#zmp-d,#zmp-tj) .tr em:nth-of-type(2){right:37.5%}:is(#zmp-d,#zmp-tj) .tr em:nth-of-type(3){right:62.5%}:is(#zmp-d,#zmp-tj) .tr em:nth-of-type(4){right:87.5%}' +
    ':is(#zmp-d,#zmp-tj).go .tr em{animation:zmpDot .3s ease both}:is(#zmp-d,#zmp-tj).go .tr em:nth-of-type(1){animation-delay:.2s}:is(#zmp-d,#zmp-tj).go .tr em:nth-of-type(2){animation-delay:.9s}:is(#zmp-d,#zmp-tj).go .tr em:nth-of-type(3){animation-delay:1.6s}:is(#zmp-d,#zmp-tj).go .tr em:nth-of-type(4){animation-delay:2.25s}' +
    '@keyframes zmpDot{to{background:#14b8a6;border-color:#14b8a6}}:is(#zmp-d,#zmp-tj).zfree.go .tr em:nth-of-type(4){animation-name:zmpDotO}@keyframes zmpDotO{to{background:#f97316;border-color:#f97316}}' +
    ':is(#zmp-d,#zmp-tj).zdone .tr em{animation:none;background:#14b8a6;border-color:#14b8a6}' +
    ':is(#zmp-d,#zmp-tj) .lb{display:flex;margin-top:3px}:is(#zmp-d,#zmp-tj) .lb span{flex:1;text-align:center;font-size:11px;color:#475569;line-height:1.3}:is(#zmp-d,#zmp-tj) .lb span:last-child{color:#0f766e;font-weight:700}' +
    /* progress strip on the sticky order button (that is where the eyes are while filling the form) */
    '#zmp-p{direction:rtl;display:flex;align-items:center;gap:10px;align-self:stretch;width:auto;margin:0 4px 8px;font-family:Almarai,sans-serif}' +
    '#zmp-p .pt{position:relative;flex:1;height:22px}' +
    '#zmp-p .pt:before{content:"";position:absolute;left:0;right:0;top:16px;height:3px;border-radius:3px;background:#cbd5e1}' +
    '#zmp-p .pt i{position:absolute;right:0;top:16px;height:3px;border-radius:3px;background:#14b8a6;width:0;transition:width .7s cubic-bezier(.4,0,.2,1)}' +
    '#zmp-p .pt span{position:absolute;top:0;right:-4px;color:#0f766e;line-height:0;transition:right .7s cubic-bezier(.4,0,.2,1)}' +
    '#zmp-p b{font-size:12px;font-weight:800;color:#0f766e;white-space:nowrap;min-width:78px;text-align:left}' +
    '#zmp-p.zok b{color:#15803d}' +
    /* 1 thank-you */
    '#zmp-ok{display:flex;justify-content:center;margin:0 0 6px}' +
    '#zmp-ok svg{width:76px;height:76px}' +
    '#zmp-ok circle{fill:#14b8a6}#zmp-ok path{fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:48;stroke-dashoffset:0}' +
    'html.zmp-ty #zmp-ok svg{animation:zmpPop .5s cubic-bezier(.3,1.6,.5,1) both}' +
    'html.zmp-ty #zmp-ok path{animation:zmpDraw .45s .35s ease-out both}' +
    '@keyframes zmpPop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}' +
    '@keyframes zmpDraw{from{stroke-dashoffset:48}to{stroke-dashoffset:0}}' +
    'html.zmp-ty .zmp-in{animation:zmpUp .5s ease both;animation-delay:var(--d)}' +
    '@keyframes zmpUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}' +
    '#zck-thx{display:none!important}' +   /* 2026-11-29 owner: «هنكلمك نأكد الطلب» is already in the journey card */
    '#zmp-tj{max-width:420px;margin:14px auto 0;text-align:right}' +
    '#zmp-tj.go .tr span{animation-name:zmpDrive2;animation-duration:1s}@keyframes zmpDrive2{from{right:calc(12.5% - 11px)}to{right:calc(37.5% - 11px)}}#zmp-tj.zdone .tr span{right:calc(37.5% - 11px)}' +
    '#zmp-tj .tr em:nth-of-type(n+3){animation:none!important;background:#fff!important;border-color:#5eead4!important}' +
    '#zmp-tj .tr em:nth-of-type(2){animation-delay:1s}#zmp-tj .lb span:last-child{color:#475569;font-weight:400}#zmp-tj .lb span:nth-child(2){color:#0f766e;font-weight:700}' +
    '#zmp-te{display:block!important;padding:0!important;border:0!important;background:none!important;max-width:420px;margin:0 auto}#zmp-te.zold{direction:rtl;display:flex;align-items:center;gap:10px;max-width:420px;margin:14px auto 0;padding:12px 14px;border:1px solid #99f6e4;border-radius:16px;background:linear-gradient(180deg,#f0fdfa,#fff);font-family:Almarai,sans-serif;line-height:1.4;text-align:right}' +
    '#zmp-te i{width:38px;height:38px;border-radius:50%;background:#14b8a6;color:#fff;display:flex;align-items:center;justify-content:center;flex:none}' +
    '#zmp-te small{display:block;font-size:12px;color:#64748b}#zmp-te b{display:block;font-size:15px;color:#0f172a}' +
    'html.zmp-ty.zmp-done .zmp-in,html.zmp-ty.zmp-done #zmp-ok *{animation:none!important;opacity:1!important;transform:none!important;stroke-dashoffset:0!important}' +
    /* 3 search rows */
    '#zdd a.zss-r.zmp-r{animation:zmpRow .28s ease both;animation-delay:var(--d)}' +
    '@keyframes zmpRow{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){#zmp-d .tr span,#zmp-d .tr em,#zmp-d .fr,#zmp-d .hd b,#zmp-p *,html.zmp-ty .zmp-in,html.zmp-ty #zmp-ok *,#zdd a.zss-r.zmp-r{animation:none!important}#zmp-d .tr span{transition:none!important}}';
  document.head.appendChild(css);

  function cairoNow() {   // Cairo date; formatToParts, not en-CA text: WebView 110 (Instagram on older phones) gave «undefined NaN»
    try { var o = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date()).forEach(function (x) { o[x.type] = +x.value; }); var d = new Date(o.year, o.month - 1, o.day); if (!isNaN(d)) return d; } catch (e) {}
    var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function addWork(d, n) { var x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); if (x.getDay() !== 5) n--; } return x; }   // Friday off
  function dates() { var t = cairoNow(), a = addWork(t, 1), b = addWork(t, 3); return DAYS[a.getDay()] + ' ' + a.getDate() + (a.getMonth() !== b.getMonth() ? ' ' + MON[a.getMonth()] : '') + ' – ' + DAYS[b.getDay()] + ' ' + b.getDate() + ' ' + MON[b.getMonth()]; }
  // (2026-11-30, owner) one elegant line with the last day only: «يوصلك في موعد أقصاه الخميس 3 ديسمبر»
  //     (later the same day, owner «طوره تاني») = a small calendar page (month in orange, day number) + «يوصلك في موعد أقصاه / يوم <day>»
  function lastDay() { var b = addWork(cairoNow(), 3); return '<span class="zmp-cal"><i><em>' + MON[b.getMonth()] + '</em><strong>' + b.getDate() + '</strong></i><span><u>يوصلك في موعد أقصاه</u><b>يوم ' + DAYS[b.getDay()] + '</b></span></span>'; }
  // (2026-11-30, owner picked idea 2) the date sits under each station: النهارده / النهارده / <ship day> / <delivery day> (orange)
  function stLabels() { var t = cairoNow(), a = addWork(t, 1), b = addWork(t, 3), D = function (x) { return DAYS[x.getDay()] + ' ' + x.getDate(); },
      rel = function (t, x) { var n = Math.round((x - t) / 864e5); return n === 1 ? 'بكرة' : n === 2 ? 'بعد بكرة' : 'يوم ' + DAYS[x.getDay()]; };   // owner: «التلات 1» read badly
    return [['تم ✓', 'طلبك'], ['رسالة واتساب', 'للتأكيد'], [rel(t, a), 'الشحن'], [D(b), 'لحد باب البيت', 'بحد أقصى']].map(function (x) { return '<span>' + (x[2] ? '<ins class="zmp-mx">' + x[2] + '</ins>' : '') + '<ins class="zmp-dt">' + x[0] + '</ins>' + x[1] + '</span>'; }).join(''); }
  function seen(el, fn) {   // once on screen (tick: IntersectionObserver never fires in a hidden tab)
    var t = setInterval(function () { if (!el.isConnected) return clearInterval(t); var r = el.getBoundingClientRect(); if (r.top < innerHeight - 40 && r.bottom > 0) { clearInterval(t); fn(); } }, 250);
  }
  function dd(label) { var dts = document.querySelectorAll('dt'); for (var i = 0; i < dts.length; i++) if (dts[i].textContent.trim() === label && dts[i].nextElementSibling) { if (/مجاني/.test(dts[i].nextElementSibling.textContent)) return 0; var n = parseFloat(dts[i].nextElementSibling.textContent.replace(/[^\d.]/g, '')); if (!isNaN(n)) return n; } return null; }

  // 4) checkout delivery card
  var CK = {
    full_name: function (v) { return v.trim().length >= 3 && !/[0-9٠-٩]/.test(v); },   // 2026-12-01: no digits in a name
    phone: function (v) { return /^01[0125]\d{8}$/.test(v.replace(/[\s-]/g, '')); },
    government: function (v) { return !!v; },
    address: function (v) { return v.trim().length >= 8; }
  };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function checkout() {
    var sec = document.querySelector('section.contact-info-heading'), host = sec && sec.parentElement;
    if (!host) return;
    var d = document.getElementById('zmp-d');
    if (!d) {
      d = document.createElement('div'); d.id = 'zmp-d';
      d.innerHTML = '<div class="hd"><div><b></b></div><span class="fr">الشحن علينا 🎁</span></div>' +
        '<div class="tr"><span>' + TRUCK + '</span><em></em><em></em><em></em><em></em></div>' +
        '<div class="lb">' + stLabels() + '</div>';
      host.insertBefore(d, host.firstChild);
      if (RM) d.classList.add('zdone'); else seen(d, function () { d.classList.add('go'); setTimeout(function () { d.classList.add('zdone'); }, 3200); });
    } else if (d.parentElement !== host) host.insertBefore(d, host.firstChild);
    var val = function (n) { var e = document.querySelector('[name="' + n + '"]'); return e ? (e.tagName === 'SELECT' ? (e.value ? e.options[e.selectedIndex].text.trim() : '') : e.value) : ''; };
    var ok = 0; ['full_name', 'phone', 'address'].forEach(function (k) { if (CK[k](val(k))) ok++; });
    if (ok && CK.government(val('government'))) ok++;   // the theme preselects a governorate: count it once they start
    var nm = CK.full_name(val('full_name')) ? val('full_name').trim().split(/\s+/)[0].slice(0, 14) : '';
    var gov = CK.government(val('government')) ? val('government').slice(0, 16) : '';
    var line = ok === 4 ? (nm ? 'جاهز يا ' + esc(nm) + '! دوس «إتمام الطلب»' : 'جاهز! دوس «إتمام الطلب»')
      : nm ? 'تمام يا ' + esc(nm) + '، طلبك هيوصل' + (gov ? ' ' + esc(gov) : 'ك')
      : 'فاضل خطوة واحدة على طلبك';
    var b = d.querySelector('.hd b');
    if (b.innerHTML !== line) { b.innerHTML = line; if (!RM && b.dataset.zs) { b.classList.remove('zch'); void b.offsetWidth; b.classList.add('zch'); } b.dataset.zs = 1; }
    // progress strip above the sticky order button: the small truck moves one step per valid field
    var cb = document.querySelector('.checkout_button'), btn = cb && cb.querySelector('button');
    if (btn) {
      var pr = document.getElementById('zmp-p');
      if (!pr || pr.parentElement !== btn.parentElement) {
        if (pr) pr.remove();
        pr = document.createElement('div'); pr.id = 'zmp-p';
        pr.innerHTML = '<div class="pt"><i></i><span>' + TRUCK + '</span></div>';
        btn.parentElement.insertBefore(pr, btn);
      }
      var left = 4 - ok, w = ok * 25;
      // (2026-11-28, owner: no «فاضل N خانات» text, the line + truck say it)
      var pi = pr.querySelector('i'); if (pi.style.width !== w + '%') pi.style.width = w + '%';
      var ps = pr.querySelector('span'), pw = 'calc(' + w + '% - 4px)'; if (ps.style.right !== pw) ps.style.right = pw;
      pr.classList.toggle('zok', left === 0);
    }
    var free = dd('تكلفة الشحن') === 0;
    if (d.classList.contains('zfree') !== free) d.classList.toggle('zfree', free);
  }

  // 1) thank-you page
  function thanks() {
    var box = document.querySelector('.thanks_content');
    if (!box) return;
    if (!document.getElementById('zmp-ok')) {
      var ok = document.createElement('div'); ok.id = 'zmp-ok';
      ok.innerHTML = '<svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="38"/><path d="M23 39l10 10 20-21"/></svg>';
      box.insertBefore(ok, box.firstChild);
      t0 = performance.now();
      if (!RM) document.documentElement.classList.add('zmp-ty');
      setTimeout(function () { document.documentElement.classList.add('zmp-done'); }, 4000);   // safety
    }
    if (!document.getElementById('zmp-te')) {   // 2026-11-28: journey card like checkout, truck stops at «التأكيد»
      var te = document.createElement('div'); te.id = 'zmp-te';
      te.innerHTML = '<div id="zmp-tj"><div class="hd"><div><b>طلبك وصلنا ✓</b><small>هتوصلك رسالة واتساب نأكد بيها الطلب</small></div></div>' +
        '<div class="tr"><span>' + TRUCK + '</span><em></em><em></em><em></em><em></em></div>' +
        '<div class="lb">' + stLabels() + '</div></div>';
      box.appendChild(te);
      var tj = te.firstChild;
      if (RM) tj.classList.add('zdone'); else seen(tj, function () { setTimeout(function () { tj.classList.add('go'); setTimeout(function () { tj.classList.add('zdone'); }, 2200); }, 1200); });
    }
    var te2 = document.getElementById('zmp-te'); if (te2.nextElementSibling) box.appendChild(te2);   // stays last (wa-help / checkout-clear add lines later)
    // wa-help.js / checkout-clear.js add their lines a little later: each line's delay is set from its final place,
    // counted from when its own animation started (el._zt), and kept up to date while none has started yet (< 0.6 s)
    var now = (performance.now() - t0) / 1000, j = 0;
    [].forEach.call(box.children, function (el) {
      if (el.id === 'zmp-ok') return;
      j++;
      var fresh = !el.classList.contains('zmp-in');
      if (fresh) { el._zt = now; el.classList.add('zmp-in'); }
      if (fresh || now < 0.6) el.style.setProperty('--d', Math.max(0, 0.7 + j * 0.25 - el._zt).toFixed(2) + 's');
    });
  }
  var t0 = performance.now();

  // 3) search dropdown rows
  var shown = {};
  function search() {
    var d = document.getElementById('zdd');
    if (!d) { shown = {}; return; }
    var rows = d.querySelectorAll('a.zss-r'), now = {}, k = 0;
    [].forEach.call(rows, function (a) {
      var h = a.getAttribute('href'); now[h] = 1;
      if (a.dataset.zmp) return; a.dataset.zmp = 1;
      if (RM || shown[h]) return;
      a.classList.add('zmp-r'); a.style.setProperty('--d', Math.min(k++, 8) * 30 + 'ms');
    });
    if (rows.length) shown = now;
  }

  function run() {
    var p = location.pathname;
    if (/^\/checkout/.test(p)) checkout();
    else if (/^\/thanks/.test(p)) thanks();
    search();
  }
  var q = false;
  new MutationObserver(function () { run(); if (!q) { q = true; requestAnimationFrame(function () { q = false; run(); }); } }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('input', run, true); document.addEventListener('change', run, true);
  run();
})();

/* 2026-12-02 (owner): rating box on /thanks under the thank-you block (after #zmp-te's parent).
   5 stars -> 4-5: thank you + optional note; 1-3: «إيه اللي ضايقك؟» quick chips + note. Answers go to Clarity
   (event fb_<n>, tags fb_rate / fb_why / fb_text), one answer per order (localStorage zfb-<date>-<phone>). */
(function () {
  if (window.__zFb) return; window.__zFb = 1;
  var STAR = '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="currentColor"/></svg>';
  var css = document.createElement('style'); css.id = 'zfb-css';
  css.textContent =
    '#zfb{direction:rtl;margin:16px auto 4px;max-width:520px;border:1px solid #e2e8f0;border-radius:16px;padding:16px 14px;background:#fff;text-align:center;font-family:Almarai,sans-serif;box-shadow:0 1px 8px rgba(15,23,42,.05)}' +
    '#zfb .zfb-h{font-size:15px;font-weight:800;color:#0f172a;margin:0}#zfb .zfb-s{font-size:12.5px;color:#64748b;margin:4px 0 10px}' +
    // 2026-12-03 (owner: customers didn't know which star is 1): stars run right to left like the text (first on the right = 1),
    // the two ends are named under the row, the tapped one says «N من 5»
    '#zfb .zfb-st{display:flex;justify-content:center;gap:6px;direction:rtl}' +
    '#zfb .zfb-e{display:flex;justify-content:space-between;width:214px;margin:2px auto 0;direction:rtl;font-size:11.5px;color:#94a3b8;font-weight:700}' +
    // the WhatsApp line «عايز تأكد طلبك أسرع…» is no longer needed here: the order is confirmed by an automatic WhatsApp message
    'html.zfb-thx #zwa-t{display:none!important}' +
    // that line set the width of the thank-you block (it is centered and shrinks to its widest child), so give it its own width
    'html.zfb-thx .thanks_content,html.zfb-thx #zfb{width:calc(100% - 32px);max-width:440px;box-sizing:border-box}html.zfb-thx .thanks_content{padding-left:0;padding-right:0}' +
    '#zfb .zfb-st button{border:0;background:none;padding:2px;color:#e2e8f0;cursor:pointer;transition:transform .15s,color .15s}' +
    '#zfb .zfb-st button.on{color:#f97316}#zfb .zfb-st button:active{transform:scale(.88)}' +
    '#zfb .zfb-l{font-size:12px;color:#0f766e;font-weight:700;min-height:18px;margin-top:4px}' +
    '#zfb .zfb-m{display:none;margin-top:10px}#zfb.zfb-open .zfb-m{display:block}' +
    '#zfb .zfb-q{font-size:13.5px;font-weight:800;color:#0f172a;margin-bottom:8px}' +
    '#zfb .zfb-c{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin-bottom:10px}' +
    '#zfb .zfb-c span{border:1px solid #e2e8f0;background:#f8fafc;color:#334155;border-radius:999px;padding:6px 11px;font-size:12.5px;font-weight:700;cursor:pointer}' +
    '#zfb .zfb-c span.on{border-color:#14b8a6;background:#f0fdfa;color:#0f766e}' +
    '#zfb textarea{width:100%;box-sizing:border-box;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;font:14px Almarai,sans-serif;min-height:64px;resize:none;direction:rtl}' +
    '#zfb textarea:focus{outline:0;border-color:#14b8a6}' +
    '#zfb .zfb-go{margin-top:10px;width:100%;border:0;border-radius:12px;padding:12px;background:linear-gradient(90deg,#14b8a6,#0d9488);color:#fff;font:800 15px Almarai,sans-serif;cursor:pointer}' +
    '#zfb .zfb-ok{font-size:14.5px;font-weight:800;color:#0f766e;padding:6px 0}' +
    '@media (prefers-reduced-motion:no-preference){#zfb .zfb-st button.pop{animation:zfbPop .35s}@keyframes zfbPop{50%{transform:scale(1.25)}}}';
  document.head.appendChild(css);
  var LBL = ['', 'وحشة', 'مش أحسن حاجة', 'عادية', 'حلوة', 'ممتازة'];
  var BAD = ['الموقع كان بطيء', 'صعب ألاقي البرفيوم', 'خطوات الطلب كتير', 'الأسعار', 'الشحن', 'حاجة تانية'];
  var GOOD = ['سهل وسريع', 'العروض', 'اختيارات كتير', 'شكل الموقع'];
  function clarity(ev, tag, val) { try { if (window.clarity) { window.clarity('event', ev); if (tag) window.clarity('set', tag, String(val).slice(0, 60)); } } catch (e) { } }
  function key() { var p = ''; try { p = localStorage.getItem('zwa-phone') || ''; } catch (e) { } return 'zfb-' + new Date().toISOString().slice(0, 10) + '-' + p; }
  // 2026-12-02: answers also go to the team (worker -> Notion «آراء العملاء (الموقع)» + admin-app push), once per order
  var FB_URL = 'https://zella-cost-sync.amrxvv.workers.dev/feedback';
  function saved(k) { var v = ''; try { v = sessionStorage.getItem(k) || localStorage.getItem(k) || ''; } catch (e) { } return String(v).trim(); }
  function post(d) {
    var ph = saved('zwa-phone').replace(/[٠-٩]/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(x); }).replace(/\D/g, '');
    var body = { rate: d.rate, why: d.why.slice(0, 10), text: String(d.text || '').trim().slice(0, 300), name: saved('zwa-name').slice(0, 60), phone: /^01\d{9}$/.test(ph) ? ph : '', page: '/thanks', hp: '' };
    try { fetch(FB_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(function () { }); } catch (e) { }
  }
  function build() {
    var box = document.createElement('div'); box.id = 'zfb';
    box.innerHTML = '<p class="zfb-h">إيه رأيك في تجربة الطلب من الموقع؟</p><p class="zfb-s">ضغطة واحدة بتساعدنا نحسّن الموقع</p>' +
      '<div class="zfb-st">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-n="' + n + '" aria-label="' + n + ' من 5">' + STAR + '</button>'; }).join('') + '</div>' +
      '<div class="zfb-e"><span>وحشة</span><span>ممتازة</span></div>' +
      '<div class="zfb-l"></div><div class="zfb-m"></div>';
    var rate = 0, why = [], sent = false;
    // stars tapped but «ابعت رأيك» never pressed: the stars still reach the team when the page is left
    function leave() { if (rate && !sent) { sent = true; post({ rate: rate, why: why, text: (box.querySelector('textarea') || {}).value || '' }); } }
    window.addEventListener('pagehide', leave);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') leave(); });
    var lastPath = location.pathname;
    setInterval(function () { if (location.pathname !== lastPath) { lastPath = location.pathname; leave(); } }, 500);   // in-site move (home button)
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.zfb-st button');
      if (b) {
        rate = +b.dataset.n; why = [];
        box.querySelectorAll('.zfb-st button').forEach(function (x) { x.classList.toggle('on', +x.dataset.n <= rate); x.classList.remove('pop'); });
        void b.offsetWidth; b.classList.add('pop');
        box.querySelector('.zfb-l').textContent = rate + ' من 5 · ' + LBL[rate];
        var good = rate >= 4, list = good ? GOOD : BAD;
        box.querySelector('.zfb-m').innerHTML = '<div class="zfb-q">' + (good ? 'إيه أكتر حاجة عجبتك؟' : 'آسفين على كده، إيه اللي ضايقك؟') + '</div>' +
          '<div class="zfb-c">' + list.map(function (t) { return '<span role="button">' + t + '</span>'; }).join('') + '</div>' +
          '<textarea maxlength="300" placeholder="' + (good ? 'حابب تقول حاجة؟ (اختياري)' : 'قولنا بالتفصيل عشان نصلّحها (اختياري)') + '"></textarea>' +
          '<button type="button" class="zfb-go">ابعت رأيك</button>';
        box.classList.add('zfb-open');
        clarity('fb_' + rate, 'fb_rate', rate);
        return;
      }
      var c = e.target.closest('.zfb-c span');
      if (c) { c.classList.toggle('on'); var t = c.textContent, i = why.indexOf(t); if (i > -1) why.splice(i, 1); else why.push(t); return; }
      if (e.target.closest('.zfb-go')) {
        var txt = (box.querySelector('textarea') || {}).value || '';
        if (why.length) clarity('fb_why', 'fb_why', why.join('، '));
        if (txt.trim()) clarity('fb_text', 'fb_text', txt.trim());
        try { localStorage.setItem(key(), String(rate)); } catch (x) { }
        if (!sent) { sent = true; post({ rate: rate, why: why, text: txt }); }
        box.innerHTML = '<div class="zfb-ok">وصلنا رأيك، شكراً ليك ✓</div>';
      }
    });
    return box;
  }
  function place() {
    if (location.pathname !== '/thanks') { document.documentElement.classList.remove('zfb-thx'); return; }
    // after the thank-you block (motion-plus keeps #zmp-te last inside it, so we sit outside: no tug of war)
    document.documentElement.classList.add('zfb-thx');
    var te = document.getElementById('zmp-te'); if (!te) return;
    var host = te.parentElement, b = document.getElementById('zfb');
    if (b && b.previousElementSibling === host) return;
    if (!b) { try { if (localStorage.getItem(key())) return; } catch (x) { } }   // this order was already rated
    if (!b) b = build();
    host.insertAdjacentElement('afterend', b);
  }
  // placed in the same frame the thank-you block is drawn (no jump of the home button), 400 ms tick as a safety
  var fq = false;
  new MutationObserver(function () { if (location.pathname !== '/thanks' || fq) return; fq = true; requestAnimationFrame(function () { fq = false; place(); }); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(place, 400); place();
})();
