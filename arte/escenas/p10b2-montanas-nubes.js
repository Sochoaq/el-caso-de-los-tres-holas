// p10b2-montanas-nubes — Caso n.º 7: Subiendo muchas montañas, parques entre nubes y mucho sushi antes de los girasoles (Vista #9, págs. 17–18)
(function () {
  var INK = '#5b3a2a';
  var OL = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var KA = window.KIT_ARM;
  var ALE = KA ? KA.SKIN.ale : { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f', hi: '#fbe6d4' };
  var MAR = KA ? KA.SKIN.mar : { skin: '#dfba9d', sh: '#c9a082', sh2: '#a87c60', hi: '#eed0b8' };
  function arm(o) { return KA ? KA.arm(o) : ''; }
  function f(n) { return Math.round(n * 10) / 10; }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra === undefined ? OL : extra) + '/>'; }

  function maki(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="6" rx="18" ry="10" fill="#28362a" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<ellipse cx="0" cy="-2" rx="18" ry="10" fill="#fffdf6" stroke="#28362a" stroke-width="2.4"/>' +
      '<ellipse cx="-2" cy="-2" rx="7" ry="4" fill="#f08262"/>' +
      '<ellipse cx="5" cy="-3" rx="4.5" ry="2.8" fill="#7bb661"/>' +
      '<ellipse cx="2" cy="-1" rx="3" ry="2" fill="#f7cf62"/></g>';
  }
  function nigiri(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="4" rx="22" ry="10" fill="#fffdf6" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M-21 1 C-20 -11 20 -11 21 1 C14 5 -14 5 -21 1Z" fill="#f38259" stroke="#b84a2a" stroke-width="2"/>' +
      '<path d="M-12 -5 C-4 -8 6 -8 14 -4" fill="none" stroke="#ffcbb6" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="-4" y="-7" width="8" height="12" rx="2" fill="#28362a"/></g>';
  }
  function uramaki(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="5" rx="19" ry="10" fill="#fff3e0" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<ellipse cx="0" cy="-2" rx="19" ry="10" fill="#fffdf7" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<ellipse cx="0" cy="-2" rx="12" ry="6" fill="#28362a"/>' +
      '<circle cx="-3" cy="-2" r="4" fill="#f29268"/><circle cx="4" cy="-2" r="3.4" fill="#82bd66"/>' +
      '<circle cx="-11" cy="-3" r="1.3" fill="#f5b841"/><circle cx="12" cy="-1" r="1.3" fill="#f5b841"/></g>';
  }
  function cloudCluster(cx, cy, sc, op) {
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + sc + ')" opacity="' + (op || .95) + '">' +
      '<circle cx="-46" cy="14" r="32" fill="#fffdf7"/><circle cx="-8" cy="-4" r="44" fill="#fffef9"/>' +
      '<circle cx="42" cy="4" r="38" fill="#fffdf7"/><circle cx="78" cy="18" r="28" fill="#fffaf0"/>' +
      '<ellipse cx="16" cy="26" rx="92" ry="22" fill="#f7ebd6"/></g>';
  }
  function pine(x, y, h, c1, c2) {
    var w = h * .38;
    return '<g><rect x="' + f(x - 4) + '" y="' + f(y - h * .14) + '" width="8" height="' + f(h * .16) + '" fill="#6b4226" stroke="' + INK + '" stroke-width="1.8"/>' +
      '<path d="M' + x + ' ' + f(y - h) + ' L' + f(x + w * .65) + ' ' + f(y - h * .55) + ' L' + f(x + w * .38) + ' ' + f(y - h * .55) +
      ' L' + f(x + w * .88) + ' ' + f(y - h * .28) + ' L' + f(x + w * .52) + ' ' + f(y - h * .28) +
      ' L' + f(x + w) + ' ' + f(y - h * .08) + ' L' + f(x - w) + ' ' + f(y - h * .08) +
      ' L' + f(x - w * .52) + ' ' + f(y - h * .28) + ' L' + f(x - w * .88) + ' ' + f(y - h * .28) +
      ' L' + f(x - w * .38) + ' ' + f(y - h * .55) + ' L' + f(x - w * .65) + ' ' + f(y - h * .55) + 'Z" fill="' + c1 + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M' + x + ' ' + f(y - h) + ' L' + f(x + w * .35) + ' ' + f(y - h * .6) + ' L' + x + ' ' + f(y - h * .58) + 'Z" fill="' + c2 + '" opacity=".45"/></g>';
  }

  var o = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice"><defs>' +
    '<linearGradient id="s10b2-sky" x1="0" y1="0" x2="1" y2=".12">' +
      '<stop offset="0" stop-color="#d8eef8"/><stop offset=".38" stop-color="#f7ecd2"/><stop offset=".62" stop-color="#f7c88a"/>' +
      '<stop offset=".84" stop-color="#9e6d8e"/><stop offset="1" stop-color="#3c3766"/>' +
    '</linearGradient>' +
    '<linearGradient id="s10b2-sky-v" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fff8e8" stop-opacity=".28"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/>' +
      '<stop offset=".75" stop-color="#192347" stop-opacity=".35"/><stop offset="1" stop-color="#141a38" stop-opacity=".86"/>' +
    '</linearGradient>' +
    '<radialGradient id="s10b2-sun" cx="1020" cy="240" r="460" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#fff9db"/><stop offset=".3" stop-color="#ffe18a" stop-opacity=".75"/>' +
      '<stop offset=".7" stop-color="#f5b841" stop-opacity=".22"/><stop offset="1" stop-color="#f5b841" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<linearGradient id="s10b2-mtn-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#87b2be"/><stop offset="1" stop-color="#608f9e"/></linearGradient>' +
    '<linearGradient id="s10b2-mtn-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d9e77"/><stop offset="1" stop-color="#3b6f55"/></linearGradient>' +
    '<linearGradient id="s10b2-mtn-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4e8a5c"/><stop offset="1" stop-color="#2c593d"/></linearGradient>' +
    '<linearGradient id="s10b2-dusk" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#293763" stop-opacity="0"/><stop offset=".28" stop-color="#1e2752" stop-opacity=".82"/><stop offset="1" stop-color="#131938" stop-opacity="1"/>' +
    '</linearGradient>' +
    '<linearGradient id="s10b2-deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98b54"/><stop offset="1" stop-color="#8a5432"/></linearGradient>' +
    '</defs>';

  /* ==================== 1. CIELO Y SOL EN LA CUMBRE ==================== */
  o += '<g filter="url(#k-gouache)">' +
    '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s10b2-sky)"/>' +
    '<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s10b2-sky-v)"/>' +
    '<circle cx="1020" cy="240" r="460" fill="url(#s10b2-sun)"/>' +
    '<circle cx="1020" cy="230" r="88" fill="#fff7d4" opacity=".92"/>' +
    '</g>';
  // estrellas suaves en la parte derecha del atardecer
  [[1580, 110, 22], [1740, 82, 26], [1880, 146, 20], [1660, 190, 18]].forEach(function (st, idx) {
    o += '<g class="a-twinkle" style="animation-delay:-' + idx * 0.9 + 's"><use href="#k-estrella" x="' + st[0] + '" y="' + st[1] + '" width="' + st[2] + '" height="' + st[2] + '" opacity=".85"/></g>';
  });

  /* ==================== 2. CORDILLERA DE MUCHAS MONTAÑAS & NUBES ==================== */
  // Cumbres lejanas (manteniendo L:[60..620, 50..390] despejado sobre cielo claro)
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M-30 560 L110 436 L220 492 L350 404 L470 468 L610 388 L730 452 L880 342 L1010 440 L1160 368 L1310 470 L1460 400 L1650 510 L2040 460 L2040 1040 L-30 1040Z" fill="url(#s10b2-mtn-far)" opacity=".88"/>' +
    '<path d="M-30 640 L90 520 L210 580 L330 490 L470 558 L620 468 L760 546 L910 450 L1080 540 L1250 480 L1450 560 L1700 500 L2040 580 L2040 1040 L-30 1040Z" fill="url(#s10b2-mtn-mid)"/>' +
    '</g>';

  // Mar de nubes entre las montañas ("parques entre nubes")
  o += '<g class="a-drift" filter="url(#k-gouache-lite)">' +
    cloudCluster(130, 580, 1.05, .9) + cloudCluster(390, 548, 1.15, .92) +
    cloudCluster(760, 520, 1.1, .94) + cloudCluster(1080, 558, 1.25, .9) +
    cloudCluster(1480, 592, 1.2, .85) + cloudCluster(1850, 565, 1.1, .82) +
    '</g>';

  // Sendero dorado en zigzag subiendo por las montañas hasta el parque entre nubes
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M-30 820 C120 710 280 650 440 676 C620 704 790 618 980 650 L1020 1040 L-30 1040Z" fill="url(#s10b2-mtn-near)"/>' +
    '<path d="M68 960 C130 890 80 830 180 790 C280 750 230 698 340 676 C450 654 520 694 612 694" fill="none" stroke="#e9c893" stroke-width="34" stroke-linecap="round" opacity=".9"/>' +
    '<path d="M68 960 C130 890 80 830 180 790 C280 750 230 698 340 676 C450 654 520 694 612 694" fill="none" stroke="#f5b841" stroke-width="5" stroke-dasharray="3 18" stroke-linecap="round"/>' +
    '</g>';

  // Arbolitos del parque entre nubes (izquierda)
  o += '<g filter="url(#k-fig)">' +
    pine(146, 750, 128, '#38764a', '#7cc78a') + pine(224, 720, 104, '#448758', '#8ad498') +
    pine(390, 688, 118, '#38764a', '#7cc78a') + pine(454, 704, 90, '#49915e', '#93db9f') +
    pine(904, 676, 134, '#367147', '#7ac488') + pine(962, 696, 102, '#478b5b', '#8ed69b') +
    '</g>';

  // Banderines y farolitos de parque encantado suspendido sobre las nubes (izquierda)
  o += '<g filter="url(#k-fig)">' +
    '<path d="M170 620 L170 760 M430 572 L430 696 M860 554 L860 690" fill="none" stroke="#6b4226" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M170 630 Q300 666 430 584 M430 584 Q645 640 860 564" fill="none" stroke="#8a5a3a" stroke-width="2.6"/>' +
    '<use href="#k-farolito" x="282" y="618" width="38" height="48"/>' +
    '<use href="#k-farolito" x="530" y="592" width="36" height="46"/>' +
    '<use href="#k-farolito" x="742" y="576" width="38" height="48"/>' +
    '</g>';

  // Mirador de madera del parque entre nubes (donde están Alejandro y Mar de Miel, x: 480..850)
  o += '<g filter="url(#k-fig)">' +
    '<rect x="498" y="846" width="14" height="120" fill="#6b4226" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<rect x="650" y="846" width="14" height="120" fill="#6b4226" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<rect x="804" y="846" width="14" height="120" fill="#6b4226" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M460 832 L858 832 L872 862 L448 862Z" fill="url(#s10b2-deck)" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    // Barandal trasero del mirador
    '<path d="M472 746 L844 746 L844 758 L472 758Z" fill="#d9a168" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M484 758 L484 832 M544 758 L544 832 M604 758 L604 832 M664 758 L664 832 M724 758 L724 832 M784 758 L784 832 M836 758 L836 832" stroke="#6b4226" stroke-width="7" stroke-linecap="round"/>' +
    '</g>';

  // Nubes esponjosas abrazando la base del mirador y el sendero
  o += '<g class="a-drift" style="animation-delay:-9s" filter="url(#k-gouache-lite)">' +
    cloudCluster(210, 910, 1.35, .95) + cloudCluster(560, 945, 1.3, .92) + cloudCluster(860, 910, 1.25, .93) +
    '</g>';

  /* ==================== 3. PAREJA EN EL MIRADOR ENTRE NUBES (IZQUIERDA) ==================== */
  // MAR DE MIEL Opción A (izquierda de él, x=496..636) señalando feliz las nubes
  var marPark = '<g transform="translate(506 544) scale(0.66)">' +
    '<use href="#k-mar-hair-back" width="240" height="480"/>' +
    '<g transform="translate(0 172)">' +
    P('M102 224 L118 224 L116 320 L98 320Z', '#2d3042') +
    P('M126 224 L142 224 L144 320 L126 320Z', '#2d3042') +
    P('M92 314 L120 314 L122 336 C112 342 96 342 86 336Z', '#3b2820') +
    P('M122 314 L150 314 L154 336 C144 342 128 342 120 336Z', '#3b2820') +
    P('M110 2 L130 2 L131 44 Q120 51 109 44Z', MAR.skin) +
    // Suéter abrigado color vino
    P('M80 42 C96 30 110 30 120 34 C130 30 144 30 160 42 C172 64 170 116 164 166 L154 228 L86 228 L76 166 C70 116 68 64 80 42Z', '#7a223b') +
    '<path d="M98 42 Q120 58 142 42" fill="none" stroke="#531426" stroke-width="3" stroke-linecap="round"/>' +
    // Brazo derecho (pulsera morada): alzado hacia las nubes
    arm({ who: 'mar', sh: [74, 70], el: [32, 34], wr: [14, -18], pose: 'open', thumb: -1, handAng: -20, acc: 'pulsera' }) +
    // Brazo izquierdo (moña negra + anillo flor): hacia Alejandro para tomar su mano
    arm({ who: 'mar', sh: [166, 70], el: [188, 122], wr: [212, 166], pose: 'mitten', thumb: 1, handAng: -8, acc: 'mona', ring: true, shadeSide: -1 }) +
    '</g>' +
    '<g transform="rotate(-4 120 192)"><use href="#k-mar-head-34-sonrisa" width="240" height="280"/></g></g>';

  // ALEJANDRO (derecha de ella, x=640..780) con chaqueta de montaña, reloj IZQ y manilla DER
  var alePark = '<g transform="translate(646 536) scale(0.66)">' +
    '<g transform="translate(0 172)">' +
    P('M96 226 L116 226 L114 326 L94 326Z', '#c9b38c') +
    P('M124 226 L144 226 L146 326 L126 326Z', '#c9b38c') +
    P('M86 318 L118 318 L120 342 C108 348 92 348 80 340Z', '#5b3a2a') +
    P('M122 318 L154 318 L160 340 C148 348 132 348 122 342Z', '#5b3a2a') +
    P('M108 2 L132 2 L133 44 Q120 51 107 44Z', ALE.skin) +
    // Chaqueta abrigada verde montaña sobre camiseta oscura
    P('M76 42 C92 30 108 30 120 34 C132 30 148 30 164 42 L168 176 L156 232 L84 232 L72 176Z', '#3b5a4a') +
    P('M108 42 L132 42 L128 190 L112 190Z', '#28262b') +
    // Brazo derecho (manilla negra): tomando la mano de Mar
    arm({ who: 'ale', sh: [74, 70], el: [50, 124], wr: [30, 174], pose: 'mitten', thumb: 1, handAng: 10, sleeve: true, sleeveFill: '#3b5a4a', acc: 'manilla' }) +
    // Brazo izquierdo (reloj plateado): señalando hacia las cumbres altas
    arm({ who: 'ale', sh: [166, 70], el: [198, 28], wr: [228, -22], pose: 'open', thumb: -1, handAng: -14, sleeve: true, sleeveFill: '#3b5a4a', acc: 'reloj', shadeSide: -1 }) +
    '</g>' +
    '<g transform="rotate(4 120 192)"><use href="#k-ale-head-front-feliz" width="240" height="280"/></g></g>';

  o += '<g filter="url(#k-fig)">' + marPark + alePark + '</g>';
  // Brillo en sus manos unidas
  o += '<circle cx="656" cy="768" r="24" fill="url(#k-glow)" opacity=".8"/>';

  // Chispa guiando la caminata por las cumbres con un farolito
  o += '<g transform="translate(650 430)"><g class="a-float" style="animation-delay:-1.2s">' +
    '<use href="#k-chispa-viva" width="76" height="76"/>' +
    '<use href="#k-farolito" x="28" y="64" width="28" height="36"/></g></g>';

  /* ==================== 4. DERECHA: TERRAZA DE SUSHI SOBRE LAS NUBES ==================== */
  // Fondo inferior nocturno-crepúsculo arrancando limpio desde el lomo (x>=1000) detrás de R:[1380..1940, 660..925]
  o += '<g filter="url(#k-gouache-lite)">' +
    '<path d="M1000 632 C1160 598 1340 622 1520 598 C1700 578 1870 608 2040 584 L2040 1040 L1000 1040Z" fill="url(#s10b2-dusk)"/>' +
    '<path d="M1002 688 C1220 644 1480 668 1760 636 C1880 624 1960 636 2040 626 L2040 1040 L1002 1040Z" fill="#171f42" opacity=".55"/>' +
    '</g>';
  // Nube acogedora sosteniendo la terraza del sushi y cubriendo el lomo (x: 1000..1760)
  o += '<g filter="url(#k-gouache-lite)">' +
    cloudCluster(1000, 626, 1.2, .9) + cloudCluster(1180, 560, 1.35, .96) + cloudCluster(1430, 578, 1.4, .95) + cloudCluster(1680, 558, 1.2, .9) +
    '</g>';

  // PAREJA SENTADA EN LA TERRAZA CELEBRANDO CON MUCHO SUSHI (y: 190..566)
  // MAR DE MIEL sentada a la izquierda de la mesa de sushi (x≈1120..1270)
  var marSushi = '<g transform="translate(1110 218) scale(0.64)">' +
    '<use href="#k-mar-hair-back" width="240" height="480"/>' +
    '<g transform="translate(0 172)">' +
    P('M110 2 L130 2 L131 44 Q120 51 109 44Z', MAR.skin) +
    P('M80 42 C96 30 110 30 120 34 C130 30 144 30 160 42 L166 218 L74 218Z', '#7a223b') +
    // Brazo derecho (pulsera morada): descansando feliz junto al platito
    arm({ who: 'mar', sh: [76, 68], el: [54, 118], wr: [92, 146], pose: 'open', thumb: 1, acc: 'pulsera' }) +
    // Brazo izquierdo (moña negra + anillo flor): alzando palillos con un rollo de sushi
    arm({ who: 'mar', sh: [164, 68], el: [204, 102], wr: [238, 62], pose: 'grip', thumb: -1, handAng: -24, acc: 'mona', ring: true, shadeSide: -1 }) +
    '<path d="M236 62 L292 14 M242 66 L300 22" fill="none" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/>' +
    '</g>' +
    '<g transform="rotate(4 120 192)"><use href="#k-mar-head-34-risa" width="240" height="280"/></g></g>';

  // ALEJANDRO sentado a la derecha de la mesa de sushi (x≈1450..1620, mirando feliz a Mar y al sushi)
  var aleSushi = '<g transform="translate(1470 212) scale(0.64)">' +
    '<g transform="translate(0 172)">' +
    P('M108 2 L132 2 L133 44 Q120 51 107 44Z', ALE.skin) +
    P('M76 42 C92 30 108 30 120 34 C132 30 148 30 164 42 L170 224 L70 224Z', '#3b5a4a') +
    // Brazo izquierdo (reloj plateado): sosteniendo tacita de té
    arm({ who: 'ale', sh: [164, 68], el: [188, 118], wr: [148, 148], pose: 'grip', thumb: -1, sleeve: true, sleeveFill: '#3b5a4a', acc: 'reloj', shadeSide: -1 }) +
    // Brazo derecho (manilla negra): alzando palillos hacia el centro
    arm({ who: 'ale', sh: [76, 68], el: [38, 102], wr: [4, 60], pose: 'grip', thumb: 1, handAng: 24, sleeve: true, sleeveFill: '#3b5a4a', acc: 'manilla' }) +
    '<path d="M6 60 L-54 12 M0 64 L-60 20" fill="none" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/>' +
    '</g>' +
    '<g transform="rotate(-4 120 192) translate(240 0) scale(-1 1)"><use href="#k-ale-head-34-feliz" width="240" height="280"/></g></g>';

  o += '<g transform="translate(55 0)">';
  // Plataforma acogedora + cojines japoneses (zabuton) + piernas sentadas bajo la mesa baja de sushi
  o += '<g filter="url(#k-fig)">' +
    '<path d="M1076 550 L1694 550 L1708 566 L1062 566Z" fill="#7c4b2b" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    // Cojín zabuton cálido de Mar (izq.) y piernas dobladas bajo la mesa
    '<ellipse cx="1186" cy="542" rx="48" ry="12" fill="#c95448" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M1156 496 L1224 496 C1236 510 1236 532 1216 540 L1158 540 C1146 530 1146 510 1156 496Z" fill="#231c22" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<ellipse cx="1156" cy="540" rx="14" ry="7" fill="#fffaf0" stroke="' + INK + '" stroke-width="2"/>' +
    // Cojín zabuton teal de Alejandro (der.) y piernas dobladas bajo la mesa
    '<ellipse cx="1548" cy="542" rx="48" ry="12" fill="#3b6e82" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M1510 496 L1578 496 C1588 510 1588 532 1574 540 L1518 540 C1498 532 1498 510 1510 496Z" fill="#2b3344" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<ellipse cx="1582" cy="540" rx="15" ry="7.5" fill="#f5efe6" stroke="' + INK + '" stroke-width="2"/>' +
    '</g>';
  o += '<g filter="url(#k-fig)">' + marSushi + aleSushi + '</g>';

  // MESA DE MADERA REPLETA DE SUSHI (barquito de sushi, makis, nigiris, salsas y té, x: 1120..1660, y: 416..570)
  o += '<g filter="url(#k-fig)">' +
    '<rect x="1158" y="476" width="16" height="86" fill="#6b4226" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<rect x="1596" y="476" width="16" height="86" fill="#6b4226" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<path d="M1110 462 L1660 462 L1678 492 L1092 492Z" fill="url(#s10b2-deck)" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
    '<path d="M1092 492 L1678 492 L1678 506 L1092 506Z" fill="#784626" stroke="' + INK + '" stroke-width="2.6"/>' +
    // Gran barquito central de madera con multitud de sushis
    '<path d="M1260 444 C1290 472 1480 472 1510 444 L1494 426 L1276 426Z" fill="#d49556" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
    '<path d="M1250 434 L1520 434 L1498 448 L1272 448Z" fill="#e6b073" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    // Bandejas laterales llenas de rollos
    '<rect x="1142" y="446" width="96" height="16" rx="4" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<rect x="1532" y="446" width="96" height="16" rx="4" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.4"/>' +
    // Cuencos de soya y té caliente
    '<path d="M1240 464 C1240 476 1266 476 1266 464Z" fill="#3a2820" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M1504 464 C1504 476 1530 476 1530 464Z" fill="#3a2820" stroke="' + INK + '" stroke-width="2"/>' +
    // Montón abundante de makis, uramakis y nigiris
    maki(1164, 438, 0.9, -4) + uramaki(1196, 438, 0.9, 5) + nigiri(1224, 438, 0.85, -3) +
    maki(1292, 424, 1.0, -6) + nigiri(1332, 422, 1.0, 2) + uramaki(1372, 424, 1.0, -4) +
    maki(1412, 422, 1.0, 6) + nigiri(1450, 424, 1.0, -3) + uramaki(1486, 424, 1.0, 4) +
    nigiri(1316, 404, 0.95, -5) + maki(1356, 404, 0.95, 4) + uramaki(1396, 404, 0.95, -2) + maki(1436, 404, 0.95, 5) +
    uramaki(1552, 438, 0.9, -5) + maki(1584, 438, 0.9, 4) + nigiri(1614, 438, 0.85, -2) +
    '</g>';

  // Sushi flotando feliz entre sus palillos + Chispa con gorrito festivo
  o += '<g class="a-float" style="animation-delay:-.6s" filter="url(#k-fig)">' +
    maki(1306, 336, 0.95, -8) + nigiri(1426, 336, 0.95, 8) +
    '</g>';
  o += '</g>';
  o += '<g transform="translate(1785 310)"><g class="a-float" style="animation-delay:-1.9s">' +
    '<use href="#k-chispa-viva" width="76" height="76"/>' +
    '<g transform="translate(-8 56)">' + maki(0, 0, 0.72, -10) + '</g></g></g>';

  // Pétalos de girasol anunciando el capítulo que sigue
  o += '<g fill="#f7c631" opacity=".88">' +
    '<ellipse cx="1070" cy="680" rx="10" ry="4.5" transform="rotate(-24 1070 680)"/>' +
    '<ellipse cx="1180" cy="730" rx="9" ry="4" transform="rotate(14 1180 730)"/>' +
    '<ellipse cx="1290" cy="660" rx="11" ry="4.5" transform="rotate(-12 1290 660)"/>' +
    '</g>';

  // Textura de papel acuarela/gouache
  o += '<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>';
  o += '</svg>';

  (window.ESCENAS = window.ESCENAS || {})['p10b2-montanas-nubes'] = o;
})();
