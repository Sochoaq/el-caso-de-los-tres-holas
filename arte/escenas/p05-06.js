// p05-06 · "Valentina" y el primer plan (Acto I, noche) — ILUSTRADOR 2
// Izquierda: el cuarto de Alejandro; Chispa le susurra "Valentina" al oído (letras-luciérnaga).
// Derecha: bajo una luna creciente enorme, un murciélago cartero con gorrita le entrega la invitación a Mar.
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var MAR = { skin: '#dfba9d', sh: '#c9a082', sh2: '#a87c60' };
  function f(n) { return Math.round(n * 10) / 10; }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra === undefined ? OL : extra) + '/>'; }
  function seg(p, i) {
    var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    return ' C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
  }
  function sm(p) { var d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]); for (var i = 0; i < p.length - 1; i++) d += seg(p, i); return d; }
  function smTail(p) { var d = ''; for (var i = 0; i < p.length - 1; i++) d += seg(p, i); return d; }
  function smC(p) { var q = [p[p.length - 1]].concat(p, [p[0], p[1]]), d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]); for (var i = 1; i < q.length - 2; i++) d += seg(q, i); return d + 'Z'; }
  // miembro de grosor variable a lo largo de una polilínea suave (brazos, piernas, mangas)
  function tube(p, w0, w1) {
    var n = p.length, L = [], R = [], T = [];
    for (var i = 0; i < n; i++) {
      var a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
      tx /= l; ty /= l; T.push([tx, ty]);
      var w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
      L.push([p[i][0] - ty * w, p[i][1] + tx * w]); R.push([p[i][0] + ty * w, p[i][1] - tx * w]);
    }
    var k1 = w1 * .55, k0 = w0 * .55, te = T[n - 1], t0 = T[0], le = L[n - 1], re = R[n - 1];
    var Rr = R.slice().reverse();
    return sm(L) + ' C' + f(le[0] + te[0] * k1) + ' ' + f(le[1] + te[1] * k1) + ' ' + f(re[0] + te[0] * k1) + ' ' + f(re[1] + te[1] * k1) + ' ' + f(re[0]) + ' ' + f(re[1]) +
      smTail(Rr) + ' C' + f(R[0][0] - t0[0] * k0) + ' ' + f(R[0][1] - t0[1] * k0) + ' ' + f(L[0][0] - t0[0] * k0) + ' ' + f(L[0][1] - t0[1] * k0) + ' ' + f(L[0][0]) + ' ' + f(L[0][1]) + 'Z';
  }
  // mano-manopla (dedos hacia +x, pulgar arriba; flip → pulgar abajo)
  function hand(x, y, ang, C, s, flip, nails) {
    var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ' ' + (flip ? -s : s) + ')">' +
      P('M-9 -9 C2 -12 15 -9 17 -2 C19 6 13 10 2 10 C-6 10 -11 4 -9 -9Z', C.skin) +
      P('M1 -10 C5 -18 13 -17 12 -9', C.skin, OLt) +
      '<path d="M6 1.5 l9 0 M5 5.5 l8 .6" stroke="' + C.sh2 + '" stroke-width="1.5" stroke-linecap="round"/>';
    if (nails) o += '<ellipse cx="16.4" cy="-1" rx="1.4" ry="1.8" fill="#7a1f2e"/><ellipse cx="14.6" cy="4.6" rx="1.4" ry="1.7" fill="#7a1f2e"/><ellipse cx="11.4" cy="8.6" rx="1.3" ry="1.5" fill="#7a1f2e"/>';
    return o + '</g>';
  }
  var seed = 5061;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* ---------------- defs propios ---------------- */
  var defs = '<defs>' +
    '<linearGradient id="s0506-wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d1a3a"/><stop offset=".6" stop-color="#2a2452"/><stop offset="1" stop-color="#352b5c"/></linearGradient>' +
    '<linearGradient id="s0506-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121633"/><stop offset=".55" stop-color="#262650"/><stop offset="1" stop-color="#4a3a6e"/></linearGradient>' +
    '<radialGradient id="s0506-moonhalo"><stop offset="0" stop-color="#fff3c4" stop-opacity=".42"/><stop offset=".35" stop-color="#e8d9a8" stop-opacity=".22"/><stop offset=".7" stop-color="#8a7bc4" stop-opacity=".08"/><stop offset="1" stop-color="#8a7bc4" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0506-moon" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#fffbe6"/><stop offset=".7" stop-color="#fff3c4"/><stop offset="1" stop-color="#f1dc96"/></radialGradient>' +
    '<radialGradient id="s0506-warm"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset=".45" stop-color="#f5b841" stop-opacity=".55"/><stop offset="1" stop-color="#d9962b" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0506-room" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffd98a"/><stop offset=".6" stop-color="#f0a94a"/><stop offset="1" stop-color="#b86a3a"/></radialGradient>' +
    '<radialGradient id="s0506-phone"><stop offset="0" stop-color="#e6f4ff" stop-opacity=".9"/><stop offset=".4" stop-color="#9fd0ff" stop-opacity=".35"/><stop offset="1" stop-color="#9fd0ff" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0506-bug"><stop offset="0" stop-color="#fff7c2" stop-opacity="1"/><stop offset=".3" stop-color="#ffd560" stop-opacity=".7"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s0506-beam" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd6ff" stop-opacity=".2"/><stop offset="1" stop-color="#cfd6ff" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="s0506-grade" cx=".62" cy=".42" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#d9d2f0"/><stop offset="1" stop-color="#7d6fae"/></radialGradient>' +
    '<linearGradient id="s0506-blanket" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f5a8f"/><stop offset="1" stop-color="#2a3b66"/></linearGradient>' +
    '<linearGradient id="s0506-facade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3060"/><stop offset=".5" stop-color="#43386a"/><stop offset="1" stop-color="#2e2850"/></linearGradient>' +
    '<clipPath id="s0506-herclip"><path d="M1300 380 L1800 380 L1800 772 L1300 772Z"/></clipPath>' +
    '<clipPath id="s0506-winclip"><path d="M1490 770 L1490 560 C1490 490 1550 455 1630 455 C1710 455 1770 490 1770 560 L1770 770Z"/></clipPath>' +
    '<linearGradient id="s0506-colfade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#141029" stop-opacity=".32"/><stop offset=".8" stop-color="#141029" stop-opacity=".25"/><stop offset="1" stop-color="#141029" stop-opacity="0"/></linearGradient>' +
    '</defs>';

  /* ---------------- 1. FONDOS ---------------- */
  var o = defs;
  // cielo (derecha) + pared del cuarto (izquierda)
  o += '<g filter="url(#k-gouache)">' +
    '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s0506-sky)"/>' +
    '<circle cx="1100" cy="490" r="430" fill="url(#s0506-moonhalo)"/>' +
    // colinas/ciudad lejana sin contorno
    '<path d="M960 700 C1040 680 1100 690 1160 672 C1230 652 1290 668 1360 660 C1440 650 1520 670 1600 662 C1700 652 1800 676 2030 660 L2030 1030 L960 1030Z" fill="#3b3466" opacity=".9"/>' +
    '</g>';
  // estrellas (fuera del grupo filtrado, parpadean)
  var st = '';
  for (var i = 0; i < 46; i++) {
    var sx = 1010 + rnd() * 1000, sy = 20 + rnd() * 600, r = .9 + rnd() * 2.2;
    if (Math.hypot(sx - 1210, sy - 500) < 240) continue;
    var inZone = sx > 1360 && sy < 350;
    st += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(inZone ? r * .7 : r) + '" fill="#fff3c4" opacity="' + f(inZone ? .35 : .55 + rnd() * .4) + '" class="a-twinkle" style="animation-delay:-' + f(rnd() * 3) + 's"/>';
  }
  o += '<g>' + st + '</g>';
  o += '<g filter="url(#k-glow)"><use href="#k-estrella" x="1050" y="110" width="44" height="44" class="a-twinkle"/><use href="#k-estrella" x="1305" y="690" width="30" height="30" class="a-twinkle" style="animation-delay:-1.2s"/><use href="#k-destello" x="1340" y="170" width="30" height="30" class="a-twinkle" style="animation-delay:-2s"/></g>';
  // nubes de noche a la deriva (bajas, sin tapar la zona de texto)
  o += '<g class="a-drift" style="animation-delay:-18s"><use href="#k-nube-noche" x="1560" y="372" width="230" height="106" opacity=".35"/></g>';

  // LUNA creciente enorme
  o += '<g>' +
    '<circle cx="1205" cy="495" r="178" fill="#2c2a55" opacity=".55"/><circle cx="1090" cy="490" r="240" fill="url(#s0506-moonhalo)" class="a-glow"/>' +
    '<path d="M1243 332 A175 175 0 1 0 1337 622 A150 150 0 1 1 1243 332Z" fill="url(#s0506-moon)" stroke="#e8d28c" stroke-width="2.5" filter="url(#k-gouache-lite)"/>' +
    '<g fill="#efdfa6" opacity=".7"><circle cx="1135" cy="540" r="16"/><circle cx="1165" cy="610" r="9"/><circle cx="1110" cy="470" r="10"/><circle cx="1195" cy="655" r="6"/></g>' +
    '</g>';
  // nubecita fina cruzando la luna (sin contorno, muy suave)
  o += '<g class="a-drift" style="animation-delay:-6s"><path d="M1010 600 C1060 584 1120 590 1160 600 C1200 590 1260 588 1300 604 C1250 612 1080 614 1010 600Z" fill="#6c5f9c" opacity=".55" filter="url(#k-soft)"/></g>';

  // ciudad: tejados del plano medio (silueta con ventanas cálidas)
  var roofs = 'M960 1030 L960 760 L1010 760 L1010 720 L1060 690 L1110 720 L1110 770 L1150 770 L1150 735 L1200 700 L1250 735 L1250 790 L1290 790 L1290 745 L1330 745 L1330 720 L1345 720 L1345 745 L1400 745 L1400 1030Z';
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="' + roofs + '" fill="#2b2448"/>' +
    '<path d="M1060 690 L1010 720 L1010 730 L1060 700 L1110 730 L1110 720Z M1200 700 L1150 735 L1150 744 L1200 710 L1250 744 L1250 735Z" fill="#4c3d6e"/>' +
    '<path d="M960 850 C1060 830 1180 845 1280 836 C1340 832 1380 840 1410 846 L1410 1030 L960 1030Z" fill="#221c3c"/>' +
    '<path d="M1222 712 L1222 676 L1242 676 L1242 726Z" fill="#2b2448"/>' +
    '</g>';
  // humito de la chimenea y gatito negro en el tejado (ojitos de luz)
  o += '<path d="M1232 668 C1222 650 1244 640 1234 622 C1226 606 1246 596 1240 580" fill="none" stroke="#8a7bc4" stroke-width="6" stroke-linecap="round" opacity=".25" filter="url(#k-soft)"/>';
  o += '<g><path d="M1092 694 C1086 680 1088 666 1096 660 L1094 648 L1102 656 C1106 655 1110 655 1114 656 L1121 648 L1120 661 C1127 668 1128 682 1122 694 C1132 698 1140 690 1142 680" fill="#17132a" stroke="#17132a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<circle cx="1103" cy="667" r="2.2" fill="#f5c64a"/><circle cx="1113" cy="667" r="2.2" fill="#f5c64a"/></g>';
  // ventanitas de la ciudad
  o += '<g filter="url(#k-glow)" fill="#f5c46a">' +
    '<rect x="1030" y="745" width="14" height="18" rx="2" opacity=".85"/><rect x="1078" y="780" width="12" height="16" rx="2" opacity=".6"/>' +
    '<rect x="1168" y="760" width="14" height="18" rx="2" opacity=".8"/><rect x="1215" y="800" width="12" height="15" rx="2" opacity=".55"/>' +
    '<rect x="1300" y="770" width="12" height="16" rx="2" opacity=".7"/><rect x="1360" y="790" width="12" height="16" rx="2" opacity=".5"/></g>';

  // tejado cercano (abajo, entre la luna y la casa) y farol de calle
  o += '<g filter="url(#k-gouache-lite)"><path d="M1000 1030 L1000 900 L1120 860 L1260 900 L1260 1030Z" fill="#1d1832"/><path d="M1000 900 L1120 860 L1260 900" fill="none" stroke="#3e3266" stroke-width="5"/></g>';
  o += '<g filter="url(#k-fig)"><path d="M1352 1000 L1352 790" stroke="#2a2340" stroke-width="7"/><path d="M1352 800 C1338 790 1330 790 1326 800" fill="none" stroke="#2a2340" stroke-width="4"/>' +
    '<path d="M1336 752 L1368 752 L1374 790 L1330 790Z" fill="#f7d27a" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M1332 752 L1352 736 L1372 752Z" fill="#2a2340" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/></g>';
  o += '<circle cx="1352" cy="772" r="70" fill="url(#s0506-warm)" opacity=".7" class="a-glow"/>';

  /* ---------------- 2. LA CASA DE MAR (derecha) ---------------- */
  var house = '';
  house += '<rect x="1405" y="430" width="640" height="620" fill="url(#s0506-facade)"/>';
  // tejas del alero
  house += '<path d="M1380 445 L2040 400 L2040 368 L1386 412Z" fill="#3a2440" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  var tl = ''; for (var x = 1400; x < 2040; x += 34) { var yy = 412 - (x - 1386) * .069; tl += '<path d="M' + x + ' ' + f(yy + 2) + ' q17 16 34 -2" fill="none" stroke="#5a3a5e" stroke-width="2.4"/>'; }
  house += tl;
  // ladrillos insinuados en la fachada
  var br = '';
  for (var j = 0; j < 16; j++) { var bx = 1420 + rnd() * 600, by = 470 + rnd() * 500; if (bx > 1460 && bx < 1810 && by < 850) continue; br += '<rect x="' + f(bx) + '" y="' + f(by) + '" width="' + f(30 + rnd() * 16) + '" height="12" rx="3" fill="#56487e" opacity=".5"/>'; }
  house += br;
  // ventana: interior cálido
  house += '<path d="M1490 770 L1490 560 C1490 490 1550 455 1630 455 C1710 455 1770 490 1770 560 L1770 770Z" fill="url(#s0506-room)"/>';
  house += '<g clip-path="url(#s0506-winclip)">' +
    // lámpara y estante dentro
    '<circle cx="1715" cy="560" r="120" fill="url(#s0506-warm)"/>' +
    '<path d="M1700 520 L1730 520 L1740 548 L1690 548Z" fill="#f7e1a8" stroke="#a5673a" stroke-width="2"/>' +
    '<path d="M1500 610 L1560 610" stroke="#8c5a3c" stroke-width="5"/><circle cx="1520" cy="596" r="12" fill="#7bb661" stroke="#3a6b35" stroke-width="2"/><rect x="1512" y="598" width="16" height="12" fill="#d97b43"/>' +
    // guirnalda de lucecitas
    '<path d="M1490 500 Q1630 560 1770 500" fill="none" stroke="#6b4226" stroke-width="1.6" opacity=".7"/>' +
    '</g>';
  house += '<g filter="url(#k-glow)" fill="#fff1b0">' + [1510, 1545, 1580, 1615, 1650, 1685, 1720, 1752].map(function (x, i) { var yy = 500 + 60 * Math.sin(Math.PI * (x - 1490) / 280) * .95; return '<circle cx="' + x + '" cy="' + f(yy + 4) + '" r="4.5"/>'; }).join('') + '</g>';
  // cortinas lila recogidas
  house += P('M1494 560 C1494 500 1540 466 1590 460 C1570 520 1560 600 1548 660 C1540 700 1530 740 1508 768 L1494 768Z', '#9b84d0') +
    P('M1766 560 C1766 500 1720 466 1670 460 C1690 520 1700 600 1712 660 C1720 700 1730 740 1752 768 L1766 768Z', '#9b84d0') +
    '<path d="M1520 520 C1530 600 1528 680 1512 760 M1740 520 C1730 600 1732 680 1748 760" fill="none" stroke="#7b66b4" stroke-width="2.4"/>';
  // marco de madera
  house += '<path d="M1490 770 L1490 560 C1490 490 1550 455 1630 455 C1710 455 1770 490 1770 560 L1770 770" fill="none" stroke="#8c5a3c" stroke-width="16" stroke-linejoin="round"/>' +
    '<path d="M1490 770 L1490 560 C1490 490 1550 455 1630 455 C1710 455 1770 490 1770 560 L1770 770" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M1474 770 C1474 486 1544 440 1630 440 C1716 440 1786 486 1786 770" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  o += '<g filter="url(#k-gouache-lite)">' + house + '</g>';
  // luz cálida que sale de la ventana
  o += '<circle cx="1630" cy="610" r="260" fill="url(#s0506-warm)" opacity=".35" style="mix-blend-mode:screen"/>';

  /* ---------------- 3. MAR asomada (34i, sospecha) ---------------- */
  var mar = '';
  // marco local: cabeza en (0,0) tamaño 240x280, cuello (120,192)
  mar += '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>';
  // brazo lejano (su DERECHO, pulsera morada) → codo en el alféizar, la mano toma el sobre
  mar += P(tube([[84, 234], [44, 268], [30, 292]], 30, 27), MAR.sh);
  mar += P(tube([[30, 294], [-4, 276], [-30, 252]], 27, 21), MAR.sh);
  mar += '<path d="M-10 290 Q-22 276 -16 260" fill="none" stroke="#5c3590" stroke-width="7" stroke-linecap="round"/><path d="M-10 290 Q-22 276 -16 260" fill="none" stroke="#9b72d4" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>';
  // cuello
  mar += P('M110 174 L130 174 L131 216 Q120 223 109 216Z', MAR.skin) + P('M110.5 175 L129.5 175 L130 196 Q120 203 110 196Z', MAR.sh, ' opacity=".85"');
  // corpiño del vestido negro sin mangas, inclinado hacia la ventana
  var bod = 'M84 216 L100 212 C106 226 112 233 120 233 C128 232 133 225 138 212 L154 216 C162 232 166 252 164 276 C162 310 160 350 162 400 C160 440 158 470 156 500 L74 500 C74 460 72 420 70 390 C68 340 70 300 76 270 C76 248 78 228 84 216Z';
  mar += P(bod, 'url(#k-dress-mar)');
  mar += '<path d="M108 218 Q120 240 132 218" fill="none" stroke="#e3b23c" stroke-width="1.4"/><circle cx="120" cy="230" r="2.2" fill="#f3cf6a" stroke="#a57a1c" stroke-width=".8"/>';
  mar += '<path d="M146 240 C152 300 150 380 150 470" fill="none" stroke="#0c080b" stroke-width="10" opacity=".35" stroke-linecap="round"/>';
  // cabeza
  mar += '<use href="#k-mar-head-34i-sospecha" x="0" y="0" width="240" height="280"/>';
  // brazo cercano (su IZQUIERDO, moña negra + anillo de flor): codo en el alféizar, mano bajo la mejilla
  // v3: KIT_ARM — codo en el alféizar, antebrazo hacia la cara, palma abierta sobre la mejilla (sin anillo: aún no son novios)
  mar += "<g class=\"k-arm\"><g fill=\"#5b3a2a\" stroke=\"#5b3a2a\" stroke-width=\"6\" stroke-linejoin=\"round\"><path d=\"M144.5 234 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z\"/><path d=\"M151.5 243.5 L192.6 271.8 A9.5 9.5 0 0 0 204 256.6 L165.3 225.1 A11.5 11.5 0 1 0 151.5 243.5Z\"/><path d=\"M206 258.9 L193.9 240.1 A10.1 10.1 0 0 0 177.3 251.4 L190.3 269.5 A9.5 9.5 0 1 0 206 258.9Z\"/><path d=\"M193.4 239.3 L165.5 203.7 A7 7 0 0 0 154 211.5 L176.8 250.6 A10.1 10.1 0 1 0 193.4 239.3Z\"/></g><g fill=\"#dfba9d\"><path d=\"M144.5 234 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z\"/><path d=\"M151.5 243.5 L192.6 271.8 A9.5 9.5 0 0 0 204 256.6 L165.3 225.1 A11.5 11.5 0 1 0 151.5 243.5Z\"/><path d=\"M206 258.9 L193.9 240.1 A10.1 10.1 0 0 0 177.3 251.4 L190.3 269.5 A9.5 9.5 0 1 0 206 258.9Z\"/><path d=\"M193.4 239.3 L165.5 203.7 A7 7 0 0 0 154 211.5 L176.8 250.6 A10.1 10.1 0 1 0 193.4 239.3Z\"/></g><path d=\"M163.5 247.5 L194.4 268.8\" stroke=\"#c9a082\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M197.3 252.2 L169 214.2\" stroke=\"#c9a082\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"154\" cy=\"229\" r=\"5\" fill=\"#eed0b8\" opacity=\".55\"/><path d=\"M193 260 Q197.3 263.2 194.2 258.8\" fill=\"none\" stroke=\"#a87c60\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(161.1 209.7) rotate(-134.2)\"><g transform=\"scale(1.104)\"><path d=\"M-1 11 C9 14 24 14 30 6 C34 -1 32 -11 23 -13 C13 -15 4 -13 -1 -10Z\" fill=\"#dfba9d\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M5 9 C6 21 16 25 20 17 C21 12 16 8 12 7\" fill=\"#dfba9d\" stroke=\"#5b3a2a\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 -2 L30 -3 M18 -7 L27 -9 M22 3 L31 3\" stroke=\"#a87c60\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"0\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/><ellipse cx=\"30\" cy=\"-5\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/><ellipse cx=\"28.5\" cy=\"-10\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/></g></g><g transform=\"translate(163.4 213) rotate(-124.2)\"><path d=\"M0 -9.5 Q3 0 0 9.5\" fill=\"none\" stroke=\"#1f1a1c\" stroke-width=\"4.6\" stroke-linecap=\"round\"/></g></g>";
  // mano derecha tomando la esquina del sobre
  mar += hand(-32, 246, 205, MAR, 1.15, true, true);
  var MARG = '<g clip-path="url(#s0506-herclip)"><g transform="translate(1526 502) scale(.86)" filter="url(#k-fig)">' + mar + '</g></g>';
  // alféizar y jardinera (por delante de ella)
  var sill = P('M1462 760 L1798 760 L1806 784 L1454 784Z', '#a8724a') +
    P('M1480 784 L1780 784 L1768 838 L1492 838Z', '#8c5a3c') +
    '<path d="M1500 800 L1760 800 M1504 818 L1756 818" stroke="#6e4430" stroke-width="2"/>';
  var SILL = '<g filter="url(#k-fig)">' + sill +
    '<use href="#k-flor-lila" x="1500" y="712" width="46" height="92"/><use href="#k-flor-blanca" x="1540" y="724" width="40" height="80"/>' +
    '<use href="#k-flor-lila" x="1690" y="716" width="44" height="88"/><use href="#k-flor-blanca" x="1730" y="728" width="38" height="76"/>' +
    '<path d="M1580 790 q20 -30 40 -6 q16 -28 38 -4" fill="#5c9442" stroke="' + INK + '" stroke-width="2"/>' +
    '</g>';
  // hiedra colgando
  o += '<g opacity=".9">' + P('M1460 790 C1450 840 1458 890 1446 950', 'none', ' stroke="#3a6b35" stroke-width="3" fill="none"') +
    [[1452, 820], [1457, 858], [1449, 900], [1446, 936]].map(function (p, i) { return '<ellipse cx="' + (p[0] + (i % 2 ? 10 : -10)) + '" cy="' + p[1] + '" rx="10" ry="6" fill="#4f8a3a" stroke="' + INK + '" stroke-width="1.6" transform="rotate(' + (i % 2 ? 30 : -30) + ' ' + p[0] + ' ' + p[1] + ')"/>'; }).join('') + '</g>';

  /* ---------------- 4. MURCIÉLAGO CARTERO ---------------- */
  var bat = '';
  // bolsa de cartero (detrás) con correa de cuero y hebilla dorada
  bat += '<path d="M84 64 L118 110" stroke="#8c5a3c" stroke-width="4.4" stroke-linecap="round"/>' +
    P('M102 96 L138 94 L140 124 L104 126Z', '#b8804e', ' stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"') +
    P('M102 96 L138 94 L139 109 Q121 114 103 109Z', '#c9935f', ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"') +
    '<rect x="117" y="106" width="7" height="6" rx="1.5" fill="#f5b841" stroke="' + INK + '" stroke-width="1.2"/>';
  bat += '<use href="#k-murcielago" x="0" y="0" width="200" height="130"/>';
  // destello suave de luna sobre las orejas y alas
  bat += '<path d="M75 30 L79 44 M125 30 L121 44 M20 38 C40 34 62 40 78 52 M180 38 C160 34 138 40 122 52" fill="none" stroke="#fff3c4" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>';
  // gorrita de cartero con emblema dorado
  bat += P('M84 44 C84 29 116 29 116 44Z', '#2f5fb0', ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"') +
    P('M112 42 C122 40 132 42 137 46 C128 49 118 48 112 46Z', '#1f3f7a', ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"') +
    '<path d="M85 41 L115 41" stroke="#e3b23c" stroke-width="2.6"/><circle cx="100" cy="35" r="2.8" fill="#f5b841" stroke="#8a5a1e" stroke-width=".9"/>';
  // sobre invitación Cueva de los Murciélagos con sello de lacre corazón
  bat += '<g transform="translate(148 94) rotate(-8)">' +
    P('M0 0 L68 0 L68 45 L0 45Z', '#fcf2de', ' stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"') +
    '<path d="M2 2 L34 26 L66 2" fill="#f5e6c8" stroke="#c5b28f" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M2 43 L25 22 M66 43 L43 22" fill="none" stroke="#d5c3a1" stroke-width="1.6"/>' +
    // diminuto emblema mudo de murciélago en la esquina del sobre (guiño a la cueva)
    '<path d="M9 36 C12 33 15 34 16 36 C17 34 20 33 23 36 C20 37 18 37 16 39 C14 37 12 37 9 36Z" fill="#7a689c" opacity=".75"/>' +
    '<path d="M44 35 l14 0 M48 39 l10 0" stroke="#b9a684" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>' +
    // sello de lacre rojo-miel con corazón en relieve
    '<circle cx="34" cy="24" r="9.5" fill="#b82c3e" stroke="#7a1b27" stroke-width="1.6"/>' +
    '<circle cx="34" cy="24" r="7.5" fill="none" stroke="#f5b841" stroke-width="1" opacity=".55"/>' +
    '<path d="M34 29 C29 24.5 24 23 25.5 18.5 C27 15 32 16 34 19.5 C36 16 41 15 42.5 18.5 C44 23 39 24.5 34 29Z" fill="#f05a6e" stroke="#7a1b27" stroke-width="1.1"/>' +
    '<circle cx="31" cy="18.5" r="1.4" fill="#ffd8de" opacity=".8"/>' +
    '</g>';
  bat += '<path d="M106 100 C126 104 142 104 152 100" fill="none" stroke="#4a3d6a" stroke-width="6" stroke-linecap="round"/>';
  var BAT = '<g transform="translate(1196 552) rotate(-4) scale(1.42)"><g filter="url(#k-fig)">' + bat + '</g></g>';
  // destellos de "entregado"
  BAT += '<g filter="url(#k-glow)"><use href="#k-destello" x="1500" y="664" width="26" height="26" class="a-twinkle"/><use href="#k-destello" x="1388" y="760" width="18" height="18" class="a-twinkle" style="animation-delay:-1.5s"/></g>';
  o += BAT + MARG + SILL;

  /* ---------------- 5. EL CUARTO DE ALEJANDRO (izquierda) ---------------- */
  var room = '';
  room += '<rect x="-30" y="-30" width="1012" height="1060" fill="url(#s0506-wall)"/>';
  room += '<path d="M-30 900 L982 900 L982 1030 L-30 1030Z" fill="#271d31"/>';
  o += '<g filter="url(#k-gouache-lite)">' + room + '</g>';
  o += '<path d="M640 900 L985 900" stroke="#3d2e45" stroke-width="6"/>';
  // tablas del piso (muy tenues)
  o += '<g stroke="#3a2c44" stroke-width="2" opacity=".6"><path d="M640 950 L960 950 M720 900 L708 950 M860 950 L852 1000"/></g>';
  // haz de luz de luna entrando por la ventana (lomo) hacia el cuarto
  o += '<path d="M962 100 L962 720 L700 1000 L650 1000 L650 700Z" fill="url(#s0506-beam)" filter="url(#k-soft)"/>';
  // pared: afiche con el emblema azul (guiño a Halloween), repisa con libros y un murcielaguito de peluche
  var wall = '';
  wall += P('M790 140 L904 134 L908 266 L794 270Z', '#2e3550', ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"') +
    '<path d="M808 206 C826 197 840 184 850 174 C860 184 874 197 892 204 C874 208 860 216 850 232 C840 216 826 210 808 206Z" fill="#2f6fd6" opacity=".9"/>' +
    '<circle cx="796" cy="146" r="3" fill="#c9ccd1"/><circle cx="902" cy="140" r="3" fill="#c9ccd1"/>';
  wall += P('M680 352 L800 352 L800 362 L680 362Z', '#8c5a3c', ' stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"');
  wall += P('M690 352 L690 314 L705 314 L705 352Z', '#d97b43', ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"') + P('M707 352 L711 308 L726 310 L722 352Z', '#5c7fb8', ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"') + P('M728 352 L728 322 L740 322 L740 352Z', '#e8c88a', ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"');
  wall += '<use href="#k-murcielago-plegado" x="760" y="308" width="32" height="45"/>';
  o += '<g filter="url(#k-fig)" opacity=".85">' + wall + '</g>';

  // cortina del lado del lomo (el cuarto se abre a la noche)
  o += '<g filter="url(#k-gouache-lite)">' +
    P('M930 -20 C950 120 940 300 952 460 C958 560 980 640 1010 700 L1040 700 C1020 600 1010 420 1016 260 C1020 140 1020 40 1030 -20Z', '#4b3b78', ' stroke="none"') +
    '<path d="M960 0 C966 200 962 420 990 690 M995 0 C998 220 996 440 1022 690" fill="none" stroke="#3a2d62" stroke-width="5"/>' +
    '<path d="M942 40 C950 200 946 380 958 520" fill="none" stroke="#7d6bb8" stroke-width="3" opacity=".6"/>' +
    '</g>';

  // cama
  var bed = '';
  bed += P('M628 560 C628 540 642 530 660 530 L676 530 L676 900 L628 900Z', '#6b4430'); // cabecero
  bed += '<path d="M640 548 L640 890 M662 548 L662 890" stroke="#5a3626" stroke-width="2.4"/>';
  bed += P('M650 772 L990 772 L990 856 L650 856Z', '#7a4c34'); // base
  bed += P('M654 856 L660 900 L676 900 L674 856Z M958 856 L954 900 L970 900 L976 856Z', '#5a3626');
  bed += P('M640 742 C720 730 900 732 996 744 L996 786 C900 794 720 792 640 782Z', '#efe6d4'); // colchón/sábana
  bed += P('M646 680 C644 650 666 642 704 646 C740 650 752 670 748 698 C746 724 722 742 684 742 C654 742 646 720 646 680Z', '#f7f0e2'); // almohada
  bed += '<path d="M664 670 C684 662 716 664 734 676" fill="none" stroke="#d8ccb6" stroke-width="2.4"/>';
  // cobija con estrellitas miel + guiños de la "búsqueda exhaustiva" (documento mudo de cuento + lupita dorada)
  bed += P('M842 752 C890 744 950 746 1000 754 L1000 850 C960 878 920 884 880 874 C860 860 848 810 842 752Z', 'url(#s0506-blanket)');
  bed += '<g fill="#f5c64a" opacity=".85"><circle cx="880" cy="790" r="4"/><circle cx="920" cy="820" r="3.4"/><circle cx="962" cy="782" r="4"/><circle cx="900" cy="856" r="3"/><circle cx="950" cy="848" r="3.6"/><circle cx="868" cy="828" r="3"/></g>';
  // tarjetita-documento muda de cuento sobre la cobija + lupa dorada de búsqueda exhaustiva
  bed += '<g transform="translate(866 802) rotate(-14)">' +
    P('M-22 -14 L22 -14 C25 -14 27 -12 27 -9 L27 9 C27 12 25 14 22 14 L-22 14 C-25 14 -27 12 -27 9 L-27 -9 C-27 -12 -25 -14 -22 -14Z', '#fcf2de', ' stroke="' + INK + '" stroke-width="2"') +
    '<rect x="-20" y="-8" width="14" height="16" rx="2.5" fill="#e7d6c0" stroke="#9e8268" stroke-width="1.2"/>' +
    '<circle cx="-13" cy="-2.5" r="3" fill="#c9a082"/><path d="M-18 6 C-18 2 -8 2 -8 6Z" fill="#5b3a2a"/>' +
    '<path d="M-1 -6 L20 -6 M-1 0 L17 0 M-1 6 L14 6" stroke="#b89872" stroke-width="2" stroke-linecap="round"/>' +
    '</g>';
  bed += '<g transform="translate(894 826) rotate(28)">' +
    '<path d="M0 10 L0 26" stroke="' + INK + '" stroke-width="5.2" stroke-linecap="round"/>' +
    '<path d="M0 10 L0 26" stroke="#8c5a3c" stroke-width="2.8" stroke-linecap="round"/>' +
    '<circle r="11" fill="#e8f6ff" fill-opacity=".35" stroke="' + INK + '" stroke-width="2.2"/>' +
    '<circle r="9" fill="none" stroke="#e3b23c" stroke-width="2.6"/>' +
    '<path d="M-5 -4 Q-2 -7 2 -7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>' +
    '</g>';
  o += '<g filter="url(#k-fig)">' + bed + '</g>';

  /* ---------------- 6. ALEJANDRO, detective orgulloso con el celular ---------------- */
  // marco local: cabeza (0,0) 240x280, cuello (120,192); escala .78
  var ale = '';
  // pierna lejana (izquierda) doblada y tendida sobre la cama
  ale += P(tube([[150, 430], [236, 446], [304, 452]], 70, 56), 'url(#k-pants-ale)');
  ale += P(tube([[300, 466], [250, 478], [212, 480]], 50, 42), '#c7b089');
  ale += P('M206 462 C192 462 182 470 182 482 C182 492 196 496 210 494 C222 492 226 478 220 466Z', '#f4f1ea');
  // brazo lejano (izquierdo, con el reloj): mano detrás de la nuca, codo afuera → pose de "ya lo sabía"
  ale += P(tube([[176, 236], [214, 200], [240, 168]], 34, 30), ALE.skin);
  ale += P(tube([[240, 168], [218, 132], [190, 112]], 30, 26), ALE.skin);
  ale += '<path d="M230 150 Q238 160 248 162" fill="none" stroke="' + ALE.sh + '" stroke-width="8" opacity=".8" stroke-linecap="round"/>';
  ale += P(tube([[172, 244], [206, 210]], 46, 42), 'url(#k-shirt-ale)');
  // torso (camiseta negra) 3/4 hacia la derecha, algo echado hacia atrás
  ale += P('M108 172 L132 172 L134 216 Q120 224 106 216Z', ALE.skin) + P('M108.5 173 L131.5 173 L132 196 Q120 203 108 196Z', ALE.sh, ' opacity=".85"');
  var shirt = 'M92 204 C106 196 132 196 148 202 C166 208 182 218 186 238 L190 268 C188 310 192 360 196 412 C164 426 112 426 82 414 C80 364 76 314 70 270 L62 246 C66 224 78 210 92 204Z';
  ale += P(shirt, 'url(#k-shirt-ale)');
  ale += '<path d="M168 236 C176 290 180 350 184 408" fill="none" stroke="#100d0e" stroke-width="16" opacity=".55" stroke-linecap="round"/>' +
    '<path d="M86 250 C90 300 92 350 92 400" fill="none" stroke="#5b5257" stroke-width="10" opacity=".35" stroke-linecap="round"/>' +
    '<path d="M100 202 Q122 224 142 204 Q122 214 100 202Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  // pierna cercana (derecha) con la rodilla arriba
  ale += P(tube([[112, 418], [196, 372], [262, 334]], 74, 60), 'url(#k-pants-ale)');
  ale += P(tube([[262, 334], [276, 400], [284, 458]], 58, 48), 'url(#k-pants-ale)');
  ale += '<path d="M150 404 C190 386 222 368 250 352" fill="none" stroke="#a88f68" stroke-width="2.2" stroke-linecap="round"/><path d="M268 352 C278 390 282 420 282 448" fill="none" stroke="#b29a72" stroke-width="10" opacity=".7" stroke-linecap="round"/>';
  ale += P('M262 448 C262 462 270 472 292 474 C316 476 330 470 330 462 C330 452 314 446 302 442 C290 438 272 436 262 448Z', '#f4f1ea');
  ale += '<path d="M268 466 Q298 474 328 464" fill="none" stroke="#cfc6b8" stroke-width="2.4"/>';
  // cabeza: orgulloso (párpados caídos + sonrisa de lado)
  ale += '<use href="#k-ale-head-34-orgulloso" x="0" y="0" width="240" height="280"/>';
  // brazo cercano (derecho, MANILLA negra): sostiene el celular frente a él
  // celular (vemos el dorso; la pantalla le ilumina la cara)
  ale += '<g transform="translate(184 262) rotate(-24)">' + P('M-16 -34 L16 -34 C20 -34 22 -32 22 -28 L22 28 C22 32 20 34 16 34 L-16 34 C-20 34 -22 32 -22 28 L-22 -28 C-22 -32 -20 -34 -16 -34Z', '#3d3a52', ' stroke="' + INK + '" stroke-width="2.6"') +
    '<circle cx="-11" cy="-24" r="4" fill="#1c1a28"/><path d="M-6 6 C-10 0 -16 -2 -14 -8 C-12 -12 -7 -11 -6 -7 C-5 -11 0 -12 2 -8 C4 -2 -2 0 -6 6Z" fill="#e05a6a" opacity=".55"/><path d="M-22 -26 L-22 26" stroke="#bfe4ff" stroke-width="3" opacity=".8"/></g>';
  // v3: KIT_ARM — hombro en la manga, codo junto a la cadera, el puño agarra el celular por abajo
  ale += "<g class=\"k-arm\"><g fill=\"#5b3a2a\" stroke=\"#5b3a2a\" stroke-width=\"6\" stroke-linejoin=\"round\"><path d=\"M61 252 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M63.4 255.4 L79.9 316.7 A10.5 10.5 0 0 0 100.3 312.1 L88.8 249.6 A13 13 0 1 0 63.4 255.4Z\"/><path d=\"M91.7 324.4 L111.6 321 A11.1 11.1 0 0 0 107.3 299.2 L87.6 303.8 A10.5 10.5 0 1 0 91.7 324.4Z\"/><path d=\"M112.8 320.8 L152.2 309.7 A8 8 0 0 0 149 294.1 L108.5 299 A11.1 11.1 0 1 0 112.8 320.8Z\"/></g><g fill=\"#f3d3b8\"><path d=\"M61 252 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M63.4 255.4 L79.9 316.7 A10.5 10.5 0 0 0 100.3 312.1 L88.8 249.6 A13 13 0 1 0 63.4 255.4Z\"/><path d=\"M91.7 324.4 L111.6 321 A11.1 11.1 0 0 0 107.3 299.2 L87.6 303.8 A10.5 10.5 0 1 0 91.7 324.4Z\"/><path d=\"M112.8 320.8 L152.2 309.7 A8 8 0 0 0 149 294.1 L108.5 299 A11.1 11.1 0 1 0 112.8 320.8Z\"/></g><path d=\"M88.3 265.5 L96.8 312.5\" stroke=\"#e2b796\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M97.6 305.3 L140 298.9\" stroke=\"#e2b796\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"72\" cy=\"247\" r=\"5\" fill=\"#fbe6d4\" opacity=\".55\"/><path d=\"M92.6 303.4 Q92.9 309.5 98.6 307.3\" fill=\"none\" stroke=\"#d4a27f\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M58.6 254.1 L62.1 283 A20.5 20.5 0 0 0 101.9 274 L92.6 246.4 A17.5 17.5 0 1 0 58.6 254.1Z\" fill=\"url(#k-shirt-ale)\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M64.4 284.6 L100.5 276.4\" stroke=\"#5b3a2a\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".6\"/><g transform=\"translate(148 302.4) rotate(-49.3)\"><g transform=\"scale(1.15)\"><path d=\"M-1 11 C8 14 19 13 23 6 C26 0 25 -9 18 -12 C11 -14 3 -13 -1 -10Z\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M5 9 C8 19 17 20 19 12 C20 8 16 6 12 6\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 8 C18 4 18 -4 14 -8 M8 6 C11 2 11 -4 8 -8\" fill=\"none\" stroke=\"#d4a27f\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></g></g><g transform=\"translate(144.1 303.2) rotate(-11.3)\"><path d=\"M0 -10.5 Q3 0 0 10.5\" fill=\"none\" stroke=\"#1f1a1c\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><path d=\"M-.6 -8.5 Q1.6 0 -.6 7.5\" fill=\"none\" stroke=\"#5a5256\" stroke-width=\"1.2\" stroke-linecap=\"round\"/></g></g>";
  o += '<g transform="translate(650 400) scale(.78)" filter="url(#k-fig)">' + ale + '</g>';
  // luz de la pantalla sobre la cara
  o += '<circle cx="800" cy="560" r="130" fill="url(#s0506-phone)" style="mix-blend-mode:screen" class="a-glow"/>';

  /* ---------------- 7. CHISPA susurrando + letras-luciérnaga ---------------- */
  o += '<g class="a-float"><use href="#k-chispa-viva" x="622" y="490" width="88" height="88"/>' +
    "<g transform=\"translate(694 548) rotate(-24)\"><path d=\"M0 14 L0 34\" stroke=\"#5b3a2a\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><path d=\"M0 14 L0 34\" stroke=\"#8c5a3c\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><circle r=\"14\" fill=\"#e8f6ff\" fill-opacity=\".35\" stroke=\"#5b3a2a\" stroke-width=\"2.4\"/><circle r=\"11.5\" fill=\"none\" stroke=\"#e3b23c\" stroke-width=\"3\"/><path d=\"M-6 -5 Q-3 -9 2 -9\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".85\"/></g>" +
    // pergamino diminuto de pistas de detective en el haz de luna
    "<g transform=\"translate(892 486) rotate(14)\"><rect x=\"-16\" y=\"-9\" width=\"32\" height=\"18\" rx=\"4\" fill=\"#fcf2de\" stroke=\"#5b3a2a\" stroke-width=\"2\"/><path d=\"M-9 -2 L9 -2 M-9 3 L6 3\" stroke=\"#b89872\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"11\" cy=\"-6\" r=\"4\" fill=\"#f5b841\"/></g>" +
    "</g>";
  o += '<path d="M700 520 q8 -8 16 -6 M702 532 q10 -2 16 4" fill="none" stroke="#ffe38a" stroke-width="2.4" stroke-linecap="round" opacity=".9" filter="url(#k-glow)"/>';
  // 9 "letras" (V-A-L-E-N-T-I-N-A) como luciérnagas: destellos mudos, sin legibilidad
  var trail = [[704, 470], [748, 400], [820, 330], [920, 292], [1030, 268], [1140, 262], [1290, 318], [1420, 442], [1560, 500]];
  var tl2 = '';
  trail.forEach(function (p, i) {
    var r = 13 + (i % 3) * 3;
    tl2 += '<g class="a-twinkle" style="animation-delay:-' + f(i * .37) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r * 1.6 + '" fill="url(#s0506-bug)" opacity=".7"/>' +
      '<path d="M' + (p[0] - 4) + ' ' + (p[1] - 3) + ' q4 6 8 0" fill="none" stroke="#fffbe0" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>';
  });
  o += '<path d="' + sm(trail) + '" fill="none" stroke="#ffe7a0" stroke-width="2" stroke-dasharray="2 14" stroke-linecap="round" opacity=".35"/>';
  o += '<g>' + tl2 + '</g>';

  /* ---------------- 8. ETALONAJE NOCTURNO + PAPEL ---------------- */
  o += '<rect width="2000" height="1000" fill="url(#s0506-grade)" style="mix-blend-mode:multiply" opacity=".55" pointer-events="none"/>';
  // la columna de texto (izq.) y el cielo de la zona R, un poco más oscuros y calmos
  o += '<rect x="0" y="0" width="700" height="1000" fill="url(#s0506-colfade)" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p05-06'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
