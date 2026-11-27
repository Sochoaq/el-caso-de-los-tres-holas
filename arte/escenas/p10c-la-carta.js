// p09-10 · v3 · "La pista final" (vista 6, págs. 11–12).
// IZQUIERDA: noche de noviembre en la boca de la Cueva de los Murciélagos. Alejandro, sentado en una roca, escribe la
// carta en secreto a la luz de Chispa; un murciélago bebé curioso se asoma por encima de su hombro y murciélagos
// sonrientes revolotean y se asoman desde la cueva.
// Al cruzar el lomo la noche se vuelve amanecer dorado: es el 6 de diciembre.
// DERECHA: la carta: hoja de papel crema (girada 1,2°) con sombra suave y el lacre vino roto en una esquina.
// El papel va LIMPIO dentro de R:[1110, 80, 1930, 925] (ahí el motor pone el texto HTML de la carta).
// Chispa, con una gorrita de cazador diminuta, sostiene una lupa en la esquina superior derecha de la hoja, fuera del texto.
// Zonas: L:[60, 50, 620, 340, 'oscuro', 'start'] · R:[1110, 80, 1930, 925, 'claro', 'start'].
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var KA = window.KIT_ARM;
  var ALE = KA ? KA.SKIN.ale : { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f', hi: '#fbe6d4' };
  function f(n) { return Math.round(n * 10) / 10; }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra === undefined ? OL : extra) + '/>'; }
  function arm(o) { return KA ? KA.arm(o) : ''; }
  var seed = 6120;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* ------------------------------------------------------------ defs */
  var o = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice"><defs>' +
    '<linearGradient id="s10c-sky" x1="0" y1="200" x2="2000" y2="700" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#0e1233"/><stop offset=".3" stop-color="#171b3a"/><stop offset=".42" stop-color="#2b2550"/>' +
      '<stop offset=".48" stop-color="#5a3f6e"/><stop offset=".515" stop-color="#b8708a"/><stop offset=".56" stop-color="#ee9f6c"/>' +
      '<stop offset=".68" stop-color="#f7c65a"/><stop offset="1" stop-color="#ffe2a0"/></linearGradient>' +
    '<linearGradient id="s10c-skyv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0e2a" stop-opacity=".55"/><stop offset=".55" stop-color="#0b0e2a" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="s10c-sun" cx="1560" cy="1040" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6cf"/><stop offset=".3" stop-color="#ffdf8a" stop-opacity=".8"/><stop offset=".7" stop-color="#f5b841" stop-opacity=".25"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10c-lamp"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".3" stop-color="#ffd98a" stop-opacity=".5"/><stop offset=".7" stop-color="#f5b841" stop-opacity=".12"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="s10c-cave" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#05040f"/><stop offset=".7" stop-color="#120f26"/><stop offset="1" stop-color="#231d3d"/></radialGradient>' +
    '<linearGradient id="s10c-rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b4270"/><stop offset=".6" stop-color="#352d55"/><stop offset="1" stop-color="#241e3e"/></linearGradient>' +
    '<linearGradient id="s10c-ground" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1d1a35"/><stop offset=".55" stop-color="#2c2747"/><stop offset=".8" stop-color="#5b4a63"/><stop offset="1" stop-color="#b88a6a"/></linearGradient>' +
    '<linearGradient id="s10c-night" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#14122e" stop-opacity=".55"/><stop offset=".55" stop-color="#14122e" stop-opacity=".22"/><stop offset=".9" stop-color="#14122e" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="s10c-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf4e3"/><stop offset=".6" stop-color="#f8eed8"/><stop offset="1" stop-color="#f3e2c2"/></linearGradient>' +
    '<linearGradient id="s10c-pagelight" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd98a" stop-opacity=".22"/><stop offset=".5" stop-color="#ffe9b8" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<filter id="s10c-shadow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="12"/></filter>' +
    '<pattern id="s10c-tartan" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#d9962b"/><rect y="3" width="10" height="2.4" fill="#b8741c" opacity=".75"/><rect x="3" width="2.4" height="10" fill="#b8741c" opacity=".75"/><rect y="7.5" width="10" height=".8" fill="#6b4226" opacity=".8"/><rect x="7.5" width=".8" height="10" fill="#6b4226" opacity=".8"/></pattern>' +
    '</defs>';

  /* ------------------------------------------------- 1. cielo: noche → amanecer */
  o += '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s10c-sky)"/>' +
    '<rect x="-30" y="-30" width="1100" height="1060" fill="url(#s10c-skyv)"/>' +
    '<rect x="900" y="-30" width="1130" height="1060" fill="url(#s10c-sun)"/>';
  // estrellas (solo en la noche; tenues dentro de la zona de texto)
  for (var i = 0; i < 46; i++) {
    var sx = rnd() * 940, sy = rnd() * 520, inZ = sx > 50 && sx < 630 && sy > 40 && sy < 350;
    var op = inZ ? .18 + rnd() * .2 : .4 + rnd() * .5;
    op *= Math.max(0, Math.min(1, (960 - sx) / 260));
    o += '<g class="a-twinkle" style="animation-delay:-' + (rnd() * 3).toFixed(1) + 's"><circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(1.2 + rnd() * 1.6) + '" fill="#fff3c4" opacity="' + op.toFixed(2) + '"/></g>';
  }
  o += '<g class="a-twinkle"><use href="#k-estrella" x="700" y="380" width="26" height="26" opacity=".8"/></g>' +
    '<g class="a-twinkle" style="animation-delay:-1.4s"><use href="#k-estrella" x="860" y="250" width="20" height="20" opacity=".6"/></g>';
  // luna menguante baja de noviembre (fuera de la zona de texto)
  o += '<circle cx="770" cy="170" r="110" fill="url(#s10c-lamp)" opacity=".22"/><path d="M786 132 A42 42 0 1 0 790 208 A33 33 0 1 1 786 132Z" fill="#fff3c4" opacity=".9"/>';
  // nubecitas del amanecer en los márgenes de la derecha
  o += '<g opacity=".75"><g class="a-drift"><use href="#k-nube-atardecer" x="1500" y="-60" width="300" height="160"/></g></g>' +
    '<g opacity=".7"><g class="a-drift" style="animation-delay:-14s"><use href="#k-nube-atardecer" x="1010" y="880" width="260" height="140"/></g></g>';

  /* -------------------------------------------- 2. colinas y bosque lejano */
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M-30 520 C120 470 260 500 400 470 C560 440 700 480 860 500 C960 512 1040 540 1140 560 L1140 1030 L-30 1030Z" fill="#2f2950" opacity=".9"/>' +
    '<path d="M700 600 C820 560 940 590 1060 620 C1120 636 1160 660 1200 700 L1200 1030 L700 1030Z" fill="#7a5a78" opacity=".55"/>';
  for (i = 0; i < 9; i++) {
    var px = 560 + i * 48 + rnd() * 20, ph = 70 + rnd() * 50;
    o += '<use href="#k-pino-lejano" x="' + f(px) + '" y="' + f(560 - ph + i * 6) + '" width="' + f(ph * 200 / 360) + '" height="' + f(ph) + '" opacity="' + (.6 - i * .05).toFixed(2) + '"/>';
  }
  o += '</g>';

  /* ---------------------------------------------- 3. la Cueva de los Murciélagos */
  o += '<g filter="url(#k-gouache-lite)">' +
    // masa rocosa
    '<path d="M-40 420 C40 392 140 384 240 396 C340 406 420 420 490 450 C560 480 600 540 620 620 C640 700 650 800 660 1040 L-40 1040Z" fill="url(#s10c-rock)"/>' +
    // boca de la cueva
    '<path d="M50 1040 C40 900 52 760 110 660 C160 580 250 548 330 566 C410 584 460 650 480 740 C496 820 498 930 494 1040Z" fill="url(#s10c-cave)"/>' +
    '</g>';
  // borde de la boca con contorno y luz lavanda
  o += '<path d="M50 1040 C40 900 52 760 110 660 C160 580 250 548 330 566 C410 584 460 650 480 740 C496 820 498 930 494 1040" fill="none" stroke="#1a1530" stroke-width="10" opacity=".7"/>' +
    '<path d="M70 760 C90 680 150 600 240 574 C300 560 380 570 430 620" fill="none" stroke="#9d8fd0" stroke-width="3" opacity=".45" stroke-linecap="round"/>' +
    '<path d="M-20 414 C80 388 180 386 280 400 C380 414 460 438 520 476" fill="none" stroke="#a99bd8" stroke-width="4" opacity=".4" stroke-linecap="round"/>';
  // estalactitas
  [[150, 618, 46], [205, 586, 60], [262, 572, 40], [322, 574, 54], [380, 598, 38], [425, 640, 30]].forEach(function (s) {
    o += '<path d="M' + (s[0] - 14) + ' ' + (s[1] - 6) + ' Q' + s[0] + ' ' + (s[1] + s[2]) + ' ' + (s[0] + 14) + ' ' + (s[1] - 6) + 'Z" fill="#2a2347"/>';
  });
  // murciélagos que se asoman desde la oscuridad de la cueva (sonrientes)
  [[150, 760, 62, 0], [300, 700, 54, -.8], [360, 830, 60, -1.6], [220, 880, 48, -2.2]].forEach(function (b) {
    o += '<g transform="translate(' + b[0] + ' ' + b[1] + ')"><g class="a-float" style="animation-delay:' + b[3] + 's">' +
      '<use href="#k-murcielago-plegado" x="' + f(-b[2] / 2) + '" y="' + f(-b[2] * .7) + '" width="' + b[2] + '" height="' + f(b[2] * 1.4) + '" opacity=".92"/></g></g>';
  });
  // rocas y musgo al pie
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M-40 900 C80 880 200 900 330 890 C480 880 620 870 760 876 C880 880 980 900 1080 910 L1080 1040 L-40 1040Z" fill="url(#s10c-ground)"/>' +
    '<ellipse cx="80" cy="930" rx="90" ry="34" fill="#3a3358"/><ellipse cx="470" cy="925" rx="70" ry="28" fill="#3a3358"/>' +
    '<path d="M120 902 C170 892 230 896 280 904" fill="none" stroke="#5c7a4a" stroke-width="7" opacity=".6" stroke-linecap="round"/>' +
    '</g>';

  /* ---------------------------------------- 4. murciélagos que salen volando */
  var bats = [[540, 470, 110, 0, -10], [640, 400, 90, -.7, 6], [430, 420, 84, -1.3, -6], [760, 440, 70, -2, 10], [860, 380, 58, -.4, -4], [300, 460, 64, -1.8, 4], [700, 520, 54, -2.6, -12]];
  bats.forEach(function (b) {
    o += '<g transform="translate(' + b[0] + ' ' + b[1] + ') rotate(' + b[4] + ')"><g class="a-float" style="animation-delay:' + b[3] + 's">' +
      '<use href="#k-murcielago" x="' + f(-b[2] / 2) + '" y="' + f(-b[2] * .62) + '" width="' + b[2] + '" height="' + f(b[2] * .65) + '"/></g></g>';
  });

  /* ------------------------------------------------- 5. la roca donde se sienta */
  o += '<g filter="url(#k-gouache-lite)">' +
    P('M530 842 C552 818 630 808 700 812 C760 816 806 830 816 858 C824 890 810 930 774 946 C700 966 590 964 548 940 C520 920 514 866 530 842Z', '#4e4670') +
    '<path d="M548 840 C590 824 680 818 760 828" fill="none" stroke="#8d7fbf" stroke-width="4" opacity=".55" stroke-linecap="round"/>' +
    '</g>';

  /* ======================================================= 6. ALEJANDRO escribiendo */
  var S = 1.2, X = 484, Y = 340;         // asiento (130,408) del marco → (640, 830)
  var a = '';
  a += '<ellipse cx="190" cy="488" rx="70" ry="10" fill="#0d0a1e" opacity=".35"/>';
  a += '<g transform="translate(0 172)">';
  // pierna lejana (más oscura, detrás)
  a += P('M204 202 L230 200 C234 236 234 268 230 292 L206 294 C206 268 204 236 204 202Z', '#bfa880') +
    P('M204 288 L232 288 C246 290 256 298 254 308 L200 310 C196 302 198 294 204 288Z', '#e8e2d6');
  // brazo lejano (su IZQUIERDO, reloj): sujeta la libreta; la mano se pinta después, encima
  var fSh = [150, 58], fEl = [174, 116], fWr = [208, 156];
  a += arm({ who: 'ale', sh: fSh, el: fEl, wr: fWr, sleeve: true, noHand: true, acc: 'reloj', shadeSide: -1 });
  // muslo, espinilla y tenis cercanos
  a += P('M188 206 L216 204 C220 240 220 272 216 296 L192 298 C192 272 190 240 188 206Z', 'url(#k-pants-ale)');
  a += P('M86 180 L150 178 C170 178 198 184 214 196 C224 204 220 226 206 230 C186 232 150 234 120 236 C100 236 86 226 86 210Z', 'url(#k-pants-ale)');
  a += '<path d="M100 222 C140 226 180 226 210 222" fill="none" stroke="#a88f68" stroke-width="5" opacity=".5" stroke-linecap="round"/>';
  a += P('M188 292 L218 292 C232 294 244 302 242 312 L186 314 C182 306 183 298 188 292Z', '#fbf7ef') +
    '<path d="M186 310 L242 309" stroke="#c9bfb1" stroke-width="3" stroke-linecap="round"/>';
  // torso inclinado hacia la carta
  a += '<g transform="rotate(7 116 196)">';
  a += P('M108 2 L132 2 L133 44 Q120 51 107 44Z', ALE.skin) + P('M108.5 3 L131.5 3 L132 24 Q120 31 108 24Z', ALE.sh, ' opacity=".85"');
  a += P('M92 38 C104 30 136 30 148 38 C160 44 166 56 166 70 C162 110 150 160 152 194 C134 202 104 202 88 194 C90 160 86 110 80 70 C80 56 84 44 92 38Z', 'url(#k-shirt-ale)');
  a += '<path d="M134 50 C142 100 144 150 148 196 L156 194 C154 150 160 100 160 62 C156 54 146 48 134 50Z" fill="#100d0e" opacity=".55"/>' +
    '<path d="M106 34 Q124 54 140 35 Q124 47 106 34Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  a += '</g>';
  // libreta apoyada en el muslo, con la hoja de la carta
  a += P('M124 176 L214 166 L224 182 L132 194Z', '#7a4a2a') +
    P('M128 170 L212 160 L220 175 L135 186Z', '#fbf3df', OLt) +
    '<path d="M146 176 L196 170 M148 180 L186 176" stroke="#b9a58a" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>';
  // mano lejana sobre el borde de la libreta
  a += '<g transform="translate(' + fWr[0] + ' ' + fWr[1] + ') rotate(28)">' + (KA ? KA.hand(ALE, 1, 1, 'open', false) : '') + '</g>';
  // brazo cercano (su DERECHO, manilla negra): escribe con un lápiz
  a += '<path d="M158 150 L178 176" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M158 150 L178 176" stroke="#f5b841" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M175 172 L179 177" stroke="#3b2820" stroke-width="3" stroke-linecap="round"/><path d="M157 149 L160 152.5" stroke="#e27d60" stroke-width="4" stroke-linecap="round"/>';
  a += arm({ who: 'ale', sh: [86, 72], el: [100, 134], wr: [150, 158], sleeve: true, pose: 'grip', thumb: -1, handAng: -6, acc: 'manilla' });
  a += '</g>';
  // cabeza 3/4 hacia la carta, tierna, un poco inclinada
  a += '<g transform="rotate(9 120 192) translate(10 6)"><use href="#k-ale-head-34-tierno" width="240" height="280"/></g>';
  // murciélago bebé curioso, asomado por encima del hombro (detrás de él, sobre su hombro derecho)
  o += '<g transform="translate(572 592)"><g class="a-float" style="animation-delay:-1s">' +
    '<g transform="rotate(-6)"><use href="#k-murcielago-plegado" x="-30" y="-34" width="60" height="84"/></g>' +
    '<path d="M18 22 C26 18 34 22 36 30" fill="none" stroke="#3e3270" stroke-width="7" stroke-linecap="round"/>' +
    '</g></g>';

  o += '<g transform="translate(' + X + ' ' + Y + ') scale(' + S + ')"><g filter="url(#k-fig)">' + a + '</g></g>';

  /* -------------------------------------------- 7. Chispa, el farol de la carta */
  o += '<circle cx="810" cy="640" r="210" fill="url(#s10c-lamp)" style="mix-blend-mode:screen"/>';
  o += '<g transform="translate(756 580)"><g class="a-float"><use href="#k-chispa-viva" width="104" height="104"/></g></g>';
  // luciérnagas
  [[470, 760], [860, 720], [900, 860], [380, 960], [610, 980]].forEach(function (p, k) {
    o += '<g class="a-twinkle" style="animation-delay:-' + (k * .7).toFixed(1) + 's"><use href="#k-luciernaga" x="' + (p[0] - 12) + '" y="' + (p[1] - 12) + '" width="24" height="24"/></g>';
  });
  // etalonaje nocturno (solo hoja izquierda) + luz cálida de Chispa
  o += '<rect x="-30" y="-30" width="1030" height="1060" fill="url(#s10c-night)" style="mix-blend-mode:multiply" pointer-events="none"/>';
  o += '<circle cx="760" cy="720" r="280" fill="url(#s10c-lamp)" opacity=".35" style="mix-blend-mode:screen" pointer-events="none"/>';

  /* ======================================================= 8. LA CARTA (derecha) */
  // hoja con borde de barba (deckle) irregular
  function deckle(x0, y0, x1, y1, amp, n) {
    var pts = [], k;
    for (k = 0; k <= n; k++) pts.push([x0 + (x1 - x0) * k / n, y0 + (rnd() - .5) * amp]);
    for (k = 1; k <= n; k++) pts.push([x1 + (rnd() - .5) * amp, y0 + (y1 - y0) * k / n]);
    for (k = 1; k <= n; k++) pts.push([x1 - (x1 - x0) * k / n, y1 + (rnd() - .5) * amp]);
    for (k = 1; k < n; k++) pts.push([x0 + (rnd() - .5) * amp, y1 - (y1 - y0) * k / n]);
    return 'M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + 'Z';
  }
  var sheet = deckle(1080, 40, 1960, 950, 4, 44);
  var ROT = 'rotate(-1.2 1520 495)';
  o += '<path d="' + sheet + '" transform="translate(-14 18) ' + ROT + '" fill="#6b4226" opacity=".32" filter="url(#s10c-shadow)"/>';
  o += '<g transform="' + ROT + '">' +
    '<path d="' + sheet + '" fill="url(#s10c-paper)" stroke="#c9ad82" stroke-width="1.6"/>' +
    // fibras muy suaves del papel (verjurado) solo en el margen y casi invisibles
    '<path d="' + sheet + '" fill="none" stroke="#e7d3ae" stroke-width="26" opacity=".55"/>' +
    '<path d="' + sheet + '" fill="url(#s10c-pagelight)"/>' +
    // pliegue central casi imperceptible
    '</g>';
  // lacre vino roto en la esquina inferior izquierda (fuera del rectángulo de texto)
  o += '<g transform="translate(1086 952) rotate(-10)">' +
    '<path d="M-30 -4 C-30 -22 -14 -32 2 -30 C6 -18 -2 -8 4 2 C-2 10 4 20 -2 30 C-20 30 -32 14 -30 -4Z" fill="#7a1f2e" stroke="#4e1019" stroke-width="2"/>' +
    '<g transform="translate(9 3) rotate(12)"><path d="M0 -30 C18 -30 32 -16 30 2 C30 18 16 30 0 30 C4 20 -2 10 4 2 C-2 -8 6 -18 0 -30Z" fill="#7a1f2e" stroke="#4e1019" stroke-width="2"/>' +
      '<path d="M8 -10 L14 6 M10 0 L18 0" stroke="#d9a447" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M14 -20 L24 -10 M16 -14 L26 -4 M18 -8 L27 1" stroke="#f0c040" stroke-width="1.5" stroke-linecap="round" opacity=".9"/></g>' +
    '<path d="M-20 -6 L-12 10 M-14 -6 L-24 -6" stroke="#d9a447" stroke-width="2" stroke-linecap="round" opacity=".8"/>' +
    '<path d="M-22 -18 C-18 -24 -10 -26 -4 -24" fill="none" stroke="#a8374a" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="-36" cy="18" r="3" fill="#7a1f2e"/><circle cx="40" cy="22" r="2.4" fill="#7a1f2e"/>' +
    '</g>';

  // Chispa detective en el borde superior de la hoja: gorrita de cazador y lupa (fuera del texto)
  var ch = '<use href="#k-chispa-viva" width="120" height="120"/>' +
    // gorrita de cazador
    '<path d="M38 44 C36 26 50 16 62 16 C76 16 88 26 86 44 C76 40 48 40 38 44Z" fill="url(#s10c-tartan)"' + OLt + '/>' +
    '<path d="M80 40 C90 38 100 42 104 48 C96 50 88 48 80 46Z" fill="#c9852a"' + OLt + '/>' +
    '<path d="M44 40 C36 40 28 44 26 49 C34 50 40 48 46 45Z" fill="#c9852a"' + OLt + '/>' +
    '<circle cx="62" cy="16" r="3" fill="#8a5a1e" stroke="' + INK + '" stroke-width="1.6"/>' +
    // patita que sostiene la lupa, hacia el borde superior de la hoja (fuera del texto)
    '<path d="M40 70 C30 66 22 60 16 54" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M40 70 C30 66 22 60 16 54" fill="none" stroke="#6b4226" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M18 56 L4 48" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M18 56 L4 48" stroke="#9a6a3a" stroke-width="3.6" stroke-linecap="round"/>' +
    '<circle cx="-9" cy="40" r="14" fill="#e8f6ff" fill-opacity=".35" stroke="' + INK + '" stroke-width="8"/>' +
    '<circle cx="-9" cy="40" r="14" fill="none" stroke="#d6a84c" stroke-width="4.5"/>' +
    '<path d="M-16 35 A9 9 0 0 1 -9 30" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>';
  o += '<circle cx="1960" cy="76" r="80" fill="url(#s10c-lamp)" opacity=".5"/>';
  o += '<g transform="translate(1908 19)"><g class="a-float" style="animation-delay:-.8s"><g transform="scale(.9)">' + ch + '</g></g></g>';

  /* -------------------------------------------------------------- papel */
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';
  o += '</svg>';

  (window.ESCENAS = window.ESCENAS || {})['p10c-la-carta'] = o;
})();
