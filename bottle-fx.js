/* Zella — bottle-fx (LIVE 2026-12-05, owner «انشر» after the Hug Scent preview; source of truth = code/bottle-fx.js).
   Uses the cut-out bottle of the pop-out picture (layer-bottle) and the same picture without the bottle (layer-bg).
   1) Fly-to-cart: cart-motion.js's flying square picture becomes the bottle alone with a soft shadow.
   2) Depth: on the product page the main picture gets two layers over it (background + bottle). The bottle rises in
      once when the page opens, then grows a little toward the viewer while the customer scrolls (cap fixed at the edge of «MEN COLLECTION»).
   3) (v2) Cards (home, collections, search, «إصدارات تانية»): a small bottle layer sits exactly on the card's bottle and
      pops forward once when the card comes on screen (scale from the cap down, stays a little forward with a shadow);
      pressing the card lifts it more under the finger.
   Small layer `s` (180 px) for cards and the fly; the big one only on the product page.
   Off under prefers-reduced-motion (pictures stay as they are). Data: one entry per product, keyed by its thumb file id. */
(function () {
  if (window.__zBfx) return; window.__zBfx = 1;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var C2 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@73a73a2ee32d1a5f3e2f4869f51c84eac54189ad/bottles/';
  var C17332ec = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@17332ecd2b44e336ab971f43f01edfcce5d96f79/bottles/';
  var B = {
    "scandalgoldhigh": { id: '1796507066975372193', b: C17332ec + 'scandalgoldhigh-bottle.webp', bg: C17332ec + 'scandalgoldhigh-bg.webp', s: C17332ec + 'scandalgoldhigh-bottle-s.webp', x: 309 / 1080, y: 176 / 1080, w: 462 / 1080, h: 630 / 1080 },
    "Bellee": { id: '1796507080539770328', b: C17332ec + 'Bellee-bottle.webp', bg: C17332ec + 'Bellee-bg.webp', s: C17332ec + 'Bellee-bottle-s.webp', x: 240 / 1080, y: 376 / 1080, w: 600 / 1080, h: 430 / 1080 },
    "0BlackOpium": { id: '1796507094278565939', b: C17332ec + '0BlackOpium-bottle.webp', bg: C17332ec + '0BlackOpium-bg.webp', s: C17332ec + '0BlackOpium-bottle-s.webp', x: 374 / 1080, y: 306 / 1080, w: 332 / 1080, h: 500 / 1080 },
    "Scandal": { id: '1796507109002353366', b: C17332ec + 'Scandal-bottle.webp', bg: C17332ec + 'Scandal-bg.webp', s: C17332ec + 'Scandal-bottle-s.webp', x: 240 / 1080, y: 178 / 1080, w: 600 / 1080, h: 628 / 1080 },
    "noirex": { id: '1796507123190508407', b: C17332ec + 'noirex-bottle.webp', bg: C17332ec + 'noirex-bg.webp', s: C17332ec + 'noirex-bottle-s.webp', x: 240 / 1080, y: 233 / 1080, w: 600 / 1080, h: 573 / 1080 },
    "Sea": { id: '1796507136963688090', b: C17332ec + 'Sea-bottle.webp', bg: C17332ec + 'Sea-bg.webp', s: C17332ec + 'Sea-bottle-s.webp', x: 240 / 1080, y: 318 / 1080, w: 600 / 1080, h: 488 / 1080 },
    "bacca": { id: '1796507150689286197', b: C17332ec + 'bacca-bottle.webp', bg: C17332ec + 'bacca-bg.webp', s: C17332ec + 'bacca-bottle-s.webp', x: 240 / 1080, y: 192 / 1080, w: 600 / 1080, h: 614 / 1080 },
    "212gold": { id: '1796507164307296827', b: C17332ec + '212gold-bottle.webp', bg: C17332ec + '212gold-bg.webp', s: C17332ec + '212gold-bottle-s.webp', x: 279 / 1080, y: 176 / 1080, w: 523 / 1080, h: 630 / 1080 },
    "montleg": { id: '1796507178382901315', b: C17332ec + 'montleg-bottle.webp', bg: C17332ec + 'montleg-bg.webp', s: C17332ec + 'montleg-bottle-s.webp', x: 240 / 1080, y: 359 / 1080, w: 600 / 1080, h: 447 / 1080 },
    "scandalmen": { id: '1796507192382096634', b: C17332ec + 'scandalmen-bottle.webp', bg: C17332ec + 'scandalmen-bg.webp', s: C17332ec + 'scandalmen-bottle-s.webp', x: 240 / 1080, y: 222 / 1080, w: 600 / 1080, h: 584 / 1080 },
    "Royal": { id: '1796507208246084314', b: C17332ec + 'Royal-bottle.webp', bg: C17332ec + 'Royal-bg.webp', s: C17332ec + 'Royal-bottle-s.webp', x: 240 / 1080, y: 326 / 1080, w: 600 / 1080, h: 480 / 1080 },
    "youLeather": { id: '1796507221760615462', b: C17332ec + 'youLeather-bottle.webp', bg: C17332ec + 'youLeather-bg.webp', s: C17332ec + 'youLeather-bottle-s.webp', x: 240 / 1080, y: 305 / 1080, w: 600 / 1080, h: 501 / 1080 },
    "Collector": { id: '1796507235277237151', b: C17332ec + 'Collector-bottle.webp', bg: C17332ec + 'Collector-bg.webp', s: C17332ec + 'Collector-bottle-s.webp', x: 263 / 1080, y: 176 / 1080, w: 554 / 1080, h: 630 / 1080 },
    "infra": { id: '1796507248796948741', b: C17332ec + 'infra-bottle.webp', bg: C17332ec + 'infra-bg.webp', s: C17332ec + 'infra-bottle-s.webp', x: 258 / 1080, y: 176 / 1080, w: 565 / 1080, h: 630 / 1080 },
    "ScandalLeParfum": { id: '1796507262292535192', b: C17332ec + 'ScandalLeParfum-bottle.webp', bg: C17332ec + 'ScandalLeParfum-bg.webp', s: C17332ec + 'ScandalLeParfum-bottle-s.webp', x: 306 / 1080, y: 176 / 1080, w: 469 / 1080, h: 630 / 1080 },
    "MYSLF": { id: '1796507276073818260', b: C17332ec + 'MYSLF-bottle.webp', bg: C17332ec + 'MYSLF-bg.webp', s: C17332ec + 'MYSLF-bottle-s.webp', x: 350 / 1080, y: 176 / 1080, w: 380 / 1080, h: 630 / 1080 },
    "sauvagehigh": { id: '1796507292049488836', b: C17332ec + 'sauvagehigh-bottle.webp', bg: C17332ec + 'sauvagehigh-bg.webp', s: C17332ec + 'sauvagehigh-bottle-s.webp', x: 240 / 1080, y: 241 / 1080, w: 600 / 1080, h: 565 / 1080 },
    "bleuchanel": { id: '1796507305585114228', b: C17332ec + 'bleuchanel-bottle.webp', bg: C17332ec + 'bleuchanel-bg.webp', s: C17332ec + 'bleuchanel-bottle-s.webp', x: 240 / 1080, y: 307 / 1080, w: 600 / 1080, h: 499 / 1080 },
    "Orchid": { id: '1796505910628650657', b: C2 + 'Orchid-bottle.webp', bg: C2 + 'Orchid-bg.webp', s: C2 + 'Orchid-bottle-s.webp', x: 240 / 1080, y: 257 / 1080, w: 600 / 1080, h: 549 / 1080 },
    "xslex": { id: '1796505924155118148', b: C2 + 'xslex-bottle.webp', bg: C2 + 'xslex-bg.webp', s: C2 + 'xslex-bottle-s.webp', x: 271 / 1080, y: 176 / 1080, w: 538 / 1080, h: 630 / 1080 },
    "you": { id: '1796505937609594964', b: C2 + 'you-bottle.webp', bg: C2 + 'you-bg.webp', s: C2 + 'you-bottle-s.webp', x: 240 / 1080, y: 315 / 1080, w: 600 / 1080, h: 491 / 1080 },
    "Bloom": { id: '1796505951417425182', b: C2 + 'Bloom-bottle.webp', bg: C2 + 'Bloom-bg.webp', s: C2 + 'Bloom-bottle-s.webp', x: 240 / 1080, y: 247 / 1080, w: 600 / 1080, h: 559 / 1080 },
    "Manifesto": { id: '1796505965023951545', b: C2 + 'Manifesto-bottle.webp', bg: C2 + 'Manifesto-bg.webp', s: C2 + 'Manifesto-bottle-s.webp', x: 355 / 1080, y: 176 / 1080, w: 370 / 1080, h: 630 / 1080 },
    "Because": { id: '1796505980040250604', b: C2 + 'Because-bottle.webp', bg: C2 + 'Because-bg.webp', s: C2 + 'Because-bottle-s.webp', x: 240 / 1080, y: 355 / 1080, w: 600 / 1080, h: 451 / 1080 },
    "GoldenOud": { id: '1796505994349123873', b: C2 + 'GoldenOud-bottle.webp', bg: C2 + 'GoldenOud-bg.webp', s: C2 + 'GoldenOud-bottle-s.webp', x: 252 / 1080, y: 176 / 1080, w: 577 / 1080, h: 630 / 1080 },
    "Gorgeous": { id: '1796506007987981011', b: C2 + 'Gorgeous-bottle.webp', bg: C2 + 'Gorgeous-bg.webp', s: C2 + 'Gorgeous-bottle-s.webp', x: 278 / 1080, y: 176 / 1080, w: 524 / 1080, h: 630 / 1080 },
    "afgano": { id: '1796506021563827635', b: C2 + 'afgano-bottle.webp', bg: C2 + 'afgano-bg.webp', s: C2 + 'afgano-bottle-s.webp', x: 249 / 1080, y: 176 / 1080, w: 582 / 1080, h: 630 / 1080 },
    "lemaleleparfum": { id: '1796506035145308268', b: C2 + 'lemaleleparfum-bottle.webp', bg: C2 + 'lemaleleparfum-bg.webp', s: C2 + 'lemaleleparfum-bottle-s.webp', x: 277 / 1080, y: 176 / 1080, w: 526 / 1080, h: 630 / 1080 },
    hugscent: { id: '1796502651731427047', b: 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@4155db1169cdc82425f1586e79d8422bffead294/bottles/hugscent-bottle.webp', bg: 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@4155db1169cdc82425f1586e79d8422bffead294/bottles/hugscent-bg.webp', s: 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@60e4973c6eb323ae6f559cbbacc000cca42111e4/bottles/hugscent-bottle-s.webp', x: 341 / 1080, y: 171 / 1080, w: 399 / 1080, h: 635 / 1080 } };
  function byId(src) { for (var k in B) if (src && src.indexOf(B[k].id) > -1) return B[k]; return null; }
  var css = document.createElement('style'); css.id = 'zbf-css';
  css.textContent =
    '.zbf-wrap{position:absolute;pointer-events:none;overflow:hidden;z-index:1}' +
    '.zbf-wrap>img{position:absolute;display:block;max-width:none}' +
    '.zbf-p{position:absolute;will-change:transform;transform-origin:50% 0}' +
    '.zbf-p>img{width:100%;height:100%;display:block;transform-origin:50% 0}' +
    '.zbf-in{animation:zbfIn 1s cubic-bezier(.2,.8,.3,1) 1}' +
    '@keyframes zbfIn{0%{transform:scale(.92)}60%{transform:scale(1.025)}100%{transform:none}}' +
    '.zbf-c{position:absolute;pointer-events:none;z-index:2;opacity:0;transform-origin:50% 0;transition:transform .18s ease-out,filter .25s;max-width:none}' +
    '.zbf-c.zbf-pop,.zbf-c.zbf-up{opacity:1}' +
    '.zbf-c.zbf-up{transform:scale(1.03);filter:drop-shadow(0 5px 5px rgba(0,0,0,.45))}' +
    '.zbf-c.zbf-pop{animation:zbfPop .75s cubic-bezier(.2,.8,.3,1) 1;filter:drop-shadow(0 5px 5px rgba(0,0,0,.45))}' +
    '@keyframes zbfPop{0%{transform:scale(1)}55%{transform:scale(1.07)}100%{transform:scale(1.03)}}' +
    '.zbf-c.zbf-press{transform:scale(1.07)!important;filter:drop-shadow(0 9px 8px rgba(0,0,0,.5))}' +
    'img.zcm-fly.zbf-fly{object-fit:contain!important;border-radius:0!important;box-shadow:none!important;background:none!important;filter:drop-shadow(0 10px 10px rgba(0,0,0,.35))}';
  document.head.appendChild(css);

  // 1) the flying picture = the bottle alone
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      [].forEach.call(m.addedNodes, function (n) {
        if (n.tagName !== 'IMG' || !n.classList.contains('zcm-fly')) return;
        var d = byId(n.src); if (d) { n.src = d.s || d.b; n.classList.add('zbf-fly'); }
      });
    });
  }).observe(document.body, { childList: true });

  // 3) cards: a small bottle layer pops forward once when the card is seen; pressing lifts it more
  var io = !RM && 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; io.unobserve(e.target); var c = e.target;
      setTimeout(function () { c.classList.add('zbf-pop'); }, 450);   // after the theme's own picture fade
    });
  }, { threshold: .6 }) : null;
  document.addEventListener('animationend', function (e) { var c = e.target; if (c.classList && c.classList.contains('zbf-pop')) { c.classList.remove('zbf-pop'); c.classList.add('zbf-up'); } });
  function cards() {
    [].forEach.call(document.querySelectorAll('img'), function (i) {
      if (i.dataset.zbfc || i.classList.contains('zbf-c') || i.offsetWidth < 60 || i.closest('.p_gallery_container,[data-cart],#zop,.zbf-wrap,#zcap-st,.zcm-fly')) return;
      var d = byId(i.currentSrc || i.src); if (!d || !i.complete) return;
      i.dataset.zbfc = '1';
      var par = i.parentElement; if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      var c = new Image(); c.alt = ''; c.className = 'zbf-c'; c.src = d.s;
      c.decode().then(function () {
        var W = i.offsetWidth, H = i.offsetHeight;
        c.style.left = i.offsetLeft + d.x * W + 'px'; c.style.top = i.offsetTop + d.y * H + 'px'; c.style.width = d.w * W + 'px'; c.style.height = d.h * H + 'px';
        par.appendChild(c); i._zbfc = c;
        if (io) io.observe(c); else c.classList.add('zbf-up');
      }, function () { });
    });
  }
  function press(e) {
    var a = e.target.closest && e.target.closest('a,.home_grid_section_card'); var c = a && a.querySelector('.zbf-c'); if (!c || RM) return;
    c.classList.add('zbf-press'); setTimeout(function () { c.classList.remove('zbf-press'); }, 450);
  }
  document.addEventListener('pointerdown', press, true);
  addEventListener('resize', function () { [].forEach.call(document.querySelectorAll('img[data-zbfc]'), function (i) { var c = i._zbfc, d = byId(i.currentSrc || i.src); if (!c || !d) return; var W = i.offsetWidth, H = i.offsetHeight; c.style.left = i.offsetLeft + d.x * W + 'px'; c.style.top = i.offsetTop + d.y * H + 'px'; c.style.width = d.w * W + 'px'; c.style.height = d.h * H + 'px'; }); });
  setInterval(function () { try { if (!RM) cards(); } catch (e) { } }, 400);

  // 2) depth on the main product picture
  if (RM) return;
  var cur = null, loading = null;
  function slug() { var m = location.pathname.match(/^\/products\/([^\/?#]+)/); return m ? decodeURIComponent(m[1]) : null; }
  function build() {
    if (cur && (!cur.img.isConnected || cur.slug !== slug())) { cur.wrap.remove(); cur = null; }
    if (cur) { place(); return; }
    var img = [].find.call(document.querySelectorAll('.p_gallery_container img'), function (i) { return byId(i.currentSrc || i.src) && i.offsetWidth > 100; });
    if (!img || !img.complete) return;
    var d = byId(img.currentSrc || img.src), par = img.parentElement, s0 = slug();
    if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
    if (loading === img) return; loading = img;
    var wrap = document.createElement('div'); wrap.className = 'zbf-wrap'; wrap.dataset.v = '2';
    var bg = new Image(); bg.alt = ''; bg.src = d.bg;
    var p = document.createElement('div'); p.className = 'zbf-p';
    var bt = new Image(); bt.alt = ''; bt.src = d.b;
    /* only once both layers are decoded, so the picture never flickers and the entrance is really seen */
    Promise.all([bg.decode(), bt.decode()]).then(function () {
      loading = null;
      if (!img.isConnected || slug() !== s0 || cur) return;
      p.appendChild(bt); wrap.appendChild(bg); wrap.appendChild(p); par.appendChild(wrap);
      cur = { img: img, wrap: wrap, bg: bg, p: p, bt: bt, d: d, slug: s0, p0: null };
      place();
      var r = img.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) bt.classList.add('zbf-in');
    }, function () { loading = null; });
  }
  function place() {
    var c = cur, i = c.img, W = i.offsetWidth, H = i.offsetHeight;
    c.wrap.style.left = i.offsetLeft + 'px'; c.wrap.style.top = i.offsetTop + 'px'; c.wrap.style.width = W + 'px'; c.wrap.style.height = H + 'px';
    c.bg.style.width = W + 'px'; c.bg.style.height = H + 'px'; c.bg.style.left = '0'; c.bg.style.top = '0';
    c.p.style.left = c.d.x * W + 'px'; c.p.style.top = c.d.y * H + 'px'; c.p.style.width = c.d.w * W + 'px'; c.p.style.height = c.d.h * H + 'px';
    move();
  }
  function move() {
    if (!cur) return;
    var r = cur.img.getBoundingClientRect(); if (!r.height) return;
    var q = (innerHeight / 2 - (r.top + r.height / 2)) / innerHeight;   // grows while the customer scrolls down
    if (cur.p0 === null) cur.p0 = q;
    var k = Math.max(-1, Math.min(1, q - cur.p0));
    /* owner: the cap stays at the edge of «MEN COLLECTION», never over it: the bottle only grows down toward the viewer */
    cur.p.style.transform = 'scale(' + (1 + Math.max(0, k) * .035) + ')';
  }
  var tk = false;
  addEventListener('scroll', function () { if (tk) return; tk = true; requestAnimationFrame(function () { tk = false; move(); }); }, { passive: true });
  addEventListener('resize', function () { if (cur) place(); });
  setInterval(build, 400); build();
})();
