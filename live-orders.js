/* live-orders.js — REAL recent site orders, shown as a small popup that peeks in from the left edge (owner 2026-12-07, idea «هـ»).
   Feed: GET https://zella-cost-sync.amrxvv.workers.dev/recent -> [{t ISO, fn first name, gov, slug, pn product name, th thumb, n items, ss all slugs}]
   Product pages: GET /recent?slug=<slug> (orders holding that perfume, 30 days) -> first popup «البرفيوم ده اتطلب …».
   Motion: a round bottle peeks from the left edge -> opens into a pill with the text -> 5 s -> closes back to the circle -> slides out.
   Phones: just above the bottom menu (or the moving add-to-cart bar). No feed / empty list = nothing shown. */
(function () {
  if (window.__zLiveBoot) return; window.__zLiveBoot = 1;
  var lastSc = 0; addEventListener('scroll', function () { lastSc = Date.now(); }, { passive: true });   // last scroll time (idea 1), from the very start
  var FEED = 'https://zella-cost-sync.amrxvv.workers.dev/recent';
  function go(list) {
    if (window.__zLive) return; window.__zLive = 1;
    var ONLY = /^(farha(-box)?|season-box|girls-box|trio|box-video(-2)?|ig)$/;   // link-only pages (owner 2026-12-25): an order of theirs is never shown here, a tap would open the page
    var L = (list || []).filter(function (o) { return Date.now() - new Date(o.t) < 7 * 864e5 && o.pn && o.fn && !ONLY.test(o.slug || ''); });
    if (!L.length) return;
    var FIRST = window.__zLiveFirst || 0, EVERY = 25000, OPEN = 5000, MAX = 3;
    var BOT = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@main/bottles/';
    var css = document.createElement('style'); css.id = 'zlive-css';
    css.textContent =
      '#zlive{position:fixed;left:0;bottom:76px;z-index:60;height:50px;display:flex;align-items:center;direction:ltr;cursor:pointer;' +
      'background:#fff;border-radius:0 999px 999px 0;box-shadow:0 8px 24px rgba(15,23,42,.18);overflow:hidden;font-family:Almarai,sans-serif;' +
      'max-width:58px;transform:translateX(-64px);visibility:hidden}' +
      '#zlive.p1{visibility:visible;transition:transform .5s cubic-bezier(.2,.9,.3,1.25);transform:none}' +
      '#zlive.p2{transition:max-width .6s cubic-bezier(.3,.8,.3,1);max-width:min(340px,calc(100vw - 16px))}' +
      '#zlive.p3{transition:max-width .45s ease;max-width:58px}' +
      '#zlive.p4{transition:transform .4s ease-in;transform:translateX(-64px)}' +
      '#zlive .zl-im{position:relative;width:42px;height:42px;margin:0 8px 0 7px;flex:none}' +
      '#zlive .zl-av{width:42px;height:42px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 70%,#fde7c7 0,#f4efe8 70%);box-shadow:inset 0 0 0 2px #14b8a6;display:flex;align-items:center;justify-content:center}' +
      '#zlive .zl-av img{width:84%;height:84%;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}' +
      '#zlive .zl-av img.zl-th{width:100%;height:100%;object-fit:cover;filter:none}' +
      '#zlive .zl-ic{font-size:18px}' +
      '#zlive .zl-n{position:absolute;top:-2px;right:-5px;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#f97316;color:#fff;font:800 10px/17px Almarai,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff}' +
      '#zlive .zl-t{direction:rtl;text-align:right;white-space:nowrap;padding:0 4px 0 18px;line-height:1.35;opacity:0;transition:opacity .2s}' +
      '#zlive.p2 .zl-t{opacity:1;transition:opacity .3s .3s}#zlive.p3 .zl-t{opacity:0;transition:opacity .15s}' +
      '#zlive .zl-a{font-size:11.5px;color:#64748b}#zlive .zl-a b{color:#0f172a;font-weight:800}' +
      '#zlive .zl-p{font-size:12.5px;font-weight:800;color:#0f172a;max-width:250px;overflow:hidden;text-overflow:ellipsis}' +
      '#zlive .zl-p span{unicode-bidi:plaintext}' +
      '#zlive .zl-c{display:inline-block;font-size:10px;font-weight:800;color:#0f766e;background:#ccfbf1;border-radius:999px;padding:2px 7px;margin-left:5px;vertical-align:1px}' +
      '#zlive .zl-d{display:inline-block;width:6px;height:6px;border-radius:50%;background:#22c55e;margin-left:4px;vertical-align:middle;animation:zlPing 1.6s infinite}' +
      '@keyframes zlPing{0%{box-shadow:0 0 0 0 rgba(34,197,94,.5)}70%{box-shadow:0 0 0 5px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}' +
      '@media (min-width:768px){#zlive{bottom:24px!important}}' +
      '@media (prefers-reduced-motion:reduce){#zlive,#zlive.p1,#zlive.p2,#zlive.p3,#zlive.p4{transition:none!important}#zlive .zl-d{animation:none}}';
    document.head.appendChild(css);
    var box = document.createElement('div'); box.id = 'zlive'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box);
    var shown = +(sessionStorage.getItem('zlive-n') || 0), off = sessionStorage.getItem('zlive-off'), cur = null, timers = [], sx = null;
    var i = +(sessionStorage.getItem('zlive-i') || Math.floor(Math.random() * L.length));   // each visit starts at a different order
    function when(t) {
      var x = new Date(t), m = Math.max(1, Math.round((Date.now() - x) / 60000));
      if (m < 60) return m <= 2 ? 'من دقيقتين' : m <= 10 ? 'من ' + m + ' دقايق' : 'من ' + m + ' دقيقة';
      var d0 = new Date(); d0.setHours(0, 0, 0, 0); if (x >= d0) return 'النهارده';
      d0.setDate(d0.getDate() - 1); if (x >= d0) return 'امبارح';
      var d = Math.round((Date.now() - x) / 864e5); return d <= 2 ? 'من يومين' : 'من ' + d + ' أيام';
    }
    function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    // on a product page, the first popup is the latest real order of THAT perfume (30 days)
    var OWN = {}, OWNP = {}, ownDone = {}, waitOwn = 0; try { ownDone = JSON.parse(sessionStorage.getItem('zlive-own') || '{}'); } catch (e) { }
    function pslug() { var m = location.pathname.match(/^\/products\/([^/?#]+)/); return m ? decodeURIComponent(m[1]) : ''; }
    function has(o, s) { return (o.ss && o.ss.length ? o.ss : [o.slug]).indexOf(s) >= 0; }
    function fetchOwn(s) {
      if (!s || OWN[s]) return; OWN[s] = L.filter(function (o) { return has(o, s); }); OWNP[s] = 1;
      fetch(FEED + '?slug=' + encodeURIComponent(s)).then(function (r) { return r.ok ? r.json() : []; }).then(function (l) {
        l = (Array.isArray(l) ? l : []).filter(function (o) { return has(o, s) && Date.now() - new Date(o.t) < 30 * 864e5; });
        if (l.length) OWN[s] = l;
      }).catch(function () { }).then(function () { OWNP[s] = 0; });
    }
    function blocked() {
      if (/^\/(checkout|thanks)/.test(location.pathname)) return true;
      var d = document.querySelector('[role=dialog]'); if (d && d.offsetParent) return true;
      if (/^\/products\//.test(location.pathname) && innerWidth < 768) {   // never over «اضغط هنا للشراء» / «أضف للسلة»
        var bs = document.querySelectorAll('.p_details_container .mt-5.flex.flex-col>button');
        for (var k = 0; k < bs.length; k++) { var r = bs[k].getBoundingClientRect(); if (r.height && r.bottom > 0 && r.top < innerHeight) return true; }
      }
      return document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    }
    // phones: sit just above the bottom menu, or above the moving add-to-cart bar when it shows
    function place() {
      if (innerWidth >= 768) return;
      var lim = innerHeight;
      [document.querySelector('section.fixed .zck-mbar-show'), document.getElementById('tabs'), document.getElementById('zop-bar')].forEach(function (el) {
        if (!el || !el.offsetParent) return; var r = el.getBoundingClientRect(); if (r.top > innerHeight / 2 && r.top < lim) lim = r.top;
      });
      box.style.bottom = Math.round(innerHeight - lim + 10) + 'px';
    }
    // 2026-12-07 (owner idea 2): while the pill is on screen it follows the bottom menu / moving bar every frame
    // (nav-plus folds #tabs while scrolling), so it glides with them instead of jumping
    var follow = 0;
    function track() { if (follow) return; (function f() { if (!box.className || box.classList.contains('p4')) { follow = 0; return; } place(); follow = requestAnimationFrame(f); })(); }
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function close(next) {
      clear(); box.classList.add('p3');
      timers.push(setTimeout(function () { box.classList.add('p4'); }, 430));
      timers.push(setTimeout(function () { box.className = ''; if (next && !off && shown < MAX) timers.push(setTimeout(show, EVERY)); }, 900));
    }
    function show() {
      if (off || shown >= MAX) return;
      if (blocked() || document.hidden) { timers.push(setTimeout(show, 1500)); return; }
      if (Date.now() - lastSc < 1000) { timers.push(setTimeout(show, 400)); return; }   // 2026-12-07 (owner idea 1): only once the customer stops scrolling
      var ps = pslug(); fetchOwn(ps);
      if (ps && !ownDone[ps] && OWNP[ps] && waitOwn < 4) { waitOwn++; timers.push(setTimeout(show, 400)); return; }   // its own orders are still coming
      waitOwn = 0;
      if (ps && !ownDone[ps] && OWN[ps] && OWN[ps].length) {
        cur = Object.assign({}, OWN[ps][0], { slug: ps, own: 1 }); ownDone[ps] = 1; try { sessionStorage.setItem('zlive-own', JSON.stringify(ownDone)); } catch (e) { }
      } else { cur = L[i % L.length]; i++; if (ps && has(cur, ps) && L.length > 1) { cur = L[i % L.length]; i++; } try { sessionStorage.setItem('zlive-i', i % L.length); } catch (e) { } }
      // owner 2026-12-07 (wording 3): no time at all (customers must not learn how often orders come) — a «أوردر جديد ✓» chip instead
      var chip = '<span class="zl-c">أوردر جديد ✓</span>', who = (cur.no ? '<b dir="ltr">#' + esc(cur.no) + '</b> · ' : '') + '<b>' + esc(cur.fn) + '</b> من ' + esc(cur.gov);   // 2026-12-07 (owner): order number instead of «اختيار»
      var pname = cur.pn; if (cur.own) { var h1 = document.querySelector('.p_details_container h1, main h1'); if (h1 && h1.textContent.trim()) pname = h1.textContent.trim(); }
      box.innerHTML = '<div class="zl-im"><div class="zl-av"><img alt="" src="' + BOT + encodeURIComponent(cur.slug) + '-bottle-s.webp"></div>' +
        (cur.n > 1 && !cur.own ? '<span class="zl-n" dir="ltr">+' + (cur.n - 1) + '</span>' : '') + '</div>' +
        (cur.own
          ? '<div class="zl-t"><div class="zl-a">' + chip + who + '</div><div class="zl-p"><span>' + esc(pname) + '</span></div></div>'
          : '<div class="zl-t"><div class="zl-a">' + chip + who + '</div><div class="zl-p"><span>' + esc(cur.pn) + '</span></div></div>');
      var im = box.querySelector('.zl-av img');
      im.onerror = function () { im.onerror = null; if (cur.th) { im.className = 'zl-th'; im.src = cur.th; } else im.replaceWith(Object.assign(document.createElement('span'), { className: 'zl-ic', textContent: '🛍️' })); };
      if (!cur.slug) im.onerror();
      place(); box.className = ''; void box.offsetWidth; box.classList.add('p1'); follow = 0; track();
      timers.push(setTimeout(function () { box.classList.add('p2'); }, 550));
      timers.push(setTimeout(function () { close(true); }, 550 + 600 + OPEN));
      shown++; try { sessionStorage.setItem('zlive-n', shown); } catch (e) { }
      // Clarity: events + session tags, so sessions that saw the popup can be compared with those that did not
      if (window.clarity) try { clarity('event', cur.own ? 'live_show_own' : 'live_show'); clarity('set', 'live_seen', 'yes'); if (cur.own) clarity('set', 'live_own', 'yes'); } catch (e) { }
    }
    box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (sx != null && sx - e.changedTouches[0].clientX > 40) {   // swipe back to the left = gone for this visit
        off = '1'; try { sessionStorage.setItem('zlive-off', '1'); } catch (x) { } box.dataset.sw = '1'; close(false);
        if (window.clarity) try { clarity('event', 'live_close'); clarity('set', 'live_closed', 'yes'); } catch (x) { }
      } sx = null;
    });
    box.addEventListener('click', function () {
      if (box.dataset.sw) { delete box.dataset.sw; return; }
      if (!box.classList.contains('p2') || box.classList.contains('p3')) return;
      close(true);
      if (cur && cur.slug && !cur.own) { if (window.clarity) try { clarity('event', 'live_click'); clarity('set', 'live_clicked', 'yes'); } catch (x) { } var u = '/products/' + encodeURIComponent(cur.slug); if (window.next && next.router) next.router.push(u); else location.href = u; }
    });
    fetchOwn(pslug());
    var started = 0; function start() { if (started) return; started = 1; removeEventListener('scroll', onSc); timers.push(setTimeout(show, FIRST || 3000)); }
    function onSc() { if (scrollY > 250) start(); }
    addEventListener('scroll', onSc, { passive: true }); setTimeout(start, FIRST ? 0 : 20000);
  }
  try { var c = JSON.parse(sessionStorage.getItem('zlive-feed') || 'null'); if (c && Date.now() - c.at < 120000) { setTimeout(function () { go(c.l); }, 0); return; } } catch (e) { }
  var ctl = window.AbortController ? new AbortController() : null; if (ctl) setTimeout(function () { ctl.abort(); }, 4000);
  fetch(FEED, ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.ok ? r.json() : []; }).then(function (l) {
    l = Array.isArray(l) ? l : (l && l.list) || [];
    try { sessionStorage.setItem('zlive-feed', JSON.stringify({ at: Date.now(), l: l })); } catch (e) { }
    go(l);
  }).catch(function () { });
})();
