// p12a-tame-paraiso · Acto II: "Tame, Arauca · 31 de diciembre · Nuestro Paraíso" (págs. 19–20)
// Transición mágica Ghibli × Life of Pi de atardecer llanero (izq.) a noche estrellada de Fin de Año (der.):
// - L [60, 50, 620, 390, 'claro', 'start']: cielo luminoso dorado-celeste sereno de Tame (sin obstrucciones).
// - R [1380, 660, 1940, 925, 'oscuro', 'end']: ribera/prado nocturno azul índigo profundo continuo.
// - Izquierda: tres casitas abrazadas (abuelita, mamá, bisabuela) con raíces doradas orgánicas hacia el río +
//   los amados abuelitos (fieles a ref_abuelitos_tame.jpg) recibiendo felices a Mar de Miel (Opción A) y Alejandro.
// - Derecha: cabaña/cabañitas "Nuestro Paraíso" entre palmas y árboles de mango reflejada en el río luminoso,
//   guirnaldas, fuegos artificiales miel/rosa pálido de 31 de diciembre, Chispa y la pareja en el porche.
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60' };
  var ABU = { skin: '#d1a482', sh: '#b88866', sh2: '#9a6b4b' };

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
  function palm(x, y, h, lean, flip, dark) {
    var sc = h / 220;
    var trC = dark ? '#3c2a24' : '#6c4936';
    var frC = dark ? '#1f442c' : '#427c3d';
    var frHi = dark ? '#2f613f' : '#6ca84f';
    var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -sc : sc) + ' ' + sc + ')">';
    o += '<path d="M-7 0 Q' + f(lean * .4) + ' -110 ' + lean + ' -210 L' + f(lean + 7) + ' -210 Q' + f(lean * .4 + 9) + ' -110 8 0Z" fill="' + trC + '"' + (dark ? '' : ' stroke="' + INK + '" stroke-width="2"') + '/>';
    var angs = [-145, -108, -68, -28, 12, 46];
    angs.forEach(function (a, i) {
      var len = i % 2 ? 96 : 112;
      o += '<g transform="translate(' + (lean + 3) + ' -208) rotate(' + a + ')">' +
        '<path d="M0 0 Q' + f(len * .55) + ' -22 ' + len + ' 14 Q' + f(len * .52) + ' 2 0 6Z" fill="' + (i % 2 ? frHi : frC) + '"/>' +
        '<path d="M18 -5 L10 14 M36 -7 L28 15 M54 -6 L46 15 M72 -2 L64 16 M88 4 L82 18" stroke="' + frC + '" stroke-width="3.2" stroke-linecap="round"/>' +
        '</g>';
    });
    return o + '</g>';
  }
  function mangoTree(x, y, s, dark) {
    var tr = dark ? '#362621' : '#6a4532';
    var l1 = dark ? '#1b3b2c' : '#3a6f39';
    var l2 = dark ? '#264d38' : '#569348';
    var l3 = dark ? '#336246' : '#79b45b';
    var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    o += '<path d="M-14 0 Q-12 -52 -4 -95 L10 -95 Q16 -50 18 0Z" fill="' + tr + '"/>';
    o += '<circle cx="-38" cy="-120" r="46" fill="' + l1 + '"/><circle cx="36" cy="-118" r="44" fill="' + l1 + '"/>' +
      '<circle cx="0" cy="-154" r="52" fill="' + l2 + '"/><circle cx="-18" cy="-126" r="38" fill="' + l2 + '"/>' +
      '<circle cx="22" cy="-140" r="34" fill="' + l3 + '"/>';
    if (!dark) {
      o += '<ellipse cx="-24" cy="-108" rx="6" ry="8" fill="#f7b93c"/><ellipse cx="26" cy="-104" rx="5.5" ry="7.5" fill="#f7b93c"/><ellipse cx="4" cy="-130" rx="5.5" ry="7.5" fill="#f29938"/>';
    }
    return o + '</g>';
  }
  function firework(cx, cy, R, col1, col2, rays, delay) {
    var o = '<g class="a-twinkle" style="animation-delay:' + delay + 's">';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(R * 1.15) + '" fill="url(#s12a-fwglow)" opacity=".55"/>';
    for (var i = 0; i < rays; i++) {
      var a = i * Math.PI * 2 / rays;
      var x1 = cx + Math.cos(a) * R * .25, y1 = cy + Math.sin(a) * R * .25;
      var x2 = cx + Math.cos(a) * R, y2 = cy + Math.sin(a) * R;
      var x3 = cx + Math.cos(a + .14) * R * .64, y3 = cy + Math.sin(a + .14) * R * .64;
      o += '<path d="M' + f(x1) + ' ' + f(y1) + ' Q' + f((x1 + x2) / 2) + ' ' + f((y1 + y2) / 2 - 4) + ' ' + f(x2) + ' ' + f(y2) + '" fill="none" stroke="' + (i % 2 ? col1 : col2) + '" stroke-width="2.4" stroke-linecap="round" opacity=".88"/>';
      o += '<circle cx="' + f(x2) + '" cy="' + f(y2) + '" r="3.4" fill="#fffbe6"/>';
      o += '<circle cx="' + f(x3) + '" cy="' + f(y3) + '" r="2.2" fill="' + col2 + '" opacity=".85"/>';
    }
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="5.5" fill="#fffdf2"/>';
    return o + '</g>';
  }

  /* ---------------- DEFS ---------------- */
  var o = '<defs>' +
    '<linearGradient id="s12a-sky" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#fff4d6"/><stop offset=".28" stop-color="#fde4b2"/>' +
      '<stop offset=".48" stop-color="#e9c8b4"/><stop offset=".64" stop-color="#5d5b8e"/>' +
      '<stop offset=".82" stop-color="#222d5a"/><stop offset="1" stop-color="#121836"/>' +
    '</linearGradient>' +
    '<radialGradient id="s12a-skytop" cx=".38" cy=".22" r=".62">' +
      '<stop offset="0" stop-color="#c8e3ef" stop-opacity=".52"/><stop offset=".55" stop-color="#fde6b4" stop-opacity=".22"/><stop offset="1" stop-color="#fde6b4" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s12a-sun" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fffdf2" stop-opacity=".98"/><stop offset=".28" stop-color="#ffe7a3" stop-opacity=".75"/>' +
      '<stop offset=".68" stop-color="#ffc978" stop-opacity=".28"/><stop offset="1" stop-color="#ffaa5c" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<linearGradient id="s12a-ground" x1="0" y1="0" x2="1" y2=".15">' +
      '<stop offset="0" stop-color="#8cc468"/><stop offset=".38" stop-color="#6ca354"/>' +
      '<stop offset=".54" stop-color="#355a56"/><stop offset=".7" stop-color="#1a2949"/><stop offset="1" stop-color="#101836"/>' +
    '</linearGradient>' +
    '<linearGradient id="s12a-nightbank" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#18274a" stop-opacity="0"/><stop offset=".26" stop-color="#142042" stop-opacity=".86"/>' +
      '<stop offset=".62" stop-color="#101836" stop-opacity=".96"/><stop offset="1" stop-color="#0e1530" stop-opacity="1"/>' +
    '</linearGradient>' +
    '<linearGradient id="s12a-river" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#ffd983"/><stop offset=".32" stop-color="#f7be68"/>' +
      '<stop offset=".5" stop-color="#5db4b8"/><stop offset=".75" stop-color="#284c7c"/><stop offset="1" stop-color="#182a54"/>' +
    '</linearGradient>' +
    '<linearGradient id="s12a-hill1" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#b7c9a6"/><stop offset=".48" stop-color="#91a89a"/><stop offset=".75" stop-color="#454c78"/><stop offset="1" stop-color="#22284a"/>' +
    '</linearGradient>' +
    '<linearGradient id="s12a-hill2" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#87b279"/><stop offset=".48" stop-color="#66947a"/><stop offset=".75" stop-color="#2d3c66"/><stop offset="1" stop-color="#182242"/>' +
    '</linearGradient>' +
    '<radialGradient id="s12a-honey" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fff8d6" stop-opacity=".95"/><stop offset=".45" stop-color="#f7c443" stop-opacity=".46"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s12a-fwglow" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fff4cc" stop-opacity=".8"/><stop offset=".45" stop-color="#f7b298" stop-opacity=".3"/><stop offset="1" stop-color="#f7b298" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s12a-calmL" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#fffaf0" stop-opacity=".82"/><stop offset=".6" stop-color="#fff2d6" stop-opacity=".38"/><stop offset="1" stop-color="#fff2d6" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="s12a-calmR" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#0f1734" stop-opacity=".92"/><stop offset=".68" stop-color="#131d3d" stop-opacity=".68"/><stop offset="1" stop-color="#131d3d" stop-opacity="0"/>' +
    '</radialGradient>' +
    '</defs>';

  /* =========================== 1. CIELO Y COLINAS LEJANAS (k-gouache) =========================== */
  o += '<g filter="url(#k-gouache)">';
  o += '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s12a-sky)"/>';
  o += '<ellipse cx="460" cy="180" rx="760" ry="380" fill="url(#s12a-skytop)"/>';
  o += '<circle cx="770" cy="260" r="380" fill="url(#s12a-sun)"/>';
  o += '<circle cx="770" cy="260" r="64" fill="#fffbe6" opacity=".88"/>';
  o += '<path d="M-30 434 Q180 376 390 408 Q600 436 830 392 Q1060 354 1320 398 Q1580 436 1830 382 Q1960 366 2030 380 L2030 560 L-30 560Z" fill="url(#s12a-hill1)" opacity=".88"/>';
  o += '<path d="M-30 464 Q240 428 480 450 Q730 474 980 434 Q1240 398 1510 438 Q1780 468 2030 424 L2030 580 L-30 580Z" fill="url(#s12a-hill2)"/>';
  o += '</g>';

  /* =========================== 2. NUBES, ESTRELLAS Y FUEGOS ARTIFICIALES (SIN FILTRO) =========================== */
  o += '<g class="a-drift" style="animation-delay:-6s" opacity=".52"><use href="#k-nube-atardecer" x="650" y="62" width="250" height="132"/></g>';
  o += '<g class="a-drift" style="animation-delay:-22s" opacity=".38"><use href="#k-nube-atardecer" x="880" y="128" width="200" height="106"/></g>';

  var stars = [
    [1120, 92, 22, 0], [1265, 58, 28, -1.1], [1425, 118, 20, -.6], [1565, 64, 30, -1.8],
    [1725, 86, 22, -2.3], [1885, 124, 26, -.4], [1935, 220, 18, -1.5], [1075, 195, 16, -2.1]
  ];
  stars.forEach(function (st) {
    o += '<g class="a-twinkle" style="animation-delay:' + st[3] + 's"><use href="#k-destello" x="' + st[0] + '" y="' + st[1] + '" width="' + st[2] + '" height="' + st[2] + '"/></g>';
  });
  o += '<g class="a-twinkle" style="animation-delay:-.8s"><use href="#k-estrella" x="1635" y="138" width="38" height="38"/></g>';

  o += firework(1260, 152, 66, '#ffe07d', '#ffb5a7', 12, '-.3');
  o += firework(1495, 126, 78, '#ffd25a', '#ffc6ba', 14, '-1.4');
  o += firework(1775, 164, 62, '#ffe896', '#f7b298', 12, '-2.2');
  o += firework(1642, 212, 46, '#fff0b2', '#ffb8b0', 10, '-.9');

  /* =========================== 3. RÍOS LUMINOSOS, PRADERAS Y PALMAS (k-gouache-lite) =========================== */
  o += '<g filter="url(#k-gouache-lite)">';
  o += '<path d="M-30 494 Q340 478 720 498 Q1040 512 1360 488 Q1680 470 2030 494 L2030 1030 L-30 1030Z" fill="url(#s12a-ground)"/>';
  // sendero cálido en el jardín izquierdo y orilla nocturna fluida a la derecha (sin cortes rectos!)
  o += '<path d="M-30 858 Q280 826 560 854 Q810 878 1040 850 L1040 1030 L-30 1030Z" fill="#5e964c" opacity=".52"/>';
  o += '<ellipse cx="725" cy="872" rx="285" ry="52" fill="#9bc272" opacity=".42"/>';
  o += '<path d="M1080 620 Q1380 595 2030 618 L2030 1030 L1020 1030 Q1040 780 1080 620Z" fill="url(#s12a-nightbank)"/>';

  // río luminoso serpentando desde Tame hacia el espejo de "Nuestro Paraíso" (cruza x=950-1050)
  o += '<path d="M-30 502 Q240 518 490 504 Q740 490 990 540 Q1280 596 1620 556 Q1840 532 2030 548 L2030 644 Q1740 658 1420 638 Q1140 620 960 586 Q720 538 450 548 Q180 560 -30 538Z" fill="url(#s12a-river)"/>';
  o += '<path d="M120 526 Q340 550 530 524 Q740 500 995 550" fill="none" stroke="#fff2c4" stroke-width="6" opacity=".55" stroke-linecap="round"/>';
  o += '<path d="M980 564 Q1260 620 1580 584 Q1820 558 2020 580" fill="none" stroke="#a6eef5" stroke-width="5" opacity=".45" stroke-linecap="round"/>';

  // reflejos en el agua nocturna derecha (sobre y 550-635, encima de R)
  o += '<ellipse cx="1410" cy="598" rx="95" ry="12" fill="#ffd978" opacity=".32"/>';
  o += '<ellipse cx="1560" cy="606" rx="115" ry="14" fill="#ffe28a" opacity=".28"/>';
  o += '<ellipse cx="1310" cy="612" rx="54" ry="8" fill="#ffb8a8" opacity=".26"/>';
  o += '<ellipse cx="1710" cy="590" rx="68" ry="9" fill="#9ae8f5" opacity=".24"/>';

  // palmas llaneras (ubicadas debajo de L y en los marcos sin tocar texto!)
  o += palm(48, 650, 195, 22, false, false);
  o += palm(485, 622, 185, 26, false, false);
  o += mangoTree(92, 654, .88, false);
  o += mangoTree(454, 608, .74, false);
  o += palm(1895, 592, 275, -28, false, true);
  o += palm(1812, 560, 225, -18, false, true);
  o += mangoTree(1820, 622, .95, true);
  o += mangoTree(1135, 565, .72, true);
  o += '</g>';

  // detalles tiernos de jardín y flores (k-pasto, flores, heliconias tropicales)
  o += '<g opacity=".88">';
  [[46, 868, .9], [160, 902, .8], [485, 895, .85], [910, 886, .78], [1085, 890, .65]].forEach(function (pa) {
    o += '<use href="#k-pasto" x="' + pa[0] + '" y="' + pa[1] + '" width="' + f(120 * pa[2]) + '" height="' + f(60 * pa[2]) + '"/>';
  });
  [[112, 818, .48], [442, 814, .44], [528, 848, .42], [902, 825, .44]].forEach(function (fl) {
    o += '<use href="#k-flor-lila" x="' + fl[0] + '" y="' + fl[1] + '" width="' + f(80 * fl[2]) + '" height="' + f(160 * fl[2]) + '"/>';
  });
  [[146, 836, .42], [472, 832, .4], [872, 842, .4]].forEach(function (fl) {
    o += '<use href="#k-flor-blanca" x="' + fl[0] + '" y="' + fl[1] + '" width="' + f(80 * fl[2]) + '" height="' + f(160 * fl[2]) + '"/>';
  });
  // heliconias rojas tropicales de Tame (como en ref_abuelitos_tame.jpg)
  o += '<path d="M52 742 Q44 685 36 635 M68 746 Q74 692 84 652" fill="none" stroke="#3c7338" stroke-width="5" stroke-linecap="round"/>';
  o += '<path d="M36 635 C22 642 26 656 40 654 C28 664 32 676 46 672" fill="none" stroke="#d94e3f" stroke-width="7" stroke-linecap="round"/>';
  o += '<path d="M84 652 C98 658 96 672 82 670 C94 680 90 692 76 688" fill="none" stroke="#e26646" stroke-width="6" stroke-linecap="round"/>';
  o += '</g>';

  /* =========================== 4. TRES CASITAS ABRAZADAS + RAÍCES DORADAS ORGÁNICAS (x 135-490, y 420-800) =========================== */
  var houses = '';
  // montículo musgoso cálido bajo las casitas
  houses += '<ellipse cx="300" cy="686" rx="185" ry="26" fill="#5e8a45" opacity=".7"/>';
  // Raíces doradas orgánicas y ramificadas brotando de la tierra hacia el río y jardín
  var roots = [
    ['M200 676 Q175 712 142 746 Q118 770 98 784', 8],
    ['M175 712 Q165 748 178 782', 4.5],
    ['M248 680 Q232 728 242 770 Q250 798 272 818', 8.5],
    ['M238 738 Q216 766 202 794', 4.5],
    ['M305 682 Q308 738 334 786 Q348 812 370 830', 9],
    ['M318 748 Q298 786 292 822', 4.5],
    ['M356 680 Q384 724 416 756 Q442 782 474 794', 8],
    ['M396 734 Q388 766 398 796', 4.5],
    ['M276 680 Q368 708 465 678 Q535 656 592 612', 7]
  ];
  roots.forEach(function (r) {
    houses += '<path d="' + r[0] + '" fill="none" stroke="#f5b841" stroke-width="' + (r[1] + 5) + '" stroke-linecap="round" opacity=".28"/>';
    houses += '<path d="' + r[0] + '" fill="none" stroke="#ffd86b" stroke-width="' + r[1] + '" stroke-linecap="round" opacity=".68"/>';
    houses += '<path d="' + r[0] + '" fill="none" stroke="#fff7cf" stroke-width="' + f(r[1] * .38) + '" stroke-linecap="round" opacity=".92"/>';
  });

  // Casita izquierda (bisabuela)
  houses += P('M146 566 L246 566 L246 676 L146 676Z', '#f6e4c4');
  houses += P('M134 570 L196 518 L254 570Z', '#d67444');
  houses += P('M178 614 C178 602 204 602 204 614 L204 676 L178 676Z', '#8c5a3c');
  houses += P('M216 592 L236 592 L236 620 L216 620Z', '#ffe694');

  // Casita derecha (mamá)
  houses += P('M352 556 L456 556 L456 676 L352 676Z', '#f2d9b8');
  houses += P('M342 560 L404 508 L468 560Z', '#c9683b');
  houses += P('M392 612 C392 600 418 600 418 612 L418 676 L392 676Z', '#8c5a3c');
  houses += P('M364 588 L384 588 L384 616 L364 616Z', '#ffe694');

  // Casita central abrazándolas (abuelita)
  houses += P('M226 530 L374 530 L374 680 L226 680Z', '#faf0dc');
  houses += P('M210 536 L300 468 L390 536Z', '#df7d49');
  houses += P('M280 606 C280 590 320 590 320 606 L320 680 L280 680Z', '#7c4d32');
  houses += P('M242 566 L268 566 L268 598 L242 598Z', '#ffea9f');
  houses += P('M332 566 L358 566 L358 598 L332 598Z', '#ffea9f');
  houses += '<path d="M160 568 Q220 584 260 546 Q300 568 346 546 Q396 576 446 560" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  [[182, 574], [220, 572], [280, 558], [322, 556], [378, 564], [418, 566]].forEach(function (g) {
    houses += '<circle cx="' + g[0] + '" cy="' + g[1] + '" r="4.5" fill="#fff4b8" stroke="' + INK + '" stroke-width="1.2"/>';
  });
  o += '<g filter="url(#k-fig)">' + houses + '</g>';

  /* =========================== 5. ABUELITOS (ref_abuelitos_tame.jpg) + MAR & ALE EN JARDÍN (x 490-920) =========================== */
  var fam = '';
  fam += '<ellipse cx="705" cy="892" rx="212" ry="22" fill="#467335" opacity=".32"/>';

  // --- ABUELITA (a la izq., cabello recogido atrás, gafas suaves rosadas, areticos dorados, blusa blanca calada) ---
  var abuelita = '';
  abuelita += P('M94 52 C92 26 144 26 142 52 C142 70 94 70 94 52Z', '#221c1e');
  abuelita += P('M64 126 C62 82 88 54 120 54 C152 54 176 82 174 126Z', '#2a2224');
  abuelita += P(tube([[102, 344], [98, 424], [96, 492]], 40, 32), '#f8f5ef');
  abuelita += P(tube([[138, 344], [142, 424], [144, 492]], 40, 32), '#f8f5ef');
  abuelita += P('M76 488 L110 488 L112 508 L68 508 C64 500 68 490 76 488Z', '#d8c5ad');
  abuelita += P('M130 488 L164 488 C172 490 176 500 170 508 L128 508Z', '#d8c5ad');
  abuelita += P(tube([[82, 226], [56, 274], [36, 308]], 34, 24), '#fcfaf5');
  abuelita += hand(28, 314, 152, ABU, .98, false);
  abuelita += P('M108 176 L132 176 L134 214 Q120 222 106 214Z', ABU.skin);
  abuelita += P('M78 210 C98 200 142 200 162 210 C176 236 176 306 168 352 C140 360 100 360 72 352 C64 306 64 236 78 210Z', '#ffffff');
  abuelita += '<path d="M100 206 L120 236 L140 206" fill="none" stroke="#d9cfc4" stroke-width="2.2" stroke-linecap="round"/>';
  [[96, 256], [114, 266], [134, 260], [102, 286], [126, 290], [144, 282], [94, 316], [120, 318], [142, 314]].forEach(function (d) {
    abuelita += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="2.6" fill="#e2d9cd"/>';
  });
  abuelita += P('M68 128 C66 160 88 188 120 190 C152 188 174 160 172 128 C170 96 150 78 120 78 C90 78 70 96 68 128Z', ABU.skin);
  abuelita += P('M68 126 C72 90 96 72 120 72 C144 72 168 90 172 126 C164 102 142 90 120 90 C98 90 76 102 68 126Z', '#2a2224');
  abuelita += '<circle cx="65" cy="146" r="5.2" fill="#f0c24b" stroke="' + INK + '" stroke-width="1.6"/>';
  abuelita += '<circle cx="175" cy="146" r="5.2" fill="#f0c24b" stroke="' + INK + '" stroke-width="1.6"/>';
  abuelita += '<ellipse cx="101" cy="129" rx="6" ry="6.8" fill="#2b1d16"/><ellipse cx="143" cy="129" rx="6" ry="6.8" fill="#2b1d16"/>';
  abuelita += '<circle cx="103" cy="126" r="2.1" fill="#fff"/><circle cx="145" cy="126" r="2.1" fill="#fff"/>';
  abuelita += '<ellipse cx="86" cy="147" rx="10" ry="6" fill="#f29b9b" opacity=".48"/><ellipse cx="154" cy="147" rx="10" ry="6" fill="#f29b9b" opacity=".48"/>';
  abuelita += '<rect x="81" y="118" width="36" height="23" rx="8" fill="#fff" fill-opacity=".16" stroke="#b95a62" stroke-width="2.8"/>';
  abuelita += '<rect x="125" y="118" width="36" height="23" rx="8" fill="#fff" fill-opacity=".16" stroke="#b95a62" stroke-width="2.8"/>';
  abuelita += '<path d="M117 128 L125 128" fill="none" stroke="#b95a62" stroke-width="2.6"/>';
  abuelita += '<path d="M107 159 Q120 170 135 159" fill="none" stroke="#8a4448" stroke-width="2.4" stroke-linecap="round"/>';
  abuelita += P(tube([[158, 226], [186, 260], [218, 268]], 32, 22), '#fcfaf5');
  fam += '<g transform="translate(496 604) scale(.53)">' + abuelita + '</g>';

  // --- ABUELITO (junto a Mar de Miel para darle ese abrazo cálido que tanto ama) ---
  var abuelito = '';
  abuelito += P(tube([[102, 336], [96, 420], [92, 492]], 40, 32), '#5b3f2e');
  abuelito += P(tube([[138, 336], [144, 420], [148, 492]], 40, 32), '#5b3f2e');
  abuelito += P('M72 486 L108 486 L110 508 L64 508 C58 500 64 488 72 486Z', '#2d2320');
  abuelito += P('M132 486 L168 486 C176 488 180 500 174 508 L130 508Z', '#2d2320');
  abuelito += P(tube([[82, 224], [58, 272], [48, 310]], 30, 22), '#faf7f2');
  abuelito += hand(44, 318, 108, ABU, 1.02, false);
  // manga izquierda de abuelo extendiéndose tras los hombros de Mar para el abrazo
  abuelito += P(tube([[154, 218], [212, 218], [268, 224]], 30, 22), '#faf7f2');
  abuelito += P('M108 176 L132 176 L134 214 Q120 222 106 214Z', ABU.skin);
  abuelito += P('M80 206 C100 196 140 196 160 206 C170 222 170 290 164 340 C138 348 102 348 76 340 C70 290 70 222 80 206Z', '#fcfaf5');
  abuelito += '<path d="M120 210 L120 338 M102 204 L120 220 L138 204" fill="none" stroke="#c8bfb4" stroke-width="2" stroke-linecap="round"/>';
  abuelito += P('M78 332 L162 332 L162 346 L78 346Z', '#3a261b');
  abuelito += '<rect x="113" y="332" width="14" height="14" rx="2" fill="#c9ccd1" stroke="' + INK + '" stroke-width="1.4"/>';
  abuelito += '<circle cx="64" cy="134" r="9" fill="' + ABU.skin + '" stroke="' + INK + '" stroke-width="2.4"/>';
  abuelito += '<circle cx="176" cy="134" r="9" fill="' + ABU.skin + '" stroke="' + INK + '" stroke-width="2.4"/>';
  abuelito += P('M66 126 C64 160 86 188 122 190 C156 188 176 160 174 126 C172 92 152 72 120 72 C88 72 68 92 66 126Z', ABU.skin);
  abuelito += '<ellipse cx="86" cy="148" rx="11" ry="6" fill="#e8948a" opacity=".32"/><ellipse cx="156" cy="148" rx="11" ry="6" fill="#e8948a" opacity=".32"/>';
  abuelito += P('M62 122 C56 80 80 48 122 48 C164 48 184 82 178 122 C174 102 162 90 146 84 C128 80 112 86 100 84 C84 88 70 100 62 122Z', '#7c818a');
  abuelito += '<path d="M80 76 C98 58 142 58 162 76 C144 68 126 66 108 68 C94 70 86 73 80 76Z" fill="#b4b9c2" opacity=".75"/>';
  abuelito += '<path d="M84 114 Q98 109 112 114 M134 114 Q148 109 160 114" fill="none" stroke="#50545c" stroke-width="3.4" stroke-linecap="round"/>';
  abuelito += '<ellipse cx="99" cy="129" rx="6.5" ry="7.2" fill="#2b1d16"/><ellipse cx="146" cy="129" rx="6.5" ry="7.2" fill="#2b1d16"/>';
  abuelito += '<circle cx="101" cy="126" r="2.3" fill="#fff"/><circle cx="148" cy="126" r="2.3" fill="#fff"/>';
  abuelito += '<rect x="78" y="117" width="41" height="24" rx="5" fill="#252832" fill-opacity=".36" stroke="#22242b" stroke-width="3.2"/>';
  abuelito += '<rect x="127" y="117" width="41" height="24" rx="5" fill="#252832" fill-opacity=".36" stroke="#22242b" stroke-width="3.2"/>';
  abuelito += '<path d="M119 127 L127 127 M66 125 L78 124 M168 124 L176 125" fill="none" stroke="#22242b" stroke-width="3"/>';
  abuelito += '<path d="M121 142 q2 5 0 8 M106 161 Q122 172 139 161" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
  fam += '<g transform="translate(588 586) scale(.56)">' + abuelito + '</g>';

  // --- MAR DE MIEL en el jardín (inclinada con ternura en el abrazo de su abuelo) ---
  var marJ = '';
  marJ += '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>';
  marJ += P(tube([[102, 344], [98, 422], [96, 492]], 28, 22), MAR.skin);
  marJ += P(tube([[138, 344], [142, 422], [144, 492]], 28, 22), MAR.skin);
  marJ += P('M78 460 L114 460 L114 508 L70 508 C64 498 68 486 78 482Z', '#231c22');
  marJ += P('M128 460 L164 460 C172 486 176 498 170 508 L126 508Z', '#231c22');
  marJ += P('M108 176 L132 176 L134 214 Q120 222 106 214Z', MAR.skin);
  marJ += P('M84 210 C104 202 136 202 156 210 C166 250 170 318 166 364 C138 374 102 374 74 364 C70 318 74 250 84 210Z', '#231c22');
  marJ += '<g transform="rotate(-4 120 192)"><use href="#k-mar-head-34i-sonrisa" x="0" y="0" width="240" height="280"/></g>';
  // Brazo derecho de Mar rodeando con cariño el pecho de su abuelito
  marJ += P(tube([[84, 222], [44, 244], [6, 232]], 24, 19), MAR.skin);
  marJ += blackBand(18, 236, -14);
  marJ += hand(-2, 230, 192, MAR, 1.0, false, true, true);
  // Brazo izquierdo de Mar extendido hacia Alejandro
  marJ += P(tube([[156, 224], [186, 272], [216, 290]], 24, 19), MAR.skin);
  marJ += purpleBand(206, 286, 24);
  marJ += hand(222, 292, 12, MAR, 1.0, true, true, false);
  fam += '<g transform="translate(668 600) scale(.54)">' + marJ + '</g>';
  // Mano cariñosa del abuelo reposando visible sobre el hombro exterior de Mar en señal de abrazo
  fam += '<g transform="translate(744 714) scale(.56)">' +
    hand(10, 4, 16, ABU, 1.04, false) +
    '</g>';

  // --- ALEJANDRO en el jardín (sonriendo cálido al lado de Mar) ---
  var aleJ = '';
  aleJ += P(tube([[100, 336], [96, 420], [94, 492]], 40, 32), 'url(#k-pants-ale)');
  aleJ += P(tube([[140, 336], [144, 420], [146, 492]], 40, 32), 'url(#k-pants-ale)');
  aleJ += P('M72 486 L108 486 L110 508 L64 508 C58 500 64 488 72 486Z', '#fbf7ef');
  aleJ += P('M132 486 L168 486 C176 488 180 500 174 508 L130 508Z', '#fbf7ef');
  aleJ += P(tube([[84, 222], [54, 268], [30, 286]], 27, 21), ALE.skin);
  aleJ += blackBand(38, 282, -32);
  aleJ += hand(22, 288, 174, ALE, 1.02, false);
  aleJ += P('M108 176 L132 176 L134 214 Q120 222 106 214Z', ALE.skin);
  aleJ += P('M80 206 C100 196 140 196 160 206 C170 222 168 290 162 340 C138 348 102 348 78 340 C72 290 70 222 80 206Z', 'url(#k-shirt-ale)');
  aleJ += P('M84 206 L60 232 L78 248 L92 224Z', 'url(#k-shirt-ale)');
  aleJ += P('M156 206 L182 232 L166 248 L150 224Z', 'url(#k-shirt-ale)');
  aleJ += '<g transform="translate(240 0) scale(-1 1)"><use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/></g>';
  aleJ += P(tube([[166, 232], [194, 248], [212, 206]], 27, 21), ALE.skin);
  aleJ += watch(204, 220, -24);
  aleJ += hand(216, 198, -68, ALE, 1.02, true);
  fam += '<g transform="translate(768 584) scale(.56)">' + aleJ + '</g>';

  o += '<g filter="url(#k-fig)">' + fam + '</g>';

  /* =========================== 6. CABAÑA "NUESTRO PARAÍSO" (centro-der. x 1140-1770, y 250-635, ENCIMA de R) =========================== */
  var cabin = '';
  cabin += P('M1170 530 L1745 530 L1762 560 L1152 560Z', '#8c5a3c');
  cabin += P('M1195 560 L1212 560 L1212 606 L1195 606Z', '#694028');
  cabin += P('M1370 560 L1387 560 L1387 610 L1370 610Z', '#694028');
  cabin += P('M1550 560 L1567 560 L1567 608 L1550 608Z', '#694028');
  cabin += P('M1705 560 L1722 560 L1722 602 L1705 602Z', '#694028');

  cabin += P('M1205 426 L1328 426 L1328 532 L1205 532Z', '#a96e46');
  cabin += P('M1186 430 L1266 368 L1342 430Z', '#683f2a');
  cabin += P('M1246 456 L1288 456 L1288 494 L1246 494Z', '#ffe58c');
  cabin += P('M1592 426 L1716 426 L1716 532 L1592 532Z', '#a96e46');
  cabin += P('M1578 430 L1654 368 L1734 430Z', '#683f2a');
  cabin += P('M1634 456 L1676 456 L1676 494 L1634 494Z', '#ffe58c');

  cabin += P('M1320 374 L1602 374 L1602 532 L1320 532Z', '#c48354');
  cabin += '<path d="M1326 404 H1596 M1326 434 H1596 M1326 464 H1596 M1326 494 H1596" stroke="#9b6038" stroke-width="2" opacity=".6"/>';
  cabin += P('M1292 382 L1461 286 L1630 382Z', '#593424');
  cabin += '<path d="M1302 378 L1461 294 L1620 378" fill="none" stroke="#f7cf73" stroke-width="3.5" opacity=".7"/>';
  cabin += P('M1432 446 C1432 428 1490 428 1490 446 L1490 532 L1432 532Z', '#78452a');
  cabin += P('M1352 414 L1404 414 L1404 466 L1352 466Z', '#ffea96');
  cabin += P('M1518 414 L1570 414 L1570 466 L1518 466Z', '#ffea96');
  cabin += '<path d="M1378 414 V466 M1352 440 H1404 M1544 414 V466 M1518 440 H1570" stroke="' + INK + '" stroke-width="2.2"/>';
  cabin += P('M1414 342 L1508 342 L1508 368 L1414 368Z', '#f3dec3');
  cabin += '<circle cx="1442" cy="355" r="5.5" fill="#f5b841" stroke="' + INK + '" stroke-width="1.4"/>';
  cabin += '<path d="M1456 355 Q1470 347 1484 355 Q1492 359 1498 353" fill="none" stroke="#0fa3b1" stroke-width="2.4" stroke-linecap="round"/>';
  cabin += P('M1170 498 L1745 498 L1745 508 L1170 508Z', '#7a4b31');
  [1190, 1235, 1280, 1325, 1370, 1545, 1590, 1635, 1680, 1725].forEach(function (rx) {
    cabin += '<line x1="' + rx + '" y1="506" x2="' + rx + '" y2="532" stroke="#7a4b31" stroke-width="4.5"/>';
  });

  // Alejandro en el porche (con mangas cortas en la camiseta negra!)
  var pAle2 = '';
  pAle2 += P(tube([[102, 334], [98, 418], [96, 488]], 38, 30), 'url(#k-pants-ale)');
  pAle2 += P(tube([[138, 334], [142, 418], [144, 488]], 38, 30), 'url(#k-pants-ale)');
  pAle2 += P('M76 484 L108 484 L110 502 L68 502Z', '#fbf7ef') + P('M132 484 L166 484 L170 502 L130 502Z', '#fbf7ef');
  pAle2 += P(tube([[84, 222], [68, 272], [86, 294]], 26, 20), ALE.skin);
  pAle2 += watch(80, 286, 24);
  pAle2 += hand(90, 298, 35, ALE, .96, false);
  pAle2 += P('M108 176 L132 176 L134 214 Q120 222 106 214Z', ALE.skin);
  pAle2 += P('M82 206 C100 196 140 196 158 206 C168 222 166 286 160 338 C138 346 102 346 80 338 C74 286 72 222 82 206Z', 'url(#k-shirt-ale)');
  pAle2 += P('M84 206 L62 232 L78 246 L92 222Z', 'url(#k-shirt-ale)');
  pAle2 += P('M156 206 L180 232 L164 246 L148 222Z', 'url(#k-shirt-ale)');
  pAle2 += '<use href="#k-ale-head-34-tierno" x="0" y="0" width="240" height="280"/>';
  pAle2 += P(tube([[166, 232], [190, 256], [214, 266]], 25, 19), ALE.skin);
  pAle2 += blackBand(204, 263, 18);
  pAle2 += hand(220, 268, 8, ALE, .94, true);
  cabin += '<g transform="translate(1312 362) scale(.35)">' + pAle2 + '</g>';

  // Mar de Miel en el porche
  var pMar2 = '';
  pMar2 += '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>';
  pMar2 += P(tube([[102, 342], [98, 420], [96, 488]], 26, 20), MAR.skin);
  pMar2 += P(tube([[138, 342], [142, 420], [144, 488]], 26, 20), MAR.skin);
  pMar2 += P('M78 462 L114 462 L114 504 L70 504Z', '#231c22') + P('M128 462 L164 462 L170 504 L126 504Z', '#231c22');
  pMar2 += P(tube([[84, 224], [52, 260], [22, 268]], 23, 18), MAR.skin);
  pMar2 += blackBand(32, 265, -16);
  pMar2 += hand(14, 270, 174, MAR, .94, false, true, true);
  pMar2 += P('M108 176 L132 176 L134 214 Q120 222 106 214Z', MAR.skin);
  pMar2 += P('M84 210 C104 202 136 202 156 210 C166 250 168 318 164 362 C138 372 102 372 76 362 C72 318 74 250 84 210Z', '#231c22');
  pMar2 += '<use href="#k-mar-head-34i-tierna" x="0" y="0" width="240" height="280"/>';
  pMar2 += P(tube([[156, 224], [174, 272], [156, 294]], 23, 18), MAR.skin);
  pMar2 += purpleBand(162, 286, -24);
  pMar2 += hand(152, 298, 145, MAR, .94, true, true, false);
  cabin += '<g transform="translate(1386 368) scale(.34)">' + pMar2 + '</g>';
  
  // Dos ramos abundantes de globos + jardineras y guirnaldas de flores ("lo llené todo de globos y flores...")
  function flowerBloom(cx, cy, petalC, centerC, sc) {
    var s = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + sc + ')">';
    [0, 60, 120, 180, 240, 300].forEach(function (a) {
      s += '<ellipse cx="0" cy="-6" rx="3.4" ry="5.5" transform="rotate(' + a + ')" fill="' + petalC + '" stroke="' + INK + '" stroke-width="1"/>';
    });
    s += '<circle cx="0" cy="0" r="3.4" fill="' + centerC + '" stroke="' + INK + '" stroke-width="1"/></g>';
    return s;
  }
  function balloonBunch(bx, by, anchorY, sc) {
    var b = '<g transform="translate(' + bx + ' ' + by + ') scale(' + sc + ')">';
    var dy = anchorY - by;
    b += '<path d="M0 ' + dy + ' Q-10 ' + f(dy * .5) + ' -16 -6 M0 ' + dy + ' Q8 ' + f(dy * .48) + ' 14 -12 M0 ' + dy + ' Q-2 ' + f(dy * .45) + ' 2 -24 M0 ' + dy + ' Q16 ' + f(dy * .55) + ' 28 4 M0 ' + dy + ' Q-18 ' + f(dy * .58) + ' -30 8" stroke="#f7e8c6" stroke-width="1.3" fill="none" opacity=".88"/>';
    b += '<ellipse cx="-30" cy="8" rx="11" ry="13.5" fill="#ffb703" stroke="' + INK + '" stroke-width="1.7"/>' +
      '<ellipse cx="28" cy="4" rx="10.5" ry="13" fill="#4cc9f0" stroke="' + INK + '" stroke-width="1.7"/>' +
      '<ellipse cx="-16" cy="-6" rx="11.5" ry="14" fill="#ff4d6d" stroke="' + INK + '" stroke-width="1.7"/>' +
      '<ellipse cx="14" cy="-12" rx="11.5" ry="14" fill="#ffd166" stroke="' + INK + '" stroke-width="1.7"/>' +
      '<ellipse cx="2" cy="-24" rx="10.5" ry="13.5" fill="#e066a6" stroke="' + INK + '" stroke-width="1.7"/>' +
      '<ellipse cx="-20" cy="-10" rx="3" ry="4.5" fill="#fff" opacity=".6"/><ellipse cx="10" cy="-16" rx="3" ry="4.5" fill="#fff" opacity=".6"/><ellipse cx="-1" cy="-28" rx="2.6" ry="4" fill="#fff" opacity=".6"/></g>';
    return b;
  }
  cabin += balloonBunch(1284, 398, 498, 1.15);
  cabin += balloonBunch(1538, 392, 498, 1.15);
  // Jardineras y ramos de flores coloridas en las ventanas, baranda del porche y escalones
  cabin += P('M1214 520 L1320 520 L1314 534 L1220 534Z', '#5a8f3e') + P('M1600 520 L1706 520 L1700 534 L1606 534Z', '#5a8f3e');
  cabin += P('M1330 492 L1398 492 L1394 504 L1334 504Z', '#5a8f3e') + P('M1522 492 L1590 492 L1586 504 L1526 504Z', '#5a8f3e');
  cabin += flowerBloom(1234, 514, '#ffd24d', '#b86218', .95) + flowerBloom(1262, 512, '#ff8aa5', '#ffd24d', 1.0) + flowerBloom(1292, 515, '#c994f0', '#ffd24d', .95);
  cabin += flowerBloom(1620, 514, '#c994f0', '#ffd24d', .95) + flowerBloom(1650, 512, '#ffd24d', '#b86218', 1.0) + flowerBloom(1682, 515, '#ff8aa5', '#ffd24d', .95);
  cabin += flowerBloom(1346, 488, '#ffd24d', '#b86218', .95) + flowerBloom(1372, 486, '#ff8aa5', '#ffd24d', 1.0) + flowerBloom(1392, 490, '#fff4b8', '#e69824', .85);
  cabin += flowerBloom(1538, 490, '#fff4b8', '#e69824', .85) + flowerBloom(1558, 486, '#ff8aa5', '#ffd24d', 1.0) + flowerBloom(1582, 488, '#ffd24d', '#b86218', .95);
  // Ramito de girasol y flores en manos de Mar en el porche
  cabin += '<g transform="translate(1432 458) rotate(12)">' +
    '<path d="M0 16 L-4 28 M0 16 L4 28" stroke="#4f8a3a" stroke-width="2.2" stroke-linecap="round"/>' +
    flowerBloom(-4, 6, '#ffd24d', '#6b4226', .85) + flowerBloom(5, 8, '#ff8aa5', '#ffd24d', .78) +
    '</g>';

  o += '<g filter="url(#k-fig)">' + cabin + '</g>';

  o += '<path d="M1200 420 Q1265 444 1326 406 M1326 380 Q1461 416 1598 380 M1598 406 Q1655 444 1720 420" fill="none" stroke="#5b3a2a" stroke-width="2"/>';
  [[1236, 428], [1284, 424], [1372, 392], [1422, 398], [1461, 400], [1504, 398], [1552, 392], [1640, 424], [1686, 428]].forEach(function (gl, idx) {
    o += '<circle cx="' + gl[0] + '" cy="' + gl[1] + '" r="13" fill="url(#s12a-honey)" class="a-glow" style="animation-delay:-' + f(idx * .3) + 's"/>' +
      '<circle cx="' + gl[0] + '" cy="' + gl[1] + '" r="4.5" fill="#fffbe0" stroke="' + INK + '" stroke-width="1.2"/>';
  });
  [[1356, 224, '-0.5'], [1460, 198, '-1.9'], [1564, 228, '-3.1']].forEach(function (lf) {
    o += '<g class="a-float" style="animation-delay:' + lf[2] + 's"><use href="#k-farolito" x="' + lf[0] + '" y="' + lf[1] + '" width="46" height="63"/></g>';
  });

  /* =========================== 7. CHISPA Y LUCIÉRNAGAS DE FIN DE AÑO (SIN FILTRO) =========================== */
  o += '<g class="a-float" style="animation-delay:-.7s"><use href="#k-chispa-viva" x="1046" y="294" width="84" height="84"/></g>';
  var flies = [
    [972, 435, 30, 0], [1024, 496, 26, -1.2], [938, 520, 24, -2.1],
    [1106, 442, 28, -.7], [1168, 390, 24, -1.8], [1768, 418, 26, -2.5], [1865, 365, 28, -.4]
  ];
  flies.forEach(function (fl) {
    o += '<g class="a-twinkle" style="animation-delay:' + fl[3] + 's"><use href="#k-luciernaga" x="' + fl[0] + '" y="' + fl[1] + '" width="' + fl[2] + '" height="' + fl[2] + '"/></g>';
  });

  /* =========================== 8. ZONAS CALMAS SUAVES SIN BORDES + PAPEL =========================== */
  o += '<ellipse cx="320" cy="210" rx="440" ry="260" fill="url(#s12a-calmL)" pointer-events="none"/>';
  o += '<ellipse cx="1670" cy="800" rx="460" ry="240" fill="url(#s12a-calmR)" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p12a-tame-paraiso'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
