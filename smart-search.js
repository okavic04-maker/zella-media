/* Zella — smart search + alternatives for sold-out perfumes (2026-11-23).
   - Search: typo-tolerant + Arabic/Franco names ("سوفاج", "suvage", "sawaj" -> Sauvage), price/gender/mood words.
     Our own header dropdown replaces the theme's (results come out corrected, no "did you mean"); it stays open
     while scrolling (keyboard goes down), closes on a tap outside / a pick / page change. On /search?q= with no
     results (or an Arabic / filter query) the closest products are shown.
   - Clarity: search_empty / search_none (query tag), search_pick (result tapped in the dropdown).
   - Sold-out product page: "بدائل متاحة" box, 3 in-stock perfumes with the same badge and a close price.
   Catalog (all products + categories) is loaded only when needed and kept 6 h in localStorage. */
(function () {
  if (window.__zellaSmart) return;
  window.__zellaSmart = 1;

  var API = 'https://api.easy-orders.net/api/v1/products?join=categories&fields=id,slug,name,thumb,price,sale_price,quantity,track_stock,disable_orders_for_no_stock,hidden&limit=200&page=';
  var KEY = 'zss-cat-v8', TTL = 6 * 3600 * 1000;

  // ---------- badge (same rules as search-badge.js) ----------
  function badgeOf(cats) {
    var s = cats.join('|');
    if (/mini/i.test(s)) return 'MINI';
    var women = /women/i.test(s), men = /(^|\|)\s*men\b/i.test(s);
    if (men && women) return 'UNISEX';
    if (women) return 'WOMEN';
    if (men) return 'MEN';
    if (/original/i.test(s)) return 'ORIGINAL';
    return '';
  }

  // ---------- catalog ----------
  var catalog = null, catP = null;
  function getCatalog() {
    if (catalog) return Promise.resolve(catalog);
    if (catP) return catP;
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (c && Date.now() - c.t < TTL && c.d && c.d.length) { catalog = prep(c.d); return Promise.resolve(catalog); }
    } catch (e) {}
    var all = [];
    function page(n) {
      return fetch(API + n).then(function (r) { return r.json(); }).then(function (j) {
        var L = Array.isArray(j) ? j : (j && j.data) || [];
        all = all.concat(L);
        return L.length === 200 && n < 10 ? page(n + 1) : all;
      });
    }
    catP = page(1).then(function (list) {
      var seen = {}, d = [];
      list.forEach(function (p) {
        if (!p || p.hidden || seen[p.id] || /^farha(-box)?$/.test(p.slug)) return; // Farha box: by link only
        seen[p.id] = 1;
        // index 5 = 1 if it can be ordered. Same rule as the theme's "نفذ المخزون": orders blocked without stock and quantity 0
        // (the theme ignores track_stock).
        var ok = p.disable_orders_for_no_stock && +p.quantity <= 0 ? 0 : 1;
        d.push([p.name || '', p.slug, p.thumb || '', +p.price || 0, +p.sale_price || 0, ok,
          badgeOf((p.categories || []).map(function (c) { return c.name || ''; }))]);
      });
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
      catalog = prep(d);
      return catalog;
    }).catch(function () { catP = null; return []; });
    return catP;
  }
  function prep(d) {
    return d.map(function (r) {
      var o = { name: r[0].trim(), slug: r[1], thumb: r[2], price: r[4] > 0 ? r[4] : r[3], qty: r[5], badge: r[6] };
      o.n = norm(o.name);
      o.w = o.n.split(' ').filter(Boolean);
      // "1million" -> also "1" + "million"
      o.w.slice().forEach(function (w) { var m = w.match(/^(\d+)([a-z]{3,})$/); if (m) o.w.push(m[1], m[2]); });
      // "EDP" = "Eau de Parfum", "EDT" = "Eau de Toilette": each name also gets the other spelling
      function add(ws) { ws.forEach(function (b) { if (o.w.indexOf(b) < 0) o.w.push(b); }); }
      if (/\beau de parfum\b/.test(o.n)) add(['edp']); if (o.w.indexOf('edp') > -1) add(['eau', 'de', 'parfum']);
      if (/\beau de toilette\b/.test(o.n)) add(['edt']); if (o.w.indexOf('edt') > -1) add(['eau', 'de', 'toilette']);
      // famous lines carry their brand ("dior sauvage" finds "Sauvage Elixir")
      LINES.forEach(function (l) { if ((' ' + o.n + ' ').indexOf(' ' + l[0] + ' ') > -1) l[1].split(' ').forEach(function (b) { if (o.w.indexOf(b) < 0) o.w.push(b); }); });
      // bundles/offers have Arabic titles (sometimes starting with a quote or emoji)
      o.offer = (o.name.match(/[؀-ۿ]/g) || []).length > (o.name.match(/[A-Za-z]/g) || []).length;
      return o;
    });
  }

  // ---------- text ----------
  // Arabic -> Latin words customers type. Longest first when replacing.
  var AR = {
    'سوفاج': 'sauvage', 'سوفاچ': 'sauvage', 'ديور': 'dior', 'شانيل': 'chanel', 'شنيل': 'chanel', 'بلو': 'bleu', 'بلوو': 'bleu',
    'ايروس': 'eros', 'إيروس': 'eros', 'فرزاتشي': 'versace', 'فيرزاتشي': 'versace', 'فرساتشي': 'versace', 'فيرساتشي': 'versace',
    'ارماني': 'armani', 'أرماني': 'armani', 'كود': 'code', 'سترونجر': 'stronger', 'ستروجر': 'stronger', 'ويذ': 'with', 'يو': 'you',
    'ون مليون': '1million', 'وان مليون': '1million', 'مليون': 'million', 'انفكتوس': 'invictus', 'إنفكتوس': 'invictus', 'فانتوم': 'phantom',
    'باكو': 'paco', 'رابان': 'rabanne', 'توم فورد': 'tom ford', 'توم': 'tom', 'فورد': 'ford', 'عود': 'oud', 'بلاك': 'black',
    'جوتشي': 'gucci', 'جوشي': 'gucci', 'قوتشي': 'gucci', 'برادا': 'prada', 'ايف سان لوران': 'ysl', 'سان لوران': 'ysl', 'ليبر': 'libre',
    'جادور': 'jadore', 'ميس': 'miss', 'هوجو': 'hugo', 'بوس': 'boss', 'لاكوست': 'lacoste', 'لو مال': 'le male', 'لومال': 'le male',
    'جان بول': 'jean paul', 'جيفنشي': 'givenchy', 'جفنشي': 'givenchy', 'كارولينا': 'carolina', 'هيريرا': 'herrera', 'جود جيرل': 'good girl',
    'باكارات': 'baccarat', 'بكرات': 'baccarat', 'روج': 'rouge', 'ميني': 'mini', 'الكسير': 'elixir', 'إليكسير': 'elixir', 'اليكسير': 'elixir',
    'انتنس': 'intense', 'إنتنس': 'intense', 'انتنسلي': 'intensely', 'ازارو': 'azzaro', 'أزارو': 'azzaro', 'وانتد': 'wanted', 'مونت بلانك': 'montblanc',
    'مونتبلانك': 'montblanc', 'ليجند': 'legend', 'امواج': 'amouage', 'أمواج': 'amouage', 'كريد': 'creed', 'افنتوس': 'aventus', 'أفنتوس': 'aventus',
    'لطافة': 'lattafa', 'لطافه': 'lattafa', 'بديع العود': 'badee al oud', 'بديع': 'badee', 'ذا وان': 'the one', 'ذاوان': 'the one', 'ذا ون': 'the one', 'دا وان': 'the one', 'اومبريه': 'ombre', 'اومبري': 'ombre', 'امبريه': 'ombre', 'اومبرية': 'ombre', 'امبري': 'ombre', 'اسد': 'asad', 'خمرة': 'khamrah', 'خمره': 'khamrah',
    'دلشس': 'delicious', 'ديلشس': 'delicious', 'هاج': 'hug', 'سينت': 'scent', 'مانسيرا': 'mancera', 'توباكو': 'tobacco', 'توباكوا': 'tobacco',
    'فانيلا': 'vanilla', 'فانيليا': 'vanilla', 'بولجاري': 'bvlgari', 'بفلغاري': 'bvlgari', 'فالنتينو': 'valentino', 'بورن ان روما': 'born in roma',
    'كيليان': 'kilian', 'زيرجوف': 'xerjoff', 'اكسرجوف': 'xerjoff', 'اينيشيو': 'initio', 'جيرلان': 'guerlain', 'بويزن': 'poison', 'ألترا': 'ultra', 'الترا': 'ultra',
    'فيري': 'very', 'فيرى': 'very', 'سكسي': 'sexy', 'سكسى': 'sexy', 'بومب شيل': 'bombshell', 'بومبشيل': 'bombshell', 'فيكتوريا': 'victoria',
    'سيكريت': 'secret', 'سيكرت': 'secret', 'يارا': 'yara', 'ماي واي': 'my way', 'ميس ديور': 'miss dior', 'بربري': 'burberry', 'بيربري': 'burberry',
    'ديلان': 'dylan', 'الور': 'allure', 'ألور': 'allure', 'سبورت': 'sport', 'لايت بلو': 'light blue', 'دولتشي': 'dolce', 'جابانا': 'gabbana',
    'ذا ون': 'the one', 'دانهيل': 'dunhill', 'ديزاير': 'desire', 'مونتال': 'montale', 'نارسيسو': 'narciso', 'كايالي': 'kayali', 'فانتازيا': 'fantasy',
    'بلاك اوبيوم': 'black opium', 'اوبيوم': 'opium', 'سي': 'si', 'ايدول': 'idole', 'لانكوم': 'lancome', 'فيرساتشي ديلان': 'versace dylan', 'شيروتي': 'cerruti',
    // from empty searches (Clarity, 2026-11-25)
    'اروجيت': 'arrogate', 'أروجيت': 'arrogate', 'عساف': 'assaf', 'اماراتي': 'emirates', 'امارتي': 'emirates', 'اماراتيه': 'emirates',
    'امارات': 'emirates', 'دخون': 'dkhoon', 'افنان': 'afnan', 'انسينس': 'incense',
    // French / foreign names typed in Arabic (2026-11-25)
    'لوم': 'lhomme', 'ايديال': 'ideal', 'ايدال': 'ideal', 'لانوي': 'la nuit', 'لا نوي': 'la nuit', 'نوي': 'nuit',
    'انتردي': 'interdit', 'لانتردي': 'interdit', 'انترديت': 'interdit', 'انجلز شير': 'angels share', 'انجلز': 'angels',
    'اكس اس': 'xs', 'اكسيس': 'exces', 'اكسس': 'exces', 'اكسكلوسيف': 'exclusif', 'اكسكلوزيف': 'exclusif', 'شيري': 'cherie',
    'مارلي': 'marly', 'دي مارلي': 'de marly', 'دو مارلي': 'de marly', 'بارفان دو مارلي': 'parfums de marly',
    'بارفان دي مارلي': 'parfums de marly', 'بارفانز دي مارلي': 'parfums de marly', 'بارفيوم دي مارلي': 'parfums de marly', 'ليتون': 'layton', 'لايتون': 'layton', 'بيجاسوس': 'pegasus', 'هيرود': 'herod',
    'التير': 'althair', 'الثير': 'althair', 'سيدلي': 'sedley', 'كارلايل': 'carlisle', 'دونا': 'donna', 'اومو': 'uomo',
    'اكوا': 'acqua', 'اكوا دي جيو': 'acqua di gio', 'جيو': 'gio', 'بروفوندو': 'profondo', 'بروفومو': 'profumo',
    'سكاندال': 'scandal', 'لو بو': 'le beau', 'لا بيل': 'la belle', 'لابيل': 'la belle', 'اولمبيا': 'olympea', 'جنتلمان': 'gentleman', 'جنتل مان': 'gentleman',
    'ابراهيم القرشي': 'ibraheem alqurashi', 'القرشي': 'alqurashi', 'قرشي': 'alqurashi', 'تورينو': 'torino',
    'بيلي ايليش': 'billie eilish', 'بيلي': 'billie', 'ايليش': 'eilish', 'مرسيدس': 'mercedes', 'بنز': 'benz', 'واي': 'ysl y',
    'سوبريم': 'supreme', 'بوكيه': 'bouquet', 'اكسترايت': 'extrait', 'اكستريت': 'extrait', 'باكارا': 'baccarat',
    'تيرياق': 'teriaq', 'ترياق': 'teriaq', 'بلوم': 'bloom', 'جيلتي': 'guilty', 'جلتي': 'guilty', 'كوستا': 'costa',
    'ازورا': 'azzurra', 'ازوررا': 'azzurra', 'اوركيد': 'orchid', 'اوركد': 'orchid', 'مادموزيل': 'mademoiselle', 'كوكو': 'coco',
    'شانس': 'chance', 'بيور': 'pure', 'كينج': 'king', 'كينغ': 'king', 'ديفوشن': 'devotion', 'لايت': 'light', 'هيرو': 'hero',
    'اكسنتو': 'accento', 'الكسندريا': 'alexandria', 'اربا بورا': 'erba pura', 'نويت': 'nuit',
    // from empty searches (Clarity, weekly review 2026-12-05)
    'استرونجر': 'stronger', 'استرونج': 'stronger', 'فهرنهايت': 'fahrenheit', 'فهرنهيت': 'fahrenheit', 'فهرنهيات': 'fahrenheit',
    'لويس فيتون': 'louis vuitton', 'لوي فيتون': 'louis vuitton', 'لويس فويتون': 'louis vuitton', 'فيتون': 'vuitton',
    'ايماجينيشان': 'imagination', 'ايماجينشان': 'imagination', 'ايماجنيشن': 'imagination', 'ايماجينيشن': 'imagination', 'ايماجنيشان': 'imagination',
    'باسيفيك': 'pacific', 'باسفيك': 'pacific', 'باسيفي': 'pacific', 'بينك': 'pink', 'دايموند': 'diamond', 'دايمون': 'diamond',
    'خمر': 'khamrah', 'قصه': 'gissah', 'جيسه': 'gissah', 'لافيرن': 'laverne', 'لافيرين': 'laverne', 'بكرا': 'baccarat', 'بكارات': 'baccarat',
    'امير العرب': 'ameerat al arab', 'اميره العرب': 'ameerat al arab', 'امير': 'ameerat', 'اميره': 'ameerat',
    'ناين بي ام': '9pm', 'ناين اوت': '9pm night out', 'نايت اوت': 'night out', 'ناين': '9',
    // from empty searches (Clarity, weekly review 2026-12-12)
    'كيالي': 'kayali', 'بولغاري': 'bvlgari', 'بلغاري': 'bvlgari', 'بولقاري': 'bvlgari', 'فلانتينو': 'valentino', 'فالانتينو': 'valentino',
    'كارتير': 'cartier', 'كارتييه': 'cartier', 'كارتيه': 'cartier', 'سبايس بومب': 'spicebomb', 'سبايسبومب': 'spicebomb',
    'او دو تواليت': 'edt', 'او دي تواليت': 'edt', 'اودو تواليت': 'edt', 'اودي تواليت': 'edt', 'او دو توليت': 'edt', 'تواليت': 'edt', 'توليت': 'edt',
    'او دو بارفان': 'edp', 'او دي بارفان': 'edp', 'او دو برفان': 'edp', 'او دي برفان': 'edp', 'اودو بارفان': 'edp', 'او دو بارفيوم': 'edp', 'او دي بارفيوم': 'edp', 'او دو برفيوم': 'edp', 'او دي برفيوم': 'edp',
    'سترونج': 'stronger', 'ويز': 'with', 'سجنتشار': 'signature', 'سجنتشر': 'signature', 'سيجنتشر': 'signature', 'سيجنيتشر': 'signature', 'فريزاتشي': 'versace',
    // from empty searches (Clarity, weekly review 2026-12-19)
    'بيربيري': 'burberry', 'بيربيري هير': 'burberry her', 'بيربري هير': 'burberry her', 'بربري هير': 'burberry her',
    'دولتش': 'dolce', 'دولشي': 'dolce', 'امبريال': 'imperial', 'كايلا': 'kayali', 'كايالا': 'kayali', 'مارشيملو': 'marshmallow', 'مارشملو': 'marshmallow',
    'ميجامار': 'megamare', 'ميجاماري': 'megamare', 'ميجا ماري': 'megamare', 'ميجا مار': 'megamare', 'هيرش': 'hersh', 'لهب': 'lahab', 'ليتن': 'layton',
    // from empty searches (Clarity, weekly review 2027-01-02)
    'سفاج': 'sauvage', 'استرونجز': 'stronger', 'ستورنجر': 'stronger', 'ستورنج': 'stronger', 'ميجامير': 'megamare', 'نيشان': 'nishane', 'هيشفات': 'hacivat', 'هيشفان': 'hacivat', 'توبامو': 'tobacco', 'رويال': 'royal', 'بومب': 'bomb', 'لادور': 'lador', 'لادور بخور': 'lador bakhur', 'لافرن': 'laverne', 'مانسير': 'mancera', 'بيانكو': 'bianco', 'بيامكو': 'bianco', 'خمرع': 'khamrah', 'لو بارفان': 'le parfum', 'لو برفان': 'le parfum', 'ياارت': 'yara', 'هواس': 'hawas', 'حواس': 'hawas',
    'ديلينا': 'delina', 'بوتلد': 'bottled', 'جوب': 'joop', 'جووب': 'joop', 'كلوب دي نوي': 'club de nuit', 'كلوب دو نوي': 'club de nuit', 'كلوب دي نويت': 'club de nuit'
  };
  var AR_KEYS = Object.keys(AR).sort(function (a, b) { return b.length - a.length; });

  // Franco / phonetic spellings -> real word
  var LAT = {
    sawaj: 'sauvage', sawag: 'sauvage', sowag: 'sauvage', sovag: 'sauvage', sovage: 'sauvage', sofag: 'sauvage', sofage: 'sauvage', sauvaj: 'sauvage', suvaj: 'sauvage',
    shanel: 'chanel', shanil: 'chanel', kreed: 'creed', bakarat: 'baccarat', bacara: 'baccarat', bakara: 'baccarat',
    gucci: 'gucci', guchi: 'gucci', jucci: 'gucci', versachi: 'versace', fersace: 'versace', armany: 'armani', lataffa: 'lattafa', latafa: 'lattafa',
    khamra: 'khamrah', invektus: 'invictus', milion: 'million', millon: 'million', ysl: 'ysl', 'yves': 'ysl',
    azar: 'azzaro', azaro: 'azzaro', azzaro: 'azzaro', insence: 'incense', insense: 'incense', insenc: 'incense', dukhoon: 'dkhoon', dakhoon: 'dkhoon',
    // weekly review 2026-12-05
    suvag: 'sauvage', suvage: 'sauvage', sovaj: 'sauvage', tomford: 'tom ford', tomfor: 'tom ford', tomfo: 'tom ford',
    pual: 'paul', pacora: 'paco', pacorabanne: 'paco rabanne', lv: 'louis vuitton',
    // weekly review 2026-12-12
    dekhon: 'dkhoon', dekhoon: 'dkhoon', dokhon: 'dkhoon', arogat: 'arrogate', arogate: 'arrogate', arrogat: 'arrogate',
    gentell: 'gentleman', gentelll: 'gentleman', gentlman: 'gentleman', saint: 'ysl', laurent: 'ysl', loran: 'ysl', spicebom: 'spicebomb',
    // weekly review 2026-12-19
    bernery: 'burberry', givich: 'givenchy', givic: 'givenchy', dirlor: 'dior', yve: 'ysl', lanui: 'la nuit', lanuit: 'la nuit', belak: 'black', amberyal: 'imperial',
    // weekly review 2027-01-02
    sufag: 'sauvage', sufage: 'sauvage', blgar: 'bvlgari', blgari: 'bvlgari', demarl: 'de marly', demarly: 'de marly', lenuit: 'la nuit', lenui: 'la nuit', p9: '9pm', lataf: 'lattafa', eyve: 'ysl', eyves: 'ysl', yslle: 'ysl', scandalgan: 'scandal', ganbo: 'jean paul', ganbol: 'jean paul', ganebo: 'jean paul', ganebol: 'jean paul', ganeboul: 'jean paul', janepal: 'jean paul', janepale: 'jean paul', jeanpu: 'jean paul', jeanpuel: 'jean paul', '1milon': '1million', '1milion': '1million', '1millon': '1million'
  };

  // line word(s) -> brand word(s) added to that product's search words
  var LINES = [
    ['sauvage', 'dior'], ['jadore', 'dior'], ['fahrenheit', 'dior'], ['eros', 'versace'], ['dylan', 'versace'],
    ['invictus', 'paco rabanne'], ['1million', 'paco rabanne'], ['phantom', 'paco rabanne'], ['aventus', 'creed'],
    ['khamrah', 'lattafa'], ['asad', 'lattafa'], ['stronger', 'armani'], ['acqua', 'armani'], ['bleu', 'chanel'],
    ['coco mademoiselle', 'chanel'], ['coco noir', 'chanel'], ['chance', 'chanel'], ['tobacco vanille', 'tom ford'], ['oud wood', 'tom ford'], ['baccarat', 'mfk'],
    ['good girl', 'carolina herrera'], ['le male', 'jpg gaultier jean paul'], ['ultra male', 'jpg gaultier jean paul'], ['scandal', 'jpg gaultier jean paul'], ['le beau', 'jpg gaultier jean paul'],
    ['wanted', 'azzaro'], ['legend', 'montblanc'], ['explorer', 'montblanc'], ['libre', 'ysl'], ['black opium', 'ysl'], ['si', 'armani'],
    ['linterdit', 'givenchy'], ['gentleman', 'givenchy']
  ];

  // words that only describe the request
  // mood words -> words in perfume names (until we have the notes of every perfume)
  var MOODS = [
    [/^(فريش|منعش|صيفي|صيفى|للصيف|سبور|سبورت|fresh|summer|sport)$/, 'فريش', ['aqua', 'acqua', 'blue', 'bleu', 'sport', 'fresh', 'cool', 'water', 'light', 'ocean', 'marine', 'profondo', 'pacific', 'swim', 'ice']],
    [/^(سهره|سهرة|شتوي|شتوى|للشتا|تقيل|تقيله|ليلي|winter|night|evening)$/, 'للسهرة', ['oud', 'intense', 'elixir', 'night', 'noir', 'black', 'tobacco', 'absolu', 'extrait', 'leather', 'amber', 'smoke']],
    [/^(حلو|مسكر|سكري|سويت|sweet|vanilla)$/, 'حلو وفانيلا', ['vanilla', 'vanille', 'candy', 'sugar', 'sweet', 'honey', 'caramel', 'delicious']]
  ];
  var FILLER =/^(برفيوم|برفان|برفانات|برفيومات|عطر|عطور|ريحه|ريحة|perfume|perfumes|fragrance|اوريجينال|اصلي)$/;
  // ("male", "homme", "femme" are in perfume names, so they stay search words)
  var MEN_W = /^(رجالي|رجالى|رجال|للرجال|men|man|mens)$/, WOMEN_W = /^(حريمي|حريمى|حريم|نسائي|بناتي|للبنات|للستات|women|woman|ladies)$/;

  function norm(s) {
    s = String(s || '').toLowerCase();
    s = s.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s;
    // ٓ-ٕ: hamza/madda marks that NFD leaves behind ("إ" -> "ا" + "ٕ"), so "إيروس" matches "ايروس"
    s = s.replace(/[ً-ٕـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
    // punctuation (also Arabic ، ؟) -> space, so words can be matched whole
    s = s.replace(/['’`]/g, '').replace(/[^a-z0-9ء-ي٠-٩پچڤگ]+/g, ' ');
    // whole Arabic words only ("يو" must not change "برفيوم"); "ال" in front is allowed ("السوفاج")
    s = ' ' + s + ' ';
    AR_KEYS.forEach(function (k) {
      var kk = k.replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
      [' ' + kk + ' ', ' ال' + kk + ' '].forEach(function (pat) {
        while (s.indexOf(pat) > -1) s = s.replace(pat, ' ' + AR[k] + ' ');
      });
    });
    s = s.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s;
    s = s.replace(/['’`]/g, '').replace(/&/g, ' ').replace(/[^a-z0-9؀-ۿ]+/g, ' ');
    s = s.replace(/\bone\s+million\b|\b1\s+million\b/g, '1million');
    s = s.replace(/(^|\s)([ld])\s+([a-z]{3,})/g, '$1$2$3');   // French l'/d' typed with a space: "l homme" -> "lhomme" (like L'Homme)
    s = s.replace(/\b(\d{1,2})\s+(pm|am)\b/g, '$1$2').replace(/\bpm\s*(\d{1,2})\b/g, '$1pm');   // "9 pm", "pm9" -> "9pm"
    // "N°1", "n1", "no1", "number 1", "نمبر ون", "رقم 1" -> "no 1" (Chanel No 1 / No 5)
    s = s.replace(/(^|\s)(?:نمبر|رقم|ان|number|nr|no|n)\s*(\d{1,2}|one|ون|وان|five|فايف)(?=\s|$)/g, function (m, a, d) {
      return a + 'no ' + ({ one: 1, 'ون': 1, 'وان': 1, five: 5, 'فايف': 5 }[d] || d);
    });
    s = s.split(' ').map(function (w) { return LAT[w] || w; }).join(' ');
    return s.trim();
  }

  // Damerau-Levenshtein (optimal string alignment), stops early above max.
  function dist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var i, j, d = [];
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) {
      var rowMin = 1e9;
      for (j = 1; j <= b.length; j++) {
        var c = a[i - 1] === b[j - 1] ? 0 : 1;
        var v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, d[i - 2][j - 2] + 1);
        d[i][j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
    }
    return d[a.length][b.length];
  }

  // score of one query word against a product's words (0 = no match)
  function wordScore(q, words) {
    var best = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (w === q) return 1;
      if (q.length >= 2 && w.indexOf(q) === 0) { best = Math.max(best, 0.9); continue; }
      if (q.length >= 4 && w.indexOf(q) > 0) { best = Math.max(best, 0.7); continue; }
      var max = q.length >= 7 ? 2 : q.length >= 4 ? 1 : (q.length === 3 && w[0] === q[0] ? 1 : 0);   // "blu" ~ "bleu"
      if (!max) continue;
      // compare with the same-length start of the word too (typing not finished)
      var dd = Math.min(dist(q, w, max), w.length > q.length ? dist(q, w.slice(0, q.length), max) : 99);
      if (dd <= max) best = Math.max(best, dd === 1 ? 0.75 : 0.6);
    }
    return best;
  }

  // price / gender words: "تحت 800", "ارخص", "رجالي"
  function filters(raw) {
    var f = { max: 0, cheap: false, sex: '' };
    var t = String(raw).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
    var m = t.match(/(تحت|اقل من|أقل من|لحد|under|below|less than|max)\s*(\d{2,5})/i) || t.match(/(\d{2,5})\s*(جنيه|ج|egp|le)?\s*(او اقل|أو أقل|وأقل|واقل)/i);
    if (m) { f.max = +(m[2] && /^\d+$/.test(m[2]) ? m[2] : m[1]); t = t.replace(m[0], ' '); }
    if (/(ارخص|أرخص|رخيص|cheap)/i.test(t)) { f.cheap = true; t = t.replace(/(ارخص|أرخص|رخيص|cheapest|cheap)/ig, ' '); }
    var words = norm(t).split(' ').filter(function (w) {
      for (var i = 0; i < MOODS.length; i++) if (MOODS[i][0].test(w)) { f.mood = MOODS[i]; return false; }
      if (MEN_W.test(w)) { f.sex = f.sex ? 'any' : 'm'; return false; }
      if (WOMEN_W.test(w)) { f.sex = f.sex ? 'any' : 'w'; return false; }
      return !FILLER.test(w) && !/^\d{4,5}$/.test(w);   // a lone 4-5 digit number is a price; "212", "360" are names
    });
    f.words = words.filter(function (w) { return w.length > 1 || /\d/.test(w); });
    return f;
  }
  function passes(p, f) {
    if (f.max && p.price > f.max) return false;
    if (f.mood && !f.mood[2].some(function (k) { return p.w.indexOf(k) > -1; })) return false;
    if (f.sex === 'm' && !/MEN|UNISEX/.test(p.badge) || f.sex === 'm' && p.badge === 'WOMEN') return false;
    if (f.sex === 'w' && !/WOMEN|UNISEX/.test(p.badge)) return false;
    return true;
  }

  function search(list, raw, n) {
    var f = filters(raw), qw = f.words;
    // 2026-12-17: EDT / EDP («او دو تواليت») only help the order, they are never needed to match (Spicebomb has no EDT in its name)
    var CONC = /^(edt|edp)$/, cw = qw.filter(function (w) { return CONC.test(w); });
    if (cw.length && cw.length < qw.length) qw = qw.filter(function (w) { return !CONC.test(w); }); else cw = [];
    var onlyFilter = !qw.length && (f.max || f.cheap || f.sex || f.mood);
    if (!qw.length && !onlyFilter) return [];
    var out = [], best = 0;
    list.forEach(function (p) {
      if (p.offer || !passes(p, f)) return;
      if (onlyFilter) { if (p.qty > 0 && p.badge !== 'MINI') out.push([0, p]); return; }
      var s = 0, hit = 0;
      qw.forEach(function (w) { var v = wordScore(w, p.w); if (v) { hit++; s += v; } });
      if (!hit || hit < Math.ceil(qw.length / 2)) return;
      s = s / qw.length + (hit === qw.length ? 0.3 : 0) + (p.qty > 0 ? 0.08 : 0);   // available ones a bit higher
      if (qw.length > 1 && p.n.indexOf(qw.join(' ')) > -1) s += 0.4;   // the whole phrase as typed ("ysl y")
      if (cw.length && cw.some(function (w) { return p.w.indexOf(w) > -1; })) s += 0.2;
      out.push([s, p]);
    });
    if (onlyFilter || f.cheap) {
      out.sort(function (a, b) { return f.cheap || !f.max ? a[1].price - b[1].price : b[1].price - a[1].price; });   // "تحت 800": closest to 800 first
      if (!onlyFilter) { var t1 = Math.max.apply(null, out.map(function (x) { return x[0]; })); out = out.filter(function (x) { return x[0] >= t1 * 0.6; }); }
    } else {
      out.sort(function (a, b) { return b[0] - a[0] || a[1].name.length - b[1].name.length; });
      if (out.length) { var top = out[0][0]; out = out.filter(function (x) { return x[0] >= top * 0.6; }); }   // drop weak extras
      best = out.length ? out[0][0] : 0;
    }
    // owner 2026-11-26: full sizes first, minis after them (unless "mini" / "ميني" is typed)
    if (!qw.some(function (w) { return /^mini/.test(w); })) out = out.filter(function (x) { return x[1].badge !== 'MINI'; }).concat(out.filter(function (x) { return x[1].badge === 'MINI'; }));
    var res = out.slice(0, n || 6).map(function (x) { return x[1]; });
    // 2026-12-02 (owner «Scandal»: 3 men versions, only 1 showed): more results that hold every typed word in their name
    // and are as good as the best one are added, up to 12 («Scandal Pour Homme Intense» yes, «Sandalwood» no)
    if (n && best) out.slice(n).forEach(function (x) {
      var nm = ' ' + x[1].n + ' ';
      if (res.length < 12 && x[0] >= best - 0.1 && qw.every(function (w) { return nm.indexOf(w) > -1; })) res.push(x[1]);
    });
    if (!res.length && f.max && onlyFilter) {   // nothing available under that price: show the closest prices above it
      res = list.filter(function (p) { return !p.offer && p.qty > 0 && p.badge !== 'MINI' && p.price > f.max && passes(p, { sex: f.sex, mood: f.mood }); })
        .sort(function (a, b) { return a.price - b.price; }).slice(0, n || 6);
      res.relaxed = f.max;
    }
    return res;
  }
  function filterTitle(raw) {
    var f = filters(raw), parts = [];
    if (f.mood) parts.push(f.mood[1]);
    if (f.sex === 'm') parts.push('رجالي'); if (f.sex === 'w') parts.push('حريمي');
    if (f.max) parts.push('لحد ' + f.max + ' ج.م');
    if (f.cheap) parts.push('من الأرخص');
    return parts.join(' · ');
  }

  // the words of the best match that correspond to the query -> "قصدك: Sauvage Elixir؟"
  function correction(raw, top) {
    if (!top) return '';
    var qw = norm(raw).split(' ').filter(Boolean), pw = top.name.split(/\s+/), used = [];
    qw.forEach(function (q) {
      var best = null, bs = 0;
      pw.forEach(function (w) { var v = wordScore(q, [norm(w)]); if (v > bs) { bs = v; best = w; } });
      if (best && used.indexOf(best) < 0) used.push(best);
    });
    return used.join(' ') || top.name;
  }

  function clarity(ev, tag, val) {
    try { if (window.clarity) { window.clarity('event', ev); if (tag) window.clarity('set', tag, String(val).slice(0, 60)); } } catch (e) {}
  }

  // ---------- UI ----------
  var css = document.createElement('style');
  css.textContent =
    '#zss{direction:rtl;background:#fff;border-radius:12px;padding:10px 12px;font-family:inherit}' +
    '#zss .zss-fix{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px;color:#555;margin-bottom:6px}' +
    '#zss .zss-fix b{color:#111;text-decoration:underline;cursor:pointer;direction:ltr;unicode-bidi:isolate}' +
    '#zss .zss-t{font-size:12px;color:#888;margin:6px 0 2px}' +
    '#zss .zss-out{display:inline-block;font-size:11px;font-weight:700;color:#64748b;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:999px;padding:2px 9px;white-space:nowrap}' +
    '#zss a.zss-x .zsb-pic img{filter:grayscale(1);opacity:.55}#zss a.zss-x .zss-n{color:#64748b}' +
    '#zss .zss-g{display:flex;align-items:center;gap:10px;margin:12px 0 2px;font-size:12px;font-weight:800;color:#0f766e;direction:rtl}' +
    '#zss .zss-g:before,#zss .zss-g:after{content:"";flex:1;height:1px;background:#e2e8f0}' +
    '#zss .zss-g:first-child{margin-top:4px}#zss .zss-g + a.zss-r{border-top:0}' +
    '#zss a.zss-r{display:flex;align-items:center;gap:10px;direction:ltr;text-align:left;padding:8px 0;border-top:1px solid #f1f1f1;color:#111;text-decoration:none;font-size:13px}' +
    '#zss .zss-n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#zss .zss-p{flex:none;font-size:12px;color:#555;direction:rtl}' +
    '#zss .zss-w{display:block;margin-top:2px;font-size:11px;font-weight:700;color:#0f766e;direction:rtl;text-align:left;unicode-bidi:isolate;overflow:hidden;text-overflow:ellipsis}' +
    '#zss-page{margin:16px;box-shadow:0 1px 10px rgba(0,0,0,.08)}' +
    '#zalt{direction:rtl;margin:14px 0;padding:14px;border-radius:16px;background:#f0fdfa;border:1px solid #99f6e4}' +
    '#zalt .zalt-h{font-weight:700;font-size:15px;color:#134e4a}' +
    '#zalt .zalt-s{font-size:12px;color:#0f766e;margin:2px 0 10px}' +
    '#zalt .zalt-g{display:flex;gap:8px}' +
    '#zalt a{flex:1;min-width:0;text-decoration:none;color:#111;text-align:center;background:#fff;border-radius:12px;padding:6px 6px 8px}' +
    '#zalt .zalt-i{position:relative;margin-bottom:12px}' +
    '#zalt img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;display:block}' +
    '#zalt .zalt-i .zsb-b{bottom:-7px}' +
    '#zalt .zalt-n{font-size:11.5px;line-height:1.3;height:30px;overflow:hidden;direction:ltr}' +
    '#zalt .zalt-p{font-size:13px;font-weight:700;color:#f97316;margin-top:2px}' +
    '#zalt .zalt-l{margin-top:5px;font-size:11.5px;line-height:1.45;color:#0f766e;font-weight:700}#zalt .zalt-l span{color:#64748b;font-weight:600}';
  document.head.appendChild(css);

  function pill(b) { return b ? '<span class="zsb-b zsb-' + b + '">' + b + '</span>' : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { return p.price ? Math.round(p.price) + ' ج.م' : ''; }
  /* 2026-11-28 (owner): when results come from more than one collection, show them in sections with a thin titled divider,
     always in this order: Men, Women, both, Original, Mini, then the rest (bundles). Order inside a section stays by relevance. */
  var GROUPS = [['MEN', 'رجالي'], ['WOMEN', 'حريمي'], ['UNISEX', 'للجنسين'], ['ORIGINAL', 'أوريجينال'], ['MINI', 'ميني'], ['', 'عروض وباكدجات']];
  function gIndex(b) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][0] === (b || '')) return i; return GROUPS.length - 1; }
  // order inside a section (owner 2026-11-28): names holding the typed words in that order first («la belle» -> La Belle…),
  // then the close ones (La Vie Est Belle); in each of the two, available before sold out
  var PHRASE = '';
  function ordered(part) {
    var ex = function (p) { return !!PHRASE && (' ' + p.n + ' ').indexOf(' ' + PHRASE + ' ') > -1; };
    var pick = function (e, a) { return part.filter(function (p) { return ex(p) === e && !!p.qty === a; }); };
    return pick(true, true).concat(pick(true, false), pick(false, true), pick(false, false));
  }
  function rows(list) {
    var gs = {}; list.forEach(function (p) { gs[gIndex(p.badge)] = 1; });
    if (Object.keys(gs).length < 2) return rowsFlat(ordered(list));
    var out = '';
    GROUPS.forEach(function (g, i) {
      var part = ordered(list.filter(function (p) { return gIndex(p.badge) === i; }));
      if (part.length) out += '<div class="zss-g"><span>' + g[1] + '</span></div>' + rowsFlat(part);
    });
    return out;
  }
  /* sold out (owner 2026-11-28: no plain «خلص»): quiet grey pill + pale picture */
  var OUT = 'نفد المخزون', WHY = {};
  function rowsFlat(list) {
    return list.map(function (p) {
      return '<a class="zss-r' + (p.qty ? '' : ' zss-x') + '" href="/products/' + encodeURIComponent(p.slug) + '"><span class="zsb-pic"><img alt="" src="' + esc(p.thumb) + '">' +
        pill(p.badge) + '</span><span class="zss-n">' + esc(p.name) + (WHY[p.slug] ? '<span class="zss-w">' + esc(WHY[p.slug]) + '</span>' : '') + '</span><span class="zss-p">' +
        (p.qty ? price(p) : '<span class="zss-out">' + OUT + '</span>') + '</span></a>';
    }).join('');
  }

  function isAr(s) { return /[؀-ۿ]/.test(s); }

  // text above the results (no "did you mean": results simply come out corrected)
  function panelHTML(raw, list) {
    PHRASE = list.scent || list.missing ? '' : filters(raw).words.join(' ');
    WHY = list.why || {};
    var ft = filterTitle(raw);
    if (list.head) return '<div class="zss-t" dir="rtl" style="text-align:right">' + esc(list.head) + '</div>' + rows(list);
    if (list.relaxed) return '<div class="zss-t">مفيش برفيومز متاحة لحد ' + list.relaxed + ' ج.م حالياً، ودي أقرب أسعار 👇</div>' + rows(list);
    return (ft ? '<div class="zss-t">برفيومز ' + ft + ' 👇</div>' : '') + rows(list);
  }
  // words for "عرض جميع النتائج": what was typed, or the corrected words when nothing matches it exactly
  function allQuery(raw, list) {
    var f = filters(raw), q = f.words.join(' ');
    if (!list.length || !q || filterTitle(raw) || list.head) return raw;
    var exact = list.some(function (p) { return p.n.indexOf(q) > -1; });
    return exact && !isAr(raw) ? raw : correction(q, list[0]) || raw;
  }


  // ---------- 2026-12-02 (owner): search by scent, perfumes we don't stock, gift words ----------
  // nz(): plain spelling for these word lists (lowercase, Arabic letters unified, «ال/بال/وال» dropped, digits western)
  function nz(s) {
    s = String(s || '').toLowerCase();
    s = s.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s;
    s = s.replace(/[ً-ٕـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
      .replace(/[^a-z0-9؀-ۿ]+/g, ' ');
    return ' ' + s.split(' ').filter(Boolean).map(function (w) { return w.length > 4 ? w.replace(/^(?:وبال|بال|وال|فال|ال)/, '') : w; }).join(' ') + ' ';
  }
  // scent words -> note ids of notes.json (Fragrantica ids). [words, label, ids, weight of a heavy note against "fresh"]
  var SCENTS = [
    ['فانيليا|فانيلا|فانيلي|فانليا|فنليا|فانلا|vanilla|vanille', 'فانيليا', [74]],
    ['عود|oud|agarwood', 'عود', [114, 697, 760, 777]],
    ['مسك|misk|musk', 'مسك', [4, 25]],
    ['عنبر|امبر|amber|ambergris', 'عنبر', [54, 524, 691, 562, 563, 1457]],
    ['ورد|ورده|روز|rose|roses', 'ورد', [105, 1340, 872]],
    ['ياسمين|jasmine', 'ياسمين', [14, 738, 772]],
    ['لافندر|لافندير|خزامي|lavender', 'لافندر', [1]],
    ['قهوه|كوفي|كافيه|كابتشينو|coffee|cafe', 'قهوة', [139, 246]],
    ['شوكولاته|شيكولاته|شوكلت|كاكاو|chocolate|cacao|cocoa', 'شوكولاتة', [135, 136]],
    ['تبغ|توباكو|دخان|tobacco|smoke|smoky', 'تبغ', [96, 735, 346]],
    ['بخور|لبان|incense|bakhoor|bukhoor', 'بخور', [68, 95, 98]],
    ['جلد|جلود|ليذر|ليزر|leather', 'جلد', [156, 196, 1211, 766]],
    ['خشبي|خشب|اخشاب|وودي|woody|wood|woods', 'خشبي', [41, 33, 315, 2, 36, 343, 348, 691, 39, 31, 43, 266, 1595, 1437, 503], 0, 'بنوتات خشبية'],
    ['بحري|بحريه|اكوا|اكواتيك|aquatic|marine|ocean', 'بحري', [324, 370, 409, 423], 0, 'بنوتات بحرية'],
    ['حمضيات|حمضي|ليمون|برتقال|سيتروس|citrus|lemon|orange', 'حمضيات', [77, 76, 78, 80, 82, 83, 313, 85, 286, 788, 1904, 79, 75], 0, 'فيها حمضيات'],
    ['فريش|منعش|منعشه|صيفي|للصيف|سبور|سبورت|سبورتي|fresh|summer|sport|sporty|صباحي|صباحيه|للصباح|نهاري|morning', 'فريش ومنعش', [77, 76, 78, 80, 82, 83, 313, 324, 370, 409, 160, 318, 106, 126, 1176, 85, 788, 423, 17, 3], 1, 'فريش ومنعشة'],
    ['سهره|للسهره|شتوي|شتا|شتاء|للشتا|للشتاء|تقيل|تقيله|ليلي|winter|night|evening', 'للسهرة والشتا', [114, 54, 96, 156, 68, 55, 74, 73, 65, 15, 69, 34], 0, 'للسهرة والشتا'],
    ['حلو|مسكر|سكري|سكر|سويت|جورماند|sweet|gourmand', 'حلو', [74, 183, 200, 181, 236, 237, 198, 1051, 434, 1606, 521, 454, 1285, 73, 135, 139], 0, 'بنوتات حلوة'],
    ['زهري|زهور|ورود|فلورال|floral|flowers|flower', 'زهري', [14, 105, 16, 11, 155, 154, 19, 109, 24, 166, 94, 323, 314, 147, 157, 151, 1340, 10], 0, 'بنوتات زهرية'],
    ['حار|توابل|بهارات|سبايسي|spicy|spice|spices', 'توابل', [65, 63, 91, 158, 55, 62, 59, 61, 321, 213, 1070, 1598], 0, 'فيها توابل'],
    ['فواكه|فاكهه|فاكهي|فروتي|fruity|fruit|fruits', 'فواكه', [132, 182, 146, 170, 117, 174, 169, 184, 261, 175, 194, 320, 319, 726, 179, 193, 161, 171, 176, 297], 0, 'فيها فواكه'],
    ['شرقي|اورينتال|oriental', 'شرقي', [54, 114, 68, 55, 65, 15, 69, 483], 0, 'بطابع شرقي'],
    ['بيبي بودر|baby powder|بودري|بودره|سوسن|ايريس|iris|powdery', 'بودري', [11, 101, 116], 0, 'بنوتات بودري'],
    ['عسل|honey', 'عسل', [181, 53]],
    ['كراميل|caramel', 'كراميل', [183, 1606, 434]],
    ['كرز|cherry', 'كرز', [176, 297, 298]],
    ['تفاح|apple', 'تفاح', [146, 144, 285, 1813]],
    ['جوز هند|coconut', 'جوز الهند', [138, 1098]],
    ['زعفران|saffron', 'زعفران', [55]],
    ['قرفه|cinnamon', 'قرفة', [65, 868]],
    ['نعناع|منت|mint', 'نعناع', [160]],
    ['اناناس|pineapple', 'أناناس', [170]],
    ['زنجبيل|جنزبيل|ginger', 'زنجبيل', [62, 739]],
    ['هيل|حبهان|cardamom', 'هيل', [63]],
    ['باتشولي|patchouli', 'باتشولي', [34]],
    ['تونكا|tonka', 'تونكا', [73]]
  ].map(function (g) { return { re: new RegExp(' (?:و|ب|وب)?(?:' + g[0] + ') ', 'g'), w: g[0], label: g[1], ids: g[2], fresh: !!g[3], ph: g[4] || 'فيها ' + g[1] }; });
  var HEAVY = [114, 156, 96, 68, 95, 735];
  // words around a scent word that mean nothing for the search («عايز برفيوم فيه ريحة فانيليا»)
  var GLUE = / (?:فيه|فيها|في|ب|و|او|ريحه|ريحته|ريحتها|بريحه|نوتات|نوته|مكونات|زي|عايز|عاوز|حاجه|برفيوم|برفان|برفانات|برفيومات|عطر|عطور|perfume|perfumes|fragrance|with|and|or|notes|note|smell|scent|of|اللي|ليه|يكون|يبقي|كده|نوع|حلوه|جامد|جامده|قوي|قويه|ثابت) /g;
  var PRICE = / (?:تحت|اقل|من|لحد|under|below|less|than|max|جنيه|ج|egp|le|ارخص|رخيص|cheap|cheapest|\d{2,5}) /g;
  function sexWords(s) { return s.replace(/ \S+ /g, function (m) { var w = m.trim(); return MEN_W.test(w) || WOMEN_W.test(w) ? '  ' : m; }); }
  // the query is only scent words (+ gender / price / glue words) -> the groups, else null
  var SCENT_W = []; SCENTS.forEach(function (g) { g.w.split('|').forEach(function (a) { SCENT_W.push([a, g]); }); });
  function stripGlue(s) { for (var i = 0; i < 3; i++) s = sexWords(s).replace(GLUE, '  ').replace(PRICE, '  '); return s; }
  // words that are in our product names (never read as a typo of a scent word: «light» is not «night»)
  var VOCAB = null;
  function vocab(list) { if (!VOCAB && list && list.length) { VOCAB = {}; list.forEach(function (p) { p.w.forEach(function (w) { VOCAB[w] = 1; }); }); } return VOCAB || {}; }
  // the scent groups in the query + the words left over (brand / name: «dior فانيليا»), or null.
  // Typos of scent words count too («فنيليا», «vanila», «بخوور»).
  function scentQuery(raw, list) {
    var s = nz(raw), gs = [], V = vocab(list);
    SCENTS.forEach(function (g) { var t = s.replace(g.re, '  '); if (t !== s) { gs.push(g); s = t; } });
    var left = [];
    stripGlue(s).trim().split(/\s+/).filter(Boolean).forEach(function (w) {
      var hit = null, w2 = w.replace(/^(?:وب|و|ب)(?=\S{4})/, '');
      if (w.length >= 4 && !V[w] && !V[norm(w)]) for (var i = 0; i < SCENT_W.length && !hit; i++) {
        var a = SCENT_W[i][0], mx = a.length >= 7 ? 2 : 1;
        if (a.length >= 4 && a.indexOf(' ') < 0 && (dist(w, a, mx) <= mx || dist(w2, a, mx) <= mx)) hit = SCENT_W[i][1];
      }
      if (hit) { if (gs.indexOf(hit) < 0) gs.push(hit); } else left.push(w);
    });
    return gs.length ? { gs: gs, rest: left } : null;
  }
  function tiersOf(N, slug) { var v = N && N.p[String(slug).toLowerCase()]; return v ? v.split('|').map(function (t) { return t ? t.split(',') : []; }) : null; }
  function cleanNote(x) { return String(x || '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/™/g, '').trim(); }
  // up to 3 of each of Men / Women / Unisex first (so every section has some), then the best of the rest
  function balance(out, n) {
    var take = [], cnt = {};
    out.forEach(function (x) { var b = /^(MEN|WOMEN|UNISEX)$/.test(x[1].badge) ? x[1].badge : 'X'; if (b !== 'X' && (cnt[b] || 0) < 3 && take.length < n) { cnt[b] = (cnt[b] || 0) + 1; take.push(x); } });
    out.forEach(function (x) { if (take.length < n && take.indexOf(x) < 0) take.push(x); });
    return out.filter(function (x) { return take.indexOf(x) > -1; });
  }
  function cap(w) { return w.replace(/(^|\s)([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  // perfumes holding the scent: names holding the word come first, then by how much of the perfume the scent is.
  // within = the other typed words («dior»): list is then only their results and the scent must be in the notes.
  function scentSearch(list, raw, gs, N, n, within) {
    var f = filters(raw), out = [];
    var nameRe = new RegExp(' (?:' + gs.map(function (g) { return g.w; }).join('|') + ') ');
    list.forEach(function (p) {
      if (p.offer || !passes(p, { max: f.max, sex: f.sex })) return;
      var t = tiersOf(N, p.slug), all = t ? [].concat(t[0], t[1], t[2] || []) : [], s = 0, ok = true, why = [];
      gs.forEach(function (g) {
        var c = 0;
        all.forEach(function (id) { if (g.ids.indexOf(+id) > -1) { c++; if (why.indexOf(id) < 0) why.push(id); } });
        if (!c) ok = false;
        s += Math.min(c, g.fresh ? 5 : 2);
        if (g.fresh) all.forEach(function (id) { if (HEAVY.indexOf(+id) > -1) s -= 1.5; });
      });
      var named = !within && nameRe.test(nz(p.name));
      if (!ok && !named) return;
      s = s / Math.sqrt(Math.max(all.length, 4)) + (named ? (ok ? 3 : 0.5) : 0) + (p.qty > 0 ? 1 : 0) - (p.badge === 'MINI' ? 2 : 0);
      if (!ok) s -= 1;
      out.push([s, p, why]);
    });
    out.sort(function (a, b) { return (b[1].qty > 0) - (a[1].qty > 0) || b[0] - a[0]; });   // available first
    var pick = f.sex || within ? out.slice(0, n) : balance(out, n);
    var res = pick.map(function (x) { return x[1]; });
    // the line under each name: which notes made it come out (only when the word stands for many notes: فريش, خشبي…)
    res.why = {};
    var broad = gs.some(function (g) { return g.ids.length > 3; }) || gs.length > 1;
    if (broad) pick.forEach(function (x) { var w = x[2].slice(0, 3).map(function (id) { return cleanNote(N.n[id]); }).filter(Boolean); if (w.length) res.why[x[1].slug] = 'فيها ' + w.join(' · '); });
    var lab = gs.map(function (g) { return g.label; }).join(' و');
    var sx = f.sex === 'm' ? ' رجالي' : f.sex === 'w' ? ' حريمي' : '';
    var phs = gs.map(function (g) { return g.ph; });
    if (phs.every(function (x) { return /^فيها /.test(x); })) phs = ['فيها ' + lab];
    res.head = 'برفيومز' + (within ? ' ' + cap(within) : '') + sx + ' ' + phs.join(' و') + (f.max ? ' لحد ' + f.max + ' ج.م' : '') + ' 👇';
    res.scent = 1;
    return res;
  }

  // well-known perfumes we don't sell: their main notes (Fragrantica ids), so the closest ones we have can be shown.
  // [words, shown name, m / w / '' (both), note ids, words that would be in OUR product name if we sold it]
  var MISSING = [
    ['cool water|davidoff|كول ووتر|كول واتر|كول وتر|دافيدوف|ديفيدوف', 'Cool Water', 'm', [1, 160, 318, 49, 64, 17, 14, 33, 4, 54, 39, 41, 96, 324], 'cool water'],
    ['hawas|هواس|حواس', 'Rasasi Hawas', 'm', [146, 75, 77, 65, 324, 63, 16, 524, 4, 34, 503], 'hawas'],
    ['club de nuit|club de nuits|كلوب دي نوي|كلوب دي نوت|كلوب دي نويت|كلوب دو نوي', 'Club de Nuit', 'm', [77, 170, 75, 132, 146, 31, 14, 105, 4, 524, 34, 74], 'club de nuit'],
    ['asad|اسد|أسد', 'Lattafa Asad', 'm', [158, 170, 96, 139, 34, 11, 74, 54, 69, 15], 'asad'],
    ['yara|يارا', 'Lattafa Yara', 'w', [154, 99, 85, 319, 1285, 74, 4, 33], 'yara'],
    ['invictus|انفكتوس|انفيكتوس|انفيكتس', 'Invictus', 'm', [324, 76, 82, 128, 14, 36, 39, 34, 524], 'invictus'],
    ['fahrenheit|فهرنهايت|فهرنهيت', 'Fahrenheit', 'm', [59, 1, 82, 77, 75, 41, 127, 61, 14, 105, 156, 2, 4, 34, 73, 54], 'fahrenheit'],
    ['dylan blue|ديلان بلو|ديلان', 'Dylan Blue', 'm', [75, 76, 324, 127, 158, 34, 563, 206, 4, 68, 73, 55], 'dylan'],
    ['boss bottled|bottled|بوس بوتلد|بوتلد|هوجو بوس', 'Boss Bottled', 'm', [146, 75, 77, 39, 21, 65, 43, 61, 74, 33, 41, 2], 'bottled'],
    ['erba pura|اربا بورا|ايربا بورا|اربا', 'Erba Pura', '', [80, 77, 75, 320, 4, 74, 54], 'erba'],
    ['ombre nomade|اومبر نوماد|امبر نوماد|اومبري نوماد', 'Ombre Nomade', '', [114, 174, 68, 105, 69, 31, 55, 21], 'nomade'],
    ['aventus|افينتوس|افنتوس|اڤينتوس', 'Creed Aventus', 'm', [170, 75, 132, 146, 31, 34, 14, 105, 4, 39, 524, 74], 'aventus'],
    ['oud for greatness|عود فور جريتنس|عود فور جرينتس', 'Oud for Greatness', '', [55, 59, 1, 114, 34, 4], 'greatness'],
    ['this is her|ذيس از هير|دس از هير|ذس از هير', 'This is Her!', 'w', [91, 14, 578, 74, 33, 343], 'this is her'],
    ['eclaire|eclair|اكلير|ايكلير', 'Lattafa Éclaire', 'w', [183, 200, 181, 323, 74, 4], 'eclair'],
    ['liquid brun|ليكويد برون|ليكود برون', 'Liquid Brun', 'm', [65, 63, 16, 75, 74, 390, 563, 36, 198], 'liquid brun'],
    ['kayali|vanilla 28|كايالي|فانيلا 28|فانيليا 28', 'Kayali Vanilla 28', 'w', [74, 521, 73, 54, 4, 34], 'kayali'],
    ['delina|ديلينا', 'Delina', 'w', [194, 188, 75, 59, 105, 155, 74, 4, 68, 2], 'delina'],
    ['burberry her|بربري هير', 'Burberry Her', 'w', [261, 174, 169, 176, 132, 82, 77, 116, 14, 4, 74, 343, 54, 34, 39], 'burberry her'],
    ['ck one|سي كي ون|سي كي وان', 'CK One', '', [77, 318, 75, 170, 82, 63, 109, 14, 116, 59, 105, 4, 41, 33, 39, 54], 'ck one'],
    ['polo blue|بولو بلو', 'Polo Blue', 'm', [126, 172, 82, 119, 52, 21, 4, 54], 'polo blue'],
    ['joop|جوب|جووب', 'Joop! Homme', 'm', [16, 65, 99, 74, 73, 33, 34], 'joop'],
    ['light blue|لايت بلو|لايت بلوو', 'Light Blue', '', [77, 146, 41, 42, 14, 105, 4, 54], 'light blue'],
    ['guess|جيس|جيس سيداكتيف|guess seductive', 'Guess Seductive', '', [75, 91, 63, 52, 21, 127, 41, 4, 73], 'guess'],
    ['virgin island|virgin island water|فيرجن ايلاند|فيرجين ايلاند|فيرجن ايلاند|فرجن ايلاند', 'Creed Virgin Island Water', '', [78, 138, 201, 62, 75, 82, 187, 14, 200, 4, 24], 'virgin island'],
    ['sweet tooth|سويت توث|سويت تووث|سويت توس', 'Sweet Tooth', 'w', [183, 138, 200, 74, 454, 4, 236], 'sweet tooth']
  ].map(function (m) { return { re: new RegExp(' (?:' + m[0] + ') '), w: m[0].split('|'), name: m[1], sex: m[2], ids: m[3], key: m[4] }; });
  function missingOf(raw, list) {
    var s = nz(raw), q = stripGlue(s).trim(), V = vocab(list);
    for (var i = 0; i < MISSING.length; i++) {
      var m = MISSING[i], hit = m.re.test(s);
      // typos of the whole name («davidof», «hawass», «كول وتر»), never a word we have in our own names
      if (!hit && q.length >= 5 && !q.split(' ').every(function (w) { return V[w] || V[norm(w)]; }))
        hit = m.w.some(function (a) { var mx = a.length >= 8 ? 2 : 1; return a.length >= 5 && dist(q, a, mx) <= mx; });
      if (!hit) continue;
      // we sell it after all (a product name holds its words): the normal search handles it
      if (list.some(function (p) { return !p.offer && (' ' + p.n + ' ').indexOf(' ' + m.key + ' ') > -1; })) return null;
      return m;
    }
    return null;
  }
  function missingSearch(list, m, N, n) {
    var df = {}, total = 0;
    Object.keys(N.p).forEach(function (k) { total++; var seen = {}; N.p[k].split(/[|,]/).forEach(function (id) { if (id && !seen[id]) { seen[id] = 1; df[id] = (df[id] || 0) + 1; } }); });
    var out = [];
    list.forEach(function (p) {
      if (p.offer || p.qty <= 0 || p.badge === 'MINI') return;
      if (m.sex === 'm' && !/^(MEN|UNISEX)$/.test(p.badge)) return;
      if (m.sex === 'w' && !/^(WOMEN|UNISEX)$/.test(p.badge)) return;
      if (!m.sex && !/^(MEN|WOMEN|UNISEX)$/.test(p.badge)) return;
      var t = tiersOf(N, p.slug); if (!t) return;
      var seen = {}, s = 0, c = 0, sh = [];
      [].concat(t[0], t[1], t[2] || []).forEach(function (id) { if (!seen[id] && m.ids.indexOf(+id) > -1) { seen[id] = 1; c++; var w = Math.log(total / (df[id] || 1)); s += w; sh.push([w, id]); } });
      if (c >= 2) out.push([s / Math.pow(t.join(',').split(',').filter(Boolean).length || 1, 0.15), p, sh]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; });
    var res = out.slice(0, n).map(function (x) { return x[1]; });
    // under each name: the notes it shares with the one asked for, rarest first
    res.why = {};
    out.slice(0, n).forEach(function (x) { res.why[x[1].slug] = 'نفس المكونات: ' + x[2].sort(function (a, b) { return b[0] - a[0]; }).slice(0, 3).map(function (y) { return cleanNote(N.n[y[1]]); }).join(' · '); });
    res.head = 'للأسف ' + m.name + ' مش متوفر حالياً، ودي أقرب برفيومز ليه في المكونات 👇';
    res.missing = m.name;
    return res;
  }
  // «هدية» / «عروض» -> the bundles and offers
  var GIFT = / (?:هديه|هدايا|هديه لحد|جيفت|gift|gifts|عروض|عرض|اوفر|offer|offers|باكدج|باكيدج|باكدجات|بوكس|بوكسات|package|bundle|bundles) /;
  function giftSearch(raw, list, n) {
    var s = nz(raw); if (!GIFT.test(s)) return null;
    s = s.replace(new RegExp(GIFT.source, 'g'), '  ').replace(GLUE, '  ');
    if (s.trim()) return null;
    var res = list.filter(function (p) { return p.offer && p.qty > 0; }).slice(0, n);
    if (!res.length) return null;
    res.head = 'باكدجات وعروض تنفع هدية 🎁';
    return res;
  }
  // one entry for the dropdown and the /search page: scent / gift / not-stocked first, else the normal search.
  // N = notes index or null (then scent words fall back to the old name rule in MOODS)
  function searchAll(list, raw, n, N) {
    var g = giftSearch(raw, list, n); if (g) return g;
    if (N) {
      var sq = scentQuery(raw, list);
      if (sq) {
        var f = filters(raw), ph = f.words.join(' ');
        // a product name holding all the typed words («tobacco vanille», «oud wood», «rose exposed»): that product search
        if (f.words.length > 1) { var plain = search(list, raw, n); if (plain.some(function (p) { return (' ' + p.n + ' ').indexOf(' ' + ph + ' ') > -1; })) return plain; }
        if (!sq.rest.length) { var r = scentSearch(list, raw, sq.gs, N, Math.max(n, 12)); if (r.length) return r; }
        else {   // «dior فانيليا», «ysl خشبي»: the brand / name results that hold the scent
          // only products that really carry those words (or their brand): «dior» must not bring «Si Fiori» by a typo
          var rw = sq.rest.map(function (w) { return norm(w).trim(); }).filter(Boolean);
          var pool = search(list, sq.rest.join(' '), 80).filter(function (p) {
            return rw.every(function (w) { return p.w.indexOf(w) > -1 || (w.length >= 3 && p.w.some(function (x) { return x.indexOf(w) === 0; })); });
          });
          if (pool.length) { var r3 = scentSearch(pool, raw, sq.gs, N, Math.max(n, 12), sq.rest.join(' ')); if (r3.length) return r3; }
        }
      }
      var m = missingOf(raw, list); if (m) { var r2 = missingSearch(list, m, N, n); if (r2.length) return r2; }
    }
    return search(list, raw, n);
  }
  // while typing the start of a scent word («فان», «fre»): one tap finishes it
  function scentHint(raw) {
    var q = nz(raw).trim(); if (q.length < 3 || q.indexOf(' ') > -1) return '';
    var out = [];
    SCENT_W.forEach(function (x) { if (x[0].length > q.length && x[0].indexOf(q) === 0 && out.indexOf(x[1]) < 0 && out.length < 2) out.push(x[1]); });
    if (!out.length) return '';
    return '<div class="zsg">' + out.map(function (g) {
      return '<span class="zch-c" role="button" data-q="' + esc(g.label) + '">برفيومز ' + esc(g.ph.replace(' والشتا', '')) + '</span>';
    }).join('') + '</div>';
  }
  var NOTES = null;
  function notesNow() { if (!NOTES) getNotes().then(function (d) { if (d && !NOTES) { NOTES = d; if (ddInput && dd) update(); } }); return NOTES; }

  // empty search box (owner 2026-12-02): ready words to tap. Not «most searched»: only examples that work.
  var CHIPS = [
    // 2026-12-02 (owner): brand and price rows removed (the home page already has brands and price filters)
    ['اختار من مكونات العطر', [['فانيليا', 'فانيليا'], ['فريش ومنعش', 'فريش'], ['عود', 'عود'], ['خشبي', 'خشبي'], ['ورد', 'ورد'], ['مسك', 'مسك'], ['عنبر', 'عنبر'], ['قهوة', 'قهوة'], ['حلو', 'حلو'], ['للسهرة', 'سهرة']]]
  ];
  css.textContent +=
    '#zdd .zch{direction:rtl;padding:8px 0 12px}#zdd .zch-t{font-size:12px;color:#888;margin:8px 0 6px;font-weight:700}' +
    '#zdd .zch-r{display:flex;flex-wrap:nowrap;gap:7px;overflow-x:auto;scrollbar-width:none;margin:0 -12px;padding:0 12px 2px;-webkit-overflow-scrolling:touch}#zdd .zch-r::-webkit-scrollbar{display:none}' +
    '#zdd .zch-c{flex:none;white-space:nowrap}' +
    '#zdd .zch-x{float:left;color:#0f766e;font-weight:700;cursor:pointer;padding:0 4px}' +
    '#zdd .zsg{display:flex;flex-wrap:wrap;gap:7px;direction:rtl;padding:8px 0 2px}' +
    '#zdd .zch-c{border:1px solid #99f6e4;background:#f0fdfa;color:#0f766e;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:700;cursor:pointer;unicode-bidi:plaintext}' +
    '#zdd .zch-c:active{background:#ccfbf1}';
  var RKEY = 'zss-recent';
  function recent() { try { var r = JSON.parse(localStorage.getItem(RKEY) || '[]'); return Array.isArray(r) ? r.slice(0, 5) : []; } catch (e) { return []; } }
  function remember(q) {
    q = String(q || '').trim(); if (q.length < 2) return;
    try { var r = recent().filter(function (x) { return String(x).toLowerCase() !== q.toLowerCase(); }); r.unshift(q); localStorage.setItem(RKEY, JSON.stringify(r.slice(0, 5))); } catch (e) { }
  }
  function chipRow(list) {
    return '<div class="zch-r">' + list.map(function (c) { return '<span class="zch-c" role="button" data-q="' + esc(c[1]) + '">' + esc(c[0]) + '</span>'; }).join('') + '</div>';
  }
  function chipsHTML() {
    var r = recent(), h = '<div class="zch">';
    if (r.length) h += '<div class="zch-t">آخر بحث<span class="zch-x" role="button">مسح</span></div>' + chipRow(r.map(function (q) { return [q, q]; }));
    return h + CHIPS.map(function (x) { return '<div class="zch-t">' + x[0] + '</div>' + chipRow(x[1]); }).join('') + '</div>';
  }

  // ---------- header dropdown: ours replaces the theme's ----------
  // The theme's list is hidden (it showed plain rows first, closed when the page was touched, and stayed open after a tap).
  css.textContent += 'header :is(div,ul):has(> a[href^="/search"]){display:none!important}' +
    // 2026-12-02 (owner): the theme's whole result box too, its «لم يتم العثور على نتائج» line showed once our list was closed
    'header div.absolute.shadow-md.z-20.top-0{display:none!important}' +
    '#zdd{position:fixed;left:10px;right:10px;z-index:9990;background:#fff;border-radius:14px;box-shadow:0 10px 34px rgba(0,0,0,.2);' +
    'overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:4px 12px 0}' +
    '#zdd .zss-t{margin:8px 0 2px}' +
    '#zdd .zdd-all{display:block;cursor:pointer;text-align:center;padding:12px 0 14px;border-top:1px solid #f1f1f1;font-size:13px;font-weight:700;color:#0f766e;text-decoration:none}' +
    '#zdd .zdd-wait{padding:14px 0;text-align:center;color:#999;font-size:13px}';

  var dd = null, ddInput = null, ddTimer, lastQ = '', apiCache = {};
  function headerInput(el) { return el && el.matches && el.matches('header input[type="text"]'); }
  function place() {
    if (!dd || !ddInput) return;
    var r = ddInput.getBoundingClientRect(), vv = window.visualViewport;
    var top = Math.max(8, r.bottom + 6), h = (vv ? vv.height + vv.offsetTop : innerHeight) - top - 10;
    dd.style.top = top + 'px';
    dd.style.maxHeight = Math.max(160, h) + 'px';
  }
  // 2026-12-09: no results -> «الأكثر طلباً» (real order counts, last 30 days on 2026-12-07), only those in stock
  var BEST = ['intensely', 'borninroma', 'layton', 'labelle1', 'sauvagehigh', 'bleuchanel'];
  function bestHTML() {
    var l = BEST.map(function (b) { return (catalog || []).filter(function (p) { return p.slug === b && p.qty > 0; })[0]; }).filter(Boolean);
    if (!l.length) return '';
    PHRASE = ''; WHY = {};
    return '<div class="zss-t">الأكثر طلباً 👇</div>' + rows(l);
  }
  function closeDD() { if (dd) { dd.remove(); dd = null; } }
  function ensureDD() { if (!dd) { dd = document.createElement('div'); dd.id = 'zdd'; document.body.appendChild(dd); } }
  function render(raw, list, waiting) {
    ensureDD();
    if (!list.length) {
      dd.innerHTML = waiting ? '<div class="zdd-wait">بندوّر…</div>' : '<div class="zdd-wait">مفيش نتايج للي اتكتب، جرّب اسم البرفيوم أو اختار من مكونات العطر.</div>' + (function (b) { return b ? '<div id="zss" style="padding:0;border-radius:0">' + b + '</div>' : ''; })(bestHTML()) + chipsHTML();   // 2026-12-18: rows need the #zss wrapper for their style
    } else {
      var q = allQuery(raw, list);
      dd.innerHTML = '<div id="zss" style="padding:0;border-radius:0">' + panelHTML(raw, list) + '</div>' +
        // data-go, not href="/search…": search-badge.js decorates product links that sit next to a /search link
        '<a class="zdd-all" role="link" data-go="/search?q=' + encodeURIComponent(q) + '">عرض جميع النتائج</a>';
    }
    place();
  }
  // fast first answer while the catalog loads: the store's own name search (+ categories for the badge)
  function quick(raw) {
    if (apiCache[raw]) return Promise.resolve(apiCache[raw]);
    return fetch('https://api.easy-orders.net/api/v1/products?join=categories&fields=id,slug,name,thumb,price,sale_price,quantity,disable_orders_for_no_stock,hidden&limit=6&filter=name||cont||' +
      encodeURIComponent(raw)).then(function (r) { return r.json(); }).then(function (j) {
      var L = (Array.isArray(j) ? j : (j && j.data) || []).filter(function (p) { return !p.hidden && !/^farha(-box)?$/.test(p.slug); }).map(function (p) {
        return [p.name || '', p.slug, p.thumb || '', +p.price || 0, +p.sale_price || 0, p.disable_orders_for_no_stock && +p.quantity <= 0 ? 0 : 1,
          badgeOf((p.categories || []).map(function (c) { return c.name || ''; }))];
      });
      return (apiCache[raw] = prep(L).filter(function (p) { return !p.offer; }));
    }).catch(function () { return []; });
  }
  function update() {
    if (!ddInput) return;
    var raw = ddInput.value.trim();
    if (raw.length < 2) { ensureDD(); dd.innerHTML = chipsHTML(); place(); return; }   // empty box: ready words
    if (catalog) {
      var res = searchAll(catalog, raw, 6, notesNow());
      render(raw, res, false);
      var hint = res.scent || res.missing ? '' : scentHint(raw);
      if (hint) { if (!res.length) dd.innerHTML = ''; dd.insertAdjacentHTML('afterbegin', hint); }
      if (raw !== lastQ) {
        lastQ = raw;
        if (!res.length) clarity('search_empty', 'search_none', raw);
        else if (res.missing) clarity('search_missing', 'search_missing', raw);
        else if (res.scent) clarity('search_scent', 'search_scent', raw);
      }
      return;
    }
    if (!dd || !dd.querySelector('a.zss-r')) render(raw, [], true);
    if (!isAr(raw)) quick(raw).then(function (L) { if (!catalog && ddInput && ddInput.value.trim() === raw && L.length) render(raw, L, false); });
    getCatalog().then(function () { if (ddInput && ddInput.value.trim() === raw) update(); });
  }
  document.addEventListener('focusin', function (e) { if (headerInput(e.target)) { ddInput = e.target; getCatalog(); notesNow(); update(); } }, true);
  document.addEventListener('input', function (e) {
    if (!headerInput(e.target)) return;
    ddInput = e.target;
    clearTimeout(ddTimer);
    ddTimer = setTimeout(update, 120);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (!headerInput(e.target)) return;
    if (e.key === 'Escape') closeDD();
    if (e.key === 'Enter' && dd) {   // keyboard "search" = عرض جميع النتائج
      var all = dd.querySelector('.zdd-all');
      if (all) { e.preventDefault(); e.stopPropagation(); remember(ddInput.value); go(all.dataset.go); }
    }
  }, true);
  function go(url) {
    closeDD();
    if (ddInput) ddInput.blur();
    // 2026-11-27 (MuMu test): after a product pick the empty search bar stayed open under the header and pushed the
    // product page down; close it with the theme's own search button (kept open for «عرض جميع النتائج» -> /search)
    if (!/^\/search/.test(url)) {
      var tg = document.querySelector('header button[aria-label="بحث"]');
      if (tg && ddInput && ddInput.offsetParent) try { tg.click(); } catch (e) { }
    }
    if (window.next && window.next.router) window.next.router.push(url); else location.href = url;
    window.scrollTo(0, 0);
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest) return;
    if (t.closest('#zdd .zch-x')) { e.preventDefault(); e.stopPropagation(); try { localStorage.removeItem(RKEY); } catch (x) { } update(); return; }
    var ch = t.closest('#zdd .zch-c');
    if (ch) {   // ready word (2026-12-02): put it in the box and search, or open the collection
      e.preventDefault(); e.stopPropagation();
      var q = ch.dataset.q; clarity('search_chip', 'search_chip', q);
      if (q.charAt(0) === '#') { go(q.slice(1)); return; }
      if (ddInput) { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(ddInput, q); ddInput.dispatchEvent(new Event('input', { bubbles: true })); }
      update();
      return;
    }
    var a = t.closest('#zdd a');
    if (a) {   // a result or "عرض جميع النتائج": open it and close the list
      e.preventDefault(); e.stopPropagation();
      if (ddInput) remember(ddInput.value);
      if (a.classList.contains('zss-r')) clarity('search_pick');
      go(a.dataset.go || a.getAttribute('href'));
      return;
    }
    if (t.closest('#zdd') || headerInput(t)) return;
    closeDD();   // tap anywhere else
  }, true);
  // scrolling: the keyboard goes down, the results stay open
  document.addEventListener('touchmove', function () {
    if (dd && ddInput && document.activeElement === ddInput) ddInput.blur();
  }, { passive: true, capture: true });
  window.addEventListener('scroll', place, { passive: true });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', place);
  // /search page: one search bar. When the header bar is open, the page's own bar is hidden and the header one holds the words.
  css.textContent += 'html.zss-one [data-search="container"]{display:none!important}';
  function oneBar() {
    var on = false;
    if (location.pathname === '/search') {
      var hi = Array.prototype.filter.call(document.querySelectorAll('header input[type="text"]'), function (x) { return x.getBoundingClientRect().height > 0; })[0];
      if (hi) {
        on = true;
        var q = new URLSearchParams(location.search).get('q') || '';
        if (!hi.value && q && document.activeElement !== hi) Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(hi, q);
      }
    }
    document.documentElement.classList.toggle('zss-one', on);
  }
  setInterval(oneBar, 400);
  // /search page: the theme's own result cards, minis after the full sizes (CSS order, React keeps its nodes)
  function miniLast() {
    if (location.pathname !== '/search') return;
    var q = new URLSearchParams(location.search).get('q') || '';
    if (/mini|ميني/i.test(q)) return;
    var cards = document.querySelectorAll('main .grid > div');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], b = c.querySelector('.zsbc-b');
      var mini = (b && /MINI/.test(b.textContent)) || /mini size/i.test(c.textContent);
      if (mini && c.style.order !== '1') c.style.order = '1';
    }
  }
  setInterval(miniLast, 400);
  var lastUrl = location.pathname + location.search;
  setInterval(function () { var u = location.pathname + location.search; if (u !== lastUrl) { lastUrl = u; closeDD(); } }, 300);

  // /search?q= page with no results
  var pageQ = '', hidGrid = null;
  function searchPage() {
    var old = document.getElementById('zss-page');
    // give the theme list back when our box is gone or belongs to another search
    if (hidGrid && (!old || !old.isConnected || location.pathname !== '/search' || old.dataset.q !== (new URLSearchParams(location.search).get('q') || '').trim())) { hidGrid.style.display = ''; hidGrid = null; }
    if (location.pathname !== '/search') { if (old) old.remove(); return; }
    var raw = (new URLSearchParams(location.search).get('q') || '').trim();
    var main = document.querySelector('main');
    if (!raw || !main) return;
    var zs = nz(raw), special = isAr(raw) || filterTitle(raw) || !!scentQuery(raw, catalog) || GIFT.test(zs) || MISSING.some(function (m) { return m.re.test(zs); });
    if (!special && main.querySelector('a[href^="/products/"]:not(.zss-r):not([href^="/products/farha"])')) { if (old) old.remove(); return; }
    if (old && old.dataset.q === raw) return;
    if (pageQ === raw) return;
    pageQ = raw;
    setTimeout(function () {
      var themeHas = !!main.querySelector('a[href^="/products/"]:not(.zss-r):not([href^="/products/farha"])');
      if (themeHas && !special) { pageQ = ''; return; }
      Promise.all([getCatalog(), withTimeout(getNotes(), 2500)]).then(function (a) {
        var list = a[0], res = searchAll(list, raw, special ? 8 : 6, a[1]);
        if (res.scent && res.length < 24) { var sq = scentQuery(raw, list); if (sq && !sq.rest.length) res = scentSearch(list, raw, sq.gs, a[1], 24); }
        if (!themeHas) clarity(res.length ? 'search_none' : 'search_empty', 'search_none', raw);
        // 2026-12-13: on a slow phone the theme empties its grid for a moment while it redraws, and this box
        // (674 px) was added above the results, then removed 0.1 s later (CLS 1.2). For ordinary words it now
        // shows only when the theme itself says «لم يتم العثور» and has no product cards right now.
        if (!special && (main.querySelector('a[href^="/products/"]:not(.zss-r):not([href^="/products/farha"])') || !Array.prototype.some.call(main.querySelectorAll('p,span,div,h2,h3'), function (e) {
          return e.children.length === 0 && /لم يتم العثور/.test(e.textContent);
        }))) { pageQ = ''; return; }
        var best = res.length ? '' : bestHTML();
        if (!res.length && !best) return;
        var p = document.getElementById('zss-page') || document.createElement('div');
        p.id = 'zss-page';
        p.dataset.q = raw;
        p.innerHTML = '<div id="zss">' + (best ? '<div class="zss-t">مفيش نتايج للي اتكتب، ودي الأكثر طلباً عندنا 👇</div>' + best.replace('<div class="zss-t">الأكثر طلباً 👇</div>', '') : (special || res.head ? '' : '<div class="zss-t">دي أقرب حاجة للي اتكتب 👇</div>') + panelHTML(raw, res)) + '</div>';
        if (!p.isConnected) {
          // put it in place of the theme's empty state ("لم يتم العثور على نتائج"), else at the top of main
          var empty = Array.prototype.filter.call(main.querySelectorAll('p,span,div,h2,h3'), function (e) {
            return e.children.length === 0 && /لم يتم العثور/.test(e.textContent);
          })[0];
          var blk = empty;
          while (blk && blk.parentElement && blk.parentElement !== main && blk.parentElement.children.length < 3) blk = blk.parentElement;
          var tl = main.querySelector('a[href^="/products/"]:not(.zss-r):not([href^="/products/farha"])'), grid = null;
          if (!blk && tl && res.length) {   // 2026-12-13: theme list shown (e.g. Arabic bundle offers for «ديور»): our box takes ITS place instead of pushing it down (CLS 0.63)
            grid = tl; while (grid.parentElement && grid.parentElement !== main && !grid.parentElement.querySelector(':scope > [data-search="container"]')) grid = grid.parentElement;
            if (!grid.parentElement || !grid.parentElement.querySelector(':scope > [data-search="container"]')) grid = null;
          }
          if (blk && blk.parentElement) { blk.parentElement.insertBefore(p, blk); blk.style.display = 'none'; }
          else if (grid) { grid.parentElement.insertBefore(p, grid); grid.style.display = 'none'; hidGrid = grid; }
          else main.prepend(p);
        }
      });
    }, 1500);
  }

  // ---------- sold-out product page ----------
  // notes index (owner 2026-11-26): code/notes.json on zella-media main = {n: {id: name}, p: {slug: "top|heart|base" ids}};
  // refreshed by the daily notes task; kept 6 h in localStorage. Without it (or for a perfume without notes) the price rule is used.
  var NOTES_URL = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-media@main/notes.json', NKEY = 'zss-notes-v2', notesP = null;
  function getNotes() {
    if (notesP) return notesP;
    // 2026-11-29: once a day with ?d=<date> (browsers kept a days-old copy of @main/notes.json)
    var day = new Date().toISOString().slice(0, 10);
    try { var c = JSON.parse(localStorage.getItem(NKEY) || 'null'); if (c && c.day === day && c.d && c.d.p) return (notesP = Promise.resolve(c.d)); } catch (e) { }
    notesP = fetch(NOTES_URL + '?d=' + day).then(function (r) { return r.json(); }).then(function (d) {
      try { localStorage.setItem(NKEY, JSON.stringify({ day: day, d: d })); } catch (e) { }
      return d;
    }).catch(function () { return null; });
    return notesP;
  }
  function withTimeout(pr, ms) { return Promise.race([pr, new Promise(function (r) { setTimeout(function () { r(null); }, ms); })]); }
  // score = shared notes weighted by rarity (log(total/count)), base notes x1.3; closest price breaks ties;
  // fewer than 3 with a shared note -> filled with the closest price (the old rule)
  function pickByNotes(me, same, N) {
    var tiers = function (sl) { var v = N && N.p[sl.toLowerCase()]; return v ? v.split('|').map(function (t) { return t ? t.split(',') : []; }) : null; };
    var mine = tiers(me.slug), dpr = function (p) { return Math.abs(p.price - me.price) / (me.price || 1); };
    var out = same.map(function (p) { return { p: p, s: 0, sh: [], d: dpr(p) }; });
    if (mine) {
      var df = {}, total = 0;
      Object.keys(N.p).forEach(function (k) { total++; var seen = {}; N.p[k].split(/[|,]/).forEach(function (id) { if (id && !seen[id]) { seen[id] = 1; df[id] = (df[id] || 0) + 1; } }); });
      var my = {}; mine.forEach(function (t, i) { t.forEach(function (id) { my[id] = Math.max(my[id] || 0, i === 2 ? 1.3 : 1); }); });
      out.forEach(function (x) {
        var t = tiers(x.p.slug); if (!t) return; var seen = {}, sh = [];
        t.forEach(function (a) { a.forEach(function (id) { if (my[id] && !seen[id]) { seen[id] = 1; var w = Math.log(total / df[id]) * my[id]; x.s += w; sh.push([w, N.n[id] || '']); } }); });
        x.sh = sh.sort(function (a, b) { return b[0] - a[0]; }).map(function (y) { return y[1]; }).filter(Boolean);
      });
    }
    var hit = out.filter(function (x) { return x.sh.length; }).sort(function (a, b) { return (b.s - b.d * 1.5) - (a.s - a.d * 1.5); }).slice(0, 3);
    if (hit.length < 3) out.filter(function (x) { return hit.indexOf(x) < 0; }).sort(function (a, b) { return a.d - b.d; }).slice(0, 3 - hit.length).forEach(function (x) { hit.push(x); });
    return hit;
  }
  var altFor = '';
  function soldOut() {
    var m = location.pathname.match(/^\/products\/([^/?#]+)/);
    var old = document.getElementById('zalt');
    if (!m) { if (old) old.remove(); altFor = ''; return; }
    var slug = decodeURIComponent(m[1]);
    if (old && old.dataset.s === slug) return;
    if (old) old.remove();
    var btns = Array.prototype.filter.call(document.querySelectorAll('button'), function (b) {   // product pages have no <main>
      return b.textContent.trim() === 'نفذ المخزون' && b.getBoundingClientRect().height > 0 && !b.closest('.home_grid_section_card');
    });
    if (!btns.length || altFor === slug) return;
    altFor = slug;
    var anchor = btns[btns.length - 1].parentElement;
    getCatalog().then(function (list) {
      if (location.pathname.indexOf('/products/' + m[1]) !== 0 || document.getElementById('zalt')) return;
      var me = null;
      list.forEach(function (p) { if (p.slug.toLowerCase() === slug.toLowerCase()) me = p; });
      if (!me || !me.badge) return;
      var same = list.filter(function (p) {
        return p !== me && !p.offer && p.qty > 0 && p.badge && p.price > 0 &&
          (me.badge === 'MINI' ? p.badge === 'MINI' : p.badge !== 'MINI' && (p.badge === me.badge ||
            (me.badge === 'UNISEX' || p.badge === 'UNISEX') && me.badge !== 'ORIGINAL' && p.badge !== 'ORIGINAL'));
      });
      return withTimeout(getNotes(), 2500).then(function (N) {
      if (location.pathname.indexOf('/products/' + m[1]) !== 0 || document.getElementById('zalt')) return;   // moved on while the notes loaded
      var pick = pickByNotes(me, same, N);
      if (pick.length < 2) return;
      // after an in-site move React redraws the buttons while the catalog loads: use the current ones, or let the
      // next page change try again (2026-11-25: the box never showed when the customer came from another product)
      if (!anchor.isConnected) {
        var now = Array.prototype.filter.call(document.querySelectorAll('button'), function (b) {
          return b.textContent.trim() === 'نفذ المخزون' && b.getBoundingClientRect().height > 0 && !b.closest('.home_grid_section_card');
        });
        if (!now.length) { altFor = ''; return; }
        anchor = now[now.length - 1].parentElement;
      }
      var box = document.createElement('div');
      box.id = 'zalt';
      box.dataset.s = slug;
      var byN = pick.some(function (x) { return x.sh.length >= 2; });
      box.innerHTML = (byN ? '<div class="zalt-h">البرفيوم ده خلص حالياً، ودي بدائل قريبة منه في المكونات 👇</div><div class="zalt-s">متاحة دلوقتي، وفيها نفس مكونات كتير منه.</div>' :
          '<div class="zalt-h">البرفيوم ده خلص حالياً، بس دي بدائل متاحة 👇</div><div class="zalt-s">من نفس القسم وفي سعر قريب.</div>') + '<div class="zalt-g">' +
        pick.map(function (x) {
          var p = x.p;
          return '<a href="/products/' + encodeURIComponent(p.slug) + '"><div class="zalt-i"><img alt="" loading="lazy" src="' + esc(p.thumb) + '">' + pill(p.badge) +
            '</div><div class="zalt-n">' + esc(p.name) + '</div><div class="zalt-p">' + price(p) + '</div>' +
            (x.sh.length ? '<div class="zalt-l"><span>فيه برضه:</span> ' + x.sh.slice(0, 3).map(function (n) { return esc(/\s/.test(n.trim()) ? n : n.replace(/^ال(?=\S{3})/, '')); }).join(' · ') + '</div>' : '') + '</a>';
        }).join('') + '</div>';
      // 2026-11-27: go under pdp.js's sold-out card #zeta (it keeps itself right after the buttons); before, both swapped
      // places once on every sold-out page load (CLS 0.12)
      var after = anchor.nextElementSibling && anchor.nextElementSibling.id === 'zeta' ? anchor.nextElementSibling : anchor;
      after.parentElement.insertBefore(box, after.nextSibling);
      });
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#zalt a')) clarity('oos_alt_click');
  }, true);

  window.__zss = { search: search, correction: correction, getCatalog: getCatalog, norm: norm, panelHTML: panelHTML, isAr: isAr, filterTitle: filterTitle, searchAll: searchAll, scentQuery: scentQuery, getNotes: getNotes, nz: nz };   // for test runs

  var t;
  function tick() { searchPage(); soldOut(); }
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(tick, 150); })
    .observe(document.documentElement, { childList: true, subtree: true });
  tick();
})();
