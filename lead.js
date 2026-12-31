/* Zella Store: a visitor who typed his phone on an order form and left. One beacon to our own worker (/lead), which may send ONE WhatsApp an hour later.
   Nothing is sent before a full valid phone, never for ?v=owner, and an order (/thanks?order_id=) cancels it. */
(function () {
  if (window.__zLead) return; window.__zLead = 1;
  var URL_ = 'https://zella-cost-sync.amrxvv.workers.dev/lead', KEY = 'zld', cur = null, idle = 0;
  var PG = { 'season-box': 'season', 'girls-box': 'girls', 'farha-box': 'farha', farha: 'farha', trio: 'trio', 'box-video': 'box1', 'box-video-2': 'box2' };
  function get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function own() { if (/[?&]v=(owner|tt9)\b/.test(location.search)) set(KEY + '-own', '1'); return get(KEY + '-own') === '1'; }
  function phone(v) {
    v = String(v || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/\D/g, '').replace(/^00/, '').replace(/^20(?=1)/, '0').replace(/^1(?=[0125]\d{8}$)/, '01');
    return /^01[0125]\d{8}$/.test(v) ? v : '';
  }
  function page() { if (location.pathname === '/checkout') return 'checkout'; var m = location.pathname.match(/^\/products\/([^\/]+)\/?$/); return m && PG[m[1]] || ''; }
  function q(s) { return document.querySelector(s); }
  function read() {
    var g = page(), land = document.getElementById('zbx'), ph, nm, it = '', t = 0;
    if (land) { ph = land.querySelector('#ph'); nm = land.querySelector('#nm'); g = PG[(location.pathname.match(/products\/([^\/]+)/) || [])[1]] || g; }
    else if (g === 'checkout') { ph = document.getElementById('shipping-tel') || q('[name=phone]'); nm = document.getElementById('shipping-name') || q('[name=full_name]'); }
    if (!g || !ph) return;
    var p = phone(ph.value); if (!p) return;
    if (land) {
      it = [].map.call(land.querySelectorAll('[aria-pressed="true"] img[alt]'), function (b) { return b.alt.trim(); }).filter(function (x, i, l) { return x && l.indexOf(x) === i; }).join(' + ');
      t = { season: 1000, girls: 1200, farha: 1000, box1: 999, box2: 999 }[g] || 0;
    }
    cur = { p: p, n: String(nm && nm.value || '').trim().slice(0, 40), pg: g, it: it.slice(0, 120), t: t, hp: '' };
    clearTimeout(idle); idle = setTimeout(send, 12e4);
  }
  function post(o) { var b = JSON.stringify(o); try { if (navigator.sendBeacon && navigator.sendBeacon(URL_, b)) return; } catch (e) {} try { fetch(URL_, { method: 'POST', body: b, keepalive: true, mode: 'no-cors' }); } catch (e) {} }
  function send() { if (!cur || own() || get(KEY) === cur.p || get(KEY + '-done')) return; set(KEY, cur.p); post(cur); }
  function done() {
    if (location.pathname !== '/thanks' || !/[?&]order_id=/.test(location.search)) return;
    if (get(KEY + '-done')) return; set(KEY + '-done', '1');
    clearTimeout(idle); cur = null; var p = get(KEY) || ''; if (p && !own()) post({ p: p, done: 1 });
  }
  own();
  document.addEventListener('input', function () { setTimeout(read, 0); }, true);
  document.addEventListener('change', function () { setTimeout(read, 0); }, true);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') send(); });
  addEventListener('pagehide', send);
  setInterval(done, 700);
})();
