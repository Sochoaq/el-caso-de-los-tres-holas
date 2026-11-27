// p09-10 · El vuelo con los murciélagos (Acto I, noche → amanecer) — ILUSTRADOR 2
// De la cueva sale una corriente de murciélagos sonrientes; dos de ellos llevan a la pareja de las manos hacia una
// luna enorme mientras la noche índigo (izq.) se vuelve amanecer dorado (der.). Easter egg: murciélago bebé abrazado
// a la pierna de él.
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60', hi: '#eed0b8' };
  function f(n) { return Math.round(n * 10) / 10; }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra === undefined ? OL : extra) + '/>'; }
  function seg(p, i) {
    var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    return ' C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
  }
  function sm(p) { var d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]); for (var i = 0; i < p.length - 1; i++) d += seg(p, i); return d; }
  function smTail(p) { var d = ''; for (var i = 0; i < p.length - 1; i++) d += seg(p, i); return d; }
  function tube(p, w0, w1) {
    var n = p.length, L = [], R = [], T = [];
    for (var i = 0; i < n; i++) {
      var a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
      tx /= l; ty /= l; T.push([tx, ty]);
      var w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
      L.push([p[i][0] - ty * w, p[i][1] + tx * w]); R.push([p[i][0] + ty * w, p[i][1] - tx * w]);
    }
    var k1 = w1 * .55, k0 = w0 * .55, te = T[n - 1], t0 = T[0], le = L[n - 1], re = R[n - 1];
    return sm(L) + ' C' + f(le[0] + te[0] * k1) + ' ' + f(le[1] + te[1] * k1) + ' ' + f(re[0] + te[0] * k1) + ' ' + f(re[1] + te[1] * k1) + ' ' + f(re[0]) + ' ' + f(re[1]) +
      smTail(R.slice().reverse()) + ' C' + f(R[0][0] - t0[0] * k0) + ' ' + f(R[0][1] - t0[1] * k0) + ' ' + f(L[0][0] - t0[0] * k0) + ' ' + f(L[0][1] - t0[1] * k0) + ' ' + f(L[0][0]) + ' ' + f(L[0][1]) + 'Z';
  }
  function hand(x, y, ang, C, s, flip, nails) {
    var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ' ' + (flip ? -s : s) + ')">' +
      P('M-9 -9 C2 -12 15 -9 17 -2 C19 6 13 10 2 10 C-6 10 -11 4 -9 -9Z', C.skin) +
      P('M1 -10 C5 -18 13 -17 12 -9', C.skin, OLt) +
      '<path d="M6 1.5 l9 0 M5 5.5 l8 .6" stroke="' + C.sh2 + '" stroke-width="1.5" stroke-linecap="round"/>';
    if (nails) o += '<ellipse cx="16.4" cy="-1" rx="1.4" ry="1.8" fill="#7a1f2e"/><ellipse cx="14.6" cy="4.6" rx="1.4" ry="1.7" fill="#7a1f2e"/><ellipse cx="11.4" cy="8.6" rx="1.3" ry="1.5" fill="#7a1f2e"/>';
    return o + '</g>';
  }
  // rota un punto del marco de personaje alrededor del cuello (120,192)
  function rp(x, y, deg) { var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [f(120 + (x - 120) * c - (y - 192) * s), f(192 + (x - 120) * s + (y - 192) * c)]; }
  var seed = 9101;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* ---------------- defs ---------------- */
  var o = '<defs>' +
    '<linearGradient id="s0910-sky" x1="0" y1=".15" x2="1" y2=".85"><stop offset="0" stop-color="#0f1336"/><stop offset=".32" stop-color="#1b1f3b"/><stop offset=".52" stop-color="#3e2f5b"/><stop offset=".68" stop-color="#8a5a86"/><stop offset=".82" stop-color="#e59a6e"/><stop offset="1" stop-color="#f7c65a"/></linearGradient>' +
    '<radialGradient id="s0910-sun" cx="1900" cy="930" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6cf" stop-opacity="1"/><stop offset=".25" stop-color="#ffd977" stop-opacity=".85"/><stop offset=".6" stop-color="#f5b841" stop-opacity=".35"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0910-moonhalo"><stop offset="0" stop-color="#fff7d6" stop-opacity=".5"/><stop offset=".45" stop-color="#f3d9e8" stop-opacity=".16"/><stop offset="1" stop-color="#c79ad0" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0910-moon" cx=".38" cy=".36" r=".72"><stop offset="0" stop-color="#fffdf0"/><stop offset=".7" stop-color="#fff1c6"/><stop offset="1" stop-color="#f6d79c"/></radialGradient>' +
    '<linearGradient id="s0910-mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eab8a2"/><stop offset="1" stop-color="#fce2ae"/></linearGradient>' +
    '<linearGradient id="s0910-hill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#14112d"/><stop offset=".48" stop-color="#281f46"/><stop offset=".68" stop-color="#6e536d"/><stop offset="1" stop-color="#f2cd8c"/></linearGradient>' +
    '<linearGradient id="s0910-field" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a5a3a" stop-opacity="0"/><stop offset=".4" stop-color="#9e9c46" stop-opacity=".75"/><stop offset="1" stop-color="#f5d57a" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="s0910-cave"><stop offset="0" stop-color="#04030a"/><stop offset=".65" stop-color="#0b081a"/><stop offset="1" stop-color="#1e1836"/></radialGradient>' +
    '<radialGradient id="s0910-cavemist" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#6856a8" stop-opacity=".32"/><stop offset="1" stop-color="#3a2c68" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s0910-grade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a76b6"/><stop offset=".45" stop-color="#e6def0"/><stop offset=".7" stop-color="#ffffff"/></linearGradient>' +
    '<radialGradient id="s0910-dawnveil" cx="1760" cy="860" r="680" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff8de" stop-opacity=".97"/><stop offset=".42" stop-color="#ffebb6" stop-opacity=".86"/><stop offset=".74" stop-color="#ffe19e" stop-opacity=".38"/><stop offset="1" stop-color="#ffd88a" stop-opacity="0"/></radialGradient>' +
    '</defs>';

  /* ---------------- 1. CIELO noche → amanecer ---------------- */
  o += '<g filter="url(#k-gouache)">' +
    '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s0910-sky)"/>' +
    '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s0910-sun)"/>' +
    '<circle cx="1620" cy="330" r="460" fill="url(#s0910-moonhalo)"/>' +
    '</g>';
  // estrellas (se apagan hacia el amanecer)
  var st = '';
  for (var i = 0; i < 70; i++) {
    var sx = rnd() * 1500, sy = 10 + rnd() * 720, r = .8 + rnd() * 2.2;
    var fade = Math.max(0, 1 - sx / 1450);
    if (fade < .08) continue;
    var z = sx < 640 && sy < 320;
    st += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(z ? r * .7 : r) + '" fill="#fff3c4" opacity="' + f((z ? .35 : .4 + rnd() * .5) * fade) + '" class="a-twinkle" style="animation-delay:-' + f(rnd() * 3) + 's"/>';
  }
  o += '<g>' + st + '</g>';
  o += '<g filter="url(#k-glow)"><use href="#k-estrella" x="700" y="120" width="40" height="40" class="a-twinkle"/><use href="#k-estrella" x="930" y="260" width="28" height="28" class="a-twinkle" style="animation-delay:-1.3s"/><use href="#k-destello" x="1180" y="120" width="30" height="30" class="a-twinkle" style="animation-delay:-2.1s"/></g>';
  // nubes: de noche a la izquierda, de amanecer a la derecha
  o += '<g class="a-drift"><use href="#k-nube-noche" x="200" y="380" width="260" height="120" opacity=".45"/></g>';
  o += '<g class="a-drift" style="animation-delay:-20s"><use href="#k-nube-atardecer" x="1700" y="520" width="300" height="160" opacity=".7"/></g>';
  o += '<g class="a-drift" style="animation-delay:-9s"><use href="#k-nube-atardecer" x="1240" y="600" width="230" height="122" opacity=".55"/></g>';

  // LUNA enorme (brillo envolvente y aura lunar)
  o += '<circle cx="1620" cy="330" r="330" fill="url(#s0910-moonhalo)" class="a-glow"/>';
  o += '<circle cx="1310" cy="400" r="240" fill="url(#s0910-moonhalo)" opacity=".35"/>';
  o += '<g filter="url(#k-gouache-lite)"><circle cx="1620" cy="330" r="215" fill="url(#s0910-moon)" stroke="#ecd49a" stroke-width="2.5"/>' +
    '<g fill="#f0dfae" opacity=".65"><circle cx="1560" cy="280" r="30"/><circle cx="1680" cy="400" r="20"/><circle cx="1700" cy="250" r="13"/><circle cx="1540" cy="410" r="11"/><circle cx="1610" cy="190" r="8"/></g>' +
    '<path d="M1760 170 A215 215 0 0 1 1760 490 A260 260 0 0 0 1760 170Z" fill="#f7c98a" opacity=".35"/></g>';

  /* ---------------- 2. TIERRA: cueva y bosque (izq.) → montañas y bruma dorada (der.) ---------------- */
  var land = '';
  // montañas lejanas suaves del amanecer (se disuelven en bruma dorada hacia el borde derecho)
  land += '<path d="M1000 840 L1120 750 L1210 790 L1320 715 L1430 775 L1530 730 L1650 785 L1760 748 L1880 780 L2030 760 L2030 1030 L1000 1030Z" fill="url(#s0910-mtn)" opacity=".45"/>';
  // loma nocturna de la cueva a la izquierda, descendiendo suavemente pasado el lomo para dejar el amanecer luminoso y calmo a la derecha
  land += '<path d="M-30 760 C80 716 200 694 330 726 C470 760 560 838 700 858 C860 882 1030 880 1180 918 C1280 946 1350 986 1420 1030 L-30 1030Z" fill="url(#s0910-hill)"/>';
  o += '<g filter="url(#k-gouache-lite)">' + land + '</g>';
  // pinos lejanos oscuros (izq.)
  function pineS(x, y, h, c) { var w = h * .42; return '<path d="M' + x + ' ' + (y - h) + ' L' + (x + w * .5) + ' ' + (y - h * .62) + ' L' + (x + w * .3) + ' ' + (y - h * .62) + ' L' + (x + w * .75) + ' ' + (y - h * .28) + ' L' + (x + w * .45) + ' ' + (y - h * .28) + ' L' + (x + w) + ' ' + (y - h * .02) + ' L' + (x - w) + ' ' + (y - h * .02) + ' L' + (x - w * .45) + ' ' + (y - h * .28) + ' L' + (x - w * .75) + ' ' + (y - h * .28) + ' L' + (x - w * .3) + ' ' + (y - h * .62) + ' L' + (x - w * .5) + ' ' + (y - h * .62) + 'Z M' + (x - 5) + ' ' + y + ' L' + (x + 5) + ' ' + y + ' L' + (x + 5) + ' ' + (y - h * .05) + ' L' + (x - 5) + ' ' + (y - h * .05) + 'Z" fill="' + c + '"/>'; }
  o += '<g filter="url(#k-gouache-lite)">' + pineS(470, 808, 200, '#1a1534') + pineS(540, 832, 150, '#1d1838') + pineS(410, 790, 130, '#221c3e') + pineS(800, 868, 130, '#2a2246') + pineS(860, 872, 96, '#2e2549') + '</g>';
  // la CUEVA de los murciélagos (enriquecida: arco rocoso, estalactitas, musgo y brillo lunar)
  var cave = '';
  cave += P('M34 912 C34 800 96 728 186 726 C276 724 334 794 338 906 C290 924 90 926 34 912Z', '#221b3d', ' stroke="#151028" stroke-width="4"');
  cave += P('M64 906 C64 818 112 758 186 758 C260 758 304 816 308 902 C244 920 120 922 64 906Z', 'url(#s0910-cave)', ' stroke="#382d5c" stroke-width="4"');
  // estalactitas sutiles en la bóveda superior
  cave += '<path d="M126 772 L134 802 L144 768 M168 760 L176 798 L186 760 M216 764 L222 794 L232 768" fill="#17122c" stroke="#2c244b" stroke-width="2" stroke-linejoin="round"/>';
  // rim lighting plateado-lavanda en el borde rocoso de la cueva
  cave += '<path d="M46 864 C58 784 114 734 186 732 C254 730 306 774 326 838" fill="none" stroke="#9e8fd8" stroke-width="4.5" stroke-linecap="round" opacity=".55"/>';
  cave += '<path d="M74 846 C92 788 134 764 186 764 C230 764 266 784 286 820" fill="none" stroke="#c8baf2" stroke-width="2.6" stroke-linecap="round" opacity=".45"/>';
  // rocas y suelo musgoso al pie de la cueva
  cave += P('M22 910 C56 882 108 892 162 894 C222 896 286 880 348 898 L340 932 C250 938 100 940 22 924Z', '#1b1633', ' stroke="#2f2650" stroke-width="3"');
  cave += '<g fill="#261f44" stroke="#3c3262" stroke-width="2"><ellipse cx="58" cy="914" rx="34" ry="15"/><ellipse cx="100" cy="924" rx="22" ry="11"/><ellipse cx="316" cy="912" rx="32" ry="14"/><ellipse cx="278" cy="922" rx="20" ry="9"/></g>';
  o += '<g filter="url(#k-fig)">' + cave + '</g>';
  o += '<ellipse cx="186" cy="842" rx="135" ry="90" fill="url(#s0910-cavemist)"/>';
  // transición suave hacia la bruma dorada del amanecer (sin bordes rectos ni flores distraídas en la zona de texto)
  o += '<g filter="url(#k-gouache-lite)"><path d="M1080 946 C1220 932 1340 944 1460 974 L1460 1030 L1080 1030Z" fill="url(#s0910-field)"/></g>';

  // velo radial continuo y sin costuras sobre toda la esquina derecha (R:[1380,680,1940,925] + folio 12)
  o += '<circle cx="1760" cy="860" r="680" fill="url(#s0910-dawnveil)"/>';

  // luciérnagas en la loma (acentos cálidos en la noche)
  o += '<g>' + [[380,900,40],[620,930,34],[720,880,30],[320,960,28],[900,940,30]].map(function (p, k) { return '<g class="a-float" style="animation-delay:-' + k * .8 + 's"><use href="#k-luciernaga" x="' + (p[0] - p[2] / 2) + '" y="' + (p[1] - p[2] / 2) + '" width="' + p[2] + '" height="' + p[2] + '"/></g>'; }).join('') + '</g>';

  /* ---------------- 3. CORRIENTE DE MURCIÉLAGOS desde la cueva ---------------- */
  var stream = [];
  (function () {
    var P0 = [180, 860], P1 = [330, 640], P2 = [700, 560], P3 = [960, 420];
    for (var k = 0; k < 19; k++) {
      var t = .04 + k / 19 * .96, u = 1 - t;
      var x = u * u * u * P0[0] + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t * t * t * P3[0];
      var y = u * u * u * P0[1] + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t * t * t * P3[1];
      var j = (rnd() - .5) * (60 + 140 * t), sz = 26 + 46 * t + rnd() * 14;
      stream.push([f(x + j * .5), f(y + j), f(sz)]);
    }
  })();
  o += '<path d="M180 860 C330 640 700 560 1040 400" fill="none" stroke="#c9b3f0" stroke-width="90" stroke-linecap="round" opacity=".08" filter="url(#k-soft)"/>';
  o += '<path d="M180 860 C330 640 700 560 1040 400" fill="none" stroke="#e8dcff" stroke-width="3" stroke-dasharray="2 18" stroke-linecap="round" opacity=".35"/>';
  stream.forEach(function (b, k) {
    var w = b[2] * 1.5, h = b[2] * .975;
    var cls = k % 3 === 0 ? 'a-flap' : 'a-float';
    o += '<g class="' + cls + '" style="animation-delay:-' + f(k * .37) + 's"><use href="#k-murcielago" x="' + f(b[0] - w / 2) + '" y="' + f(b[1] - h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" transform="rotate(' + (-12 + (k % 4) * 6) + ' ' + b[0] + ' ' + b[1] + ')"/></g>';
  });

  /* ---------------- 4. LA PAREJA llevada por los murciélagos ---------------- */
  var TH = 22; // inclinación del cuerpo: las piernas se van hacia atrás con el viento
  // ---- MAR (izquierda), escala .6, cabeza 34 risa ----
  var m = '';
  m += '<g transform="rotate(30 120 192)"><use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/></g>';
  var mb = '';
  // piernas y botas
  mb += P(tube([[108, 490], [104, 540], [100, 580]], 22, 18), MAR.skin);
  mb += P('M86 568 L114 568 C115 584 116 598 118 606 L118 612 L78 612 C74 612 73 604 79 600 C84 596 86 590 86 584Z', '#231c22') + P('M74 608 L120 608 L120 620 C120 623 118 624 115 624 L78 624 C74 624 72 622 72 618Z', '#120d10');
  mb += P(tube([[134, 490], [156, 530], [138, 570]], 22, 18), MAR.sh);
  mb += '<g transform="translate(130 576) rotate(28)">' + P('M-14 -10 L12 -10 C13 4 14 14 16 20 L16 26 L-22 26 C-26 26 -27 18 -21 14 C-16 10 -14 6 -14 0Z', '#231c22') + '</g>';
  // vestido negro con la falda ondeando hacia atrás
  mb += P('M92 214 L103 212 C108 226 113 233 120 234 C127 233 132 226 137 212 L148 214 C152 228 154 244 151 264 C149 284 146 302 147 320 C160 370 168 420 176 480 C150 500 100 506 60 494 C44 470 50 420 70 380 C80 350 92 330 93 320 C94 302 91 284 89 264 C86 244 88 228 92 214Z', 'url(#k-dress-mar)');
  mb += '<path d="M104 340 C96 390 84 440 70 490 M120 344 C118 400 116 450 112 500 M138 340 C144 390 150 440 158 490" fill="none" stroke="#3d333b" stroke-width="2" stroke-linecap="round"/>';
  mb += '<path d="M107 216 Q120 238 133 216" fill="none" stroke="#e3b23c" stroke-width="1.3"/><circle cx="120" cy="228" r="2" fill="#f3cf6a" stroke="#a57a1c" stroke-width=".8"/>';
  mb += P('M110 174 L130 174 L131 216 Q120 223 109 216Z', MAR.skin);
  m += '<g transform="rotate(' + TH + ' 120 192)">' + mb + '</g>';
  // brazo lejano (su IZQUIERDO, moña negra): adelante, toma la mano de él
  var mS2 = rp(146, 222, TH);
  m += P(tube([mS2, [200, 300], [262, 318]], 26, 22), MAR.sh);
  m += '<path d="M236 306 Q232 318 238 330" fill="none" stroke="#1f1a1c" stroke-width="5" stroke-linecap="round"/>';
  m += hand(276, 320, 4, MAR, 1.15, false, true);
  m += '<path d="M282 320 l1.5 7" stroke="#e3b23c" stroke-width="2" stroke-linecap="round"/><circle cx="282.6" cy="323" r="2.3" fill="#f1a7b5" stroke="#b5566b" stroke-width=".9"/>';
  // cabeza
  m += '<use href="#k-mar-head-34-risa" x="0" y="0" width="240" height="280"/>';
  // brazo cercano (su DERECHO, pulsera morada): arriba, agarrado por su murciélago
  var mS1 = rp(96, 222, TH);
  m += P(tube([mS1, [46, 150], [40, 60]], 28, 22), MAR.skin);
  m += '<path d="M54 140 C48 120 44 100 42 80" fill="none" stroke="' + MAR.sh + '" stroke-width="7" opacity=".7" stroke-linecap="round"/>';
  m += '<path d="M28 88 Q40 94 52 88" fill="none" stroke="#5c3590" stroke-width="6" stroke-linecap="round"/><path d="M28 88 Q40 94 52 88" fill="none" stroke="#9b72d4" stroke-width="3" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>';
  m += hand(40, 52, -92, MAR, 1.15, true, true);

  // ---- ALEJANDRO (derecha), escala .62, cabeza 34 feliz ----
  var a = '';
  var ab = '';
  // pierna lejana (doblada hacia atrás) y pierna cercana estirada — pantalón beige, tenis blancos
  ab += P(tube([[140, 400], [150, 480], [118, 540]], 40, 34), '#c7b089');
  ab += P('M96 530 C82 534 76 548 84 556 C94 564 120 560 128 550 C132 540 124 530 112 528Z', '#f4f1ea');
  ab += P(tube([[100, 400], [96, 490], [92, 570]], 44, 36), 'url(#k-pants-ale)');
  ab += '<path d="M104 420 C102 470 100 520 96 560" fill="none" stroke="#a88f68" stroke-width="2" stroke-linecap="round"/>';
  ab += P('M70 568 L110 566 C116 574 118 586 114 594 L66 596 C56 596 54 582 62 574Z', '#fbf7ef') + '<path d="M60 590 Q88 594 116 588" fill="none" stroke="#c9bfb1" stroke-width="3" stroke-linecap="round"/>';
  // MURCIÉLAGO BEBÉ abrazado con ternura a la pierna de Alejandro (easter egg enriquecido)
  ab += '<g transform="translate(94 522) rotate(-' + TH + ') scale(1.12)">' +
    P('M-16 -26 L-22 -42 L-6 -32 C-2 -34 2 -34 6 -32 L22 -42 L16 -26 C22 -14 22 6 14 20 C6 28 -6 28 -14 20 C-22 6 -22 -14 -16 -26Z', '#3b305c', ' stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"') +
    '<path d="M-15 -30 L-19 -38 L-10 -31 M15 -30 L19 -38 L10 -31" fill="#c9a0c8"/>' +
    '<ellipse cx="-7" cy="-16" rx="4.2" ry="4.6" fill="#2b1d16"/><ellipse cx="7" cy="-16" rx="4.2" ry="4.6" fill="#2b1d16"/>' +
    '<circle cx="-8.2" cy="-17.5" r="1.6" fill="#fff"/><circle cx="5.8" cy="-17.5" r="1.6" fill="#fff"/>' +
    '<ellipse cx="-12" cy="-10" rx="3.4" ry="2" fill="#f29b9b" opacity=".75"/><ellipse cx="12" cy="-10" rx="3.4" ry="2" fill="#f29b9b" opacity=".75"/>' +
    '<path d="M-3 -9 Q0 -6 3 -9" fill="none" stroke="#fff3c4" stroke-width="1.6" stroke-linecap="round"/>' +
    P('M-22 -10 C-36 -2 -34 14 -12 18 C-4 19 -4 11 -12 10 C-22 9 -24 2 -18 -4Z', '#52437a', ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"') +
    P('M22 -10 C36 -2 34 14 12 18 C4 19 4 11 12 10 C22 9 24 2 18 -4Z', '#52437a', ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"') +
    '</g>';
  // pantalón (cadera) + camiseta negra
  ab += P('M79 368 L161 368 C163 384 164 396 164 410 L76 410 C76 396 77 384 79 368Z', 'url(#k-pants-ale)');
  ab += P('M108 174 L132 174 L133 216 Q120 223 107 216Z', ALE.skin);
  var tee = 'M84 210 C96 203 108 202 120 205 C132 202 144 203 156 210 C168 216 172 228 170 242 C166 292 162 344 165 382 C142 391 100 391 77 382 C80 344 76 292 72 242 C70 228 74 216 84 210Z';
  ab += P(tee, 'url(#k-shirt-ale)');
  ab += '<path d="M146 230 C152 280 154 330 158 380" fill="none" stroke="#100d0e" stroke-width="14" opacity=".6" stroke-linecap="round"/>' +
    '<path d="M102 206 Q120 228 138 206 Q120 219 102 206Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  a += '<g transform="rotate(' + (TH - 4) + ' 120 192)">' + ab + '</g>';
  // brazo lejano (su IZQUIERDO, reloj): arriba, agarrado por su murciélago
  var aS2 = rp(158, 226, TH - 4);
  a += P(tube([aS2, [196, 140], [206, 56]], 30, 24), ALE.skin);
  a += P(tube([aS2, [180, 186]], 42, 38), 'url(#k-shirt-ale)');
  a += '<path d="M194 80 Q206 86 218 80" fill="none" stroke="#8f949b" stroke-width="6" stroke-linecap="round"/><circle cx="206" cy="84" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="206" cy="84" r="3.8" fill="#f2f4f6"/>';
  a += hand(206, 46, -86, ALE, 1.2, false);
  // cabeza
  a += '<use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>';
  // brazo cercano (su DERECHO, manilla negra): atrás, toma la mano de ella
  var aS1 = rp(84, 228, TH - 4);
  a += P(tube([aS1, [30, 310], [-18, 368]], 30, 24), ALE.skin);
  a += P(tube([aS1, [62, 270]], 42, 38), 'url(#k-shirt-ale)');
  a += '<path d="M-2 340 Q-10 352 -4 364" fill="none" stroke="#1f1a1c" stroke-width="6" stroke-linecap="round"/>';
  a += hand(-26, 376, 150, ALE, 1.2, true);

  // ---- MURCIÉLAGOS que los llevan ----
  function carrier(cx, cy, s, rot) {
    // patitas (100,104) del marco del murciélago quedan en (cx,cy)
    return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ') scale(' + s + ') translate(-100 -104)">' +
      '<use href="#k-murcielago" x="0" y="0" width="200" height="130"/>' +
      '<path d="M92 98 L90 110 M108 98 L110 110" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/></g>';
  }
  // posiciones en la escena
  var MS = .6, MXo = 1092, MYo = 300;        // Mar
  var AS = .62, AXo = 1286, AYo = 252;       // Alejandro
  var carriers = '';
  carriers += carrier(MXo + 40 * MS, MYo + 40 * MS, 1.25, -8);
  carriers += carrier(AXo + 206 * AS, AYo + 34 * AS, 1.35, 6);
  var couple = '<g transform="translate(' + MXo + ' ' + MYo + ') scale(' + MS + ')" filter="url(#k-fig)">' + m + '</g>' +
    '<g transform="translate(' + AXo + ' ' + AYo + ') scale(' + AS + ')" filter="url(#k-fig)">' + a + '</g>' +
    '<g filter="url(#k-fig)">' + carriers + '</g>';
  o += '<g class="a-float"><g transform="translate(1250 400) scale(1.12) translate(-1250 -400)">' + couple + '</g></g>';
  // chispas de alegría alrededor
  o += '<g filter="url(#k-glow)">' +
    '<use href="#k-destello" x="1240" y="420" width="26" height="26" class="a-twinkle"/>' +
    '<use href="#k-destello" x="1460" y="560" width="22" height="22" class="a-twinkle" style="animation-delay:-1.1s"/>' +
    '<use href="#k-destello" x="1120" y="260" width="20" height="20" class="a-twinkle" style="animation-delay:-2.2s"/></g>';

  /* ---------------- 5. ETALONAJE + PAPEL ---------------- */
  o += '<rect width="2000" height="1000" fill="url(#s0910-grade)" style="mix-blend-mode:multiply" opacity=".45" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p09-10'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
