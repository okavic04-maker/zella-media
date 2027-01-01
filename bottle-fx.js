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
  var C2 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C17332ec = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C296afec = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C9037cbe = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C887284c = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C19f3976 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C3d05672 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C0dbff3b = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var Ca5af65d = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var Cacd2f26 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C3272ea4 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var Ccdfdce3 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C82d2054 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var Cd183ed9 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C1c6d279 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C01f45e9 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var Cc6d94a1 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C18e02b8 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C70a1fd1 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C5d44f81 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C708e128 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C26b97fe = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C7976f57 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C0cb4be0 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var C76438de = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var Ca8f2001 = 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/';
  var B = {
    "chery1": { id: '1798827127652524527', b: Ca8f2001 + 'chery1-bottle.webp', bg: Ca8f2001 + 'chery1-bg.webp', s: Ca8f2001 + 'chery1-bottle-s.webp', x: 379 / 1080, y: 176 / 1080, w: 322 / 1080, h: 630 / 1080 },
    "scand10": { id: '1798827804048007094', b: Ca8f2001 + 'scand10-bottle.webp', bg: Ca8f2001 + 'scand10-bg.webp', s: Ca8f2001 + 'scand10-bottle-s.webp', x: 240 / 1080, y: 268 / 1080, w: 600 / 1080, h: 538 / 1080 },
    "laFolie": { id: '1798829662409413844', b: C76438de + 'laFolie-bottle.webp', bg: C76438de + 'laFolie-bg.webp', s: C76438de + 'laFolie-bottle-s.webp', x: 240 / 1080, y: 456 / 1080, w: 600 / 1080, h: 350 / 1080 },
    "olypmeaparfum": { id: '1798828169222862708', b: C76438de + 'olypmeaparfum-bottle.webp', bg: C76438de + 'olypmeaparfum-bg.webp', s: C76438de + 'olypmeaparfum-bottle-s.webp', x: 240 / 1080, y: 424 / 1080, w: 600 / 1080, h: 382 / 1080 },
    "Decadence": { id: '1798827628287959943', b: C76438de + 'Decadence-bottle.webp', bg: C76438de + 'Decadence-bg.webp', s: C76438de + 'Decadence-bottle-s.webp', x: 250 / 1080, y: 382 / 1080, w: 608 / 1080, h: 304 / 1080 },
    "noirmini": { id: '1798825930983561076', b: C0cb4be0 + 'noirmini-bottle.webp', bg: C0cb4be0 + 'noirmini-bg.webp', s: C0cb4be0 + 'noirmini-bottle-s.webp', x: 352 / 1080, y: 176 / 1080, w: 377 / 1080, h: 630 / 1080 },
    "sat1": { id: '1798825171435484939', b: C0cb4be0 + 'sat1-bottle.webp', bg: C0cb4be0 + 'sat1-bg.webp', s: C0cb4be0 + 'sat1-bottle-s.webp', x: 426 / 1080, y: 176 / 1080, w: 228 / 1080, h: 630 / 1080 },
    "BadBoy": { id: '1798824697940786740', b: C7976f57 + 'BadBoy-bottle.webp', bg: C7976f57 + 'BadBoy-bg.webp', s: C7976f57 + 'BadBoy-bottle-s.webp', x: 240 / 1080, y: 222 / 1080, w: 600 / 1080, h: 584 / 1080 },
    "scent0": { id: '1798826681221752664', b: C7976f57 + 'scent0-bottle.webp', bg: C7976f57 + 'scent0-bg.webp', s: C7976f57 + 'scent0-bottle-s.webp', x: 261 / 1080, y: 176 / 1080, w: 558 / 1080, h: 630 / 1080 },
    "infra": { id: '1798826194226745316', b: C7976f57 + 'infra-bottle.webp', bg: C7976f57 + 'infra-bg.webp', s: C7976f57 + 'infra-bottle-s.webp', x: 258 / 1080, y: 176 / 1080, w: 565 / 1080, h: 630 / 1080 },
    "Absolu": { id: '1798829947627024282', b: C7976f57 + 'Absolu-bottle.webp', bg: C7976f57 + 'Absolu-bg.webp', s: C7976f57 + 'Absolu-bottle-s.webp', x: 240 / 1080, y: 255 / 1080, w: 600 / 1080, h: 551 / 1080 },
    "RedTobacco": { id: '1798826654094905408', b: C7976f57 + 'RedTobacco-bottle.webp', bg: C7976f57 + 'RedTobacco-bg.webp', s: C7976f57 + 'RedTobacco-bottle-s.webp', x: 299 / 1080, y: 176 / 1080, w: 483 / 1080, h: 630 / 1080 },
    "scandalgoldhigh": { id: '1798826775949602847', b: C7976f57 + 'scandalgoldhigh-bottle.webp', bg: C7976f57 + 'scandalgoldhigh-bg.webp', s: C7976f57 + 'scandalgoldhigh-bottle-s.webp', x: 309 / 1080, y: 176 / 1080, w: 462 / 1080, h: 630 / 1080 },
    "ManceraCedratBoise": { id: '1798825863321414190', b: C7976f57 + 'ManceraCedratBoise-bottle.webp', bg: C7976f57 + 'ManceraCedratBoise-bg.webp', s: C7976f57 + 'ManceraCedratBoise-bottle-s.webp', x: 260 / 1080, y: 176 / 1080, w: 561 / 1080, h: 630 / 1080 },
    "GoodGirlsmall": { id: '1798829812393530377', b: C7976f57 + 'GoodGirlsmall-bottle.webp', bg: C7976f57 + 'GoodGirlsmall-bg.webp', s: C7976f57 + 'GoodGirlsmall-bottle-s.webp', x: 404 / 1080, y: 248 / 1080, w: 273 / 1080, h: 558 / 1080 },
    "rosevan": { id: '1798828142206106183', b: C7976f57 + 'rosevan-bottle.webp', bg: C7976f57 + 'rosevan-bg.webp', s: C7976f57 + 'rosevan-bottle-s.webp', x: 285 / 1080, y: 176 / 1080, w: 511 / 1080, h: 630 / 1080 },
    "ManceraCedratBoiseIntense": { id: '1798826843539942554', b: C7976f57 + 'ManceraCedratBoiseIntense-bottle.webp', bg: C7976f57 + 'ManceraCedratBoiseIntense-bg.webp', s: C7976f57 + 'ManceraCedratBoiseIntense-bottle-s.webp', x: 289 / 1080, y: 176 / 1080, w: 502 / 1080, h: 630 / 1080 },
    "invonx": { id: '1798828358752882092', b: C7976f57 + 'invonx-bottle.webp', bg: C7976f57 + 'invonx-bg.webp', s: C7976f57 + 'invonx-bottle-s.webp', x: 240 / 1080, y: 264 / 1080, w: 600 / 1080, h: 542 / 1080 },
    "pegasus": { id: '1798827235921055035', b: C7976f57 + 'pegasus-bottle.webp', bg: C7976f57 + 'pegasus-bg.webp', s: C7976f57 + 'pegasus-bottle-s.webp', x: 240 / 1080, y: 204 / 1080, w: 600 / 1080, h: 602 / 1080 },
    "ManceraCocoVanille": { id: '1798826667613487957', b: C7976f57 + 'ManceraCocoVanille-bottle.webp', bg: C7976f57 + 'ManceraCocoVanille-bg.webp', s: C7976f57 + 'ManceraCocoVanille-bottle-s.webp', x: 289 / 1080, y: 177 / 1080, w: 502 / 1080, h: 629 / 1080 },
    "legNight": { id: '1798826965347210589', b: C7976f57 + 'legNight-bottle.webp', bg: C7976f57 + 'legNight-bg.webp', s: C7976f57 + 'legNight-bottle-s.webp', x: 240 / 1080, y: 318 / 1080, w: 600 / 1080, h: 488 / 1080 },
    "Valentino": { id: '1798826897686298912', b: C7976f57 + 'Valentino-bottle.webp', bg: C7976f57 + 'Valentino-bg.webp', s: C7976f57 + 'Valentino-bottle-s.webp', x: 240 / 1080, y: 242 / 1080, w: 600 / 1080, h: 564 / 1080 },
    "Interlude": { id: '1798827290016640744', b: C7976f57 + 'Interlude-bottle.webp', bg: C7976f57 + 'Interlude-bg.webp', s: C7976f57 + 'Interlude-bottle-s.webp', x: 240 / 1080, y: 331 / 1080, w: 600 / 1080, h: 475 / 1080 },
    "bvg": { id: '1798826830025508768', b: C7976f57 + 'bvg-bottle.webp', bg: C7976f57 + 'bvg-bg.webp', s: C7976f57 + 'bvg-bottle-s.webp', x: 240 / 1080, y: 262 / 1080, w: 600 / 1080, h: 544 / 1080 },
    "Sense": { id: '1798824359860903345', b: C7976f57 + 'Sense-bottle.webp', bg: C7976f57 + 'Sense-bg.webp', s: C7976f57 + 'Sense-bottle-s.webp', x: 334 / 1080, y: 176 / 1080, w: 413 / 1080, h: 630 / 1080 },
    "Accento": { id: '1798827885196531028', b: C7976f57 + 'Accento-bottle.webp', bg: C7976f57 + 'Accento-bg.webp', s: C7976f57 + 'Accento-bottle-s.webp', x: 397 / 1080, y: 176 / 1080, w: 287 / 1080, h: 630 / 1080 },
    "libmini": { id: '1798829458745563796', b: C7976f57 + 'libmini-bottle.webp', bg: C7976f57 + 'libmini-bg.webp', s: C7976f57 + 'libmini-bottle-s.webp', x: 376 / 1080, y: 176 / 1080, w: 329 / 1080, h: 630 / 1080 },
    "clubarmaf": { id: '1798828995552912848', b: C26b97fe + 'clubarmaf-bottle.webp', bg: C26b97fe + 'clubarmaf-bg.webp', s: C26b97fe + 'clubarmaf-bottle-s.webp', x: 240 / 1080, y: 294 / 1080, w: 600 / 1080, h: 512 / 1080 },
    "intens": { id: '1798826613628137653', b: C26b97fe + 'intens-bottle.webp', bg: C26b97fe + 'intens-bg.webp', s: C26b97fe + 'intens-bottle-s.webp', x: 240 / 1080, y: 338 / 1080, w: 600 / 1080, h: 468 / 1080 },
    "aqcua": { id: '1798829350074284685', b: C26b97fe + 'aqcua-bottle.webp', bg: C26b97fe + 'aqcua-bg.webp', s: C26b97fe + 'aqcua-bottle-s.webp', x: 261 / 1080, y: 176 / 1080, w: 558 / 1080, h: 630 / 1080 },
    "vict": { id: '1798827019454835986', b: C26b97fe + 'vict-bottle.webp', bg: C26b97fe + 'vict-bg.webp', s: C26b97fe + 'vict-bottle-s.webp', x: 240 / 1080, y: 335 / 1080, w: 600 / 1080, h: 471 / 1080 },
    "sauvel": { id: '1798827087068915218', b: C26b97fe + 'sauvel-bottle.webp', bg: C26b97fe + 'sauvel-bg.webp', s: C26b97fe + 'sauvel-bottle-s.webp', x: 240 / 1080, y: 299 / 1080, w: 600 / 1080, h: 507 / 1080 },
    "lacosteb": { id: '1798824779115235539', b: C26b97fe + 'lacosteb-bottle.webp', bg: C26b97fe + 'lacosteb-bg.webp', s: C26b97fe + 'lacosteb-bottle-s.webp', x: 240 / 1080, y: 389 / 1080, w: 600 / 1080, h: 417 / 1080 },
    "armaniparfum": { id: '1798824616810767101', b: C26b97fe + 'armaniparfum-bottle.webp', bg: C26b97fe + 'armaniparfum-bg.webp', s: C26b97fe + 'armaniparfum-bottle-s.webp', x: 298 / 1080, y: 176 / 1080, w: 484 / 1080, h: 630 / 1080 },
    "0BlackOpium": { id: '1798828006932882381', b: C26b97fe + '0BlackOpium-bottle.webp', bg: C26b97fe + '0BlackOpium-bg.webp', s: C26b97fe + '0BlackOpium-bottle-s.webp', x: 372 / 1080, y: 306 / 1080, w: 337 / 1080, h: 500 / 1080 },
    "noir": { id: '1798829676351076821', b: C26b97fe + 'noir-bottle.webp', bg: C26b97fe + 'noir-bg.webp', s: C26b97fe + 'noir-bottle-s.webp', x: 240 / 1080, y: 275 / 1080, w: 600 / 1080, h: 531 / 1080 },
    "TheOneforMenEaudeParfumDolceGabbana": { id: '1798824089284595029', b: C26b97fe + 'TheOneforMenEaudeParfumDolceGabbana-bottle.webp', bg: C26b97fe + 'TheOneforMenEaudeParfumDolceGabbana-bg.webp', s: C26b97fe + 'TheOneforMenEaudeParfumDolceGabbana-bottle-s.webp', x: 240 / 1080, y: 335 / 1080, w: 600 / 1080, h: 471 / 1080 },
    "gold-scent-m-196": { id: '1798828507579991714', b: C26b97fe + 'gold-scent-m-196-bottle.webp', bg: C26b97fe + 'gold-scent-m-196-bg.webp', s: C26b97fe + 'gold-scent-m-196-bottle-s.webp', x: 297 / 1080, y: 176 / 1080, w: 487 / 1080, h: 630 / 1080 },
    "Exclusif1": { id: '1798827033027871709', b: C26b97fe + 'Exclusif1-bottle.webp', bg: C26b97fe + 'Exclusif1-bg.webp', s: C26b97fe + 'Exclusif1-bottle-s.webp', x: 240 / 1080, y: 360 / 1080, w: 600 / 1080, h: 446 / 1080 },
    "Reserve": { id: '1798829391155885545', b: C26b97fe + 'Reserve-bottle.webp', bg: C26b97fe + 'Reserve-bg.webp', s: C26b97fe + 'Reserve-bottle-s.webp', x: 240 / 1080, y: 232 / 1080, w: 600 / 1080, h: 574 / 1080 },
    "asad": { id: '1798824265098528818', b: C26b97fe + 'asad-bottle.webp', bg: C26b97fe + 'asad-bg.webp', s: C26b97fe + 'asad-bottle-s.webp', x: 240 / 1080, y: 246 / 1080, w: 600 / 1080, h: 560 / 1080 },
    "perfecto": { id: '1798825225536061522', b: C26b97fe + 'perfecto-bottle.webp', bg: C26b97fe + 'perfecto-bg.webp', s: C26b97fe + 'perfecto-bottle-s.webp', x: 240 / 1080, y: 238 / 1080, w: 600 / 1080, h: 568 / 1080 },
    "Blackxsmini": { id: '1798829090380134519', b: C26b97fe + 'Blackxsmini-bottle.webp', bg: C26b97fe + 'Blackxsmini-bg.webp', s: C26b97fe + 'Blackxsmini-bottle-s.webp', x: 412 / 1080, y: 410 / 1080, w: 257 / 1080, h: 396 / 1080 },
    "borninroma": { id: '1798827682368406925', b: C26b97fe + 'borninroma-bottle.webp', bg: C26b97fe + 'borninroma-bg.webp', s: C26b97fe + 'borninroma-bottle-s.webp', x: 240 / 1080, y: 302 / 1080, w: 600 / 1080, h: 504 / 1080 },
    "BadBoyCobalt": { id: '1798825523112324348', b: C26b97fe + 'BadBoyCobalt-bottle.webp', bg: C26b97fe + 'BadBoyCobalt-bg.webp', s: C26b97fe + 'BadBoyCobalt-bottle-s.webp', x: 287 / 1080, y: 176 / 1080, w: 506 / 1080, h: 630 / 1080 },
    "BlackXS": { id: '1798826275336511311', b: C26b97fe + 'BlackXS-bottle.webp', bg: C26b97fe + 'BlackXS-bg.webp', s: C26b97fe + 'BlackXS-bottle-s.webp', x: 259 / 1080, y: 176 / 1080, w: 562 / 1080, h: 630 / 1080 },
    "hugos": { id: '1798828453442011983', b: C26b97fe + 'hugos-bottle.webp', bg: C26b97fe + 'hugos-bg.webp', s: C26b97fe + 'hugos-bottle-s.webp', x: 240 / 1080, y: 185 / 1080, w: 600 / 1080, h: 621 / 1080 },
    "yououd": { id: '1798828981937605894', b: C26b97fe + 'yououd-bottle.webp', bg: C26b97fe + 'yououd-bg.webp', s: C26b97fe + 'yououd-bottle-s.webp', x: 240 / 1080, y: 336 / 1080, w: 600 / 1080, h: 470 / 1080 },
    "invelix": { id: '1798829185073765307', b: C26b97fe + 'invelix-bottle.webp', bg: C26b97fe + 'invelix-bg.webp', s: C26b97fe + 'invelix-bottle-s.webp', x: 240 / 1080, y: 404 / 1080, w: 600 / 1080, h: 402 / 1080 },
    "Tuscan": { id: '1798823846925062382', b: C26b97fe + 'Tuscan-bottle.webp', bg: C26b97fe + 'Tuscan-bg.webp', s: C26b97fe + 'Tuscan-bottle-s.webp', x: 253 / 1080, y: 176 / 1080, w: 575 / 1080, h: 630 / 1080 },
    "armanicode0": { id: '1798826572916844238', b: C26b97fe + 'armanicode0-bottle.webp', bg: C26b97fe + 'armanicode0-bg.webp', s: C26b97fe + 'armanicode0-bottle-s.webp', x: 370 / 1080, y: 176 / 1080, w: 341 / 1080, h: 630 / 1080 },
    "oudnoir": { id: '1798826762422529503', b: C26b97fe + 'oudnoir-bottle.webp', bg: C26b97fe + 'oudnoir-bg.webp', s: C26b97fe + 'oudnoir-bottle-s.webp', x: 240 / 1080, y: 217 / 1080, w: 600 / 1080, h: 589 / 1080 },
    "purexs": { id: '1798826627198611759', b: C26b97fe + 'purexs-bottle.webp', bg: C26b97fe + 'purexs-bg.webp', s: C26b97fe + 'purexs-bottle-s.webp', x: 240 / 1080, y: 430 / 1080, w: 600 / 1080, h: 376 / 1080 },
    "ultramale": { id: '1798827141182440442', b: C26b97fe + 'ultramale-bottle.webp', bg: C26b97fe + 'ultramale-bg.webp', s: C26b97fe + 'ultramale-bottle-s.webp', x: 281 / 1080, y: 176 / 1080, w: 519 / 1080, h: 630 / 1080 },
    "yellowdream": { id: '1798825538631441148', b: C26b97fe + 'yellowdream-bottle.webp', bg: C26b97fe + 'yellowdream-bg.webp', s: C26b97fe + 'yellowdream-bottle-s.webp', x: 240 / 1080, y: 295 / 1080, w: 600 / 1080, h: 511 / 1080 },
    "Fabulous": { id: '1798825049710563235', b: C26b97fe + 'Fabulous-bottle.webp', bg: C26b97fe + 'Fabulous-bg.webp', s: C26b97fe + 'Fabulous-bottle-s.webp', x: 281 / 1080, y: 176 / 1080, w: 518 / 1080, h: 630 / 1080 },
    "dylanblue": { id: '1798827519976843456', b: C26b97fe + 'dylanblue-bottle.webp', bg: C26b97fe + 'dylanblue-bg.webp', s: C26b97fe + 'dylanblue-bottle-s.webp', x: 240 / 1080, y: 290 / 1080, w: 600 / 1080, h: 516 / 1080 },
    "Hawasblack": { id: '1798828561669556315', b: C26b97fe + 'Hawasblack-bottle.webp', bg: C26b97fe + 'Hawasblack-bg.webp', s: C26b97fe + 'Hawasblack-bottle-s.webp', x: 367 / 1080, y: 176 / 1080, w: 347 / 1080, h: 630 / 1080 },
    "oudis": { id: '1798829603524613532', b: C26b97fe + 'oudis-bottle.webp', bg: C26b97fe + 'oudis-bg.webp', s: C26b97fe + 'oudis-bottle-s.webp', x: 294 / 1080, y: 176 / 1080, w: 493 / 1080, h: 630 / 1080 },
    "gentintense": { id: '1798826072434735150', b: C26b97fe + 'gentintense-bottle.webp', bg: C26b97fe + 'gentintense-bg.webp', s: C26b97fe + 'gentintense-bottle-s.webp', x: 240 / 1080, y: 251 / 1080, w: 600 / 1080, h: 555 / 1080 },
    "LaNuit": { id: '1798826978877990536', b: C26b97fe + 'LaNuit-bottle.webp', bg: C26b97fe + 'LaNuit-bg.webp', s: C26b97fe + 'LaNuit-bottle-s.webp', x: 240 / 1080, y: 343 / 1080, w: 600 / 1080, h: 463 / 1080 },
    "jpgultramale": { id: '1798825360758051580', b: C26b97fe + 'jpgultramale-bottle.webp', bg: C26b97fe + 'jpgultramale-bg.webp', s: C26b97fe + 'jpgultramale-bottle-s.webp', x: 281 / 1080, y: 176 / 1080, w: 518 / 1080, h: 630 / 1080 },
    "Anniversary": { id: '1798827614723419453', b: C26b97fe + 'Anniversary-bottle.webp', bg: C26b97fe + 'Anniversary-bg.webp', s: C26b97fe + 'Anniversary-bottle-s.webp', x: 240 / 1080, y: 246 / 1080, w: 600 / 1080, h: 560 / 1080 },
    "Candy": { id: '1798825401388538113', b: C26b97fe + 'Candy-bottle.webp', bg: C26b97fe + 'Candy-bg.webp', s: C26b97fe + 'Candy-bottle-s.webp', x: 240 / 1080, y: 224 / 1080, w: 600 / 1080, h: 582 / 1080 },
    "carlisle": { id: '1798825198502415876', b: C26b97fe + 'carlisle-bottle.webp', bg: C26b97fe + 'carlisle-bg.webp', s: C26b97fe + 'carlisle-bottle-s.webp', x: 240 / 1080, y: 204 / 1080, w: 600 / 1080, h: 602 / 1080 },
    "BossTheScentElixirForHer": { id: '1798824643863609647', b: C26b97fe + 'BossTheScentElixirForHer-bottle.webp', bg: C26b97fe + 'BossTheScentElixirForHer-bg.webp', s: C26b97fe + 'BossTheScentElixirForHer-bottle-s.webp', x: 255 / 1080, y: 176 / 1080, w: 571 / 1080, h: 630 / 1080 },
    "DiorHommeIntense": { id: '1798827655266292101', b: C26b97fe + 'DiorHommeIntense-bottle.webp', bg: C26b97fe + 'DiorHommeIntense-bg.webp', s: C26b97fe + 'DiorHommeIntense-bottle-s.webp', x: 240 / 1080, y: 255 / 1080, w: 600 / 1080, h: 551 / 1080 },
    "GoodGirl": { id: '1798828020462156222', b: C26b97fe + 'GoodGirl-bottle.webp', bg: C26b97fe + 'GoodGirl-bg.webp', s: C26b97fe + 'GoodGirl-bottle-s.webp', x: 240 / 1080, y: 227 / 1080, w: 600 / 1080, h: 579 / 1080 },
    "Enable": { id: '1798830177610524167', b: C26b97fe + 'Enable-bottle.webp', bg: C26b97fe + 'Enable-bg.webp', s: C26b97fe + 'Enable-bottle-s.webp', x: 430 / 1080, y: 176 / 1080, w: 220 / 1080, h: 630 / 1080 },
    "scandalmen": { id: '1798826180803927182', b: C26b97fe + 'scandalmen-bottle.webp', bg: C26b97fe + 'scandalmen-bg.webp', s: C26b97fe + 'scandalmen-bottle-s.webp', x: 240 / 1080, y: 221 / 1080, w: 600 / 1080, h: 585 / 1080 },
    "Drama": { id: '1798828521112081731', b: C26b97fe + 'Drama-bottle.webp', bg: C26b97fe + 'Drama-bg.webp', s: C26b97fe + 'Drama-bottle-s.webp', x: 240 / 1080, y: 186 / 1080, w: 600 / 1080, h: 620 / 1080 },
    "Elixirforhim": { id: '1798828872845877870', b: C26b97fe + 'Elixirforhim-bottle.webp', bg: C26b97fe + 'Elixirforhim-bg.webp', s: C26b97fe + 'Elixirforhim-bottle-s.webp', x: 240 / 1080, y: 185 / 1080, w: 600 / 1080, h: 621 / 1080 },
    "yintense": { id: '1798827831072706029', b: C26b97fe + 'yintense-bottle.webp', bg: C26b97fe + 'yintense-bg.webp', s: C26b97fe + 'yintense-bottle-s.webp', x: 267 / 1080, y: 176 / 1080, w: 546 / 1080, h: 630 / 1080 },
    "Khamrahwithbox": { id: '1798824238115442068', b: C26b97fe + 'Khamrahwithbox-bottle.webp', bg: C26b97fe + 'Khamrahwithbox-bg.webp', s: C26b97fe + 'Khamrahwithbox-bottle-s.webp', x: 240 / 1080, y: 288 / 1080, w: 600 / 1080, h: 518 / 1080 },
    "herod": { id: '1798826735332550137', b: C26b97fe + 'herod-bottle.webp', bg: C26b97fe + 'herod-bg.webp', s: C26b97fe + 'herod-bottle-s.webp', x: 240 / 1080, y: 243 / 1080, w: 600 / 1080, h: 563 / 1080 },
    "SpicebombNightVision": { id: '1798825279624146555', b: C26b97fe + 'SpicebombNightVision-bottle.webp', bg: C26b97fe + 'SpicebombNightVision-bg.webp', s: C26b97fe + 'SpicebombNightVision-bottle-s.webp', x: 240 / 1080, y: 266 / 1080, w: 600 / 1080, h: 540 / 1080 },
    "orcmini": { id: '1798827425304746585', b: C26b97fe + 'orcmini-bottle.webp', bg: C26b97fe + 'orcmini-bg.webp', s: C26b97fe + 'orcmini-bottle-s.webp', x: 391 / 1080, y: 226 / 1080, w: 299 / 1080, h: 580 / 1080 },
    "yle": { id: '1798825388261323902', b: C26b97fe + 'yle-bottle.webp', bg: C26b97fe + 'yle-bg.webp', s: C26b97fe + 'yle-bottle-s.webp', x: 240 / 1080, y: 209 / 1080, w: 600 / 1080, h: 597 / 1080 },
    "Absolutely": { id: '1798827249562376061', b: C26b97fe + 'Absolutely-bottle.webp', bg: C26b97fe + 'Absolutely-bg.webp', s: C26b97fe + 'Absolutely-bottle-s.webp', x: 240 / 1080, y: 282 / 1080, w: 600 / 1080, h: 524 / 1080 },
    "aventus": { id: '1798829077135406962', b: C26b97fe + 'aventus-bottle.webp', bg: C26b97fe + 'aventus-bg.webp', s: C26b97fe + 'aventus-bottle-s.webp', x: 240 / 1080, y: 193 / 1080, w: 600 / 1080, h: 613 / 1080 },
    "tfNoir": { id: '1798829498958528422', b: C26b97fe + 'tfNoir-bottle.webp', bg: C26b97fe + 'tfNoir-bg.webp', s: C26b97fe + 'tfNoir-bottle-s.webp', x: 240 / 1080, y: 267 / 1080, w: 600 / 1080, h: 539 / 1080 },
    "Very": { id: '1798825699447573749', b: C26b97fe + 'Very-bottle.webp', bg: C26b97fe + 'Very-bg.webp', s: C26b97fe + 'Very-bottle-s.webp', x: 240 / 1080, y: 202 / 1080, w: 600 / 1080, h: 604 / 1080 },
    "iconelite": { id: '1798828331651979833', b: C26b97fe + 'iconelite-bottle.webp', bg: C26b97fe + 'iconelite-bg.webp', s: C26b97fe + 'iconelite-bottle-s.webp', x: 240 / 1080, y: 241 / 1080, w: 600 / 1080, h: 565 / 1080 },
    "OudOudforGloryLattafa": { id: '1798824143322918996', b: C26b97fe + 'OudOudforGloryLattafa-bottle.webp', bg: C26b97fe + 'OudOudforGloryLattafa-bg.webp', s: C26b97fe + 'OudOudforGloryLattafa-bottle-s.webp', x: 240 / 1080, y: 237 / 1080, w: 600 / 1080, h: 569 / 1080 },
    "sauvagehigh": { id: '1798827100619791753', b: C26b97fe + 'sauvagehigh-bottle.webp', bg: C26b97fe + 'sauvagehigh-bg.webp', s: C26b97fe + 'sauvagehigh-bottle-s.webp', x: 240 / 1080, y: 240 / 1080, w: 600 / 1080, h: 566 / 1080 },
    "vipbl": { id: '1798825374918420128', b: C26b97fe + 'vipbl-bottle.webp', bg: C26b97fe + 'vipbl-bg.webp', s: C26b97fe + 'vipbl-bottle-s.webp', x: 302 / 1080, y: 176 / 1080, w: 476 / 1080, h: 630 / 1080 },
    "9pm": { id: '1798824045822312524', b: C26b97fe + '9pm-bottle.webp', bg: C26b97fe + '9pm-bg.webp', s: C26b97fe + '9pm-bottle-s.webp', x: 410 / 1080, y: 174 / 1080, w: 260 / 1080, h: 634 / 1080 },
    "gucciguiltyedt": { id: '1798828764773792842', b: C26b97fe + 'gucciguiltyedt-bottle.webp', bg: C26b97fe + 'gucciguiltyedt-bg.webp', s: C26b97fe + 'gucciguiltyedt-bottle-s.webp', x: 240 / 1080, y: 277 / 1080, w: 600 / 1080, h: 529 / 1080 },
    "jacket": { id: '1798829144636389711', b: C26b97fe + 'jacket-bottle.webp', bg: C26b97fe + 'jacket-bg.webp', s: C26b97fe + 'jacket-bottle-s.webp', x: 289 / 1080, y: 176 / 1080, w: 502 / 1080, h: 630 / 1080 },
    "sauvmini": { id: '1798823861137849761', b: C26b97fe + 'sauvmini-bottle.webp', bg: C26b97fe + 'sauvmini-bg.webp', s: C26b97fe + 'sauvmini-bottle-s.webp', x: 388 / 1080, y: 176 / 1080, w: 305 / 1080, h: 630 / 1080 },
    "MYSLF": { id: '1798828751077637495', b: C26b97fe + 'MYSLF-bottle.webp', bg: C26b97fe + 'MYSLF-bg.webp', s: C26b97fe + 'MYSLF-bottle-s.webp', x: 351 / 1080, y: 176 / 1080, w: 379 / 1080, h: 630 / 1080 },
    "Blush": { id: '1798829444762705851', b: C26b97fe + 'Blush-bottle.webp', bg: C26b97fe + 'Blush-bg.webp', s: C26b97fe + 'Blush-bottle-s.webp', x: 240 / 1080, y: 247 / 1080, w: 600 / 1080, h: 559 / 1080 },
    "yelixir": { id: '1798830137085599368', b: C26b97fe + 'yelixir-bottle.webp', bg: C26b97fe + 'yelixir-bg.webp', s: C26b97fe + 'yelixir-bottle-s.webp', x: 248 / 1080, y: 176 / 1080, w: 585 / 1080, h: 630 / 1080 },
    "ameerat1": { id: '1798828602263350480', b: C26b97fe + 'ameerat1-bottle.webp', bg: C26b97fe + 'ameerat1-bg.webp', s: C26b97fe + 'ameerat1-bottle-s.webp', x: 240 / 1080, y: 222 / 1080, w: 600 / 1080, h: 584 / 1080 },
    "LeMaleElixir": { id: '1798828724060677771', b: C26b97fe + 'LeMaleElixir-bottle.webp', bg: C26b97fe + 'LeMaleElixir-bg.webp', s: C26b97fe + 'LeMaleElixir-bottle-s.webp', x: 401 / 1080, y: 176 / 1080, w: 278 / 1080, h: 630 / 1080 },
    "Paradigme": { id: '1798824251566988125', b: C26b97fe + 'Paradigme-bottle.webp', bg: C26b97fe + 'Paradigme-bg.webp', s: C26b97fe + 'Paradigme-bottle-s.webp', x: 240 / 1080, y: 231 / 1080, w: 600 / 1080, h: 575 / 1080 },
    "Exclusif": { id: '1798828642871477918', b: C26b97fe + 'Exclusif-bottle.webp', bg: C26b97fe + 'Exclusif-bg.webp', s: C26b97fe + 'Exclusif-bottle-s.webp', x: 240 / 1080, y: 188 / 1080, w: 600 / 1080, h: 618 / 1080 },
    "MercedesBenzSelect": { id: '1798826045380024577', b: C26b97fe + 'MercedesBenzSelect-bottle.webp', bg: C26b97fe + 'MercedesBenzSelect-bg.webp', s: C26b97fe + 'MercedesBenzSelect-bottle-s.webp', x: 259 / 1080, y: 176 / 1080, w: 562 / 1080, h: 630 / 1080 },
    "Frankel": { id: '1798829171542970094', b: C26b97fe + 'Frankel-bottle.webp', bg: C26b97fe + 'Frankel-bg.webp', s: C26b97fe + 'Frankel-bottle-s.webp', x: 465 / 1080, y: 176 / 1080, w: 150 / 1080, h: 630 / 1080 },
    "sideeffect": { id: '1798826464707948963', b: C26b97fe + 'sideeffect-bottle.webp', bg: C26b97fe + 'sideeffect-bg.webp', s: C26b97fe + 'sideeffect-bottle-s.webp', x: 273 / 1080, y: 176 / 1080, w: 535 / 1080, h: 630 / 1080 },
    "Signature": { id: '1798830055862571376', b: C26b97fe + 'Signature-bottle.webp', bg: C26b97fe + 'Signature-bg.webp', s: C26b97fe + 'Signature-bottle-s.webp', x: 401 / 1080, y: 176 / 1080, w: 279 / 1080, h: 630 / 1080 },
    "TheOnlyOne2": { id: '1798824440975527417', b: C26b97fe + 'TheOnlyOne2-bottle.webp', bg: C26b97fe + 'TheOnlyOne2-bg.webp', s: C26b97fe + 'TheOnlyOne2-bottle-s.webp', x: 240 / 1080, y: 223 / 1080, w: 600 / 1080, h: 583 / 1080 },
    "212VIPMenWins": { id: '1798827208851848204', b: C26b97fe + '212VIPMenWins-bottle.webp', bg: C26b97fe + '212VIPMenWins-bg.webp', s: C26b97fe + '212VIPMenWins-bottle-s.webp', x: 245 / 1080, y: 176 / 1080, w: 591 / 1080, h: 630 / 1080 },
    "212si": { id: '1798824738557020509', b: C26b97fe + '212si-bottle.webp', bg: C26b97fe + '212si-bg.webp', s: C26b97fe + '212si-bottle-s.webp', x: 267 / 1080, y: 176 / 1080, w: 547 / 1080, h: 630 / 1080 },
    "ombreparfum": { id: '1798829798813155467', b: C26b97fe + 'ombreparfum-bottle.webp', bg: C26b97fe + 'ombreparfum-bg.webp', s: C26b97fe + 'ombreparfum-bottle-s.webp', x: 240 / 1080, y: 295 / 1080, w: 600 / 1080, h: 511 / 1080 },
    "Society": { id: '1798824860294909784', b: C26b97fe + 'Society-bottle.webp', bg: C26b97fe + 'Society-bg.webp', s: C26b97fe + 'Society-bottle-s.webp', x: 240 / 1080, y: 238 / 1080, w: 600 / 1080, h: 568 / 1080 },
    "peach": { id: '1798829689872000860', b: C26b97fe + 'peach-bottle.webp', bg: C26b97fe + 'peach-bg.webp', s: C26b97fe + 'peach-bottle-s.webp', x: 258 / 1080, y: 176 / 1080, w: 564 / 1080, h: 630 / 1080 },
    "Nightselect": { id: '1798825293164506113', b: C26b97fe + 'Nightselect-bottle.webp', bg: C26b97fe + 'Nightselect-bg.webp', s: C26b97fe + 'Nightselect-bottle-s.webp', x: 246 / 1080, y: 176 / 1080, w: 588 / 1080, h: 630 / 1080 },
    "miniArmaniCode": { id: '1798824184095314929', b: C26b97fe + 'miniArmaniCode-bottle.webp', bg: C26b97fe + 'miniArmaniCode-bg.webp', s: C26b97fe + 'miniArmaniCode-bottle-s.webp', x: 405 / 1080, y: 232 / 1080, w: 270 / 1080, h: 574 / 1080 },
    "Sandalwood": { id: '1798826356481200687', b: C26b97fe + 'Sandalwood-bottle.webp', bg: C26b97fe + 'Sandalwood-bg.webp', s: C26b97fe + 'Sandalwood-bottle-s.webp', x: 240 / 1080, y: 329 / 1080, w: 600 / 1080, h: 477 / 1080 },
    "orcblack": { id: '1798824468025464988', b: C26b97fe + 'orcblack-bottle.webp', bg: C26b97fe + 'orcblack-bg.webp', s: C26b97fe + 'orcblack-bottle-s.webp', x: 267 / 1080, y: 176 / 1080, w: 546 / 1080, h: 630 / 1080 },
    "yysl": { id: '1798824400397601500', b: C26b97fe + 'yysl-bottle.webp', bg: C26b97fe + 'yysl-bg.webp', s: C26b97fe + 'yysl-bottle-s.webp', x: 252 / 1080, y: 176 / 1080, w: 576 / 1080, h: 630 / 1080 },
    "wanted1": { id: '1798827547146972237', b: C26b97fe + 'wanted1-bottle.webp', bg: C26b97fe + 'wanted1-bg.webp', s: C26b97fe + 'wanted1-bottle-s.webp', x: 240 / 1080, y: 232 / 1080, w: 600 / 1080, h: 574 / 1080 },
    "LadorBakhur": { id: '1798827912307320605', b: C26b97fe + 'LadorBakhur-bottle.webp', bg: C26b97fe + 'LadorBakhur-bg.webp', s: C26b97fe + 'LadorBakhur-bottle-s.webp', x: 442 / 1080, y: 176 / 1080, w: 197 / 1080, h: 630 / 1080 },
    "Poisonh": { id: '1798827195295446994', b: C26b97fe + 'Poisonh-bottle.webp', bg: C26b97fe + 'Poisonh-bg.webp', s: C26b97fe + 'Poisonh-bottle-s.webp', x: 240 / 1080, y: 425 / 1080, w: 600 / 1080, h: 381 / 1080 },
    "ysledt": { id: '1798826302480478006', b: C26b97fe + 'ysledt-bottle.webp', bg: C26b97fe + 'ysledt-bg.webp', s: C26b97fe + 'ysledt-bottle-s.webp', x: 295 / 1080, y: 176 / 1080, w: 491 / 1080, h: 630 / 1080 },
    "BlackOpiumExtreme": { id: '1798828427666123465', b: C26b97fe + 'BlackOpiumExtreme-bottle.webp', bg: C26b97fe + 'BlackOpiumExtreme-bg.webp', s: C26b97fe + 'BlackOpiumExtreme-bottle-s.webp', x: 240 / 1080, y: 386 / 1080, w: 600 / 1080, h: 420 / 1080 },
    "euphman": { id: '1798824072379159503', b: C26b97fe + 'euphman-bottle.webp', bg: C26b97fe + 'euphman-bg.webp', s: C26b97fe + 'euphman-bottle-s.webp', x: 240 / 1080, y: 427 / 1080, w: 600 / 1080, h: 379 / 1080 },
    "Hammer": { id: '1798825903968747123', b: C26b97fe + 'Hammer-bottle.webp', bg: C26b97fe + 'Hammer-bg.webp', s: C26b97fe + 'Hammer-bottle-s.webp', x: 240 / 1080, y: 287 / 1080, w: 600 / 1080, h: 519 / 1080 },
    "Powerfully": { id: '1798829852977088010', b: C26b97fe + 'Powerfully-bottle.webp', bg: C26b97fe + 'Powerfully-bg.webp', s: C26b97fe + 'Powerfully-bottle-s.webp', x: 240 / 1080, y: 329 / 1080, w: 600 / 1080, h: 477 / 1080 },
    "minerale": { id: '1798824156851498847', b: C26b97fe + 'minerale-bottle.webp', bg: C26b97fe + 'minerale-bg.webp', s: C26b97fe + 'minerale-bottle-s.webp', x: 240 / 1080, y: 334 / 1080, w: 600 / 1080, h: 472 / 1080 },
    "oud1": { id: '1798828264015467644', b: C26b97fe + 'oud1-bottle.webp', bg: C26b97fe + 'oud1-bg.webp', s: C26b97fe + 'oud1-bottle-s.webp', x: 426 / 1080, y: 176 / 1080, w: 228 / 1080, h: 630 / 1080 },
    "Velvet": { id: '1798827317077652023', b: C26b97fe + 'Velvet-bottle.webp', bg: C26b97fe + 'Velvet-bg.webp', s: C26b97fe + 'Velvet-bottle-s.webp', x: 306 / 1080, y: 176 / 1080, w: 469 / 1080, h: 630 / 1080 },
    "exmetal": { id: '1798826167462489351', b: C26b97fe + 'exmetal-bottle.webp', bg: C26b97fe + 'exmetal-bg.webp', s: C26b97fe + 'exmetal-bottle-s.webp', x: 240 / 1080, y: 258 / 1080, w: 600 / 1080, h: 548 / 1080 },
    "kingedp": { id: '1798827601189841389', b: C26b97fe + 'kingedp-bottle.webp', bg: C26b97fe + 'kingedp-bg.webp', s: C26b97fe + 'kingedp-bottle-s.webp', x: 254 / 1080, y: 176 / 1080, w: 573 / 1080, h: 630 / 1080 },
    "crystalnoir": { id: '1798830272316740681', b: C26b97fe + 'crystalnoir-bottle.webp', bg: C26b97fe + 'crystalnoir-bg.webp', s: C26b97fe + 'crystalnoir-bottle-s.webp', x: 240 / 1080, y: 206 / 1080, w: 600 / 1080, h: 600 / 1080 },
    "phantomparfum": { id: '1798824847112088002', b: C26b97fe + 'phantomparfum-bottle.webp', bg: C26b97fe + 'phantomparfum-bg.webp', s: C26b97fe + 'phantomparfum-bottle-s.webp', x: 240 / 1080, y: 255 / 1080, w: 600 / 1080, h: 551 / 1080 },
    "noirex": { id: '1798825333827962951', b: C26b97fe + 'noirex-bottle.webp', bg: C26b97fe + 'noirex-bg.webp', s: C26b97fe + 'noirex-bottle-s.webp', x: 240 / 1080, y: 233 / 1080, w: 600 / 1080, h: 573 / 1080 },
    "Pure": { id: '1798829730505057379', b: C26b97fe + 'Pure-bottle.webp', bg: C26b97fe + 'Pure-bg.webp', s: C26b97fe + 'Pure-bottle-s.webp', x: 240 / 1080, y: 404 / 1080, w: 600 / 1080, h: 402 / 1080 },
    "Fahrenheit": { id: '1798825009106232894', b: C26b97fe + 'Fahrenheit-bottle.webp', bg: C26b97fe + 'Fahrenheit-bg.webp', s: C26b97fe + 'Fahrenheit-bottle-s.webp', x: 299 / 1080, y: 176 / 1080, w: 482 / 1080, h: 630 / 1080 },
    "guccioud": { id: '1798829974726670685', b: C26b97fe + 'guccioud-bottle.webp', bg: C26b97fe + 'guccioud-bg.webp', s: C26b97fe + 'guccioud-bottle-s.webp', x: 240 / 1080, y: 195 / 1080, w: 600 / 1080, h: 611 / 1080 },
    "jpglemaleelixir": { id: '1798826478245081714', b: C26b97fe + 'jpglemaleelixir-bottle.webp', bg: C26b97fe + 'jpglemaleelixir-bg.webp', s: C26b97fe + 'jpglemaleelixir-bottle-s.webp', x: 300 / 1080, y: 176 / 1080, w: 480 / 1080, h: 630 / 1080 },
    "gucciguiltyedp": { id: '1798828805186819797', b: C26b97fe + 'gucciguiltyedp-bottle.webp', bg: C26b97fe + 'gucciguiltyedp-bg.webp', s: C26b97fe + 'gucciguiltyedp-bottle-s.webp', x: 240 / 1080, y: 274 / 1080, w: 600 / 1080, h: 532 / 1080 },
    "tobbacovan": { id: '1798824900864591751', b: C26b97fe + 'tobbacovan-bottle.webp', bg: C26b97fe + 'tobbacovan-bg.webp', s: C26b97fe + 'tobbacovan-bottle-s.webp', x: 245 / 1080, y: 176 / 1080, w: 590 / 1080, h: 630 / 1080 },
    "Secret": { id: '1798826505309377363', b: C26b97fe + 'Secret-bottle.webp', bg: C26b97fe + 'Secret-bg.webp', s: C26b97fe + 'Secret-bottle-s.webp', x: 278 / 1080, y: 176 / 1080, w: 524 / 1080, h: 630 / 1080 },
    "dylanfemme": { id: '1798828927179080707', b: C26b97fe + 'dylanfemme-bottle.webp', bg: C26b97fe + 'dylanfemme-bg.webp', s: C26b97fe + 'dylanfemme-bottle-s.webp', x: 290 / 1080, y: 176 / 1080, w: 501 / 1080, h: 630 / 1080 },
    "Libre0": { id: '1798829893550835737', b: C26b97fe + 'Libre0-bottle.webp', bg: C26b97fe + 'Libre0-bg.webp', s: C26b97fe + 'Libre0-bottle-s.webp', x: 252 / 1080, y: 176 / 1080, w: 577 / 1080, h: 630 / 1080 },
    "Gentleman": { id: '1798824305620469497', b: C26b97fe + 'Gentleman-bottle.webp', bg: C26b97fe + 'Gentleman-bg.webp', s: C26b97fe + 'Gentleman-bottle-s.webp', x: 240 / 1080, y: 225 / 1080, w: 600 / 1080, h: 581 / 1080 },
    "montleg": { id: '1798824955017081927', b: C26b97fe + 'montleg-bottle.webp', bg: C26b97fe + 'montleg-bg.webp', s: C26b97fe + 'montleg-bottle-s.webp', x: 240 / 1080, y: 352 / 1080, w: 600 / 1080, h: 454 / 1080 },
    "onlyone": { id: '1798824373367480752', b: C26b97fe + 'onlyone-bottle.webp', bg: C26b97fe + 'onlyone-bg.webp', s: C26b97fe + 'onlyone-bottle-s.webp', x: 240 / 1080, y: 322 / 1080, w: 600 / 1080, h: 484 / 1080 },
    "Oudboss": { id: '1798828710507533637', b: C26b97fe + 'Oudboss-bottle.webp', bg: C26b97fe + 'Oudboss-bg.webp', s: C26b97fe + 'Oudboss-bottle-s.webp', x: 245 / 1080, y: 176 / 1080, w: 591 / 1080, h: 630 / 1080 },
    "Illicit": { id: '1798824386889738037', b: C26b97fe + 'Illicit-bottle.webp', bg: C26b97fe + 'Illicit-bg.webp', s: C26b97fe + 'Illicit-bottle-s.webp', x: 240 / 1080, y: 285 / 1080, w: 600 / 1080, h: 521 / 1080 },
    "ombre": { id: '1798824346319482654', b: C26b97fe + 'ombre-bottle.webp', bg: C26b97fe + 'ombre-bg.webp', s: C26b97fe + 'ombre-bottle-s.webp', x: 253 / 1080, y: 176 / 1080, w: 574 / 1080, h: 630 / 1080 },
    "darkleather": { id: '1798827303514897720', b: C26b97fe + 'darkleather-bottle.webp', bg: C26b97fe + 'darkleather-bg.webp', s: C26b97fe + 'darkleather-bottle-s.webp', x: 240 / 1080, y: 328 / 1080, w: 600 / 1080, h: 478 / 1080 },
    "pureblack": { id: '1798829377111050904', b: C26b97fe + 'pureblack-bottle.webp', bg: C26b97fe + 'pureblack-bg.webp', s: C26b97fe + 'pureblack-bottle-s.webp', x: 240 / 1080, y: 362 / 1080, w: 600 / 1080, h: 444 / 1080 },
    "Night": { id: '1798827641762545698', b: C26b97fe + 'Night-bottle.webp', bg: C26b97fe + 'Night-bg.webp', s: C26b97fe + 'Night-bottle-s.webp', x: 240 / 1080, y: 290 / 1080, w: 600 / 1080, h: 516 / 1080 },
    "2018": { id: '1798828128633551164', b: C26b97fe + '2018-bottle.webp', bg: C26b97fe + '2018-bg.webp', s: C26b97fe + '2018-bottle-s.webp', x: 240 / 1080, y: 262 / 1080, w: 600 / 1080, h: 544 / 1080 },
    "Lacquer": { id: '1798826004790275161', b: C26b97fe + 'Lacquer-bottle.webp', bg: C26b97fe + 'Lacquer-bg.webp', s: C26b97fe + 'Lacquer-bottle-s.webp', x: 255 / 1080, y: 176 / 1080, w: 571 / 1080, h: 630 / 1080 },
    "Opium": { id: '1798830015297775270', b: C26b97fe + 'Opium-bottle.webp', bg: C26b97fe + 'Opium-bg.webp', s: C26b97fe + 'Opium-bottle-s.webp', x: 240 / 1080, y: 360 / 1080, w: 600 / 1080, h: 446 / 1080 },
    "lemaleleparfum": { id: '1798825590713227078', b: C26b97fe + 'lemaleleparfum-bottle.webp', bg: C26b97fe + 'lemaleleparfum-bg.webp', s: C26b97fe + 'lemaleleparfum-bottle-s.webp', x: 278 / 1080, y: 176 / 1080, w: 525 / 1080, h: 630 / 1080 },
    "botnight": { id: '1798824630343769084', b: C26b97fe + 'botnight-bottle.webp', bg: C26b97fe + 'botnight-bg.webp', s: C26b97fe + 'botnight-bottle-s.webp', x: 240 / 1080, y: 199 / 1080, w: 600 / 1080, h: 607 / 1080 },
    "Parfumyou": { id: '1798825063251390713', b: C26b97fe + 'Parfumyou-bottle.webp', bg: C26b97fe + 'Parfumyou-bg.webp', s: C26b97fe + 'Parfumyou-bottle-s.webp', x: 240 / 1080, y: 334 / 1080, w: 600 / 1080, h: 472 / 1080 },
    "layton": { id: '1798828412894143764', b: C26b97fe + 'layton-bottle.webp', bg: C26b97fe + 'layton-bg.webp', s: C26b97fe + 'layton-bottle-s.webp', x: 240 / 1080, y: 271 / 1080, w: 600 / 1080, h: 535 / 1080 },
    "bleuchanel": { id: '1798824927927140902', b: C26b97fe + 'bleuchanel-bottle.webp', bg: C26b97fe + 'bleuchanel-bg.webp', s: C26b97fe + 'bleuchanel-bottle-s.webp', x: 240 / 1080, y: 307 / 1080, w: 600 / 1080, h: 499 / 1080 },
    "Passione": { id: '1798825090254300893', b: C708e128 + 'Passione-bottle.webp', bg: C708e128 + 'Passione-bg.webp', s: C708e128 + 'Passione-bottle-s.webp', x: 298 / 1080, y: 176 / 1080, w: 484 / 1080, h: 630 / 1080 },
    "1elixir": { id: '1798826383601128920', b: C708e128 + '1elixir-bottle.webp', bg: C708e128 + '1elixir-bg.webp', s: C708e128 + '1elixir-bottle-s.webp', x: 245 / 1080, y: 176 / 1080, w: 590 / 1080, h: 630 / 1080 },
    "tob50": { id: '1798825944501256849', b: C708e128 + 'tob50-bottle.webp', bg: C708e128 + 'tob50-bg.webp', s: C708e128 + 'tob50-bottle-s.webp', x: 310 / 1080, y: 176 / 1080, w: 460 / 1080, h: 630 / 1080 },
    "mRoyal": { id: '1798826992385098905', b: C708e128 + 'mRoyal-bottle.webp', bg: C708e128 + 'mRoyal-bg.webp', s: C708e128 + 'mRoyal-bottle-s.webp', x: 286 / 1080, y: 176 / 1080, w: 509 / 1080, h: 630 / 1080 },
    "Prick": { id: '1798830123496815399', b: C708e128 + 'Prick-bottle.webp', bg: C708e128 + 'Prick-bg.webp', s: C708e128 + 'Prick-bottle-s.webp', x: 240 / 1080, y: 219 / 1080, w: 600 / 1080, h: 587 / 1080 },
    "Oriana": { id: '1798826789441869745', b: C708e128 + 'Oriana-bottle.webp', bg: C708e128 + 'Oriana-bg.webp', s: C708e128 + 'Oriana-bottle-s.webp', x: 240 / 1080, y: 185 / 1080, w: 600 / 1080, h: 621 / 1080 },
    "AlienMugler": { id: '1798825768753769235', b: C708e128 + 'AlienMugler-bottle.webp', bg: C708e128 + 'AlienMugler-bg.webp', s: C708e128 + 'AlienMugler-bottle-s.webp', x: 241 / 1080, y: 176 / 1080, w: 598 / 1080, h: 630 / 1080 },
    "mill": { id: '1798829617020532590', b: C708e128 + 'mill-bottle.webp', bg: C708e128 + 'mill-bg.webp', s: C708e128 + 'mill-bottle-s.webp', x: 271 / 1080, y: 176 / 1080, w: 538 / 1080, h: 630 / 1080 },
    "Editionxmas": { id: '1798825782172767840', b: C70a1fd1 + 'Editionxmas-bottle.webp', bg: C70a1fd1 + 'Editionxmas-bg.webp', s: C70a1fd1 + 'Editionxmas-bottle-s.webp', x: 240 / 1080, y: 177 / 1080, w: 600 / 1080, h: 629 / 1080 },
    "dgRose": { id: '1798824224551943083', b: C18e02b8 + 'dgRose-bottle.webp', bg: C18e02b8 + 'dgRose-bg.webp', s: C18e02b8 + 'dgRose-bottle-s.webp', x: 240 / 1080, y: 532 / 1080, w: 600 / 1080, h: 274 / 1080 },
    "the1women": { id: '1798828845865112343', b: Cc6d94a1 + 'the1women-bottle.webp', bg: Cc6d94a1 + 'the1women-bg.webp', s: Cc6d94a1 + 'the1women-bottle-s.webp', x: 241 / 1080, y: 510 / 1080, w: 599 / 1080, h: 296 / 1080 },
    "olympeahigh": { id: '1798826911176061735', b: C01f45e9 + 'olympeahigh-bottle.webp', bg: C01f45e9 + 'olympeahigh-bg.webp', s: C01f45e9 + 'olympeahigh-bottle-s.webp', x: 240 / 1080, y: 351 / 1080, w: 600 / 1080, h: 455 / 1080 },
    "siblack1": { id: '1798824102757881852', b: C01f45e9 + 'siblack1-bottle.webp', bg: C01f45e9 + 'siblack1-bg.webp', s: C01f45e9 + 'siblack1-bottle-s.webp', x: 260 / 1080, y: 176 / 1080, w: 560 / 1080, h: 630 / 1080 },
    "Absolujpg": { id: '1798829539573895062', b: C01f45e9 + 'Absolujpg-bottle.webp', bg: C01f45e9 + 'Absolujpg-bg.webp', s: C01f45e9 + 'Absolujpg-bottle-s.webp', x: 399 / 1080, y: 176 / 1080, w: 282 / 1080, h: 630 / 1080 },
    "Tango": { id: '1798824454524266055', b: C01f45e9 + 'Tango-bottle.webp', bg: C01f45e9 + 'Tango-bg.webp', s: C01f45e9 + 'Tango-bottle-s.webp', x: 272 / 1080, y: 176 / 1080, w: 536 / 1080, h: 630 / 1080 },
    "Terrible": { id: '1798828696997962992', b: C01f45e9 + 'Terrible-bottle.webp', bg: C01f45e9 + 'Terrible-bg.webp', s: C01f45e9 + 'Terrible-bottle-s.webp', x: 314 / 1080, y: 176 / 1080, w: 453 / 1080, h: 630 / 1080 },
    "Mysteriousnight": { id: '1798828115149204696', b: C01f45e9 + 'Mysteriousnight-bottle.webp', bg: C01f45e9 + 'Mysteriousnight-bg.webp', s: C01f45e9 + 'Mysteriousnight-bottle-s.webp', x: 240 / 1080, y: 335 / 1080, w: 600 / 1080, h: 471 / 1080 },
    "NO5ch": { id: '1798827858107013012', b: C01f45e9 + 'NO5ch-bottle.webp', bg: C01f45e9 + 'NO5ch-bg.webp', s: C01f45e9 + 'NO5ch-bottle-s.webp', x: 375 / 1080, y: 176 / 1080, w: 331 / 1080, h: 630 / 1080 },
    "donnaborninroma": { id: '1798828439948168616', b: C01f45e9 + 'donnaborninroma-bottle.webp', bg: C01f45e9 + 'donnaborninroma-bg.webp', s: C01f45e9 + 'donnaborninroma-bottle-s.webp', x: 240 / 1080, y: 400 / 1080, w: 600 / 1080, h: 406 / 1080 },
    "Pistachio": { id: '1798824116260374379', b: C01f45e9 + 'Pistachio-bottle.webp', bg: C01f45e9 + 'Pistachio-bg.webp', s: C01f45e9 + 'Pistachio-bottle-s.webp', x: 380 / 1080, y: 176 / 1080, w: 320 / 1080, h: 630 / 1080 },
    "babycat": { id: '1798824657393071292', b: C01f45e9 + 'babycat-bottle.webp', bg: C01f45e9 + 'babycat-bg.webp', s: C01f45e9 + 'babycat-bottle-s.webp', x: 271 / 1080, y: 176 / 1080, w: 538 / 1080, h: 630 / 1080 },
    "Essentiel": { id: '1798830042309569465', b: C1c6d279 + 'Essentiel-bottle.webp', bg: C1c6d279 + 'Essentiel-bg.webp', s: C1c6d279 + 'Essentiel-bottle-s.webp', x: 240 / 1080, y: 323 / 1080, w: 600 / 1080, h: 483 / 1080 },
    "Platine": { id: '1798827817611967316', b: C1c6d279 + 'Platine-bottle.webp', bg: C1c6d279 + 'Platine-bg.webp', s: C1c6d279 + 'Platine-bottle-s.webp', x: 240 / 1080, y: 229 / 1080, w: 600 / 1080, h: 577 / 1080 },
    "bynight": { id: '1798824427484610460', b: C1c6d279 + 'bynight-bottle.webp', bg: C1c6d279 + 'bynight-bg.webp', s: C1c6d279 + 'bynight-bottle-s.webp', x: 301 / 1080, y: 176 / 1080, w: 478 / 1080, h: 630 / 1080 },
    "redblack": { id: '1798829118212292090', b: C1c6d279 + 'redblack-bottle.webp', bg: C1c6d279 + 'redblack-bg.webp', s: C1c6d279 + 'redblack-bottle-s.webp', x: 240 / 1080, y: 193 / 1080, w: 600 / 1080, h: 613 / 1080 },
    "Tendre": { id: '1798823875249003392', b: C1c6d279 + 'Tendre-bottle.webp', bg: C1c6d279 + 'Tendre-bg.webp', s: C1c6d279 + 'Tendre-bottle-s.webp', x: 240 / 1080, y: 343 / 1080, w: 600 / 1080, h: 463 / 1080 },
    "allurecologne": { id: '1798825482529889038', b: C1c6d279 + 'allurecologne-bottle.webp', bg: C1c6d279 + 'allurecologne-bg.webp', s: C1c6d279 + 'allurecologne-bottle-s.webp', x: 240 / 1080, y: 351 / 1080, w: 600 / 1080, h: 455 / 1080 },
    "Luminous": { id: '1798826560092910434', b: C1c6d279 + 'Luminous-bottle.webp', bg: C1c6d279 + 'Luminous-bg.webp', s: C1c6d279 + 'Luminous-bottle-s.webp', x: 240 / 1080, y: 320 / 1080, w: 600 / 1080, h: 486 / 1080 },
    "Latte": { id: '1798828480497433266', b: C1c6d279 + 'Latte-bottle.webp', bg: C1c6d279 + 'Latte-bg.webp', s: C1c6d279 + 'Latte-bottle-s.webp', x: 240 / 1080, y: 203 / 1080, w: 600 / 1080, h: 603 / 1080 },
    "gissah": { id: '1798827411766203157', b: C1c6d279 + 'gissah-bottle.webp', bg: C1c6d279 + 'gissah-bg.webp', s: C1c6d279 + 'gissah-bottle-s.webp', x: 331 / 1080, y: 176 / 1080, w: 419 / 1080, h: 630 / 1080 },
    "prada": { id: '1798824873919308407', b: C1c6d279 + 'prada-bottle.webp', bg: C1c6d279 + 'prada-bg.webp', s: C1c6d279 + 'prada-bottle-s.webp', x: 240 / 1080, y: 493 / 1080, w: 600 / 1080, h: 313 / 1080 },
    "glitter": { id: '1798824481649801068', b: C1c6d279 + 'glitter-bottle.webp', bg: C1c6d279 + 'glitter-bg.webp', s: C1c6d279 + 'glitter-bottle-s.webp', x: 268 / 1080, y: 176 / 1080, w: 545 / 1080, h: 630 / 1080 },
    "waha": { id: '1798826099484631402', b: C1c6d279 + 'waha-bottle.webp', bg: C1c6d279 + 'waha-bg.webp', s: C1c6d279 + 'waha-bottle-s.webp', x: 240 / 1080, y: 269 / 1080, w: 600 / 1080, h: 537 / 1080 },
    "aura": { id: '1798824711485884435', b: C1c6d279 + 'aura-bottle.webp', bg: C1c6d279 + 'aura-bg.webp', s: C1c6d279 + 'aura-bottle-s.webp', x: 411 / 1080, y: 176 / 1080, w: 258 / 1080, h: 630 / 1080 },
    "colt": { id: '1798827790499143745', b: C1c6d279 + 'colt-bottle.webp', bg: C1c6d279 + 'colt-bg.webp', s: C1c6d279 + 'colt-bottle-s.webp', x: 467 / 1080, y: 176 / 1080, w: 147 / 1080, h: 630 / 1080 },
    "EgyptianSmoke": { id: '1798828236963784764', b: C1c6d279 + 'EgyptianSmoke-bottle.webp', bg: C1c6d279 + 'EgyptianSmoke-bg.webp', s: C1c6d279 + 'EgyptianSmoke-bottle-s.webp', x: 263 / 1080, y: 176 / 1080, w: 554 / 1080, h: 630 / 1080 },
    "blushburb": { id: '1798826031908366975', b: C1c6d279 + 'blushburb-bottle.webp', bg: C1c6d279 + 'blushburb-bg.webp', s: C1c6d279 + 'blushburb-bottle-s.webp', x: 240 / 1080, y: 377 / 1080, w: 600 / 1080, h: 429 / 1080 },
    "Imagination": { id: '1798825728575055299', b: C1c6d279 + 'Imagination-bottle.webp', bg: C1c6d279 + 'Imagination-bg.webp', s: C1c6d279 + 'Imagination-bottle-s.webp', x: 409 / 1080, y: 176 / 1080, w: 263 / 1080, h: 630 / 1080 },
    "Kahilan": { id: '1798828968457057064', b: C1c6d279 + 'Kahilan-bottle.webp', bg: C1c6d279 + 'Kahilan-bg.webp', s: C1c6d279 + 'Kahilan-bottle-s.webp', x: 414 / 1080, y: 176 / 1080, w: 253 / 1080, h: 630 / 1080 },
    "ice": { id: '1798829280574576281', b: C1c6d279 + 'ice-bottle.webp', bg: C1c6d279 + 'ice-bg.webp', s: C1c6d279 + 'ice-bottle-s.webp', x: 360 / 1080, y: 176 / 1080, w: 361 / 1080, h: 630 / 1080 },
    "BlackDiamondIncense": { id: '1798826884159931895', b: C1c6d279 + 'BlackDiamondIncense-bottle.webp', bg: C1c6d279 + 'BlackDiamondIncense-bg.webp', s: C1c6d279 + 'BlackDiamondIncense-bottle-s.webp', x: 444 / 1080, y: 176 / 1080, w: 193 / 1080, h: 630 / 1080 },
    "Sakura": { id: '1798826924734506720', b: C1c6d279 + 'Sakura-bottle.webp', bg: C1c6d279 + 'Sakura-bg.webp', s: C1c6d279 + 'Sakura-bottle-s.webp', x: 443 / 1080, y: 176 / 1080, w: 195 / 1080, h: 630 / 1080 },
    "BlueDiamondAqua": { id: '1798824211007030046', b: C1c6d279 + 'BlueDiamondAqua-bottle.webp', bg: C1c6d279 + 'BlueDiamondAqua-bg.webp', s: C1c6d279 + 'BlueDiamondAqua-bottle-s.webp', x: 446 / 1080, y: 176 / 1080, w: 189 / 1080, h: 630 / 1080 },
    "Turath": { id: '1798829198551237777', b: C1c6d279 + 'Turath-bottle.webp', bg: C1c6d279 + 'Turath-bg.webp', s: C1c6d279 + 'Turath-bottle-s.webp', x: 334 / 1080, y: 176 / 1080, w: 412 / 1080, h: 630 / 1080 },
    "Regent": { id: '1798829322995766549', b: C1c6d279 + 'Regent-bottle.webp', bg: C1c6d279 + 'Regent-bg.webp', s: C1c6d279 + 'Regent-bottle-s.webp', x: 443 / 1080, y: 176 / 1080, w: 195 / 1080, h: 630 / 1080 },
    "Blueberry": { id: '1798825184955937990', b: C1c6d279 + 'Blueberry-bottle.webp', bg: C1c6d279 + 'Blueberry-bg.webp', s: C1c6d279 + 'Blueberry-bottle-s.webp', x: 359 / 1080, y: 176 / 1080, w: 362 / 1080, h: 630 / 1080 },
    "Purple": { id: '1798827005891591787', b: C1c6d279 + 'Purple-bottle.webp', bg: C1c6d279 + 'Purple-bg.webp', s: C1c6d279 + 'Purple-bottle-s.webp', x: 444 / 1080, y: 176 / 1080, w: 193 / 1080, h: 630 / 1080 },
    "Emerald": { id: '1798824562713306283', b: C1c6d279 + 'Emerald-bottle.webp', bg: C1c6d279 + 'Emerald-bg.webp', s: C1c6d279 + 'Emerald-bottle-s.webp', x: 442 / 1080, y: 176 / 1080, w: 196 / 1080, h: 630 / 1080 },
    "pacifichill": { id: '1798824576242678604', b: C1c6d279 + 'pacifichill-bottle.webp', bg: C1c6d279 + 'pacifichill-bg.webp', s: C1c6d279 + 'pacifichill-bottle-s.webp', x: 240 / 1080, y: 306 / 1080, w: 600 / 1080, h: 500 / 1080 },
    "qamar": { id: '1798830164065889461', b: C1c6d279 + 'qamar-bottle.webp', bg: C1c6d279 + 'qamar-bg.webp', s: C1c6d279 + 'qamar-bottle-s.webp', x: 359 / 1080, y: 176 / 1080, w: 363 / 1080, h: 630 / 1080 },
    "ArrogateGirl": { id: '1798825496088321030', b: C1c6d279 + 'ArrogateGirl-bottle.webp', bg: C1c6d279 + 'ArrogateGirl-bg.webp', s: C1c6d279 + 'ArrogateGirl-bottle-s.webp', x: 439 / 1080, y: 176 / 1080, w: 203 / 1080, h: 630 / 1080 },
    "Shuhrah": { id: '1798827465868568827', b: C1c6d279 + 'Shuhrah-bottle.webp', bg: C1c6d279 + 'Shuhrah-bg.webp', s: C1c6d279 + 'Shuhrah-bottle-s.webp', x: 350 / 1080, y: 176 / 1080, w: 381 / 1080, h: 630 / 1080 },
    "erbapura": { id: '1798825577166555776', b: C1c6d279 + 'erbapura-bottle.webp', bg: C1c6d279 + 'erbapura-bg.webp', s: C1c6d279 + 'erbapura-bottle-s.webp', x: 367 / 1080, y: 176 / 1080, w: 346 / 1080, h: 630 / 1080 },
    "accento": { id: '1798830339953962772', b: C1c6d279 + 'accento-bottle.webp', bg: C1c6d279 + 'accento-bg.webp', s: C1c6d279 + 'accento-bottle-s.webp', x: 367 / 1080, y: 176 / 1080, w: 346 / 1080, h: 630 / 1080 },
    "ArrogatePink": { id: '1798826721717287038', b: C1c6d279 + 'ArrogatePink-bottle.webp', bg: C1c6d279 + 'ArrogatePink-bg.webp', s: C1c6d279 + 'ArrogatePink-bottle-s.webp', x: 450 / 1080, y: 176 / 1080, w: 180 / 1080, h: 630 / 1080 },
    "out": { id: '1798829839476428554', b: C1c6d279 + 'out-bottle.webp', bg: C1c6d279 + 'out-bg.webp', s: C1c6d279 + 'out-bottle-s.webp', x: 409 / 1080, y: 176 / 1080, w: 263 / 1080, h: 630 / 1080 },
    "Symphony": { id: '1798829744730924453', b: C1c6d279 + 'Symphony-bottle.webp', bg: C1c6d279 + 'Symphony-bg.webp', s: C1c6d279 + 'Symphony-bottle-s.webp', x: 406 / 1080, y: 176 / 1080, w: 268 / 1080, h: 630 / 1080 },
    "400knots": { id: '1798829630502184381', b: C1c6d279 + '400knots-bottle.webp', bg: C1c6d279 + '400knots-bg.webp', s: C1c6d279 + '400knots-bottle-s.webp', x: 399 / 1080, y: 176 / 1080, w: 283 / 1080, h: 630 / 1080 },
    "afternoonswim": { id: '1798825022627949268', b: C1c6d279 + 'afternoonswim-bottle.webp', bg: C1c6d279 + 'afternoonswim-bg.webp', s: C1c6d279 + 'afternoonswim-bottle-s.webp', x: 240 / 1080, y: 302 / 1080, w: 600 / 1080, h: 504 / 1080 },
    "Rosee": { id: '1798830326415884925', b: C1c6d279 + 'Rosee-bottle.webp', bg: C1c6d279 + 'Rosee-bg.webp', s: C1c6d279 + 'Rosee-bottle-s.webp', x: 241 / 1080, y: 176 / 1080, w: 598 / 1080, h: 630 / 1080 },
    "honorglory": { id: '1798825117321851535', b: C1c6d279 + 'honorglory-bottle.webp', bg: C1c6d279 + 'honorglory-bg.webp', s: C1c6d279 + 'honorglory-bottle-s.webp', x: 240 / 1080, y: 275 / 1080, w: 600 / 1080, h: 531 / 1080 },
    "golddonna": { id: '1798826248292740768', b: C1c6d279 + 'golddonna-bottle.webp', bg: C1c6d279 + 'golddonna-bg.webp', s: C1c6d279 + 'golddonna-bottle-s.webp', x: 240 / 1080, y: 360 / 1080, w: 600 / 1080, h: 446 / 1080 },
    "dazzling": { id: '1798825320283248571', b: C1c6d279 + 'dazzling-bottle.webp', bg: C1c6d279 + 'dazzling-bg.webp', s: C1c6d279 + 'dazzling-bottle-s.webp', x: 274 / 1080, y: 176 / 1080, w: 533 / 1080, h: 630 / 1080 },
    "Althair": { id: '1798824995586377344', b: C1c6d279 + 'Althair-bottle.webp', bg: C1c6d279 + 'Althair-bg.webp', s: C1c6d279 + 'Althair-bottle-s.webp', x: 240 / 1080, y: 209 / 1080, w: 600 / 1080, h: 597 / 1080 },
    "Fantasmagory": { id: '1798829648951443048', b: C1c6d279 + 'Fantasmagory-bottle.webp', bg: C1c6d279 + 'Fantasmagory-bg.webp', s: C1c6d279 + 'Fantasmagory-bottle-s.webp', x: 394 / 1080, y: 176 / 1080, w: 292 / 1080, h: 630 / 1080 },
    "donnaintense": { id: '1798829880043375154', b: C1c6d279 + 'donnaintense-bottle.webp', bg: C1c6d279 + 'donnaintense-bg.webp', s: C1c6d279 + 'donnaintense-bottle-s.webp', x: 240 / 1080, y: 396 / 1080, w: 600 / 1080, h: 410 / 1080 },
    "angelshare": { id: '1798826640615566574', b: C1c6d279 + 'angelshare-bottle.webp', bg: C1c6d279 + 'angelshare-bg.webp', s: C1c6d279 + 'angelshare-bottle-s.webp', x: 240 / 1080, y: 420 / 1080, w: 600 / 1080, h: 386 / 1080 },
    "energy": { id: '1798830110012963161', b: C1c6d279 + 'energy-bottle.webp', bg: C1c6d279 + 'energy-bg.webp', s: C1c6d279 + 'energy-bottle-s.webp', x: 240 / 1080, y: 319 / 1080, w: 600 / 1080, h: 487 / 1080 },
    "bloomintense": { id: '1798829036312276984', b: C1c6d279 + 'bloomintense-bottle.webp', bg: C1c6d279 + 'bloomintense-bg.webp', s: C1c6d279 + 'bloomintense-bottle-s.webp', x: 240 / 1080, y: 288 / 1080, w: 600 / 1080, h: 518 / 1080 },
    "Spices": { id: '1798828061009928616', b: C1c6d279 + 'Spices-bottle.webp', bg: C1c6d279 + 'Spices-bg.webp', s: C1c6d279 + 'Spices-bottle-s.webp', x: 240 / 1080, y: 335 / 1080, w: 600 / 1080, h: 471 / 1080 },
    "VersaceErosEaudeParfum": { id: '1798827871701664652', b: C1c6d279 + 'VersaceErosEaudeParfum-bottle.webp', bg: C1c6d279 + 'VersaceErosEaudeParfum-bg.webp', s: C1c6d279 + 'VersaceErosEaudeParfum-bottle-s.webp', x: 240 / 1080, y: 356 / 1080, w: 600 / 1080, h: 450 / 1080 },
    "heroedt": { id: '1798827533531991780', b: C1c6d279 + 'heroedt-bottle.webp', bg: C1c6d279 + 'heroedt-bg.webp', s: C1c6d279 + 'heroedt-bottle-s.webp', x: 240 / 1080, y: 368 / 1080, w: 600 / 1080, h: 438 / 1080 },
    "Love": { id: '1798825212014752948', b: C1c6d279 + 'Love-bottle.webp', bg: C1c6d279 + 'Love-bg.webp', s: C1c6d279 + 'Love-bottle-s.webp', x: 240 / 1080, y: 349 / 1080, w: 600 / 1080, h: 457 / 1080 },
    "godoffire": { id: '1798829526043507585', b: C1c6d279 + 'godoffire-bottle.webp', bg: C1c6d279 + 'godoffire-bg.webp', s: C1c6d279 + 'godoffire-bottle-s.webp', x: 266 / 1080, y: 176 / 1080, w: 549 / 1080, h: 630 / 1080 },
    "sedly": { id: '1798825977706190269', b: C1c6d279 + 'sedly-bottle.webp', bg: C1c6d279 + 'sedly-bg.webp', s: C1c6d279 + 'sedly-bottle-s.webp', x: 240 / 1080, y: 236 / 1080, w: 600 / 1080, h: 570 / 1080 },
    "beau1": { id: '1798827262977238634', b: C1c6d279 + 'beau1-bottle.webp', bg: C1c6d279 + 'beau1-bg.webp', s: C1c6d279 + 'beau1-bottle-s.webp', x: 294 / 1080, y: 176 / 1080, w: 492 / 1080, h: 630 / 1080 },
    "Freeze": { id: '1798829336517536966', b: C1c6d279 + 'Freeze-bottle.webp', bg: C1c6d279 + 'Freeze-bg.webp', s: C1c6d279 + 'Freeze-bottle-s.webp', x: 240 / 1080, y: 340 / 1080, w: 600 / 1080, h: 466 / 1080 },
    "phantomintense": { id: '1798824941470540806', b: C1c6d279 + 'phantomintense-bottle.webp', bg: C1c6d279 + 'phantomintense-bg.webp', s: C1c6d279 + 'phantomintense-bottle-s.webp', x: 240 / 1080, y: 309 / 1080, w: 600 / 1080, h: 497 / 1080 },
    "instant": { id: '1798827114141582955', b: C1c6d279 + 'instant-bottle.webp', bg: C1c6d279 + 'instant-bg.webp', s: C1c6d279 + 'instant-bottle-s.webp', x: 240 / 1080, y: 413 / 1080, w: 600 / 1080, h: 393 / 1080 },
    "miyake": { id: '1798827438846391142', b: C1c6d279 + 'miyake-bottle.webp', bg: C1c6d279 + 'miyake-bg.webp', s: C1c6d279 + 'miyake-bottle-s.webp', x: 283 / 1080, y: 176 / 1080, w: 515 / 1080, h: 630 / 1080 },
    "fakhar": { id: '1798828182761931174', b: C1c6d279 + 'fakhar-bottle.webp', bg: C1c6d279 + 'fakhar-bg.webp', s: C1c6d279 + 'fakhar-bottle-s.webp', x: 240 / 1080, y: 208 / 1080, w: 600 / 1080, h: 598 / 1080 },
    "erosfemme": { id: '1798827371181908484', b: C1c6d279 + 'erosfemme-bottle.webp', bg: C1c6d279 + 'erosfemme-bg.webp', s: C1c6d279 + 'erosfemme-bottle-s.webp', x: 240 / 1080, y: 311 / 1080, w: 600 / 1080, h: 495 / 1080 },
    "iconabs": { id: '1798829417749055243', b: C1c6d279 + 'iconabs-bottle.webp', bg: C1c6d279 + 'iconabs-bg.webp', s: C1c6d279 + 'iconabs-bottle-s.webp', x: 240 / 1080, y: 193 / 1080, w: 600 / 1080, h: 613 / 1080 },
    "Purpose": { id: '1798828101617660159', b: C1c6d279 + 'Purpose-bottle.webp', bg: C1c6d279 + 'Purpose-bg.webp', s: C1c6d279 + 'Purpose-bottle-s.webp', x: 240 / 1080, y: 340 / 1080, w: 600 / 1080, h: 466 / 1080 },
    "youtobbaco": { id: '1798828656405741476', b: C1c6d279 + 'youtobbaco-bottle.webp', bg: C1c6d279 + 'youtobbaco-bg.webp', s: C1c6d279 + 'youtobbaco-bottle-s.webp', x: 240 / 1080, y: 329 / 1080, w: 600 / 1080, h: 477 / 1080 },
    "extremeallure": { id: '1798826207726232207', b: C1c6d279 + 'extremeallure-bottle.webp', bg: C1c6d279 + 'extremeallure-bg.webp', s: C1c6d279 + 'extremeallure-bottle-s.webp', x: 240 / 1080, y: 280 / 1080, w: 600 / 1080, h: 526 / 1080 },
    "Spicebomb": { id: '1798830299383538318', b: C1c6d279 + 'Spicebomb-bottle.webp', bg: C1c6d279 + 'Spicebomb-bg.webp', s: C1c6d279 + 'Spicebomb-bottle-s.webp', x: 240 / 1080, y: 292 / 1080, w: 600 / 1080, h: 514 / 1080 },
    "enrose": { id: '1798824819722549876', b: C1c6d279 + 'enrose-bottle.webp', bg: C1c6d279 + 'enrose-bg.webp', s: C1c6d279 + 'enrose-bottle-s.webp', x: 240 / 1080, y: 206 / 1080, w: 600 / 1080, h: 600 / 1080 },
    "florabygucci": { id: '1798827222409095752', b: C1c6d279 + 'florabygucci-bottle.webp', bg: C1c6d279 + 'florabygucci-bg.webp', s: C1c6d279 + 'florabygucci-bottle-s.webp', x: 264 / 1080, y: 176 / 1080, w: 553 / 1080, h: 630 / 1080 },
    "Naxos": { id: '1798829719273644347', b: C1c6d279 + 'Naxos-bottle.webp', bg: C1c6d279 + 'Naxos-bg.webp', s: C1c6d279 + 'Naxos-bottle-s.webp', x: 399 / 1080, y: 176 / 1080, w: 283 / 1080, h: 630 / 1080 },
    "oudmini": { id: '1798825991194864580', b: C1c6d279 + 'oudmini-bottle.webp', bg: C1c6d279 + 'oudmini-bg.webp', s: C1c6d279 + 'oudmini-bottle-s.webp', x: 428 / 1080, y: 176 / 1080, w: 224 / 1080, h: 630 / 1080 },
    "sipasmini": { id: '1798828047492575572', b: C1c6d279 + 'sipasmini-bottle.webp', bg: C1c6d279 + 'sipasmini-bg.webp', s: C1c6d279 + 'sipasmini-bottle-s.webp', x: 422 / 1080, y: 176 / 1080, w: 236 / 1080, h: 630 / 1080 },
    "rosemini": { id: '1798826153617885499', b: C1c6d279 + 'rosemini-bottle.webp', bg: C1c6d279 + 'rosemini-bg.webp', s: C1c6d279 + 'rosemini-bottle-s.webp', x: 426 / 1080, y: 176 / 1080, w: 228 / 1080, h: 630 / 1080 },
    "jpglabelle": { id: '1798824129820130625', b: C1c6d279 + 'jpglabelle-bottle.webp', bg: C1c6d279 + 'jpglabelle-bg.webp', s: C1c6d279 + 'jpglabelle-bottle-s.webp', x: 318 / 1080, y: 176 / 1080, w: 444 / 1080, h: 630 / 1080 },
    "Irish": { id: '1798829934145242232', b: C1c6d279 + 'Irish-bottle.webp', bg: C1c6d279 + 'Irish-bg.webp', s: C1c6d279 + 'Irish-bottle-s.webp', x: 240 / 1080, y: 278 / 1080, w: 600 / 1080, h: 528 / 1080 },
    "dylanpurple": { id: '1798824522120519622', b: C1c6d279 + 'dylanpurple-bottle.webp', bg: C1c6d279 + 'dylanpurple-bg.webp', s: C1c6d279 + 'dylanpurple-bottle-s.webp', x: 240 / 1080, y: 343 / 1080, w: 600 / 1080, h: 463 / 1080 },
    "timber": { id: '1798826397132347036', b: C1c6d279 + 'timber-bottle.webp', bg: C1c6d279 + 'timber-bg.webp', s: C1c6d279 + 'timber-bottle-s.webp', x: 240 / 1080, y: 278 / 1080, w: 600 / 1080, h: 528 / 1080 },
    "jpglebeauleparfum": { id: '1798827776995509726', b: C1c6d279 + 'jpglebeauleparfum-bottle.webp', bg: C1c6d279 + 'jpglebeauleparfum-bg.webp', s: C1c6d279 + 'jpglebeauleparfum-bottle-s.webp', x: 300 / 1080, y: 176 / 1080, w: 481 / 1080, h: 630 / 1080 },
    "Epic": { id: '1798826491784339464', b: C1c6d279 + 'Epic-bottle.webp', bg: C1c6d279 + 'Epic-bg.webp', s: C1c6d279 + 'Epic-bottle-s.webp', x: 240 / 1080, y: 296 / 1080, w: 600 / 1080, h: 510 / 1080 },
    "irres": { id: '1798828899917687066', b: Cd183ed9 + 'irres-bottle.webp', bg: Cd183ed9 + 'irres-bg.webp', s: Cd183ed9 + 'irres-bottle-s.webp', x: 240 / 1080, y: 389 / 1080, w: 600 / 1080, h: 417 / 1080 },
    "Magnolia": { id: '1798826803027061168', b: Cd183ed9 + 'Magnolia-bottle.webp', bg: Cd183ed9 + 'Magnolia-bg.webp', s: Cd183ed9 + 'Magnolia-bottle-s.webp', x: 271 / 1080, y: 176 / 1080, w: 539 / 1080, h: 630 / 1080 },
    "Crystalp": { id: '1798827168260279084', b: Cd183ed9 + 'Crystalp-bottle.webp', bg: Cd183ed9 + 'Crystalp-bg.webp', s: Cd183ed9 + 'Crystalp-bottle-s.webp', x: 240 / 1080, y: 311 / 1080, w: 600 / 1080, h: 495 / 1080 },
    "sexynow2016": { id: '1798825822808837287', b: Cd183ed9 + 'sexynow2016-bottle.webp', bg: Cd183ed9 + 'sexynow2016-bg.webp', s: Cd183ed9 + 'sexynow2016-bottle-s.webp', x: 240 / 1080, y: 189 / 1080, w: 600 / 1080, h: 617 / 1080 },
    "billie1": { id: '1798825130824571624', b: Cd183ed9 + 'billie1-bottle.webp', bg: Cd183ed9 + 'billie1-bg.webp', s: Cd183ed9 + 'billie1-bottle-s.webp', x: 240 / 1080, y: 361 / 1080, w: 600 / 1080, h: 445 / 1080 },
    "scandalAbsolu": { id: '1798826113001965777', b: Cd183ed9 + 'scandalAbsolu-bottle.webp', bg: Cd183ed9 + 'scandalAbsolu-bg.webp', s: Cd183ed9 + 'scandalAbsolu-bottle-s.webp', x: 240 / 1080, y: 287 / 1080, w: 600 / 1080, h: 519 / 1080 },
    "girl1md": { id: '1798826315905781229', b: Cd183ed9 + 'girl1md-bottle.webp', bg: Cd183ed9 + 'girl1md-bg.webp', s: Cd183ed9 + 'girl1md-bottle-s.webp', x: 343 / 1080, y: 176 / 1080, w: 394 / 1080, h: 630 / 1080 },
    "alexandriaii": { id: '1798830069370192163', b: Cd183ed9 + 'alexandriaii-bottle.webp', bg: Cd183ed9 + 'alexandriaii-bg.webp', s: Cd183ed9 + 'alexandriaii-bottle-s.webp', x: 240 / 1080, y: 463 / 1080, w: 600 / 1080, h: 343 / 1080 },
    "bossman": { id: '1798824549199298245', b: Cd183ed9 + 'bossman-bottle.webp', bg: Cd183ed9 + 'bossman-bg.webp', s: Cd183ed9 + 'bossman-bottle-s.webp', x: 240 / 1080, y: 261 / 1080, w: 600 / 1080, h: 545 / 1080 },
    "Spanish": { id: '1798829866446801627', b: Cd183ed9 + 'Spanish-bottle.webp', bg: Cd183ed9 + 'Spanish-bg.webp', s: Cd183ed9 + 'Spanish-bottle-s.webp', x: 455 / 1080, y: 176 / 1080, w: 170 / 1080, h: 630 / 1080 },
    "luna": { id: '1798827952821297965', b: Cd183ed9 + 'luna-bottle.webp', bg: Cd183ed9 + 'luna-bg.webp', s: Cd183ed9 + 'luna-bottle-s.webp', x: 337 / 1080, y: 176 / 1080, w: 406 / 1080, h: 630 / 1080 },
    "Joy": { id: '1798828074535060090', b: Cd183ed9 + 'Joy-bottle.webp', bg: Cd183ed9 + 'Joy-bg.webp', s: Cd183ed9 + 'Joy-bottle-s.webp', x: 265 / 1080, y: 176 / 1080, w: 551 / 1080, h: 630 / 1080 },
    "MissArrogate": { id: '1798825441948790887', b: Cd183ed9 + 'MissArrogate-bottle.webp', bg: Cd183ed9 + 'MissArrogate-bg.webp', s: Cd183ed9 + 'MissArrogate-bottle-s.webp', x: 439 / 1080, y: 176 / 1080, w: 202 / 1080, h: 630 / 1080 },
    "AmyrisFemmeminisize": { id: '1798825252579229371', b: Cd183ed9 + 'AmyrisFemmeminisize-bottle.webp', bg: Cd183ed9 + 'AmyrisFemmeminisize-bg.webp', s: Cd183ed9 + 'AmyrisFemmeminisize-bottle-s.webp', x: 407 / 1080, y: 176 / 1080, w: 267 / 1080, h: 630 / 1080 },
    "Zanzibar": { id: '1798827492920126051', b: Cd183ed9 + 'Zanzibar-bottle.webp', bg: Cd183ed9 + 'Zanzibar-bg.webp', s: Cd183ed9 + 'Zanzibar-bottle-s.webp', x: 411 / 1080, y: 176 / 1080, w: 259 / 1080, h: 630 / 1080 },
    "Baccarat": { id: '1798824170313780947', b: Cd183ed9 + 'Baccarat-bottle.webp', bg: Cd183ed9 + 'Baccarat-bg.webp', s: Cd183ed9 + 'Baccarat-bottle-s.webp', x: 413 / 1080, y: 210 / 1080, w: 254 / 1080, h: 596 / 1080 },
    "hermini": { id: '1798829103919776444', b: Cd183ed9 + 'hermini-bottle.webp', bg: Cd183ed9 + 'hermini-bg.webp', s: Cd183ed9 + 'hermini-bottle-s.webp', x: 367 / 1080, y: 176 / 1080, w: 347 / 1080, h: 630 / 1080 },
    "chancemini": { id: '1798829239123311478', b: Cd183ed9 + 'chancemini-bottle.webp', bg: Cd183ed9 + 'chancemini-bg.webp', s: Cd183ed9 + 'chancemini-bottle-s.webp', x: 304 / 1080, y: 176 / 1080, w: 472 / 1080, h: 630 / 1080 },
    "elixirad": { id: '1798829051851184345', b: Cd183ed9 + 'elixirad-bottle.webp', bg: Cd183ed9 + 'elixirad-bg.webp', s: Cd183ed9 + 'elixirad-bottle-s.webp', x: 432 / 1080, y: 176 / 1080, w: 217 / 1080, h: 630 / 1080 },
    "boxtobacco": { id: '1798826938316322943', b: Cd183ed9 + 'boxtobacco-bottle.webp', bg: Cd183ed9 + 'boxtobacco-bg.webp', s: Cd183ed9 + 'boxtobacco-bottle-s.webp', x: 240 / 1080, y: 416 / 1080, w: 600 / 1080, h: 390 / 1080 },
    "Klikat": { id: '1798827966394791131', b: Cd183ed9 + 'Klikat-bottle.webp', bg: Cd183ed9 + 'Klikat-bg.webp', s: Cd183ed9 + 'Klikat-bottle-s.webp', x: 441 / 1080, y: 176 / 1080, w: 198 / 1080, h: 630 / 1080 },
    "212mini": { id: '1798829009289535115', b: Cd183ed9 + '212mini-bottle.webp', bg: Cd183ed9 + '212mini-bg.webp', s: Cd183ed9 + '212mini-bottle-s.webp', x: 425 / 1080, y: 176 / 1080, w: 230 / 1080, h: 630 / 1080 },
    "newyork": { id: '1798827560542077044', b: Cd183ed9 + 'newyork-bottle.webp', bg: Cd183ed9 + 'newyork-bg.webp', s: Cd183ed9 + 'newyork-bottle-s.webp', x: 240 / 1080, y: 320 / 1080, w: 600 / 1080, h: 486 / 1080 },
    "MissGris": { id: '1798827763509178934', b: Cd183ed9 + 'MissGris-bottle.webp', bg: Cd183ed9 + 'MissGris-bg.webp', s: Cd183ed9 + 'MissGris-bottle-s.webp', x: 457 / 1080, y: 176 / 1080, w: 166 / 1080, h: 630 / 1080 },
    "qahwa": { id: '1798828372207828376', b: Cd183ed9 + 'qahwa-bottle.webp', bg: Cd183ed9 + 'qahwa-bg.webp', s: Cd183ed9 + 'qahwa-bottle-s.webp', x: 240 / 1080, y: 289 / 1080, w: 600 / 1080, h: 517 / 1080 },
    "Raspberry": { id: '1798825836273259694', b: Cd183ed9 + 'Raspberry-bottle.webp', bg: Cd183ed9 + 'Raspberry-bg.webp', s: Cd183ed9 + 'Raspberry-bottle-s.webp', x: 359 / 1080, y: 176 / 1080, w: 362 / 1080, h: 630 / 1080 },
    "Mexican": { id: '1798826329428721951', b: Cd183ed9 + 'Mexican-bottle.webp', bg: Cd183ed9 + 'Mexican-bg.webp', s: Cd183ed9 + 'Mexican-bottle-s.webp', x: 453 / 1080, y: 176 / 1080, w: 174 / 1080, h: 630 / 1080 },
    "cocomin": { id: '1798826708241657945', b: Cd183ed9 + 'cocomin-bottle.webp', bg: Cd183ed9 + 'cocomin-bg.webp', s: Cd183ed9 + 'cocomin-bottle-s.webp', x: 342 / 1080, y: 176 / 1080, w: 397 / 1080, h: 630 / 1080 },
    "DunhillDesireBlue": { id: '1798828859317134200', b: Cd183ed9 + 'DunhillDesireBlue-bottle.webp', bg: Cd183ed9 + 'DunhillDesireBlue-bg.webp', s: Cd183ed9 + 'DunhillDesireBlue-bottle-s.webp', x: 240 / 1080, y: 253 / 1080, w: 600 / 1080, h: 553 / 1080 },
    "Gentle1": { id: '1798825755122928544', b: Cd183ed9 + 'Gentle1-bottle.webp', bg: Cd183ed9 + 'Gentle1-bg.webp', s: Cd183ed9 + 'Gentle1-bottle-s.webp', x: 418 / 1080, y: 237 / 1080, w: 244 / 1080, h: 569 / 1080 },
    "paradiseG": { id: '1798829920641533410', b: Cd183ed9 + 'paradiseG-bottle.webp', bg: Cd183ed9 + 'paradiseG-bg.webp', s: Cd183ed9 + 'paradiseG-bottle-s.webp', x: 304 / 1080, y: 176 / 1080, w: 473 / 1080, h: 630 / 1080 },
    "MontblancLegend2012": { id: '1798826288873543152', b: Cd183ed9 + 'MontblancLegend2012-bottle.webp', bg: Cd183ed9 + 'MontblancLegend2012-bg.webp', s: Cd183ed9 + 'MontblancLegend2012-bottle-s.webp', x: 240 / 1080, y: 351 / 1080, w: 600 / 1080, h: 455 / 1080 },
    "vanillasex": { id: '1798824887403668482', b: Cd183ed9 + 'vanillasex-bottle.webp', bg: Cd183ed9 + 'vanillasex-bg.webp', s: Cd183ed9 + 'vanillasex-bottle-s.webp', x: 257 / 1080, y: 176 / 1080, w: 567 / 1080, h: 630 / 1080 },
    "girlnow": { id: '1798825604216820927', b: Cd183ed9 + 'girlnow-bottle.webp', bg: Cd183ed9 + 'girlnow-bg.webp', s: Cd183ed9 + 'girlnow-bottle-s.webp', x: 240 / 1080, y: 419 / 1080, w: 600 / 1080, h: 387 / 1080 },
    "yarasmall": { id: '1798829022796132167', b: C82d2054 + 'yarasmall-bottle.webp', bg: C82d2054 + 'yarasmall-bg.webp', s: C82d2054 + 'yarasmall-bottle-s.webp', x: 407 / 1080, y: 176 / 1080, w: 267 / 1080, h: 630 / 1080 },
    "Rose": { id: '1798825795787735873', b: C82d2054 + 'Rose-bottle.webp', bg: C82d2054 + 'Rose-bg.webp', s: C82d2054 + 'Rose-bottle-s.webp', x: 283 / 1080, y: 176 / 1080, w: 514 / 1080, h: 630 / 1080 },
    "Luban": { id: '1798829758244655533', b: C82d2054 + 'Luban-bottle.webp', bg: C82d2054 + 'Luban-bg.webp', s: C82d2054 + 'Luban-bottle-s.webp', x: 256 / 1080, y: 176 / 1080, w: 569 / 1080, h: 630 / 1080 },
    "Olympeamini": { id: '1798829471919731145', b: C82d2054 + 'Olympeamini-bottle.webp', bg: C82d2054 + 'Olympeamini-bg.webp', s: C82d2054 + 'Olympeamini-bottle-s.webp', x: 297 / 1080, y: 176 / 1080, w: 487 / 1080, h: 630 / 1080 },
    "yarartous": { id: '1798826857068717235', b: C82d2054 + 'yarartous-bottle.webp', bg: C82d2054 + 'yarartous-bg.webp', s: C82d2054 + 'yarartous-bottle-s.webp', x: 404 / 1080, y: 186 / 1080, w: 272 / 1080, h: 620 / 1080 },
    "yaracandy": { id: '1798828209896481865', b: C82d2054 + 'yaracandy-bottle.webp', bg: C82d2054 + 'yaracandy-bg.webp', s: C82d2054 + 'yaracandy-bottle-s.webp', x: 401 / 1080, y: 176 / 1080, w: 279 / 1080, h: 630 / 1080 },
    "Splendide": { id: '1798829157992434504', b: C82d2054 + 'Splendide-bottle.webp', bg: C82d2054 + 'Splendide-bg.webp', s: C82d2054 + 'Splendide-bottle-s.webp', x: 240 / 1080, y: 301 / 1080, w: 600 / 1080, h: 505 / 1080 },
    "Amethyst": { id: '1798826085987138326', b: C82d2054 + 'Amethyst-bottle.webp', bg: C82d2054 + 'Amethyst-bg.webp', s: C82d2054 + 'Amethyst-bottle-s.webp', x: 240 / 1080, y: 301 / 1080, w: 600 / 1080, h: 505 / 1080 },
    "Joop": { id: '1798828466983929294', b: C82d2054 + 'Joop-bottle.webp', bg: C82d2054 + 'Joop-bg.webp', s: C82d2054 + 'Joop-bottle-s.webp', x: 240 / 1080, y: 211 / 1080, w: 600 / 1080, h: 595 / 1080 },
    "royaln": { id: '1798824725027000114', b: C82d2054 + 'royaln-bottle.webp', bg: C82d2054 + 'royaln-bg.webp', s: C82d2054 + 'royaln-bottle-s.webp', x: 240 / 1080, y: 315 / 1080, w: 600 / 1080, h: 491 / 1080 },
    "oudwood": { id: '1798824508639588253', b: C82d2054 + 'oudwood-bottle.webp', bg: C82d2054 + 'oudwood-bg.webp', s: C82d2054 + 'oudwood-bottle-s.webp', x: 253 / 1080, y: 176 / 1080, w: 574 / 1080, h: 630 / 1080 },
    "Torino21": { id: '1798827182657787759', b: C82d2054 + 'Torino21-bottle.webp', bg: C82d2054 + 'Torino21-bg.webp', s: C82d2054 + 'Torino21-bottle-s.webp', x: 407 / 1080, y: 176 / 1080, w: 267 / 1080, h: 630 / 1080 },
    "fraiche": { id: '1798825157906954924', b: C82d2054 + 'fraiche-bottle.webp', bg: C82d2054 + 'fraiche-bg.webp', s: C82d2054 + 'fraiche-bottle-s.webp', x: 240 / 1080, y: 222 / 1080, w: 600 / 1080, h: 584 / 1080 },
    "Exposed": { id: '1798824332675427084', b: C82d2054 + 'Exposed-bottle.webp', bg: C82d2054 + 'Exposed-bg.webp', s: C82d2054 + 'Exposed-bottle-s.webp', x: 244 / 1080, y: 176 / 1080, w: 592 / 1080, h: 630 / 1080 },
    "bac": { id: '1798829512509836908', b: C82d2054 + 'bac-bottle.webp', bg: C82d2054 + 'bac-bg.webp', s: C82d2054 + 'bac-bottle-s.webp', x: 240 / 1080, y: 245 / 1080, w: 600 / 1080, h: 561 / 1080 },
    "Stellar": { id: '1798828683480106269', b: C82d2054 + 'Stellar-bottle.webp', bg: C82d2054 + 'Stellar-bg.webp', s: C82d2054 + 'Stellar-bottle-s.webp', x: 408 / 1080, y: 176 / 1080, w: 265 / 1080, h: 630 / 1080 },
    "Venom": { id: '1798826545909985876', b: C82d2054 + 'Venom-bottle.webp', bg: C82d2054 + 'Venom-bg.webp', s: C82d2054 + 'Venom-bottle-s.webp', x: 260 / 1080, y: 176 / 1080, w: 561 / 1080, h: 630 / 1080 },
    "SupremeB": { id: '1798828615775845430', b: C82d2054 + 'SupremeB-bottle.webp', bg: C82d2054 + 'SupremeB-bg.webp', s: C82d2054 + 'SupremeB-bottle-s.webp', x: 260 / 1080, y: 176 / 1080, w: 560 / 1080, h: 630 / 1080 },
    "Flowerbomb": { id: '1798829212071119469', b: C82d2054 + 'Flowerbomb-bottle.webp', bg: C82d2054 + 'Flowerbomb-bg.webp', s: C82d2054 + 'Flowerbomb-bottle-s.webp', x: 240 / 1080, y: 260 / 1080, w: 600 / 1080, h: 546 / 1080 },
    "Goldbody": { id: '1798828291023678103', b: Ccdfdce3 + 'Goldbody-bottle.webp', bg: Ccdfdce3 + 'Goldbody-bg.webp', s: Ccdfdce3 + 'Goldbody-bottle-s.webp', x: 400 / 1080, y: 176 / 1080, w: 280 / 1080, h: 630 / 1080 },
    "Narciso": { id: '1798824535653710489', b: Ccdfdce3 + 'Narciso-bottle.webp', bg: Ccdfdce3 + 'Narciso-bg.webp', s: Ccdfdce3 + 'Narciso-bottle-s.webp', x: 240 / 1080, y: 292 / 1080, w: 600 / 1080, h: 514 / 1080 },
    "intensely": { id: '1798824589758440060', b: Ccdfdce3 + 'intensely-bottle.webp', bg: Ccdfdce3 + 'intensely-bg.webp', s: Ccdfdce3 + 'intensely-bottle-s.webp', x: 240 / 1080, y: 336 / 1080, w: 600 / 1080, h: 470 / 1080 },
    "dotwhite": { id: '1798825563684417385', b: Ccdfdce3 + 'dotwhite-bottle.webp', bg: Ccdfdce3 + 'dotwhite-bg.webp', s: Ccdfdce3 + 'dotwhite-bottle-s.webp', x: 288 / 1080, y: 176 / 1080, w: 505 / 1080, h: 630 / 1080 },
    "intensemini": { id: '1798826140111677484', b: Ccdfdce3 + 'intensemini-bottle.webp', bg: Ccdfdce3 + 'intensemini-bg.webp', s: Ccdfdce3 + 'intensemini-bottle-s.webp', x: 374 / 1080, y: 176 / 1080, w: 333 / 1080, h: 630 / 1080 },
    "sense": { id: '1798827668825146074', b: Ccdfdce3 + 'sense-bottle.webp', bg: Ccdfdce3 + 'sense-bg.webp', s: Ccdfdce3 + 'sense-bottle-s.webp', x: 240 / 1080, y: 273 / 1080, w: 600 / 1080, h: 533 / 1080 },
    "Megara": { id: '1798824684427982705', b: Ccdfdce3 + 'Megara-bottle.webp', bg: Ccdfdce3 + 'Megara-bg.webp', s: Ccdfdce3 + 'Megara-bottle-s.webp', x: 240 / 1080, y: 177 / 1080, w: 600 / 1080, h: 629 / 1080 },
    "Decision": { id: '1798828954992446621', b: Ccdfdce3 + 'Decision-bottle.webp', bg: Ccdfdce3 + 'Decision-bg.webp', s: Ccdfdce3 + 'Decision-bottle-s.webp', x: 240 / 1080, y: 323 / 1080, w: 600 / 1080, h: 483 / 1080 },
    "Arabian": { id: '1798824319163569055', b: Ccdfdce3 + 'Arabian-bottle.webp', bg: Ccdfdce3 + 'Arabian-bg.webp', s: Ccdfdce3 + 'Arabian-bottle-s.webp', x: 455 / 1080, y: 176 / 1080, w: 170 / 1080, h: 630 / 1080 },
    "billie3": { id: '1798830028863569706', b: Ccdfdce3 + 'billie3-bottle.webp', bg: Ccdfdce3 + 'billie3-bg.webp', s: Ccdfdce3 + 'billie3-bottle-s.webp', x: 240 / 1080, y: 369 / 1080, w: 600 / 1080, h: 437 / 1080 },
    "Nectar": { id: '1798827073568051929', b: Ccdfdce3 + 'Nectar-bottle.webp', bg: Ccdfdce3 + 'Nectar-bg.webp', s: Ccdfdce3 + 'Nectar-bottle-s.webp', x: 240 / 1080, y: 284 / 1080, w: 600 / 1080, h: 522 / 1080 },
    "lail": { id: '1798827060095783910', b: Ccdfdce3 + 'lail-bottle.webp', bg: Ccdfdce3 + 'lail-bg.webp', s: Ccdfdce3 + 'lail-bottle-s.webp', x: 359 / 1080, y: 176 / 1080, w: 362 / 1080, h: 630 / 1080 },
    "Khamrah": { id: '1798830204679592511', b: Ccdfdce3 + 'Khamrah-bottle.webp', bg: Ccdfdce3 + 'Khamrah-bg.webp', s: Ccdfdce3 + 'Khamrah-bottle-s.webp', x: 348 / 1080, y: 176 / 1080, w: 385 / 1080, h: 630 / 1080 },
    "billie2": { id: '1798825631274045139', b: Ccdfdce3 + 'billie2-bottle.webp', bg: Ccdfdce3 + 'billie2-bg.webp', s: Ccdfdce3 + 'billie2-bottle-s.webp', x: 240 / 1080, y: 379 / 1080, w: 600 / 1080, h: 427 / 1080 },
    "powerfo": { id: '1798827736456568660', b: Ccdfdce3 + 'powerfo-bottle.webp', bg: Ccdfdce3 + 'powerfo-bg.webp', s: Ccdfdce3 + 'powerfo-bottle-s.webp', x: 240 / 1080, y: 260 / 1080, w: 600 / 1080, h: 546 / 1080 },
    "alex2": { id: '1798824278661779468', b: Ccdfdce3 + 'alex2-bottle.webp', bg: Ccdfdce3 + 'alex2-bg.webp', s: Ccdfdce3 + 'alex2-bottle-s.webp', x: 399 / 1080, y: 176 / 1080, w: 282 / 1080, h: 630 / 1080 },
    "Delina": { id: '1798825428428682791', b: Ccdfdce3 + 'Delina-bottle.webp', bg: Ccdfdce3 + 'Delina-bg.webp', s: Ccdfdce3 + 'Delina-bottle-s.webp', x: 240 / 1080, y: 180 / 1080, w: 600 / 1080, h: 626 / 1080 },
    "erosfla": { id: '1798828588714448440', b: C3272ea4 + 'erosfla-bottle.webp', bg: C3272ea4 + 'erosfla-bg.webp', s: C3272ea4 + 'erosfla-bottle-s.webp', x: 240 / 1080, y: 349 / 1080, w: 600 / 1080, h: 457 / 1080 },
    "Extreme": { id: '1798827154683448364', b: C3272ea4 + 'Extreme-bottle.webp', bg: C3272ea4 + 'Extreme-bg.webp', s: C3272ea4 + 'Extreme-bottle-s.webp', x: 240 / 1080, y: 265 / 1080, w: 600 / 1080, h: 541 / 1080 },
    "prof": { id: '1798824292154602941', b: C3272ea4 + 'prof-bottle.webp', bg: C3272ea4 + 'prof-bg.webp', s: C3272ea4 + 'prof-bottle-s.webp', x: 240 / 1080, y: 192 / 1080, w: 600 / 1080, h: 614 / 1080 },
    "Reddunh": { id: '1798826694694385922', b: C3272ea4 + 'Reddunh-bottle.webp', bg: C3272ea4 + 'Reddunh-bg.webp', s: C3272ea4 + 'Reddunh-bottle-s.webp', x: 255 / 1080, y: 176 / 1080, w: 570 / 1080, h: 630 / 1080 },
    "lIntense": { id: '1798825509600991530', b: C3272ea4 + 'lIntense-bottle.webp', bg: C3272ea4 + 'lIntense-bg.webp', s: C3272ea4 + 'lIntense-bottle-s.webp', x: 270 / 1080, y: 176 / 1080, w: 540 / 1080, h: 630 / 1080 },
    "nyc": { id: '1798826018340506828', b: C3272ea4 + 'nyc-bottle.webp', bg: C3272ea4 + 'nyc-bg.webp', s: C3272ea4 + 'nyc-bottle-s.webp', x: 243 / 1080, y: 176 / 1080, w: 594 / 1080, h: 630 / 1080 },
    "creeds": { id: '1798827587632690656', b: C3272ea4 + 'creeds-bottle.webp', bg: C3272ea4 + 'creeds-bg.webp', s: C3272ea4 + 'creeds-bottle-s.webp', x: 240 / 1080, y: 261 / 1080, w: 600 / 1080, h: 545 / 1080 },
    "fiori": { id: '1798825455473284102', b: C3272ea4 + 'fiori-bottle.webp', bg: C3272ea4 + 'fiori-bg.webp', s: C3272ea4 + 'fiori-bottle-s.webp', x: 297 / 1080, y: 176 / 1080, w: 487 / 1080, h: 630 / 1080 },
    "Burberryh": { id: '1798828940543088458', b: C3272ea4 + 'Burberryh-bottle.webp', bg: C3272ea4 + 'Burberryh-bg.webp', s: C3272ea4 + 'Burberryh-bottle-s.webp', x: 240 / 1080, y: 268 / 1080, w: 600 / 1080, h: 538 / 1080 },
    "heros": { id: '1798828791721688437', b: C3272ea4 + 'heros-bottle.webp', bg: C3272ea4 + 'heros-bg.webp', s: C3272ea4 + 'heros-bottle-s.webp', x: 303 / 1080, y: 176 / 1080, w: 474 / 1080, h: 630 / 1080 },
    "no1": { id: '1798826261922398513', b: C3272ea4 + 'no1-bottle.webp', bg: C3272ea4 + 'no1-bg.webp', s: C3272ea4 + 'no1-bottle-s.webp', x: 240 / 1080, y: 206 / 1080, w: 600 / 1080, h: 600 / 1080 },
    "eauint": { id: '1798825917516125252', b: C3272ea4 + 'eauint-bottle.webp', bg: C3272ea4 + 'eauint-bg.webp', s: C3272ea4 + 'eauint-bottle-s.webp', x: 240 / 1080, y: 289 / 1080, w: 600 / 1080, h: 517 / 1080 },
    "hawaselixir": { id: '1798825468976971689', b: C3272ea4 + 'hawaselixir-bottle.webp', bg: C3272ea4 + 'hawaselixir-bg.webp', s: C3272ea4 + 'hawaselixir-bottle-s.webp', x: 365 / 1080, y: 176 / 1080, w: 350 / 1080, h: 630 / 1080 },
    "sexyman": { id: '1798825741553403544', b: Cacd2f26 + 'sexyman-bottle.webp', bg: Cacd2f26 + 'sexyman-bg.webp', s: Cacd2f26 + 'sexyman-bottle-s.webp', x: 285 / 1080, y: 176 / 1080, w: 511 / 1080, h: 630 / 1080 },
    "acq": { id: '1798827939318839815', b: Cacd2f26 + 'acq-bottle.webp', bg: Cacd2f26 + 'acq-bg.webp', s: Cacd2f26 + 'acq-bottle-s.webp', x: 240 / 1080, y: 244 / 1080, w: 600 / 1080, h: 562 / 1080 },
    "Allure": { id: '1798825036174065589', b: Cacd2f26 + 'Allure-bottle.webp', bg: Cacd2f26 + 'Allure-bg.webp', s: Cacd2f26 + 'Allure-bottle-s.webp', x: 240 / 1080, y: 286 / 1080, w: 600 / 1080, h: 520 / 1080 },
    "aqua": { id: '1798826126587863202', b: Cacd2f26 + 'aqua-bottle.webp', bg: Cacd2f26 + 'aqua-bg.webp', s: Cacd2f26 + 'aqua-bottle-s.webp', x: 240 / 1080, y: 391 / 1080, w: 600 / 1080, h: 415 / 1080 },
    "Kedt": { id: '1798829703407658477', b: Cacd2f26 + 'Kedt-bottle.webp', bg: Cacd2f26 + 'Kedt-bg.webp', s: Cacd2f26 + 'Kedt-bottle-s.webp', x: 240 / 1080, y: 244 / 1080, w: 600 / 1080, h: 562 / 1080 },
    "YouAmber": { id: '1798827925776957611', b: Cacd2f26 + 'YouAmber-bottle.webp', bg: Cacd2f26 + 'YouAmber-bg.webp', s: Cacd2f26 + 'YouAmber-bottle-s.webp', x: 240 / 1080, y: 241 / 1080, w: 600 / 1080, h: 565 / 1080 },
    "Cherry": { id: '1798828548209883271', b: Cacd2f26 + 'Cherry-bottle.webp', bg: Cacd2f26 + 'Cherry-bg.webp', s: Cacd2f26 + 'Cherry-bottle-s.webp', x: 259 / 1080, y: 176 / 1080, w: 563 / 1080, h: 630 / 1080 },
    "idole": { id: '1798829431254196585', b: Cacd2f26 + 'idole-bottle.webp', bg: Cacd2f26 + 'idole-bg.webp', s: Cacd2f26 + 'idole-bottle-s.webp', x: 251 / 1080, y: 176 / 1080, w: 578 / 1080, h: 630 / 1080 },
    "JadoreParfum": { id: '1798824413957631352', b: Cacd2f26 + 'JadoreParfum-bottle.webp', bg: Cacd2f26 + 'JadoreParfum-bg.webp', s: Cacd2f26 + 'JadoreParfum-bottle-s.webp', x: 294 / 1080, y: 176 / 1080, w: 492 / 1080, h: 630 / 1080 },
    "Libreedp": { id: '1798828033995435045', b: Cacd2f26 + 'Libreedp-bottle.webp', bg: Cacd2f26 + 'Libreedp-bg.webp', s: Cacd2f26 + 'Libreedp-bottle-s.webp', x: 250 / 1080, y: 176 / 1080, w: 580 / 1080, h: 630 / 1080 },
    "Paris": { id: '1798824806207951197', b: Cacd2f26 + 'Paris-bottle.webp', bg: Cacd2f26 + 'Paris-bg.webp', s: Cacd2f26 + 'Paris-bottle-s.webp', x: 240 / 1080, y: 375 / 1080, w: 600 / 1080, h: 431 / 1080 },
    "Mood": { id: '1798830312951683436', b: Cacd2f26 + 'Mood-bottle.webp', bg: Cacd2f26 + 'Mood-bg.webp', s: Cacd2f26 + 'Mood-bottle-s.webp', x: 240 / 1080, y: 213 / 1080, w: 600 / 1080, h: 593 / 1080 },
    "soscandal": { id: '1798827980032349663', b: Cacd2f26 + 'soscandal-bottle.webp', bg: Cacd2f26 + 'soscandal-bg.webp', s: Cacd2f26 + 'soscandal-bottle-s.webp', x: 296 / 1080, y: 176 / 1080, w: 488 / 1080, h: 630 / 1080 },
    "Crystal": { id: '1798825686282955396', b: Cacd2f26 + 'Crystal-bottle.webp', bg: Cacd2f26 + 'Crystal-bg.webp', s: Cacd2f26 + 'Crystal-bottle-s.webp', x: 240 / 1080, y: 383 / 1080, w: 600 / 1080, h: 423 / 1080 },
    "Rouge": { id: '1798824603247061853', b: Cacd2f26 + 'Rouge-bottle.webp', bg: Cacd2f26 + 'Rouge-bg.webp', s: Cacd2f26 + 'Rouge-bottle-s.webp', x: 240 / 1080, y: 264 / 1080, w: 600 / 1080, h: 542 / 1080 },
    "Body": { id: '1798825414905563346', b: Cacd2f26 + 'Body-bottle.webp', bg: Cacd2f26 + 'Body-bg.webp', s: Cacd2f26 + 'Body-bottle-s.webp', x: 445 / 1080, y: 176 / 1080, w: 191 / 1080, h: 630 / 1080 },
    "lac": { id: '1798824017357959978', b: Cacd2f26 + 'lac-bottle.webp', bg: Cacd2f26 + 'lac-bg.webp', s: Cacd2f26 + 'lac-bottle-s.webp', x: 240 / 1080, y: 373 / 1080, w: 600 / 1080, h: 433 / 1080 },
    "candy42": { id: '1798824968516041412', b: Cacd2f26 + 'candy42-bottle.webp', bg: Cacd2f26 + 'candy42-bg.webp', s: Cacd2f26 + 'candy42-bottle-s.webp', x: 380 / 1080, y: 176 / 1080, w: 320 / 1080, h: 630 / 1080 },
    "Apple001": { id: '1798829267069895242', b: Cacd2f26 + 'Apple001-bottle.webp', bg: Cacd2f26 + 'Apple001-bg.webp', s: Cacd2f26 + 'Apple001-bottle-s.webp', x: 381 / 1080, y: 176 / 1080, w: 319 / 1080, h: 630 / 1080 },
    "najim": { id: '1798828345182943939', b: Cacd2f26 + 'najim-bottle.webp', bg: Cacd2f26 + 'najim-bg.webp', s: Cacd2f26 + 'najim-bottle-s.webp', x: 240 / 1080, y: 330 / 1080, w: 600 / 1080, h: 476 / 1080 },
    "Goddess": { id: '1798830245302910670', b: Cacd2f26 + 'Goddess-bottle.webp', bg: Cacd2f26 + 'Goddess-bg.webp', s: Cacd2f26 + 'Goddess-bottle-s.webp', x: 240 / 1080, y: 274 / 1080, w: 600 / 1080, h: 532 / 1080 },
    "Hacivat": { id: '1798825644800876616', b: Cacd2f26 + 'Hacivat-bottle.webp', bg: Cacd2f26 + 'Hacivat-bg.webp', s: Cacd2f26 + 'Hacivat-bottle-s.webp', x: 331 / 1080, y: 176 / 1080, w: 418 / 1080, h: 630 / 1080 },
    "Her": { id: '1798826451165686343', b: C0dbff3b + 'Her-bottle.webp', bg: C0dbff3b + 'Her-bg.webp', s: C0dbff3b + 'Her-bottle-s.webp', x: 240 / 1080, y: 286 / 1080, w: 600 / 1080, h: 520 / 1080 },
    "Shine": { id: '1798829785322542680', b: C0dbff3b + 'Shine-bottle.webp', bg: C0dbff3b + 'Shine-bg.webp', s: C0dbff3b + 'Shine-bottle-s.webp', x: 240 / 1080, y: 401 / 1080, w: 600 / 1080, h: 405 / 1080 },
    "Cartier": { id: '1798829225585567050', b: C0dbff3b + 'Cartier-bottle.webp', bg: C0dbff3b + 'Cartier-bg.webp', s: C0dbff3b + 'Cartier-bottle-s.webp', x: 282 / 1080, y: 176 / 1080, w: 517 / 1080, h: 630 / 1080 },
    "Pink": { id: '1798826748825513166', b: C0dbff3b + 'Pink-bottle.webp', bg: C0dbff3b + 'Pink-bg.webp', s: C0dbff3b + 'Pink-bottle-s.webp', x: 240 / 1080, y: 283 / 1080, w: 600 / 1080, h: 523 / 1080 },
    "mywayminisize": { id: '1798827722939536890', b: C0dbff3b + 'mywayminisize-bottle.webp', bg: C0dbff3b + 'mywayminisize-bg.webp', s: C0dbff3b + 'mywayminisize-bottle-s.webp', x: 390 / 1080, y: 251 / 1080, w: 300 / 1080, h: 555 / 1080 },
    "MyWay": { id: '1798824833252815207', b: C0dbff3b + 'MyWay-bottle.webp', bg: C0dbff3b + 'MyWay-bg.webp', s: C0dbff3b + 'MyWay-bottle-s.webp', x: 240 / 1080, y: 287 / 1080, w: 600 / 1080, h: 519 / 1080 },
    "Burberry": { id: '1798827506451087017', b: C0dbff3b + 'Burberry-bottle.webp', bg: C0dbff3b + 'Burberry-bg.webp', s: C0dbff3b + 'Burberry-bottle-s.webp', x: 240 / 1080, y: 429 / 1080, w: 600 / 1080, h: 377 / 1080 },
    "adore": { id: '1798824197524006177', b: C0dbff3b + 'adore-bottle.webp', bg: C0dbff3b + 'adore-bg.webp', s: C0dbff3b + 'adore-bottle-s.webp', x: 340 / 1080, y: 176 / 1080, w: 400 / 1080, h: 630 / 1080 },
    "Invictus0": { id: '1798828818768752197', b: C0dbff3b + 'Invictus0-bottle.webp', bg: C0dbff3b + 'Invictus0-bg.webp', s: C0dbff3b + 'Invictus0-bottle-s.webp', x: 359 / 1080, y: 272 / 1080, w: 363 / 1080, h: 534 / 1080 },
    "Gardenia": { id: '1798828670806572153', b: C0dbff3b + 'Gardenia-bottle.webp', bg: C0dbff3b + 'Gardenia-bg.webp', s: C0dbff3b + 'Gardenia-bottle-s.webp', x: 247 / 1080, y: 176 / 1080, w: 586 / 1080, h: 630 / 1080 },
    "Phantom": { id: '1798830258787007085', b: C0dbff3b + 'Phantom-bottle.webp', bg: C0dbff3b + 'Phantom-bg.webp', s: C0dbff3b + 'Phantom-bottle-s.webp', x: 240 / 1080, y: 322 / 1080, w: 600 / 1080, h: 484 / 1080 },
    "Acqua0": { id: '1798828196372063952', b: C0dbff3b + 'Acqua0-bottle.webp', bg: C0dbff3b + 'Acqua0-bg.webp', s: C0dbff3b + 'Acqua0-bottle-s.webp', x: 421 / 1080, y: 354 / 1080, w: 238 / 1080, h: 452 / 1080 },
    "Baccarat04": { id: '1798828913403363704', b: C0dbff3b + 'Baccarat04-bottle.webp', bg: C0dbff3b + 'Baccarat04-bg.webp', s: C0dbff3b + 'Baccarat04-bottle-s.webp', x: 451 / 1080, y: 304 / 1080, w: 179 / 1080, h: 502 / 1080 },
    "Guccibambo0": { id: '1798825964233136823', b: C0dbff3b + 'Guccibambo0-bottle.webp', bg: C0dbff3b + 'Guccibambo0-bg.webp', s: C0dbff3b + 'Guccibambo0-bottle-s.webp', x: 287 / 1080, y: 267 / 1080, w: 507 / 1080, h: 539 / 1080 },
    "GrandSoirMiniSize": { id: '1798829825891566334', b: C0dbff3b + 'GrandSoirMiniSize-bottle.webp', bg: C0dbff3b + 'GrandSoirMiniSize-bg.webp', s: C0dbff3b + 'GrandSoirMiniSize-bottle-s.webp', x: 407 / 1080, y: 176 / 1080, w: 267 / 1080, h: 630 / 1080 },
    "Million0": { id: '1798825144346434749', b: C0dbff3b + 'Million0-bottle.webp', bg: C0dbff3b + 'Million0-bg.webp', s: C0dbff3b + 'Million0-bottle-s.webp', x: 380 / 1080, y: 219 / 1080, w: 320 / 1080, h: 587 / 1080 },
    "Ivory": { id: '1798828399257856698', b: C0dbff3b + 'Ivory-bottle.webp', bg: C0dbff3b + 'Ivory-bg.webp', s: C0dbff3b + 'Ivory-bottle-s.webp', x: 240 / 1080, y: 399 / 1080, w: 600 / 1080, h: 407 / 1080 },
    "kayvan": { id: '1798827574102525966', b: C0dbff3b + 'kayvan-bottle.webp', bg: C0dbff3b + 'kayvan-bg.webp', s: C0dbff3b + 'kayvan-bottle-s.webp', x: 379 / 1080, y: 176 / 1080, w: 323 / 1080, h: 630 / 1080 },
    "Marshmallow": { id: '1798830096394549674', b: C0dbff3b + 'Marshmallow-bottle.webp', bg: C0dbff3b + 'Marshmallow-bg.webp', s: C0dbff3b + 'Marshmallow-bottle-s.webp', x: 380 / 1080, y: 176 / 1080, w: 320 / 1080, h: 630 / 1080 },
    "icon": { id: '1798826342973750331', b: C19f3976 + 'icon-bottle.webp', bg: C19f3976 + 'icon-bg.webp', s: C19f3976 + 'icon-bottle-s.webp', x: 240 / 1080, y: 255 / 1080, w: 600 / 1080, h: 551 / 1080 },
    "212Sexy": { id: '1798826586497872500', b: C19f3976 + '212Sexy-bottle.webp', bg: C19f3976 + '212Sexy-bg.webp', s: C19f3976 + '212Sexy-bottle-s.webp', x: 240 / 1080, y: 203 / 1080, w: 600 / 1080, h: 603 / 1080 },
    "Legend": { id: '1798827993405547518', b: C19f3976 + 'Legend-bottle.webp', bg: C19f3976 + 'Legend-bg.webp', s: C19f3976 + 'Legend-bottle-s.webp', x: 240 / 1080, y: 359 / 1080, w: 600 / 1080, h: 447 / 1080 },
    "Bombshell": { id: '1798827384732870338', b: C19f3976 + 'Bombshell-bottle.webp', bg: C19f3976 + 'Bombshell-bg.webp', s: C19f3976 + 'Bombshell-bottle-s.webp', x: 240 / 1080, y: 329 / 1080, w: 600 / 1080, h: 477 / 1080 },
    "Elixir": { id: '1798824765604391677', b: C19f3976 + 'Elixir-bottle.webp', bg: C19f3976 + 'Elixir-bg.webp', s: C19f3976 + 'Elixir-bottle-s.webp', x: 240 / 1080, y: 227 / 1080, w: 600 / 1080, h: 579 / 1080 },
    "1milparf": { id: '1798827749953676096', b: C19f3976 + '1milparf-bottle.webp', bg: C19f3976 + '1milparf-bg.webp', s: C19f3976 + '1milparf-bottle-s.webp', x: 257 / 1080, y: 176 / 1080, w: 566 / 1080, h: 630 / 1080 },
    "KalanParfumsdeMarly": { id: '1798825890943543239', b: C19f3976 + 'KalanParfumsdeMarly-bottle.webp', bg: C19f3976 + 'KalanParfumsdeMarly-bg.webp', s: C19f3976 + 'KalanParfumsdeMarly-bottle-s.webp', x: 240 / 1080, y: 195 / 1080, w: 600 / 1080, h: 611 / 1080 },
    "Rodriguez": { id: '1798826234767408213', b: C19f3976 + 'Rodriguez-bottle.webp', bg: C19f3976 + 'Rodriguez-bg.webp', s: C19f3976 + 'Rodriguez-bottle-s.webp', x: 240 / 1080, y: 204 / 1080, w: 600 / 1080, h: 602 / 1080 },
    "sii": { id: '1798829252694153156', b: C19f3976 + 'sii-bottle.webp', bg: C19f3976 + 'sii-bg.webp', s: C19f3976 + 'sii-bottle-s.webp', x: 240 / 1080, y: 194 / 1080, w: 600 / 1080, h: 612 / 1080 },
    "unlim": { id: '1798824982062663055', b: C19f3976 + 'unlim-bottle.webp', bg: C19f3976 + 'unlim-bg.webp', s: C19f3976 + 'unlim-bottle-s.webp', x: 256 / 1080, y: 176 / 1080, w: 568 / 1080, h: 630 / 1080 },
    "spir": { id: '1798828250663988845', b: C19f3976 + 'spir-bottle.webp', bg: C19f3976 + 'spir-bg.webp', s: C19f3976 + 'spir-bottle-s.webp', x: 240 / 1080, y: 358 / 1080, w: 600 / 1080, h: 448 / 1080 },
    "azzaro": { id: '1798824003840965597', b: C19f3976 + 'azzaro-bottle.webp', bg: C19f3976 + 'azzaro-bg.webp', s: C19f3976 + 'azzaro-bottle-s.webp', x: 240 / 1080, y: 307 / 1080, w: 600 / 1080, h: 499 / 1080 },
    "Euphoria": { id: '1798829580135897192', b: C19f3976 + 'Euphoria-bottle.webp', bg: C19f3976 + 'Euphoria-bg.webp', s: C19f3976 + 'Euphoria-bottle-s.webp', x: 240 / 1080, y: 372 / 1080, w: 600 / 1080, h: 434 / 1080 },
    "scandalmini": { id: '1798826410615985572', b: C19f3976 + 'scandalmini-bottle.webp', bg: C19f3976 + 'scandalmini-bg.webp', s: C19f3976 + 'scandalmini-bottle-s.webp', x: 371 / 1080, y: 176 / 1080, w: 338 / 1080, h: 630 / 1080 },
    "SilverOud": { id: '1798829566575278744', b: C19f3976 + 'SilverOud-bottle.webp', bg: C19f3976 + 'SilverOud-bg.webp', s: C19f3976 + 'SilverOud-bottle-s.webp', x: 240 / 1080, y: 318 / 1080, w: 600 / 1080, h: 488 / 1080 },
    "hersh": { id: '1798825239048115249', b: C19f3976 + 'hersh-bottle.webp', bg: C19f3976 + 'hersh-bg.webp', s: C19f3976 + 'hersh-bottle-s.webp', x: 414 / 1080, y: 176 / 1080, w: 253 / 1080, h: 630 / 1080 },
    "Fleur": { id: '1798828534598393963', b: C19f3976 + 'Fleur-bottle.webp', bg: C19f3976 + 'Fleur-bg.webp', s: C19f3976 + 'Fleur-bottle-s.webp', x: 240 / 1080, y: 221 / 1080, w: 600 / 1080, h: 585 / 1080 },
    "GoldFantasy": { id: '1798826951807545996', b: C887284c + 'GoldFantasy-bottle.webp', bg: C887284c + 'GoldFantasy-bg.webp', s: C887284c + 'GoldFantasy-bottle-s.webp', x: 240 / 1080, y: 248 / 1080, w: 600 / 1080, h: 558 / 1080 },
    "mong": { id: '1798825550272126071', b: C887284c + 'mong-bottle.webp', bg: C887284c + 'mong-bg.webp', s: C887284c + 'mong-bottle-s.webp', x: 240 / 1080, y: 327 / 1080, w: 600 / 1080, h: 479 / 1080 },
    "Bamboo": { id: '1798830150610057221', b: C887284c + 'Bamboo-bottle.webp', bg: C887284c + 'Bamboo-bg.webp', s: C887284c + 'Bamboo-bottle-s.webp', x: 240 / 1080, y: 355 / 1080, w: 600 / 1080, h: 451 / 1080 },
    "lucky": { id: '1798824030882878729', b: C887284c + 'lucky-bottle.webp', bg: C887284c + 'lucky-bg.webp', s: C887284c + 'lucky-bottle-s.webp', x: 283 / 1080, y: 176 / 1080, w: 515 / 1080, h: 630 / 1080 },
    "InvictusParfum": { id: '1798830218212485229', b: C887284c + 'InvictusParfum-bottle.webp', bg: C887284c + 'InvictusParfum-bg.webp', s: C887284c + 'InvictusParfum-bottle-s.webp', x: 240 / 1080, y: 378 / 1080, w: 600 / 1080, h: 428 / 1080 },
    "theoneedt": { id: '1798830001748217844', b: C887284c + 'theoneedt-bottle.webp', bg: C887284c + 'theoneedt-bg.webp', s: C887284c + 'theoneedt-bottle-s.webp', x: 240 / 1080, y: 351 / 1080, w: 600 / 1080, h: 455 / 1080 },
    "Guerlain": { id: '1798825306692045098', b: C887284c + 'Guerlain-bottle.webp', bg: C887284c + 'Guerlain-bg.webp', s: C887284c + 'Guerlain-bottle-s.webp', x: 240 / 1080, y: 372 / 1080, w: 600 / 1080, h: 434 / 1080 },
    "YaraLattafa": { id: '1798827695877726326', b: C887284c + 'YaraLattafa-bottle.webp', bg: C887284c + 'YaraLattafa-bg.webp', s: C887284c + 'YaraLattafa-bottle-s.webp', x: 240 / 1080, y: 229 / 1080, w: 600 / 1080, h: 577 / 1080 },
    "LeBeau": { id: '1798824914435856420', b: C887284c + 'LeBeau-bottle.webp', bg: C887284c + 'LeBeau-bg.webp', s: C887284c + 'LeBeau-bottle-s.webp', x: 299 / 1080, y: 176 / 1080, w: 482 / 1080, h: 630 / 1080 },
    "Invictus": { id: '1798824752083134699', b: C887284c + 'Invictus-bottle.webp', bg: C887284c + 'Invictus-bg.webp', s: C887284c + 'Invictus-bottle-s.webp', x: 240 / 1080, y: 248 / 1080, w: 600 / 1080, h: 558 / 1080 },
    "Mademoiselle": { id: '1798825617723959503', b: C887284c + 'Mademoiselle-bottle.webp', bg: C887284c + 'Mademoiselle-bg.webp', s: C887284c + 'Mademoiselle-bottle-s.webp', x: 240 / 1080, y: 242 / 1080, w: 600 / 1080, h: 564 / 1080 },
    "Olympea": { id: '1798827046561092513', b: C887284c + 'Olympea-bottle.webp', bg: C887284c + 'Olympea-bg.webp', s: C887284c + 'Olympea-bottle-s.webp', x: 240 / 1080, y: 258 / 1080, w: 600 / 1080, h: 548 / 1080 },
    "leparf": { id: '1798826058954994138', b: C887284c + 'leparf-bottle.webp', bg: C887284c + 'leparf-bg.webp', s: C887284c + 'leparf-bottle-s.webp', x: 240 / 1080, y: 202 / 1080, w: 600 / 1080, h: 604 / 1080 },
    "Interdit": { id: '1798825876853389043', b: C887284c + 'Interdit-bottle.webp', bg: C887284c + 'Interdit-bg.webp', s: C887284c + 'Interdit-bottle-s.webp', x: 240 / 1080, y: 293 / 1080, w: 600 / 1080, h: 513 / 1080 },
    "bvlg": { id: '1798825347342712149', b: C887284c + 'bvlg-bottle.webp', bg: C887284c + 'bvlg-bg.webp', s: C887284c + 'bvlg-bottle-s.webp', x: 240 / 1080, y: 237 / 1080, w: 600 / 1080, h: 569 / 1080 },
    "Jadore0": { id: '1798830082927603239', b: C9037cbe + 'Jadore0-bottle.webp', bg: C9037cbe + 'Jadore0-bg.webp', s: C9037cbe + 'Jadore0-bottle-s.webp', x: 428 / 1080, y: 176 / 1080, w: 225 / 1080, h: 630 / 1080 },
    "Belle": { id: '1798830231770740281', b: C9037cbe + 'Belle-bottle.webp', bg: C9037cbe + 'Belle-bg.webp', s: C9037cbe + 'Belle-bottle-s.webp', x: 305 / 1080, y: 176 / 1080, w: 471 / 1080, h: 630 / 1080 },
    "no5": { id: '1798827344121959223', b: C9037cbe + 'no5-bottle.webp', bg: C9037cbe + 'no5-bg.webp', s: C9037cbe + 'no5-bottle-s.webp', x: 240 / 1080, y: 275 / 1080, w: 600 / 1080, h: 531 / 1080 },
    "Pura": { id: '1798828155684444524', b: C9037cbe + 'Pura-bottle.webp', bg: C9037cbe + 'Pura-bg.webp', s: C9037cbe + 'Pura-bottle-s.webp', x: 397 / 1080, y: 176 / 1080, w: 286 / 1080, h: 630 / 1080 },
    "si2024": { id: '1798828575227835166', b: C9037cbe + 'si2024-bottle.webp', bg: C9037cbe + 'si2024-bg.webp', s: C9037cbe + 'si2024-bottle-s.webp', x: 289 / 1080, y: 176 / 1080, w: 502 / 1080, h: 630 / 1080 },
    "golduomo": { id: '1798827452345509106', b: C9037cbe + 'golduomo-bottle.webp', bg: C9037cbe + 'golduomo-bg.webp', s: C9037cbe + 'golduomo-bottle-s.webp', x: 240 / 1080, y: 301 / 1080, w: 600 / 1080, h: 505 / 1080 },
    "Tuxedo": { id: '1798830191190684359', b: C9037cbe + 'Tuxedo-bottle.webp', bg: C9037cbe + 'Tuxedo-bg.webp', s: C9037cbe + 'Tuxedo-bottle-s.webp', x: 263 / 1080, y: 176 / 1080, w: 555 / 1080, h: 630 / 1080 },
    "Iris": { id: '1798829961211622354', b: C9037cbe + 'Iris-bottle.webp', bg: C9037cbe + 'Iris-bg.webp', s: C9037cbe + 'Iris-bottle-s.webp', x: 240 / 1080, y: 355 / 1080, w: 600 / 1080, h: 451 / 1080 },
    "bomb1": { id: '1798824670918156347', b: C9037cbe + 'bomb1-bottle.webp', bg: C9037cbe + 'bomb1-bg.webp', s: C9037cbe + 'bomb1-bottle-s.webp', x: 240 / 1080, y: 310 / 1080, w: 600 / 1080, h: 496 / 1080 },
    "oneonly": { id: '1798826532374939916', b: C9037cbe + 'oneonly-bottle.webp', bg: C9037cbe + 'oneonly-bg.webp', s: C9037cbe + 'oneonly-bottle-s.webp', x: 332 / 1080, y: 176 / 1080, w: 417 / 1080, h: 630 / 1080 },
    "NudeCoralDiamond": { id: '1798825658318140614', b: C9037cbe + 'NudeCoralDiamond-bottle.webp', bg: C9037cbe + 'NudeCoralDiamond-bg.webp', s: C9037cbe + 'NudeCoralDiamond-bottle-s.webp', x: 445 / 1080, y: 176 / 1080, w: 191 / 1080, h: 630 / 1080 },
    "goldone": { id: '1798828737621895884', b: C9037cbe + 'goldone-bottle.webp', bg: C9037cbe + 'goldone-bg.webp', s: C9037cbe + 'goldone-bottle-s.webp', x: 240 / 1080, y: 320 / 1080, w: 600 / 1080, h: 486 / 1080 },
    "siedpintense": { id: '1798829294132461544', b: C9037cbe + 'siedpintense-bottle.webp', bg: C9037cbe + 'siedpintense-bg.webp', s: C9037cbe + 'siedpintense-bottle-s.webp', x: 291 / 1080, y: 176 / 1080, w: 499 / 1080, h: 630 / 1080 },
    "ivomen": { id: '1798828778136380070', b: C9037cbe + 'ivomen-bottle.webp', bg: C9037cbe + 'ivomen-bg.webp', s: C9037cbe + 'ivomen-bottle-s.webp', x: 240 / 1080, y: 294 / 1080, w: 600 / 1080, h: 512 / 1080 },
    "Scandalmenint": { id: '1798828494037560760', b: C9037cbe + 'Scandalmenint-bottle.webp', bg: C9037cbe + 'Scandalmenint-bg.webp', s: C9037cbe + 'Scandalmenint-bottle-s.webp', x: 240 / 1080, y: 290 / 1080, w: 600 / 1080, h: 516 / 1080 },
    "Divine": { id: '1798826438791869901', b: C9037cbe + 'Divine-bottle.webp', bg: C9037cbe + 'Divine-bg.webp', s: C9037cbe + 'Divine-bottle-s.webp', x: 317 / 1080, y: 176 / 1080, w: 447 / 1080, h: 630 / 1080 },
    "extremeguerlain": { id: '1798824058920765164', b: C9037cbe + 'extremeguerlain-bottle.webp', bg: C9037cbe + 'extremeguerlain-bg.webp', s: C9037cbe + 'extremeguerlain-bottle-s.webp', x: 240 / 1080, y: 290 / 1080, w: 600 / 1080, h: 516 / 1080 },
    "caferose": { id: '1798827330613962330', b: C9037cbe + 'caferose-bottle.webp', bg: C9037cbe + 'caferose-bg.webp', s: C9037cbe + 'caferose-bottle-s.webp', x: 240 / 1080, y: 362 / 1080, w: 600 / 1080, h: 444 / 1080 },
    "fatale": { id: '1798830285825654587', b: C9037cbe + 'fatale-bottle.webp', bg: C9037cbe + 'fatale-bg.webp', s: C9037cbe + 'fatale-bottle-s.webp', x: 240 / 1080, y: 193 / 1080, w: 600 / 1080, h: 613 / 1080 },
    "Absolute": { id: '1798825671822755013', b: C9037cbe + 'Absolute-bottle.webp', bg: C9037cbe + 'Absolute-bg.webp', s: C9037cbe + 'Absolute-bottle-s.webp', x: 240 / 1080, y: 245 / 1080, w: 600 / 1080, h: 561 / 1080 },
    "creedimperial": { id: '1798825266136449041', b: C9037cbe + 'creedimperial-bottle.webp', bg: C9037cbe + 'creedimperial-bg.webp', s: C9037cbe + 'creedimperial-bottle-s.webp', x: 240 / 1080, y: 255 / 1080, w: 600 / 1080, h: 551 / 1080 },
    "diorhomme1": { id: '1798826426480449782', b: C9037cbe + 'diorhomme1-bottle.webp', bg: C9037cbe + 'diorhomme1-bg.webp', s: C9037cbe + 'diorhomme1-bottle-s.webp', x: 240 / 1080, y: 177 / 1080, w: 600 / 1080, h: 629 / 1080 },
    "SaabW": { id: '1798828886407118496', b: C296afec + 'SaabW-bottle.webp', bg: C296afec + 'SaabW-bg.webp', s: C296afec + 'SaabW-bottle-s.webp', x: 240 / 1080, y: 345 / 1080, w: 600 / 1080, h: 461 / 1080 },
    "labelle1": { id: '1798829309893681867', b: C296afec + 'labelle1-bottle.webp', bg: C296afec + 'labelle1-bg.webp', s: C296afec + 'labelle1-bottle-s.webp', x: 320 / 1080, y: 176 / 1080, w: 441 / 1080, h: 630 / 1080 },
    "priv": { id: '1798826518858339449', b: C296afec + 'priv-bottle.webp', bg: C296afec + 'priv-bg.webp', s: C296afec + 'priv-bottle-s.webp', x: 278 / 1080, y: 176 / 1080, w: 525 / 1080, h: 630 / 1080 },
    "Fame": { id: '1798827357751461245', b: C296afec + 'Fame-bottle.webp', bg: C296afec + 'Fame-bg.webp', s: C296afec + 'Fame-bottle-s.webp', x: 240 / 1080, y: 267 / 1080, w: 600 / 1080, h: 539 / 1080 },
    "Extradose": { id: '1798827709424566459', b: C296afec + 'Extradose-bottle.webp', bg: C296afec + 'Extradose-bg.webp', s: C296afec + 'Extradose-bottle-s.webp', x: 240 / 1080, y: 392 / 1080, w: 600 / 1080, h: 414 / 1080 },
    "kobra": { id: '1798824792756509173', b: C296afec + 'kobra-bottle.webp', bg: C296afec + 'kobra-bg.webp', s: C296afec + 'kobra-bottle-s.webp', x: 365 / 1080, y: 176 / 1080, w: 351 / 1080, h: 630 / 1080 },
    "Bouquet": { id: '1798829404183166896', b: C296afec + 'Bouquet-bottle.webp', bg: C296afec + 'Bouquet-bg.webp', s: C296afec + 'Bouquet-bottle-s.webp', x: 240 / 1080, y: 338 / 1080, w: 600 / 1080, h: 468 / 1080 },
    "donnapp": { id: '1798826370051339737', b: C296afec + 'donnapp-bottle.webp', bg: C296afec + 'donnapp-bg.webp', s: C296afec + 'donnapp-bottle-s.webp', x: 240 / 1080, y: 397 / 1080, w: 600 / 1080, h: 409 / 1080 },
    "jpglabelleleparfum": { id: '1798829363641929768', b: C296afec + 'jpglabelleleparfum-bottle.webp', bg: C296afec + 'jpglabelleleparfum-bg.webp', s: C296afec + 'jpglabelleleparfum-bottle-s.webp', x: 286 / 1080, y: 176 / 1080, w: 508 / 1080, h: 630 / 1080 },
    "Extraintense": { id: '1798826816503001089', b: C296afec + 'Extraintense-bottle.webp', bg: C296afec + 'Extraintense-bg.webp', s: C296afec + 'Extraintense-bottle-s.webp', x: 277 / 1080, y: 176 / 1080, w: 526 / 1080, h: 630 / 1080 },
    "Megamare": { id: '1798828629346805415', b: C296afec + 'Megamare-bottle.webp', bg: C296afec + 'Megamare-bg.webp', s: C296afec + 'Megamare-bottle-s.webp', x: 240 / 1080, y: 303 / 1080, w: 600 / 1080, h: 503 / 1080 },
    "Devotion": { id: '1798829485446879674', b: C296afec + 'Devotion-bottle.webp', bg: C296afec + 'Devotion-bg.webp', s: C296afec + 'Devotion-bottle-s.webp', x: 262 / 1080, y: 176 / 1080, w: 556 / 1080, h: 630 / 1080 },
    "Azzurra": { id: '1798825076722809844', b: C296afec + 'Azzurra-bottle.webp', bg: C296afec + 'Azzurra-bg.webp', s: C296afec + 'Azzurra-bottle-s.webp', x: 240 / 1080, y: 333 / 1080, w: 600 / 1080, h: 473 / 1080 },
    "Teriaq": { id: '1798825849811231971', b: C296afec + 'Teriaq-bottle.webp', bg: C296afec + 'Teriaq-bg.webp', s: C296afec + 'Teriaq-bottle-s.webp', x: 437 / 1080, y: 176 / 1080, w: 207 / 1080, h: 630 / 1080 },
    "scenther": { id: '1798827479382984951', b: C296afec + 'scenther-bottle.webp', bg: C296afec + 'scenther-bg.webp', s: C296afec + 'scenther-bottle-s.webp', x: 240 / 1080, y: 238 / 1080, w: 600 / 1080, h: 568 / 1080 },
    "divine1": { id: '1798829907130829333', b: C296afec + 'divine1-bottle.webp', bg: C296afec + 'divine1-bg.webp', s: C296afec + 'divine1-bottle-s.webp', x: 317 / 1080, y: 176 / 1080, w: 447 / 1080, h: 630 / 1080 },
    "hero": { id: '1798829771751705401', b: C296afec + 'hero-bottle.webp', bg: C296afec + 'hero-bg.webp', s: C296afec + 'hero-bottle-s.webp', x: 240 / 1080, y: 328 / 1080, w: 600 / 1080, h: 478 / 1080 },
    "Light": { id: '1798827844606744785', b: C296afec + 'Light-bottle.webp', bg: C296afec + 'Light-bg.webp', s: C296afec + 'Light-bottle-s.webp', x: 275 / 1080, y: 176 / 1080, w: 530 / 1080, h: 630 / 1080 },
    "Bellee": { id: '1798829988254839186', b: C17332ec + 'Bellee-bottle.webp', bg: C17332ec + 'Bellee-bg.webp', s: C17332ec + 'Bellee-bottle-s.webp', x: 240 / 1080, y: 376 / 1080, w: 600 / 1080, h: 430 / 1080 },
    "Scandal": { id: '1798828088071401814', b: C17332ec + 'Scandal-bottle.webp', bg: C17332ec + 'Scandal-bg.webp', s: C17332ec + 'Scandal-bottle-s.webp', x: 240 / 1080, y: 178 / 1080, w: 600 / 1080, h: 628 / 1080 },
    "Sea": { id: '1798825103790765089', b: C17332ec + 'Sea-bottle.webp', bg: C17332ec + 'Sea-bg.webp', s: C17332ec + 'Sea-bottle-s.webp', x: 240 / 1080, y: 318 / 1080, w: 600 / 1080, h: 488 / 1080 },
    "bacca": { id: '1798828385773738189', b: C17332ec + 'bacca-bottle.webp', bg: C17332ec + 'bacca-bg.webp', s: C17332ec + 'bacca-bottle-s.webp', x: 240 / 1080, y: 192 / 1080, w: 600 / 1080, h: 614 / 1080 },
    "212gold": { id: '1798826600009820219', b: C17332ec + '212gold-bottle.webp', bg: C17332ec + '212gold-bg.webp', s: C17332ec + '212gold-bottle-s.webp', x: 279 / 1080, y: 176 / 1080, w: 523 / 1080, h: 630 / 1080 },
    "Royal": { id: '1798825809254839649', b: C17332ec + 'Royal-bottle.webp', bg: C17332ec + 'Royal-bg.webp', s: C17332ec + 'Royal-bottle-s.webp', x: 240 / 1080, y: 326 / 1080, w: 600 / 1080, h: 480 / 1080 },
    "youLeather": { id: '1798829553057468426', b: C17332ec + 'youLeather-bottle.webp', bg: C17332ec + 'youLeather-bg.webp', s: C17332ec + 'youLeather-bottle-s.webp', x: 240 / 1080, y: 305 / 1080, w: 600 / 1080, h: 501 / 1080 },
    "Collector": { id: '1798827398244501167', b: C17332ec + 'Collector-bottle.webp', bg: C17332ec + 'Collector-bg.webp', s: C17332ec + 'Collector-bottle-s.webp', x: 263 / 1080, y: 176 / 1080, w: 554 / 1080, h: 630 / 1080 },
    "ScandalLeParfum": { id: '1798828304561113308', b: C17332ec + 'ScandalLeParfum-bottle.webp', bg: C17332ec + 'ScandalLeParfum-bg.webp', s: C17332ec + 'ScandalLeParfum-bottle-s.webp', x: 306 / 1080, y: 176 / 1080, w: 469 / 1080, h: 630 / 1080 },
    "Orchid": { id: '1798828277523650506', b: C2 + 'Orchid-bottle.webp', bg: C2 + 'Orchid-bg.webp', s: C2 + 'Orchid-bottle-s.webp', x: 240 / 1080, y: 257 / 1080, w: 600 / 1080, h: 549 / 1080 },
    "xslex": { id: '1798828223439919305', b: C2 + 'xslex-bottle.webp', bg: C2 + 'xslex-bg.webp', s: C2 + 'xslex-bottle-s.webp', x: 271 / 1080, y: 176 / 1080, w: 538 / 1080, h: 630 / 1080 },
    "you": { id: '1798828832306409944', b: C2 + 'you-bottle.webp', bg: C2 + 'you-bg.webp', s: C2 + 'you-bottle-s.webp', x: 240 / 1080, y: 315 / 1080, w: 600 / 1080, h: 491 / 1080 },
    "Bloom": { id: '1798827898809376011', b: C2 + 'Bloom-bottle.webp', bg: C2 + 'Bloom-bg.webp', s: C2 + 'Bloom-bottle-s.webp', x: 240 / 1080, y: 247 / 1080, w: 600 / 1080, h: 559 / 1080 },
    "Manifesto": { id: '1798826870607381808', b: C2 + 'Manifesto-bottle.webp', bg: C2 + 'Manifesto-bg.webp', s: C2 + 'Manifesto-bottle-s.webp', x: 355 / 1080, y: 176 / 1080, w: 370 / 1080, h: 630 / 1080 },
    "Because": { id: '1798827276499215850', b: C2 + 'Because-bottle.webp', bg: C2 + 'Because-bg.webp', s: C2 + 'Because-bottle-s.webp', x: 240 / 1080, y: 355 / 1080, w: 600 / 1080, h: 451 / 1080 },
    "GoldenOud": { id: '1798828318108361170', b: C2 + 'GoldenOud-bottle.webp', bg: C2 + 'GoldenOud-bg.webp', s: C2 + 'GoldenOud-bottle-s.webp', x: 252 / 1080, y: 176 / 1080, w: 577 / 1080, h: 630 / 1080 },
    "Gorgeous": { id: '1798829130998471449', b: C2 + 'Gorgeous-bottle.webp', bg: C2 + 'Gorgeous-bg.webp', s: C2 + 'Gorgeous-bottle-s.webp', x: 278 / 1080, y: 176 / 1080, w: 524 / 1080, h: 630 / 1080 },
    "afgano": { id: '1798824495080763325', b: C2 + 'afgano-bottle.webp', bg: C2 + 'afgano-bg.webp', s: C2 + 'afgano-bottle-s.webp', x: 249 / 1080, y: 176 / 1080, w: 582 / 1080, h: 630 / 1080 },
    hugscent: { id: '1798825712706182306', b: 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/hugscent-bottle.webp', bg: 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/hugscent-bg.webp', s: 'https://cdn.jsdelivr.net/gh/okavic04-maker/zella-bottles@b191052bb5de83ed20582f894ccb4c52870e3dc6/bottles/hugscent-bottle-s.webp', x: 341 / 1080, y: 171 / 1080, w: 399 / 1080, h: 635 / 1080 } };
  function byId(src) { for (var k in B) if (src && src.indexOf(B[k].id) > -1) return B[k]; return null; }
  var css = document.createElement('style'); css.id = 'zbf-css';
  css.textContent =
    '.zbf-wrap{position:absolute;pointer-events:none;overflow:hidden;z-index:1}' +
    '.zbf-wrap>img{position:absolute;display:block;max-width:none}' +
    '.zbf-p{position:absolute;will-change:transform;transform-origin:50% 0}' +
    '.zbf-p>img{width:100%;height:100%;display:block;transform-origin:50% 0}' +
    '.zbf-in{animation:zbfIn 1s cubic-bezier(.2,.8,.3,1) 1}' +
    '@keyframes zbfIn{0%{transform:scale(.92)}60%{transform:scale(1.025)}100%{transform:none}}' +
    '.zbf-c{position:absolute;pointer-events:none;z-index:2;opacity:0;transform-origin:50% 0;transition:transform .18s ease-out,filter .25s;max-width:none;background:none!important;border:0!important;border-radius:0!important;padding:0!important;box-shadow:none!important;object-fit:fill!important}' +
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
  function placeC(i, c, d) { var W = i.offsetWidth, H = i.offsetHeight; c.style.left = i.offsetLeft + d.x * W + 'px'; c.style.top = i.offsetTop + d.y * H + 'px'; c.style.width = d.w * W + 'px'; c.style.height = d.h * H + 'px'; }
  function cards() {
    // the theme reuses a card for another product (Best Sellers / lists): drop a layer whose picture changed, keep the others on size
    [].forEach.call(document.querySelectorAll('img[data-zbfc]'), function (i) {
      var d = byId(i.currentSrc || i.src), c = i._zbfc;
      if (!d || d.id !== i.dataset.zbfc || !i.isConnected) { if (c && c.parentNode) c.parentNode.removeChild(c); i._zbfc = null; delete i.dataset.zbfc; return; }
      if (c && c.isConnected) placeC(i, c, d);
    });
    [].forEach.call(document.querySelectorAll('.zbf-c'), function (c) { var i = c._zbfi; if (!i || !i.isConnected || i._zbfc !== c || c.parentNode !== i.parentElement) c.parentNode.removeChild(c); });
    [].forEach.call(document.querySelectorAll('img'), function (i) {
      if (i.dataset.zbfc || i.classList.contains('zbf-c') || i.offsetWidth < 60 || i.closest('.p_gallery_container,[data-cart],#zop,.zbf-wrap,#zcap-st,.zcm-fly')) return;
      var d = byId(i.currentSrc || i.src); if (!d || !i.complete || !i.naturalWidth || +getComputedStyle(i).opacity < .98) return;
      i.dataset.zbfc = d.id;
      var par = i.parentElement; if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      var c = new Image(); c.alt = ''; c.className = 'zbf-c'; c.src = d.s;
      c.decode().then(function () {
        if (i.dataset.zbfc !== d.id || byId(i.currentSrc || i.src) !== d || !i.isConnected) return;   // picture changed while loading
        placeC(i, c, d); c._zbfi = i;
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
