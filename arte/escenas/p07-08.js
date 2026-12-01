// p07-08 · Semanas antes: Pizzería, fiesta "Super Basura y Brujita ♡" y primera noche juntos (Acto I, noche tibia)
// Izquierda: noche tibia de fiesta pre-Halloween, pequeña pizzería iluminada en la esquina con letrero mudo de pizza,
//            guirnaldas cálidas, Super Basura (bolsa de basura negra + logo clásico de Superman + tapa de caneca)
//            y Brujita (Mar Opción A con vestido negro y sombrero de bruja, brazos descubiertos y estela mágica).
// Derecha: ventana cálida nocturna con ambos durmiendo bajo la cobija roja mientras Chispa cose el hilo de miel,
//          farolitos tibios y silla con la bolsa de basura/Superman, vestido/sombrero negro de brujita y tapa de caneca.
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
  var MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60', hi: '#eed0b8' };
  var PURPLE = '#7b4fb0', PURPLE_L = '#9b72d4', GOLD = '#e3b23c';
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
  function fist(x, y, ang, C, s) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ')">' +
      P('M-10 -10 C0 -14 14 -12 16 -2 C18 8 10 12 0 12 C-8 12 -12 6 -10 -10Z', C.skin) +
      '<path d="M4 -10 C8 -6 8 0 4 2 M10 -9 C14 -5 14 1 10 3" fill="none" stroke="' + C.sh2 + '" stroke-width="1.6" stroke-linecap="round"/>' +
      P('M-4 2 C2 0 8 2 8 6', 'none', ' stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"') + '</g>';
  }
  function plushBee(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="24" rx="34" ry="6" fill="#3b2516" opacity=".16"/>' +
      '<ellipse cx="-8" cy="-23" rx="12" ry="17" transform="rotate(-24 -8 -23)" fill="#bfeceb" stroke="#3b2d26" stroke-width="2.4"/>' +
      '<ellipse cx="10" cy="-24" rx="11" ry="16" transform="rotate(20 10 -24)" fill="#bfeceb" stroke="#3b2d26" stroke-width="2.4"/>' +
      '<path d="M-20 14 Q-24 22 -18 25 Q-12 22 -12 15 Z M-5 16 Q-8 24 -2 26 Q4 23 3 16 Z M10 15 Q8 23 14 25 Q19 22 18 14 Z" fill="#694426" stroke="#3b2516" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<ellipse cx="-4" cy="2" rx="31" ry="22" fill="#e8a81c" stroke="#3b2516" stroke-width="2.8"/>' +
      '<path d="M-21 -14 C-26 -2 -26 10 -20 19 L-12 20 C-17 10 -17 -2 -12 -16 Z M-6 -19 C-11 -4 -11 10 -5 23 L6 23 C1 10 1 -4 6 -18 Z" fill="#694426"/>' +
      '<ellipse cx="-6" cy="-9" rx="19" ry="7" fill="#ffe794" opacity=".42"/>' +
      '<ellipse cx="-4" cy="2" rx="31" ry="22" fill="none" stroke="#3b2516" stroke-width="2.8"/>' +
      '<path d="M-24 4 C-14 14 4 14 12 6" fill="none" stroke="#b37412" stroke-width="1.4" stroke-dasharray="3 3" opacity=".6"/>' +
      '<ellipse cx="17" cy="0" rx="18" ry="19" fill="#e8a81c" stroke="#3b2516" stroke-width="2.8"/>' +
      '<ellipse cx="20" cy="1" rx="14.5" ry="15" fill="#6d4728" stroke="#3b2516" stroke-width="2.5"/>' +
      '<ellipse cx="16" cy="-1" rx="2.9" ry="4" fill="#1e1510"/><ellipse cx="15.1" cy="-2.5" rx="1" ry="1.3" fill="#fff"/>' +
      '<ellipse cx="27" cy="-1.5" rx="2.2" ry="3.6" fill="#1e1510"/><ellipse cx="26.3" cy="-2.8" rx=".8" ry="1.1" fill="#fff"/>' +
      '<path d="M19 6 Q23 10 27 6" fill="none" stroke="#3b2314" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M16 -15 Q14 -26 9 -32 M25 -14 Q29 -24 35 -29" fill="none" stroke="#3b2516" stroke-width="2.8" stroke-linecap="round"/>' +
      '</g>';
  }
  function plushShark(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="24" rx="40" ry="6.5" fill="#5b3a2a" opacity=".16"/>' +
      '<path d="M30 2 C44 -10 56 -16 58 -22 C52 -10 48 0 42 4 C48 10 54 18 56 24 C44 20 36 14 30 10Z" fill="#6b95b8" stroke="#47617a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M-8 -18 C-4 -40 12 -44 18 -36 C16 -26 14 -20 12 -16Z" fill="#6b95b8" stroke="#47617a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M-12 -2 C-22 -14 -30 -12 -26 -2Z" fill="#5a83a8" stroke="#47617a" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M-46 4 C-46 -12 -26 -22 2 -20 C22 -18 36 -8 38 4 C36 16 20 24 -6 24 C-30 24 -46 16 -46 4Z" fill="#6b95b8" stroke="#47617a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-44 6 C-34 18 -14 23 12 22 C24 21 32 16 34 10 C18 12 -16 12 -44 6Z" fill="#f7f2e7"/>' +
      '<path d="M-40 6 C-16 11 12 11 32 9" fill="none" stroke="#b9c6d2" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<path d="M-12 -3 Q-10 2 -12 7 M-6 -2 Q-4 2 -6 6 M0 -1 Q2 2 0 5" fill="none" stroke="#47617a" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M-2 10 C-8 22 4 28 12 22 C14 16 10 10 6 8Z" fill="#6b95b8" stroke="#47617a" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="-27" cy="-5" r="3.8" fill="#1e242b"/><circle cx="-26" cy="-6.2" r="1.4" fill="#fff"/>' +
      '<ellipse cx="-24" cy="2" rx="4.2" ry="2.4" fill="#f29b9b" opacity=".72"/>' +
      '<path d="M-41 6 Q-34 10 -29 7" fill="none" stroke="#47617a" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }

  function starPoly(cx, cy, R, r, rot) {
    var d = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + (rot || 0) + i * Math.PI / 5, rr = i % 2 ? r : R; d += (i ? ' L' : 'M') + f(cx + Math.cos(a) * rr) + ' ' + f(cy + Math.sin(a) * rr); }
    return d + 'Z';
  }
  var seed = 7082;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* ---------------- defs ---------------- */
  var o = '<defs>' +
    '<linearGradient id="s0708-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e1538"/><stop offset=".5" stop-color="#362152"/><stop offset="1" stop-color="#58336e"/></linearGradient>' +
    '<radialGradient id="s0708-moonhalo"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset=".4" stop-color="#f3c9e8" stop-opacity=".18"/><stop offset="1" stop-color="#b07ad0" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0708-moon" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fffbe8"/><stop offset=".75" stop-color="#fff0bd"/><stop offset="1" stop-color="#f0d78e"/></radialGradient>' +
    '<radialGradient id="s0708-lila"><stop offset="0" stop-color="#f4e6ff" stop-opacity=".95"/><stop offset=".35" stop-color="#d4b3f5" stop-opacity=".48"/><stop offset="1" stop-color="#9479c9" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0708-warm"><stop offset="0" stop-color="#ffe5a3" stop-opacity=".95"/><stop offset=".45" stop-color="#f5b841" stop-opacity=".55"/><stop offset="1" stop-color="#d9962b" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0708-honey"><stop offset="0" stop-color="#fff4c0" stop-opacity="1"/><stop offset=".3" stop-color="#ffd25e" stop-opacity=".6"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="s0708-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a224a"/><stop offset="1" stop-color="#1a1532"/></linearGradient>' +
    '<radialGradient id="s0708-room" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#7a5a7e"/><stop offset=".6" stop-color="#4b3a62"/><stop offset="1" stop-color="#2e2548"/></radialGradient>' +
    '<linearGradient id="s0708-bag" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#282b36"/><stop offset=".45" stop-color="#1c1e26"/><stop offset="1" stop-color="#12141b"/></linearGradient>' +
    '<linearGradient id="s0708-quilt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c76f63"/><stop offset="1" stop-color="#8f4a52"/></linearGradient>' +
    '<linearGradient id="s0708-hat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#352b38"/><stop offset="1" stop-color="#19141c"/></linearGradient>' +
    '<linearGradient id="s0708-lid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6e9ee"/><stop offset=".5" stop-color="#b8bec8"/><stop offset="1" stop-color="#8d94a0"/></linearGradient>' +
    '<linearGradient id="s0708-pizwin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd685"/><stop offset="1" stop-color="#e69242"/></linearGradient>' +
    '<radialGradient id="s0708-grade" cx=".42" cy=".32" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6d6ee"/><stop offset="1" stop-color="#8568a6"/></radialGradient>' +
    '<clipPath id="s0708-win"><rect x="1100" y="80" width="820" height="500" rx="18"/></clipPath>' +
    '<radialGradient id="s0708-darkzone" cx="1680" cy="790" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0e0a1e" stop-opacity=".46"/><stop offset=".6" stop-color="#120d26" stop-opacity=".26"/><stop offset="1" stop-color="#120d26" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s0708-colfade" cx="290" cy="230" r="410" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#130b24" stop-opacity=".34"/><stop offset=".65" stop-color="#130b24" stop-opacity=".18"/><stop offset="1" stop-color="#130b24" stop-opacity="0"/></radialGradient>' +
    '</defs>';

  /* =========================== IZQUIERDA =========================== */
  // cielo tibio nocturno pre-Halloween + luna llena (zona L [60,50,620,480] bien calma y oscura)
  var MX = 790, MY = 218, MR = 132;
  o += '<g filter="url(#k-gouache)">' +
    '<rect x="-30" y="-30" width="1060" height="1060" fill="url(#s0708-sky)"/>' +
    '<circle cx="' + MX + '" cy="' + MY + '" r="390" fill="url(#s0708-moonhalo)"/>' +
    // colinas y tejados lejanos de la ciudad tibia
    '<path d="M-30 780 C160 760 320 770 480 762 C640 752 800 768 1030 756 L1030 1030 L-30 1030Z" fill="#321e48"/>' +
    '</g>';
  // estrellas suaves (tenues dentro de L)
  var st = '';
  for (var i = 0; i < 42; i++) {
    var sx = rnd() * 1000, sy = 20 + rnd() * 680, r = .9 + rnd() * 1.9;
    if (Math.hypot(sx - MX, sy - MY) < 175) continue;
    var z = sx < 640 && sy < 495;
    st += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(z ? r * .65 : r) + '" fill="#fff3c4" opacity="' + f(z ? .26 : .52 + rnd() * .38) + '" class="a-twinkle" style="animation-delay:-' + f(rnd() * 3) + 's"/>';
  }
  o += '<g>' + st + '</g>';
  // luna llena dorada
  o += '<circle cx="' + MX + '" cy="' + MY + '" r="210" fill="url(#s0708-moonhalo)" class="a-glow"/>';
  o += '<g filter="url(#k-gouache-lite)"><circle cx="' + MX + '" cy="' + MY + '" r="' + MR + '" fill="url(#s0708-moon)" stroke="#e8d28c" stroke-width="2.5"/>' +
    '<g fill="#efdfa6" opacity=".68"><circle cx="745" cy="182" r="19"/><circle cx="826" cy="264" r="13"/><circle cx="842" cy="168" r="9"/><circle cx="728" cy="262" r="7"/></g></g>';

  // silueta cálida de casitas lejanas de la fiesta con ventanitas iluminadas (por debajo de y=680)
  var town = 'M360 880 L360 750 L430 718 L500 750 L500 760 L540 760 L540 725 L605 695 L670 725 L670 770 L735 770 L735 732 L795 706 L860 732 L860 754 L930 754 L930 728 L1020 728 L1020 880Z';
  o += '<g filter="url(#k-gouache-lite)"><path d="' + town + '" fill="#281b3d"/>' +
    '<path d="M-30 880 C160 868 380 864 620 868 C800 870 920 864 1030 860 L1030 1030 L-30 1030Z" fill="#231736"/>' +
    '<path d="M360 870 L1020 864" stroke="#473363" stroke-width="5"/></g>';
  o += '<g filter="url(#k-glow)" fill="#ffd880">' +
    '<rect x="415" y="766" width="16" height="22" rx="2" opacity=".75"/><rect x="448" y="766" width="16" height="22" rx="2" opacity=".55"/>' +
    '<rect x="578" y="746" width="15" height="20" rx="2" opacity=".8"/><rect x="615" y="746" width="15" height="20" rx="2" opacity=".7"/>' +
    '<rect x="772" y="752" width="16" height="22" rx="2" opacity=".8"/><rect x="810" y="752" width="16" height="22" rx="2" opacity=".6"/>' +
    '<rect x="900" y="772" width="14" height="18" rx="2" opacity=".7"/></g>';

  // Muro bajo cálido de terraza/jardín con arbustos y adoquines suaves en la callecita
  var street = '';
  street += P('M370 848 L960 842 L960 882 L370 888Z', '#3d284a');
  street += P('M364 842 L968 836 L968 852 L364 858Z', '#5a3b64');
  street += '<path d="M380 925 Q460 912 540 925 M620 946 Q710 932 790 948 M260 955 Q340 942 420 956" fill="none" stroke="#39284f" stroke-width="2.5" opacity=".7"/>';
  // arbustos suaves tras el muro
  street += '<g fill="#2e4f3c" stroke="' + INK + '" stroke-width="2.2">' +
    '<circle cx="520" cy="832" r="24"/><circle cx="548" cy="836" r="19"/><circle cx="715" cy="830" r="22"/><circle cx="744" cy="835" r="18"/></g>';
  // poste festivo derecho que sostiene la guirnalda de la fiesta
  street += P('M934 524 L946 524 L948 866 L932 866Z', '#5a3a2e') + '<circle cx="940" cy="520" r="9" fill="#f5b841" stroke="' + INK + '" stroke-width="2"/>';
  o += '<g filter="url(#k-fig)">' + street + '</g>';

  /* ---------------- PEQUEÑA PIZZERÍA ILUMINADA (esquina inferior izquierda, debajo de L) ---------------- */
  var piz = '';
  // fachada cálida (x 0–310, y 560–940)
  piz += P('M-10 600 L306 600 L306 942 L-10 942Z', '#59374f');
  piz += P('M-10 865 L312 865 L312 945 L-10 945Z', '#3d263b');
  // techo de tejas terracota cálido
  piz += P('M-16 606 L320 606 L296 558 L-16 558Z', '#a85138');
  for (var tx = 10; tx < 305; tx += 34) piz += '<path d="M' + tx + ' 560 L' + (tx - 10) + ' 604" stroke="#7d3624" stroke-width="2.2"/>';
  // gran ventana luminosa de pizzería + puertita acogedora
  piz += P('M34 714 L204 714 L204 846 L34 846Z', 'url(#s0708-pizwin)');
  piz += '<path d="M34 775 L204 775 M119 714 L119 846" stroke="#8c5a3c" stroke-width="5"/>';
  piz += '<circle cx="80" cy="744" r="10" fill="#fff4c4" opacity=".9"/><circle cx="158" cy="744" r="10" fill="#fff4c4" opacity=".9"/>';
  piz += P('M220 714 L286 714 L286 908 L220 908Z', '#6e4232') + P('M232 728 L274 728 L274 806 L232 806Z', 'url(#s0708-pizwin)');
  piz += '<circle cx="276" cy="828" r="3.5" fill="#f5b841"/>';
  // letrero icónico mudo colgante con rebanada de pizza (sin texto legible!)
  piz += '<path d="M306 594 L348 594" stroke="#2c2238" stroke-width="4" stroke-linecap="round"/>';
  piz += '<path d="M320 594 L320 608 M340 594 L340 608" stroke="#2c2238" stroke-width="2.2"/>';
  piz += '<g transform="translate(330 634)">' +
    '<circle cx="0" cy="0" r="28" fill="#fdf0cf" stroke="' + INK + '" stroke-width="2.8"/>' +
    '<circle cx="0" cy="0" r="22" fill="none" stroke="#d97b43" stroke-width="2" stroke-dasharray="4 3"/>' +
    // rebanada de pizza icónica
    P('M-11 -9 C-2 -14 8 -14 14 -7 L-2 15Z', '#f7c631', ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"') +
    P('M-12 -9 C-3 -16 9 -16 15 -7 L12 -3 C6 -10 -2 -10 -10 -5Z', '#d97b43', ' stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"') +
    '<circle cx="-2" cy="-3" r="2.6" fill="#d6403a"/><circle cx="5" cy="-1" r="2.3" fill="#d6403a"/><circle cx="0" cy="5" r="2.1" fill="#d6403a"/>' +
    '</g>';
  // toldo cálido a rayas terracota y crema
  piz += P('M14 662 L300 662 L316 704 L4 704Z', '#d97b43');
  for (var ax = 30; ax < 292; ax += 44) {
    piz += P('M' + ax + ' 662 L' + (ax + 22) + ' 662 L' + (ax + 24) + ' 704 L' + (ax - 2) + ' 704Z', '#f9e7c2', ' stroke="none"');
  }
  piz += '<path d="M14 662 L300 662 L316 704 L4 704Z" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>';
  // festones del toldo
  var fest = '';
  for (var fx = 4; fx < 306; fx += 26) fest += 'M' + fx + ' 704 Q' + (fx + 13) + ' 718 ' + (fx + 26) + ' 704 ';
  piz += '<path d="' + fest + '" fill="#d97b43" stroke="' + INK + '" stroke-width="2.2"/>';

  // mesita exterior de la pizzería con dos porciones humeantes (una con borde de corazón ♡)
  piz += P('M258 860 L272 860 L269 928 L261 928Z', '#4c322a') + P('M244 924 L286 924 L286 932 L244 932Z', '#4c322a');
  piz += P('M226 850 C226 840 304 840 304 850 C304 866 288 872 265 872 C242 872 226 866 226 850Z', '#faf0dc');
  piz += P('M226 850 C244 858 286 858 304 850 L300 864 C282 874 248 874 230 864Z', '#e27d60');
  // dos sillitas a los lados
  piz += '<path d="M210 892 L228 892 L226 930 M210 864 L210 930 M302 892 L320 892 L318 930 M320 864 L320 930" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
  // tabla de pizza con 2 porciones
  piz += '<ellipse cx="265" cy="846" rx="25" ry="7.5" fill="#c98e52" stroke="' + INK + '" stroke-width="2"/>';
  piz += P('M248 846 L265 837 L263 849Z', '#f7c631', ' stroke="' + INK + '" stroke-width="1.4"') +
    P('M267 848 L282 839 L284 849Z', '#f7c631', ' stroke="' + INK + '" stroke-width="1.4"');
  // borde en corazón sutil en la rebanada izquierda + velita
  piz += '<path d="M248 845 C247 841 252 840 253 843 C254 840 258 840 258 844" fill="none" stroke="#d97b43" stroke-width="2.4" stroke-linecap="round"/>';
  piz += '<rect x="286" y="832" width="6" height="10" rx="2" fill="#fff3d4" stroke="' + INK + '" stroke-width="1.4"/><circle cx="289" cy="829" r="3" fill="#ffcf56"/>';
  o += '<g filter="url(#k-fig)">' + piz + '</g>';
  // luz tibia de la pizzería y el letrero
  o += '<circle cx="150" cy="790" r="190" fill="url(#s0708-warm)" opacity=".36" style="mix-blend-mode:screen"/>';
  o += '<circle cx="330" cy="634" r="76" fill="url(#s0708-warm)" opacity=".45" class="a-glow"/>';
  o += '<path d="M256 832 q-3 -8 2 -14 M276 834 q3 -7 -2 -13" fill="none" stroke="#fff3d4" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>';

  // Guirnaldas cálidas de fiesta + banderines (strictly below y=495, from pizzería roof to terrace post)
  var garPts = [[304, 586], [420, 622], [550, 636], [690, 628], [820, 594], [940, 536]];
  o += '<path d="' + sm(garPts) + '" fill="none" stroke="#3a2840" stroke-width="2.6"/>';
  // banderines festivos (incluyendo uno en forma de porción de pizza en el centro!)
  var penColors = ['#e27d60', '#f5b841', '#9b72d4', '#f7e2b8', '#f5b841', '#e27d60', '#9b72d4'];
  for (var bi = 0; bi < 7; bi++) {
    var t = (bi + .6) / 7.2;
    var bx = 304 + (940 - 304) * t;
    var by = 586 + (536 - 586) * t + Math.sin(t * Math.PI) * 76;
    if (bi === 3) {
      // banderín en forma de porción de pizza (easter egg)
      o += '<g transform="translate(' + f(bx) + ' ' + f(by) + ') rotate(-2)">' +
        P('M-13 0 L13 0 L0 26Z', '#f7c631', OLt) + P('M-13 0 L13 0 L11 6 L-11 6Z', '#d97b43', ' stroke="' + INK + '" stroke-width="1.6"') +
        '<circle cx="-3" cy="11" r="2.2" fill="#d6403a"/><circle cx="3" cy="14" r="2" fill="#d6403a"/></g>';
    } else {
      o += '<path d="M' + f(bx - 11) + ' ' + f(by) + ' L' + f(bx + 11) + ' ' + f(by) + ' L' + f(bx) + ' ' + f(by + 22) + 'Z" fill="' + penColors[bi] + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    }
  }
  // bombillitos cálidos de la guirnalda
  for (var li = 0; li < 9; li++) {
    var lt = (li + .35) / 9;
    var lx = 304 + (940 - 304) * lt;
    var ly = 586 + (536 - 586) * lt + Math.sin(lt * Math.PI) * 76 + 5;
    o += '<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="18" fill="url(#s0708-warm)" opacity=".5" class="a-glow" style="animation-delay:-' + f(li * .35) + 's"/>';
    o += '<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="5" fill="#fff3bf" stroke="' + INK + '" stroke-width="1.4"/>';
  }

  // CANECA sin tapa (el chiste de Super Basura!) y farolito de jardín
  var props = '';
  props += P('M852 868 L930 868 L922 974 L860 974Z', '#7c8794') +
    '<path d="M864 888 L867 966 M880 888 L881 968 M898 888 L898 968 M915 888 L911 966" stroke="#5f6a76" stroke-width="3"/>' +
    P('M844 860 L938 860 L938 874 L844 874Z', '#96a1ae') +
    '<path d="M874 860 C870 842 878 830 890 836 C886 846 890 852 896 860" fill="#e8c88a" stroke="' + INK + '" stroke-width="2"/>';
  // farolito cálido sobre el muro bajo del jardín
  props += P('M606 814 L630 814 L634 842 L602 842Z', '#ffe49e', OLt) + P('M602 814 L618 802 L634 814Z', '#3a2c44', OLt);
  o += '<g filter="url(#k-fig)">' + props + '</g>';
  o += '<circle cx="618" cy="828" r="55" fill="url(#s0708-warm)" opacity=".55" class="a-glow"/>';

  /* ---------- SUPER BASURA (Alejandro: bolsa de basura negra + logo clásico Superman + reloj izq + manilla der) ---------- */
  // marco local: cabeza (0,0) 240x280, cuello (120,192); sin antifaz, sonrisa feliz!
  var al = '';
  // capa improvisada hecha de bolsa de basura negra (sin bordes azules de Nightwing, fuera de zona L)
  al += P('M78 210 C42 238 -8 272 -66 302 C-122 332 -166 356 -204 374 C-182 396 -170 422 -166 452 C-132 438 -108 452 -82 462 C-66 436 -38 428 -8 432 C-6 400 8 372 34 352 C64 322 118 258 158 212 C128 198 102 198 78 210Z', 'url(#s0708-bag)');
  al += '<path d="M40 248 C-14 294 -84 336 -156 374 M60 288 C8 328 -54 374 -108 422" fill="none" stroke="#535b73" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>';
  al += '<path d="M-148 418 C-108 396 -62 374 -16 350" fill="none" stroke="#7d87a4" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>';
  // pierna lejana (doblada) - pantalón beige casual + tenis blanco
  al += P(tube([[42, 348], [-38, 408], [-58, 468]], 52, 44), '#c7b089');
  al += P('M-80 460 C-94 468 -102 484 -94 494 C-82 504 -54 498 -44 486 C-38 476 -46 460 -60 458Z', '#f4f1ea');
  // brazo lejano (IZQUIERDO de él, con RELOJ PLATEADO en muñeca): puño arriba en pose heroica
  al += P(tube([[160, 228], [214, 182], [262, 130]], 32, 26), ALE.skin);
  al += '<path d="M244 138 Q254 150 266 146" fill="none" stroke="#8f949b" stroke-width="7.5" stroke-linecap="round"/><circle cx="255" cy="144" r="6.5" fill="#c9ccd1" stroke="#5b5f66" stroke-width="1.6"/><circle cx="255" cy="144" r="3.6" fill="#f3f5f7"/>';
  al += fist(276, 118, -48, ALE, 1.25);
  // pierna cercana (estirada hacia atrás) - pantalón beige + tenis blanco
  al += P(tube([[72, 348], [-18, 438], [-108, 518]], 58, 46), 'url(#k-pants-ale)');
  al += '<path d="M40 380 C0 420 -40 460 -80 492" fill="none" stroke="#b39a72" stroke-width="3" stroke-linecap="round"/>';
  al += P('M-126 502 C-144 510 -152 528 -142 538 C-130 548 -98 544 -88 530 C-82 518 -94 502 -108 500Z', '#f4f1ea');
  al += '<path d="M-146 528 Q-118 538 -90 526" fill="none" stroke="#cfc6b8" stroke-width="2.4"/>';
  // cuello y torso: BOLSA DE BASURA NEGRA hecha disfraz casero con pliegues arrugados, brillos plásticos y nuditos en los hombros!
  al += P('M108 172 L132 172 L134 216 Q120 224 106 216Z', ALE.skin);
  var bag = 'M86 202 C104 196 138 196 158 202 C176 208 188 224 184 248 C176 292 156 334 126 368 C108 386 72 390 48 376 C30 364 28 340 40 310 C54 274 62 224 86 202Z';
  al += P(bag, 'url(#s0708-bag)');
  // borde inferior arrugado de la bolsa de basura
  al += '<path d="M36 350 C48 364 62 356 76 370 C90 382 108 370 124 370 C138 356 152 344 162 326" fill="none" stroke="#535b73" stroke-width="2.8" stroke-linecap="round" opacity=".65"/>';
  // nuditos / tiras de la bolsa amarrados en ambos hombros
  al += P('M84 202 C72 184 62 188 70 203 C58 194 52 206 70 214 C78 216 86 211 90 206Z', '#262a36', OLt);
  al += P('M154 202 C166 182 178 188 168 203 C178 196 184 208 168 216 C158 218 152 211 150 206Z', '#262a36', OLt);
  // brillos plásticos suaves y pliegues diagonales de bolsa de basura
  al += '<path d="M74 236 C96 226 122 222 146 222 M54 298 C76 312 104 316 132 308 M68 336 C92 346 118 340 138 326" fill="none" stroke="#626b87" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
  al += '<path d="M68 258 C78 242 96 232 114 230 M138 286 C150 278 160 264 166 250" fill="none" stroke="#9aa4c2" stroke-width="3.4" stroke-linecap="round" opacity=".52"/>';
  // EMBLEMA CLÁSICO DE SUPERMAN en el pecho (diamante amarillo dorado + borde rojo + "S" roja clásica!)
  al += '<g transform="translate(120 264) rotate(-8)">' +
    P('M-28 -14 L-16 -26 L16 -26 L28 -14 L0 24Z', '#f7c631', ' stroke="#d62828" stroke-width="4" stroke-linejoin="round"') +
    '<path d="M13 -19 C4 -23 -12 -20 -13 -11 C-14 -3 11 -4 10 5 C9 12 -4 14 -14 9" fill="none" stroke="#d62828" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M-20 -14 L18 -14" stroke="#d62828" stroke-width="1.6" opacity=".28"/>' +
    '</g>';
  // cabeza feliz (SIN antifaz!)
  al += '<use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>';
  // brazo cercano (DERECHO de él, con MANILLA NEGRA en muñeca) sosteniendo la tapa brillante de caneca como escudo
  al += P(tube([[74, 234], [116, 294], [174, 314]], 32, 26), ALE.skin);
  al += '<path d="M134 290 Q144 302 138 314" fill="none" stroke="#1f1a1c" stroke-width="8" stroke-linecap="round"/>';
  var lid = '<g transform="translate(210 310) rotate(-20)">' +
    '<ellipse cx="0" cy="0" rx="66" ry="74" fill="url(#s0708-lid)" stroke="' + INK + '" stroke-width="3"/>' +
    '<ellipse cx="0" cy="0" rx="54" ry="61" fill="none" stroke="#8d94a0" stroke-width="3"/>' +
    '<ellipse cx="0" cy="0" rx="36" ry="41" fill="none" stroke="#a5acb7" stroke-width="2.4"/>' +
    '<path d="M-8 -14 C-8 -22 8 -22 8 -14 L8 14 C8 22 -8 22 -8 14Z" fill="#9aa2ad" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M-40 -40 C-30 -54 -12 -62 6 -62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>' +
    '<path d="M28 48 l8 6 M36 40 l8 4" stroke="#6b7380" stroke-width="2" stroke-linecap="round"/>' +
    '</g>';
  al += lid;
  // sutil rim lighting lunar sobre Super Basura
  al += '<path d="M86 202 C110 194 140 196 160 206 M164 224 L260 128" fill="none" stroke="#fff6cf" stroke-width="3.2" stroke-linecap="round" opacity=".48"/>';
  o += '<circle cx="814" cy="356" r="180" fill="url(#s0708-moonhalo)" opacity=".32"/>';
  o += '<g transform="translate(744 236) scale(.66)" filter="url(#k-fig)">' + al + '</g>';
  // líneas de velocidad suaves
  o += '<g stroke="#f3d9ff" stroke-width="3" stroke-linecap="round" opacity=".32"><path d="M645 496 L575 532 M665 534 L605 566 M702 564 L650 594"/></g>';

  /* ---------- BRUJITA (Mar de Miel Opción A FIEL: vestido negro de brujita + sombrero negro + brazos descubiertos) ---------- */
  var mw = '';
  // melena negra larga al viento
  mw += '<g transform="rotate(24 120 192)"><use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/></g>';
  // escoba mágica
  mw += P('M-210 452 L330 330 L336 340 L-204 462Z', '#8c5a3c');
  mw += P('M-200 446 C-240 430 -290 434 -330 470 C-300 470 -290 480 -300 500 C-270 490 -250 500 -244 516 C-226 490 -206 480 -190 464Z', '#e2b85a');
  mw += '<path d="M-210 452 L-310 470 M-206 458 L-290 496 M-200 462 L-250 508" stroke="#b88a34" stroke-width="2.4" stroke-linecap="round"/>' +
    P('M-206 440 L-188 460 L-196 470 L-214 450Z', PURPLE, ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"');
  // brazo lejano (su IZQUIERDO): DESNUDO, agarra la escoba adelante, con MOÑA NEGRA + ANILLO FLORAL + uñas burdeos!
  mw += P(tube([[160, 236], [198, 290], [236, 352]], 27, 22), MAR.sh);
  mw += '<path d="M214 334 Q226 336 234 326" fill="none" stroke="#1f1a1c" stroke-width="5.5" stroke-linecap="round"/>'; // moña negra en muñeca izq
  mw += hand(244, 358, -40, MAR, 1.15, false, true);
  // anillo floral en mano izquierda
  mw += '<path d="M248 352 l6 -5" stroke="' + GOLD + '" stroke-width="2.2" stroke-linecap="round"/><circle cx="251" cy="349" r="2.6" fill="#f1a7b5" stroke="#b5566b" stroke-width=".9"/>';
  // piernas con medias oscuras translúcidas y botines negros
  function boot(x, y, ang, sc) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + (sc || 1) + ')">' + P('M-15 -46 L15 -46 L16 -6 C28 -4 40 2 40 12 L-16 12 C-17 -6 -16 -26 -15 -46Z', '#231c22') +
      P('M-18 10 L42 10 L42 18 C42 21 40 22 37 22 L-14 22 C-17 22 -18 20 -18 17Z', '#120d10') +
      '<path d="M-8 -38 l14 5 M-8 -30 l14 -5 M-8 -22 l14 5 M-8 -14 l14 -5" stroke="#6d6070" stroke-width="1.6" stroke-linecap="round"/></g>';
  }
  mw += P(tube([[92, 406], [140, 420], [178, 428]], 42, 36), '#382e3d');
  mw += P(tube([[178, 430], [140, 466], [104, 494]], 36, 30), '#382e3d');
  mw += boot(100, 500, 50, .82);
  mw += P(tube([[96, 400], [160, 398], [200, 404]], 46, 40), '#4a3d52');
  mw += P(tube([[202, 404], [198, 470], [186, 528]], 38, 32), '#4a3d52');
  mw += boot(184, 532, 12, .85);
  // VESTIDO NEGRO elegante de brujita: corpiño negro carbón + falda acampanada/ondulada negra + lazo morado/dorado en cintura
  mw += P('M110 174 L130 174 L131 216 Q120 223 109 216Z', MAR.skin);
  mw += P('M86 214 L100 210 C108 224 132 224 140 210 L154 214 C162 232 164 268 158 318 C138 326 104 326 84 318 C78 272 78 238 86 214Z', 'url(#k-dress-mar)');
  // falda acampanada y ondulada negra carbón
  mw += P('M82 316 C106 324 138 324 160 316 C188 346 226 378 242 412 C218 424 198 416 178 426 C154 434 132 424 108 430 C84 432 62 418 54 402 C62 372 72 344 82 316Z', '#231c22');
  mw += '<path d="M98 328 C92 362 84 394 78 420 M122 330 C122 364 124 396 122 424 M148 326 C160 358 174 390 186 418 M168 336 C192 362 210 388 224 410" fill="none" stroke="#3c323b" stroke-width="2.6" stroke-linecap="round"/>';
  // lazo sutil morado y dorado en la cintura + cadenita dorada
  mw += P('M80 308 C104 318 140 318 162 308 L164 322 C140 332 104 332 78 322Z', PURPLE, OLt);
  mw += P('M146 318 C158 334 162 350 156 364 C148 352 142 338 140 322Z', PURPLE, OLt);
  mw += '<circle cx="144" cy="318" r="4.5" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.3"/>';
  mw += '<path d="M108 218 Q120 238 132 218" fill="none" stroke="' + GOLD + '" stroke-width="1.5"/><circle cx="120" cy="229" r="2.1" fill="#f3cf6a"/>';
  // cabeza fiel Opción A (#k-mar-head-34-sonrisa con arete dorado) + sombrero negro clásico de bruja
  mw += '<use href="#k-mar-head-34-sonrisa" x="0" y="0" width="240" height="280"/>';
  mw += P('M36 74 C70 50 170 46 214 70 C224 78 216 88 196 90 C150 96 80 96 46 90 C28 86 26 80 36 74Z', 'url(#s0708-hat)');
  mw += P('M66 76 C74 30 96 -20 132 -56 C150 -74 176 -84 200 -82 C186 -70 174 -52 170 -30 C164 4 168 40 178 74 C140 82 100 82 66 76Z', 'url(#s0708-hat)');
  mw += P('M70 62 C104 70 146 70 176 62 L178 76 C146 84 104 84 68 76Z', PURPLE);
  mw += '<path d="' + starPoly(124, 69, 8.5, 3.8) + '" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  mw += '<path d="M120 -18 C130 -44 150 -64 172 -72" fill="none" stroke="#5a4d62" stroke-width="3.6" stroke-linecap="round" opacity=".65"/>';
  // brazo cercano (su DERECHO): DESNUDO, varita hacia adelante, con PULSERA MORADA en muñeca derecha y UÑAS BURDEOS!
  mw += P(tube([[76, 236], [124, 264], [176, 236]], 28, 22), MAR.skin);
  mw += '<path d="M158 234 Q166 246 162 256" fill="none" stroke="#5c3590" stroke-width="6.5" stroke-linecap="round"/><path d="M158 234 Q166 246 162 256" fill="none" stroke="' + PURPLE_L + '" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>';
  mw += '<path d="M190 226 L270 170" stroke="#3a2824" stroke-width="5.6" stroke-linecap="round"/><path d="M190 226 L270 170" stroke="#8c5a3c" stroke-width="2" stroke-linecap="round"/>';
  mw += '<path d="' + starPoly(276, 164, 17, 7, .2) + '" fill="#ffeaa8" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  mw += hand(186, 230, -36, MAR, 1.18, false, true);
  // sutil rim lighting lunar sobre sombrero y vestido
  mw += '<path d="M132 -56 C150 -74 176 -84 200 -82 C186 -70 174 -52 170 -30" fill="none" stroke="#fff6cf" stroke-width="2.8" stroke-linecap="round" opacity=".48"/>';
  mw += '<path d="M36 74 C70 50 170 46 214 70" fill="none" stroke="#f5e6ff" stroke-width="2.8" stroke-linecap="round" opacity=".42"/>';
  o += '<circle cx="592" cy="668" r="145" fill="url(#s0708-lila)" opacity=".26"/>';
  o += '<g transform="translate(518 536) scale(.64)" filter="url(#k-fig)">' + mw + '</g>';

  // estela mágica de chispitas doradas y lilas desde la varita de Brujita (hacia él y hacia el lomo)
  var trail = [[694, 640], [732, 622], [768, 590], [798, 550], [834, 512], [876, 488], [924, 492], [972, 528], [1012, 582]];
  var tr = '';
  o += '<path d="' + sm(trail) + '" fill="none" stroke="#f6ddff" stroke-width="18" stroke-linecap="round" opacity=".16" filter="url(#k-soft)"/>';
  o += '<path d="' + sm(trail) + '" fill="none" stroke="#fff3cf" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 14" opacity=".68"/>';
  trail.forEach(function (p, i) {
    var R = 14 - i * .6, rot = i * .55;
    tr += '<g class="a-twinkle" style="animation-delay:-' + f(i * .28) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(R * 2.4) + '" fill="' + (i % 2 ? 'url(#s0708-warm)' : 'url(#s0708-lila)') + '" opacity=".55"/>' +
      '<path d="' + starPoly(p[0], p[1], R, R * .44, rot) + '" fill="' + (i % 2 ? '#ffeaa8' : '#efe2ff') + '" stroke="' + (i % 2 ? '#c9962b' : '#8a6cc4') + '" stroke-width="1.3" stroke-linejoin="round"/></g>';
    if (i < trail.length - 1) {
      var q = trail[i + 1], mx = (p[0] + q[0]) / 2 + (i % 2 ? 11 : -11), my = (p[1] + q[1]) / 2 + (i % 2 ? -13 : 13);
      tr += '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="3" fill="#fff5cc" class="a-twinkle" style="animation-delay:-' + f(i * .42 + .7) + 's"/>';
    }
  });
  o += '<g>' + tr + '</g>';
  o += '<g class="a-twinkle"><circle cx="695" cy="641" r="46" fill="url(#s0708-warm)" opacity=".6"/></g>';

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
  room += '<path d="M1600 110 L1760 110 L1740 260 L1580 260Z" fill="#cfd6ff" opacity=".08"/>';
  // cabecero
  room += P('M1240 300 L1240 170 C1240 120 1340 100 1460 100 C1580 100 1680 120 1680 170 L1680 300Z', '#7a4c34');
  room += '<path d="M1270 290 L1270 180 C1270 140 1350 126 1460 126 C1570 126 1650 140 1650 180 L1650 290" fill="none" stroke="#5a3626" stroke-width="4"/>';
  room += P('M1214 240 L1706 240 L1740 600 L1180 600Z', '#e6d8c2');
  // almohadas
  room += P('M1270 234 C1268 204 1300 196 1360 198 C1420 200 1450 210 1452 238 C1454 270 1420 284 1360 284 C1300 284 1272 268 1270 234Z', '#efe6d4');
  room += P('M1470 238 C1470 210 1500 200 1560 198 C1620 196 1652 204 1650 234 C1648 268 1620 284 1560 284 C1500 284 1468 270 1470 238Z', '#efe6d4');
  o += '<g clip-path="url(#s0708-win)"><g filter="url(#k-gouache-lite)">' + room + '</g>';
  // melena de ella esparcida en la almohada
  o += '<g transform="translate(1476 179) scale(.66)"><g transform="rotate(-13 120 192)"><use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/></g></g>';
  // hombros acolchados y cuellos asomando bajo la cobija (pose orgánica, acurrucada)
  var sleepers = '';
  sleepers += P('M1376 292 L1400 292 L1402 324 Q1388 330 1374 324Z', ALE.skin);
  sleepers += P('M1312 350 C1318 318 1346 306 1388 308 C1424 310 1446 322 1454 350Z', '#2a2528');
  sleepers += '<path d="M1372 310 Q1388 324 1404 310" fill="none" stroke="#423b40" stroke-width="2.6" stroke-linecap="round"/>';
  // Mar: cabecita recostada suavemente hacia su hombro/almohada, hombros cálidos con tirantes del vestido negro
  sleepers += P('M1544 294 L1568 294 L1570 326 Q1556 332 1542 326Z', MAR.skin);
  sleepers += P('M1494 350 C1500 320 1522 308 1556 308 C1592 308 1616 320 1624 350Z', MAR.skin);
  sleepers += P('M1520 350 C1524 320 1538 313 1556 313 C1574 313 1588 320 1592 350Z', '#231c22');
  sleepers += P('M1524 314 L1531 314 L1530 332 L1522 332Z M1581 314 L1588 314 L1590 332 L1582 332Z', '#231c22', ' stroke="none"');
  sleepers += '<path d="M1542 316 Q1556 328 1570 316" fill="none" stroke="' + MAR.sh + '" stroke-width="2" stroke-linecap="round"/>';
  o += '<g filter="url(#k-fig)">' + sleepers + '</g>';

  // cabezas dormidas, inclinadas tiernamente una hacia la otra
  o += '<g filter="url(#k-fig)">' +
    '<g transform="translate(1310 176) scale(.66)"><g transform="rotate(11 120 192)"><use href="#k-ale-head-34-dormido" x="0" y="0" width="240" height="280"/></g></g>' +
    '<g transform="translate(1476 179) scale(.66)"><g transform="rotate(-13 120 192)"><use href="#k-mar-head-34i-dormida" x="0" y="0" width="240" height="280"/></g></g>' +
    '</g>';
  // cobija de retazos acolchada con pliegues suaves reales y brazos saliendo naturalmente por debajo del doblez
  var quilt = '';
  quilt += P('M1196 336 C1285 316 1375 322 1432 336 C1460 343 1495 343 1524 336 C1580 322 1655 316 1734 336 L1760 600 L1170 600Z', 'url(#s0708-quilt)');
  // volumen acolchado de los cuerpos y pliegues suaves donde se apoyan los antebrazos
  quilt += '<path d="M1268 378 C1260 436 1268 510 1284 586 C1330 594 1396 592 1424 578 C1434 500 1426 420 1398 372Z" fill="#b45a56" opacity=".42"/>';
  quilt += '<path d="M1682 378 C1690 436 1682 510 1666 586 C1620 594 1554 592 1526 578 C1516 500 1524 420 1552 372Z" fill="#b45a56" opacity=".42"/>';
  quilt += '<path d="M1284 390 C1306 434 1314 504 1306 566 M1666 390 C1644 434 1636 504 1644 566" fill="none" stroke="#d98778" stroke-width="5" opacity=".45" stroke-linecap="round"/>';
  var q = '';
  for (var qx = 1220; qx < 1740; qx += 64) q += 'M' + qx + ' 350 L' + (qx - 8 + (qx - 1460) * .06) + ' 600 ';
  quilt += '<path d="' + q + 'M1190 420 C1400 412 1560 412 1740 420 M1180 500 C1400 490 1560 490 1752 500" fill="none" stroke="#7a3a44" stroke-width="2.4" stroke-dasharray="7 5" opacity=".82"/>';
  quilt += '<g fill="#f5c64a" opacity=".6"><circle cx="1260" cy="460" r="5"/><circle cx="1390" cy="540" r="5"/><circle cx="1650" cy="455" r="5"/><circle cx="1560" cy="560" r="5"/><circle cx="1324" cy="414" r="4"/><circle cx="1592" cy="414" r="4"/></g>';
  // pliegues y depresiones suaves bajo las manos unidas en el centro
  quilt += '<ellipse cx="1470" cy="380" rx="36" ry="14" fill="#6b2e38" opacity=".22"/>';
  quilt += '<path d="M1420 376 Q1470 392 1520 376" fill="none" stroke="#7a3a44" stroke-width="2.6" opacity=".46" stroke-linecap="round"/>';
  quilt += '<path d="M1430 382 Q1470 396 1510 382" fill="none" stroke="#e49a89" stroke-width="2.8" opacity=".42" stroke-linecap="round"/>';

  // Antebrazo IZQUIERDO de Alejandro saliendo cómodamente del doblez (con RELOJ PLATEADO)
  quilt += P(tube([[1405, 348], [1428, 366], [1454, 374]], 24, 18), ALE.skin);
  quilt += '<path d="M1408 358 Q1428 372 1450 378" fill="none" stroke="' + ALE.sh + '" stroke-width="4.5" stroke-linecap="round" opacity=".75"/>';
  // reloj plateado en muñeca izquierda
  quilt += '<path d="M1442 368 Q1448 375 1454 372" fill="none" stroke="#8f949b" stroke-width="5" stroke-linecap="round"/><circle cx="1448" cy="371" r="4.2" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.3"/><circle cx="1448" cy="371" r="2.2" fill="#f2f4f6"/>';
  // mano izquierda de él descansando y entrelazada con la de ella
  quilt += '<g transform="translate(1464 376) rotate(12)">' +
    P('M-8 -7 C2 -10 13 -7 15 -1 C16 5 10 9 1 9 C-6 9 -10 4 -8 -7Z', ALE.skin) +
    P('M-1 -8 C3 -14 10 -12 9 -6', ALE.skin, OLt) +
    '<path d="M4 1.5 l7 0 M3 4.8 l6 .5" stroke="' + ALE.sh2 + '" stroke-width="1.4" stroke-linecap="round"/>' +
    '</g>';

  // Antebrazo DERECHO de Mar de Miel saliendo cómodamente del doblez (con PULSERA MORADA + UÑAS BURDEOS)
  quilt += P(tube([[1535, 348], [1512, 366], [1486, 374]], 22, 17), MAR.skin);
  quilt += '<path d="M1532 358 Q1512 372 1490 378" fill="none" stroke="' + MAR.sh + '" stroke-width="4.2" stroke-linecap="round" opacity=".75"/>';
  // manilla morada trenzada en muñeca derecha
  quilt += '<path d="M1496 368 Q1490 375 1484 372" fill="none" stroke="#5c3590" stroke-width="5.2" stroke-linecap="round"/><path d="M1496 368 Q1490 375 1484 372" fill="none" stroke="#9b72d4" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 1.8"/>';
  // mano derecha de ella entrelazada con dedos suaves y uñas burdeos
  quilt += '<g transform="translate(1478 376) rotate(168) scale(1 -1)">' +
    P('M-7 -7 C2 -10 13 -7 15 -1 C16 5 10 9 1 9 C-6 9 -10 4 -7 -7Z', MAR.skin) +
    P('M0 -8 C3 -14 10 -12 9 -6', MAR.skin, OLt) +
    '<path d="M4 1.5 l7 0 M3 4.8 l6 .5" stroke="' + MAR.sh2 + '" stroke-width="1.4" stroke-linecap="round"/>' +
    '<ellipse cx="14" cy="-1" rx="1.3" ry="1.6" fill="#7a1f2e"/><ellipse cx="12.5" cy="4" rx="1.3" ry="1.5" fill="#7a1f2e"/><ellipse cx="9.8" cy="7.5" rx="1.2" ry="1.4" fill="#7a1f2e"/>' +
    '</g>';

  // Doblez suave crema de la cobija ENCIMA del nacimiento de los brazos (sensación real de arropar y salir de debajo)
  quilt += P('M1192 336 C1285 316 1375 322 1432 336 C1460 343 1495 343 1524 336 C1580 322 1655 316 1736 336 L1738 362 C1660 345 1585 348 1532 360 C1502 367 1456 367 1424 360 C1370 348 1285 345 1190 362Z', '#f3dec3');
  quilt += '<path d="M1194 353 C1285 336 1370 340 1424 352 C1456 359 1502 359 1532 352 C1585 340 1660 336 1734 353" fill="none" stroke="#c99e76" stroke-width="2.2" stroke-dasharray="6 5" opacity=".75"/>';
  // pliegues sutiles en el doblez sobre los brazos
  quilt += '<path d="M1374 342 C1392 349 1410 355 1428 357 M1574 342 C1556 349 1538 355 1522 357" fill="none" stroke="#c99e76" stroke-width="2.4" stroke-linecap="round" opacity=".68"/>';

  // Sus tres peluches favoritos descansando sobre la cama (tiburón Blåhaj y dos abejitas)
  quilt += plushBee(1290, 515, 0.74, -4);
  quilt += plushBee(1348, 525, 0.44, 6);
  quilt += plushShark(1620, 510, 0.84, -4);

  o += '<g filter="url(#k-fig)">' + quilt + '</g>';

  // SILLA DE LOS DISFRACES: bolsa de basura negra doblada con escudo rojo/amarillo de Superman,
  // vestido negro + sombrero negro de brujita (CON cinta morada/dorada), y tapa de caneca recostada!
  // (SIN antifaz ni capa azul de Nightwing)
  var chair = '';
  chair += P('M1790 230 L1800 470 L1786 590 L1800 590 L1816 480 L1880 480 L1890 590 L1904 590 L1896 470 L1896 230 C1870 220 1816 220 1790 230Z', '#8c5a3c');
  chair += '<path d="M1806 250 L1882 250 M1806 300 L1882 300" stroke="#6e4430" stroke-width="5"/>';
  chair += P('M1784 466 L1906 466 L1906 486 L1784 486Z', '#a8724a');
  // vestido negro de brujita colgado detrás en el respaldo
  chair += P('M1848 232 C1864 226 1888 228 1898 240 C1904 294 1900 356 1906 416 C1890 426 1872 422 1858 426 C1856 364 1850 296 1848 232Z', '#231c22');
  chair += '<path d="M1856 322 Q1880 326 1901 320" fill="none" stroke="' + PURPLE + '" stroke-width="5" stroke-linecap="round"/>';
  // bolsa de basura negra doblada sobre el respaldo izquierdo con nuditos y escudo Superman rojo/amarillo!
  chair += P('M1788 242 C1804 230 1852 230 1866 244 C1870 302 1866 366 1870 424 C1850 434 1826 428 1806 434 C1794 428 1788 422 1784 414 C1790 356 1784 296 1788 242Z', 'url(#s0708-bag)');
  chair += P('M1792 242 C1788 226 1798 224 1802 238Z M1854 242 C1858 226 1868 226 1864 242Z', '#262a36', OLt);
  chair += '<path d="M1802 268 C1814 316 1810 368 1806 416 M1838 264 C1840 314 1838 364 1840 416" fill="none" stroke="#535b73" stroke-width="2.6" stroke-linecap="round" opacity=".65"/>';
  chair += '<g transform="translate(1825 322) rotate(5)">' +
    P('M-18 -9 L-10 -17 L10 -17 L18 -9 L0 16Z', '#f7c631', ' stroke="#d62828" stroke-width="2.6" stroke-linejoin="round"') +
    '<path d="M8 -12 C2 -15 -8 -13 -9 -7 C-9 -2 7 -2 6 4 C6 8 -3 9 -9 6" fill="none" stroke="#d62828" stroke-width="3.2" stroke-linecap="round"/>' +
    '</g>';
  // sombrero negro clásico de brujita posado sobre el asiento de la silla (con cinta morada y hebilla dorada)
  chair += P('M1794 462 C1818 452 1878 452 1902 462 C1908 470 1898 474 1878 474 C1848 476 1818 476 1798 472 C1788 470 1788 466 1794 462Z', 'url(#s0708-hat)');
  chair += P('M1814 462 C1820 430 1838 396 1860 378 C1854 400 1854 430 1878 462Z', 'url(#s0708-hat)');
  chair += P('M1816 452 C1838 458 1864 458 1876 452 L1878 462 C1858 466 1836 466 1814 462Z', PURPLE);
  chair += '<rect x="1842" y="454" width="8" height="7" rx="1.5" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.2"/>';
  // tapa metálica de caneca recostada junto a la silla
  chair += '<g transform="translate(1752 548) rotate(-14)"><ellipse cx="0" cy="0" rx="30" ry="34" fill="url(#s0708-lid)" stroke="' + INK + '" stroke-width="2.6"/><ellipse cx="0" cy="0" rx="20" ry="24" fill="none" stroke="#8d94a0" stroke-width="2"/></g>';
  o += '<g filter="url(#k-fig)">' + chair + '</g>';
  o += '</g>'; // fin recorte ventana

  // CHISPA cosiendo el hilo de miel entre los meñiques
  o += '<circle cx="1472" cy="378" r="36" fill="url(#s0708-honey)" class="a-glow"/>';
  o += '<path d="M1464 378 C1468 386 1476 388 1480 380 C1484 372 1470 370 1468 376 C1466 382 1476 385 1482 378" fill="none" stroke="#ffd25e" stroke-width="2.8" stroke-linecap="round" filter="url(#k-glow)"/>';
  o += '<path d="M1480 376 C1476 364 1478 350 1484 340" fill="none" stroke="#ffe38a" stroke-width="2" stroke-linecap="round" filter="url(#k-glow)"/>';
  o += '<g class="a-float"><use href="#k-chispa-viva" x="1448" y="286" width="68" height="68"/><path d="M1482 334 L1486 348" stroke="#d7dbe3" stroke-width="2.2" stroke-linecap="round"/></g>';
  o += '<g filter="url(#k-glow)" fill="#fff1b0">' +
    '<circle cx="1440" cy="396" r="2.6" class="a-twinkle"/><circle cx="1526" cy="456" r="2.4" class="a-twinkle" style="animation-delay:-1s"/><circle cx="1462" cy="464" r="2" class="a-twinkle" style="animation-delay:-2s"/></g>';
  o += '<circle cx="1482" cy="385" r="220" fill="url(#s0708-warm)" opacity=".32" style="mix-blend-mode:screen" clip-path="url(#s0708-win)"/>';

  // marco de la ventana, cortinas, alféizar y FAROLITO TIBIO de fiesta (sin calabazas ni murciélagos)
  var frame = '';
  frame += P('M1094 96 C1100 120 1120 180 1150 240 C1170 280 1160 330 1150 380 C1140 440 1120 520 1104 586 L1094 586Z', '#5e4a8c');
  frame += P('M1926 96 C1920 120 1906 180 1890 230 C1880 270 1890 330 1900 380 C1908 440 1916 520 1924 586 L1926 586Z', '#5e4a8c');
  frame += '<path d="M1110 130 C1130 200 1150 260 1146 330 M1910 130 C1896 200 1886 260 1892 330" fill="none" stroke="#4a3a74" stroke-width="3"/>';
  frame += '<rect x="1090" y="70" width="840" height="520" rx="22" fill="none" stroke="#8c5a3c" stroke-width="22"/>';
  frame += '<rect x="1078" y="58" width="864" height="544" rx="28" fill="none" stroke="' + INK + '" stroke-width="3"/><rect x="1101" y="81" width="818" height="498" rx="14" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  frame += P('M1060 590 L1960 590 L1970 622 L1050 622Z', '#a8724a');
  frame += '<path d="M1060 604 L1960 604" stroke="#8c5a3c" stroke-width="3"/>';
  o += '<g filter="url(#k-fig)">' + frame + '</g>';
  // farolito cálido sobre el alféizar izquierdo (reemplaza la calabaza)
  o += '<g filter="url(#k-fig)">' +
    P('M1126 540 L1164 540 L1168 584 L1122 584Z', '#ffe39a', OLt) +
    '<path d="M1145 540 L1145 584" stroke="' + INK + '" stroke-width="1.6" opacity=".65"/>' +
    P('M1118 540 L1145 522 L1172 540Z', '#3a2c44', OLt) +
    P('M1118 584 L1172 584 L1174 590 L1116 590Z', '#3a2c44', OLt) +
    '<path d="M1136 522 C1136 512 1154 512 1154 522" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' +
    '</g>';
  o += '<circle cx="1145" cy="562" r="78" fill="url(#s0708-warm)" opacity=".55" class="a-glow"/>';
  // farolitos tibios colgando del alero exterior (reemplazan los murciélagos dormidos; fuera de zona R)
  o += '<g class="a-float"><use href="#k-farolito" x="1165" y="16" width="48" height="66"/></g>';
  o += '<g class="a-float" style="animation-delay:-1.8s"><use href="#k-farolito" x="1845" y="18" width="46" height="64"/></g>';
  // hiedra subiendo por la pared izquierda de la casa (lejos de zona R)
  o += '<g opacity=".85"><path d="M1040 1000 C1060 900 1030 820 1060 740 C1076 700 1070 660 1084 620" fill="none" stroke="#2f4f3a" stroke-width="4"/>' +
    [[1052, 940], [1046, 860], [1056, 780], [1072, 690], [1080, 640]].map(function (p, i) { return '<ellipse cx="' + (p[0] + (i % 2 ? 12 : -12)) + '" cy="' + p[1] + '" rx="12" ry="7" fill="#3a5a44" transform="rotate(' + (i % 2 ? 30 : -30) + ' ' + p[0] + ' ' + p[1] + ')"/>'; }).join('') + '</g>';
  // luciérnagas cálidas flotando cerca de la hiedra y el alféizar (fuera de zona R)
  o += '<g><use href="#k-luciernaga" x="1032" y="695" width="32" height="32" class="a-twinkle"/><use href="#k-luciernaga" x="1220" y="620" width="28" height="28" class="a-twinkle" style="animation-delay:-1.4s"/><use href="#k-luciernaga" x="1056" y="790" width="26" height="26" class="a-twinkle" style="animation-delay:-2.2s"/></g>';

  /* ---------------- ETALONAJE + PAPEL ---------------- */
  o += '<rect width="2000" height="1000" fill="url(#s0708-grade)" style="mix-blend-mode:multiply" opacity=".48" pointer-events="none"/>';
  o += '<rect x="0" y="0" width="900" height="750" fill="url(#s0708-colfade)" pointer-events="none"/>';
  o += '<rect x="1200" y="560" width="800" height="440" fill="url(#s0708-darkzone)" pointer-events="none"/>';
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';

  (window.ESCENAS = window.ESCENAS || {})['p07-08'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">' + o + '</svg>';
})();
