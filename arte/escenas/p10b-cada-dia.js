// p10b-cada-dia · Cierre del Acto I: "Cada día contigo era una aventura" (págs. 15–16)
// Acuarela panorámica luminosa Ghibli en dorado miel, terracota suave y cielo crema-rosado sin recuadros duros:
// 1) Abajo-izq (x 100-650, y 430-920): Gym juntos + Chispa levantando una diminuta pesa dorada.
// 2) Centro (x 660-1340, sin caras en lomo x 950-1050): Pintándose el cabello juntos frente al espejo iluminado.
// 3) Arriba-der (x 1280-1940, y 70-620, sobre R): Teatro juntos tomados de la mano + primeros pétalos/brote de girasol.
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60' };
  var LILA = '#b79be0', LILA_D = '#8f72c4', LILA_L = '#e2d4f8';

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
      o += '<circle cx="8.4" cy="5.4" r="3.1" fill="#fff2a8" stroke="' + INK + '" stroke-width="1.1"/><circle cx="8.4" cy="5.4" r="1.3" fill="#f5b841"/>';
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
      '<circle cx="1" cy="0" r="6.2" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/>' +
      '<circle cx="1" cy="0" r="3.8" fill="#f4f6f9"/></g>';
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
  function starPoly(cx, cy, R, r, rot) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + (rot || 0) + i * Math.PI / 5, rr = i % 2 ? r : R;
      d += (i ? ' L' : 'M') + f(cx + Math.cos(a) * rr) + ' ' + f(cy + Math.sin(a) * rr);
    }
    return d + 'Z';
  }
  function petal(x, y, rot, s, col) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<path d="M0 -18 C8 -10 9 6 0 18 C-9 6 -8 -10 0 -18Z" fill="' + (col || '#f7c631') + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M0 -12 L0 10" stroke="#e09a24" stroke-width="1.5" stroke-linecap="round" opacity=".65"/></g>';
  }
  function dumbbell(x, y, ang, sc, col) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + (sc || 1) + ')">' +
      '<rect x="-24" y="-4" width="48" height="8" rx="3" fill="#b4bac4" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<rect x="-32" y="-13" width="12" height="26" rx="4" fill="' + (col || '#4e4756') + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<rect x="20" y="-13" width="12" height="26" rx="4" fill="' + (col || '#4e4756') + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<rect x="-38" y="-9" width="7" height="18" rx="3" fill="#70667a" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="31" y="-9" width="7" height="18" rx="3" fill="#70667a" stroke="' + INK + '" stroke-width="2"/></g>';
  }

  /* ---------------- DEFS ---------------- */
  var o = '<defs>' +
    '<linearGradient id="s10b-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6ea"/><stop offset=".38" stop-color="#fde3c2"/><stop offset=".72" stop-color="#f8cea8"/><stop offset="1" stop-color="#fbe6be"/></linearGradient>' +
    '<radialGradient id="s10b-sun" cx=".42" cy=".42" r=".65"><stop offset="0" stop-color="#fffdf6" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe8b0" stop-opacity=".5"/><stop offset="1" stop-color="#f7c278" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10b-wash1"><stop offset="0" stop-color="#fff8eb" stop-opacity=".92"/><stop offset=".55" stop-color="#fff3de" stop-opacity=".55"/><stop offset="1" stop-color="#fff3de" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10b-wash2"><stop offset="0" stop-color="#f5c69a" stop-opacity=".52"/><stop offset=".6" stop-color="#f6cea4" stop-opacity=".24"/><stop offset="1" stop-color="#f6cea4" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10b-calmL" cx="310" cy="210" r="390" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffaf0" stop-opacity=".86"/><stop offset=".65" stop-color="#fff2dd" stop-opacity=".46"/><stop offset="1" stop-color="#fff2dd" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10b-calmR" cx="1680" cy="805" r="400" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffaf0" stop-opacity=".9"/><stop offset=".65" stop-color="#fde8bf" stop-opacity=".52"/><stop offset="1" stop-color="#fde8bf" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10b-honey"><stop offset="0" stop-color="#fff6cc" stop-opacity=".95"/><stop offset=".45" stop-color="#f7c644" stop-opacity=".42"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s10b-gymwin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f4fb"/><stop offset=".52" stop-color="#fff4d6"/><stop offset="1" stop-color="#fad398"/></linearGradient>' +
    '<linearGradient id="s10b-mirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset=".48" stop-color="#eef5fa"/><stop offset="1" stop-color="#fdebd6"/></linearGradient>' +
    '<linearGradient id="s10b-curtL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#69141d"/><stop offset=".32" stop-color="#a82832"/><stop offset=".6" stop-color="#c93f42"/><stop offset="1" stop-color="#7a1b24"/></linearGradient>' +
    '<linearGradient id="s10b-curtR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a1b24"/><stop offset=".4" stop-color="#c93f42"/><stop offset=".68" stop-color="#a82832"/><stop offset="1" stop-color="#69141d"/></linearGradient>' +
    '<linearGradient id="s10b-stage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c1b2e"/><stop offset=".6" stop-color="#5b283a"/><stop offset="1" stop-color="#8c443c"/></linearGradient>' +
    '<linearGradient id="s10b-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8d6" stop-opacity=".75"/><stop offset=".6" stop-color="#ffe294" stop-opacity=".34"/><stop offset="1" stop-color="#ffd070" stop-opacity=".06"/></linearGradient>' +
    '<radialGradient id="s10b-grade" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#fff3e0"/><stop offset="1" stop-color="#eed0aa"/></radialGradient>' +
    '</defs>';

  /* =========================== FONDO ACUARELA SUAVE GHIBLI =========================== */
  o += '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s10b-sky)"/>';
  o += '<circle cx="980" cy="430" r="700" fill="url(#s10b-sun)"/>';
  // veladuras suaves de acuarela en durazno, miel y crema (bordes difuminados sin óvalos duros)
  o += '<ellipse cx="420" cy="640" rx="460" ry="260" fill="url(#s10b-wash2)"/>';
  o += '<ellipse cx="1050" cy="540" rx="520" ry="280" fill="url(#s10b-wash2)"/>';
  o += '<ellipse cx="360" cy="870" rx="420" ry="150" fill="url(#s10b-wash1)"/>';
  o += '<ellipse cx="1000" cy="790" rx="480" ry="165" fill="url(#s10b-wash1)"/>';
  o += '<ellipse cx="1660" cy="790" rx="460" ry="180" fill="url(#s10b-wash1)"/>';

  // nubes lejanas derivando suavemente en la parte superior (fuera de L)
  o += '<g class="a-drift" style="animation-delay:-7s" opacity=".78"><use href="#k-nube-1" x="650" y="65" width="240" height="127"/></g>';
  o += '<g class="a-drift" style="animation-delay:-21s" opacity=".74"><use href="#k-nube-2" x="1080" y="92" width="210" height="97"/></g>';

  // cinta fluida de luz dorada conectando las tres escenas (Gym → Cabello → Teatro → Girasol)
  var ribbon = [[260, 815], [560, 745], [780, 625], [1000, 565], [1230, 525], [1480, 555], [1740, 585]];
  o += '<path d="' + sm(ribbon) + '" fill="none" stroke="#fff4c4" stroke-width="34" stroke-linecap="round" opacity=".32" filter="url(#k-soft)"/>';
  o += '<path d="' + sm(ribbon) + '" fill="none" stroke="#ffd873" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 14" opacity=".64"/>';

  /* =========================== 1. ABAJO-IZQUIERDA: GYM JUNTOS (x 100-650, y 430-920) =========================== */
  var gymBg = '';
  // Ventanal arqueado luminoso con cielo matutino y copitas verdes suaves afuera
  gymBg += '<path d="M128 776 L128 552 C128 450 242 430 348 430 C454 430 568 450 568 552 L568 776Z" fill="url(#s10b-gymwin)"/>';
  gymBg += '<path d="M132 762 C180 710 240 700 310 718 C380 735 450 695 564 725 L564 776 L132 776Z" fill="#a9d17a" opacity=".48"/>';
  gymBg += '<path d="M128 776 L128 552 C128 450 242 430 348 430 C454 430 568 450 568 552 L568 776" fill="none" stroke="#c89262" stroke-width="6" opacity=".7"/>';
  gymBg += '<path d="M348 430 L348 776 M128 598 L568 598" stroke="#d4a072" stroke-width="4" opacity=".55"/>';
  // haces cálidos de sol entrando al gym
  gymBg += '<path d="M190 465 L455 465 L595 855 L110 855Z" fill="#fff8de" opacity=".24"/>';
  // piso cálido de madera suave y colchoneta lavanda
  gymBg += '<ellipse cx="355" cy="842" rx="255" ry="60" fill="#e5af7a" opacity=".82"/>';
  gymBg += '<path d="M140 842 L570 842 M165 862 L545 862" stroke="#c98e58" stroke-width="2.5" opacity=".45"/>';
  gymBg += '<rect x="198" y="836" width="304" height="32" rx="14" fill="#9c80c4" opacity=".86"/>';
  o += '<g filter="url(#k-gouache-lite)">' + gymBg + '</g>';

  // --- Alejandro en el Gym (pose viva haciendo curl con mancuernas, mirando hacia Mar) ---
  var gAle = '';
  gAle += P(tube([[92, 340], [82, 416], [76, 480]], 40, 30), ALE.skin);
  gAle += P(tube([[142, 340], [154, 416], [160, 480]], 40, 30), ALE.skin);
  gAle += P('M72 308 L162 308 L172 378 L124 380 L117 346 L110 380 L64 378Z', '#2d2934');
  gAle += P('M60 472 L96 472 L100 494 L50 494 C44 484 50 474 60 472Z', '#fbf7ef');
  gAle += P('M140 472 L178 472 C188 474 192 486 186 494 L138 494Z', '#fbf7ef');
  // brazo IZQUIERDO (lejano) levantando mancuerna + RELOJ PLATEADO
  gAle += P(tube([[156, 224], [198, 228], [220, 174]], 32, 26), ALE.skin);
  gAle += watch(212, 188, 24);
  gAle += dumbbell(226, 164, -14, .84, '#423c4a');
  gAle += hand(224, 166, -76, ALE, 1.12, false);
  // torso deportivo
  gAle += P('M108 174 L132 174 L134 214 Q120 222 106 214Z', ALE.skin);
  gAle += P('M84 202 C104 194 138 194 156 204 C168 214 170 264 164 316 C140 326 98 326 74 316 C68 264 70 214 84 202Z', '#2a2630');
  gAle += '<path d="M98 202 Q120 220 142 202" fill="none" stroke="#4f4858" stroke-width="3" stroke-linecap="round"/>';
  gAle += '<use href="#k-ale-head-34-risa" x="0" y="0" width="240" height="280"/>';
  // brazo DERECHO (cercano) + MANILLA NEGRA + mancuerna
  gAle += P(tube([[82, 224], [48, 264], [80, 294]], 34, 28), ALE.skin);
  gAle += blackBand(70, 286, -42);
  gAle += dumbbell(96, 302, 18, .85, '#423c4a');
  gAle += hand(86, 298, 16, ALE, 1.14, true);
  o += '<g transform="translate(175 548) scale(.56)" filter="url(#k-fig)">' + gAle + '</g>';

  // --- Mar de Miel en el Gym (top deportivo lila suave para que destaque su coleta y arete estrella!) ---
  var gMar = '';
  // coleta ondulada detrás (deja oreja izquierda con arete estrella visible)
  gMar += P('M162 84 C202 74 232 106 226 154 C222 198 238 236 216 272 C202 286 184 278 180 256 C176 226 174 192 164 150 C158 122 152 100 162 84Z', '#171319');
  gMar += '<path d="M190 106 C208 146 198 196 208 244" fill="none" stroke="#443c4a" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>';
  gMar += '<ellipse cx="164" cy="92" rx="8" ry="11" fill="#1c181a" stroke="' + INK + '" stroke-width="2.2"/>';
  // piernas en pose dinámica (leggings oscuro-ciruela + tenis blancos)
  gMar += P(tube([[102, 342], [90, 416], [84, 482]], 38, 28), '#3b314a');
  gMar += P(tube([[138, 342], [154, 414], [164, 482]], 38, 28), '#493c5c');
  gMar += P('M64 474 L100 474 L102 494 L54 494 C48 486 54 476 64 474Z', '#fbf7ef');
  gMar += P('M146 474 L182 474 C190 476 194 486 188 494 L144 494Z', '#fbf7ef');
  // brazo IZQUIERDO (lejano al mirar a la izq.) + MOÑA NEGRA + ANILLO FLORAL + UÑAS BURDEOS
  gMar += P(tube([[82, 224], [38, 236], [14, 184]], 26, 22), MAR.sh);
  gMar += blackBand(22, 198, -24);
  gMar += dumbbell(8, 174, 16, .76, '#7a5eb0');
  gMar += hand(10, 176, -108, MAR, 1.08, true, true, true);
  // cintura + top deportivo LILA SUAVE (contrasta hermoso con la coleta negra y la ventana!)
  gMar += P('M108 174 L132 174 L133 216 Q120 223 107 216Z', MAR.skin);
  gMar += P('M84 294 C104 300 136 300 156 294 L162 344 C138 352 102 352 78 344Z', '#3b314a');
  gMar += P('M86 212 L102 208 C110 220 130 220 138 208 L154 212 C164 232 164 264 158 292 C136 298 104 298 82 292 C78 264 78 234 86 212Z', LILA);
  gMar += '<path d="M88 230 C86 254 86 276 88 290" fill="none" stroke="' + LILA_L + '" stroke-width="6" opacity=".45" stroke-linecap="round"/>';
  // cabeza Opción A + arete estrella visible
  gMar += '<use href="#k-mar-head-34i-risa" x="0" y="0" width="240" height="280"/>';
  // brazo DERECHO (cercano) + MANILLA MORADA + UÑAS BURDEOS
  gMar += P(tube([[154, 224], [190, 266], [156, 294]], 27, 22), MAR.skin);
  gMar += purpleBand(166, 286, 42);
  gMar += dumbbell(142, 302, -16, .76, '#7a5eb0');
  gMar += hand(148, 296, 164, MAR, 1.08, false, true, false);
  o += '<g transform="translate(362 558) scale(.54)" filter="url(#k-fig)">' + gMar + '</g>';

  // --- Chispa esforzada levantando una diminuta pesa dorada! ---
  o += '<circle cx="578" cy="760" r="60" fill="url(#s10b-honey)" class="a-glow"/>';
  o += '<g class="a-float" style="animation-delay:-.8s">' +
    '<use href="#k-chispa-viva" x="540" y="702" width="74" height="74"/>' +
    '<g transform="translate(577 776)">' +
    '<rect x="-17" y="-2.5" width="34" height="5" rx="2" fill="#e6b032" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<circle cx="-19" cy="0" r="7.5" fill="#f7c631" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<circle cx="19" cy="0" r="7.5" fill="#f7c631" stroke="' + INK + '" stroke-width="1.8"/>' +
    '</g>' +
    '<path d="M614 720 C618 727 619 732 615 735 C611 734 611 727 614 720Z" fill="#bfe4ff" stroke="#6f9fc4" stroke-width="1.4"/>' +
    '<path d="M542 722 l-6 -4 M541 728 l-7 0" stroke="#d97b43" stroke-width="2" stroke-linecap="round"/>' +
    '</g>';

  /* =========================== 2. CENTRO: PINTÁNDOSE EL CABELLO JUNTOS (x 660-1340, sin caras en x 950-1050) =========================== */
  // Tapete redondo acogedor que asienta sus pies naturalmente sobre la escena
  o += '<g filter="url(#k-gouache-lite)">' +
    '<ellipse cx="1000" cy="698" rx="310" ry="68" fill="#f2cda0" opacity=".88"/>' +
    '<ellipse cx="1000" cy="698" rx="270" ry="52" fill="#fae2c0" stroke="#d9a472" stroke-width="3" stroke-dasharray="10 8" opacity=".85"/>' +
    '</g>';
  o += '<circle cx="1000" cy="400" r="245" fill="url(#s10b-honey)" opacity=".4"/>';

  // Espejo amplio en arco con bombillas cálidas centrado en x=1000 (x 904-1096, cero caras dentro de x 950-1050)
  var mirr = '';
  mirr += P('M904 252 C904 212 945 196 1000 196 C1055 196 1096 212 1096 252 L1096 525 L904 525Z', '#a66b46');
  mirr += P('M922 262 C922 228 955 214 1000 214 C1045 214 1078 228 1078 262 L1078 512 L922 512Z', 'url(#s10b-mirror)');
  mirr += '<path d="M942 292 L1035 234 M946 332 L1056 264 M958 430 L1056 372" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity=".68"/>';
  // mesita de tocador
  mirr += P('M904 556 L918 556 L917 668 L905 668Z', '#6f4530') + P('M1082 556 L1096 556 L1095 668 L1083 668Z', '#6f4530');
  mirr += '<path data-superficie="tocador" d="M868 514 L1132 514 L1148 548 L852 548Z" fill="#b87a52"' + OL + '/>';
  mirr += P('M852 548 L1148 548 L1147 560 L853 560Z', '#9c6440');
  mirr += P('M880 560 L900 560 L896 688 L880 688Z', '#8c5a3c') + P('M1100 560 L1120 560 L1120 688 L1104 688Z', '#8c5a3c');
  // tazones de tinte, brochitas y frasco sobre la mesa
  mirr += '<ellipse cx="967" cy="537" rx="22" ry="5" fill="#5b3a2a" opacity=".28"/><ellipse cx="1037" cy="537" rx="22" ry="5" fill="#5b3a2a" opacity=".28"/><g transform="translate(0 17)">';
  mirr += '<g data-apoya="tocador" data-nombre="tazón naranja">' + P('M944 494 L986 494 L980 520 L950 520Z', '#f4ede4') + '</g>' + '<ellipse cx="965" cy="494" rx="21" ry="5.5" fill="#d97b43" stroke="' + INK + '" stroke-width="2"/>';
  mirr += '<g data-apoya="tocador" data-nombre="tazón lila">' + P('M1014 494 L1056 494 L1050 520 L1020 520Z', '#f4ede4') + '</g>' + '<ellipse cx="1035" cy="494" rx="21" ry="5.5" fill="#b79be0" stroke="' + INK + '" stroke-width="2"/>';
  mirr += '<path d="M970 494 L992 460 M1030 494 L1012 458" stroke="#5b3a2a" stroke-width="4" stroke-linecap="round"/></g>';
  o += '<g filter="url(#k-fig)">' + mirr + '</g>';

  var bulbs = [
    [913, 272], [913, 336], [913, 400], [913, 464],
    [945, 214], [1000, 204], [1055, 214],
    [1087, 272], [1087, 336], [1087, 400], [1087, 464]
  ];
  bulbs.forEach(function (b, idx) {
    o += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="17" fill="url(#s10b-honey)" opacity=".58" class="a-glow" style="animation-delay:-' + f(idx * .24) + 's"/>' +
      '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="6" fill="#fffbe6" stroke="' + INK + '" stroke-width="1.6"/>';
  });

  // --- Alejandro pintándose el cabello (izquierda del espejo: pies firmes en el tapete y~688) ---
  var pAle = '';
  pAle += P(tube([[96, 336], [92, 420], [90, 496]], 42, 34), '#3d3744');
  pAle += P(tube([[140, 336], [146, 420], [150, 496]], 42, 34), '#3d3744');
  pAle += P('M72 490 L108 490 L110 510 L62 510 C56 502 62 492 72 490Z', '#f4ede4');
  pAle += P('M132 490 L168 490 C176 492 180 502 174 510 L130 510Z', '#f4ede4');
  // brazo IZQUIERDO (lejano) con RELOJ PLATEADO señalando/tocando mechón de pelo
  pAle += P(tube([[156, 224], [198, 198], [210, 146]], 32, 25), ALE.skin);
  pAle += watch(204, 162, 16);
  pAle += hand(212, 134, -76, ALE, 1.12, false);
  // camiseta + toalla crema sobre los hombros
  pAle += P('M108 174 L132 174 L134 214 Q120 222 106 214Z', ALE.skin);
  pAle += P('M84 202 C104 194 138 194 156 204 C168 214 170 280 164 342 C140 352 98 352 74 342 C68 280 70 214 84 202Z', '#2a2630');
  pAle += P('M72 206 C96 196 144 196 168 206 C178 224 180 264 172 292 C148 302 92 302 68 292 C62 262 64 224 72 206Z', '#fbf2e4');
  pAle += '<path d="M100 202 Q120 228 142 202" fill="none" stroke="#d9c6b0" stroke-width="3" stroke-linecap="round"/>';
  pAle += '<ellipse cx="146" cy="264" rx="10" ry="7" fill="#e89254" opacity=".6"/>';
  // cabeza Alejandro feliz + mechón pintado dorado-cobrizo
  pAle += '<use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>';
  pAle += '<path d="M138 72 C156 64 172 72 182 88" fill="none" stroke="#e8944a" stroke-width="6" stroke-linecap="round" opacity=".88"/>';
  // brazo DERECHO (cercano) con MANILLA NEGRA sosteniendo brochita de tinte
  pAle += P(tube([[82, 224], [60, 274], [116, 268]], 34, 27), ALE.skin);
  pAle += blackBand(104, 269, 8);
  pAle += '<path d="M126 266 L192 222" stroke="#5b3a2a" stroke-width="6" stroke-linecap="round"/>' +
    P('M186 216 L204 204 L212 216 L194 228Z', '#f5a642', OLt);
  pAle += hand(124, 268, -14, ALE, 1.14, true);
  o += '<g transform="translate(702 384) scale(.6)" filter="url(#k-fig)">' + pAle + '</g>';

  // --- Mar de Miel pintándose el cabello (derecha del espejo: pies firmes en el tapete y~688) ---
  var pMar = '';
  pMar += '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>';
  pMar += '<path d="M168 186 C182 246 174 304 182 362 M68 200 C58 256 66 312 58 362" fill="none" stroke="#c39eff" stroke-width="5" stroke-linecap="round" opacity=".78"/>';
  pMar += P(tube([[100, 340], [96, 422], [92, 498]], 38, 30), '#282230');
  pMar += P(tube([[140, 340], [146, 422], [150, 498]], 38, 30), '#282230');
  pMar += P('M72 492 L106 492 L108 512 L64 512 C58 504 64 494 72 492Z', '#efe4f8');
  pMar += P('M134 492 L168 492 C176 494 180 504 174 512 L132 512Z', '#efe4f8');
  // brazo IZQUIERDO (lejano) + MOÑA NEGRA + ANILLO FLORAL + UÑAS BURDEOS sosteniendo tazón de tinte
  pMar += P(tube([[82, 224], [38, 256], [8, 240]], 26, 22), MAR.sh);
  pMar += blackBand(18, 244, -20);
  pMar += P('M-24 218 L22 218 L14 246 L-16 246Z', '#f4ede4') + '<ellipse cx="-1" cy="218" rx="23" ry="5.5" fill="#b79be0" stroke="' + INK + '" stroke-width="2"/>';
  pMar += hand(6, 238, 172, MAR, 1.08, false, true, true);
  // vestido + toalla lila-crema sobre los hombros
  pMar += P('M108 174 L132 174 L133 216 Q120 223 107 216Z', MAR.skin);
  pMar += P('M84 212 C104 206 136 206 156 212 C164 248 164 298 160 344 C138 352 102 352 80 344 C76 298 76 248 84 212Z', '#231c22');
  pMar += P('M72 208 C96 198 144 198 168 208 C178 228 178 266 170 292 C146 302 94 302 70 292 C62 266 62 228 72 208Z', '#efe4f8');
  pMar += '<path d="M98 204 Q120 228 142 204" fill="none" stroke="#c8b4e3" stroke-width="3" stroke-linecap="round"/>';
  pMar += '<use href="#k-mar-head-34i-risa" x="0" y="0" width="240" height="280"/>';
  pMar += '<path d="M72 78 C58 92 54 114 58 136" fill="none" stroke="#b994ff" stroke-width="5" stroke-linecap="round" opacity=".82"/>';
  // brazo DERECHO (cercano) + MANILLA MORADA + UÑAS BURDEOS sosteniendo brochita alegre
  pMar += P(tube([[154, 224], [182, 268], [134, 272]], 27, 22), MAR.skin);
  pMar += purpleBand(144, 271, -8);
  pMar += '<path d="M126 268 L72 214" stroke="#5b3a2a" stroke-width="6" stroke-linecap="round"/>' +
    P('M62 204 L78 214 L70 224 L54 212Z', '#b79be0', OLt);
  pMar += hand(128, 270, 192, MAR, 1.08, true, true, false);
  o += '<g transform="translate(1152 390) scale(.58)" filter="url(#k-fig)">' + pMar + '</g>';

  // chispitas alegres de color alrededor del tocador
  var sparks = [[845, 348, '#f5a642'], [895, 294, '#b79be0'], [1105, 286, '#f7c631'], [1155, 336, '#b79be0'], [1000, 168, '#ffd873']];
  sparks.forEach(function (sp, idx) {
    o += '<g class="a-twinkle" style="animation-delay:-' + f(idx * .5) + 's">' +
      '<path d="' + starPoly(sp[0], sp[1], 11, 4.5, idx * .4) + '" fill="' + sp[2] + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/></g>';
  });

  /* =========================== 3. ARRIBA-DERECHA: TEATRO JUNTOS (x 1280-1940, y 70-620, arriba de R!) =========================== */
  var th = '';
  th += P('M1400 92 L1915 92 L1915 430 L1400 430Z', 'url(#s10b-stage)');
  th += '<path d="M1500 94 L1580 94 L1735 426 L1510 426Z" fill="url(#s10b-beam)"/>';
  th += '<path d="M1740 94 L1820 94 L1790 426 L1595 426Z" fill="url(#s10b-beam)"/>';
  th += '<ellipse cx="1660" cy="408" rx="185" ry="26" fill="#ffe49e" opacity=".48"/>';
  // siluetas gráciles de bailarines en el escenario iluminado
  th += '<g fill="#ffdf94" opacity=".88">' +
    // bailarín izq
    '<circle cx="1616" cy="274" r="13"/>' +
    '<path d="M1605 290 C1616 286 1628 290 1630 306 L1628 346 L1604 346Z"/>' +
    '<path d="M1608 344 L1600 398 M1624 344 L1634 398" stroke="#ffdf94" stroke-width="6.5" stroke-linecap="round"/>' +
    '<path d="M1604 298 Q1584 276 1574 260 M1628 296 Q1652 292 1670 304" stroke="#ffdf94" stroke-width="5.5" stroke-linecap="round" fill="none"/>' +
    // bailarina der (falda fluida)
    '<circle cx="1696" cy="278" r="12.5"/>' +
    '<path d="M1685 294 C1696 290 1708 294 1710 314 C1726 336 1736 356 1734 372 C1708 378 1678 378 1662 370 C1668 350 1676 330 1685 294Z"/>' +
    '<path d="M1688 372 L1682 402 M1706 372 L1716 400" stroke="#ffdf94" stroke-width="5.5" stroke-linecap="round"/>' +
    '<path d="M1708 300 Q1732 276 1742 258" stroke="#ffdf94" stroke-width="5" stroke-linecap="round" fill="none"/>' +
    '</g>';
  th += P('M1370 408 L1940 408 L1940 448 L1370 448Z', '#8c4b36');

  // cortinas rojas de terciopelo
  th += P('M1340 66 L1495 66 C1470 160 1445 260 1412 350 C1392 402 1384 445 1388 492 L1340 492Z', 'url(#s10b-curtL)');
  th += P('M1955 66 L1815 66 C1840 160 1865 260 1898 350 C1918 402 1926 445 1922 492 L1955 492Z', 'url(#s10b-curtR)');
  th += '<path d="M1382 88 C1398 180 1408 265 1396 340 M1428 84 C1434 168 1422 248 1404 328" fill="none" stroke="#61121a" stroke-width="3.5" opacity=".7"/>';
  th += '<path d="M1918 88 C1902 180 1892 265 1904 340 M1872 84 C1866 168 1878 248 1896 328" fill="none" stroke="#61121a" stroke-width="3.5" opacity=".7"/>';
  th += '<path d="M1344 334 Q1385 352 1414 338 M1896 338 Q1925 352 1954 334" fill="none" stroke="#f5c341" stroke-width="7" stroke-linecap="round"/>';
  th += P('M1330 60 Q1480 130 1645 86 Q1810 130 1965 60 L1965 106 Q1810 156 1645 112 Q1480 156 1330 106Z', '#9e222c');
  th += '<path d="M1334 106 Q1480 156 1645 112 Q1810 156 1962 106" fill="none" stroke="#f5c341" stroke-width="5" stroke-linecap="round"/>';
  o += '<g filter="url(#k-gouache-lite)">' + th + '</g>';

  // butacas rojas del teatro (y 440-620, bien encima de R!)
  var seats = '';
  seats += P('M1402 462 C1402 436 1506 436 1506 462 L1512 588 L1396 588Z', '#8e1e28');
  seats += P('M1556 462 C1556 436 1660 436 1660 462 L1666 588 L1550 588Z', '#8e1e28');
  seats += P('M1708 466 C1708 440 1802 440 1802 466 L1808 588 L1702 588Z', '#781822');
  o += '<g filter="url(#k-fig)">' + seats + '</g>';

  // --- La pareja sentada en las butacas rojas mirándose felices de la mano ---
  var tPair = '';
  // Alejandro sentado izquierda
  tPair += P('M1440 456 L1458 456 L1460 486 Q1449 492 1438 486Z', ALE.skin);
  tPair += P('M1416 480 C1436 472 1466 472 1482 482 C1492 494 1494 544 1488 582 L1412 582 C1408 542 1410 494 1416 480Z', '#2a252d');
  // brazo IZQUIERDO (exterior) descansando sobre el apoyabrazos + RELOJ PLATEADO bien visible
  tPair += P(tube([[1416, 492], [1394, 524], [1402, 544]], 24, 19), '#2a252d');
  tPair += watch(1400, 536, 12);
  tPair += hand(1404, 550, 88, ALE, .74, false);
  tPair += '<g transform="translate(1375 352) scale(.54)"><use href="#k-ale-head-34-tierno" x="0" y="0" width="240" height="280"/></g>';

  // Mar de Miel sentada derecha
  tPair += '<g transform="translate(1548 356) scale(.52)"><use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/></g>';
  tPair += P('M1602 458 L1618 458 L1619 488 Q1610 493 1601 488Z', MAR.skin);
  tPair += P('M1582 482 C1600 476 1624 476 1640 484 C1648 496 1650 544 1644 582 L1578 582 C1574 544 1576 496 1582 482Z', '#231c22');
  // su brazo DERECHO (exterior der.) con PULSERA MORADA + UÑAS BURDEOS sosteniendo tiquete dorado
  tPair += P(tube([[1638, 494], [1666, 524], [1658, 542]], 22, 18), MAR.skin);
  tPair += purpleBand(1660, 535, -14);
  tPair += P('M1656 540 L1688 526 L1694 542 L1662 556Z', '#f7c631', OLt);
  tPair += hand(1656, 546, 72, MAR, .72, false, true, false);
  tPair += '<g transform="translate(1548 356) scale(.52)"><use href="#k-mar-head-34i-tierna" x="0" y="0" width="240" height="280"/></g>';

  // apoyabrazos central y laterales de terciopelo, con las MANOS TOMADAS ENCIMA naturalmente!
  tPair += P('M1382 574 L1798 574 L1806 622 L1374 622Z', '#a82832');
  tPair += P('M1386 558 C1386 552 1428 552 1428 558 L1428 580 L1386 580Z', '#6e1820') +
    P('M1506 558 C1506 552 1554 552 1554 558 L1554 580 L1506 580Z', '#6e1820') +
    P('M1664 558 C1664 552 1708 552 1708 558 L1708 580 L1664 580Z', '#6e1820');
  // Brazo DERECHO de él (MANILLA NEGRA) + brazo IZQUIERDO de ella (MOÑA NEGRA + ANILLO FLORAL + UÑAS BURDEOS) tomados sobre el apoyabrazos central
  tPair += P(tube([[1478, 496], [1504, 536], [1518, 548]], 24, 19), '#2a252d');
  tPair += blackBand(1512, 544, -55);
  tPair += P(tube([[1584, 496], [1560, 536], [1542, 548]], 22, 18), MAR.skin);
  tPair += blackBand(1550, 544, 55);
  tPair += hand(1522, 550, 8, ALE, .74, true);
  tPair += hand(1534, 550, 172, MAR, .72, false, true, true);
  o += '<g filter="url(#k-fig)">' + tPair + '</g>';

  /* =========================== ANTICIPACIÓN DE GIRASOLES (FUERA DE R!) =========================== */
  var sprout = '';
  sprout += '<path d="M1294 915 C1292 865 1300 825 1306 786" fill="none" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/>';
  sprout += '<path d="M1294 915 C1292 865 1300 825 1306 786" fill="none" stroke="#6aa452" stroke-width="6.5" stroke-linecap="round"/>';
  sprout += '<g transform="translate(1295 865) rotate(-42) scale(.42)"><use href="#k-hoja-girasol" x="-60" y="-146" width="120" height="150"/></g>';
  sprout += '<g transform="translate(1300 845) rotate(48) scale(.38)"><use href="#k-hoja-girasol" x="-60" y="-146" width="120" height="150"/></g>';
  sprout += '<g transform="translate(1306 782) rotate(12)">' +
    P('M-16 0 C-26 -24 -12 -44 0 -48 C12 -44 26 -24 16 0Z', '#f7c631') +
    P('M-8 -6 C-10 -28 0 -46 8 -50 C14 -32 10 -12 4 -4Z', '#ffe066') +
    P('M-18 6 C-24 -8 -16 -22 0 -16 C16 -22 24 -8 18 6 Q0 16 -18 6Z', '#5a9a40') +
    '</g>';
  o += '<g transform="translate(1300 915)"><g class="a-sway" style="animation-delay:-1.2s"><g transform="translate(-1300 -915)" filter="url(#k-fig)">' + sprout + '</g></g></g>';

  var petals = [
    [1352, 725, 38, .9, '#f7c631'],
    [1318, 665, 52, .85, '#ffd859'],
    [1360, 610, 28, .75, '#f5b841'],
    [1795, 598, 46, .88, '#f7c631'],
    [1865, 560, 64, .95, '#ffd859'],
    [1928, 510, 34, .92, '#f5b841'],
    [1955, 622, 54, .82, '#f7c631'],
    [1296, 525, 44, .75, '#ffd859'],
    [1128, 395, 32, .72, '#f7c631']
  ];
  petals.forEach(function (pt, idx) {
    o += '<g class="a-float" style="animation-delay:-' + f(idx * .48) + 's">' + petal(pt[0], pt[1], pt[2], pt[3], pt[4]) + '</g>';
  });

  /* =========================== ZONAS CALMAS CLARAS + ETALONAJE + PAPEL =========================== */
  o += '<rect x="0" y="0" width="720" height="440" fill="url(#s10b-calmL)" pointer-events="none"/>';
  o += '<rect x="1310" y="610" width="690" height="390" fill="url(#s10b-calmR)" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" fill="url(#s10b-grade)" style="mix-blend-mode:multiply" opacity=".16" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p10b-cada-dia'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
