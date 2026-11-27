// Escena p00-la-flor — Prólogo: "La flor entre todas las flores" (El Principito x Studio Ghibli)
// Jardín crepuscular de cientos de flores índigo/lavanda sobre colinas suaves.
// Izquierda: Alejandro camina despacio por el sendero de piedra mirando con ternura hacia la derecha.
// Derecha: Mar de Miel (Opción A) brilla con un halo de miel dorada rodeada de flores abiertas en luz cálida, 3 luciérnagas y un brote cerrado de girasol.
(function () {
  'use strict';
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };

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
    var k1 = w1 * .55, k0 = w0 * .55, te = T[n - 1], t0 = T[0], le = L[n - 1], re = R[n - 1], Rr = R.slice().reverse();
    return sm(L) + ' C' + f(le[0] + te[0] * k1) + ' ' + f(le[1] + te[1] * k1) + ' ' + f(re[0] + te[0] * k1) + ' ' + f(re[1] + te[1] * k1) + ' ' + f(re[0]) + ' ' + f(re[1]) +
      smTail(Rr) + ' C' + f(R[0][0] - t0[0] * k0) + ' ' + f(R[0][1] - t0[1] * k0) + ' ' + f(L[0][0] - t0[0] * k0) + ' ' + f(L[0][1] - t0[1] * k0) + ' ' + f(L[0][0]) + ' ' + f(L[0][1]) + 'Z';
  }

  var seed = 2026;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  // Zona calma R: [1380..1940, 680..925]
  function inCalmR(x, y) { return x > 1345 && y > 664; }
  function pathCenterX(y) {
    if (y > 760) {
      var u = (y - 760) / 240;
      return 620 - 290 * Math.pow(u, 0.72) + Math.sin(u * 3.1) * 24;
    }
    var v = (y - 625) / 135;
    return 1315 - 695 * v + Math.sin(v * 3.2) * 35;
  }
  function nearPath(x, y, pad) {
    if (y < 616) return false;
    var cx = pathCenterX(y);
    var halfW = 36 + Math.max(0, (y - 640) * 0.14) + (pad || 0);
    return Math.abs(x - cx) < halfW;
  }

  /* ---------------- 1. DEFS ---------------- */
  var defs = '<defs>' +
    '<linearGradient id="s00-sky" x1="0" y1="0" x2=".3" y2="1">' +
      '<stop offset="0" stop-color="#11142d"/><stop offset=".38" stop-color="#1d1c44"/>' +
      '<stop offset=".72" stop-color="#352d60"/><stop offset="1" stop-color="#5d466d"/>' +
    '</linearGradient>' +
    '<radialGradient id="s00-dusk" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#f5b841" stop-opacity=".3"/><stop offset=".45" stop-color="#b47aa0" stop-opacity=".17"/><stop offset="1" stop-color="#3e2f5b" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<linearGradient id="s00-hill1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2855"/><stop offset="1" stop-color="#1f1c3e"/></linearGradient>' +
    '<linearGradient id="s00-hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27234b"/><stop offset="1" stop-color="#1a1836"/></linearGradient>' +
    '<linearGradient id="s00-meadow" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#28244d"/><stop offset=".55" stop-color="#211e42"/><stop offset="1" stop-color="#171532"/></linearGradient>' +
    '<radialGradient id="s00-honeyfield" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#ffe9a8" stop-opacity=".92"/><stop offset=".28" stop-color="#f5b841" stop-opacity=".56"/>' +
      '<stop offset=".62" stop-color="#c9864e" stop-opacity=".18"/><stop offset="1" stop-color="#3e386d" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s00-honeyground" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#f5b841" stop-opacity=".58"/><stop offset=".52" stop-color="#c48a4a" stop-opacity=".22"/><stop offset="1" stop-color="#242148" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s00-mist" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#9e92d4" stop-opacity=".27"/><stop offset="1" stop-color="#5c5496" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s00-shadowR" cx=".68" cy=".62" r=".56">' +
      '<stop offset="0" stop-color="#14122b" stop-opacity=".86"/><stop offset=".65" stop-color="#171532" stop-opacity=".55"/><stop offset="1" stop-color="#171532" stop-opacity="0"/>' +
    '</radialGradient>' +
    '</defs>';

  var o = defs;

  /* ---------------- 2. CIELO CREPUSCULAR Y COLINAS LEJANAS ---------------- */
  o += '<g filter="url(#k-gouache)">' +
    '<rect x="-30" y="-30" width="2060" height="540" fill="url(#s00-sky)"/>' +
    '<ellipse cx="1360" cy="430" rx="540" ry="225" fill="url(#s00-dusk)"/>' +
    '<path d="M-40 430 C160 365 360 375 560 405 C760 435 960 375 1180 355 C1400 335 1620 370 1840 355 C1920 348 1990 362 2040 372 L2040 580 L-40 580Z" fill="url(#s00-hill1)"/>' +
    '<path d="M-40 480 C140 450 320 420 520 445 C740 472 900 425 1120 412 C1360 398 1580 436 1800 420 C1900 412 1970 425 2040 434 L2040 620 L-40 620Z" fill="url(#s00-hill2)"/>' +
    '</g>';

  // Estrellas finas (muy suaves en la zona L [60,50,620,320])
  var stars = '';
  for (var i = 0; i < 110; i++) {
    var sx = rnd() * 2000, sy = rnd() * 380, sr = .6 + rnd() * 1.4;
    var inL = sx < 640 && sy < 335;
    var sop = inL ? (0.16 + rnd() * 0.22) : (0.32 + rnd() * 0.54);
    stars += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(inL ? sr * .75 : sr) + '" fill="#fff4d6" opacity="' + f(sop) + '"/>';
  }
  o += '<g>' + stars + '</g>';
  o += '<g class="a-twinkle"><use href="#k-estrella" x="820" y="72" width="18" height="18" opacity=".7"/></g>' +
    '<g class="a-twinkle" style="animation-delay:-1.3s"><use href="#k-estrella" x="1160" y="58" width="22" height="22" opacity=".78"/></g>' +
    '<g class="a-twinkle" style="animation-delay:-2.2s"><use href="#k-estrella" x="1690" y="88" width="18" height="18" opacity=".68"/></g>';

  // Nubes crepusculares tenues (fuera de L)
  o += '<g class="a-drift"><use href="#k-nube-noche" x="780" y="128" width="250" height="115" opacity=".28"/></g>';
  o += '<g class="a-drift" style="animation-delay:-18s"><use href="#k-nube-noche" x="1480" y="106" width="280" height="128" opacity=".24"/></g>';

  // Cipreses/pinos lejanos difuminados en las colinas (extremo izq. abajo de L y der.)
  o += '<g filter="url(#k-soft)" opacity=".45" fill="#1e1b3c">' +
    '<path d="M90 420 L108 326 L126 420Z M128 426 L142 350 L156 426Z M1680 398 L1700 302 L1720 398Z M1724 404 L1740 330 L1756 404Z M1810 400 L1828 318 L1846 400Z"/>' +
    '</g>';

  /* ---------------- 3. PRADO CREPUSCULAR + BRUMA EN EL LOMO + SENDERO DE PIEDRA ---------------- */
  o += '<g filter="url(#k-gouache)">' +
    '<path d="M-40 470 C240 442 520 478 820 458 C1100 440 1340 422 1620 452 C1800 470 1940 454 2040 462 L2040 1040 L-40 1040Z" fill="url(#s00-meadow)"/>' +
    '<path d="M-40 620 C260 578 520 610 820 578 C1080 550 1360 538 1660 572 C1840 592 1950 582 2040 588 L2040 1040 L-40 1040Z" fill="#201d40" opacity=".82"/>' +
    // Colina oscura orgánica en la parte baja derecha (sin bordes rectos, calma total para zona R)
    '<path d="M1210 740 C1380 676 1640 662 2040 682 L2040 1040 L1140 1040Z" fill="#171532" opacity=".85"/>' +
    '<ellipse cx="1325" cy="632" rx="235" ry="64" fill="url(#s00-honeyground)"/>' +
    '</g>';
  // Sombra radial orgánica adicional sobre zona R (cero líneas rectas!)
  o += '<ellipse cx="1680" cy="830" rx="440" ry="220" fill="url(#s00-shadowR)" pointer-events="none"/>';

  // Bruma suave lavanda cruzando el valle y el lomo (x 740..1360)
  o += '<g filter="url(#k-soft-2)" opacity=".75">' +
    '<ellipse cx="990" cy="488" rx="340" ry="38" fill="url(#s00-mist)"/>' +
    '<ellipse cx="640" cy="512" rx="260" ry="30" fill="url(#s00-mist)"/>' +
    '<ellipse cx="1020" cy="656" rx="220" ry="26" fill="url(#s00-mist)"/>' +
    '</g>';

  // Sendero sinuoso de piedra (cruza el lomo x 950..1050 suavemente hacia el claro de Mar)
  var pathD = 'M255 1010 C295 925 360 855 470 812 C620 755 835 724 985 696 C1120 672 1235 656 1320 634 ' +
    'L1342 646 C1255 676 1140 698 1005 724 C865 752 665 790 525 852 C430 894 398 952 388 1010Z';
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="' + pathD + '" fill="#2d2952" opacity=".9"/>' +
    '<path d="' + pathD + '" fill="none" stroke="#453f74" stroke-width="4" opacity=".4"/>' +
    '</g>';

  var stones = '';
  var stoneYs = [988, 956, 924, 892, 862, 835, 810, 788, 768, 750, 734, 720, 708, 696, 686, 676, 666, 656, 646];
  stoneYs.forEach(function (sy, idx) {
    var cx = pathCenterX(sy);
    var sc = 0.36 + Math.max(0, (sy - 640) / 360) * 0.9;
    var dx = (idx % 2 ? 12 : -12) * sc;
    var rx = (22 + (idx % 3) * 5) * sc, ry = (9 + (idx % 2) * 3) * sc;
    var warm = sy < 685 ? '#665b84' : '#4a4374';
    stones += '<ellipse cx="' + f(cx + dx) + '" cy="' + f(sy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + warm + '" stroke="#282348" stroke-width="' + f(1.4 * Math.min(1.2, sc)) + '" opacity=".88"/>';
    stones += '<ellipse cx="' + f(cx + dx - rx * .18) + '" cy="' + f(sy - ry * .22) + '" rx="' + f(rx * .55) + '" ry="' + f(ry * .42) + '" fill="#6b639b" opacity=".32"/>';
    if (idx % 2 === 0 && sy > 670) {
      var dx2 = -dx * 1.15;
      stones += '<ellipse cx="' + f(cx + dx2) + '" cy="' + f(sy + 4 * sc) + '" rx="' + f(rx * .72) + '" ry="' + f(ry * .72) + '" fill="#3e3866" stroke="#242044" stroke-width="1.2" opacity=".84"/>';
    }
  });
  o += '<g filter="url(#k-gouache-lite)">' + stones + '</g>';

  /* ---------------- 4. CIENTOS DE FLORES ÍNDIGO Y LAVANDA QUIETAS ---------------- */
  function indigoFlower(x, y, s, col, cen, rot) {
    var stemH = 26 * s;
    var fl = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')">' +
      '<path d="M0 0 Q' + f(2 * s) + ' ' + f(-stemH * .5) + ' 0 ' + f(-stemH) + '" fill="none" stroke="#2d2c58" stroke-width="' + f(Math.max(1.2, 2.2 * s)) + '" stroke-linecap="round"/>';
    if (s > 0.62) {
      fl += '<path d="M0 ' + f(-stemH * .45) + ' Q' + f(8 * s) + ' ' + f(-stemH * .55) + ' ' + f(10 * s) + ' ' + f(-stemH * .68) + ' Q' + f(3 * s) + ' ' + f(-stemH * .6) + ' 0 ' + f(-stemH * .45) + 'Z" fill="#323564"/>';
    }
    var fy = -stemH;
    for (var p = 0; p < 5; p++) {
      var a = p * 72;
      fl += '<ellipse cx="0" cy="' + f(fy - 5.2 * s) + '" rx="' + f(3.8 * s) + '" ry="' + f(5.8 * s) + '" fill="' + col + '" transform="rotate(' + a + ' 0 ' + f(fy) + ')"/>';
    }
    fl += '<circle cx="0" cy="' + f(fy) + '" r="' + f(2.6 * s) + '" fill="' + cen + '"/>';
    return fl + '</g>';
  }

  // Capa 1: Cientos de flores lejanas en las colinas (manchitas suaves de jardín crepuscular)
  var farFl = '';
  var palInd = ['#3e386d', '#5c5496', '#242148', '#4d4682', '#6e64aa'];
  for (var fi = 0; fi < 240; fi++) {
    var fx = 16 + rnd() * 1968;
    var fy = 468 + rnd() * 145;
    if (inCalmR(fx, fy)) continue;
    if (Math.hypot(fx - 1325, fy - 560) < 155) continue;
    var fc = palInd[fi % palInd.length];
    var fr = 2.0 + rnd() * 2.4;
    farFl += '<circle cx="' + f(fx) + '" cy="' + f(fy) + '" r="' + f(fr) + '" fill="' + fc + '" opacity=".82"/>';
    if (fi % 3 === 0) farFl += '<circle cx="' + f(fx + 3.5) + '" cy="' + f(fy + 1.5) + '" r="' + f(fr * .75) + '" fill="#6b63a8" opacity=".62"/>';
  }
  o += '<g filter="url(#k-soft)">' + farFl + '</g>';

  // Capa 2: Cientos de flores índigo/lavanda en plano medio
  var midFl = '';
  var swayFl = '';
  for (var mi = 0; mi < 260; mi++) {
    var mx = 20 + rnd() * 1950;
    var my = 548 + rnd() * 320;
    if (inCalmR(mx, my)) continue;
    if (nearPath(mx, my, 18)) continue;
    if (mx > 312 && mx < 458 && my > 640 && my < 878) continue;
    if (Math.hypot(mx - 1330, my - 585) < 185) continue;
    var ms = 0.44 + ((my - 540) / 330) * 0.62;
    var mc = palInd[mi % palInd.length];
    var mcen = mi % 4 === 0 ? '#857bc4' : '#242148';
    var flSvg = indigoFlower(mx, my, ms, mc, mcen, (rnd() - .5) * 14);
    if (mi % 11 === 0) {
      swayFl += '<g transform="translate(' + f(mx) + ' ' + f(my) + ')"><g class="a-sway" style="animation-delay:-' + f(rnd() * 4) + 's">' +
        indigoFlower(0, 0, ms, mc, mcen, 0) + '</g></g>';
    } else {
      midFl += flSvg;
    }
  }
  o += '<g filter="url(#k-gouache-lite)">' + midFl + '</g>';
  o += '<g>' + swayFl + '</g>';

  // Brizna de pasto oscuro y sereno en zona calma R [1380..1940, 680..925]
  var darkGrass = '';
  for (var gi = 0; gi < 42; gi++) {
    var gx = 1390 + rnd() * 560, gy = 700 + rnd() * 260;
    darkGrass += '<path d="M' + f(gx) + ' ' + f(gy) + ' q-4 -14 -9 -22 M' + f(gx + 5) + ' ' + f(gy) + ' q2 -16 7 -24 M' + f(gx + 10) + ' ' + f(gy) + ' q6 -10 12 -16" fill="none" stroke="#222044" stroke-width="1.8" stroke-linecap="round" opacity=".52"/>';
  }
  o += '<g>' + darkGrass + '</g>';

  /* ---------------- 5. ALEJANDRO CAMINANDO DESPACIO (izquierda, x 290..450, y 470..875) ---------------- */
  var ale = '';
  // Pierna trasera (izquierda) en paso suave
  ale += P(tube([[130, 382], [116, 472], [98, 566]], 42, 33), 'url(#k-pants-ale)');
  ale += P('M72 562 L114 562 C118 570 120 582 117 590 L70 592 C58 592 56 578 65 568Z', '#f6f2ea');
  ale += '<path d="M62 584 Q90 589 118 584" fill="none" stroke="#c9bfb1" stroke-width="2.6" stroke-linecap="round"/>';
  // Pierna delantera (derecha) avanzando hacia la derecha
  ale += P(tube([[112, 382], [138, 472], [164, 568]], 44, 35), 'url(#k-pants-ale)');
  ale += P('M142 564 L186 564 C196 568 202 580 196 590 L140 592 C136 584 137 572 142 564Z', '#f6f2ea');
  ale += '<path d="M140 585 Q170 590 198 584" fill="none" stroke="#c9bfb1" stroke-width="2.6" stroke-linecap="round"/>';
  ale += '<path d="M166 568 l6 5 M172 566 l6 5" stroke="#bdb2a3" stroke-width="1.6" stroke-linecap="round"/>';

  // Brazo izquierdo (lejano, con RELOJ plateado en muñeca IZQUIERDA) ligeramente hacia delante
  // v3: brazo IZQUIERDO (lejano, reloj) adelante en el paso — KIT_ARM
  ale += "<g class=\"k-arm\"><g fill=\"#5b3a2a\" stroke=\"#5b3a2a\" stroke-width=\"6\" stroke-linejoin=\"round\"><path d=\"M135 228 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M137.8 232.5 L159.9 292.5 A10.5 10.5 0 0 0 179.9 286 L162.5 224.5 A13 13 0 1 0 137.8 232.5Z\"/><path d=\"M161.3 295.1 L172.6 310.5 A11.1 11.1 0 0 0 190.1 296.8 L177.8 282.1 A10.5 10.5 0 1 0 161.3 295.1Z\"/><path d=\"M173.4 311.5 L199.6 340 A8 8 0 0 0 212.2 330.2 L190.9 297.8 A11.1 11.1 0 1 0 173.4 311.5Z\"/></g><g fill=\"#e9c4a6\"><path d=\"M135 228 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M137.8 232.5 L159.9 292.5 A10.5 10.5 0 0 0 179.9 286 L162.5 224.5 A13 13 0 1 0 137.8 232.5Z\"/><path d=\"M161.3 295.1 L172.6 310.5 A11.1 11.1 0 0 0 190.1 296.8 L177.8 282.1 A10.5 10.5 0 1 0 161.3 295.1Z\"/><path d=\"M173.4 311.5 L199.6 340 A8 8 0 0 0 212.2 330.2 L190.9 297.8 A11.1 11.1 0 1 0 173.4 311.5Z\"/></g><path d=\"M146.4 246 L163.1 291\" stroke=\"#e2b796\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M169.6 300 L196.2 330.8\" stroke=\"#e2b796\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"146\" cy=\"223\" r=\"5\" fill=\"#fbe6d4\" opacity=\".55\"/><path d=\"M132.9 231.7 L139.1 260.3 A20.5 20.5 0 0 0 177.8 247.7 L166 220.9 A17.5 17.5 0 1 0 132.9 231.7Z\" fill=\"url(#k-shirt-ale)\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M141.5 261.7 L176.7 250.3\" stroke=\"#5b3a2a\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".6\"/><g transform=\"translate(204.3 333) rotate(60)\"><g transform=\"scale(1)\"><path d=\"M-1 11 C9 14 24 14 30 6 C34 -1 32 -11 23 -13 C13 -15 4 -13 -1 -10Z\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M5 9 C8 19 17 20 19 12 C20 8 16 6 12 6\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 -2 L30 -3 M18 -7 L27 -9\" stroke=\"#d4a27f\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></g></g><g transform=\"translate(201.8 329.8) rotate(52)\"><path d=\"M0 -10.5 Q3 0 0 10.5\" fill=\"none\" stroke=\"#8f949b\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><circle cx=\"1.5\" cy=\"0\" r=\"6\" fill=\"#c9ccd1\" stroke=\"#6f747b\" stroke-width=\"1.6\"/><circle cx=\"1.5\" cy=\"0\" r=\"3.8\" fill=\"#f2f4f6\"/><path d=\"M1.5 0 L1.5 -2.4 M1.5 0 L3.3 .8\" stroke=\"#4b4f55\" stroke-width=\".9\" stroke-linecap=\"round\"/></g></g>";

  // Cuello y torso (camiseta negra)
  ale += P('M108 174 L132 174 L133 216 Q120 223 107 216Z', ALE.skin) +
    P('M108.5 175 L131.5 175 L132 196 Q120 203 108 196Z', ALE.sh, ' opacity=".85"');
  var shirt = 'M88 208 C102 200 138 200 152 208 C166 214 174 228 176 246 C168 252 160 254 156 252 L158 384 C138 394 102 394 82 384 L84 252 C80 254 72 252 66 248 C68 228 76 214 88 208Z';
  ale += P(shirt, 'url(#k-shirt-ale)');
  ale += '<path d="M104 204 Q122 224 140 204 Q122 216 104 204Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  ale += P('M84 374 C106 380 136 380 158 374 L160 398 C136 404 106 404 82 398Z', 'url(#k-pants-ale)');

  // Cabeza de Alejandro mirando con ternura hacia Mar (k-ale-head-34-tierno)
  ale += '<use href="#k-ale-head-34-tierno" x="0" y="0" width="240" height="280"/>';

  // Brazo derecho (cercano, con MANILLA negra en muñeca DERECHA) relajado
  // v3: brazo DERECHO (cercano, manilla) atrás en el paso — KIT_ARM
  ale += "<g class=\"k-arm\"><g fill=\"#5b3a2a\" stroke=\"#5b3a2a\" stroke-width=\"6\" stroke-linejoin=\"round\"><path d=\"M73 230 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M75.4 226.9 L60.2 289 A10.5 10.5 0 0 0 80.3 294.8 L100.3 234.1 A13 13 0 1 0 75.4 226.9Z\"/><path d=\"M61.6 285.7 L51 301.5 A11.1 11.1 0 0 0 69.8 313.3 L79.4 296.8 A10.5 10.5 0 1 0 61.6 285.7Z\"/><path d=\"M50.3 302.6 L32.5 337 A8 8 0 0 0 46 345.5 L69.1 314.4 A11.1 11.1 0 1 0 50.3 302.6Z\"/></g><g fill=\"#f3d3b8\"><path d=\"M73 230 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M75.4 226.9 L60.2 289 A10.5 10.5 0 0 0 80.3 294.8 L100.3 234.1 A13 13 0 1 0 75.4 226.9Z\"/><path d=\"M61.6 285.7 L51 301.5 A11.1 11.1 0 0 0 69.8 313.3 L79.4 296.8 A10.5 10.5 0 1 0 61.6 285.7Z\"/><path d=\"M50.3 302.6 L32.5 337 A8 8 0 0 0 46 345.5 L69.1 314.4 A11.1 11.1 0 1 0 50.3 302.6Z\"/></g><path d=\"M92.2 247.9 L77.1 293.5\" stroke=\"#e2b796\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M71.7 302.6 L48.5 336\" stroke=\"#e2b796\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"84\" cy=\"225\" r=\"5\" fill=\"#fbe6d4\" opacity=\".55\"/><path d=\"M71.8 223.5 L60.9 250.7 A20.5 20.5 0 0 0 100.1 261.9 L105.2 233.1 A17.5 17.5 0 1 0 71.8 223.5Z\" fill=\"url(#k-shirt-ale)\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M62.1 253.2 L97.7 263.4\" stroke=\"#5b3a2a\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".6\"/><g transform=\"translate(40.7 339) rotate(116)\"><g transform=\"scale(1)\"><path d=\"M-1 -11 C9 -14 24 -14 30 -6 C34 1 32 11 23 13 C13 15 4 13 -1 10Z\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M5 -9 C8 -19 17 -20 19 -12 C20 -8 16 -6 12 -6\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 2 L30 3 M18 7 L27 9\" stroke=\"#d4a27f\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></g></g><g transform=\"translate(42.8 335.6) rotate(122)\"><path d=\"M0 -10.5 Q3 0 0 10.5\" fill=\"none\" stroke=\"#1f1a1c\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><path d=\"M-.6 -8.5 Q1.6 0 -.6 7.5\" fill=\"none\" stroke=\"#5a5256\" stroke-width=\"1.2\" stroke-linecap=\"round\"/></g></g>";

  o += '<ellipse cx="385" cy="856" rx="58" ry="12" fill="#121026" opacity=".62"/>';
  o += '<g transform="translate(300 484) scale(.62)" filter="url(#k-fig)">' + ale +
    '<path d="M174 86 C188 104 188 144 172 174 M162 216 C174 234 176 266 164 300" fill="none" stroke="#ffd98a" stroke-width="4" stroke-linecap="round" opacity=".32" filter="url(#k-blur2)"/>' +
    '</g>';

  /* ---------------- 6. MAR DE MIEL (Opción A) + HALO DE MIEL + FLORES DORADAS + 3 LUCIÉRNAGAS ---------------- */
  o += '<circle cx="1340" cy="456" r="360" fill="url(#s00-honeyfield)" opacity=".82"/>';
  o += '<g class="a-glow"><circle cx="1340" cy="460" r="245" fill="url(#k-honey-glow)" opacity=".92"/></g>';
  o += '<ellipse cx="1340" cy="642" rx="46" ry="10" fill="#5e4018" opacity=".45"/>';

  function honeyFlower(x, y, s, glowOp) {
    var stemH = 54 * s;
    var fl = '<g transform="translate(' + f(x) + ' ' + f(y) + ')">';
    if (glowOp) fl += '<circle cx="0" cy="' + f(-stemH) + '" r="' + f(26 * s) + '" fill="url(#k-honey-glow)" opacity="' + glowOp + '"/>';
    fl += '<path d="M0 0 Q' + f(-4 * s) + ' ' + f(-stemH * .5) + ' 0 ' + f(-stemH) + '" fill="none" stroke="#4f8242" stroke-width="' + f(3 * s) + '" stroke-linecap="round"/>';
    fl += '<path d="M0 ' + f(-stemH * .42) + ' Q' + f(12 * s) + ' ' + f(-stemH * .54) + ' ' + f(16 * s) + ' ' + f(-stemH * .7) + ' Q' + f(4 * s) + ' ' + f(-stemH * .64) + ' 0 ' + f(-stemH * .42) + 'Z" fill="#5b9249"/>';
    fl += '<path d="M0 ' + f(-stemH * .58) + ' Q' + f(-11 * s) + ' ' + f(-stemH * .68) + ' ' + f(-14 * s) + ' ' + f(-stemH * .82) + ' Q' + f(-4 * s) + ' ' + f(-stemH * .76) + ' 0 ' + f(-stemH * .58) + 'Z" fill="#6ca456"/>';
    var fy = -stemH;
    for (var p = 0; p < 6; p++) {
      var a = p * 60;
      fl += '<ellipse cx="0" cy="' + f(fy - 8.5 * s) + '" rx="' + f(4.4 * s) + '" ry="' + f(8.2 * s) + '" fill="#f5b841" stroke="#b8761c" stroke-width="' + f(1.1 * s) + '" transform="rotate(' + a + ' 0 ' + f(fy) + ')"/>';
      fl += '<ellipse cx="0" cy="' + f(fy - 7.5 * s) + '" rx="' + f(2.2 * s) + '" ry="' + f(5 * s) + '" fill="#ffe9a8" opacity=".78" transform="rotate(' + a + ' 0 ' + f(fy) + ')"/>';
    }
    fl += '<circle cx="0" cy="' + f(fy) + '" r="' + f(4.2 * s) + '" fill="#fff6d0" stroke="#c9801c" stroke-width="' + f(1.2 * s) + '"/>';
    return fl + '</g>';
  }

  // Flores altas detrás de Mar abriéndose en luz miel dorada (en montículo orgánico)
  var backHoneyFl = '';
  [[1218, 608, .88], [1252, 588, 1.08], [1282, 598, .96], [1396, 594, 1.04], [1432, 604, .92], [1472, 616, .8], [1182, 626, .76]].forEach(function (fl, idx) {
    backHoneyFl += '<g transform="translate(' + fl[0] + ' ' + fl[1] + ')"><g class="a-sway" style="animation-delay:-' + f(idx * .85) + 's">' +
      honeyFlower(0, 0, fl[2], '.55') + '</g></g>';
  });
  o += backHoneyFl;

  // MAR DE MIEL (Opción A: k-mar-hair-back + k-mar-body-stand + k-mar-head-34i-tierna)
  o += '<g transform="translate(1265 268) scale(.62)" filter="url(#k-fig)">' +
    '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>' +
    '<use href="#k-mar-body-stand" x="0" y="172" width="240" height="440"/>' +
    '<use href="#k-mar-head-34i-tierna" x="0" y="0" width="240" height="280"/>' +
    '<path d="M52 108 C42 150 42 200 46 254 M186 108 C196 150 196 200 192 254" fill="none" stroke="#ffe9a8" stroke-width="4.5" stroke-linecap="round" opacity=".38" filter="url(#k-blur2)"/>' +
    '</g>';

  // Flores miel dorada en primer plano alrededor de sus botas (todas con y <= 660, fuera de R!)
  var frontHoneyFl = '';
  [[1168, 650, .74], [1208, 662, .9], [1248, 646, .82], [1288, 658, .72], [1392, 648, .82], [1442, 658, .76], [1495, 644, .65]].forEach(function (fl, idx) {
    frontHoneyFl += '<g transform="translate(' + fl[0] + ' ' + fl[1] + ')"><g class="a-sway" style="animation-delay:-' + f(idx * .7 + .3) + 's">' +
      honeyFlower(0, 0, fl[2], '.68') + '</g></g>';
  });
  o += frontHoneyFl;

  // Pequeño brote cerrado de girasol cerca del sendero (easter egg: el primer girasol de diciembre aún por abrir)
  o += '<g transform="translate(1124 624) scale(1.18)" filter="url(#k-fig)">' +
    '<circle cx="0" cy="-34" r="20" fill="url(#k-honey-glow)" opacity=".65"/>' +
    '<path d="M0 0 Q-3 -18 0 -32" fill="none" stroke="#4f8a3a" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M0 -14 Q12 -18 15 -26 Q5 -24 0 -14Z" fill="#6aa452" stroke="' + INK + '" stroke-width="1.3"/>' +
    '<path d="M0 -18 Q-11 -22 -14 -29 Q-4 -27 0 -18Z" fill="#6aa452" stroke="' + INK + '" stroke-width="1.3"/>' +
    '<path d="M-8 -30 C-10 -40 -4 -48 0 -52 C4 -48 10 -40 8 -30Z" fill="#f5b841" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M-2 -31 C-1 -40 1 -46 0 -51" fill="none" stroke="#ffe9a8" stroke-width="1.4" stroke-linecap="round"/>' +
    '<path d="M-9 -30 C-11 -35 -8 -41 -4 -42 C-3 -38 -4 -33 -3 -29Z M9 -30 C11 -35 8 -41 4 -42 C3 -38 4 -33 3 -29Z M-4 -29 C-3 -35 0 -39 0 -41 C0 -39 3 -35 4 -29Z" fill="#5c9442" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>' +
    '</g>';

  // 3 Luciérnagas doradas orbitando alrededor de Mar de Miel (fuera de R)
  o += '<g class="a-float" style="animation-delay:0s"><use href="#k-luciernaga" x="1192" y="330" width="38" height="38"/></g>' +
    '<g class="a-float" style="animation-delay:-1.3s"><use href="#k-luciernaga" x="1440" y="314" width="34" height="34"/></g>' +
    '<g class="a-float" style="animation-delay:-2.5s"><use href="#k-luciernaga" x="1428" y="492" width="32" height="32"/></g>';
  o += '<g class="a-twinkle"><use href="#k-destello" x="1256" y="274" width="20" height="20"/></g>' +
    '<g class="a-twinkle" style="animation-delay:-1.1s"><use href="#k-destello" x="1412" y="388" width="18" height="18"/></g>' +
    '<g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-destello" x="1232" y="470" width="16" height="16"/></g>';

  /* ---------------- 7. PRIMER PLANO ENMARCANDO EL JARDÍN (izq. abajo y centro-abajo, lejos de R) ---------------- */
  var fg = '';
  [[38, 960, 1.35], [82, 980, 1.2], [134, 968, 1.3], [190, 990, 1.15], [64, 886, 1.0], [116, 902, 1.05], [170, 922, .95]].forEach(function (fl, idx) {
    fg += '<g transform="translate(' + fl[0] + ' ' + fl[1] + ')"><g class="a-sway" style="animation-delay:-' + f(idx * .6) + 's">' +
      indigoFlower(0, 0, fl[2], palInd[idx % 3], '#6f65ad', 0) + '</g></g>';
  });
  [[575, 965, 1.15], [645, 985, 1.25], [728, 974, 1.1], [824, 986, 1.2], [908, 976, 1.05], [1084, 978, 1.12], [1168, 982, 1.05], [1248, 970, .95]].forEach(function (fl, idx) {
    fg += '<g transform="translate(' + fl[0] + ' ' + fl[1] + ')"><g class="a-sway" style="animation-delay:-' + f(idx * .55 + .4) + 's">' +
      indigoFlower(0, 0, fl[2], palInd[(idx + 1) % 3], '#5c5496', 0) + '</g></g>';
  });
  o += '<g opacity=".92">' + fg + '</g>';

  /* ---------------- 8. VIÑETA + GRANO DE PAPEL ---------------- */
  o += '<rect width="2000" height="1000" fill="url(#k-vignette)" opacity=".58" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p00-la-flor'] =
    '<svg id="p00-la-flor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
