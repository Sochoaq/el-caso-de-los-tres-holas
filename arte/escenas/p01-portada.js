// p01-portada · v3 · "El caso de los tres holas" — Concepto A: la detective y el sospechoso.
// Noche cálida en el campo de girasoles. Mar de Miel (3/4, gorra de cazador de tartán miel y capita) examina
// con una lupa al sospechoso: Alejandro, sonrojado, hombros encogidos, las manos a la espalda escondiendo un sobre
// lacrado (el lector lo ve; ella todavía no). Chispa es el farol y la luz principal.
// Easter eggs: tres farolitos-"hola" unidos por un hilo dorado en el horizonte; en la lupa, el girasol del bolsillo
// de él con el centro en forma de coma dorada; lacre vino (#7a1f2e, el de sus uñas) con monograma "A" y tres
// arañazos dorados finos.
// Zona de título (pág. 1): S:[120, 60, 880, 380, 'oscuro', 'center'] → cielo nocturno sereno.
// La tapa recorta y 200–1000: todo lo importante está en y ≥ 400.
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var KA = window.KIT_ARM;
  function f(n) { return Math.round(n * 10) / 10; }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra === undefined ? OL : extra) + '/>'; }
  function arm(o) { return KA ? KA.arm(o) : ''; }
  function rad(a) { return a * Math.PI / 180; }
  // Transformación de figura: marco 240×620 → escena. translate(X Y) scale(S) rotate(R 120 604)
  function T(X, Y, S, R) { return { X: X, Y: Y, S: S, R: R }; }
  function tf(t, p) {
    var a = rad(t.R), c = Math.cos(a), s = Math.sin(a), dx = p[0] - 120, dy = p[1] - 604;
    return [t.X + (120 + dx * c - dy * s) * t.S, t.Y + (604 + dx * s + dy * c) * t.S];
  }
  function tAttr(t) { return 'translate(' + f(t.X) + ' ' + f(t.Y) + ') scale(' + t.S + ') rotate(' + t.R + ' 120 604)'; }
  var seed = 1201;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* ------------------------------------------------------------------ defs */
  var o = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice"><defs>' +
    '<linearGradient id="s01-sky" x1="0" y1="0" x2="0" y2="640" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#121535"/><stop offset=".34" stop-color="#1b1f3b"/><stop offset=".6" stop-color="#2f2a55"/>' +
      '<stop offset=".76" stop-color="#5a4170"/><stop offset=".88" stop-color="#b9707a"/><stop offset="1" stop-color="#e9a25a"/></linearGradient>' +
    '<radialGradient id="s01-glow" cx="540" cy="470" r="420" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".18" stop-color="#ffd98a" stop-opacity=".55"/>' +
      '<stop offset=".5" stop-color="#f5b841" stop-opacity=".16"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s01-night" cx="560" cy="560" r="640" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".32" stop-color="#fff" stop-opacity="0"/>' +
      '<stop offset=".7" stop-color="#2a2350" stop-opacity=".42"/><stop offset="1" stop-color="#14122e" stop-opacity=".7"/></radialGradient>' +
    '<radialGradient id="s01-glowbb"><stop offset="0" stop-color="#fff3c4" stop-opacity=".9"/><stop offset=".3" stop-color="#ffd98a" stop-opacity=".45"/><stop offset=".65" stop-color="#f5b841" stop-opacity=".12"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s01-rim"><stop offset="0" stop-color="#a99bd8" stop-opacity=".55"/><stop offset=".6" stop-color="#8a7bc4" stop-opacity=".2"/><stop offset="1" stop-color="#8a7bc4" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s01-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".4"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="s01-moonhalo"><stop offset="0" stop-color="#fff3c4" stop-opacity=".45"/><stop offset=".5" stop-color="#d8c4e6" stop-opacity=".12"/><stop offset="1" stop-color="#8a7bc4" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s01-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f6a45"/><stop offset=".5" stop-color="#3d5539"/><stop offset="1" stop-color="#2c3d2c"/></linearGradient>' +
    '<linearGradient id="s01-path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a77a"/><stop offset="1" stop-color="#a7835c"/></linearGradient>' +
    '<radialGradient id="s01-glass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".28"/><stop offset=".55" stop-color="#dff3ff" stop-opacity=".08"/><stop offset="1" stop-color="#9fc6e0" stop-opacity=".22"/></radialGradient>' +
    '<linearGradient id="s01-brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1d083"/><stop offset=".45" stop-color="#c99a45"/><stop offset="1" stop-color="#8a6326"/></linearGradient>' +
    '<linearGradient id="s01-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3df"/><stop offset="1" stop-color="#ead8b4"/></linearGradient>' +
    // tartán miel de la gorra
    '<pattern id="s01-tartan" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">' +
      '<rect width="22" height="22" fill="#d9962b"/><rect x="0" y="7" width="22" height="5" fill="#b8741c" opacity=".7"/>' +
      '<rect x="7" y="0" width="5" height="22" fill="#b8741c" opacity=".7"/><rect x="0" y="16" width="22" height="1.6" fill="#6b4226" opacity=".75"/>' +
      '<rect x="16" y="0" width="1.6" height="22" fill="#6b4226" opacity=".75"/><rect x="0" y="3" width="22" height="1" fill="#f6e3b0" opacity=".7"/>' +
      '<rect x="3" y="0" width="1" height="22" fill="#f6e3b0" opacity=".7"/></pattern>' +
    '</defs>';

  /* ------------------------------------------------------------ 1. cielo */
  o += '<rect x="-30" y="-30" width="1060" height="700" fill="url(#s01-sky)"/>' +
    // bruma cálida del horizonte (solo pintura suave, sin vetas en la zona del título)
    '<g filter="url(#k-gouache-lite)"><ellipse cx="520" cy="560" rx="700" ry="80" fill="#f3b46a" opacity=".35"/>' +
    '<ellipse cx="300" cy="470" rx="260" ry="26" fill="#6d5684" opacity=".35"/><ellipse cx="820" cy="430" rx="220" ry="22" fill="#6d5684" opacity=".3"/></g>';
  // estrellitas muy tenues (en la zona del título, opacidad ≤ .5)
  var stars = [[170, 110, .35], [300, 210, .3], [455, 95, .28], [640, 170, .32], [790, 105, .35], [860, 260, .3], [230, 330, .25], [700, 310, .25]];
  stars.forEach(function (s, i) {
    o += '<g class="a-twinkle" style="animation-delay:-' + (i * .7).toFixed(1) + 's"><circle cx="' + s[0] + '" cy="' + s[1] + '" r="2.2" fill="#fff3c4" opacity="' + s[2] + '"/></g>';
  });
  // estrellas algo más vivas fuera de la zona del título
  [[40, 440, 2.8], [960, 120, 2.6], [70, 230, 2.4], [935, 330, 2.6], [150, 470, 2.2]].forEach(function (s, i) {
    o += '<g class="a-twinkle" style="animation-delay:-' + (i * 1.1).toFixed(1) + 's"><circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] + '" fill="#fff6d6" opacity=".75"/></g>';
  });
  // luna creciente baja, a la izquierda
  o += '<circle cx="96" cy="420" r="80" fill="url(#s01-moonhalo)"/>' +
    '<path d="M118 392 A34 34 0 1 0 122 452 A27 27 0 1 1 118 392Z" fill="#fff3c4" opacity=".95"/>';

  /* ----------------------- 2. tres farolitos-"hola" unidos por un hilo dorado */
  var far = [[800, 478, .5], [872, 452, .46], [944, 486, .52]];
  o += '<path d="M' + (far[0][0] + 20) + ' ' + (far[0][1] + 30) + ' Q836 500 ' + (far[1][0] + 18) + ' ' + (far[1][1] + 28) +
    ' Q910 510 ' + (far[2][0] + 21) + ' ' + (far[2][1] + 31) + '" fill="none" stroke="#f5d06a" stroke-width="1.6" opacity=".85" filter="url(#k-glow)"/>';
  far.forEach(function (p, i) {
    o += '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><g class="a-float" style="animation-delay:-' + (i * 1.3) + 's">' +
      '<use href="#k-farolito" width="' + f(80 * p[2]) + '" height="' + f(110 * p[2]) + '"/></g></g>';
  });

  /* ---------------------------------------------- 3. colinas y pinos lejanos */
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M-30 560 C80 530 190 548 300 540 C420 530 520 556 640 546 C760 536 880 520 1030 548 L1030 700 L-30 700Z" fill="#6c5a86"/>' +
    '<path d="M-30 590 C120 566 250 586 380 578 C520 570 640 592 780 580 C880 572 960 566 1030 576 L1030 720 L-30 720Z" fill="#4a4270"/>';
  for (var i = 0; i < 16; i++) {
    var px = -10 + i * 68 + rnd() * 30, ph = 46 + rnd() * 30;
    o += '<use href="#k-pino-lejano" x="' + f(px) + '" y="' + f(588 - ph) + '" width="' + f(ph * 200 / 360) + '" height="' + f(ph) + '" opacity=".55"/>';
  }
  o += '</g>';

  /* -------------------------------------- 4. campo de girasoles (plano medio) */
  o += '<g filter="url(#k-gouache-lite)"><path d="M-30 612 C200 596 420 612 600 604 C780 598 900 606 1030 600 L1030 1030 L-30 1030Z" fill="#3f5a3b"/></g>';
  var testigos = '';
  // fila lejana: girasoles pequeños mirando hacia ella (x≈380)
  for (i = 0; i < 22; i++) {
    var gx = -20 + i * 48 + rnd() * 18, gy = 612 + rnd() * 16, gs = 34 + rnd() * 8;
    var toRight = gx < 380;
    testigos += '<g transform="translate(' + f(gx) + ' ' + f(gy) + ')"><path d="M0 0 L0 40" stroke="#3a6b35" stroke-width="3"/>' +
      (toRight ? '<use href="#k-girasol-34" x="' + f(-gs / 2) + '" y="' + f(-gs / 2) + '" width="' + f(gs) + '" height="' + f(gs) + '"/>'
        : '<g transform="scale(-1 1)"><use href="#k-girasol-34" x="' + f(-gs / 2) + '" y="' + f(-gs / 2) + '" width="' + f(gs) + '" height="' + f(gs) + '"/></g>') + '</g>';
  }
  // fila central: los diez testigos (más grandes)
  var diez = [[30, 690], [118, 700], [205, 688], [470, 696], [560, 690], [740, 700], [812, 688], [884, 702], [952, 690], [380, 702]];
  diez.forEach(function (d, k) {
    var gs = 66, toRight = d[0] < 380;
    testigos += '<g transform="translate(' + d[0] + ' ' + d[1] + ')"><g class="a-sway" style="animation-delay:-' + (k * .6).toFixed(1) + 's">' +
      '<path d="M0 0 C-3 30 2 60 0 90" fill="none" stroke="#3a6b35" stroke-width="5"/>' +
      '<use href="#k-hoja-girasol" x="' + (toRight ? -2 : -34) + '" y="30" width="36" height="45" transform="rotate(' + (toRight ? 30 : -30) + ' 0 50)"/>' +
      (toRight ? '<use href="#k-girasol-34" x="-33" y="-33" width="66" height="66"/>'
        : '<g transform="scale(-1 1)"><use href="#k-girasol-34" x="-33" y="-33" width="66" height="66"/></g>') + '</g></g>';
  });
  o += '<g>' + testigos + '</g>';

  /* ------------------------------------------------- 5. suelo de primer plano */
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M-30 760 C180 744 380 752 560 748 C760 744 880 752 1030 744 L1030 1030 L-30 1030Z" fill="url(#s01-ground)"/>' +
    // sendero de tierra que llega a sus pies
    '<path d="M360 1030 C380 940 420 880 470 830 C500 800 560 784 640 780 C600 800 580 830 590 880 C600 940 640 990 680 1030Z" fill="url(#s01-path)" opacity=".85"/>' +
    '</g>';

  /* --------------------------------------------------- 6. luz de Chispa (fondo) */
  o += '<ellipse cx="540" cy="600" rx="470" ry="260" fill="url(#s01-glowbb)" opacity=".8" style="mix-blend-mode:screen"/>' +
    // contraluz lavanda detrás de las siluetas (separa el pelo negro de la noche)
    '<ellipse cx="300" cy="640" rx="230" ry="300" fill="url(#s01-rim)"/><ellipse cx="660" cy="660" rx="200" ry="260" fill="url(#s01-rim)" opacity=".7"/>';

  /* ---- geometría compartida: Mar, su brazo de la lupa y la lupa; Alejandro se coloca para que su bolsillo quede bajo el vidrio */
  var TM = T(190, 407, 1.18, 5);          // Mar, inclinada hacia él desde los pies
  var mSh = [96, 232], mEl = [154, 262], mWr = [208, 256];
  var TA = T(0, 435, 1.08, 3);            // Alejandro (X se calcula abajo)
  var POCKET = [101, 270];
  var wr = tf(TM, mWr), el = tf(TM, mEl);
  var fa = Math.atan2(wr[1] - el[1], wr[0] - el[0]);           // ángulo del antebrazo en la escena
  var fist = [wr[0] + Math.cos(fa) * 13 * TM.S, wr[1] + Math.sin(fa) * 13 * TM.S];
  var Lh = 44, R = 74;
  var pockY = tf(TA, POCKET)[1];
  var hA = Math.asin(Math.max(-.9, Math.min(.9, (pockY - fist[1]) / (Lh + R))));
  var hEnd = [fist[0] + Math.cos(hA) * Lh, fist[1] + Math.sin(hA) * Lh];
  var C = [fist[0] + Math.cos(hA) * (Lh + R), fist[1] + Math.sin(hA) * (Lh + R)];
  var hStart = [fist[0] - Math.cos(hA) * 18, fist[1] - Math.sin(hA) * 18];
  TA.X = C[0] - tf(TA, POCKET)[0];

  /* ======================================================= 7. ALEJANDRO */           // marco 240×620, pies en y≈975
  var ALE = KA ? KA.SKIN.ale : { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var a = '';
  // sombra de contacto
  var aFeet = tf(TA, [120, 604]);
  var sombraA = '<ellipse cx="' + f(aFeet[0] + 6) + '" cy="' + f(aFeet[1] + 2) + '" rx="78" ry="13" fill="#1d2a1c" opacity=".35"/>';
  // —— sobre lacrado, DETRÁS del cuerpo (asoma por la cadera, lado de la espalda = derecha de la pantalla)
  var env = '<g transform="translate(184 384) rotate(20)">' +
    P('M-48 -30 L48 -30 L48 30 L-48 30Z', 'url(#s01-paper)') +
    '<path d="M-48 -30 L0 6 L48 -30" fill="none" stroke="#c7ae86" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M-46 28 L-8 0 M46 28 L8 0" fill="none" stroke="#dcc7a3" stroke-width="1.8"/>' +
    // lacre vino con monograma A y tres arañazos dorados
    '<path d="M0 -6 C9 -8 15 -1 14 7 C15 15 7 20 0 19 C-8 20 -15 14 -14 6 C-15 -2 -8 -8 0 -6Z" fill="#7a1f2e" stroke="#4e1019" stroke-width="1.6"/>' +
    '<circle cx="0" cy="6.5" r="8.6" fill="none" stroke="#5c1622" stroke-width="1.2"/>' +
    '<path d="M-4.4 11 L0 1 L4.4 11 M-2.4 7.6 L2.4 7.6" fill="none" stroke="#d9a447" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M-3 -4 C-3 -6 -1 -8 1 -8" fill="none" stroke="#a8374a" stroke-width="1.4" stroke-linecap="round"/>' +
    '<path d="M20 4 L34 -12 M25 9 L39 -7 M30 14 L44 -2" stroke="#f0c040" stroke-width="2" stroke-linecap="round" opacity=".95"/>' +
    '</g>';
  // —— brazo lejano (su DERECHO, manilla negra): a la espalda, el codo asoma hacia ella
  a += arm({ who: 'ale', sh: [80, 238], angU: 116, angF: 32, sleeve: true, noHand: true, acc: 'manilla', shadeSide: -1 });
  // —— brazo cercano (su IZQUIERDO, reloj): a la espalda, el codo asoma por la derecha
  var aSh = [160, 238], aEl = [198, 292], aWr = [172, 346];
  a += env;
  a += arm({ who: 'ale', sh: aSh, el: aEl, wr: aWr, sleeve: true, noHand: true, acc: 'reloj' });
  // pantalón y tenis
  var pants = 'M80 368 L160 368 C164 430 167 502 167 574 L126 576 L122.5 430 L117.5 430 L114 576 L73 574 C73 502 76 430 80 368Z';
  a += P(pants, 'url(#k-pants-ale)');
  a += '<path d="M120 384 L120 420 M100 472 C102 492 101 512 98 532 M142 472 C140 492 141 512 144 532" fill="none" stroke="#a88f68" stroke-width="1.8" stroke-linecap="round"/>';
  // pies hacia dentro (nervioso): puntas que se tocan
  a += P('M76 568 L116 568 C121 576 124 588 120 597 L72 599 C60 599 58 584 68 575Z', '#fbf7ef') +
    P('M124 570 L164 568 C172 575 176 588 172 597 L124 598 C119 590 119 578 124 570Z', '#fbf7ef') +
    '<path d="M64 592 Q92 596 121 591 M124 592 Q150 596 174 591" fill="none" stroke="#c9bfb1" stroke-width="3" stroke-linecap="round"/>';
  // cuello
  a += P('M108 168 L132 168 L133 214 Q120 221 107 214Z', ALE.skin) + P('M108.5 169 L131.5 169 L132 192 Q120 199 108 192Z', ALE.sh, ' opacity=".85"');
  // camiseta negra sin mangas (las mangas viajan con el brazo), hombros encogidos
  var shirt = 'M86 206 C98 199 108 198 120 201 C132 198 142 199 154 206 C164 211 170 222 170 238 C168 280 162 330 165 382 C142 391 98 391 75 382 C78 330 72 280 70 238 C70 222 76 211 86 206Z';
  a += P(shirt, 'url(#k-shirt-ale)');
  a += '<path d="M142 214 C150 260 152 320 156 384 L166 382 C162 330 166 270 166 232 C162 222 152 214 142 214Z" fill="#100d0e" opacity=".55"/>' +
    '<path d="M92 230 C96 270 94 320 92 372" fill="none" stroke="#4f474c" stroke-width="5" opacity=".4" stroke-linecap="round"/>' +
    '<path d="M100 370 q10 -12 6 -32 M140 368 q-6 -10 -2 -26" fill="none" stroke="#4d4549" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M103 202 Q120 222 137 202 Q120 214 103 202Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  // bolsillo del pecho con su girasol (lo que ella examina)
  a += '<path d="M88 254 L114 254 L113 280 Q101 285 89 280Z" fill="#2f292d" stroke="#4d4549" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M101 262 L100 248" stroke="#3a6b35" stroke-width="3" stroke-linecap="round"/>' +
    '<use href="#k-girasol-front" x="87" y="234" width="28" height="28"/>';
  // cabeza 3/4 espejada (mira a la izquierda, hacia ella), un poco hundida entre los hombros
  a += '<g transform="translate(240 8) scale(-1 1)"><use href="#k-ale-head-34-sonrojado" width="240" height="280"/></g>';
  // mano cercana (con el reloj) agarrando el sobre por el borde, asoma por la cadera
  var hAng = Math.atan2(aWr[1] - aEl[1], aWr[0] - aEl[0]) * 180 / Math.PI;
  a += '<g transform="translate(' + aWr[0] + ' ' + aWr[1] + ') rotate(' + f(hAng - 70) + ')">' + (KA ? KA.hand(ALE, 1, -1, 'grip', false) : '') + '</g>';
  // gotita de sudor cómica
  o += sombraA + '<g transform="' + tAttr(TA) + '"><g filter="url(#k-fig)">' + a + '</g></g>';

  /* ======================================================= 8. MAR DE MIEL */
  var MAR = KA ? KA.SKIN.mar : { skin: '#dfba9d', sh: '#c9a082', sh2: '#a87c60', hi: '#eed0b8' };
  var m = '';
  var mFeet = tf(TM, [120, 604]);
  var sombraM = '<ellipse cx="' + f(mFeet[0] - 4) + '" cy="' + f(mFeet[1] + 2) + '" rx="92" ry="14" fill="#1d2a1c" opacity=".38"/>';
  // melena por detrás
  m += '<use href="#k-mar-hair-back" width="240" height="480"/>';
  // piernas y botas (la de atrás con el talón levantado)
  m += P('M99 494 L115 494 L114 544 L100 544Z', MAR.skin) + P('M125 494 L141 494 L140 544 L126 544Z', MAR.skin);
  m += '<g transform="rotate(-14 98 600)">' + P('M98 534 L116 534 C117 552 118 568 119 582 L119 590 L80 590 C76 590 75 582 81 578 C88 574 95 572 97 566Z', '#231c22') +
    P('M78 587 L121 587 L121 600 C121 603 119 604 116 604 L80 604 C76 604 74 602 74 598 C74 592 75 588 78 587Z', '#120d10') + '</g>';
  m += P('M124 534 L142 534 C144 552 146 566 150 572 C158 574 166 578 166 586 L166 590 L122 590 C122 572 123 552 124 534Z', '#231c22') +
    P('M120 587 L168 587 L168 600 C168 603 166 604 163 604 L124 604 C120 604 119 602 119 598 C119 592 118 588 120 587Z', '#120d10');
  m += '<path d="M104 542 l9 4 M104 549 l9 -4 M104 556 l9 4 M128 542 l9 4 M128 549 l9 -4 M128 556 l9 4" stroke="#6d6070" stroke-width="1.5" stroke-linecap="round"/>';
  // cuello
  m += P('M110 174 L130 174 L131 216 Q120 223 109 216Z', MAR.skin) + P('M110.5 175 L129.5 175 L130 196 Q120 203 110 196Z', MAR.sh, ' opacity=".85"');
  // vestido negro
  var dress = 'M92 214 L103 212 C108 226 113 233 120 234 C127 233 132 226 137 212 L148 214 C152 228 154 244 151 264 C149 284 146 302 147 320 C161 372 175 430 188 488 C168 502 142 506 120 506 C98 506 72 502 52 488 C65 430 79 372 93 320 C94 302 91 284 89 264 C86 244 88 228 92 214Z';
  m += P(dress, 'url(#k-dress-mar)');
  m += '<path d="M140 232 C146 282 146 322 150 342 C162 392 172 442 180 502 L190 498 C178 432 164 372 150 312 C150 282 152 252 148 232Z" fill="#0c080b" opacity=".6"/>' +
    '<path d="M104 342 C100 392 92 442 84 498 M120 348 C120 402 120 452 121 504 M137 342 C142 392 150 442 158 498" fill="none" stroke="#3d333b" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M107 216 Q120 238 133 216" fill="none" stroke="#e3b23c" stroke-width="1.3"/>';
  // brazo lejano (su IZQUIERDO, moña negra): mano en la cadera, el codo asoma bajo la capa
  m += arm({ who: 'mar', sh: [146, 232], el: [182, 284], wr: [156, 322], pose: 'mitten', thumb: 1, handAng: 30, acc: 'mona', ring: false, shadeSide: -1 });
  // brazo cercano (su DERECHO, pulsera): avanza con la lupa (mano aparte, encima del mango)
  m += arm({ who: 'mar', sh: mSh, el: mEl, wr: mWr, noHand: true, acc: 'pulsera' });
  // capita corta tipo Inverness (negra con forro miel), por encima de los hombros
  m += P('M78 214 C92 202 148 200 164 212 C176 224 184 248 186 278 C170 286 150 288 136 282 C128 290 110 292 98 286 C84 290 66 286 56 278 C60 250 66 226 78 214Z', '#2a2128') +
    '<path d="M58 276 C70 284 84 288 98 285 C110 291 128 290 136 281 C150 287 170 285 185 277" fill="none" stroke="#d9962b" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M96 226 C92 246 92 266 96 284 M140 226 C146 246 148 264 144 282" fill="none" stroke="#120d10" stroke-width="2" opacity=".7" stroke-linecap="round"/>' +
    '<path d="M101 212 L120 232 L139 212" fill="none" stroke="#120d10" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M150 222 C164 230 174 248 178 268" fill="none" stroke="#5a4c58" stroke-width="3" opacity=".6" stroke-linecap="round"/>';
  // cabeza 3/4 hacia la derecha: sospecha juguetona
  m += '<use href="#k-mar-head-34-sospecha" width="240" height="280"/>';
  // gorra de cazador (tartán miel): copa, viseras delante (derecha) y detrás, orejeras atadas arriba
  m += '<g>' +
    P('M56 70 C50 34 92 10 128 12 C170 14 196 40 192 74 C170 66 140 62 118 62 C96 62 74 66 56 70Z', 'url(#s01-tartan)') +
    '<path d="M70 58 C90 50 150 48 182 58" fill="none" stroke="#8a5a1e" stroke-width="2" opacity=".6"/>' +
    '<path d="M124 12 C122 30 120 46 118 62" fill="none" stroke="#6b4226" stroke-width="2" opacity=".7"/>' +
    // visera delantera (hacia donde mira)
    P('M176 64 C192 62 212 66 226 76 C214 82 196 82 178 78Z', '#c9852a') +
    '<path d="M180 72 C194 74 208 76 220 76" fill="none" stroke="#8a5a1e" stroke-width="1.6"/>' +
    // visera trasera
    P('M60 68 C48 66 36 72 30 80 C42 82 56 80 66 76Z', '#c9852a') +
    // orejeras recogidas y lazo
    P('M86 28 C96 20 108 18 116 22 C110 30 100 34 90 34Z', '#d9962b', OLt) +
    P('M142 22 C152 20 162 26 168 34 C158 36 148 32 140 28Z', '#d9962b', OLt) +
    P('M122 12 C114 4 104 2 102 8 C104 14 114 14 122 12Z', '#b8741c', OLt) +
    P('M126 12 C134 4 144 2 146 8 C144 14 134 14 126 12Z', '#b8741c', OLt) +
    '<circle cx="124" cy="12" r="4" fill="#8a5a1e" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M64 46 C70 36 80 30 92 26" fill="none" stroke="#f6e3b0" stroke-width="3" opacity=".45" stroke-linecap="round"/>' +
    '</g>';
  o += sombraM + '<g transform="' + tAttr(TM) + '"><g filter="url(#k-fig)">' + m + '</g></g>';

  /* ======================================================= 9. LA LUPA (delante) */
  var L = '';
  // cono de luz de Chispa hacia la lupa y la cara de él
  L += '<ellipse cx="' + f(C[0] - 10) + '" cy="' + f(C[1] - 90) + '" rx="120" ry="150" fill="url(#s01-glowbb)" opacity=".35" style="mix-blend-mode:screen"/>';
  // mango de madera
  L += '<path d="M' + f(hStart[0]) + ' ' + f(hStart[1]) + ' L' + f(hEnd[0]) + ' ' + f(hEnd[1]) + '" stroke="' + INK + '" stroke-width="15" stroke-linecap="round"/>' +
    '<path d="M' + f(hStart[0]) + ' ' + f(hStart[1]) + ' L' + f(hEnd[0]) + ' ' + f(hEnd[1]) + '" stroke="#7a4a2a" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M' + f(hStart[0] + 2) + ' ' + f(hStart[1] - 2) + ' L' + f(hEnd[0]) + ' ' + f(hEnd[1] - 2) + '" stroke="#b07a4a" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>';
  // vidrio: el girasol del bolsillo, aumentado, con el centro en forma de coma dorada
  L += '<clipPath id="s01-lensclip"><circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + (R - 5) + '"/></clipPath>';
  var petals = '';
  for (i = 0; i < 16; i++) {
    var an = i * 22.5;
    petals += '<ellipse cx="0" cy="-42" rx="12" ry="27" transform="rotate(' + an + ')" fill="' + (i % 2 ? '#f7c631' : '#f5b841') + '" stroke="' + INK + '" stroke-width="2.4"/>';
  }
  var comma = 'M2 -24 C16 -24 26 -14 26 0 C26 18 14 32 -6 40 C-12 42 -14 36 -9 33 C1 27 6 21 7 14 C-6 18 -24 12 -26 -4 C-27 -16 -14 -24 2 -24Z';
  L += '<g clip-path="url(#s01-lensclip)">' +
    '<rect x="' + f(C[0] - R) + '" y="' + f(C[1] - R) + '" width="' + 2 * R + '" height="' + 2 * R + '" fill="#3a3236"/>' +
    '<path d="M' + f(C[0] - R) + ' ' + f(C[1] - 34) + ' L' + f(C[0] + R) + ' ' + f(C[1] - 30) + '" stroke="#4d4549" stroke-width="3"/>' +
    '<g transform="translate(' + f(C[0] + 2) + ' ' + f(C[1] + 4) + ') rotate(-8)">' + petals +
      '<path d="' + comma + '" fill="#8a5a1e" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="' + comma + '" fill="none" stroke="#f5d06a" stroke-width="3" transform="scale(.82)" stroke-linejoin="round"/>' +
      '<g fill="#f7d77a" opacity=".85"><circle cx="-8" cy="-8" r="2.2"/><circle cx="4" cy="-12" r="2.2"/><circle cx="14" cy="-4" r="2.2"/><circle cx="-14" cy="2" r="2"/><circle cx="2" cy="2" r="2.4"/><circle cx="12" cy="10" r="2"/><circle cx="-4" cy="12" r="2"/><circle cx="3" cy="24" r="1.8"/></g>' +
      '<path d="M-6 -16 C0 -20 8 -19 12 -15" fill="none" stroke="#fff3c4" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>' +
    '</g>' +
    '<circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + R + '" fill="#ffd98a" opacity=".16"/>' +
    '<circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + R + '" fill="url(#s01-glass)"/>' +
    '</g>';
  // aro de latón
  L += '<circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + (R - 1) + '" fill="none" stroke="' + INK + '" stroke-width="16"/>' +
    '<circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + (R - 1) + '" fill="none" stroke="url(#s01-brass)" stroke-width="10"/>' +
    '<circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + (R - 4) + '" fill="none" stroke="#fff1c2" stroke-width="1.6" opacity=".7"/>' +
    // brillo especular a las 10
    '<path d="M' + f(C[0] - R * .62) + ' ' + f(C[1] - R * .2) + ' A' + f(R * .66) + ' ' + f(R * .66) + ' 0 0 1 ' + f(C[0] - R * .18) + ' ' + f(C[1] - R * .62) + '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"/>' +
    '<circle cx="' + f(C[0] - R * .1) + '" cy="' + f(C[1] - R * .7) + '" r="3.4" fill="#fff" opacity=".8"/>';
  // la mano de ella (con uñas vino) envolviendo el mango
  L += '<g transform="translate(' + f(wr[0]) + ' ' + f(wr[1]) + ') rotate(' + f(fa * 180 / Math.PI + 6) + ') scale(' + TM.S + ')">' + (KA ? KA.hand(MAR, .92, -1, 'grip', true) : '') + '</g>';
  o += '<g filter="url(#k-fig)">' + L + '</g>';

  /* -------------------------------------------- 10. girasoles de primer plano */
  o += '<g transform="translate(-36 700)"><g class="a-sway"><use href="#k-girasol-planta" width="150" height="450"/></g></g>' +
    '<g transform="translate(46 790)"><g class="a-sway" style="animation-delay:-2s"><use href="#k-girasol-planta" width="120" height="360"/></g></g>' +
    '<g transform="translate(1040 690) scale(-1 1)"><g class="a-sway" style="animation-delay:-1s"><use href="#k-girasol-planta" width="160" height="480"/></g></g>' +
    '<g transform="translate(964 800) scale(-1 1)"><g class="a-sway" style="animation-delay:-3s"><use href="#k-girasol-planta" width="110" height="330"/></g></g>';

  /* ------------------------------------------- 11. luz de noche (una sola fuente) */
  o += '<rect width="1000" height="1000" fill="url(#s01-night)" style="mix-blend-mode:multiply" pointer-events="none"/>';
  o += '<ellipse cx="560" cy="600" rx="300" ry="230" fill="url(#s01-glowbb)" opacity=".35" style="mix-blend-mode:screen" pointer-events="none"/>';

  /* -------------------------------------------------- 12. Chispa, el farol */
  o += '<circle cx="540" cy="466" r="120" fill="url(#k-honey-glow)" opacity=".8"/>' +
    '<g class="a-float"><use href="#k-chispa-viva" x="478" y="398" width="120" height="120"/></g>';
  // luciérnagas / chispitas
  [[300, 450], [760, 430], [840, 880], [200, 780], [860, 640]].forEach(function (p, k) {
    o += '<g class="a-twinkle" style="animation-delay:-' + (k * .8).toFixed(1) + 's"><use href="#k-luciernaga" x="' + (p[0] - 12) + '" y="' + (p[1] - 12) + '" width="24" height="24"/></g>';
  });

  /* -------------------------------------------------------------- papel */
  o += '<rect width="1000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';
  o += '</svg>';

  (window.ESCENAS = window.ESCENAS || {})['p01-portada'] = o;
})();
