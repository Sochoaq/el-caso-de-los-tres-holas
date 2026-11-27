// Escena p03-04 — "6 de octubre de 2025 · Los mensajes perdidos" (Acto I, noche)
// Izquierda: Alejandro asomado tras su cortina estrellada con su celular y reloj plateado; viento nocturno Ghibli deshace los 2 primeros farolitos en polvo de estrellas.
// Derecha: Un amigo alado (pajarito mensajero azul pizarra y crema) le susurra en la ventana cálida de Mar de Miel; del 3er farolito abierto nace Chispa.
(function () {
  'use strict';
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"';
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
  function hand(x, y, ang, C, s, flip, nails) {
    var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ' ' + (flip ? -s : s) + ')">' +
      P('M-9 -9 C2 -12 15 -9 17 -2 C19 6 13 10 2 10 C-6 10 -11 4 -9 -9Z', C.skin) +
      P('M1 -10 C5 -18 13 -17 12 -9', C.skin, OLt) +
      '<path d="M6 1.5 l9 0 M5 5.5 l8 .6" stroke="' + C.sh2 + '" stroke-width="1.5" stroke-linecap="round"/>';
    if (nails) o += '<ellipse cx="16.4" cy="-1" rx="1.4" ry="1.8" fill="#7a1f2e"/><ellipse cx="14.6" cy="4.6" rx="1.4" ry="1.7" fill="#7a1f2e"/><ellipse cx="11.4" cy="8.6" rx="1.3" ry="1.5" fill="#7a1f2e"/>';
    return o + '</g>';
  }

  var seed = 3047;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* ---------------- 1. DEFS ---------------- */
  var defs = '<defs>' +
    '<linearGradient id="s0304-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10132a"/><stop offset=".45" stop-color="#1a1f3d"/><stop offset=".78" stop-color="#2c2856"/><stop offset="1" stop-color="#43366c"/></linearGradient>' +
    '<radialGradient id="s0304-moonglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d9d2f2" stop-opacity=".55"/><stop offset=".45" stop-color="#8a7bc4" stop-opacity=".2"/><stop offset="1" stop-color="#3e2f5b" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s0304-wallA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#342d58"/><stop offset=".7" stop-color="#413869"/><stop offset="1" stop-color="#28224a"/></linearGradient>' +
    '<linearGradient id="s0304-wallM" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#221d40"/><stop offset=".3" stop-color="#2e2752"/><stop offset="1" stop-color="#251f45"/></linearGradient>' +
    '<radialGradient id="s0304-roomA" cx=".6" cy=".35" r=".8"><stop offset="0" stop-color="#ffeab8"/><stop offset=".52" stop-color="#f5cd8c"/><stop offset="1" stop-color="#c38754"/></radialGradient>' +
    '<radialGradient id="s0304-roomM" cx=".38" cy=".42" r=".85"><stop offset="0" stop-color="#ffe6c4"/><stop offset=".52" stop-color="#f0bfa4"/><stop offset="1" stop-color="#ab7586"/></radialGradient>' +
    '<radialGradient id="s0304-winglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".52"/><stop offset=".5" stop-color="#ffb860" stop-opacity=".16"/><stop offset="1" stop-color="#ffb860" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0304-screen" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8e0" stop-opacity=".92"/><stop offset=".42" stop-color="#ffe7a8" stop-opacity=".42"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s0304-curtA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3c6b8b"/><stop offset=".35" stop-color="#5889ac"/><stop offset=".6" stop-color="#447396"/><stop offset=".85" stop-color="#6999bd"/><stop offset="1" stop-color="#4a7c9f"/></linearGradient>' +
    '<linearGradient id="s0304-curtM" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6ecf7" stop-opacity=".86"/><stop offset=".5" stop-color="#e5d0ed" stop-opacity=".8"/><stop offset="1" stop-color="#f6ecf7" stop-opacity=".86"/></linearGradient>' +
    '<linearGradient id="s0304-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63518c"/><stop offset="1" stop-color="#403466"/></linearGradient>' +
    '<linearGradient id="s0304-wind" x1="0" y1=".5" x2="1" y2=".5"><stop offset="0" stop-color="#b8b0ec" stop-opacity="0"/><stop offset=".3" stop-color="#d2ccfa" stop-opacity=".5"/><stop offset=".75" stop-color="#a89ee4" stop-opacity=".42"/><stop offset="1" stop-color="#8a7bc4" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="s0304-bird" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6f8ec0"/><stop offset=".55" stop-color="#4d6896"/><stop offset="1" stop-color="#34486d"/></linearGradient>' +
    '<linearGradient id="s0304-calmR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#191633" stop-opacity="0"/><stop offset=".16" stop-color="#191633" stop-opacity=".42"/><stop offset="1" stop-color="#15122b" stop-opacity=".6"/></linearGradient>' +
    '<pattern id="s0304-tiles" width="22" height="14" patternUnits="userSpaceOnUse"><path d="M0 14 Q5.5 4 11 14 Q16.5 4 22 14" fill="none" stroke="#2f2650" stroke-width="1.6" opacity=".55"/><path d="M-11 7 Q-5.5 -3 0 7 Q5.5 -3 11 7 Q16.5 -3 22 7 Q27.5 -3 33 7" fill="none" stroke="#8a7bc4" stroke-width="1" opacity=".35"/></pattern>' +
    '<pattern id="s0304-brick" width="60" height="28" patternUnits="userSpaceOnUse"><path d="M0 14 L60 14 M0 28 L60 28 M20 0 L20 14 M50 14 L50 28" stroke="#221c3e" stroke-width="1.2" opacity=".35" fill="none"/></pattern>' +
    '<clipPath id="s0304-winA"><path d="M666 410 Q666 364 714 364 L886 364 Q934 364 934 410 L934 840 L666 840Z"/></clipPath>' +
    '<clipPath id="s0304-winM"><path d="M1462 152 Q1462 96 1522 96 L1790 96 Q1850 96 1850 152 L1850 400 L1462 400Z"/></clipPath>' +
    '<clipPath id="s0304-mhair"><rect x="1450" y="96" width="380" height="304"/></clipPath>' +
    '</defs>';

  var o = defs;

  /* ---------------- 2. CIELO NOCTURNO + ESTRELLAS + LUNA ---------------- */
  o += '<g filter="url(#k-gouache)">' +
    '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s0304-sky)"/>' +
    '<circle cx="1160" cy="140" r="460" fill="url(#s0304-moonglow)"/>' +
    '<path d="M-40 660 C320 620 680 635 1000 612 C1320 590 1680 620 2040 605 L2040 800 L-40 800Z" fill="#463a72" opacity=".35" filter="url(#k-blur8)"/>' +
    '</g>';

  // Estrellitas sutiles (más tenues en zona L)
  var stars = '';
  for (var i = 0; i < 120; i++) {
    var sx = rnd() * 2000, sy = rnd() * 580, sr = .7 + rnd() * 1.6;
    var inL = sx < 630 && sy < 760;
    var op = inL ? (0.18 + rnd() * 0.25) : (0.35 + rnd() * 0.55);
    stars += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(inL ? sr * .78 : sr) + '" fill="#fff6d8" opacity="' + f(op) + '"/>';
  }
  o += '<g>' + stars + '</g>';
  o += '<use href="#k-luna" x="1080" y="16" width="170" height="170"/>';
  o += '<g class="a-drift"><use href="#k-nube-noche" x="180" y="210" width="260" height="120" opacity=".2"/></g>';
  o += '<g class="a-drift" style="animation-delay:-18s"><use href="#k-nube-noche" x="850" y="290" width="230" height="106" opacity=".38"/></g>';
  o += '<g class="a-twinkle"><use href="#k-estrella" x="720" y="76" width="22" height="22" opacity=".8"/></g>';
  o += '<g class="a-twinkle" style="animation-delay:-1.2s"><use href="#k-estrella" x="1028" y="96" width="20" height="20"/></g>';
  o += '<g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-estrella" x="1580" y="34" width="18" height="18" opacity=".7"/></g>';
  o += '<g class="a-twinkle" style="animation-delay:-0.7s"><use href="#k-estrella" x="1880" y="78" width="18" height="18" opacity=".75"/></g>';

  /* ---------------- 3. TEJADOS LEJANOS Y MEDIOS (calmos en L) ---------------- */
  var farRoofs = '';
  var rx = -20;
  while (rx < 1420) {
    var rw = 48 + rnd() * 44, rh = 56 + rnd() * 88, topY = 720 - rh;
    if (rx + rw > 620 && rx < 960) { rx += rw; continue; } // hueco para la casa de Alejandro
    farRoofs += '<path d="M' + f(rx) + ' 760 L' + f(rx) + ' ' + f(topY + 20) + ' L' + f(rx + rw / 2) + ' ' + f(topY) + ' L' + f(rx + rw) + ' ' + f(topY + 20) + ' L' + f(rx + rw) + ' 760Z"/>';
    rx += rw - 4;
  }
  o += '<g filter="url(#k-soft)" fill="#312b57" opacity=".88">' + farRoofs + '</g>';

  // Tejados cercanos izquierda (debajo de la zona de texto L y<=760 para dejar L sereno)
  function houseBlock(x, y, w, h, peakH, litL, litR, hasChimney) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#362e5c"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#s0304-brick)"/>';
    s += '<path d="M' + (x - 10) + ' ' + (y + 6) + ' L' + (x + w / 2) + ' ' + (y - peakH) + ' L' + (x + w + 10) + ' ' + (y + 6) + 'Z" fill="url(#s0304-roof)" stroke="#241e42" stroke-width="2.2" stroke-linejoin="round"/>';
    s += '<path d="M' + (x - 10) + ' ' + (y + 6) + ' L' + (x + w / 2) + ' ' + (y - peakH) + ' L' + (x + w + 10) + ' ' + (y + 6) + 'Z" fill="url(#s0304-tiles)"/>';
    if (hasChimney) s += '<rect x="' + (x + w * .68) + '" y="' + (y - peakH + 6) + '" width="18" height="36" fill="#3f3664" stroke="#241e42" stroke-width="1.8"/>';
    var wy = y + 36;
    if (litL) s += '<rect x="' + (x + 22) + '" y="' + wy + '" width="22" height="30" rx="3" fill="#e8ba68" opacity=".72" stroke="#241e42" stroke-width="1.8"/>';
    else s += '<rect x="' + (x + 22) + '" y="' + wy + '" width="22" height="30" rx="3" fill="#231d3d" stroke="#241e42" stroke-width="1.8"/>';
    if (litR) s += '<rect x="' + (x + w - 44) + '" y="' + wy + '" width="22" height="30" rx="3" fill="#e8ba68" opacity=".72" stroke="#241e42" stroke-width="1.8"/>';
    else s += '<rect x="' + (x + w - 44) + '" y="' + wy + '" width="22" height="30" rx="3" fill="#231d3d" stroke="#241e42" stroke-width="1.8"/>';
    return s;
  }
  var town = '';
  town += houseBlock(-10, 825, 165, 195, 76, true, false, true);
  town += houseBlock(170, 845, 145, 175, 64, false, true, false);
  town += houseBlock(335, 815, 195, 205, 82, true, true, true);
  town += houseBlock(995, 745, 175, 275, 82, true, false, true);
  town += houseBlock(1185, 775, 165, 245, 72, false, true, false);
  // Antena y gatito en tejado cercano al lomo
  town += '<path d="M1110 665 L1110 622 M1110 634 L1088 622 M1110 634 L1132 622" stroke="#241e42" stroke-width="2.4" stroke-linecap="round"/>';
  o += '<g filter="url(#k-gouache-lite)" opacity=".92">' + town + '</g>';
  // Gatito en el tejado (ojitos brillantes mirando el lomo)
  o += '<g transform="translate(1078 684)"><path d="M0 0 C-4 -18 10 -30 24 -26 C34 -24 40 -14 38 0Z" fill="#221b3d" stroke="#18132d" stroke-width="2"/><path d="M6 -22 L4 -34 L14 -26Z M24 -27 L32 -36 L32 -23Z" fill="#221b3d" stroke="#18132d" stroke-width="2" stroke-linejoin="round"/><circle cx="13" cy="-17" r="2.2" fill="#ffd98a"/><circle cx="25" cy="-18" r="2.2" fill="#ffd98a"/><path d="M38 -2 C52 -2 56 -14 50 -22" fill="none" stroke="#221b3d" stroke-width="4.5" stroke-linecap="round"/></g>';

  /* ---------------- 4. VENTANA DE ALEJANDRO (izquierda-centro, pose natural) ---------------- */
  var aleHouse = '';
  aleHouse += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M645 316 L952 316 L952 1030 L645 1030Z" fill="url(#s0304-wallA)"/>' +
    '<rect x="645" y="316" width="307" height="714" fill="url(#s0304-brick)"/>' +
    '<path d="M636 316 L962 316 L962 292 L636 292Z" fill="#5a4e86" stroke="#241e42" stroke-width="2.4"/>' +
    '<path d="M638 292 L799 224 L968 292Z" fill="url(#s0304-roof)" stroke="#241e42" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M638 292 L799 224 L968 292Z" fill="url(#s0304-tiles)"/>' +
    '<path d="M944 316 L944 1030" stroke="#241e42" stroke-width="6"/><path d="M944 316 L944 1030" stroke="#5a4e86" stroke-width="2.5"/>' +
    '</g>';
  aleHouse += '<circle cx="800" cy="600" r="280" fill="url(#s0304-winglow)"/>';

  // Interior de la ventana de Alejandro
  var winInnerA = '<rect x="656" y="358" width="286" height="492" fill="url(#s0304-roomA)"/>';
  // Repisa + mancuerna + cuadrito de girasol al fondo derecho
  winInnerA += '<rect x="838" y="484" width="90" height="8" rx="2" fill="#8c5a3c"/>' +
    '<g transform="translate(868 470)"><rect x="-13" y="-3" width="26" height="6" rx="2" fill="#8b8789"/><rect x="-18" y="-8" width="7" height="16" rx="2" fill="#2a2528"/><rect x="11" y="-8" width="7" height="16" rx="2" fill="#2a2528"/></g>' +
    '<path d="M904 484 L908 466 L920 466 L924 484Z" fill="#d97b43"/>' +
    '<path d="M914 466 C908 454 900 452 896 456 M914 466 C916 452 924 448 928 452 M914 466 C912 456 914 446 916 442" stroke="#3a6b35" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
    '<rect x="868" y="406" width="44" height="54" rx="2" fill="#f7efe0" stroke="#8c5a3c" stroke-width="2.8"/>' +
    '<circle cx="890" cy="430" r="9" fill="#f7c631"/><circle cx="890" cy="430" r="4" fill="#6b4226"/><path d="M890 440 L890 453" stroke="#5c9442" stroke-width="2"/>';

  // ALEJANDRO (cabeza despejada, postura natural asomado tras la cortina, reloj en izq., manilla negra en der.)
  var aleFig = '';
  // Pantalón beige
  aleFig += P('M766 720 C794 728 846 728 872 720 C878 768 880 812 882 854 L760 854 C760 812 762 768 766 720Z', 'url(#k-pants-ale)') +
    '<path d="M820 738 L822 854 M782 730 C790 742 800 746 812 744" stroke="#a88f68" stroke-width="2" fill="none"/>';
  // Brazo DERECHO de Alejandro (detrás de la cortina; mano con manilla negra sujeta el borde de la cortina)
  aleFig += "<g transform=\"translate(784 610) scale(0.75)\"><g class=\"k-arm\"><g fill=\"#5b3a2a\" stroke=\"#5b3a2a\" stroke-width=\"6\" stroke-linejoin=\"round\"><path d=\"M-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M-12.3 -4.3 L-28.6 41.8 A10.5 10.5 0 0 0 -9.2 49.8 L11.7 5.6 A13 13 0 1 0 -12.3 -4.3Z\"/><path d=\"M-28.3 49.5 L-23.6 60.3 A11.1 11.1 0 0 0 -3.7 50.4 L-9.6 40.1 A10.5 10.5 0 1 0 -28.3 49.5Z\"/><path d=\"M-22.6 62.1 L-9.3 81.8 A8 8 0 0 0 4.9 74.7 L-2.9 52.2 A11.1 11.1 0 1 0 -22.6 62.1Z\"/></g><g fill=\"#f3d3b8\"><path d=\"M-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M-12.3 -4.3 L-28.6 41.8 A10.5 10.5 0 0 0 -9.2 49.8 L11.7 5.6 A13 13 0 1 0 -12.3 -4.3Z\"/><path d=\"M-28.3 49.5 L-23.6 60.3 A11.1 11.1 0 0 0 -3.7 50.4 L-9.6 40.1 A10.5 10.5 0 1 0 -28.3 49.5Z\"/><path d=\"M-22.6 62.1 L-9.3 81.8 A8 8 0 0 0 4.9 74.7 L-2.9 52.2 A11.1 11.1 0 1 0 -22.6 62.1Z\"/></g><path d=\"M3.6 14.8 L-12.2 48\" stroke=\"#e2b796\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M-10 47 L-0.6 70.3\" stroke=\"#e2b796\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"-4\" cy=\"-5\" r=\"5\" fill=\"#fbe6d4\" opacity=\".55\"/><path d=\"M-8.2 40.4 Q-11.9 45.1 -7.9 49.5\" fill=\"none\" stroke=\"#d4a27f\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M-15.1 -8.8 L-26.3 10.6 A20.5 20.5 0 0 0 11.2 26.1 L16.9 4.5 A17.5 17.5 0 1 0 -15.1 -8.8Z\" fill=\"#2a2528\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-25.7 13.8 L8.5 27.9\" stroke=\"#5b3a2a\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".6\"/><g transform=\"translate(-5.4 71.9) rotate(63.4)\"><path d=\"M0 -10.5 Q3 0 0 10.5\" fill=\"none\" stroke=\"#1f1a1c\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><path d=\"M-.6 -8.5 Q1.6 0 -.6 7.5\" fill=\"none\" stroke=\"#5a5256\" stroke-width=\"1.2\" stroke-linecap=\"round\"/></g></g></g>";   // v3: KIT_ARM
  // Cuello y torso camiseta negra
  aleFig += P('M804 562 L828 562 L829 598 Q816 604 803 598Z', ALE.skin) +
    P('M804.5 563 L827.5 563 L828 580 Q816 586 804 580Z', ALE.sh, ' opacity=".85"');
  var aleShirt = 'M780 594 C794 587 838 587 854 594 C866 600 874 612 876 626 L882 652 C874 658 866 660 858 658 L856 648 C858 678 860 704 862 728 C840 736 792 736 772 728 C774 704 776 678 778 648 L776 658 C768 660 760 658 754 652 L760 626 C762 612 770 600 780 594Z';
  aleFig += P(aleShirt, 'url(#k-shirt-ale)');
  aleFig += '<path d="M800 591 Q816 610 834 591 Q816 603 800 591Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  // Cabeza de Alejandro (3/4 sonrojado, 100% despejada y visible!)
  aleFig += '<use href="#k-ale-head-34-sonrojado" x="726" y="454" width="180" height="210"/>';

  // Cortina derecha decorativa (fondo del marco)
  aleFig += P('M908 364 C902 480 916 580 902 700 C900 760 914 810 910 842 L938 842 L938 364Z', 'url(#s0304-curtA)') +
    '<path d="M908 580 Q922 590 938 580" stroke="#f5b841" stroke-width="4.5" fill="none"/>';

  // Brazo IZQUIERDO de Alejandro (cercano al lomo, doblado con naturalidad sosteniendo el celular bajo la barbilla)
  // Celular inclinado frente a su pecho (barbilla y boca completamente visibles!)
  aleFig += '<g transform="translate(834 648) rotate(-14)">' +
    P('M-12 -23 L12 -23 C15 -23 17 -21 17 -18 L17 18 C17 21 15 23 12 23 L-12 23 C-15 23 -17 21 -17 18 L-17 -18 C-17 -21 -15 -23 -12 -23Z', '#2d3342', ' stroke="' + INK + '" stroke-width="2.4"') +
    '<rect x="-13" y="-19" width="26" height="38" rx="3" fill="#3b4356"/>' +
    '<circle cx="-7.5" cy="-13" r="2.4" fill="#181c26"/><circle cx="-7.5" cy="-6.5" r="2.4" fill="#181c26"/>' +
    '<path d="M-15 -16 L-15 16" stroke="#fff4cc" stroke-width="3" opacity=".88" stroke-linecap="round"/>' +
    '</g>';
  // Mano izquierda sosteniendo el celular
  // v3: brazo izquierdo KIT_ARM (manga que gira, codo, reloj) y mano en agarre sobre el celular
  aleFig += "<g transform=\"translate(862 616) scale(0.75)\"><g class=\"k-arm\"><g fill=\"#5b3a2a\" stroke=\"#5b3a2a\" stroke-width=\"6\" stroke-linejoin=\"round\"><path d=\"M-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M-10.5 7.7 L23.5 54.2 A10.5 10.5 0 0 0 41 42.6 L11.1 -6.7 A13 13 0 1 0 -10.5 7.7Z\"/><path d=\"M28.3 38.2 L15.8 42.9 A11.1 11.1 0 0 0 24.6 63.3 L36.6 57.4 A10.5 10.5 0 1 0 28.3 38.2Z\"/><path d=\"M14.2 43.6 L-9.3 57.1 A8 8 0 0 0 -3 71.7 L22.9 63.9 A11.1 11.1 0 1 0 14.2 43.6Z\"/></g><g fill=\"#f3d3b8\"><path d=\"M-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z\"/><path d=\"M-10.5 7.7 L23.5 54.2 A10.5 10.5 0 0 0 41 42.6 L11.1 -6.7 A13 13 0 1 0 -10.5 7.7Z\"/><path d=\"M28.3 38.2 L15.8 42.9 A11.1 11.1 0 0 0 24.6 63.3 L36.6 57.4 A10.5 10.5 0 1 0 28.3 38.2Z\"/><path d=\"M14.2 43.6 L-9.3 57.1 A8 8 0 0 0 -3 71.7 L22.9 63.9 A11.1 11.1 0 1 0 14.2 43.6Z\"/></g><path d=\"M0.5 17 L26.2 51.9\" stroke=\"#e2b796\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M23.6 44 L-1.7 57\" stroke=\"#e2b796\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"-4\" cy=\"-5\" r=\"5\" fill=\"#fbe6d4\" opacity=\".55\"/><path d=\"M23.4 42.1 Q27.4 46.6 21.6 48.2\" fill=\"none\" stroke=\"#d4a27f\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M-15.6 8 L-3.5 31.5 A20.5 20.5 0 0 0 30.4 8.9 L13.4 -11.3 A17.5 17.5 0 1 0 -15.6 8Z\" fill=\"#2a2528\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-0.7 32.3 L30.1 11.8\" stroke=\"#5b3a2a\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".6\"/><g transform=\"translate(-3.5 63.2) rotate(208.8)\"><g transform=\"scale(1)\"><path d=\"M-1 11 C8 14 19 13 23 6 C26 0 25 -9 18 -12 C11 -14 3 -13 -1 -10Z\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M5 9 C8 19 17 20 19 12 C20 8 16 6 12 6\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 8 C18 4 18 -4 14 -8 M8 6 C11 2 11 -4 8 -8\" fill=\"none\" stroke=\"#d4a27f\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></g></g><g transform=\"translate(0.2 61.6) rotate(156.8)\"><path d=\"M0 -10.5 Q3 0 0 10.5\" fill=\"none\" stroke=\"#8f949b\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><circle cx=\"1.5\" cy=\"0\" r=\"6\" fill=\"#c9ccd1\" stroke=\"#6f747b\" stroke-width=\"1.6\"/><circle cx=\"1.5\" cy=\"0\" r=\"3.8\" fill=\"#f2f4f6\"/><path d=\"M1.5 0 L1.5 -2.4 M1.5 0 L3.3 .8\" stroke=\"#4b4f55\" stroke-width=\".9\" stroke-linecap=\"round\"/></g></g></g>";

  // Cortina estrellada izquierda (delante de la parte izquierda del cuerpo de Alejandro)
  aleFig += P('M662 364 L780 364 C786 424 772 480 788 536 C796 572 782 612 788 660 C794 720 778 780 790 842 L662 842Z', 'url(#s0304-curtA)') +
    '<path d="M694 368 C700 500 688 660 698 838 M728 368 C734 500 720 680 732 838 M760 374 C766 480 754 580 766 680" fill="none" stroke="#2f5a78" stroke-width="2" opacity=".55"/>' +
    '<path d="M710 368 C716 500 704 660 714 838" fill="none" stroke="#8cc0e0" stroke-width="2.8" opacity=".32"/>';
  // Estrellitas bordadas en la cortina
  [[684, 430], [744, 476], [704, 560], [754, 636], [680, 700], [736, 768]].forEach(function (st) {
    aleFig += '<path d="M' + st[0] + ' ' + (st[1] - 5) + ' L' + (st[0] + 1.5) + ' ' + (st[1] - 1.5) + ' L' + (st[0] + 5) + ' ' + st[1] + ' L' + (st[0] + 1.5) + ' ' + (st[1] + 1.5) + ' L' + st[0] + ' ' + (st[1] + 5) + ' L' + (st[0] - 1.5) + ' ' + (st[1] + 1.5) + ' L' + (st[0] - 5) + ' ' + st[1] + ' L' + (st[0] - 1.5) + ' ' + (st[1] - 1.5) + 'Z" fill="#f5d27a" opacity=".82"/>';
  });
  // Manilla negra en muñeca DERECHA + mano derecha sujetando el borde de la cortina
  // v3: mano derecha en AGARRE: los dedos envuelven el borde de la cortina (encima de la tela)
  aleFig += "<g transform=\"translate(786 670) rotate(206)\"><g transform=\"scale(0.75)\"><path d=\"M-1 11 C8 14 19 13 23 6 C26 0 25 -9 18 -12 C11 -14 3 -13 -1 -10Z\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M5 9 C8 19 17 20 19 12 C20 8 16 6 12 6\" fill=\"#f3d3b8\" stroke=\"#5b3a2a\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 8 C18 4 18 -4 14 -8 M8 6 C11 2 11 -4 8 -8\" fill=\"none\" stroke=\"#d4a27f\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></g></g>";

  aleHouse += '<g clip-path="url(#s0304-winA)">' + winInnerA + '<g filter="url(#k-fig)">' + aleFig + '</g>' +
    '<circle cx="836" cy="590" r="68" fill="url(#s0304-screen)" opacity=".7"/>' +
    '</g>';
  // Marco de madera y maceta en alféizar de Alejandro
  aleHouse += '<g filter="url(#k-fig)">' +
    '<path d="M654 360 L946 360" stroke="#8c5a3c" stroke-width="7" stroke-linecap="round"/>' +
    '<circle cx="652" cy="360" r="6.5" fill="#d9962b" stroke="' + INK + '" stroke-width="2"/><circle cx="948" cy="360" r="6.5" fill="#d9962b" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M666 410 Q666 364 714 364 L886 364 Q934 364 934 410 L934 840 L666 840Z" fill="none" stroke="#8c5a3c" stroke-width="15"/>' +
    '<path d="M666 410 Q666 364 714 364 L886 364 Q934 364 934 410 L934 840 L666 840Z" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M648 840 L950 840 L958 866 L640 866Z" fill="#a06a44" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M884 840 L888 814 L922 814 L926 840Z" fill="#d97b43" stroke="' + INK + '" stroke-width="2"/>' +
    '<use href="#k-flor-lila" x="884" y="768" width="24" height="48"/><use href="#k-flor-blanca" x="900" y="776" width="22" height="44"/>' +
    '</g>';
  o += aleHouse;

  /* ---------------- 5. FACHADA DE MAR DE MIEL (derecha; ventana ARRIBA de y=420, zona R calma) ---------------- */
  var marHouse = '';
  marHouse += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M1392 46 L2040 46 L2040 1040 L1392 1040Z" fill="url(#s0304-wallM)"/>' +
    '<rect x="1392" y="46" width="648" height="994" fill="url(#s0304-brick)" opacity=".55"/>' +
    '<path d="M1382 46 L2040 46 L2040 18 L1382 18Z" fill="#52467c" stroke="#241e42" stroke-width="2.4"/>' +
    '<path d="M1406 46 L1406 1040" stroke="#221b3d" stroke-width="7"/><path d="M1406 46 L1406 1040" stroke="#52467c" stroke-width="2.6"/>' +
    '</g>';
  // Penumbra azulada calma sobre zona R [1360, 420, 1940, 925] + silueta suave de jardín nocturno
  marHouse += '<path d="M1410 890 C1480 860 1560 880 1650 860 C1740 842 1840 870 2020 845 L2020 1020 L1410 1020Z" fill="#18142e" opacity=".75"/>';
  marHouse += '<rect x="1392" y="416" width="648" height="584" fill="url(#s0304-calmR)" pointer-events="none"/>';

  // Halo cálido de la ventana superior de Mar (arriba de y=410)
  marHouse += '<circle cx="1656" cy="248" r="240" fill="url(#s0304-winglow)"/>';

  // Interior de la ventana de Mar (y 96..400)
  var winInnerM = '<rect x="1456" y="90" width="400" height="315" fill="url(#s0304-roomM)"/>';
  // Guirnalda de lucecitas + cuadritos luna y girasol + lámpara cálida derecha
  winInnerM += '<path d="M1466 138 Q1566 176 1656 146 Q1746 116 1842 150" fill="none" stroke="#6b4a5a" stroke-width="1.6"/>' +
    '<rect x="1700" y="168" width="50" height="40" rx="3" fill="#3e2f5b" stroke="#8c5a3c" stroke-width="2.6"/>' +
    '<circle cx="1725" cy="188" r="10" fill="#fff3c4"/><circle cx="1730" cy="184" r="9" fill="#3e2f5b"/>' +
    '<rect x="1764" y="162" width="40" height="50" rx="3" fill="#fff6e6" stroke="#8c5a3c" stroke-width="2.6"/>' +
    '<circle cx="1784" cy="182" r="8" fill="#f7c631"/><circle cx="1784" cy="182" r="3.5" fill="#6b4226"/><path d="M1784 190 L1784 205" stroke="#5c9442" stroke-width="2"/>' +
    '<circle cx="1814" cy="296" r="110" fill="url(#s0304-winglow)"/>' +
    '<path d="M1800 310 L1830 310 L1822 288 L1808 288Z" fill="#f3dec3" stroke="#8c5a3c" stroke-width="2"/>' +
    '<path d="M1815 310 L1815 352" stroke="#8c5a3c" stroke-width="2.8"/>' +
    // Colcha/sofá acogedor debajo
    '<path d="M1460 356 L1852 356 L1852 406 L1460 406Z" fill="#f6ede4"/>' +
    '<path d="M1460 350 C1540 342 1720 342 1852 350 L1852 366 C1720 358 1540 358 1460 366Z" fill="#fffaf2" stroke="#5b3a2a" stroke-width="1.8"/>';

  // Lucecitas de la guirnalda
  var glights = '';
  for (var gi = 0; gi < 10; gi++) {
    var gx = 1478 + gi * 38, gy = 142 + Math.sin(gi * 0.72) * 16;
    var gc = gi % 3 === 0 ? '#ffd98a' : (gi % 3 === 1 ? '#f6a8c0' : '#c9f2e6');
    glights += '<circle cx="' + gx + '" cy="' + f(gy) + '" r="3.6" fill="' + gc + '"/>';
  }
  winInnerM += '<g class="a-twinkle" style="animation-delay:-.7s">' + glights + '</g>';

  // MAR DE MIEL dentro de la ventana (Opción A: piel #dfba9d, SIN piercing, k-mar-head-34i-tierna)
  var marFig = '';
  // Cojín rosa suave y cobija lila estrellada (acurrucada cómodamente, sin piernas raras atrás)
  marFig += P('M1476 334 C1484 318 1550 316 1574 326 C1584 340 1580 360 1568 368 C1530 374 1488 372 1478 364Z', '#fde7ef') +
    '<path d="M1494 340 C1520 336 1548 336 1564 342" stroke="#e6b9c9" stroke-width="2" fill="none"/>';
  // Melena larga atrás
  marFig += '<g clip-path="url(#s0304-mhair)"><use href="#k-mar-hair-back" x="1532" y="176" width="144" height="288"/></g>';
  // Cobija lila con estrellitas cubriendo sus piernas recogidas
  marFig += P('M1664 320 C1704 312 1776 318 1838 328 L1842 384 C1780 390 1704 388 1660 380 C1650 364 1652 338 1664 320Z', '#b99ee6') +
    '<path d="M1664 320 C1704 312 1776 318 1838 328" fill="none" stroke="#e8dcf8" stroke-width="2.6" opacity=".75"/>' +
    '<circle cx="1710" cy="342" r="2.8" fill="#f7c631"/><circle cx="1760" cy="364" r="2.8" fill="#f7c631"/><circle cx="1802" cy="342" r="2.8" fill="#f7c631"/>';
  // Brazo DERECHO de Mar (lejano; pulsera morada en su muñeca derecha)
  // v3: brazo DERECHO (lejano, pulsera): codo apoyado en el cojín, la mano sostiene el teléfono por detrás
  marFig += "<g transform=\"translate(1610 296) scale(0.6)\"><g class=\"k-arm\"><g fill=\"#5b3a2a\" stroke=\"#5b3a2a\" stroke-width=\"6\" stroke-linejoin=\"round\"><path d=\"M-13.5 0 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z\"/><path d=\"M-9.8 -6 L-44.8 51.8 A9.5 9.5 0 0 0 -28.9 62.1 L9.5 6.5 A11.5 11.5 0 1 0 -9.8 -6Z\"/><path d=\"M-30.5 49.5 L-47.7 34.7 A10.1 10.1 0 0 0 -60.4 50.3 L-42.5 64.2 A9.5 9.5 0 1 0 -30.5 49.5Z\"/><path d=\"M-48.5 34.2 L-86 7.6 A7 7 0 0 0 -94.8 18.4 L-61.2 49.7 A10.1 10.1 0 1 0 -48.5 34.2Z\"/></g><g fill=\"#dfba9d\"><path d=\"M-13.5 0 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z\"/><path d=\"M-9.8 -6 L-44.8 51.8 A9.5 9.5 0 0 0 -28.9 62.1 L9.5 6.5 A11.5 11.5 0 1 0 -9.8 -6Z\"/><path d=\"M-30.5 49.5 L-47.7 34.7 A10.1 10.1 0 0 0 -60.4 50.3 L-42.5 64.2 A9.5 9.5 0 1 0 -30.5 49.5Z\"/><path d=\"M-48.5 34.2 L-86 7.6 A7 7 0 0 0 -94.8 18.4 L-61.2 49.7 A10.1 10.1 0 1 0 -48.5 34.2Z\"/></g><path d=\"M-2.9 18.3 L-31.7 60\" stroke=\"#c9a082\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M-48.5 54.8 L-84.5 22.9\" stroke=\"#c9a082\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"-4\" cy=\"-5\" r=\"5\" fill=\"#eed0b8\" opacity=\".55\"/><path d=\"M-34.9 46.9 Q-37.4 52.4 -41.5 47.9\" fill=\"none\" stroke=\"#a87c60\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(-88.4 14.6) rotate(-150.8)\"><g transform=\"scale(0.92)\"><path d=\"M-1 -11 C9 -14 24 -14 30 -6 C34 1 32 11 23 13 C13 15 4 13 -1 10Z\" fill=\"#dfba9d\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M5 -9 C6 -21 16 -25 20 -17 C21 -12 16 -8 12 -7\" fill=\"#dfba9d\" stroke=\"#5b3a2a\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 2 L30 3 M18 7 L27 9 M22 -3 L31 -3\" stroke=\"#a87c60\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"0\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/><ellipse cx=\"30\" cy=\"5\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/><ellipse cx=\"28.5\" cy=\"10\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/></g></g><g transform=\"translate(-85.3 17.1) rotate(-140.8)\"><path d=\"M0 -9.5 Q3 0 0 9.5\" fill=\"none\" stroke=\"#5c3590\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><path d=\"M0 -9.5 Q3 0 0 9.5\" fill=\"none\" stroke=\"#9b72d4\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-dasharray=\"2.6 2.2\"/></g></g></g>";
  // Corpiño del vestido negro
  marFig += P('M1576 286 C1606 282 1646 290 1676 306 C1696 318 1708 334 1708 352 C1686 362 1646 362 1610 358 C1586 356 1570 348 1564 334 C1560 318 1564 298 1576 286Z', 'url(#k-dress-mar)') +
    '<path d="M1582 290 Q1592 304 1604 292" fill="none" stroke="#e3b23c" stroke-width="1.3"/>';
  // Cabeza de Mar Opción A mirando a la izquierda con sonrisa tierna (sin piercing)
  marFig += '<use href="#k-mar-head-34i-tierna" x="1532" y="176" width="144" height="168"/>';
  // Pulsera morada en muñeca DERECHA (brazo lejano) + mano derecha sosteniendo borde del teléfono
  // Celular brillante de Mar (se intuye sobrecito nublado por el viento en la pantalla)
  marFig += '<g transform="translate(1538 306) rotate(14)">' +
    P('M-11 -21 L11 -21 C13.5 -21 15 -19.5 15 -17 L15 17 C15 19.5 13.5 21 11 21 L-11 21 C-13.5 21 -15 19.5 -15 17 L-15 -17 C-15 -19.5 -13.5 -21 -11 -21Z', '#e8d6f2', ' stroke="' + INK + '" stroke-width="2.1"') +
    '<rect x="-8.5" y="-17.5" width="17" height="33" rx="2.5" fill="#fff7e2"/>' +
    '<path d="M-5 -3 L5 -3 L5 4 L-5 4 Z M-5 -3 L0 1 L5 -3" fill="none" stroke="#9b84c0" stroke-width="1.2" opacity=".85"/>' +
    '<circle cx="2" cy="1" r="3.5" fill="#d4e2f8" opacity=".7"/>' +
    '</g>';
  // Brazo IZQUIERDO de Mar (cercano; moña negra + anillo floral + uñas vino)
  // v3: brazo IZQUIERDO (cercano, moña negra; sin anillo: aún es octubre de 2025): codo en el cojín, agarra el teléfono por abajo
  marFig += "<g transform=\"translate(1598 304) scale(0.6)\"><g class=\"k-arm\"><g fill=\"#5b3a2a\" stroke=\"#5b3a2a\" stroke-width=\"6\" stroke-linejoin=\"round\"><path d=\"M-13.5 0 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z\"/><path d=\"M-9.6 -6.4 L-47.9 51.4 A9.5 9.5 0 0 0 -32.4 62.4 L9.2 6.9 A11.5 11.5 0 1 0 -9.6 -6.4Z\"/><path d=\"M-34.4 49 L-47.3 39.7 A10.1 10.1 0 0 0 -58.5 56.5 L-45 64.8 A9.5 9.5 0 1 0 -34.4 49Z\"/><path d=\"M-48.4 39 L-76.7 23.8 A7 7 0 0 0 -84.4 35.4 L-59.6 55.7 A10.1 10.1 0 1 0 -48.4 39Z\"/></g><g fill=\"#dfba9d\"><path d=\"M-13.5 0 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z\"/><path d=\"M-9.6 -6.4 L-47.9 51.4 A9.5 9.5 0 0 0 -32.4 62.4 L9.2 6.9 A11.5 11.5 0 1 0 -9.6 -6.4Z\"/><path d=\"M-34.4 49 L-47.3 39.7 A10.1 10.1 0 0 0 -58.5 56.5 L-45 64.8 A9.5 9.5 0 1 0 -34.4 49Z\"/><path d=\"M-48.4 39 L-76.7 23.8 A7 7 0 0 0 -84.4 35.4 L-59.6 55.7 A10.1 10.1 0 1 0 -48.4 39Z\"/></g><path d=\"M-16.1 9.9 L-44.9 53.2\" stroke=\"#c9a082\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M-42.7 47.7 L-71.8 30.7\" stroke=\"#c9a082\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"-4\" cy=\"-5\" r=\"5\" fill=\"#eed0b8\" opacity=\".55\"/><path d=\"M-38.2 46.6 Q-40.9 52.1 -45.3 47.9\" fill=\"none\" stroke=\"#a87c60\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(-78.3 31.1) rotate(-128.3)\"><g transform=\"scale(0.92)\"><path d=\"M-1 11 C8 14 19 13 23 6 C26 0 25 -9 18 -12 C11 -14 3 -13 -1 -10Z\" fill=\"#dfba9d\" stroke=\"#5b3a2a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M5 9 C8 19 17 20 19 12 C20 8 16 6 12 6\" fill=\"#dfba9d\" stroke=\"#5b3a2a\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 8 C18 4 18 -4 14 -8 M8 6 C11 2 11 -4 8 -8\" fill=\"none\" stroke=\"#a87c60\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"22\" cy=\"0\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/><ellipse cx=\"22\" cy=\"-5\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/><ellipse cx=\"20.5\" cy=\"-10\" rx=\"1.6\" ry=\"1.9\" fill=\"#7a1f2e\"/></g></g><g transform=\"translate(-75 33.3) rotate(-146.3)\"><path d=\"M0 -9.5 Q3 0 0 9.5\" fill=\"none\" stroke=\"#1f1a1c\" stroke-width=\"4.6\" stroke-linecap=\"round\"/></g></g></g>";

  marHouse += '<g clip-path="url(#s0304-winM)">' + winInnerM + '<g filter="url(#k-fig)">' + marFig + '</g>' +
    '<circle cx="1552" cy="304" r="64" fill="url(#s0304-screen)" opacity=".55"/>' +
    // Cortinas translúcidas suaves en los bordes
    P('M1462 96 L1492 96 C1488 168 1494 230 1480 286 C1472 324 1482 368 1476 400 L1462 400Z', 'url(#s0304-curtM)', ' stroke="' + INK + '" stroke-width="1.8"') +
    P('M1850 96 L1812 96 C1818 168 1806 230 1824 286 C1832 324 1816 368 1826 400 L1850 400Z', 'url(#s0304-curtM)', ' stroke="' + INK + '" stroke-width="1.8"') +
    '</g>';
  // Marco de la ventana superior de Mar + alféizar arriba de y=420
  marHouse += '<g filter="url(#k-fig)">' +
    '<path d="M1462 152 Q1462 96 1522 96 L1790 96 Q1850 96 1850 152 L1850 400 L1462 400Z" fill="none" stroke="#8c5a3c" stroke-width="14"/>' +
    '<path d="M1462 152 Q1462 96 1522 96 L1790 96 Q1850 96 1850 152 L1850 400 L1462 400Z" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M1442 400 L1868 400 L1876 418 L1434 418Z" fill="#a06a44" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    // Pequeña macetita discreta arriba en el extremo derecho del sill (y<400)
    '<path d="M1806 400 L1810 378 L1838 378 L1842 400Z" fill="#d97b43" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<use href="#k-girasol-planta" x="1802" y="294" width="40" height="106"/>' +
    '</g>';
  o += marHouse;

  /* ---------------- 6. EL AMIGO ALADO (pajarito mensajero azul pizarra y crema posado en el alféizar) ---------------- */
  var bird = '<g transform="translate(1436 336) scale(1.14)">' +
    '<g filter="url(#k-fig)">' +
    // patitas sujetando el borde del alféizar (local y=56 -> global y=400)
    '<path d="M18 42 L14 56 M28 42 L30 56 M10 56 L19 56 M26 56 L35 56" stroke="#c98e46" stroke-width="2.8" stroke-linecap="round"/>' +
    // cola alzada graciosa
    P('M12 24 L-16 8 L-10 22 L-18 24 L4 34Z', '#3b537d') +
    // cuerpo gordito azul pizarra
    P('M6 12 C6 -6 36 -8 42 12 C46 28 36 44 20 44 C4 44 2 28 6 12Z', 'url(#s0304-bird)') +
    // pecho crema lunar
    P('M22 10 C34 8 42 16 40 28 C38 38 28 43 18 41 C14 34 16 18 22 10Z', '#f6eed6', ' stroke="none"') +
    // bolsita/cintita dorada de mensajero cruzada en el pecho
    '<path d="M16 18 Q28 24 38 18" fill="none" stroke="#d9962b" stroke-width="2.6" stroke-linecap="round"/>' +
    '<circle cx="28" cy="22" r="3" fill="#ffd98a" stroke="#8a5a1e" stroke-width="1"/>' +
    // ala derecha recogida pero ligeramente abierta con puntas crema
    P('M10 14 C-4 10 -8 24 4 32 C14 36 22 28 20 18Z', '#5a78ab') +
    '<path d="M-2 22 C3 24 10 24 15 21 M0 28 C5 29 11 28 15 26" fill="none" stroke="#dbe8ff" stroke-width="1.8" stroke-linecap="round"/>' +
    // cabecita redonda + copetito de plumas
    P('M14 -14 C14 -28 38 -28 40 -12 C42 2 32 10 22 10 C12 10 12 -2 14 -14Z', 'url(#s0304-bird)') +
    P('M18 -24 C12 -34 20 -36 24 -26 C26 -35 34 -33 30 -24Z', '#4d6896') +
    // mejilla crema y rubor
    '<ellipse cx="32" cy="-7" rx="8" ry="6" fill="#f6eed6" opacity=".85"/>' +
    '<ellipse cx="30" cy="-5" rx="4" ry="2.4" fill="#f29b9b" opacity=".65"/>' +
    // ojito tierno mirando hacia Mar (derecha)
    '<circle cx="33" cy="-14" r="4.2" fill="#2b1d16"/>' +
    '<circle cx="34.4" cy="-15.4" r="1.5" fill="#fff"/>' +
    '<circle cx="31.8" cy="-12.5" r=".7" fill="#fff"/>' +
    // piquito abierto suavemente susurrando hacia la derecha
    P('M39 -15 L50 -13 L40 -10Z', '#f5b841', OLt) +
    P('M39 -10 L48 -8 L39 -7Z', '#d9962b', OLt) +
    '</g>' +
    // brillito dorado en el pico y notas de susurro hacia el oído de Mar
    '<g class="a-twinkle"><use href="#k-destello" x="42" y="-22" width="18" height="18"/></g>' +
    '<path d="M54 -12 Q64 -16 74 -12 M56 -4 Q68 -4 78 2" fill="none" stroke="#ffe7a8" stroke-width="2" stroke-linecap="round" opacity=".85" filter="url(#k-glow)"/>' +
    '</g>';
  o += bird;

  /* ---------------- 7. RÁFAGAS DE VIENTO NOCTURNO GHIBLI + LOS 3 FAROLITOS + CHISPA ---------------- */
  // Espirales de viento travieso cruzando de izquierda a derecha (x 760..1080, y 170..420)
  var wind = '<g filter="url(#k-soft)" opacity=".75">' +
    '<path d="M760 390 C820 350 850 280 915 245 C965 218 1020 220 1065 245 C1095 262 1090 296 1058 294 C1032 292 1030 264 1052 256" fill="none" stroke="url(#s0304-wind)" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M810 420 C875 375 915 310 985 280 C1040 256 1110 264 1150 292" fill="none" stroke="url(#s0304-wind)" stroke-width="8" stroke-linecap="round"/>' +
    '</g>';
  wind += '<g fill="none" stroke-linecap="round">' +
    '<path d="M775 385 C830 348 860 288 920 250 C968 220 1024 226 1062 248 C1086 262 1080 288 1056 286 C1040 285 1038 266 1052 260" stroke="#d9d2f8" stroke-width="2.6" opacity=".58"/>' +
    '<path d="M800 412 C860 374 900 326 958 298 C1002 276 1044 278 1064 294 C1078 306 1072 324 1054 320 C1042 318 1042 304 1052 302" stroke="#b8aee8" stroke-width="2.2" opacity=".48"/>' +
    '<path d="M845 270 C878 232 918 208 960 198 C988 192 1012 204 1006 222 C1001 236 980 234 980 220" stroke="#e4defc" stroke-width="2.4" opacity=".52"/>' +
    '<path d="M1085 245 C1135 228 1195 232 1255 258" stroke="#c8bef4" stroke-width="2.2" opacity=".42"/>' +
    '</g>';
  o += wind;

  // Estela punteada y polvo de estrellas dorado desde el balcón hacia los 3 farolitos
  var trailPts = [[844, 490], [872, 392], [898, 294], [964, 240], [1052, 224], [1142, 236], [1222, 258], [1292, 286]];
  o += '<path d="' + sm(trailPts) + '" fill="none" stroke="#ffd98a" stroke-width="2" stroke-dasharray="3 9" opacity=".48"/>';

  // Polvo de estrellas desprendiéndose del 1er y 2do farolito deshechos por el viento
  var dust = '';
  for (var di = 0; di < 38; di++) {
    var t = di / 37;
    var bx = 885 + t * 265 + (rnd() - .5) * 34;
    var by = 290 - Math.sin(t * Math.PI) * 70 + (rnd() - .5) * 36;
    var dr = 1.1 + rnd() * 2.3;
    var dop = 0.35 + rnd() * 0.55;
    dust += '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="' + f(dr) + '" fill="' + (di % 3 === 0 ? '#fff6d8' : '#ffd573') + '" opacity="' + f(dop) + '"/>';
  }
  o += '<g>' + dust + '</g>';

  // 1er Farolito ("Hola") — inclinado y comenzando a soltar chispas de luz en la brisa
  o += '<g class="a-glow"><circle cx="892" cy="296" r="64" fill="url(#k-honey-glow)" opacity=".55"/></g>';
  o += '<g transform="translate(892 296) rotate(22)"><g class="a-float" opacity=".74"><use href="#k-farolito" x="-26" y="-36" width="52" height="72"/></g></g>';
  o += '<g class="a-twinkle"><use href="#k-destello" x="920" y="256" width="16" height="16"/><use href="#k-destello" x="944" y="274" width="14" height="14"/></g>';

  // 2do Farolito ("Holaa") — medio deshecho en el remolino del viento y polvo de estrellas dorado
  o += '<g class="a-glow" style="animation-delay:-1.4s"><circle cx="1056" cy="228" r="76" fill="url(#k-honey-glow)" opacity=".48"/></g>';
  o += '<g transform="translate(1056 228) rotate(36)"><g class="a-float" style="animation-delay:-1.4s" opacity=".46">' +
    '<path d="M-12 -24 L12 -24 L12 -18 L-12 -18Z" fill="#8c5a3c" opacity=".7"/>' +
    '<path d="M-14 -18 C-26 -4 -24 18 -10 26 L6 26 C12 18 14 4 8 -14Z" fill="#ffd98a" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="10 4"/>' +
    '<path d="M0 -18 L-2 26 M-8 -16 C-14 0 -12 16 -6 26" fill="none" stroke="#e8a830" stroke-width="1.4"/>' +
    '<path d="M12 -10 Q24 -14 34 -8 M14 4 Q28 0 38 10 M6 20 Q18 22 28 30" fill="none" stroke="#fff3c4" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 6"/>' +
    '</g></g>';
  o += '<g class="a-twinkle" style="animation-delay:-0.9s">' +
    '<use href="#k-destello" x="1084" y="192" width="20" height="20"/>' +
    '<use href="#k-destello" x="1108" y="232" width="16" height="16"/>' +
    '<use href="#k-destello" x="1028" y="206" width="14" height="14"/>' +
    '<circle cx="1078" cy="222" r="3" fill="#fff4c4"/><circle cx="1096" cy="212" r="2.2" fill="#ffd98a"/><circle cx="1092" cy="242" r="2.6" fill="#ffe7a8"/>' +
    '</g>';

  // 3er Farolito (junto a la ventana de Mar): florece como una flor dorada y da a luz a CHISPA!
  o += '<g class="a-glow" style="animation-delay:-.8s"><circle cx="1312" cy="286" r="126" fill="url(#k-honey-glow)"/></g>';
  o += '<g filter="url(#k-glow)">' +
    // 4 pétalos dorados abriéndose hacia arriba
    '<path d="M1291 284 Q1258 274 1252 240 Q1291 262 1305 284Z" fill="#ffd98a" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M1305 284 Q1291 266 1289 224 Q1310 252 1319 284Z" fill="#ffd98a" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M1319 284 Q1333 266 1335 224 Q1314 252 1305 284Z" fill="#ffd98a" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M1333 284 Q1366 274 1372 240 Q1333 262 1319 284Z" fill="#ffd98a" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    // base del farolito abierto
    '<path d="M1281 282 C1274 306 1285 330 1296 336 L1328 336 C1339 330 1350 306 1343 282Z" fill="#ffd98a" stroke="' + INK + '" stroke-width="2.2"/>' +
    '<path d="M1312 282 L1312 336 M1296 284 C1291 304 1295 324 1302 336 M1328 284 C1333 304 1329 324 1322 336" stroke="#e8a830" stroke-width="1.6" fill="none"/>' +
    '<path d="M1296 336 L1328 336 L1326 343 L1298 343Z" fill="#8c5a3c" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M1312 343 L1312 358" stroke="#d97b43" stroke-width="2"/>' +
    '<ellipse cx="1312" cy="280" rx="28" ry="9" fill="#fff6d8"/>' +
    '</g>';
  // Rayos de nacimiento + Chispa viva saliendo hacia la ventana de Mar
  o += '<g class="a-twinkle" style="animation-delay:-1.2s"><path d="M1312 274 L1264 190 M1312 274 L1360 188 M1312 274 L1312 170" stroke="#fff3c4" stroke-width="2.8" stroke-linecap="round" opacity=".72"/></g>';
  o += '<g class="a-float" style="animation-delay:-.4s"><use href="#k-chispa-viva" x="1312" y="156" width="96" height="96"/></g>';
  o += '<g class="a-twinkle"><use href="#k-destello" x="1256" y="168" width="22" height="22"/></g>' +
    '<g class="a-twinkle" style="animation-delay:-1s"><use href="#k-destello" x="1372" y="196" width="18" height="18"/></g>' +
    '<g class="a-twinkle" style="animation-delay:-1.8s"><use href="#k-destello" x="1342" y="122" width="16" height="16"/></g>';

  /* ---------------- 8. VIÑETA + PAPEL ---------------- */
  o += '<rect width="2000" height="1000" fill="url(#k-vignette)" opacity=".65" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p03-04'] =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
