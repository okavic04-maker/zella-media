/* Zella: /checkout, the second (or third) perfume suggested inside the «إجمالي طلبك» card, like the shop seller does (LIVE 2026-12-22, owner «انشر»; source preview/second-2026-12-22).
   Shows only with 1 or 2 offer pieces (price 750) and nothing else in the cart; never for boxes or a one-tap landing order.
   It takes the place of the «عرض المنتجات» line. The price on the button = what the total really goes up by. One tap adds, «تراجع» removes. */
(function(){
  if(window.__zSec)return;window.__zSec=1;
  var API='https://api.easy-orders.net/api/v1/',GR=[['eed6365c-4905-402f-8821-db78741bd33f','m'],['551a0087-fe26-4fcf-b4ac-8f4083704041','w']];
  function ev(n){try{window.clarity&&clarity('event',n)}catch(e){}}function tag(k,v){try{window.clarity&&clarity('set',k,v)}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function g(){try{return JSON.parse(localStorage.getItem('guest-id')).state||{}}catch(e){return{}}}
  function hdr(){var x=g();return{'Content-Type':'application/json',Accept:'application/json, text/plain, */*',currencyId:x.currencyId,'Currency-Id':x.currencyId}}
  function pr(p){return p.sale_price&&p.sale_price<p.price?p.sale_price:p.price}
  var lp,np,POP={borninroma:8,Althair:5,intensely:5,yysl:3,hugscent:3,asad:3,lemaleleparfum:2,sauvagehigh:2,layton:2,bleuchanel:2,Bellee:2,bacca:2,labelle1:2,ultramale:1,Libreedp:1,gucciguiltyedp:1,Pistachio:1,Mood:1,acq:1,RedTobacco:1,Reserve:1,noirex:1,Paradigme:1};
  function list(){return lp=lp||Promise.all(GR.map(function(q){return fetch(API+'products?limit=500&page=1&fields=id,name,slug,thumb,price,sale_price,hidden,quantity,track_stock,disable_orders_for_no_stock&category_id='+q[0]).then(function(r){return r.json()}).then(function(j){return(j.data||[]).map(function(p){p.x=q[1];return p})})})).then(function(a){var o={};a[0].concat(a[1]).forEach(function(p){if(p.hidden||pr(p)!==750)return;if(o[p.id]){if(o[p.id].x.indexOf(p.x)<0)o[p.id].x+=p.x}else o[p.id]=p});return o}).catch(function(){lp=null;return{}})}
  function notes(){var d=new Date().toISOString().slice(0,10);return np=np||fetch('https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@main/notes.json?d='+d).then(function(r){return r.json()}).catch(function(){return null})}
  function cart(){var x=g();return x.guestId?fetch(API+'cart-items/guest?guest_id='+x.guestId,{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){return Array.isArray(j)?j:j.data||[]}).catch(function(){return[]}):Promise.resolve([])}
  function ids(N,s){var v=N&&N.p[String(s).toLowerCase()],o=[];if(v)v.split(/[|,]/).forEach(function(i){if(i&&o.indexOf(i)<0)o.push(i)});return o}
  function pick(L,N,base,inC){
    var all=Object.keys(L).map(function(k){return L[k]}),df={},mine=[];base.forEach(function(b){ids(N,b.slug).forEach(function(i){if(mine.indexOf(i)<0)mine.push(i)})});
    all.forEach(function(p){ids(N,p.slug).forEach(function(i){df[i]=(df[i]||0)+1})});
    var fam=function(p){return p.name.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(function(w){return w.length>3&&!/parfum|toilette|intense|homme|femme|eau/.test(w)})},bf=[];base.forEach(function(b){bf=bf.concat(fam(b))});
    return all.filter(function(p){return !inC[p.id]&&!(p.disable_orders_for_no_stock&&p.quantity<=0)&&!/mini|ميني/i.test(p.name)&&p.x.split('').some(function(c){return base[0].x.indexOf(c)>-1})&&!fam(p).some(function(w){return bf.indexOf(w)>-1})})
      .map(function(p){var sh=ids(N,p.slug).filter(function(i){return mine.indexOf(i)>-1});return{p:p,sh:sh.sort(function(a,b){return df[a]-df[b]}),v:sh.reduce(function(t,i){return t+Math.log(all.length/df[i])},0)*(1+.12*(POP[p.slug]||0))}})
      .filter(function(q){return q.sh.length>1}).sort(function(a,b){return b.v-a.v}).slice(0,4)}
  var qc;function client(){if(qc)return qc;var r=document.getElementById('__next'),k=r&&Object.keys(r).filter(function(x){return x.indexOf('__reactContainer')===0})[0],f=k&&r[k];if(f&&f.stateNode&&f.stateNode.current)f=f.stateNode.current;var st=[f],n=0;while(st.length&&n++<6000){var x=st.pop();if(!x)continue;var m=x.memoizedProps;if(m&&m.client&&typeof m.client.invalidateQueries==='function')return qc=m.client;if(x.child)st.push(x.child);if(x.sibling)st.push(x.sibling)}}
  function css(){if(document.getElementById('zsec-c'))return;var s=document.createElement('style');s.id='zsec-c';s.textContent=
    '@media(max-width:1023px){html.zsec-on .zsm-d{display:none!important}}@media(min-width:1024px){#zsec{display:none!important}}'+
    '#zsec{order:1;display:flex;align-items:center;gap:10px;direction:rtl;font-family:Almarai,sans-serif;height:53px;margin:0;padding:6px 0 0;border-top:1px dashed #e2e8f0;box-sizing:border-box;text-align:right}'+
    '#zsec .p{position:relative;flex:0 0 44px;width:44px;height:44px;padding:0;border:0;background:#f6f1ea;border-radius:11px;overflow:visible}#zsec .p img{width:44px;height:44px;border-radius:11px;object-fit:contain;display:block;opacity:.97}#zsec .p img.f{object-fit:cover}'+
    '#zsec .p i{position:absolute;left:-6px;bottom:-4px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;color:#0f766e}#zsec .p svg{width:12px;height:12px}'+
    '#zsec .t{flex:1;min-width:0}#zsec .t b{display:block;font-size:13.5px;font-weight:800;color:#0f172a;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr;text-align:right}#zsec .t span{display:block;font-size:12px;line-height:1.45;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
    '#zsec .a{flex:none;height:44px;padding:0 12px;border:0;border-radius:13px;background:#f97316;color:#fff;font:800 13.5px Almarai,sans-serif;white-space:nowrap}#zsec .a:active{transform:scale(.97)}#zsec.w{opacity:.6;pointer-events:none}'+
    '#zsec.ok .t b{color:#0f766e}#zsec .u{flex:none;height:44px;padding:0 8px;border:0;background:none;color:#64748b;font:700 13px Almarai,sans-serif;text-decoration:underline;text-underline-offset:3px}'+
    '#zsec.n .p img,#zsec.n .t{animation:zsecIn .3s ease-out}@keyframes zsecIn{from{opacity:0;transform:translateX(-8px)}}@media(prefers-reduced-motion:reduce){#zsec *{animation:none!important}}';document.head.appendChild(s)}
  function saveForm(){var o={};[].forEach.call(document.querySelectorAll('[id^="shipping-"],textarea.zckf-ta'),function(e){if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)&&e.value)o[e.id||e.name||'zckf-ta']=e.value});try{sessionStorage.setItem('znudge-form',JSON.stringify(o))}catch(e){}}
  var BT='https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@main/bottles/',S=null,busy=0,seen=0;
  function card(){return document.querySelector('.checkout_mobile_bottom_summary')}
  function off(){S=null;var e=document.getElementById('zsec');if(e)e.remove();document.documentElement.classList.remove('zsec-on')}
  function draw(anim){
    var c=card();if(!c||!S)return;css();var e=document.getElementById('zsec');if(!e){e=document.createElement('div');e.id='zsec'}
    if(e.parentNode!==c)c.appendChild(e);document.documentElement.classList.add('zsec-on');
    var q=S.q[S.k%S.q.length],ns=q.sh.map(function(i){return(S.N.n[i]||'').replace(/^ال(?=\S+$)/,'')}).filter(function(t){return t&&t.length<9}).slice(0,2),nm=ns.length?ns.join(' و')+' زي اختيارك':'قريب من اختيارك';
    e.className=S.done?'ok':anim?'n':'';
    e.innerHTML='<button type="button" class="p" aria-label="اقترح برفيوم تاني"><img alt="" src="'+BT+encodeURIComponent(q.p.slug)+'-bottle-s.webp" onerror="this.onerror=null;this.className=&quot;f&quot;;this.src=&quot;'+esc(q.p.thumb)+'&quot;">'+(S.done?'':'<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.5-3.5L3 10M3 4v6h6M4 13a8 8 0 0 0 14.5 3.5L21 14M21 20v-6h-6"/></svg></i>')+'</button>'+
      '<div class="t"><b>'+esc(q.p.name.trim())+'</b><span>'+(S.done?'اتضاف لطلبك ✓':esc(nm))+'</span></div>'+
      (S.done?'<button type="button" class="u">تراجع</button>':'<button type="button" class="a">ضيفه بـ '+S.x+'</button>');
    var a=e.querySelector('.a'),u=e.querySelector('.u'),p=e.querySelector('.p');
    if(!S.done)p.onclick=e.querySelector('.t').onclick=function(){S.k++;ev('sec_swap');draw(1)};
    if(a)a.onclick=function(){if(busy)return;busy=1;e.classList.add('w');
      fetch(API+'cart-items/guest',{method:'POST',headers:hdr(),body:JSON.stringify({product_id:q.p.id,quantity:1,guest_id:g().guestId})}).then(function(r){if(!r.ok)throw 0;return cart()}).then(function(C){
        var row=C.filter(function(r){return r.product_id===q.p.id})[0];S.done=row&&row.id;S.key=key(C);busy=0;ev('sec_add');tag('sec_added',String(S.n+1));
        try{window.fbq&&fbq('track','AddToCart',{content_ids:[q.p.id],content_type:'product',value:S.x,currency:'EGP'})}catch(z){}try{window.ttq&&ttq.track('AddToCart',{content_id:q.p.id,value:S.x,currency:'EGP'})}catch(z){}
        var c2=client();if(c2)c2.invalidateQueries({queryKey:['cart-items']});draw()}).catch(function(){busy=0;e.classList.remove('w')})};
    if(u)u.onclick=function(){if(busy)return;busy=1;e.classList.add('w');ev('sec_undo');tag('sec_added','undo');fetch(API+'cart-items/'+S.done,{method:'PATCH',headers:hdr(),body:'{"quantity":0}'}).then(function(){saveForm();try{sessionStorage.setItem('zsec-no','1')}catch(z){}location.reload()}).catch(function(){busy=0;e.classList.remove('w')})};
  }
  function key(C){return C.map(function(r){return r.product_id+'x'+r.quantity}).sort().join()}
  function run(){
    try{if(sessionStorage.getItem('zsec-no')||sessionStorage.getItem('ztrio-go'))return off()}catch(e){}
    if(document.documentElement.classList.contains('zgo')||innerWidth>1023)return;
    Promise.all([cart(),list(),notes()]).then(function(r){
      var C=r[0].filter(function(x){return x.quantity>0}),L=r[1],N=r[2],k=key(C);if(S&&S.key===k)return draw();if(!N||!C.length)return off();
      var n=0,base=[],inC={},other=0;C.forEach(function(x){inC[x.product_id]=1;if(L[x.product_id]){n+=x.quantity;base.push(L[x.product_id])}else other=1});
      if(other||(n!==1&&n!==2))return off();var q=pick(L,N,base,inC);if(!q.length)return off();
      S={key:k,n:n,q:q,k:0,N:N,x:n===1?500:400};draw(1);if(!seen){seen=1;ev('sec_show_'+n);tag('sec_seen','yes')}
      q.slice(1).forEach(function(z){new Image().src=BT+encodeURIComponent(z.p.slug)+'-bottle-s.webp'})})}
  var last='';setInterval(function(){var ck=/^\/checkout/.test(location.pathname);if(!ck){if(last==='c')off();last='';return}var c=card();if(!c)return;if(last!=='c'){last='c';run()}else if(S&&!document.getElementById('zsec'))draw()},250);
})();
