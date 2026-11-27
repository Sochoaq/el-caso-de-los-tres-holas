// p07-08 · Halloween "Super Basura y Brujita" (Acto I, noche) — ILUSTRADOR 2
// Izquierda: portada de cómic — Super Basura vuela frente a la luna con capa y la tapa de la caneca como escudo;
//            Brujita en su escoba deja una estela de estrellas lilas. Calabaza con la cara de él, asustado.
// Derecha: la ventana cálida de esa noche: los dos dormidos y Chispa cosiendo un hilo de miel entre sus meñiques.
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60', hi: '#eed0b8' };
  var SILVER = { skin: '#d7dbe3', sh: '#aeb4c0', sh2: '#9aa1ad' }; // guantes plateados
  var LILA = '#b79be0', LILA_D = '#9479c9', LILA_L = '#d6c4f2';
  function f(n) { return Math.round(n * 10) / 10; }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra === undefined ? OL : extra) + '/>'; }
  function seg(p, i) {
    var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    return ' C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
  }
  function sm(p) { var d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]); for (var i = 0; i < p.length - 1; i++) d += seg(p, i); return d; }
  function smTail(p) { var d = ''; for (var i = 0; i < p.length - 1; i++) d += seg(p, i); return d; }
  function smC(p) { var q = [p[p.length - 1]].concat(p, [p[0], p[1]]), d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]); for (var i = 1; i < q.length - 2; i++) d += seg(q, i); return d + 'Z'; }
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
  // puño cerrado (vista lateral)
  function fist(x, y, ang, C, s) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ')">' +
      P('M-10 -10 C0 -14 14 -12 16 -2 C18 8 10 12 0 12 C-8 12 -12 6 -10 -10Z', C.skin) +
      '<path d="M4 -10 C8 -6 8 0 4 2 M10 -9 C14 -5 14 1 10 3" fill="none" stroke="' + C.sh2 + '" stroke-width="1.6" stroke-linecap="round"/>' +
      P('M-4 2 C2 0 8 2 8 6', 'none', ' stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"') + '</g>';
  }
  function star(cx, cy, R, r, fill, stroke, rot) {
    var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + (rot || 0) + i * Math.PI / 5, rr = i % 2 ? r : R; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    return '<path d="' + smC(p).replace(/C/g, 'L').replace(/L[^L]*?(?= L|Z)/g, function (m) { return m; }) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.6" stroke-linejoin="round"' : '') + '/>';
  }
  function starPoly(cx, cy, R, r, rot) {
    var d = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + (rot || 0) + i * Math.PI / 5, rr = i % 2 ? r : R; d += (i ? ' L' : 'M') + f(cx + Math.cos(a) * rr) + ' ' + f(cy + Math.sin(a) * rr); }
    return d + 'Z';
  }
  var seed = 7081;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* ---------------- defs ---------------- */
  var o = '<defs>' +
    '<linearGradient id="s0708-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a1640"/><stop offset=".5" stop-color="#4a1f5a"/><stop offset="1" stop-color="#6e3a86"/></linearGradient>' +
    '<radialGradient id="s0708-moonhalo"><stop offset="0" stop-color="#fff3c4" stop-opacity=".6"/><stop offset=".4" stop-color="#f3c9e8" stop-opacity=".2"/><stop offset="1" stop-color="#b07ad0" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0708-moon" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fffbe8"/><stop offset=".75" stop-color="#fff0bd"/><stop offset="1" stop-color="#f0d78e"/></radialGradient>' +
    '<radialGradient id="s0708-lila"><stop offset="0" stop-color="#f1e6ff" stop-opacity=".95"/><stop offset=".35" stop-color="#c9b3f0" stop-opacity=".5"/><stop offset="1" stop-color="#9479c9" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0708-warm"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset=".45" stop-color="#f5b841" stop-opacity=".5"/><stop offset="1" stop-color="#d9962b" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0708-honey"><stop offset="0" stop-color="#fff4c0" stop-opacity="1"/><stop offset=".3" stop-color="#ffd25e" stop-opacity=".6"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s0708-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2550"/><stop offset="1" stop-color="#1d1836"/></linearGradient>' +
    '<radialGradient id="s0708-room" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#7a5a7e"/><stop offset=".6" stop-color="#4b3a62"/><stop offset="1" stop-color="#2e2548"/></radialGradient>' +
    '<linearGradient id="s0708-cape" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3258"/><stop offset="1" stop-color="#151a33"/></linearGradient>' +
    '<linearGradient id="s0708-quilt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c76f63"/><stop offset="1" stop-color="#8f4a52"/></linearGradient>' +
    '<linearGradient id="s0708-hat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a3878"/><stop offset="1" stop-color="#2a1f48"/></linearGradient>' +
    '<linearGradient id="s0708-lid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6e9ee"/><stop offset=".5" stop-color="#b8bec8"/><stop offset="1" stop-color="#8d94a0"/></linearGradient>' +
    '<radialGradient id="s0708-grade" cx=".42" cy=".32" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e2d6f0"/><stop offset="1" stop-color="#8c6fae"/></radialGradient>' +
    '<clipPath id="s0708-win"><rect x="1100" y="80" width="820" height="500" rx="18"/></clipPath>' +
    '<radialGradient id="s0708-raysg" cx="790" cy="250" r="520" gradientUnits="userSpaceOnUse"><stop offset=".25" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
    '<mask id="s0708-rays"><rect width="2000" height="1000" fill="url(#s0708-raysg)"/><rect x="0" y="0" width="660" height="520" fill="#000"/><rect x="980" y="0" width="1100" height="1000" fill="#000"/></mask>' +
    '<radialGradient id="s0708-darkzone" cx="1680" cy="790" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0e0a1e" stop-opacity=".42"/><stop offset=".6" stop-color="#120d26" stop-opacity=".24"/><stop offset="1" stop-color="#120d26" stop-opacity="0"/></radialGradient>' +
    '</defs>';

  /* =========================== IZQUIERDA =========================== */
  // cielo violeta de Halloween + luna llena + colinas
  var MX = 790, MY = 250, MR = 150;
  o += '<g filter="url(#k-gouache)">' +
    '<rect x="-30" y="-30" width="1060" height="1060" fill="url(#s0708-sky)"/>' +
    '<circle cx="' + MX + '" cy="' + MY + '" r="420" fill="url(#s0708-moonhalo)"/>' +
    '<path d="M-30 820 C120 790 260 800 420 812 C600 826 760 800 1030 790 L1030 1030 L-30 1030Z" fill="#3a1f4e"/>' +
    '</g>';
  // rayos de portada de cómic (muy suaves, fuera de la columna de texto)
  var rays = '';
  for (var i = 0; i < 16; i++) { var a0 = i * Math.PI / 8 + .08, a1 = a0 + .12; rays += 'M' + MX + ' ' + MY + ' L' + f(MX + Math.cos(a0) * 900) + ' ' + f(MY + Math.sin(a0) * 900) + ' L' + f(MX + Math.cos(a1) * 900) + ' ' + f(MY + Math.sin(a1) * 900) + 'Z '; }
  o += '<path d="' + rays + '" fill="#f3d9ff" opacity=".07" mask="url(#s0708-rays)"/>';
  // estrellas
  var st = '';
  for (i = 0; i < 40; i++) {
    var sx = rnd() * 1000, sy = 20 + rnd() * 760, r = .9 + rnd() * 2;
    if (Math.hypot(sx - MX, sy - MY) < 200) continue;
    var z = sx < 640 && sy < 500;
    st += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(z ? r * .7 : r) + '" fill="#fff3c4" opacity="' + f(z ? .3 : .5 + rnd() * .4) + '" class="a-twinkle" style="animation-delay:-' + f(rnd() * 3) + 's"/>';
  }
  o += '<g>' + st + '</g>';
  // luna llena
  o += '<circle cx="' + MX + '" cy="' + MY + '" r="230" fill="url(#s0708-moonhalo)" class="a-glow"/>';
  o += '<g filter="url(#k-gouache-lite)"><circle cx="' + MX + '" cy="' + MY + '" r="' + MR + '" fill="url(#s0708-moon)" stroke="#e8d28c" stroke-width="2.5"/>' +
    '<g fill="#efdfa6" opacity=".7"><circle cx="740" cy="210" r="22"/><circle cx="830" cy="300" r="14"/><circle cx="850" cy="190" r="10"/><circle cx="720" cy="300" r="8"/></g></g>';
  // murciélagos amigos lejos
  o += '<g class="a-float"><use href="#k-murcielago" x="880" y="96" width="70" height="46" opacity=".85"/></g>';
  o += '<g class="a-float" style="animation-delay:-2s"><use href="#k-murcielago" x="660" y="420" width="56" height="36" opacity=".75"/></g>';
  // lomas, árboles pelados y cerca
  var hill = '';
  hill += '<path d="M-30 880 C100 852 240 860 380 872 C520 884 700 860 1030 850 L1030 1030 L-30 1030Z" fill="#2a1838"/>';
  hill += '<path d="M40 880 C44 820 30 780 10 740 M40 830 C60 800 80 790 96 770 M30 800 C18 790 6 788 -6 784" fill="none" stroke="#24142f" stroke-width="9" stroke-linecap="round"/>';
  var fence = '';
  for (var fx = 300; fx < 960; fx += 46) { var fy = 868 - (fx - 300) * .02; fence += 'M' + fx + ' ' + f(fy) + ' L' + fx + ' ' + f(fy - 52) + ' L' + (fx + 8) + ' ' + f(fy - 62) + ' L' + (fx + 16) + ' ' + f(fy - 52) + ' L' + (fx + 16) + ' ' + f(fy) + 'Z '; }
  hill += '<path d="' + fence + '" fill="#3c2650"/><path d="M296 842 L960 830 M296 862 L960 850" stroke="#3c2650" stroke-width="7"/>';
  o += '<g filter="url(#k-gouache-lite)">' + hill + '</g>';

  // CANECA sin tapa (el chiste) y calabazas
  var props = '';
  props += P('M846 868 L930 868 L922 980 L854 980Z', '#7c8794') +
    '<path d="M858 890 L862 972 M876 890 L878 974 M894 890 L894 974 M912 890 L908 972" stroke="#5f6a76" stroke-width="3"/>' +
    P('M838 860 L938 860 L938 874 L838 874Z', '#96a1ae') +
    '<path d="M868 860 C864 842 872 830 884 836 C880 846 884 852 890 860" fill="#e8c88a" stroke="' + INK + '" stroke-width="2"/>'; // cáscara asomándose
  props += '<use href="#k-calabaza" x="640" y="880" width="110" height="96"/>';
  props += '<g transform="translate(640 880) scale(.6875)"><path d="M58 70 L68 58 L76 72Z M92 72 L100 58 L110 70Z M60 96 Q80 112 100 96 Q80 104 60 96Z" fill="#ffd98a" stroke="#8a4a1a" stroke-width="2"/></g>';
  // calabaza con la CARA DE ÉL, asustado (pelo en puntas, ojos redondos, boca "o", gota de sudor)
  var pk = '<use href="#k-calabaza" x="0" y="0" width="160" height="140"/>' +
    '<path d="M44 40 C52 22 64 14 76 20 L82 6 L90 20 L102 8 L104 24 C116 24 124 32 124 42 C110 34 96 36 80 36 C66 36 54 38 44 40Z" fill="#1f1a1c" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<ellipse cx="60" cy="74" rx="15" ry="17" fill="#ffe7a0" stroke="#8a4a1a" stroke-width="2.4"/><ellipse cx="100" cy="74" rx="15" ry="17" fill="#ffe7a0" stroke="#8a4a1a" stroke-width="2.4"/>' +
    '<circle cx="62" cy="77" r="6.5" fill="#6b3410"/><circle cx="98" cy="77" r="6.5" fill="#6b3410"/><circle cx="60" cy="74" r="2.2" fill="#fff"/><circle cx="96" cy="74" r="2.2" fill="#fff"/>' +
    '<path d="M44 52 Q56 44 70 50 M90 50 Q104 44 116 52" fill="none" stroke="#6b3410" stroke-width="3.4" stroke-linecap="round"/>' +
    '<ellipse cx="80" cy="106" rx="9" ry="11" fill="#ffd98a" stroke="#8a4a1a" stroke-width="2.4"/>' +
    '<path d="M126 48 C132 58 134 64 128 68 C122 66 122 58 126 48Z" fill="#bfe4ff" stroke="#6f9fc4" stroke-width="1.6"/>' +
    '<path d="M36 94 l8 -3 M36 100 l8 -2 M124 94 l-8 -3 M124 100 l-8 -2" stroke="#e05a6a" stroke-width="2" stroke-linecap="round"/>';
  props += '<g transform="translate(40 818) scale(1.2)">' + pk + '</g>';
  props += '<use href="#k-calabaza" x="232" y="910" width="80" height="70"/>';
  o += '<g filter="url(#k-fig)">' + props + '</g>';
  // brillo de las calabazas talladas
  o += '<circle cx="136" cy="912" r="110" fill="url(#s0708-warm)" opacity=".45" class="a-glow"/><circle cx="695" cy="930" r="60" fill="url(#s0708-warm)" opacity=".4" class="a-glow" style="animation-delay:-1s"/>';

  /* ---------- SUPER BASURA volando frente a la luna ---------- */
  // marco local: cabeza (0,0) 240x280, cuello (120,192). El cuerpo se estira en diagonal hacia abajo-izquierda.
  var al = '';
  // capa (detrás de todo), ondeando hacia atrás
  al += P('M74 214 C40 240 -20 270 -90 300 C-160 330 -230 360 -300 372 C-270 400 -250 430 -246 470 C-200 448 -170 470 -130 482 C-110 450 -70 440 -30 446 C-30 410 -10 380 30 360 C60 330 120 260 160 214 C130 200 100 202 74 214Z', 'url(#s0708-cape)');
  al += '<path d="M-246 470 C-200 448 -170 470 -130 482 C-110 450 -70 440 -30 446" fill="none" stroke="#2f6fd6" stroke-width="7" stroke-linecap="round"/>';
  al += '<path d="M40 250 C-30 300 -120 340 -220 380 M60 290 C0 330 -80 380 -150 440" fill="none" stroke="#3a4678" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
  // pierna lejana (doblada)
  al += P(tube([[40, 350], [-40, 410], [-60, 470]], 52, 44), '#1e1b22');
  al += P('M-82 462 C-96 470 -104 486 -96 496 C-84 506 -56 500 -46 488 C-40 478 -48 462 -62 460Z', '#f4f1ea');
  // brazo lejano (izquierdo, reloj): puño adelante, apuntando hacia arriba-derecha (pose de vuelo)
  al += P(tube([[160, 228], [214, 182], [262, 130]], 34, 28), '#262229');
  al += '<path d="M248 140 Q256 150 268 146" fill="none" stroke="#8f949b" stroke-width="7" stroke-linecap="round"/><circle cx="258" cy="146" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/>';
  al += fist(276, 118, -48, ALE, 1.25);
  // pierna cercana (estirada hacia atrás)
  al += P(tube([[70, 350], [-20, 440], [-110, 520]], 58, 46), '#262229');
  al += '<path d="M40 380 C0 420 -40 460 -80 492" fill="none" stroke="#3b3640" stroke-width="3" stroke-linecap="round"/>' + P('M-40 450 L-20 470 L-30 482 L-52 462Z', '#2f2a33', ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"'); // bolsillo cargo
  al += P('M-128 504 C-146 512 -154 530 -144 540 C-132 550 -100 546 -90 532 C-84 520 -96 504 -110 502Z', '#f4f1ea');
  al += '<path d="M-148 530 Q-120 540 -92 528" fill="none" stroke="#cfc6b8" stroke-width="2.4"/>';
  // torso: camiseta negra de manga larga con el emblema azul
  al += P('M108 172 L132 172 L134 216 Q120 224 106 216Z', ALE.skin);
  var torso = 'M90 206 C108 196 138 196 156 204 C174 212 184 228 180 250 C172 290 150 330 120 360 C100 378 70 380 52 366 C36 352 38 330 48 306 C62 270 66 230 90 206Z';
  al += P(torso, 'url(#k-shirt-ale)');
  al += '<path d="M80 250 C100 244 116 236 128 222 C138 236 150 244 168 248 C152 254 138 262 126 280 C112 262 98 256 80 250Z" fill="#2f6fd6" stroke="#1d4fa8" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M92 250 C106 248 118 242 128 232" fill="none" stroke="#7fb2ff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>';
  al += '<path d="M100 202 Q122 224 142 204 Q122 214 100 202Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  // cabeza (feliz) + antifaz negro
  al += '<use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>';
  al += '<path fill-rule="evenodd" d="M78 126 C88 112 112 114 132 122 C146 116 168 114 182 122 C186 134 180 152 166 155 C152 157 142 150 134 142 C124 150 112 158 96 156 C82 154 74 140 78 126Z M110 120 C98 120 94 130 95 138 C96 148 104 153 112 152 C122 151 127 144 126 135 C125 126 120 120 110 120Z M156 121 C148 121 144 128 145 136 C146 145 151 150 157 149 C164 148 167 141 166 134 C165 126 161 121 156 121Z" fill="#1b1a22" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M80 126 C70 122 62 124 58 128 C50 118 38 116 26 122 C34 126 42 130 52 132 C40 138 32 148 30 158 C42 152 52 144 60 138 C66 142 74 142 80 138Z" fill="#1b1a22" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  // brazo cercano (derecho, manilla negra) con la TAPA DE LA CANECA como escudo
  al += P(tube([[76, 236], [120, 296], [178, 316]], 36, 30), '#262229');
  al += '<path d="M166 304 Q160 316 166 328" fill="none" stroke="#1f1a1c" stroke-width="7" stroke-linecap="round"/>';
  var lid = '<g transform="translate(212 312) rotate(-20)">' +
    '<ellipse cx="0" cy="0" rx="66" ry="74" fill="url(#s0708-lid)" stroke="' + INK + '" stroke-width="3"/>' +
    '<ellipse cx="0" cy="0" rx="54" ry="61" fill="none" stroke="#8d94a0" stroke-width="3"/>' +
    '<ellipse cx="0" cy="0" rx="36" ry="41" fill="none" stroke="#a5acb7" stroke-width="2.4"/>' +
    '<path d="M-8 -14 C-8 -22 8 -22 8 -14 L8 14 C8 22 -8 22 -8 14Z" fill="#9aa2ad" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M-40 -40 C-30 -54 -12 -62 6 -62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>' +
    '<path d="M28 48 l8 6 M36 40 l8 4" stroke="#6b7380" stroke-width="2" stroke-linecap="round"/>' +
    '</g>';
  al += lid;
  // luz de luna envolvente y rim lighting sutil sobre Super Basura
  al += '<path d="M90 206 C114 196 142 198 162 208 C178 218 184 234 180 252" fill="none" stroke="#fff6cf" stroke-width="4" stroke-linecap="round" opacity=".55"/>';
  al += '<path d="M164 224 L260 128" fill="none" stroke="#fff6cf" stroke-width="3" stroke-linecap="round" opacity=".45"/>';
  al += '<path d="M74 214 C40 240 -20 270 -90 300 C-160 330 -230 360 -300 372" fill="none" stroke="#d8dfff" stroke-width="4.5" stroke-linecap="round" opacity=".5"/>';
  o += '<circle cx="808" cy="368" r="190" fill="url(#s0708-moonhalo)" opacity=".38"/>';
  o += '<g transform="translate(724 236) scale(.7)" filter="url(#k-fig)">' + al + '</g>';
  // líneas de velocidad
  o += '<g stroke="#f3d9ff" stroke-width="3" stroke-linecap="round" opacity=".35"><path d="M640 520 L560 560 M660 560 L590 596 M700 590 L640 624"/></g>';

  /* ---------- BRUJITA en su escoba ---------- */
  var mw = '';
  // melena al viento (hacia atrás)
  mw += '<g transform="rotate(28 120 192)"><use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/></g>';
  // escoba
  mw += P('M-210 452 L330 330 L336 340 L-204 462Z', '#8c5a3c');
  mw += P('M-200 446 C-240 430 -290 434 -330 470 C-300 470 -290 480 -300 500 C-270 490 -250 500 -244 516 C-226 490 -206 480 -190 464Z', '#e2b85a');
  mw += '<path d="M-210 452 L-310 470 M-206 458 L-290 496 M-200 462 L-250 508" stroke="#b88a34" stroke-width="2.4" stroke-linecap="round"/>' +
    P('M-206 440 L-188 460 L-196 470 L-214 450Z', LILA_D, ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"');
  // brazo lejano (izquierdo): guante plateado, agarra la escoba adelante
  mw += P(tube([[160, 236], [196, 290], [236, 352]], 28, 24), MAR.sh);
  mw += P(tube([[200, 300], [236, 352]], 28, 26), SILVER.sh);
  mw += hand(244, 358, -40, SILVER, 1.15, false);
  // piernas: medias lila + botas negras; sentada de lado, una pierna colgando y la otra pateando hacia atrás
  function boot(x, y, ang, sc) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + (sc || 1) + ')">' + P('M-15 -46 L15 -46 L16 -6 C28 -4 40 2 40 12 L-16 12 C-17 -6 -16 -26 -15 -46Z', '#231c22') +
      P('M-18 10 L42 10 L42 18 C42 21 40 22 37 22 L-14 22 C-17 22 -18 20 -18 17Z', '#120d10') +
      '<path d="M-8 -38 l14 5 M-8 -30 l14 -5 M-8 -22 l14 5 M-8 -14 l14 -5" stroke="#6d6070" stroke-width="1.6" stroke-linecap="round"/></g>';
  }
  mw += P(tube([[92, 406], [140, 420], [178, 428]], 46, 40), LILA_D);
  mw += P(tube([[178, 430], [140, 466], [104, 494]], 38, 32), LILA_D);
  mw += boot(100, 500, 50, .82);
  mw += P(tube([[96, 400], [160, 398], [200, 404]], 50, 44), LILA);
  mw += P(tube([[202, 404], [198, 470], [186, 528]], 42, 34), LILA);
  mw += '<path d="M196 420 C196 456 192 490 186 518" fill="none" stroke="' + LILA_D + '" stroke-width="8" opacity=".6" stroke-linecap="round"/>';
  mw += boot(184, 532, 12, .85);
  // falda plisada lila
  mw += P('M76 336 C100 344 140 344 166 336 C188 360 218 384 236 410 C200 426 150 430 100 424 C80 422 64 410 60 396 C64 376 68 356 76 336Z', LILA);
  mw += '<path d="M96 342 L86 418 M118 344 L114 426 M140 344 L146 428 M160 340 L180 424 M178 356 L212 418" stroke="' + LILA_D + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M76 336 C100 344 140 344 166 336" fill="none" stroke="' + SILVER.sh + '" stroke-width="5"/>';
  // cintura (ombligo al aire) + crop top lila con cuello plateado
  mw += P('M110 174 L130 174 L131 216 Q120 223 109 216Z', MAR.skin);
  mw += P('M84 300 C100 306 140 306 160 300 L166 338 C140 346 100 346 76 338Z', MAR.skin);
  mw += P('M86 214 L100 210 C108 222 132 222 140 210 L154 214 C164 232 168 262 164 304 C140 312 104 312 80 304 C76 268 78 236 86 214Z', LILA);
  mw += '<path d="M150 230 C156 258 158 280 156 302" fill="none" stroke="' + LILA_D + '" stroke-width="10" opacity=".6" stroke-linecap="round"/>';
  mw += P('M98 208 C108 226 134 226 144 208 L152 214 C140 238 102 238 90 214Z', SILVER.skin);
  // cabeza (sonrisa) + sombrero de bruja
  mw += '<use href="#k-mar-head-34-sonrisa" x="0" y="0" width="240" height="280"/>';
  mw += P('M36 84 C70 60 170 56 214 80 C224 88 216 98 196 100 C150 106 80 106 46 100 C28 96 26 90 36 84Z', 'url(#s0708-hat)');
  mw += P('M66 86 C74 40 96 -10 132 -46 C150 -64 176 -78 200 -76 C186 -64 174 -46 170 -24 C164 10 168 50 178 84 C140 92 100 92 66 86Z', 'url(#s0708-hat)');
  mw += P('M70 72 C104 80 146 80 176 72 L178 86 C146 94 104 94 68 86Z', LILA);
  mw += '<path d="' + starPoly(124, 79, 9, 4) + '" fill="#d7dbe3" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
  mw += '<path d="M120 -10 C130 -36 150 -56 172 -66" fill="none" stroke="#6a58a0" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
  // brazo cercano (derecho, pulsera morada sobre el guante): varita hacia adelante
  mw += P(tube([[76, 236], [124, 262], [176, 236]], 30, 26), MAR.skin);
  mw += P(tube([[134, 258], [176, 236]], 28, 26), SILVER.skin);
  mw += '<path d="M150 240 Q156 252 154 262" fill="none" stroke="#5c3590" stroke-width="6" stroke-linecap="round"/><path d="M150 240 Q156 252 154 262" fill="none" stroke="#9b72d4" stroke-width="3" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>';
  mw += '<path d="M190 226 L270 170" stroke="#2a1f48" stroke-width="6" stroke-linecap="round"/><path d="M190 226 L270 170" stroke="#6a58a0" stroke-width="2" stroke-linecap="round"/>';
  mw += '<path d="' + starPoly(276, 164, 17, 7, .2) + '" fill="#f1e6ff" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  mw += hand(186, 230, -36, SILVER, 1.2, false);
  // sutil rim lighting lunar sobre sombrero, escoba y silueta de Brujita
  mw += '<path d="M132 -46 C150 -64 176 -78 200 -76 C186 -64 174 -46 170 -24 C166 -4 168 22 172 48" fill="none" stroke="#fff0ff" stroke-width="3.2" stroke-linecap="round" opacity=".55"/>';
  mw += '<path d="M36 84 C70 60 170 56 214 80" fill="none" stroke="#f5e6ff" stroke-width="3.2" stroke-linecap="round" opacity=".5"/>';
  o += '<circle cx="430" cy="690" r="150" fill="url(#s0708-lila)" opacity=".28"/>';
  o += '<g transform="translate(350 548) scale(.64)" filter="url(#k-fig)">' + mw + '</g>';

  // estela de estrellas lilas desde la varita (curva mágica con polvo estelar hacia él y hacia la página siguiente)
  var trail = [[528, 650], [588, 646], [648, 620], [690, 578], [716, 526], [756, 482], [824, 466], [894, 492], [954, 548], [1000, 622]];
  var tr = '';
  o += '<path d="' + sm(trail) + '" fill="none" stroke="#e4d0ff" stroke-width="20" stroke-linecap="round" opacity=".16" filter="url(#k-soft)"/>';
  o += '<path d="' + sm(trail) + '" fill="none" stroke="#f4ebff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 14" opacity=".65"/>';
  trail.forEach(function (p, i) {
    var R = 15 - i * .7, rot = i * .55;
    tr += '<g class="a-twinkle" style="animation-delay:-' + f(i * .28) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(R * 2.5) + '" fill="url(#s0708-lila)"/>' +
      '<path d="' + starPoly(p[0], p[1], R, R * .44, rot) + '" fill="' + (i % 2 ? '#f5ecff' : '#d2bdf8') + '" stroke="#8a6cc4" stroke-width="1.4" stroke-linejoin="round"/></g>';
    if (i < trail.length - 1) {
      var q = trail[i + 1], mx = (p[0] + q[0]) / 2 + (i % 2 ? 12 : -12), my = (p[1] + q[1]) / 2 + (i % 2 ? -14 : 14);
      tr += '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="3.2" fill="#f6eeff" class="a-twinkle" style="animation-delay:-' + f(i * .42 + .7) + 's"/>';
      tr += '<path d="M' + f(mx - 12) + ' ' + f(my + 8) + ' l3 -6 l3 6 l6 3 l-6 3 l-3 6 l-3 -6 l-6 -3Z" fill="#ffeaa8" opacity=".8" class="a-twinkle" style="animation-delay:-' + f(i * .5 + 1.4) + 's"/>';
    }
  });
  o += '<g>' + tr + '</g>';
  o += '<g class="a-twinkle"><circle cx="527" cy="653" r="52" fill="url(#s0708-lila)"/></g>';

  /* =========================== DERECHA =========================== */
  // pared exterior de madera, de noche
  var ext = '<rect x="1000" y="-30" width="1030" height="1060" fill="url(#s0708-wall)"/>';
  var planks = ''; for (var py = 30; py < 1000; py += 38) planks += 'M1000 ' + py + ' L2030 ' + (py + 4) + ' ';
  ext += '<path d="' + planks + '" stroke="#352d5c" stroke-width="3" opacity=".7"/>';
  ext += '<path d="M1000 960 C1200 930 1400 950 1600 940 C1800 930 1900 950 2030 944 L2030 1030 L1000 1030Z" fill="#141226"/>';
  o += '<g filter="url(#k-gouache)">' + ext + '</g>';
  // alero
  o += '<g filter="url(#k-gouache-lite)"><path d="M1000 -20 L2030 -20 L2030 34 L1000 30Z" fill="#241b3a"/><path d="M1000 30 L2030 34" stroke="#3a2d55" stroke-width="5"/></g>';

  // INTERIOR por la ventana (todo recortado a la ventana)
  var room = '';
  room += '<rect x="1090" y="70" width="840" height="520" fill="url(#s0708-room)"/>';
  room += '<path d="M1600 110 L1760 110 L1740 260 L1580 260Z" fill="#cfd6ff" opacity=".08"/>'; // luz de luna en la pared
  // cabecero
  room += P('M1240 300 L1240 170 C1240 120 1340 100 1460 100 C1580 100 1680 120 1680 170 L1680 300Z', '#7a4c34');
  room += '<path d="M1270 290 L1270 180 C1270 140 1350 126 1460 126 C1570 126 1650 140 1650 180 L1650 290" fill="none" stroke="#5a3626" stroke-width="4"/>';
  room += P('M1214 240 L1706 240 L1740 600 L1180 600Z', '#e6d8c2');
  // almohadas
  room += P('M1270 234 C1268 204 1300 196 1360 198 C1420 200 1450 210 1452 238 C1454 270 1420 284 1360 284 C1300 284 1272 268 1270 234Z', '#efe6d4');
  room += P('M1470 238 C1470 210 1500 200 1560 198 C1620 196 1652 204 1650 234 C1648 268 1620 284 1560 284 C1500 284 1468 270 1470 238Z', '#efe6d4');
  o += '<g clip-path="url(#s0708-win)"><g filter="url(#k-gouache-lite)">' + room + '</g>';
  // melena de ella esparcida en la almohada (detrás de su cabeza)
  o += '<g transform="translate(1484 176) scale(.66)"><g transform="rotate(-8 120 192)"><use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/></g></g>';
  // hombros acolchados y cuellos asomando tiernamente bajo la cobija
  var sleepers = '';
  sleepers += P('M1376 292 L1400 292 L1402 324 Q1388 330 1374 324Z', ALE.skin);
  sleepers += P('M1316 346 C1324 316 1352 308 1388 308 C1422 308 1446 318 1456 346Z', '#2a2528');
  sleepers += '<path d="M1372 310 Q1388 324 1404 310" fill="none" stroke="#423b40" stroke-width="2.6" stroke-linecap="round"/>';
  sleepers += P('M1550 292 L1574 292 L1576 324 Q1562 330 1548 324Z', MAR.skin);
  sleepers += P('M1496 346 C1504 318 1528 308 1562 308 C1598 308 1624 318 1632 346Z', '#3b2e52');
  sleepers += '<path d="M1548 310 Q1562 323 1576 310" fill="none" stroke="#6d5994" stroke-width="2.4" stroke-linecap="round"/>';
  o += '<g filter="url(#k-fig)">' + sleepers + '</g>';

  // cabezas dormidas, inclinadas una hacia la otra
  o += '<g filter="url(#k-fig)">' +
    '<g transform="translate(1310 176) scale(.66)"><g transform="rotate(10 120 192)"><use href="#k-ale-head-34-dormido" x="0" y="0" width="240" height="280"/></g></g>' +
    '<g transform="translate(1484 176) scale(.66)"><g transform="rotate(-8 120 192)"><use href="#k-mar-head-34i-dormida" x="0" y="0" width="240" height="280"/></g></g>' +
    '</g>';
  // cobija de retazos acolchada con postura natural y tierna
  var quilt = '';
  quilt += P('M1196 334 C1300 314 1420 322 1475 332 C1530 322 1620 314 1734 334 L1760 600 L1170 600Z', 'url(#s0708-quilt)');
  // sombra suave bajo el doblez y volumen acolchado de ambos cuerpos bajo la manta
  quilt += '<path d="M1274 378 C1266 436 1272 510 1284 586 C1330 594 1400 592 1430 578 C1440 500 1434 420 1404 372Z" fill="#b45a56" opacity=".42"/>';
  quilt += '<path d="M1676 378 C1684 436 1678 510 1666 586 C1620 594 1550 592 1520 578 C1510 500 1516 420 1546 372Z" fill="#b45a56" opacity=".42"/>';
  quilt += '<path d="M1284 390 C1306 434 1314 504 1306 566 M1666 390 C1644 434 1636 504 1644 566" fill="none" stroke="#d98778" stroke-width="5" opacity=".45" stroke-linecap="round"/>';
  var q = '';
  for (var qx = 1220; qx < 1740; qx += 64) q += 'M' + qx + ' 350 L' + (qx - 8 + (qx - 1460) * .06) + ' 600 ';
  quilt += '<path d="' + q + 'M1190 420 C1400 410 1560 410 1740 420 M1180 500 C1400 490 1560 490 1752 500" fill="none" stroke="#7a3a44" stroke-width="2.4" stroke-dasharray="7 5" opacity=".85"/>';
  quilt += '<g fill="#f5c64a" opacity=".6"><circle cx="1260" cy="460" r="5"/><circle cx="1390" cy="540" r="5"/><circle cx="1650" cy="455" r="5"/><circle cx="1560" cy="560" r="5"/><circle cx="1324" cy="414" r="4"/><circle cx="1592" cy="414" r="4"/></g>';
  // doblez crema tibio con puntadas de borde
  quilt += P('M1192 334 C1300 314 1420 322 1475 332 C1530 322 1620 314 1736 334 L1738 362 C1620 344 1530 350 1475 358 C1420 350 1300 344 1190 362Z', '#f3dec3');
  quilt += '<path d="M1194 352 C1300 335 1420 342 1475 350 C1530 342 1620 335 1734 352" fill="none" stroke="#c99e76" stroke-width="2.2" stroke-dasharray="6 5" opacity=".75"/>';

  // brazos acurrucados continuos desde sus hombros sobre el doblez de la cobija
  quilt += '<path d="M1364 366 C1356 410 1390 438 1466 436" fill="none" stroke="#6b2e38" stroke-width="20" opacity=".22" stroke-linecap="round"/>';
  quilt += '<path d="M1586 366 C1594 410 1560 438 1492 436" fill="none" stroke="#6b2e38" stroke-width="20" opacity=".22" stroke-linecap="round"/>';

  // Brazo IZQUIERDO de él (conectado de forma continua a su hombro izquierdo en y=322)
  quilt += P(tube([[1386, 322], [1362, 368], [1392, 414], [1416, 422]], 34, 27), '#2a2528');
  quilt += '<path d="M1376 318 C1392 320 1404 328 1412 340" fill="none" stroke="#423b40" stroke-width="3" stroke-linecap="round"/>';
  quilt += P(tube([[1412, 421], [1438, 428], [1462, 430]], 24, 20), ALE.skin);
  quilt += '<path d="M1442 418 Q1436 428 1439 438" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/><circle cx="1441" cy="428" r="5" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.4"/><circle cx="1441" cy="428" r="3" fill="#f2f4f6"/>';
  quilt += hand(1468, 431, 4, ALE, .88, true);

  // Brazo DERECHO de ella (conectado de forma continua a su hombro derecho en y=322)
  quilt += P(tube([[1564, 322], [1588, 368], [1558, 414], [1536, 422]], 30, 25), '#3b2e52');
  quilt += '<path d="M1574 318 C1558 320 1546 328 1538 340" fill="none" stroke="#6d5994" stroke-width="3" stroke-linecap="round"/>';
  quilt += P(tube([[1538, 421], [1520, 428], [1502, 430]], 22, 19), MAR.skin);
  quilt += '<path d="M1522 418 Q1516 428 1519 438" fill="none" stroke="#5c3590" stroke-width="5.5" stroke-linecap="round"/><path d="M1522 418 Q1516 428 1519 438" fill="none" stroke="#9b72d4" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="2.4 2"/>';
  quilt += hand(1496, 431, 176, MAR, .86, false, true);
  o += '<g filter="url(#k-fig)">' + quilt + '</g>';
  // SILLA con los disfraces: capa colgada, gorro de bruja sobre el antifaz, tapa de caneca recostada, varita
  var chair = '';
  chair += P('M1790 230 L1800 470 L1786 590 L1800 590 L1816 480 L1880 480 L1890 590 L1904 590 L1896 470 L1896 230 C1870 220 1816 220 1790 230Z', '#8c5a3c');
  chair += '<path d="M1806 250 L1882 250 M1806 300 L1882 300" stroke="#6e4430" stroke-width="5"/>';
  chair += P('M1784 466 L1906 466 L1906 486 L1784 486Z', '#a8724a');
  chair += P('M1788 238 C1806 226 1884 226 1898 240 C1902 300 1898 370 1906 430 C1890 442 1878 426 1864 440 C1850 426 1836 444 1820 432 C1808 444 1796 436 1786 430 C1794 370 1782 300 1788 238Z', 'url(#s0708-cape)');
  chair += P('M1880 236 C1898 250 1904 300 1900 340 C1892 310 1884 280 1872 250Z', '#2f6fd6');
  chair += '<path d="M1812 250 C1808 310 1812 380 1808 430 M1840 246 C1842 310 1838 380 1842 436 M1866 248 C1870 300 1868 360 1866 432" fill="none" stroke="#3a4678" stroke-width="3" stroke-linecap="round"/>';
  chair += P('M1784 458 C1790 446 1806 446 1814 452 C1822 446 1836 446 1840 458 C1840 468 1828 472 1814 466 C1800 472 1786 470 1784 458Z', '#1b1a22', ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"') + '<ellipse cx="1800" cy="457" rx="6" ry="4" fill="#4b3a62"/>';
  chair += P('M1796 462 C1820 452 1880 452 1904 462 C1910 470 1900 474 1880 474 C1850 476 1820 476 1800 472 C1790 470 1790 466 1796 462Z', 'url(#s0708-hat)');
  chair += P('M1816 462 C1822 430 1840 396 1862 378 C1856 400 1856 430 1880 462Z', 'url(#s0708-hat)');
  chair += P('M1818 452 C1840 458 1866 458 1878 452 L1880 462 C1860 466 1838 466 1816 462Z', LILA);
  chair += '<g transform="translate(1752 548) rotate(-14)"><ellipse cx="0" cy="0" rx="30" ry="34" fill="url(#s0708-lid)" stroke="' + INK + '" stroke-width="2.6"/><ellipse cx="0" cy="0" rx="20" ry="24" fill="none" stroke="#8d94a0" stroke-width="2"/></g>';
  o += '<g filter="url(#k-fig)">' + chair + '</g>';
  o += '</g>'; // fin recorte ventana

  // CHISPA cosiendo el hilo de miel entre los meñiques
  o += '<circle cx="1482" cy="432" r="46" fill="url(#s0708-honey)" class="a-glow"/>';
  o += '<path d="M1466 432 C1472 448 1488 452 1494 436 C1500 420 1478 416 1474 428 C1470 440 1486 446 1498 434" fill="none" stroke="#ffd25e" stroke-width="3.2" stroke-linecap="round" filter="url(#k-glow)"/>';
  o += '<path d="M1494 436 C1488 420 1490 404 1496 392" fill="none" stroke="#ffe38a" stroke-width="2.2" stroke-linecap="round" filter="url(#k-glow)"/>';
  o += '<g class="a-float"><use href="#k-chispa-viva" x="1450" y="330" width="76" height="76"/><path d="M1488 384 L1495 400" stroke="#d7dbe3" stroke-width="2.6" stroke-linecap="round"/></g>';
  o += '<g filter="url(#k-glow)" fill="#fff1b0">' +
    '<circle cx="1440" cy="396" r="2.6" class="a-twinkle"/><circle cx="1526" cy="456" r="2.4" class="a-twinkle" style="animation-delay:-1s"/><circle cx="1462" cy="464" r="2" class="a-twinkle" style="animation-delay:-2s"/></g>';
  // luz cálida de Chispa sobre los dos
  o += '<circle cx="1482" cy="385" r="220" fill="url(#s0708-warm)" opacity=".32" style="mix-blend-mode:screen" clip-path="url(#s0708-win)"/>';

  // marco de la ventana, cortinas, alféizar y calabaza encendida
  var frame = '';
  frame += P('M1094 96 C1100 120 1120 180 1150 240 C1170 280 1160 330 1150 380 C1140 440 1120 520 1104 586 L1094 586Z', '#5e4a8c');
  frame += P('M1926 96 C1920 120 1906 180 1890 230 C1880 270 1890 330 1900 380 C1908 440 1916 520 1924 586 L1926 586Z', '#5e4a8c');
  frame += '<path d="M1110 130 C1130 200 1150 260 1146 330 M1910 130 C1896 200 1886 260 1892 330" fill="none" stroke="#4a3a74" stroke-width="3"/>';
  frame += '<rect x="1090" y="70" width="840" height="520" rx="22" fill="none" stroke="#8c5a3c" stroke-width="22"/>';
  frame += '<rect x="1078" y="58" width="864" height="544" rx="28" fill="none" stroke="' + INK + '" stroke-width="3"/><rect x="1101" y="81" width="818" height="498" rx="14" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  frame += P('M1060 590 L1960 590 L1970 622 L1050 622Z', '#a8724a');
  frame += '<path d="M1060 604 L1960 604" stroke="#8c5a3c" stroke-width="3"/>';
  o += '<g filter="url(#k-fig)">' + frame + '</g>';
  // calabaza tallada en el alféizar (luz cálida exterior)
  o += '<g filter="url(#k-fig)"><use href="#k-calabaza" x="1110" y="520" width="96" height="84"/>' +
    '<g transform="translate(1110 520) scale(.6)"><path d="M56 70 L68 56 L78 72Z M90 72 L100 56 L112 70Z M58 94 L66 102 L74 94 L82 102 L90 94 L98 102 L106 94 Q82 116 58 94Z" fill="#ffd98a" stroke="#8a4a1a" stroke-width="2"/></g></g>';
  o += '<circle cx="1158" cy="570" r="80" fill="url(#s0708-warm)" opacity=".55" class="a-glow"/>';
  // murciélagos dormidos colgando del alero
  o += '<g transform="translate(1290 36) scale(1 -1)"><use href="#k-murcielago-plegado" x="0" y="-70" width="40" height="56"/></g>';
  o += '<g transform="translate(1720 36) scale(1 -1)"><use href="#k-murcielago-plegado" x="0" y="-62" width="34" height="48"/></g>';
  // hiedra subiendo por la pared
  o += '<g opacity=".85"><path d="M1040 1000 C1060 900 1030 820 1060 740 C1076 700 1070 660 1084 620" fill="none" stroke="#2f4f3a" stroke-width="4"/>' +
    [[1052, 940], [1046, 860], [1056, 780], [1072, 690], [1080, 640]].map(function (p, i) { return '<ellipse cx="' + (p[0] + (i % 2 ? 12 : -12)) + '" cy="' + p[1] + '" rx="12" ry="7" fill="#3a5a44" transform="rotate(' + (i % 2 ? 30 : -30) + ' ' + p[0] + ' ' + p[1] + ')"/>'; }).join('') + '</g>';
  // estrellitas lilas que llegaron hasta acá (continuidad con la izquierda)
  o += '<g><circle cx="1040" cy="700" r="2.6" fill="#e8dcff" class="a-twinkle"/><circle cx="1066" cy="760" r="2" fill="#e8dcff" class="a-twinkle" style="animation-delay:-1.4s"/></g>';

  /* ---------------- ETALONAJE + PAPEL ---------------- */
  o += '<rect width="2000" height="1000" fill="url(#s0708-grade)" style="mix-blend-mode:multiply" opacity=".5" pointer-events="none"/>';
  o += '<rect x="1200" y="560" width="800" height="440" fill="url(#s0708-darkzone)" pointer-events="none"/>';
  o = o.replace('</defs>', '<linearGradient id="s0708-colfade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#140a22" stop-opacity=".3"/><stop offset=".75" stop-color="#140a22" stop-opacity=".2"/><stop offset="1" stop-color="#140a22" stop-opacity="0"/></linearGradient></defs>');
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p07-08'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
