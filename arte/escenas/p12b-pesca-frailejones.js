// p12b-pesca-frailejones · Apertura del Acto III: "El grado, Pesca y los frailejones" (págs. 25–26)
// - L [60, 50, 620, 390, 'claro', 'start']: cielo sereno luminoso crema-celeste de páramo boyacense.
// - R [1380, 660, 1940, 925, 'oscuro', 'end']: ladera profunda verde musgo/sombra cálida continua para texto crema #fff6e3.
// - Izquierda: birrete universitario de Alejandro con borla dorada volando como faro con estela de miel (fuera de L),
//   casitas blancas de teja de barro de Pesca, Boyacá entre campos verdes, colibrí/picaflor verde-dorado luminoso
//   posándose junto a una canastilla tibia de empanadas doradas ("Empanadas del Picaflor") con vapor aromático, y Chispa.
// - Derecha: Alejandro (reloj izq., manilla negra der.) y Mar de Miel (Opción A fiel, abrigo cálido, manilla morada der.,
//   moña negra + anillo floral izq., uñas burdeos) mirando maravillados de la mano hacia un mar infinito de millones
//   de frailejones aterciopelados con coronitas doradas entre niebla tibia de páramo (#k-soft).
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60' };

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
  function hand(x, y, ang, C, s, flip, nails, ring) {
    var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ' ' + (flip ? -s : s) + ')">' +
      P('M-9 -9 C2 -12 15 -9 17 -2 C19 6 13 10 2 10 C-6 10 -11 4 -9 -9Z', C.skin) +
      P('M1 -10 C5 -18 13 -17 12 -9', C.skin, OLt) +
      '<path d="M6 1.5 l9 0 M5 5.5 l8 .6" stroke="' + C.sh2 + '" stroke-width="1.5" stroke-linecap="round"/>';
    if (ring) {
      o += '<circle cx="8.4" cy="5.4" r="3.2" fill="#fff2a8" stroke="' + INK + '" stroke-width="1.1"/><circle cx="8.4" cy="5.4" r="1.3" fill="#f5b841"/>';
    }
    if (nails) {
      o += '<ellipse cx="16.4" cy="-1" rx="1.6" ry="2" fill="#7a1f2e"/>' +
        '<ellipse cx="14.6" cy="4.6" rx="1.6" ry="1.9" fill="#7a1f2e"/>' +
        '<ellipse cx="11.4" cy="8.6" rx="1.5" ry="1.7" fill="#7a1f2e"/>' +
        '<ellipse cx="11.2" cy="-11.8" rx="1.4" ry="1.5" fill="#7a1f2e"/>';
    }
    return o + '</g>';
  }
  function watch(x, y, ang) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ')">' +
      '<path d="M-2 -10 Q3 0 -2 10" fill="none" stroke="#8f949b" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="1" cy="0" r="6.4" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/>' +
      '<circle cx="1" cy="0" r="3.9" fill="#f4f6f9"/></g>';
  }
  function blackBand(x, y, ang) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ')">' +
      '<path d="M-2 -9 Q3 0 -2 9" fill="none" stroke="#1c181a" stroke-width="6.4" stroke-linecap="round"/>' +
      '<path d="M-1 -6 Q2 0 -1 6" fill="none" stroke="#524a4f" stroke-width="1.5" stroke-linecap="round"/></g>';
  }
  function purpleBand(x, y, ang) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ')">' +
      '<path d="M-2 -9 Q3 0 -2 9" fill="none" stroke="#5c3590" stroke-width="6.6" stroke-linecap="round"/>' +
      '<path d="M-2 -9 Q3 0 -2 9" fill="none" stroke="#a67be8" stroke-width="3" stroke-linecap="round" stroke-dasharray="2.6 2.1"/></g>';
  }
  function pescaHouse(x, y, w, h, trimCol) {
    var o = '<g transform="translate(' + x + ' ' + y + ')">';
    o += P('M0 0 L' + w + ' 0 L' + w + ' ' + h + ' L0 ' + h + 'Z', '#fbf6eb');
    o += '<rect x="1.5" y="' + f(h * .68) + '" width="' + (w - 3) + '" height="' + f(h * .32 - 1.5) + '" fill="' + trimCol + '" opacity=".85"/>';
    o += P('M-8 2 L' + f(w / 2) + ' ' + f(-h * .44) + ' L' + (w + 8) + ' 2Z', '#c96238');
    o += '<path d="M0 -6 H' + w + ' M-4 -1 H' + (w + 4) + '" stroke="#a84e2b" stroke-width="1.5" opacity=".45"/>';
    o += P('M' + f(w * .2) + ' ' + f(h * .34) + ' L' + f(w * .38) + ' ' + f(h * .34) + ' L' + f(w * .38) + ' ' + f(h * .62) + ' L' + f(w * .2) + ' ' + f(h * .62) + 'Z', '#ffe696');
    o += P('M' + f(w * .56) + ' ' + f(h * .4) + ' L' + f(w * .76) + ' ' + f(h * .4) + ' L' + f(w * .76) + ' ' + h + ' L' + f(w * .56) + ' ' + h + 'Z', '#7c4d32');
    return o + '</g>';
  }

  // Generador orgánico de pétalos de roseta de frailejón (Espeletia) en dos coronas esponjosas gris-verde plateadas
  function frailRosette(cx, cy, rx, ry, col1, col2, col3) {
    var s = '<ellipse cx="' + cx + '" cy="' + (cy + 3) + '" rx="' + f(rx * .95) + '" ry="' + f(ry * .9) + '" fill="' + col1 + '" opacity=".95"/>';
    // Corona trasera de 16 hojas lanceoladas aterciopeladas ligeramente curvas
    for (var i = 0; i < 16; i++) {
      var a = i * Math.PI * 2 / 16 + .08;
      var lx = cx + Math.cos(a) * rx * 1.04, ly = cy + Math.sin(a) * ry * 1.02;
      var c1x = cx + Math.cos(a - .22) * rx * .62, c1y = cy + Math.sin(a - .22) * ry * .62;
      var c2x = cx + Math.cos(a + .22) * rx * .62, c2y = cy + Math.sin(a + .22) * ry * .62;
      s += '<path d="M' + cx + ' ' + cy + ' Q' + f(c1x) + ' ' + f(c1y) + ' ' + f(lx) + ' ' + f(ly) + ' Q' + f(c2x) + ' ' + f(c2y) + ' ' + cx + ' ' + cy + 'Z" fill="' + (i % 2 ? col1 : col2) + '" stroke="#526b58" stroke-width="1.1" stroke-linejoin="round"/>';
    }
    // Corona interior de 12 hojas más cortas, erguidas y plateadas
    for (var j = 0; j < 12; j++) {
      var b = j * Math.PI * 2 / 12 + .22;
      var ix = cx + Math.cos(b) * rx * .66, iy = cy + Math.sin(b) * ry * .64 - 2;
      var ic1x = cx + Math.cos(b - .26) * rx * .4, ic1y = cy + Math.sin(b - .26) * ry * .4 - 1;
      var ic2x = cx + Math.cos(b + .26) * rx * .4, ic2y = cy + Math.sin(b + .26) * ry * .4 - 1;
      s += '<path d="M' + cx + ' ' + (cy - 1) + ' Q' + f(ic1x) + ' ' + f(ic1y) + ' ' + f(ix) + ' ' + f(iy) + ' Q' + f(ic2x) + ' ' + f(ic2y) + ' ' + cx + ' ' + (cy - 1) + 'Z" fill="' + (j % 2 ? col3 : '#c9dccb') + '" stroke="#6b8570" stroke-width=".9" stroke-linejoin="round" opacity=".96"/>';
    }
    // Centro lanoso plateado de la roseta
    s += '<ellipse cx="' + cx + '" cy="' + (cy - 1) + '" rx="' + f(rx * .32) + '" ry="' + f(ry * .3) + '" fill="#e2eee1"/>';
    s += '<ellipse cx="' + cx + '" cy="' + (cy - 2) + '" rx="' + f(rx * .18) + '" ry="' + f(ry * .16) + '" fill="#eef5ec" opacity=".95"/>';
    return s;
  }

  /* ---------------- DEFS ---------------- */
  var o = '<defs>' +
    '<linearGradient id="s12b-sky" x1="0" y1="0" x2="1" y2=".75">' +
      '<stop offset="0" stop-color="#f8f2e2"/><stop offset=".32" stop-color="#d8edf4"/>' +
      '<stop offset=".68" stop-color="#ffe7b6"/><stop offset="1" stop-color="#c9e0de"/>' +
    '</linearGradient>' +
    '<radialGradient id="s12b-sun" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fffef5" stop-opacity=".95"/><stop offset=".36" stop-color="#ffe7a6" stop-opacity=".62"/>' +
      '<stop offset="1" stop-color="#ffd07b" stop-opacity="0"/>' +
    '</radialGradient>' +
    // gradiente horizontal continuo para praderas verdes de Pesca -> páramo verde musgo oscuro (CERO costuras!)
    '<linearGradient id="s12b-fields" x1="0" y1="0" x2="1" y2=".2">' +
      '<stop offset="0" stop-color="#9bcc73"/><stop offset=".36" stop-color="#76ae5c"/>' +
      '<stop offset=".54" stop-color="#4e7c4d"/><stop offset=".75" stop-color="#294633"/><stop offset="1" stop-color="#1a2d21"/>' +
    '</linearGradient>' +
    '<linearGradient id="s12b-slopeR" x1="0" y1="0" x2=".85" y2="1">' +
      '<stop offset="0" stop-color="#2c4835" stop-opacity="0"/><stop offset=".28" stop-color="#223829" stop-opacity=".68"/>' +
      '<stop offset=".62" stop-color="#17271d" stop-opacity=".95"/><stop offset="1" stop-color="#121f17" stop-opacity="1"/>' +
    '</linearGradient>' +
    '<radialGradient id="s12b-mist" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fff9e2" stop-opacity=".86"/><stop offset=".55" stop-color="#ffecc2" stop-opacity=".38"/><stop offset="1" stop-color="#ffe8b0" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s12b-honey" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fff9db" stop-opacity=".96"/><stop offset=".45" stop-color="#f5b841" stop-opacity=".45"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s12b-calmL" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fffbf2" stop-opacity=".86"/><stop offset=".6" stop-color="#eef7fa" stop-opacity=".4"/><stop offset="1" stop-color="#eef7fa" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s12b-calmR" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#122017" stop-opacity=".95"/><stop offset=".68" stop-color="#17281e" stop-opacity=".75"/><stop offset="1" stop-color="#17281e" stop-opacity="0"/>' +
    '</radialGradient>' +
    // Frailejón aterciopelado orgánico (Espeletia): tronco grueso con hojas secas colgantes y roseta esponjosa
    '<symbol id="s12b-frail" viewBox="0 0 120 190" overflow="visible">' +
      '<path d="M44 82 C40 116 36 152 38 186 L82 186 C84 152 80 116 76 82Z" fill="#69533c" stroke="#4f3d29" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M44 92 Q34 114 39 130 Q49 116 53 96Z M76 92 Q86 114 81 130 Q71 116 67 96Z M42 122 Q32 146 37 162 Q48 148 52 128Z M78 122 Q88 146 83 162 Q72 148 68 128Z" fill="#7f6549" stroke="#503d2a" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M52 104 Q60 128 60 176 M47 138 Q56 154 58 178 M73 138 Q64 154 62 178" fill="none" stroke="#503d2a" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
      frailRosette(60, 68, 46, 34, '#6b8873', '#96b49d', '#bed3c1') +
      '<path d="M50 52 Q43 36 39 22 M60 48 Q59 29 61 13 M70 52 Q77 36 81 22" fill="none" stroke="#7c9978" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="38" cy="21" r="6" fill="#f7c631"/><circle cx="44" cy="27" r="4.2" fill="#ffd95a"/><circle cx="38" cy="21" r="2.4" fill="#fff5be"/>' +
      '<circle cx="61" cy="13" r="7.5" fill="#ffd447"/><circle cx="55" cy="19" r="4.5" fill="#f7c631"/><circle cx="67" cy="18" r="4.5" fill="#f7c631"/><circle cx="61" cy="13" r="3" fill="#ffe784"/>' +
      '<circle cx="82" cy="21" r="6" fill="#f7c631"/><circle cx="76" cy="27" r="4.2" fill="#ffd95a"/><circle cx="82" cy="21" r="2.4" fill="#fff5be"/>' +
    '</symbol>' +
    '<symbol id="s12b-frail-far" viewBox="0 0 80 120" overflow="visible">' +
      '<path d="M32 46 C30 72 29 96 31 118 L49 118 C51 96 50 72 48 46Z" fill="#5e5240"/>' +
      '<ellipse cx="40" cy="48" rx="30" ry="20" fill="#7c9681"/>' +
      '<ellipse cx="40" cy="44" rx="23" ry="15" fill="#8ea994"/>' +
      '<ellipse cx="40" cy="40" rx="14" ry="9.5" fill="#bdd1be"/>' +
      '<circle cx="31" cy="21" r="4.5" fill="#f7cf54"/><circle cx="40" cy="15" r="5.6" fill="#ffe070"/><circle cx="49" cy="21" r="4.5" fill="#f7cf54"/>' +
    '</symbol>' +
    '</defs>';

  /* =========================== 1. CIELO Y MONTAÑAS DE PÁRAMO (k-gouache) =========================== */
  o += '<g filter="url(#k-gouache)">';
  o += '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s12b-sky)"/>';
  o += '<circle cx="1540" cy="230" r="460" fill="url(#s12b-sun)"/>';
  o += '<circle cx="1540" cy="230" r="76" fill="#fffdf2" opacity=".86"/>';
  o += '<path d="M-30 432 Q180 354 420 400 Q680 444 940 368 Q1210 296 1490 340 Q1760 384 2030 292 L2030 560 L-30 560Z" fill="#a6c0b8" opacity=".82"/>';
  o += '<path d="M-30 472 Q240 420 520 452 Q780 482 1040 412 Q1300 342 1620 388 Q1860 416 2030 352 L2030 600 L-30 600Z" fill="#78a081" opacity=".88"/>';
  o += '</g>';

  // nubes lejanas derivando suavemente (SIN tapar el birrete!)
  o += '<g class="a-drift" style="animation-delay:-4s" opacity=".68"><use href="#k-nube-1" x="1035" y="54" width="230" height="122"/></g>';
  o += '<g class="a-drift" style="animation-delay:-18s" opacity=".65"><use href="#k-nube-3" x="1510" y="42" width="320" height="152"/></g>';

  /* =========================== 2. CAMPOS CONTINUOS DE PESCA A PÁRAMO (k-gouache-lite, CERO COSTURAS) =========================== */
  o += '<g filter="url(#k-gouache-lite)">';
  // masa continua única de lado a lado (x -30 a 2030)
  o += '<path d="M-30 476 Q260 444 560 474 Q820 500 1050 458 Q1320 406 1600 434 Q1840 458 2030 408 L2030 1030 L-30 1030Z" fill="url(#s12b-fields)"/>';
  // colinas suaves de cultivos en Pesca
  o += '<path d="M-30 564 Q240 524 540 560 Q790 588 1020 552 Q1260 518 1580 562 Q1820 594 2030 556 L2030 720 Q1520 712 1080 698 Q560 678 -30 676Z" fill="#84ba62" opacity=".52"/>';
  // sendero campestre orgánico serpenteando desde el pueblo (x 350, y 980) a través del lomo (x 950-1050) hasta el páramo (x 1380)
  o += '<path d="M260 1030 Q520 910 710 818 Q895 728 1025 656 Q1160 582 1365 552 Q1445 540 1490 562 Q1320 598 1175 662 Q1010 734 835 836 Q650 942 520 1030Z" fill="#bfa376" opacity=".68"/>';
  // ladera derecha sombreada de musgo profundo (suave y sin corte duro, arrancando en x=1002!) para zona R
  o += '<path d="M1002 652 Q1290 578 1640 608 Q1860 626 2030 604 L2030 1030 L1002 1030Z" fill="url(#s12b-slopeR)"/>';
  o += '</g>';

  /* =========================== 3. MAR INFINITO DE MILLONES DE FRAILEJONES EN NIEBLA DORADA =========================== */
  // Capa 1 (horizonte infinito suavizado con #k-soft)
  o += '<g filter="url(#k-soft)" opacity=".85">';
  for (var fx = 1040; fx <= 1995; fx += 34) {
    var fy = 335 + Math.sin(fx * .018) * 18 + (fx % 5) * 3;
    var fsc = .38 + ((fx % 7) * .025);
    o += '<use href="#s12b-frail-far" x="' + fx + '" y="' + f(fy) + '" width="' + f(80 * fsc) + '" height="' + f(120 * fsc) + '"/>';
  }
  for (var fx2 = 1065; fx2 <= 1985; fx2 += 42) {
    var fy2 = 372 + Math.cos(fx2 * .015) * 16;
    var fsc2 = .48 + ((fx2 % 6) * .028);
    o += '<use href="#s12b-frail-far" x="' + fx2 + '" y="' + f(fy2) + '" width="' + f(80 * fsc2) + '" height="' + f(120 * fsc2) + '"/>';
  }
  // easter egg: figurita diminuta de niño con mochilita entre los frailejones lejanos
  o += '<g transform="translate(1660 408) scale(.5)" opacity=".85">' +
    '<circle cx="20" cy="14" r="10" fill="#3a4c3e"/>' +
    '<path d="M10 26 C20 22 30 26 32 50 L8 50Z" fill="#465e4c"/>' +
    '<rect x="4" y="28" width="10" height="16" rx="4" fill="#d98b44"/>' +
    '</g>';
  // cintas de niebla tibia dorada de páramo
  o += '<ellipse cx="1520" cy="422" rx="450" ry="64" fill="url(#s12b-mist)"/>';
  o += '<ellipse cx="1770" cy="472" rx="340" ry="52" fill="url(#s12b-mist)"/>';
  o += '<ellipse cx="1110" cy="510" rx="250" ry="44" fill="url(#s12b-mist)"/>';
  o += '</g>';

  // Capa 2 y 3: agrupaciones densas y naturales de frailejones aterciopelados (terminando sobre y=648, fuera de R [1380-1940, 660-925]!)
  o += '<g filter="url(#k-fig)">';
  var midF = [
    [1348, 376, .52, -3], [1402, 392, .56, 2], [1458, 380, .6, -2], [1518, 396, .54, 4], [1572, 384, .62, -3],
    [1632, 398, .58, 2], [1690, 386, .64, -2], [1748, 400, .6, 3], [1806, 390, .66, -4], [1866, 380, .62, 2], [1926, 394, .68, -2],
    [1374, 440, .7, 3], [1444, 454, .74, -3], [1512, 442, .68, 2], [1586, 456, .76, -2], [1656, 446, .72, 4],
    [1728, 460, .78, -3], [1800, 448, .74, 2], [1874, 462, .78, -2], [1938, 452, .76, 3],
    [1060, 526, .68, -4], [1338, 522, .66, 3], [1436, 512, .66, -2], [1542, 514, .68, 2], [1652, 510, .68, -3], [1768, 508, .7, 2], [1882, 512, .68, -3]
  ];
  midF.forEach(function (fr) {
    o += '<g transform="translate(' + (fr[0] + 60 * fr[2]) + ' ' + (fr[1] + 186 * fr[2]) + ') rotate(' + fr[3] + ') translate(' + (-60 * fr[2]) + ' ' + (-186 * fr[2]) + ')">' +
      '<use href="#s12b-frail" x="0" y="0" width="' + f(120 * fr[2]) + '" height="' + f(190 * fr[2]) + '"/></g>';
  });
  // brotes jóvenes de frailejón cerca de sus pies (fuera de R y lomo)
  [[1074, 658, .44, -4], [1288, 646, .48, 4], [1336, 618, .46, -2]].forEach(function (fr) {
    o += '<g transform="translate(' + fr[0] + ' ' + fr[1] + ') rotate(' + fr[3] + ')">' +
      '<use href="#s12b-frail" x="0" y="0" width="' + f(120 * fr[2]) + '" height="' + f(190 * fr[2]) + '"/></g>';
  });
  o += '</g>';

  /* =========================== 4. PESCA, BOYACÁ: CASITAS BLANCAS DE TEJA DE BARRO (x 105-575, y 420-620) =========================== */
  var pueblo = '';
  pueblo += P('M258 452 L316 452 L316 518 L258 518Z', '#fcf8f0');
  pueblo += P('M275 416 L299 416 L299 456 L275 456Z', '#fcf8f0');
  pueblo += P('M270 418 L287 392 L304 418Z', '#c96238');
  pueblo += '<path d="M287 382 V392 M283 386 H291" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>';
  pueblo += P('M250 454 L287 430 L324 454Z', '#c96238');
  pueblo += P('M280 486 C280 478 294 478 294 486 L294 518 L280 518Z', '#7c4d32');

  pueblo += pescaHouse(118, 492, 74, 52, '#5a9454');
  pueblo += pescaHouse(202, 504, 68, 48, '#4f86a8');
  pueblo += pescaHouse(332, 484, 78, 54, '#5a9454');
  pueblo += pescaHouse(424, 502, 72, 48, '#4f86a8');
  pueblo += pescaHouse(506, 514, 62, 44, '#5a9454');
  [[104, 546, .7], [194, 550, .58], [412, 552, .62], [580, 560, .68]].forEach(function (tr) {
    pueblo += '<g transform="translate(' + tr[0] + ' ' + tr[1] + ') scale(' + tr[2] + ')">' +
      '<rect x="-5" y="-26" width="10" height="28" fill="#6b442d"/>' +
      '<circle cx="0" cy="-42" r="24" fill="#4f8846" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<circle cx="-14" cy="-34" r="16" fill="#68a258"/></g>';
  });
  o += '<g filter="url(#k-fig)">' + pueblo + '</g>';

  /* =========================== 5. BIRRETE UNIVERSITARIO COMO FARO CON ESTELA DE MIEL (x 645-920, y 110-355, fuera de L!) =========================== */
  o += '<path d="M560 356 Q665 304 785 212" fill="none" stroke="url(#s12b-honey)" stroke-width="26" stroke-linecap="round" opacity=".68"/>';
  o += '<path d="M585 344 Q675 294 785 212" fill="none" stroke="#fff7cf" stroke-width="4.5" stroke-dasharray="10 10" stroke-linecap="round" opacity=".88"/>';
  o += '<g class="a-float" style="animation-delay:-.8s">';
  o += '<circle cx="842" cy="182" r="82" fill="url(#s12b-honey)" opacity=".78"/>';
  o += '<g transform="translate(808 192) rotate(-14)">';
  o += P('M-46 6 C-34 -12 34 -12 46 6 L42 32 C20 42 -20 42 -42 32Z', '#222638');
  o += P('M-74 2 L0 -26 L74 2 L0 30Z', '#2d324a');
  o += '<path d="M-66 2 L0 -22 L66 2 L0 26Z" fill="none" stroke="#4f5678" stroke-width="2"/>';
  o += '<circle cx="0" cy="2" r="6" fill="#f7c631" stroke="' + INK + '" stroke-width="1.8"/>';
  o += '<path d="M4 2 Q42 8 60 36" fill="none" stroke="#f5b841" stroke-width="4.5" stroke-linecap="round"/>';
  o += P('M54 36 L68 36 L74 62 L50 62Z', '#ffd659');
  o += '<circle cx="62" cy="48" r="24" fill="url(#s12b-honey)" opacity=".88"/>';
  o += '</g></g>';
  [[636, 314, 22, 0], [700, 278, 28, -.8], [898, 154, 26, -1.6], [858, 114, 20, -2.2]].forEach(function (sp) {
    o += '<g class="a-twinkle" style="animation-delay:' + sp[3] + 's"><use href="#k-destello" x="' + sp[0] + '" y="' + sp[1] + '" width="' + sp[2] + '" height="' + sp[2] + '"/></g>';
  });

  /* =========================== 6. CANASTILLA DE EMPANADAS DEL PICAFLOR + COLIBRÍ LUMINOSO =========================== */
  var emp = '';
  // pasto cálido y terracita campestre bajo la mesa
  emp += '<ellipse cx="400" cy="912" rx="236" ry="26" fill="#3a6332" opacity=".32"/>';
  // mesa: patas traseras, patas delanteras, tablero con profundidad (y 712-782) y canto frontal.
  // Todo lo que va encima debe tener la base DENTRO del tablero (lo revisa herramientas/lupa.mjs).
  emp += P('M246 790 L264 790 L264 892 L246 892Z', '#5a3722');
  emp += P('M536 790 L554 790 L554 892 L536 892Z', '#5a3722');
  emp += P('M200 790 L226 790 L224 918 L202 918Z', '#74482c');
  emp += P('M574 790 L600 790 L598 918 L576 918Z', '#74482c');
  emp += P('M226 712 L574 712 L614 782 L186 782Z', '#9b643f', OL + ' data-superficie="mesa"');
  emp += P('M186 782 L614 782 L612 800 L188 800Z', '#855233');
  emp += P('M242 717 L558 717 L594 772 Q500 780 400 774 Q300 780 206 772Z', '#fff5e0');
  // sombras de contacto sobre el mantel
  emp += '<ellipse cx="376" cy="758" rx="84" ry="11" fill="#8c5425" opacity=".3"/>';
  emp += '<ellipse cx="248" cy="761" rx="31" ry="8" fill="#8c5425" opacity=".3"/>';
  emp += '<ellipse cx="524" cy="757" rx="46" ry="11" fill="#8c5425" opacity=".3"/>';
  // canastilla tejida
  emp += '<g data-apoya="mesa" data-nombre="canasta">';
  emp += P('M276 692 L462 692 C454 742 432 762 369 762 C306 762 284 742 276 692Z', '#c98a4b');
  emp += '<path d="M286 712 Q369 726 452 712 M296 734 Q369 746 442 734 M322 694 L328 758 M369 694 L369 760 M416 694 L410 758" fill="none" stroke="#8c5425" stroke-width="2.4" stroke-linecap="round"/>';
  emp += P('M274 692 Q320 676 369 686 Q418 676 464 692 Q420 704 369 700 Q318 704 274 692Z', '#fff1cf');
  var emps = [
    [326, 678, -14], [380, 674, 8], [422, 682, 22], [354, 656, -6], [398, 658, 16]
  ];
  emps.forEach(function (em) {
    emp += '<g transform="translate(' + em[0] + ' ' + em[1] + ') rotate(' + em[2] + ')">' +
      P('M-34 8 C-28 -18 28 -18 34 8 C20 18 -20 18 -34 8Z', '#efb044') +
      '<path d="M-28 6 Q0 -12 28 6" fill="none" stroke="#c97d22" stroke-width="2.4" stroke-dasharray="4 4"/>' +
      '<ellipse cx="-8" cy="1" rx="12" ry="4" fill="#ffd97d" opacity=".65"/>' +
      '</g>';
  });
  emp += '</g>';
  // platito con tazón de ají
  emp += '<g data-apoya="mesa" data-nombre="plato del ají"><ellipse data-superficie="plato-aji" cx="520" cy="752" rx="42" ry="11" fill="#fcf7eb" stroke="' + INK + '" stroke-width="2.4"/></g>';
  emp += '<g data-apoya="plato-aji" data-nombre="tazón del ají">' + P('M494 724 C495 742 506 754 520 754 C534 754 545 742 546 724Z', '#b9663c') + '</g>';
  emp += '<ellipse cx="520" cy="724" rx="26" ry="7" fill="#d98a5a" stroke="' + INK + '" stroke-width="2.4"/>';
  emp += '<ellipse cx="520" cy="725" rx="20" ry="4.6" fill="#d9452b"/>';
  emp += '<path d="M510 724 L514 725 M521 727 L525 726 M528 723 L531 724 M517 722 L520 722" fill="none" stroke="#5f9a3c" stroke-width="2.2" stroke-linecap="round"/>';
  // tacita de café sobre su platito
  emp += '<g data-apoya="mesa" data-nombre="platito del café"><ellipse data-superficie="platito-cafe" cx="245" cy="756" rx="29" ry="8" fill="#fcf7eb" stroke="' + INK + '" stroke-width="2.4"/></g>';
  emp += '<path d="M260 734 Q274 732 273 741 Q272 749 257 748" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
  emp += '<g data-apoya="platito-cafe" data-nombre="tacita">' + P('M225 728 C226 746 233 758 243 758 C253 758 260 746 261 728Z', '#e8dfd0') + '</g>';
  emp += '<ellipse cx="243" cy="728" rx="18" ry="5" fill="#fcf7eb" stroke="' + INK + '" stroke-width="2.4"/>';
  emp += '<ellipse cx="243" cy="728.6" rx="13" ry="3" fill="#6b3f24"/>';
  o += '<g filter="url(#k-fig)">' + emp + '</g>';

  // matitas de pasto y flores en los campos de Pesca
  o += '<g opacity=".88">';
  [[110, 882, .9], [202, 912, .78], [588, 902, .85], [756, 868, .75], [888, 790, .7]].forEach(function (pa) {
    o += '<use href="#k-pasto" x="' + pa[0] + '" y="' + pa[1] + '" width="' + f(120 * pa[2]) + '" height="' + f(60 * pa[2]) + '"/>';
  });
  [[146, 836, .45], [634, 834, .42], [790, 770, .4]].forEach(function (fl) {
    o += '<use href="#k-flor-blanca" x="' + fl[0] + '" y="' + fl[1] + '" width="' + f(80 * fl[2]) + '" height="' + f(160 * fl[2]) + '"/>';
  });
  o += '</g>';

  // Vaporcito aromático saliendo de las empanadas (a-float sin filtro)
  o += '<g class="a-float" style="animation-delay:-1.1s" opacity=".72">' +
    '<path d="M332 630 Q318 606 334 584 Q346 566 330 544" fill="none" stroke="#fffdf4" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M376 626 Q392 600 374 576 Q360 556 378 534" fill="none" stroke="#fffdf4" stroke-width="4.5" stroke-linecap="round"/>' +
    '<path d="M416 634 Q404 612 420 590" fill="none" stroke="#fffdf4" stroke-width="4" stroke-linecap="round"/>' +
    '</g>';

  // Colibrí / Picaflor luminoso (a-float + a-flap sin filtro!)
  o += '<g class="a-float" style="animation-delay:-.3s">';
  o += '<circle cx="598" cy="596" r="76" fill="url(#s12b-honey)" opacity=".55"/>';
  o += '<g transform="translate(546 544)">';
  o += '<g class="a-flap"><path d="M62 48 C82 14 128 -4 140 16 C146 30 108 54 66 56Z" fill="#bff5e6" fill-opacity=".8" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M58 50 C72 8 106 -14 118 4 C122 18 92 46 62 54Z" fill="#9de8d8" fill-opacity=".7" stroke="' + INK + '" stroke-width="1.8"/></g>';
  o += P('M66 64 L112 96 L94 102 L58 72Z', '#178c96');
  o += P('M72 60 L122 82 L108 92 L62 68Z', '#2bb3a6');
  o += P('M34 44 C48 34 74 42 74 64 C72 82 52 86 36 74 C26 66 24 52 34 44Z', '#289c64');
  o += '<path d="M34 52 C42 46 58 54 58 72 C46 80 34 74 30 62Z" fill="#f7cf54" opacity=".88"/>';
  o += P('M22 36 C28 24 46 24 50 38 C52 48 40 56 28 50 C20 46 18 40 22 36Z', '#1e8a5c');
  o += '<path d="M21 42 L-8 46 L22 47Z" fill="#5b3a2a"/>';
  o += '<circle cx="32" cy="36" r="3.6" fill="#2b1d16"/><circle cx="33" cy="35" r="1.4" fill="#fff"/>';
  o += '</g></g>';

  o += '<g class="a-float" style="animation-delay:-1.7s"><use href="#k-chispa-viva" x="676" y="454" width="84" height="84"/></g>';

  /* =========================== 7. ALEJANDRO Y MAR DE MIEL EN EL PÁRAMO (x 1095-1365, y 320-660, ENCIMA DE R y fuera del lomo!) =========================== */
  var pair = '';
  pair += '<ellipse cx="1225" cy="648" rx="112" ry="16" fill="#203324" opacity=".36"/>';

  var pAle = '';
  pAle += P(tube([[102, 336], [98, 418], [96, 492]], 40, 32), 'url(#k-pants-ale)');
  pAle += P(tube([[138, 336], [142, 418], [144, 492]], 40, 32), 'url(#k-pants-ale)');
  pAle += P('M72 486 L108 486 L110 508 L64 508 C58 500 64 488 72 486Z', '#5a4232');
  pAle += P('M132 486 L168 486 C176 488 180 500 174 508 L130 508Z', '#5a4232');
  pAle += P(tube([[82, 224], [58, 274], [64, 316]], 30, 22), '#3c5a46');
  pAle += blackBand(63, 304, 8);
  pAle += hand(65, 322, 92, ALE, .98, false);
  pAle += P('M108 176 L132 176 L134 214 Q120 222 106 214Z', ALE.skin);
  pAle += P('M84 206 C100 198 140 198 156 206 L158 338 L82 338Z', '#2a2528');
  pAle += P('M76 206 C92 198 106 202 108 214 L106 342 L74 340 C70 290 70 224 76 206Z', '#466a50');
  pAle += P('M164 206 C148 198 134 202 132 214 L134 342 L166 340 C170 290 170 224 164 206Z', '#466a50');
  pAle += '<use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>';
  pAle += P(tube([[156, 224], [182, 272], [208, 296]], 29, 21), '#466a50');
  pAle += watch(198, 286, 40);
  pAle += hand(214, 300, 18, ALE, .98, true);
  pair += '<g transform="translate(1096 364) scale(.56)">' + pAle + '</g>';

  var pMar = '';
  pMar += '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>';
  pMar += P(tube([[102, 344], [98, 422], [96, 492]], 28, 22), '#2b242c');
  pMar += P(tube([[138, 344], [142, 422], [144, 492]], 28, 22), '#2b242c');
  pMar += P('M78 462 L114 462 L114 508 L70 508 C64 498 68 486 78 482Z', '#231c22');
  pMar += P('M128 462 L164 462 L170 508 L126 508Z', '#231c22');
  pMar += P(tube([[84, 224], [52, 268], [26, 296]], 28, 21), '#e2a36b');
  pMar += purpleBand(34, 288, -38);
  pMar += hand(18, 302, 166, MAR, .96, false, true, false);
  pMar += P('M108 176 L132 176 L134 214 Q120 222 106 214Z', MAR.skin);
  pMar += P('M84 210 C104 202 136 202 156 210 C166 250 170 320 166 364 C138 374 102 374 74 364 C70 320 74 250 84 210Z', '#231c22');
  pMar += P('M78 208 C96 200 108 206 110 222 L106 352 L74 348 C68 296 70 230 78 208Z', '#e6aa72');
  pMar += P('M162 208 C144 200 132 206 130 222 L134 352 L166 348 C172 296 170 230 162 208Z', '#e6aa72');
  pMar += P('M94 196 Q120 218 146 196 Q142 222 120 226 Q98 222 94 196Z', '#fff4dc');
  pMar += '<use href="#k-mar-head-34-tierna" x="0" y="0" width="240" height="280"/>';
  pMar += P(tube([[156, 224], [190, 250], [220, 232]], 26, 20), '#e2a36b');
  pMar += blackBand(210, 238, -28);
  pMar += hand(226, 228, -28, MAR, .96, true, true, true);
  pair += '<g transform="translate(1196 376) scale(.54)">' + pMar + '</g>';

  o += '<g filter="url(#k-fig)">' + pair + '</g>';

  /* =========================== 8. ZONAS CALMAS SUAVES SIN BORDES + PAPEL =========================== */
  o += '<ellipse cx="320" cy="210" rx="440" ry="260" fill="url(#s12b-calmL)" pointer-events="none"/>';
  o += '<ellipse cx="1670" cy="800" rx="470" ry="240" fill="url(#s12b-calmR)" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p12b-pesca-frailejones'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
