// p10a-nightwing · Halloween de verdad: Nightwing y Starfire (Acto I, págs. 13–14)
// Cielo índigo-violeta aterciopelado, gran luna llena cálida detrás, azoteas con guirnaldas de farolitos y murciélagos,
// calabazas encendidas abajo (con la icónica cara asustada de Alejandro), Alejandro de Nightwing y Mar de Miel Opción A fiel de Starfire + Chispa.
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60' };
  var SILVER = { skin: '#d7dbe3', sh: '#aeb4c0', sh2: '#8e96a6' };
  var LILA = '#b79be0', LILA_D = '#8e72c4', LILA_L = '#e3d4fa';
  var NW_BLUE = '#2f6fd6', NW_BLUE_L = '#6cb4ff';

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
      o += '<circle cx="8" cy="5.5" r="2.7" fill="#fff2a8" stroke="' + INK + '" stroke-width="1"/>' +
        '<circle cx="8" cy="5.5" r="1.2" fill="#f5b841"/>';
    }
    if (nails) {
      o += '<ellipse cx="16.4" cy="-1" rx="1.6" ry="2" fill="#7a1f2e"/>' +
        '<ellipse cx="14.6" cy="4.6" rx="1.6" ry="1.9" fill="#7a1f2e"/>' +
        '<ellipse cx="11.4" cy="8.6" rx="1.5" ry="1.7" fill="#7a1f2e"/>' +
        '<ellipse cx="11.2" cy="-11.8" rx="1.4" ry="1.5" fill="#7a1f2e"/>';
    }
    return o + '</g>';
  }
  function fingerlessHand(x, y, ang, s, flip, ring) {
    var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ' ' + (flip ? -s : s) + ')">' +
      P('M-9 -9 C2 -12 15 -9 17 -2 C19 6 13 10 2 10 C-6 10 -11 4 -9 -9Z', MAR.skin) +
      P('M-10 -9 C-3 -10 4 -9 6 -6 L5 8 C2 10 -6 10 -10 6Z', SILVER.skin, OLt) +
      P('M1 -10 C5 -18 13 -17 12 -9', MAR.skin, OLt) +
      '<path d="M6 1.5 l9 0 M5 5.5 l8 .6" stroke="' + MAR.sh2 + '" stroke-width="1.5" stroke-linecap="round"/>';
    if (ring) {
      o += '<circle cx="8.4" cy="5.5" r="3.1" fill="#fff2a8" stroke="' + INK + '" stroke-width="1.1"/>' +
        '<circle cx="8.4" cy="5.5" r="1.3" fill="#f5b841"/>';
    }
    o += '<ellipse cx="16.4" cy="-1" rx="1.6" ry="2" fill="#7a1f2e"/>' +
      '<ellipse cx="14.6" cy="4.6" rx="1.6" ry="1.9" fill="#7a1f2e"/>' +
      '<ellipse cx="11.4" cy="8.6" rx="1.5" ry="1.7" fill="#7a1f2e"/>' +
      '<ellipse cx="11.2" cy="-11.8" rx="1.4" ry="1.5" fill="#7a1f2e"/>';
    return o + '</g>';
  }
  function starPoly(cx, cy, R, r, rot) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + (rot || 0) + i * Math.PI / 5, rr = i % 2 ? r : R;
      d += (i ? ' L' : 'M') + f(cx + Math.cos(a) * rr) + ' ' + f(cy + Math.sin(a) * rr);
    }
    return d + 'Z';
  }
  function boot(x, y, ang, sc) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + (sc || 1) + ')">' +
      P('M-15 -48 L15 -48 L16 -6 C28 -4 40 2 40 12 L-16 12 C-17 -6 -16 -28 -15 -48Z', '#231c22') +
      P('M-18 10 L42 10 L42 18 C42 21 40 22 37 22 L-14 22 C-17 22 -18 20 -18 17Z', '#120d10') +
      '<path d="M-8 -40 l14 5 M-8 -32 l14 -5 M-8 -24 l14 5 M-8 -16 l14 -5" stroke="#7d7282" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M-15 -48 L15 -48" stroke="' + SILVER.skin + '" stroke-width="4" stroke-linecap="round"/></g>';
  }

  var seed = 1014;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* ---------------- DEFS ---------------- */
  var o = '<defs>' +
    '<linearGradient id="s10a-sky" x1="0" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#11132e"/><stop offset=".45" stop-color="#231c4c"/><stop offset=".8" stop-color="#3c2864"/><stop offset="1" stop-color="#53377a"/></linearGradient>' +
    '<radialGradient id="s10a-moonhalo"><stop offset="0" stop-color="#fff4c8" stop-opacity=".78"/><stop offset=".36" stop-color="#ffd59a" stop-opacity=".30"/><stop offset=".7" stop-color="#8b62a8" stop-opacity=".1"/><stop offset="1" stop-color="#6b4b8c" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10a-moon" cx=".38" cy=".36" r=".72"><stop offset="0" stop-color="#fffdf0"/><stop offset=".72" stop-color="#ffefb6"/><stop offset="1" stop-color="#f0cf7b"/></radialGradient>' +
    '<radialGradient id="s10a-warm"><stop offset="0" stop-color="#ffe7a6" stop-opacity=".95"/><stop offset=".45" stop-color="#f5a638" stop-opacity=".48"/><stop offset="1" stop-color="#d97b2b" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10a-nw"><stop offset="0" stop-color="#bfe4ff" stop-opacity=".92"/><stop offset=".42" stop-color="#3c8dff" stop-opacity=".44"/><stop offset="1" stop-color="#1c4fb8" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10a-sf-green"><stop offset="0" stop-color="#d6ffe7" stop-opacity=".95"/><stop offset=".42" stop-color="#3de38b" stop-opacity=".46"/><stop offset="1" stop-color="#19a861" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10a-sf-lila"><stop offset="0" stop-color="#f4eaff" stop-opacity=".95"/><stop offset=".42" stop-color="#b79be0" stop-opacity=".48"/><stop offset="1" stop-color="#7b52b8" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s10a-suit-nw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c2e3d"/><stop offset=".55" stop-color="#1d1e29"/><stop offset="1" stop-color="#12121a"/></linearGradient>' +
    '<linearGradient id="s10a-roof1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#251a44"/><stop offset="1" stop-color="#140f28"/></linearGradient>' +
    '<radialGradient id="s10a-darkL" cx="300" cy="215" r="430" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0d0f26" stop-opacity=".6"/><stop offset=".65" stop-color="#0f112a" stop-opacity=".28"/><stop offset="1" stop-color="#0f112a" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10a-darkR" cx="1660" cy="805" r="410" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0b091e" stop-opacity=".65"/><stop offset=".65" stop-color="#110e29" stop-opacity=".35"/><stop offset="1" stop-color="#110e29" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10a-grade" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#dfd3f0"/><stop offset="1" stop-color="#8773ad"/></radialGradient>' +
    '</defs>';

  /* =========================== FONDO NOCTURNO ATERCIOPELADO =========================== */
  var MX = 1390, MY = 220, MR = 152;
  // Cielo suave sin rayas horizontales de gouache; halo lunar cálido detrás
  o += '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s10a-sky)"/>';
  o += '<circle cx="' + MX + '" cy="' + MY + '" r="540" fill="url(#s10a-moonhalo)"/>';

  // Siluetas de azoteas lejanas en capas atmosféricas (debajo de y=475 a la izq., fuera de L)
  var city = '';
  city += '<path d="M-30 620 L70 620 L70 545 L165 495 L255 545 L255 605 L360 605 L360 518 L435 478 L510 518 L510 595 L630 595 L630 495 L720 452 L810 495 L810 578 L930 578 L930 520 L1025 480 L1120 520 L1120 572 L1235 572 L1235 486 L1325 446 L1415 486 L1415 588 L1555 588 L1555 512 L1660 468 L1765 512 L1765 595 L1895 595 L1895 538 L2030 502 L2030 1030 L-30 1030Z" fill="#231946" opacity=".9"/>';
  // chimeneas lejanas para las guirnaldas
  city += '<rect x="405" y="468" width="24" height="44" rx="2" fill="#231946"/><rect x="780" y="458" width="26" height="48" rx="2" fill="#231946"/>' +
    '<rect x="1250" y="458" width="26" height="48" rx="2" fill="#231946"/><rect x="1720" y="472" width="26" height="44" rx="2" fill="#231946"/>';
  o += '<g filter="url(#k-gouache-lite)">' + city + '</g>';

  // nubes nocturnas suaves derivando
  o += '<g class="a-drift" style="animation-delay:-8s" opacity=".52"><use href="#k-nube-noche" x="1110" y="80" width="230" height="106"/></g>';
  o += '<g class="a-drift" style="animation-delay:-22s" opacity=".48"><use href="#k-nube-noche" x="1635" y="315" width="250" height="115"/></g>';
  o += '<g class="a-drift" style="animation-delay:-14s" opacity=".36"><use href="#k-nube-noche" x="720" y="102" width="210" height="97"/></g>';

  // estrellas finas (muy sutiles dentro de L:[60,50,620,420])
  var st = '';
  for (var i = 0; i < 65; i++) {
    var sx = rnd() * 2000, sy = 20 + rnd() * 580, r = .9 + rnd() * 2.1;
    if (Math.hypot(sx - MX, sy - MY) < 195) continue;
    var inL = sx < 650 && sy < 440;
    st += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(inL ? r * .65 : r) + '" fill="#fff3c4" opacity="' + f(inL ? .28 : .45 + rnd() * .45) + '" class="a-twinkle" style="animation-delay:-' + f(rnd() * 3) + 's"/>';
  }
  o += '<g>' + st + '</g>';

  // luna llena cálida
  o += '<g class="a-glow"><circle cx="' + MX + '" cy="' + MY + '" r="245" fill="url(#s10a-moonhalo)"/></g>';
  o += '<g filter="url(#k-gouache-lite)"><circle cx="' + MX + '" cy="' + MY + '" r="' + MR + '" fill="url(#s10a-moon)" stroke="#edd690" stroke-width="2.5"/>' +
    '<g fill="#ecd897" opacity=".62"><circle cx="' + (MX - 46) + '" cy="' + (MY - 36) + '" r="24"/><circle cx="' + (MX + 42) + '" cy="' + (MY + 46) + '" r="17"/><circle cx="' + (MX + 56) + '" cy="' + (MY - 24) + '" r="11"/><circle cx="' + (MX - 62) + '" cy="' + (MY + 38) + '" r="10"/></g></g>';

  // murciélagos lejos en el cielo nocturno (contrastados contra el halo lunar y cielo derecho, fuera de L)
  o += '<g class="a-float"><use href="#k-murcielago" x="1175" y="102" width="80" height="52" opacity=".9"/></g>';
  o += '<g class="a-float" style="animation-delay:-1.7s"><use href="#k-murcielago" x="1635" y="138" width="68" height="44" opacity=".88"/></g>';
  o += '<g class="a-float" style="animation-delay:-2.9s"><use href="#k-murcielago" x="810" y="128" width="58" height="38" opacity=".82"/></g>';

  // ventanitas cálidas lejanas en las azoteas (FUERA de L y R)
  var wins = [[422, 540], [442, 540], [708, 505], [730, 505], [1012, 530], [1312, 498], [1334, 498], [1645, 515], [1668, 515]];
  var wSvg = '';
  wins.forEach(function (w) {
    wSvg += '<rect x="' + w[0] + '" y="' + w[1] + '" width="12" height="16" rx="3" fill="#ffcf70" opacity=".76"/>';
  });
  o += '<g>' + wSvg + '</g>';

  // guirnaldas de farolitos en las azoteas (fuera de L y R)
  o += '<g stroke="#423060" stroke-width="2.6" fill="none">' +
    '<path d="M418 478 Q604 542 790 472"/>' +
    '<path d="M1264 472 Q1495 544 1732 486"/>' +
    '</g>';
  var lanterns = [
    [485, 496, 26], [575, 510, 28], [670, 508, 28], [745, 490, 24],
    [1315, 492, 26], [1415, 512, 28], [1518, 518, 30], [1625, 508, 28], [1696, 494, 24]
  ];
  lanterns.forEach(function (ln, idx) {
    var lx = ln[0], ly = ln[1], lw = ln[2], lh = lw * 1.375;
    o += '<circle cx="' + lx + '" cy="' + (ly + lh * .55) + '" r="' + (lw * 1.35) + '" fill="url(#s10a-warm)" opacity=".48"/>' +
      '<g class="a-sway" style="animation-delay:-' + f(idx * .55) + 's"><use href="#k-farolito" x="' + f(lx - lw / 2) + '" y="' + ly + '" width="' + lw + '" height="' + f(lh) + '"/></g>';
  });

  /* =========================== AZOTEAS Y JARDÍN EN PRIMER PLANO =========================== */
  // Azotea izquierda con tejas suaves (bajo Nightwing, y~664) y terraza/cornisa derecha (bajo Starfire, y~664)
  // Sin k-gouache-lite en el suelo oscuro para evitar manchas moteadas sobre el azul-violeta nocturno
  var roofs = '';
  // edificio/azotea izquierda con frente en perspectiva hacia el callejón central
  roofs += '<path d="M-30 676 L882 652 L916 742 L916 830 L-30 830Z" fill="#231940" stroke="#150f29" stroke-width="3"/>';
  roofs += '<path d="M-30 676 L882 652 L882 674 L-30 698Z" fill="#3b2c66"/>';
  roofs += '<path d="M90 704 L850 682 M140 730 L880 710" stroke="#1b1334" stroke-width="2.5" opacity=".7"/>';
  // terraza/azotea derecha (arriba de R:[1380,660,1940,925], bajando suave al fondo)
  roofs += '<path d="M1112 656 L1428 666 L1445 745 L1094 745Z" fill="#231940" stroke="#150f29" stroke-width="3"/>';
  roofs += '<path d="M1112 656 L1428 666 L1424 686 L1108 676Z" fill="#3b2c66"/>';
  // jardín / sendero nocturno continuo abajo (suave y calmo para calabazas a la izq. y texto R a la der.)
  roofs += '<path d="M-30 785 C280 758 640 770 1000 778 C1360 784 1700 755 2030 760 L2030 1030 L-30 1030Z" fill="url(#s10a-roof1)"/>';
  roofs += '<path d="M-30 926 C420 914 1020 922 2030 916 L2030 1030 L-30 1030Z" fill="#120e24"/>';
  o += '<g>' + roofs + '</g>';

  /* =========================== CALABAZAS ENCENDIDAS =========================== */
  var props = '';
  props += '<use href="#k-calabaza" x="145" y="792" width="118" height="103"/>';
  props += '<g transform="translate(145 792) scale(.7375)"><path d="M54 68 L68 54 L76 70Z M92 70 L100 54 L114 68Z M54 94 L66 102 L74 94 L82 102 L90 94 L98 102 L110 94 Q82 116 54 94Z" fill="#ffd98a" stroke="#8a4a1a" stroke-width="2"/></g>';

  props += '<use href="#k-calabaza" x="305" y="828" width="90" height="79"/>';
  props += '<g transform="translate(305 828) scale(.5625)"><path d="M58 70 L68 58 L76 72Z M92 72 L100 58 L110 70Z M60 96 Q80 112 100 96 Q80 104 60 96Z" fill="#ffd98a" stroke="#8a4a1a" stroke-width="2"/></g>';

  props += '<use href="#k-calabaza" x="795" y="822" width="104" height="91"/>';
  props += '<g transform="translate(795 822) scale(.65)"><path d="M56 70 L68 56 L77 70Z M91 70 L100 56 L112 70Z M58 96 Q80 114 102 96 Q80 106 58 96Z" fill="#ffd98a" stroke="#8a4a1a" stroke-width="2"/></g>';

  props += '<use href="#k-calabaza" x="1138" y="818" width="96" height="84"/>';
  props += '<g transform="translate(1138 818) scale(.6)"><path d="M56 70 L68 56 L78 72Z M90 72 L100 56 L112 70Z M60 96 Q80 112 100 96 Q80 104 60 96Z" fill="#ffd98a" stroke="#8a4a1a" stroke-width="2"/></g>';

  // ¡LA ICÓNICA CALABAZA CON LA CARA ASUSTADA DE ALEJANDRO!
  var pk = '<use href="#k-calabaza" x="0" y="0" width="160" height="140"/>' +
    '<path d="M44 40 C52 22 64 14 76 20 L82 6 L90 20 L102 8 L104 24 C116 24 124 32 124 42 C110 34 96 36 80 36 C66 36 54 38 44 40Z" fill="#1f1a1c" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<ellipse cx="60" cy="74" rx="15" ry="17" fill="#ffe7a0" stroke="#8a4a1a" stroke-width="2.4"/><ellipse cx="100" cy="74" rx="15" ry="17" fill="#ffe7a0" stroke="#8a4a1a" stroke-width="2.4"/>' +
    '<circle cx="62" cy="77" r="6.5" fill="#6b3410"/><circle cx="98" cy="77" r="6.5" fill="#6b3410"/><circle cx="60" cy="74" r="2.2" fill="#fff"/><circle cx="96" cy="74" r="2.2" fill="#fff"/>' +
    '<path d="M44 52 Q56 44 70 50 M90 50 Q104 44 116 52" fill="none" stroke="#6b3410" stroke-width="3.4" stroke-linecap="round"/>' +
    '<ellipse cx="80" cy="106" rx="9.5" ry="11.5" fill="#ffd98a" stroke="#8a4a1a" stroke-width="2.4"/>' +
    '<path d="M126 48 C132 58 134 64 128 68 C122 66 122 58 126 48Z" fill="#bfe4ff" stroke="#6f9fc4" stroke-width="1.6"/>' +
    '<path d="M36 94 l8 -3 M36 100 l8 -2 M124 94 l-8 -3 M124 100 l-8 -2" stroke="#e05a6a" stroke-width="2" stroke-linecap="round"/>';
  props += '<g transform="translate(538 732) scale(1.2)">' + pk + '</g>';
  o += '<g filter="url(#k-fig)">' + props + '</g>';

  // halos cálidos de las calabazas
  o += '<circle cx="634" cy="828" r="130" fill="url(#s10a-warm)" opacity=".5" class="a-glow"/>' +
    '<circle cx="204" cy="852" r="88" fill="url(#s10a-warm)" opacity=".42" class="a-glow" style="animation-delay:-1s"/>' +
    '<circle cx="847" cy="872" r="76" fill="url(#s10a-warm)" opacity=".38" class="a-glow" style="animation-delay:-1.8s"/>' +
    '<circle cx="1186" cy="864" r="72" fill="url(#s10a-warm)" opacity=".35" class="a-glow" style="animation-delay:-2.4s"/>';

  /* =========================== ESTELAS MÁGICAS CRUZANDO EL LOMO =========================== */
  // Curva vibrante de estrellas verde-esmeralda y lila de Starfire + relámpago azul de Nightwing (sin manos/caras en x 950-1050)
  var sfTrail = [[1078, 365], [1030, 326], [978, 314], [932, 328], [898, 354]];
  o += '<path d="' + sm(sfTrail) + '" fill="none" stroke="#5cf0a4" stroke-width="24" stroke-linecap="round" opacity=".16" filter="url(#k-soft)"/>';
  o += '<path d="' + sm(sfTrail) + '" fill="none" stroke="#e4d0ff" stroke-width="11" stroke-linecap="round" opacity=".24" filter="url(#k-soft)"/>';
  o += '<path d="' + sm(sfTrail) + '" fill="none" stroke="#bcffd8" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="4 14" opacity=".78"/>';
  sfTrail.forEach(function (pt, idx) {
    var R = 14 - idx * .9, isGreen = idx % 2 === 0;
    o += '<g class="a-twinkle" style="animation-delay:-' + f(idx * .35) + 's">' +
      '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + f(R * 2.3) + '" fill="url(#s10a-sf-' + (isGreen ? 'green' : 'lila') + ')"/>' +
      '<path d="' + starPoly(pt[0], pt[1], R, R * .44, idx * .5) + '" fill="' + (isGreen ? '#a8ffd0' : '#ebd9ff') + '" stroke="' + (isGreen ? '#229c5e' : '#7c56b8') + '" stroke-width="1.3" stroke-linejoin="round"/>' +
      '</g>';
  });

  // Destellos azul eléctrico desde el palo de escrima hacia el lomo
  o += '<path d="M895 362 C936 376 972 396 1018 394 C1048 392 1066 382 1084 374" fill="none" stroke="#5eb4ff" stroke-width="14" stroke-linecap="round" opacity=".15" filter="url(#k-soft)"/>';
  o += '<path d="M902 365 L924 358 L938 372 L960 364" fill="none" stroke="#bfe6ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>';

  /* =========================== ALEJANDRO COMO NIGHTWING (IZQUIERDA) =========================== */
  // Marco local: pie delantero apoya justo en la azotea izquierda (y ~ 668!)
  var nw = '';
  // pierna izquierda (atrás, impulsándose desde la azotea)
  nw += P(tube([[86, 360], [28, 434], [-18, 496]], 54, 40), 'url(#s10a-suit-nw)');
  nw += P('M-16 478 L-34 518 C-46 532 -34 546 -14 544 L12 526 L6 484Z', '#14151e');
  nw += '<path d="M-22 502 L8 502 M-26 514 L10 514" stroke="' + NW_BLUE + '" stroke-width="3.5" stroke-linecap="round"/>';
  // brazo izquierdo (lejano, extendido hacia adelante-arriba): raya azul + RELOJ PLATEADO + palo de escrima
  nw += P(tube([[156, 224], [218, 198], [274, 152]], 34, 26), 'url(#s10a-suit-nw)');
  nw += '<path d="M164 214 C202 198 238 178 266 154" fill="none" stroke="' + NW_BLUE + '" stroke-width="6.5" stroke-linecap="round"/>';
  nw += '<path d="M166 213 C202 198 238 178 264 155" fill="none" stroke="' + NW_BLUE_L + '" stroke-width="2" stroke-linecap="round" opacity=".8"/>';
  nw += '<path d="M254 156 Q262 166 274 162" fill="none" stroke="#8f949b" stroke-width="6.5" stroke-linecap="round"/>' +
    '<circle cx="264" cy="162" r="6.5" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="264" cy="162" r="4" fill="#f4f6f9"/>';
  nw += '<path d="M248 186 L310 92" stroke="#222633" stroke-width="11" stroke-linecap="round"/>' +
    '<path d="M280 138 L310 92" stroke="' + NW_BLUE_L + '" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M286 128 L310 92" stroke="#dff3ff" stroke-width="2.5" stroke-linecap="round"/>';
  nw += hand(280, 144, -46, ALE, 1.15, false);

  // pierna derecha (adelante, aterrizando firme sobre la cornisa de la azotea!)
  nw += P(tube([[128, 360], [164, 444], [148, 534]], 56, 42), 'url(#s10a-suit-nw)');
  nw += '<path d="M142 380 C158 424 166 462 154 510" fill="none" stroke="#3c425c" stroke-width="3.5" stroke-linecap="round" opacity=".6"/>';
  nw += P('M124 522 L172 522 C188 532 192 548 178 556 L124 556 C116 552 116 532 124 522Z', '#14151e');
  nw += '<path d="M126 534 L172 534" stroke="' + NW_BLUE + '" stroke-width="3.5" stroke-linecap="round"/>';

  // torso Nightwing
  nw += P('M108 172 L132 172 L134 214 Q120 222 106 214Z', ALE.skin);
  nw += P('M84 204 C106 194 140 194 162 204 C178 214 182 246 172 288 C162 326 156 356 152 376 C126 384 96 382 76 372 C70 338 66 300 66 260 C66 230 72 212 84 204Z', 'url(#s10a-suit-nw)');
  nw += '<path d="M68 228 C88 228 110 232 126 220 C138 232 158 228 176 226 C162 246 144 256 128 282 C114 256 90 248 68 228Z" fill="' + NW_BLUE + '" stroke="#17408f" stroke-width="2" stroke-linejoin="round"/>';
  nw += '<path d="M84 235 C104 236 116 234 126 226 C136 234 148 236 164 233" fill="none" stroke="' + NW_BLUE_L + '" stroke-width="2.6" stroke-linecap="round"/>';
  nw += P('M98 200 Q120 220 144 200 L146 212 Q120 228 96 212Z', '#222434');
  nw += P('M74 342 Q114 352 154 342 L152 356 Q114 366 76 356Z', '#1b1d28') +
    '<rect x="108" y="343" width="16" height="12" rx="3" fill="' + NW_BLUE + '" stroke="' + INK + '" stroke-width="1.6"/>';

  // cabeza Alejandro + antifaz negro de Nightwing
  nw += '<use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>';
  nw += '<path fill-rule="evenodd" d="M78 125 C90 112 114 114 134 121 C148 114 170 113 184 122 C188 134 182 151 167 154 C153 156 143 148 135 140 C124 149 112 156 96 155 C82 153 74 139 78 125Z M110 120 C98 120 94 130 95 138 C96 147 104 152 112 151 C122 150 127 143 126 135 C125 126 120 120 110 120Z M156 121 C148 121 144 128 145 136 C146 144 151 149 157 148 C164 147 167 141 166 134 C165 126 161 121 156 121Z" fill="#141621" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M80 126 C68 120 56 120 44 124 C56 128 66 132 78 136Z" fill="#141621" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';

  // brazo derecho (cercano) bien visible hacia atrás-abajo con MANILLA NEGRA + segundo palo de escrima
  nw += P(tube([[82, 226], [42, 286], [28, 336]], 36, 28), 'url(#s10a-suit-nw)');
  nw += '<path d="M78 228 C48 272 40 296 30 330" fill="none" stroke="' + NW_BLUE + '" stroke-width="6.5" stroke-linecap="round"/>';
  nw += '<path d="M78 228 C50 272 42 296 32 328" fill="none" stroke="' + NW_BLUE_L + '" stroke-width="2" stroke-linecap="round" opacity=".8"/>';
  nw += '<path d="M18 326 Q28 334 40 330" fill="none" stroke="#181416" stroke-width="7.5" stroke-linecap="round"/>' +
    '<path d="M21 327 Q28 333 37 330" fill="none" stroke="#5b5257" stroke-width="1.8" stroke-linecap="round"/>';
  nw += '<path d="M36 334 L-44 388" stroke="#222633" stroke-width="11" stroke-linecap="round"/>' +
    '<path d="M-8 364 L-44 388" stroke="' + NW_BLUE_L + '" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M-16 369 L-44 388" stroke="#dff3ff" stroke-width="2.5" stroke-linecap="round"/>';
  nw += hand(26, 344, 146, ALE, 1.15, false);

  nw += '<path d="M162 204 C178 214 182 246 172 288" fill="none" stroke="#ffeec2" stroke-width="3.2" stroke-linecap="round" opacity=".45"/>';

  // sombra sutil bajo su bota delantera en la azotea + transform a y=288 para que pise justo en y~665!
  o += '<ellipse cx="798" cy="665" rx="46" ry="11" fill="#120c24" opacity=".45"/>';
  o += '<circle cx="905" cy="350" r="78" fill="url(#s10a-nw)" class="a-glow"/>';
  o += '<circle cx="662" cy="552" r="66" fill="url(#s10a-nw)" class="a-glow" style="animation-delay:-1.4s"/>';
  o += '<g transform="translate(694 288) scale(.68)" filter="url(#k-fig)">' + nw + '</g>';
  o += '<g class="a-twinkle"><path d="M895 336 L911 326 L903 344 L921 342 L905 356" fill="none" stroke="#b8e4ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>';
  o += '<g class="a-twinkle" style="animation-delay:-1.2s"><path d="M656 544 L674 538 L664 554 L680 558 L662 566" fill="none" stroke="#b8e4ff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>';

  /* =========================== MAR DE MIEL COMO STARFIRE (DERECHA) =========================== */
  var sf = '';
  // melena larga negro azabache suelta al viento en ondas fluidas + reflejo violeta-estelar lunar
  sf += '<g transform="translate(30 14) rotate(-20 120 120)">' +
    '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>' +
    '<path d="M168 130 C184 196 180 272 184 352 M140 160 C150 226 146 296 150 374" fill="none" stroke="#9b7ce6" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>' +
    '<path d="M174 170 C186 226 182 284 186 338" fill="none" stroke="#e4d0ff" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>' +
    '</g>';

  // brazo IZQUIERDO (lejano respecto al espectador mirando a la izq.) con guante plateado, MOÑA NEGRA, ANILLO FLORAL y UÑAS BURDEOS
  sf += P(tube([[82, 224], [24, 240], [-36, 220]], 26, 22), MAR.sh);
  sf += P(tube([[24, 240], [-36, 220]], 25, 22), SILVER.sh);
  sf += '<path d="M-24 214 Q-20 225 -25 233" fill="none" stroke="#1a1618" stroke-width="6.5" stroke-linecap="round"/>';
  sf += fingerlessHand(-46, 217, 192, 1.15, true, true);

  // piernas gráciles: medias lila + botas oscuras (flotando justo sobre la azotea derecha)
  sf += P(tube([[102, 396], [136, 464], [190, 520]], 42, 34), LILA_D);
  sf += boot(198, 526, -34, .82);
  sf += P(tube([[138, 398], [150, 478], [134, 558]], 44, 36), LILA);
  sf += '<path d="M144 416 C148 456 146 498 136 544" fill="none" stroke="' + LILA_L + '" stroke-width="5" opacity=".45" stroke-linecap="round"/>';
  sf += boot(132, 564, 14, .85);

  // falda plisada lila + cintura plateada
  sf += P('M72 340 C98 348 142 348 168 340 C190 368 208 394 212 420 C166 436 106 436 56 418 C58 392 64 366 72 340Z', LILA);
  sf += '<path d="M90 346 L76 422 M112 348 L108 430 M134 348 L142 430 M154 344 L176 426 M170 358 L198 420" stroke="' + LILA_D + '" stroke-width="2.4" stroke-linecap="round"/>';
  sf += '<path d="M72 340 C98 348 142 348 168 340" fill="none" stroke="' + SILVER.skin + '" stroke-width="6.5" stroke-linecap="round"/>';

  // cintura + top corto lila con cuello plateado
  sf += P('M108 174 L132 174 L133 216 Q120 223 107 216Z', MAR.skin);
  sf += P('M84 302 C104 308 136 308 158 302 L166 340 C140 348 100 348 74 340Z', MAR.skin);
  sf += P('M84 214 L100 210 C108 222 132 222 140 210 L156 214 C166 234 166 266 160 304 C138 312 102 312 80 304 C76 268 76 236 84 214Z', LILA);
  sf += '<path d="M84 232 C82 260 82 284 84 302" fill="none" stroke="' + LILA_L + '" stroke-width="7" opacity=".45" stroke-linecap="round"/>';
  sf += '<path d="M150 232 C156 258 158 282 154 302" fill="none" stroke="' + LILA_D + '" stroke-width="9" opacity=".55" stroke-linecap="round"/>';
  sf += P('M96 206 C108 224 132 224 144 206 L154 214 C140 240 100 240 86 214Z', SILVER.skin);
  sf += '<circle cx="120" cy="227" r="5" fill="#4ce896" stroke="' + INK + '" stroke-width="1.6"/>';

  // cabeza Opción A fiel mirando a la izquierda
  sf += '<use href="#k-mar-head-34i-sonrisa" x="0" y="0" width="240" height="280"/>';

  // brazo DERECHO (cercano) con guante plateado, PULSERA MORADA en muñeca DERECHA y UÑAS BURDEOS
  sf += P(tube([[154, 226], [198, 198], [218, 134]], 28, 23), MAR.skin);
  sf += P(tube([[192, 202], [218, 134]], 27, 23), SILVER.skin);
  sf += '<path d="M204 146 Q216 150 226 144" fill="none" stroke="#5c3590" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M204 146 Q216 150 226 144" fill="none" stroke="#a67be8" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2.8 2.2"/>';
  sf += fingerlessHand(222, 122, -72, 1.18, false, false);

  sf += '<path d="M156 214 C166 234 166 266 160 304" fill="none" stroke="#fff2cf" stroke-width="3" stroke-linecap="round" opacity=".5"/>';

  // sombra proyectada de Starfire flotando sobre la azotea derecha + halos verde-esmeralda y lila
  o += '<ellipse cx="1220" cy="666" rx="52" ry="12" fill="#120c24" opacity=".4"/>';
  o += '<circle cx="1258" cy="316" r="78" fill="url(#s10a-sf-green)" opacity=".75" class="a-glow"/>';
  o += '<circle cx="1078" cy="382" r="46" fill="url(#s10a-sf-lila)" opacity=".55" class="a-glow" style="animation-delay:-1.6s"/>';
  o += '<g transform="translate(1110 246) scale(.66)" filter="url(#k-fig)">' + sf + '</g>';

  // estela extra de estrellas verde-esmeralda y lila brotando de su mano derecha alzada
  var burst = [[1264, 312], [1232, 258], [1186, 214], [1132, 190]];
  burst.forEach(function (pt, idx) {
    var R = 15 - idx * 1.4, gr = idx % 2 === 0;
    o += '<g class="a-twinkle" style="animation-delay:-' + f(idx * .4 + .3) + 's">' +
      '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + f(R * 2.2) + '" fill="url(#s10a-sf-' + (gr ? 'green' : 'lila') + ')"/>' +
      '<path d="' + starPoly(pt[0], pt[1], R, R * .44, idx * .6) + '" fill="' + (gr ? '#a8ffd0' : '#f1e4ff') + '" stroke="' + (gr ? '#229c5e' : '#7b54b8') + '" stroke-width="1.3" stroke-linejoin="round"/>' +
      '</g>';
  });

  /* =========================== CHISPA CON ANTIFAZ DIMINUTO =========================== */
  o += '<g class="a-float" style="animation-delay:-.7s">' +
    '<use href="#k-chispa-viva" x="1062" y="168" width="74" height="74"/>' +
    '<path d="M1085 204 Q1099 199 1113 204 Q1106 211 1099 207 Q1092 211 1085 204Z" fill="#231c2e" opacity=".82"/>' +
    '</g>';

  /* =========================== ETALONAJE Y ZONAS CALMAS =========================== */
  o += '<rect x="0" y="0" width="760" height="520" fill="url(#s10a-darkL)" pointer-events="none"/>';
  o += '<rect x="1220" y="560" width="780" height="440" fill="url(#s10a-darkR)" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" fill="url(#s10a-grade)" style="mix-blend-mode:multiply" opacity=".28" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p10a-nightwing'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
