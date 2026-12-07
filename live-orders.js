/* live-orders.js — corner popup with REAL recent site orders (owner 2026-12-07: «يظهر للناس الاوردرات الحقيقية لايف»).
   Feed: GET https://zella-cost-sync.amrxvv.workers.dev/recent -> [{t ISO, fn first name, gov, slug, pn product name, th thumb, n items, ss all slugs}]
   Product pages: GET /recent?slug=<slug> (orders holding that perfume, 30 days) -> first pill «البرفيوم ده اتطلب …».
   (worker keeps the last site orders from the EasyOrders webhook; cancelled ones are dropped). No feed / empty list = nothing shown.
   Replaces EasyOrders' Sales Popup (fake names). Shown on phones above the buy button / moving bar / bottom menu. */
(function () {
  if (window.__zLiveBoot) return; window.__zLiveBoot = 1;
  var FEED = 'https://zella-cost-sync.amrxvv.workers.dev/recent';
  function go(list) { window.__zLiveOrders = list; (function () {

  if (window.__zLive) return; window.__zLive = 1;
  var L = (window.__zLiveOrders || []).filter(function (o) { return Date.now() - new Date(o.t) < 7 * 864e5 && o.pn && o.fn; });
  if (!L.length) return;
  var FIRST = window.__zLiveFirst || 10000, EVERY = 25000, SHOW = 6500, MAX = 3;
  var BOT = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@main/bottles/';
  var css = document.createElement('style'); css.id = 'zlive-css';
  css.textContent =
    '#zlive{position:fixed;left:12px;bottom:78px;z-index:60;max-width:min(286px,calc(100vw - 24px));direction:rtl;cursor:pointer;' +
    'font-family:Almarai,sans-serif;background:rgba(255,255,255,.97);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);' +
    'border:1px solid rgba(15,23,42,.06);border-radius:999px;box-shadow:0 6px 22px rgba(15,23,42,.16);' +
    'display:flex;align-items:center;gap:9px;padding:4px 6px 4px 14px;' +
    'transform:translateY(12px) scale(.96);opacity:0;transition:transform .4s cubic-bezier(.2,.9,.3,1.25),opacity .25s ease;pointer-events:none}' +
    '#zlive.on{transform:none;opacity:1;pointer-events:auto}' +
    '#zlive .zl-im{position:relative;width:40px;height:40px;flex:none}' +
    '#zlive .zl-av{position:absolute;inset:3px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 75%,#fde7c7 0,#f6f1ea 60%,#efe9e1 100%);display:flex;align-items:center;justify-content:center}' +
    '#zlive .zl-av img{width:100%;height:100%;object-fit:contain;transform:scale(1.25) translateY(3px)}' +
    '#zlive .zl-av img.zl-th{object-fit:cover;transform:scale(1.5)}' +
    '#zlive .zl-ic{font-size:17px}' +
    '#zlive svg{position:absolute;inset:0;transform:rotate(-90deg)}' +
    '#zlive svg circle{fill:none;stroke-width:2.5}' +
    '#zlive .zl-rb{stroke:#e2e8f0}' +
    '#zlive .zl-rf{stroke:url(#zlg);stroke-linecap:round;stroke-dasharray:113;stroke-dashoffset:0}' +
    '#zlive.on .zl-rf{animation:zlRing linear forwards}' +
    '#zlive .zl-n{position:absolute;top:-3px;left:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#f97316;color:#fff;font:800 10px/17px Almarai,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff}' +
    '#zlive .zl-t{min-width:0;line-height:1.3}' +
    '#zlive .zl-a{display:flex;align-items:center;gap:5px;font-size:11px;color:#64748b;white-space:nowrap}#zlive .zl-a b{color:#0f172a;font-weight:800}' +
    '#zlive .zl-p{font-size:12.5px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;unicode-bidi:plaintext;text-align:right;max-width:200px}' +
    '#zlive .zl-d{width:6px;height:6px;border-radius:50%;background:#22c55e;flex:none;animation:zlPing 1.6s infinite}' +
    '#zlive .zl-ok{color:#14b8a6;font-weight:800}' +
    '@keyframes zlRing{from{stroke-dashoffset:0}to{stroke-dashoffset:113}}' +
    '@keyframes zlPing{0%{box-shadow:0 0 0 0 rgba(34,197,94,.5)}70%{box-shadow:0 0 0 5px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}' +
    '@media (min-width:768px){#zlive{bottom:22px!important;left:22px}}' +
    '@media (prefers-reduced-motion:reduce){#zlive{transition:opacity .2s}#zlive .zl-d{animation:none}#zlive.on .zl-rf{animation:none}}';
  document.head.appendChild(css);
  var box = document.createElement('div'); box.id = 'zlive'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box);
  var shown = +(sessionStorage.getItem('zlive-n') || 0), off = sessionStorage.getItem('zlive-off'), i = shown % L.length, cur = null, hideT, sx = null;
  function ago(t) {
    var m = Math.max(1, Math.round((Date.now() - new Date(t)) / 60000));
    if (m < 60) return m <= 2 ? 'من دقيقتين' : m <= 10 ? 'من ' + m + ' دقايق' : 'من ' + m + ' دقيقة';
    var h = Math.round(m / 60);
    if (h < 24) return h === 1 ? 'من ساعة' : h === 2 ? 'من ساعتين' : h <= 10 ? 'من ' + h + ' ساعات' : 'من ' + h + ' ساعة';
    var d = Math.round(h / 24);
    return d === 1 ? 'امبارح' : d === 2 ? 'من يومين' : 'من ' + d + ' أيام';
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // owner 2026-12-07 «ابدأ»: on a product page, the first pill is the latest real order of THAT perfume (30 days)
  var OWN = {}, ownDone = {}; try { ownDone = JSON.parse(sessionStorage.getItem('zlive-own') || '{}'); } catch (e) { }
  function pslug() { var m = location.pathname.match(/^\/products\/([^/?#]+)/); return m ? decodeURIComponent(m[1]) : ''; }
  function has(o, s) { return (o.ss && o.ss.length ? o.ss : [o.slug]).indexOf(s) >= 0; }
  function fetchOwn(s) {
    if (!s || OWN[s]) return; OWN[s] = L.filter(function (o) { return has(o, s); });   // what the 7-day list already has
    fetch(FEED + '?slug=' + encodeURIComponent(s)).then(function (r) { return r.ok ? r.json() : []; }).then(function (l) {
      l = (Array.isArray(l) ? l : []).filter(function (o) { return has(o, s) && Date.now() - new Date(o.t) < 30 * 864e5; });
      if (l.length) OWN[s] = l;
    }).catch(function () { });
  }
  function blocked() {
    if (/^\/(checkout|thanks)/.test(location.pathname)) return true;
    var d = document.querySelector('[role=dialog]'); if (d && d.offsetParent) return true;
    return document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  }
  // phones: sit just above whatever is at the bottom (buy button on product pages, the moving add-to-cart bar, or the bottom menu) — never on top of it
  function place() {
    if (innerWidth >= 768) return;
    var lim = innerHeight, els = [];
    var buy = [].slice.call(document.querySelectorAll('.p_details_container button')).filter(function (x) { return /للشراء|إتمام/.test(x.textContent); })[0];
    if (buy) els.push(buy);
    els.push(document.querySelector('section.fixed .zck-mbar-show'), document.getElementById('tabs'));
    els.forEach(function (el) { if (!el || !el.offsetParent) return; var r = el.getBoundingClientRect(); if (r.top > 180 && r.top < lim) lim = r.top; });
    box.style.bottom = Math.round(innerHeight - lim + 8) + 'px';
  }
  function hide(next) { box.classList.remove('on'); clearTimeout(hideT); if (next && !off && shown < MAX) setTimeout(show, EVERY); }
  function show() {
    if (off || shown >= MAX) return;
    if (blocked() || document.hidden) { setTimeout(show, 4000); return; }
    var ps = pslug(); fetchOwn(ps);
    if (ps && !ownDone[ps] && OWN[ps] && OWN[ps].length) {
      cur = Object.assign({}, OWN[ps][0], { slug: ps, own: 1 }); ownDone[ps] = 1; try { sessionStorage.setItem('zlive-own', JSON.stringify(ownDone)); } catch (e) { }
    } else { cur = L[i % L.length]; i++; if (ps && has(cur, ps) && L.length > 1) { cur = L[i % L.length]; i++; } }
    var fresh = Date.now() - new Date(cur.t) < 3 * 36e5;
    box.innerHTML = '<div class="zl-im"><svg viewBox="0 0 40 40"><defs><linearGradient id="zlg"><stop offset="0" stop-color="#14b8a6"/><stop offset="1" stop-color="#f97316"/></linearGradient></defs>' +
      '<circle class="zl-rb" cx="20" cy="20" r="18"/><circle class="zl-rf" cx="20" cy="20" r="18" style="animation-duration:' + SHOW + 'ms"/></svg>' +
      '<div class="zl-av"><img alt="" src="' + BOT + encodeURIComponent(cur.slug) + '-bottle-s.webp"></div>' + (cur.n > 1 && !cur.own ? '<span class="zl-n" dir="ltr">+' + (cur.n - 1) + '</span>' : '') + '</div>' +
      (cur.own
        ? '<div class="zl-t"><div class="zl-a">' + (fresh ? '<i class="zl-d"></i>' : '') + '<span>البرفيوم ده اتطلب ' + ago(cur.t) + '</span></div>' +
          '<div class="zl-p"><span class="zl-ok">✓</span> <b>' + esc(cur.fn) + '</b> من ' + esc(cur.gov) + '</div></div>'
        : '<div class="zl-t"><div class="zl-a">' + (fresh ? '<i class="zl-d"></i>' : '') + '<span><b>' + esc(cur.fn) + '</b> من ' + esc(cur.gov) + ' · ' + ago(cur.t) + '</span></div>' +
          '<div class="zl-p"><span class="zl-ok">✓</span> ' + esc(cur.pn) + '</div></div>');
    var im = box.querySelector('.zl-av img');
    im.onerror = function () { im.onerror = null; if (cur.th) { im.className = 'zl-th'; im.src = cur.th; } else im.replaceWith(Object.assign(document.createElement('span'), { className: 'zl-ic', textContent: '🛍️' })); };
    if (!cur.slug) im.onerror();
    place(); void box.offsetWidth; box.classList.add('on'); shown++; try { sessionStorage.setItem('zlive-n', shown); } catch (e) { }
    if (window.clarity) try { clarity('event', cur.own ? 'live_show_own' : 'live_show'); } catch (e) { }
    hideT = setTimeout(function () { hide(true); }, SHOW);
  }
  box.addEventListener('mouseenter', function () { clearTimeout(hideT); var b = box.querySelector('.zl-rf'); if (b) b.style.animationPlayState = 'paused'; });
  box.addEventListener('mouseleave', function () { var b = box.querySelector('.zl-rf'); if (b) b.style.animationPlayState = 'running'; hideT = setTimeout(function () { hide(true); }, 2500); });
  box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (sx != null && Math.abs(e.changedTouches[0].clientX - sx) > 50) { hide(true); box.dataset.sw = '1'; } sx = null; });
  box.addEventListener('click', function (e) {
    if (box.dataset.sw) { delete box.dataset.sw; off = '1'; try { sessionStorage.setItem('zlive-off', '1'); } catch (x) { } return; }
    if (e.target.closest('.zl-x')) { off = '1'; try { sessionStorage.setItem('zlive-off', '1'); } catch (x) { } if (window.clarity) try { clarity('event', 'live_close'); } catch (x) { } hide(false); return; }
    hide(false);
    if (cur && cur.slug && !cur.own) { if (window.clarity) try { clarity('event', 'live_click'); } catch (x) { } var u = '/products/' + encodeURIComponent(cur.slug); if (window.next && next.router) next.router.push(u); else location.href = u; }
  });
  fetchOwn(pslug());
  var started = 0; function start() { if (started) return; started = 1; removeEventListener('scroll', onSc); setTimeout(show, window.__zLiveFirst ? FIRST : 3000); }
  function onSc() { if (scrollY > 250) start(); }
  addEventListener('scroll', onSc, { passive: true }); setTimeout(start, window.__zLiveFirst ? 0 : 20000);
  })(); }
  try { var c = JSON.parse(sessionStorage.getItem('zlive-feed') || 'null'); if (c && Date.now() - c.at < 120000) { setTimeout(function () { go(c.l); }, 0); return; } } catch (e) { }
  var ctl = window.AbortController ? new AbortController() : null; if (ctl) setTimeout(function () { ctl.abort(); }, 4000);
  fetch(FEED, ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.ok ? r.json() : []; }).then(function (l) {
    l = Array.isArray(l) ? l : (l && l.list) || [];
    try { sessionStorage.setItem('zlive-feed', JSON.stringify({ at: Date.now(), l: l })); } catch (e) { }
    go(l);
  }).catch(function () { });
})();
