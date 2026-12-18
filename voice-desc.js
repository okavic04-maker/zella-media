/* Zella product page: «اسمع الوصف» = the recorded customer sentence of this perfume (warehouse worker /vindex + /v/<SKU>-s.wav).
   Sits in the header band of the notes card «مكونات العطر» (owner's place, no extra height); a perfume without that card gets it in the price row. Loads the clip only on tap, never by itself. Shows only clips Ahmed approved (vindex ok: 1, warehouse worker voice-review.js). */
(function () {
  if (window.__zVoice) return; window.__zVoice = 1;
  var W = 'https://zella-cost-sync.amrxvv.workers.dev/', STORE = '618d5c60-bbc2-46b0-9fa7-435566c29f68';
  var idx = null, sku = {}, asked = {}, bad = {}, blobs = {}, a = null, st = '', cur = '', run = 0, last = '', since = 0;
  // a very short silent clip: iPhone lets the same <audio> play later only if it started inside the tap
  var SIL = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
  function ev(n, v) { try { window.clarity && (clarity('event', n), v && clarity('set', 'voice_sku', v)); } catch (e) {} }
  function slug() { var m = location.pathname.match(/^\/products\/([^\/]+)\/?$/); return m ? decodeURIComponent(m[1]) : ''; }

  var css = document.createElement('style'); css.id = 'zvo-css';
  css.textContent =
    '#zvo{margin-inline-start:auto;flex:none;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 5px 0 12px;border:1px solid #99f6e4;border-radius:999px;background:#f0fdfa;color:#0f766e;font:700 12.5px/1 Almarai,sans-serif;white-space:nowrap;cursor:pointer;position:relative;direction:rtl;-webkit-tap-highlight-color:transparent;transition:background .2s,color .2s}' +
    '#zvo:after{content:"";position:absolute;inset:-7px -4px}' +
    '#zvo i{width:22px;height:22px;border-radius:50%;background:#14b8a6;color:#fff;display:flex;align-items:center;justify-content:center;gap:2px;flex:none}' +
    '#zvo svg{width:13px;height:13px;display:block}#zvo u{display:none;width:2.5px;height:10px;border-radius:2px;background:#fff;transform:scaleY(.35)}' +
    '#zvo.on{background:#14b8a6;color:#fff;border-color:#14b8a6}#zvo.on i{background:rgba(255,255,255,.22)}#zvo.on svg,#zvo.ld svg{display:none}#zvo.on u,#zvo.ld u{display:block}' +
    '#zvo.on u{animation:zvo .7s ease-in-out infinite alternate}#zvo.on u:nth-of-type(2){animation-duration:.5s;animation-delay:-.3s}#zvo.on u:nth-of-type(3){animation-duration:.85s;animation-delay:-.5s}' +
    '#zvo.ld u{animation:zvl .8s ease-in-out infinite alternate}#zvo.ld u:nth-of-type(2){animation-delay:.2s}#zvo.ld u:nth-of-type(3){animation-delay:.4s}' +
    '#znf .zn-h{position:relative}#zvo.nh{position:absolute;left:10px;top:50%;margin:-16px 0 0}#zvl{position:absolute;right:0;bottom:-1px;left:0;height:2px;background:#14b8a6;transform-origin:right;transform:scaleX(0);transition:transform .25s linear;pointer-events:none}#zvo.nm{align-self:flex-end;margin-bottom:-2px}#zvo.nt{padding:0;width:32px;justify-content:center}#zvo.nt span{display:none}#zvo:focus-visible{outline:2px solid #0f766e;outline-offset:2px}' +
    '@keyframes zvo{from{transform:scaleY(.3)}to{transform:scaleY(1)}}@keyframes zvl{from{opacity:.3}to{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){#zvo u{animation:none!important;transform:scaleY(.7)}}';
  document.head.appendChild(css);

  function paint() {
    var b = document.getElementById('zvo'); if (!b) return;
    var mine = cur === b.dataset.k;
    b.classList.toggle('on', mine && st === 'play'); b.classList.toggle('ld', mine && st === 'load');
    b.setAttribute('aria-pressed', mine && st === 'play' ? 'true' : 'false');
    var l = document.getElementById('zvl'), h = b.classList.contains('nh') && b.parentElement;
    if (h && !l) { l = document.createElement('span'); l.id = 'zvl'; h.appendChild(l); }
    if (l) l.style.transform = 'scaleX(' + (mine && (st === 'play' || st === 'pause') && a && a.duration > 1 ? Math.min(1, a.currentTime / a.duration) : 0) + ')';
    b.setAttribute('aria-label', mine && st === 'play' ? 'وقّف الصوت' : 'اسمع وصف العطر');
  }
  function set(s) { st = s; paint(); }
  function stop() { run++; if (a) a.pause(); cur = ''; set(''); }
  function fail(k) { run++; if (a) a.pause(); bad[k] = 1; cur = ''; set(''); var b = document.getElementById('zvo'); if (b) b.remove(); ev('voice_error', k); }
  function audio() {
    if (a) return a;
    a = new Audio(); a.preload = 'none';
    a.addEventListener('timeupdate', paint);
    a.addEventListener('ended', function () { if (st === 'play') { ev('voice_end', cur); a.currentTime = 0; set('pause'); } });
    a.addEventListener('pause', function () { if (st === 'play' && !a.ended) set('pause'); });   // a call, headphones out…
    return a;
  }
  function hush() { document.querySelectorAll('video').forEach(function (v) { if (!v.muted && !v.paused) v.pause(); }); }
  function tap() {
    var k = this.dataset.k, p = audio();
    if (cur === k && st === 'play') { set('pause'); p.pause(); ev('voice_pause', k); return; }
    if (cur === k && st === 'load') { stop(); return; }
    hush();
    if (cur === k && st === 'pause') { set('play'); p.play().catch(function () { set('pause'); }); return; }
    cur = k; set('load'); ev('voice_play', k);
    var r = ++run;
    if (!blobs[k]) { p.src = SIL; var s = p.play(); if (s) s.catch(function () {}); }
    (blobs[k] ? Promise.resolve(blobs[k]) : fetch(W + 'v/' + encodeURIComponent(k) + '-s.wav?h=' + idx[k].s).then(function (x) {
      if (!x.ok) throw x.status; return x.blob(); }).then(function (b) { return blobs[k] = URL.createObjectURL(b); }))
      .then(function (u) {
        if (r !== run) return;
        p.src = u;
        return p.play().then(function () { if (r === run) set('play'); else p.pause(); }, function (e) {
          if (r !== run) return; if (e && e.name === 'NotAllowedError') set('pause'); else throw e; });
      }).catch(function () { if (r === run) fail(k); else delete blobs[k]; });
  }
  // another sound on the page (reviews, unboxing) starts -> ours stops
  ['play', 'volumechange'].forEach(function (n) { document.addEventListener(n, function (e) { var v = e.target; if (v && v.tagName === 'VIDEO' && !v.muted && !v.paused && st === 'play') { set('pause'); a.pause(); } }, true); });

  function skuOf(s) {
    if (s in sku) return sku[s];
    try { var p = JSON.parse(document.getElementById('__NEXT_DATA__').textContent).props.pageProps.product; if (p && p.slug === s) return sku[s] = p.sku || ''; } catch (e) {}
    if (!asked[s]) { asked[s] = 1;
      fetch('https://api.easy-orders.net/api/v1/products?filter=store_id||$eq||' + STORE + '&filter=slug||$in||' + encodeURIComponent(s)).then(function (r) { return r.json(); })
        .then(function (j) { var p = (j.data || j).filter(function (x) { return x.slug === s; })[0]; sku[s] = p && p.sku || ''; }).catch(function () { sku[s] = ''; }); }
  }
  function textW(el) { var r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; }
  // price row when there is room; a perfume outside the offer has its own chip there -> next to the name
  function spot(row, b) {
    var n = row.children, w = (n.length - 1) * (parseFloat(getComputedStyle(row).columnGap) || 0), c = 0, h = document.querySelector('.p_details_container h1.product_name'), o;
    for (var i = 0; i < n.length; i++) if (n[i] !== b) { w += n[i].offsetWidth; c++; }
    if (b.parentElement !== row) w += parseFloat(getComputedStyle(row).columnGap) || 0;
    o = row.clientWidth - w;
    b.dataset.n = c;
    if (o >= 80 || !h) return { in: row, t: o < 128 ? 'اسمع' : 'وصف العطر' };
    o = h.parentElement.clientWidth - textW(h) - 10;
    return { in: h.parentElement, t: o < 84 ? '' : o < 128 ? 'اسمع' : 'وصف العطر' };
  }
  // the notes card of THIS perfume (its data-k starts with the page path)
  function head() { var f = document.getElementById('znf'); return f && (f.dataset.k || '').split('|')[0].toLowerCase() === location.pathname.replace(/\/$/, '').toLowerCase() && f.querySelector('.zn-h') || null; }
  function seat(row, b) {
    var h = head(), p = h ? { in: h, t: 'وصف العطر' } : spot(row, b);
    b.classList.toggle('nh', !!h); if (h) b.dataset.n = row.children.length - (b.parentElement === row ? 1 : 0); b.lastChild.textContent = p.t; b.classList.toggle('nt', !p.t); b.classList.toggle('nm', !h && p.in !== row);
    if (b.parentElement !== p.in) p.in.appendChild(b);
  }
  function tick() {
    var s = slug(), b = document.getElementById('zvo');
    if (!s) { if (cur) stop(); if (b) b.remove(); return; }
    if (!idx) return;
    var k = skuOf(s), row = document.querySelector('.p_details_container #sale-price'); row = row && row.parentElement.parentElement;
    if (cur && k !== undefined && cur !== k) stop();
    if (!k || !idx[k] || !idx[k].s || !idx[k].ok || bad[k] || !row) { if (b) b.remove(); return; }
    if (b && b.dataset.k === k) {
      var c = row.children.length - (b.parentElement === row ? 1 : 0);
      if (c !== +b.dataset.n || head() !== (b.classList.contains('nh') ? b.parentElement : null)) seat(row, b); else if (!b.classList.contains('nh') && b !== b.parentElement.lastElementChild) b.parentElement.appendChild(b);
      return;
    }
    if (b) b.remove();
    // wait until the row is complete (the «خارج العرض» chip comes a moment later), so the button never hops
    if (last !== s + row.children.length) { last = s + row.children.length; since = Date.now(); return; }
    if (Date.now() - since < (head() ? 0 : 4000)) return;
    b = document.createElement('button'); b.type = 'button'; b.id = 'zvo'; b.dataset.k = k;
    b.innerHTML = '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.3a8 8 0 0 1 0 11.4"/></svg><u></u><u></u><u></u></i><span>وصف العطر</span>';
    b.addEventListener('click', tap); seat(row, b);
    paint(); ev('voice_show', k);
  }
  function hyd(f) { var t0 = Date.now(); (function w() { var r = document.getElementById('__next'), c = r && r.firstElementChild; if (c && Object.keys(c).some(function (k) { return k.indexOf('__reactFiber') === 0; }) || Date.now() - t0 > 25000) return setTimeout(f, 0); setTimeout(w, 100); })(); }
  hyd(function () {
    var got = 0;
    function load() { if (got || !slug()) return; got = 1; fetch(W + 'vindex').then(function (r) { return r.json(); }).then(function (j) { idx = j || {}; tick(); }).catch(function () { setTimeout(function () { got = 0; }, 30000); }); }
    setInterval(function () { load(); tick(); }, 400); load();
  });
})();
