/* Zella — bottle-fx (LIVE 2026-12-05, owner «انشر» after the Hug Scent preview; source of truth = code/bottle-fx.js).
   Uses the cut-out bottle of the pop-out picture (layer-bottle) and the same picture without the bottle (layer-bg).
   1) Fly-to-cart: cart-motion.js's flying square picture becomes the bottle alone with a soft shadow.
   2) Depth: on the product page the main picture gets two layers over it (background + bottle). The bottle rises in
      once when the page opens, then moves a little faster than the background while the customer scrolls.
   Off under prefers-reduced-motion (the picture stays as it is). Data: one entry per product, keyed by its thumb file id. */
(function () {
  if (window.__zBfx) return; window.__zBfx = 1;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var B = { hugscent: { id: '1796502651731427047', b: 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@4155db1169cdc82425f1586e79d8422bffead294/bottles/hugscent-bottle.webp', bg: 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@4155db1169cdc82425f1586e79d8422bffead294/bottles/hugscent-bg.webp', x: 341 / 1080, y: 171 / 1080, w: 399 / 1080, h: 635 / 1080 } };
  function byId(src) { for (var k in B) if (src && src.indexOf(B[k].id) > -1) return B[k]; return null; }
  var css = document.createElement('style'); css.id = 'zbf-css';
  css.textContent =
    '.zbf-wrap{position:absolute;pointer-events:none;overflow:hidden;z-index:1}' +
    '.zbf-wrap>img{position:absolute;display:block;max-width:none}' +
    '.zbf-p{position:absolute;will-change:transform}' +
    '.zbf-p>img{width:100%;height:100%;display:block}' +
    '.zbf-in{animation:zbfIn 1s cubic-bezier(.2,.8,.3,1) 1}' +
    '@keyframes zbfIn{0%{transform:translateY(6%) scale(.92)}60%{transform:translateY(-1.5%) scale(1.02)}100%{transform:none}}' +
    'img.zcm-fly.zbf-fly{object-fit:contain!important;border-radius:0!important;box-shadow:none!important;background:none!important;filter:drop-shadow(0 10px 10px rgba(0,0,0,.35))}';
  document.head.appendChild(css);

  // 1) the flying picture = the bottle alone
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      [].forEach.call(m.addedNodes, function (n) {
        if (n.tagName !== 'IMG' || !n.classList.contains('zcm-fly')) return;
        var d = byId(n.src); if (d) { n.src = d.b; n.classList.add('zbf-fly'); }
      });
    });
  }).observe(document.body, { childList: true });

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
    var wrap = document.createElement('div'); wrap.className = 'zbf-wrap';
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
    cur.p.style.transform = 'translateY(' + (-k * 7) + '%) scale(' + (1 + Math.max(0, k) * .05) + ')';
    cur.bg.style.transform = 'translateY(' + (k * 2) + '%)';
  }
  var tk = false;
  addEventListener('scroll', function () { if (tk) return; tk = true; requestAnimationFrame(function () { tk = false; move(); }); }, { passive: true });
  addEventListener('resize', function () { if (cur) place(); });
  setInterval(build, 400); build();
})();
