/* =====================================================================
   KIT visual compartido — "Nuestra historia: De tres holas a un hogar"
   Define window.KIT = { defs: '<svg>…<defs>…</defs></svg>', ids:[…] }
   Todo id lleva prefijo k-. Catálogo y anclajes: arte/KIT_GUIA.md
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------- Paleta ---------------- */
  var INK = '#5b3a2a', EYE = '#2b1d16', PAPER = '#faf4e8';
  var ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f', hair: '#1f1a1c', hi: '#3a3236', hi2: '#565057', brow: '#231c1e' };
  var MAR = { skin: '#dfba9d', sh: '#c9a082', sh2: '#a87c60', hair: '#131015', hi: '#2e2731', hi2: '#3a333e', brow: '#181216', lip: '#ce7d82' };

  var defs = [];
  var ids = [];
  function sym(id, vb, body) { ids.push(id); defs.push('<symbol id="' + id + '" viewBox="' + vb + '" overflow="visible">' + body + '</symbol>'); }
  function part(id, body) { defs.push('<g id="' + id + '">' + body + '</g>'); }
  function r(n) { return Math.round(n * 100) / 100; }

  /* =====================================================================
     1. FILTROS
     ===================================================================== */
  defs.push(
    // Papel: relieve con luz difusa + motas. Aplicar en UN rect encima de todo con mix-blend-mode:multiply.
    '<filter id="k-paper" x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="g"/>' +
      '<feDiffuseLighting in="g" surfaceScale=".9" diffuseConstant="1" lighting-color="#fffaf0" result="l"><feDistantLight azimuth="225" elevation="55"/></feDiffuseLighting>' +
      '<feTurbulence type="fractalNoise" baseFrequency=".008 .012" numOctaves="3" seed="3" result="m"/>' +
      '<feColorMatrix in="m" type="matrix" values="0 0 0 0 .96  0 0 0 0 .9  0 0 0 0 .8  .9 0 0 0 -.35" result="mo"/>' +
      '<feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope=".2" intercept=".83"/><feFuncG type="linear" slope=".2" intercept=".81"/><feFuncB type="linear" slope=".2" intercept=".77"/></feComponentTransfer>' +
      '<feBlend in="mo" in2="l2" mode="multiply"/>' +
    '</filter>' +

    // Gouache: borde orgánico + variación de pigmento amplia y suave + pinceladas + borde de pintura acumulada.
    '<filter id="k-gouache" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="11" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      // manchas amplias de pigmento (claro / oscuro), muy suaves
      '<feTurbulence type="fractalNoise" baseFrequency=".005 .008" numOctaves="3" seed="4" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .24  0 0 0 0 .2  .42 0 0 0 -.18" result="dk"/>' +
      '<feComposite in="dk" in2="d" operator="in" result="dk2"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .99  0 0 0 0 .94  -.6 0 0 0 .32" result="lt"/>' +
      '<feComposite in="lt" in2="d" operator="in" result="lt2"/>' +
      // pinceladas: ruido alargado en horizontal
      '<feTurbulence type="fractalNoise" baseFrequency=".006 .045" numOctaves="2" seed="21" result="bs"/>' +
      '<feColorMatrix in="bs" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .96  .75 0 0 0 -.39" result="bs2"/>' +
      '<feComposite in="bs2" in2="d" operator="in" result="bs3"/>' +
      // borde acumulado
      '<feMorphology in="d" operator="erode" radius="2" result="er"/>' +
      '<feGaussianBlur in="er" stdDeviation="2.2" result="erb"/>' +
      '<feComposite in="d" in2="erb" operator="out" result="rim"/>' +
      '<feColorMatrix in="rim" type="matrix" values=".72 0 0 0 0  0 .64 0 0 0  0 0 .6 0 0  0 0 0 .16 0" result="rim2"/>' +
      '<feMerge><feMergeNode in="d"/><feMergeNode in="dk2"/><feMergeNode in="lt2"/><feMergeNode in="bs3"/><feMergeNode in="rim2"/></feMerge>' +
    '</filter>' +

    // Gouache ligero (masas pequeñas / plano medio / objetos): borde orgánico + pigmento suave.
    '<filter id="k-gouache-lite" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="5" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="3" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="9" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .16  .5 0 0 0 -.21" result="dk"/>' +
      '<feComposite in="dk" in2="d" operator="in" result="dk2"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .94  -.5 0 0 0 .27" result="lt"/>' +
      '<feComposite in="lt" in2="d" operator="in" result="lt2"/>' +
      '<feMerge><feMergeNode in="d"/><feMergeNode in="dk2"/><feMergeNode in="lt2"/></feMerge>' +
    '</filter>' +

    // Lápiz de color: trazo con temblor fino y grano que "rompe" la línea.
    '<filter id="k-pencil" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="2" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="8" result="g"/>' +
      '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.75" result="ga"/>' +
      '<feComposite in="d" in2="ga" operator="in"/>' +
    '</filter>' +

    // Textura de lápiz de color para PERSONAJES y objetos de primer plano: grano que oscurece (sin agujeros) + temblor mínimo.
    '<filter id="k-fig" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="13" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="1.2 .45" numOctaves="2" seed="6" result="g"/>' +
      '<feColorMatrix in="g" type="matrix" values="0 0 0 0 .42  0 0 0 0 .3  0 0 0 0 .24  .8 0 0 0 -.38" result="ga"/>' +
      '<feComposite in="ga" in2="d" operator="in" result="gi"/>' +
      '<feBlend in="gi" in2="d" mode="multiply"/>' +
    '</filter>' +

    // Halo de luz suave (el elemento + su brillo difuso).
    '<filter id="k-glow" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b1"/>' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="16" result="b2"/>' +
      '<feMerge><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge>' +
    '</filter>' +

    // Atmósfera / fondos lejanos.
    '<filter id="k-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>' +
    '<filter id="k-soft-2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>' +
    // Auxiliares internos de los personajes (pequeños, baratos).
    '<filter id="k-blur2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>' +
    '<filter id="k-blur4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>' +
    '<filter id="k-blur8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>'
  );

  /* =====================================================================
     2. GRADIENTES
     ===================================================================== */
  function lin(id, stops, x2, y2) {
    var s = stops.map(function (st) { return '<stop offset="' + st[0] + '" stop-color="' + st[1] + '"' + (st[2] != null ? ' stop-opacity="' + st[2] + '"' : '') + '/>'; }).join('');
    defs.push('<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 == null ? 1 : y2) + '">' + s + '</linearGradient>');
  }
  function rad(id, stops, cx, cy, rr, fx, fy) {
    var s = stops.map(function (st) { return '<stop offset="' + st[0] + '" stop-color="' + st[1] + '"' + (st[2] != null ? ' stop-opacity="' + st[2] + '"' : '') + '/>'; }).join('');
    defs.push('<radialGradient id="' + id + '" cx="' + (cx == null ? .5 : cx) + '" cy="' + (cy == null ? .5 : cy) + '" r="' + (rr || .5) + '"' + (fx != null ? ' fx="' + fx + '" fy="' + fy + '"' : '') + '>' + s + '</radialGradient>');
  }
  // Cielos (verticales, para rects que cubren el cielo)
  lin('k-sky-day', [[0, '#5fb3dc'], [.45, '#8ecae6'], [.8, '#cfeaf4'], [1, '#eef6ee']]);
  lin('k-sky-dawn', [[0, '#3e2f5b'], [.3, '#8a7bc4'], [.62, '#f3b38a'], [.85, '#ffd98a'], [1, '#fff1c9']]);
  lin('k-sky-dusk', [[0, '#5b5ea6'], [.32, '#c78bb4'], [.6, '#ff9f68'], [.85, '#ffc979'], [1, '#ffe7b0']]);
  lin('k-sky-night', [[0, '#12152c'], [.5, '#1b1f3b'], [.85, '#2d2a55'], [1, '#3e2f5b']]);
  lin('k-sky-night-glow', [[0, '#1b1f3b'], [.6, '#3e2f5b'], [1, '#6b5a9a']]);
  // Mar caribe (vertical: horizonte → orilla) y franjas de los 7 colores
  lin('k-sea', [[0, '#0b6f8a'], [.25, '#0fa3b1'], [.6, '#3cc8d4'], [.85, '#72ddf7'], [1, '#c6f1f0']]);
  lin('k-sea-dusk', [[0, '#3f5f8f'], [.3, '#2e8fa6'], [.6, '#5cc3c8'], [.8, '#f6b98a'], [1, '#ffe0b0']]);
  lin('k-sand', [[0, '#f8e6bf'], [1, '#e9c891']]);
  lin('k-grass', [[0, '#a9d17a'], [1, '#6aa452']]);
  lin('k-grass-far', [[0, '#bcd9a0'], [1, '#93bf78']]);
  lin('k-honey', [[0, '#ffd36b'], [.6, '#f5b841'], [1, '#d9962b']]);
  // Luces
  rad('k-lamp', [[0, '#fff6d8', .95], [.35, '#ffd98a', .55], [1, '#ffb347', 0]]);
  rad('k-sun', [[0, '#fffbe6'], [.5, '#ffe6a3'], [1, '#ffd36b']]);
  rad('k-sun-halo', [[0, '#fff3c4', .9], [.4, '#ffe3a0', .45], [1, '#ffd36b', 0]]);
  rad('k-moon-halo', [[0, '#fff3c4', .7], [.35, '#d9d2f2', .3], [1, '#8a7bc4', 0]]);
  rad('k-honey-glow', [[0, '#fff2b8', .95], [.3, '#ffd66e', .6], [1, '#f5b841', 0]]);
  rad('k-firefly-glow', [[0, '#fbffd0', 1], [.3, '#e7ff8a', .6], [1, '#c8f060', 0]]);
  rad('k-vignette', [[.55, '#000', 0], [1, '#1b1f3b', .35]]);
  // Personajes
  lin('k-eye', [[0, '#120b08'], [.55, '#2b1d16'], [1, '#6e4630']]);
  lin('k-iris', [[0, '#1e130d'], [.45, '#3a2519'], [.8, '#6b4329'], [1, '#8f5d38']]);
  rad('k-iris-mar', [[0, '#69422b'], [.55, '#2e1a10'], [1, '#140b07']], .5, .62, .55);
  rad('k-blush', [[0, '#f29b9b', .85], [.6, '#f29b9b', .45], [1, '#f29b9b', 0]]);
  rad('k-blush-mar', [[0, '#e3928f', .48], [.65, '#e3928f', .14], [1, '#e3928f', 0]]);
  rad('k-ale-vol', [[0, '#f3d3b8', 0], [.62, '#f3d3b8', 0], [1, '#d9a985', .75]], .4, .32, .75);
  rad('k-mar-vol', [[0, '#eed0b8'], [.6, '#dfba9d'], [1, '#c39576']], .45, .36, .62);
  lin('k-hair-ale', [[0, '#2c2629'], [.5, '#1f1a1c'], [1, '#151113']]);
  defs.push('<linearGradient id="k-hair-mar" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0%" stop-color="#221e25"/><stop offset="48%" stop-color="#131015"/><stop offset="100%" stop-color="#0a080b"/></linearGradient>');
  lin('k-shirt-ale', [[0, '#3a3337'], [1, '#221e20']], 1, .3);
  lin('k-dress-mar', [[0, '#342a32'], [1, '#1a1419']], 1, .4);
  lin('k-pants-ale', [[0, '#e2cfae'], [1, '#c8b08a']], 1, 0);
  lin('k-wing', [[0, '#e9fbf5', .85], [.5, '#c9f2e6', .6], [1, '#9fe0cf', .45]], 1, 1);
  lin('k-wing-big', [[0, '#c9f2ef', .86], [.55, '#a7e4e0', .72], [1, '#86d4d0', .58]], 1, 1);
  lin('k-bee-gold', [[0, '#f5bf2e'], [.55, '#e8a81c'], [1, '#c98512']]);
  lin('k-bee-brown', [[0, '#7c5330'], [.55, '#694426'], [1, '#52331a']]);
  rad('k-bee-face', [[0, '#835834'], [.65, '#6c4627'], [1, '#53341b']], .38, .34, .72);
  lin('k-petal', [[0, '#ffe07a'], [.6, '#f7c631'], [1, '#e9a722']]);
  lin('k-petal-back', [[0, '#e9b02c'], [1, '#c98a1c']]);
  rad('k-disc', [[0, '#8a5a30'], [.5, '#6b4226'], [.85, '#4a2c18'], [1, '#3a2212']], .45, .42, .6);
  lin('k-leaf', [[0, '#8fc25e'], [1, '#4f8a3a']], 1, 1);
  lin('k-pine', [[0, '#4f8a49'], [1, '#2c5530']]);
  lin('k-cloud', [[0, '#ffffff'], [.6, '#fbf6ee'], [1, '#e2dcec']]);
  lin('k-cloud-dusk', [[0, '#fff1df'], [.6, '#ffd2b0'], [1, '#c99ab8']]);
  lin('k-cloud-night', [[0, '#6f6a9e'], [1, '#3e3a6a']]);
  lin('k-shell', [[0, '#fde3d4'], [.6, '#f6b8a2'], [1, '#e2876e']], 1, 1);
  lin('k-pumpkin', [[0, '#f2a052'], [1, '#d06a28']], 1, 1);
  lin('k-g-cactus', [[0, '#8cc07a'], [1, '#4c8a55']], 1, 0);
  lin('k-bat', [[0, '#5a4a7e'], [1, '#3b2f57']]);

  /* =====================================================================
     3. CARAS — generador de rasgos
     Marco de cabeza: viewBox 0 0 240 280. Centro de la cara ≈ (120,130).
     Cuello (anclaje con el cuerpo) = (120,192).
     ===================================================================== */
  var SW = 3; // grosor del contorno en el marco de personaje
  // Recortes de párpado compartidos (en coordenadas locales del ojo)
  defs.push('<clipPath id="k-clip-squint"><path d="M-20 9 Q0 1 20 9 L20 -24 L-20 -24Z"/></clipPath>' +
    '<clipPath id="k-clip-squint-mar"><path d="M-20 7 Q0 0 20 7 L20 -24 L-20 -24Z"/></clipPath>' +
    '<clipPath id="k-clip-lid"><path d="M-20 0 Q0 -7.6 20 -3.2 L20 24 L-20 24Z"/></clipPath>');

  function eye(x, y, sx, s, type, ch, side) {
    // side: -1 ojo a la izquierda del espectador, +1 a la derecha
    var lash = ch === 'mar';
    var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + r(sx * s) + ' ' + s + ')">';
    var t = type;
    if (ch === 'mar') {
      var crease = '<path d="' + (side < 0 ? 'M-12.5 -7 Q0 -13 12 -8' : 'M-12 -8 Q0 -13 12.5 -7') + '" fill="none" stroke="#9b6f55" stroke-width="1.3" opacity=".65"/>';
      var marOpen = '<path d="M-13 0 C-11 -11 11 -11 13 0 C11 9 -11 9 -13 0Z" fill="#fffdf9"/>' +
        '<ellipse cx="0" cy=".5" rx="7.8" ry="8.4" fill="url(#k-iris-mar)"/>' +
        '<circle cx="0" cy="0" r="4.2" fill="#120906"/>' +
        '<circle cx="3.2" cy="-3" r="2.6" fill="#fff"/>' +
        '<circle cx="-2.6" cy="3" r="1.2" fill="#fff" opacity=".85"/>' +
        '<path d="M-14 -1 C-11 -12 11 -12 14 -1" fill="none" stroke="#18100d" stroke-width="3.6" stroke-linecap="round"/>' +
        crease;
      if (t === 'open') o += marOpen;
      else if (t === 'big') o += '<g transform="scale(1.08)">' + marOpen + '</g><path d="M-9 11 q9 2.6 18 0" fill="none" stroke="' + INK + '" stroke-width="1.2" opacity=".35"/>';
      else if (t === 'squint') {
        o += '<g clip-path="url(#k-clip-squint-mar)">' + marOpen + '</g>' +
          '<path d="M-12 5.4 Q0 -.4 12 5.4" fill="none" stroke="#18100d" stroke-width="2" stroke-linecap="round" opacity=".68"/>';
      } else if (t === 'lid') {
        o += '<g clip-path="url(#k-clip-lid)">' + marOpen + '</g>' +
          '<path d="M-13.5 -.8 Q0 -7.2 13.5 -2.6" fill="none" stroke="#18100d" stroke-width="3.5" stroke-linecap="round"/>';
      } else if (t === 'happy') {
        o += '<path d="M-11.5 4.5 Q0 -10.5 11.5 4.5" fill="none" stroke="#18100d" stroke-width="3.6" stroke-linecap="round"/>';
      } else if (t === 'closed') {
        o += '<path d="M-11.5 0 Q0 9 11.5 0" fill="none" stroke="#18100d" stroke-width="3.2" stroke-linecap="round"/>';
      }
      return o + '</g>';
    }
    var open = '<ellipse rx="11.4" ry="13.8" fill="#1c120d"/>' +
      '<ellipse cy="1.6" rx="9" ry="11.2" fill="url(#k-iris)"/>' +
      '<ellipse cy=".6" rx="5.2" ry="6.6" fill="#140b07"/>' +
      '<path d="M-8.2 6 Q0 12.4 8.2 6" fill="none" stroke="#b07a4e" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>' +
      '<ellipse cx="4" cy="-5.2" rx="4.9" ry="5.2" fill="#fff"/>' +
      '<circle cx="-4.4" cy="5.6" r="2.2" fill="#fff" opacity=".95"/>' +
      '<circle cx="-5.6" cy="-6.4" r="1.1" fill="#fff" opacity=".8"/>' +
      '<path d="M-12.9 -2.4 C-11.8 -13.8 11.8 -16.2 13.3 -3.4" fill="none" stroke="' + EYE + '" stroke-width="3.1" stroke-linecap="round"/>';
    if (t === 'open') o += open;
    else if (t === 'big') o += '<g transform="scale(1.1)">' + open.replace('r="4.9"', 'r="4.2"') + '</g>' + '<path d="M-9 17 q9 3 18 0" fill="none" stroke="' + INK + '" stroke-width="1.2" opacity=".35"/>';
    else if (t === 'squint') { // ojos abiertos sonrientes: párpado inferior recortado (clip compartido)
      o += '<g clip-path="url(#k-clip-squint)">' + open + '</g>' +
        '<path d="M-11.5 8.4 Q0 1.6 11.5 8.4" fill="none" stroke="' + EYE + '" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>';
    } else if (t === 'lid') { // párpado superior caído (pícara / orgulloso)
      o += '<g clip-path="url(#k-clip-lid)">' + open + '</g>' +
        '<path d="M-13 -.6 Q0 -7 13.2 -2.8" fill="none" stroke="' + EYE + '" stroke-width="3.2" stroke-linecap="round"/>';
    } else if (t === 'happy') { // ∩ cerrado de risa
      o += '<path d="M-11.5 4.5 Q0 -10.5 11.5 4.5" fill="none" stroke="' + EYE + '" stroke-width="3.6" stroke-linecap="round"/>';
    } else if (t === 'closed') { // ∪ dormido / beso
      o += '<path d="M-11.5 0 Q0 9 11.5 0" fill="none" stroke="' + EYE + '" stroke-width="3.2" stroke-linecap="round"/>';
    }
    return o + '</g>';
  }

  function brow(x, y, sx, side, ch, lift, tilt) {
    // tilt>0: interior arriba (preocupado/sorpresa); tilt<0: interior abajo (decidido)
    var w = ch === 'mar' ? 4.4 : 4.6;
    var c = ch === 'mar' ? MAR.brow : ALE.brow;
    if (ch === 'mar') {
      var mix = -side * 13, mox = side * 14;
      var miy = -(tilt || 0), moy = 1;
      var md = 'M' + mix + ' ' + miy + ' Q' + (-side * 1) + ' ' + (-6 - (tilt || 0) * .4) + ' ' + mox + ' ' + moy;
      return '<g transform="translate(' + x + ' ' + (y - (lift || 0)) + ') scale(' + sx + ' 1)"><path d="' + md + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/></g>';
    }
    var ix = -side * 9, ox = side * 10;        // extremo interior / exterior
    var iy = -(tilt || 0), oy = 1;
    var d = 'M' + ix + ' ' + iy + ' Q' + (side * 1) + ' ' + (-4.5 - (tilt || 0) * .4) + ' ' + ox + ' ' + oy;
    return '<g transform="translate(' + x + ' ' + (y - (lift || 0)) + ') scale(' + sx + ' 1)"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/></g>';
  }

  function cheek(x, y, rx, ry, ch, extra) {
    var o = '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + (ch === 'mar' ? 'k-blush-mar' : 'k-blush') + ')"/>';
    if (extra) o += '<path d="M' + (x - 6) + ' ' + (y + 3) + ' l4 -6 M' + (x - 1) + ' ' + (y + 3) + ' l4 -6 M' + (x + 4) + ' ' + (y + 3) + ' l4 -6" stroke="#d9686a" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>';
    return o;
  }

  // Bocas. (x,y) centro de la boca; sx compresión horizontal (vista 3/4 o perfil).
  function mouth(type, x, y, sx, ch) {
    var lipC = MAR.lip, dark = '#6e2f2c', tongue = '#e98d86';
    var g = function (inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + sx + ' 1)">' + inner + '</g>'; };
    var marLineC = '#7d4144';
    var line = 'fill="none" stroke="' + (ch === 'mar' ? marLineC : INK) + '" stroke-linecap="round" stroke-linejoin="round"';
    var dimples = ch === 'mar' ? '<path d="M-19 -3 q-2 3 0 6 M19 -3 q2 3 0 6" fill="none" stroke="#a87659" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>' : '';
    switch (type) {
      case 'smile':
        if (ch === 'mar') return { svg: g('<path d="M-15 0 Q0 8 15 0 Q8 10 0 10.5 Q-8 10 -15 0Z" fill="' + lipC + '"/><path d="M-15 0 Q0 8 15 0" ' + line + ' stroke-width="2.1"/>' + dimples), lip: [-4.4 * sx, 5.6] };
        return { svg: g('<path d="M-7.5 0 Q0 6 7.5 0" ' + line + ' stroke-width="2.6"/>'), lip: [0, 4] };
      case 'grin': // sonrisa abierta grande
        return { svg: g('<path d="M-11.5 -2 Q0 1 11.5 -2 Q10 13 0 13.6 Q-10 13 -11.5 -2Z" fill="' + dark + '" stroke="' + (ch === 'mar' ? marLineC : INK) + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M-9.5 -.6 Q0 2 9.5 -.6 L8.6 2.6 Q0 4.6 -8.6 2.6Z" fill="#fffaf2"/><path d="M-6 11 Q0 6 6 11 Q0 13.6 -6 11Z" fill="' + tongue + '"/>' + (ch === 'mar' ? '<path d="M-11.5 -2 Q0 1 11.5 -2" fill="none" stroke="' + lipC + '" stroke-width="1.2"/>' : '')), lip: [-5 * sx, 13.4] };
      case 'laugh':
        return { svg: g('<path d="M-13 -3 Q0 0 13 -3 Q12 16 0 17 Q-12 16 -13 -3Z" fill="' + dark + '" stroke="' + (ch === 'mar' ? marLineC : INK) + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M-11 -1.6 Q0 1.2 11 -1.6 L10 1.8 Q0 4 -10 1.8Z" fill="#fffaf2"/><path d="M-7.5 14 Q0 7 7.5 14 Q0 17 -7.5 14Z" fill="' + tongue + '"/>'), lip: [-5.5 * sx, 16.6] };
      case 'soft':
        if (ch === 'mar') return { svg: g('<path d="M-13 0 Q0 7.5 13 0 Q7 9.5 0 10 Q-7 9.5 -13 0Z" fill="' + lipC + '"/><path d="M-13 0 Q0 7.5 13 0" ' + line + ' stroke-width="2"/>' + '<path d="M-17 -3 q-2 3 0 6 M17 -3 q2 3 0 6" fill="none" stroke="#a87659" stroke-width="1.3" stroke-linecap="round" opacity=".65"/>'), lip: [-3.6 * sx, 4.8] };
        return { svg: g('<path d="M-5.5 0 Q0 4 5.5 0" ' + line + ' stroke-width="2.4"/>'), lip: [0, 3] };
      case 'wavy':
        return { svg: g('<path d="M-8 1 Q-4 -2.5 0 1 Q4 4.5 8 1" ' + line + ' stroke-width="2.4"/>'), lip: [-3, 3] };
      case 'smirk':
        if (ch === 'mar') return { svg: g('<path d="M-10 1.5 Q1 5 11 -3 Q7 6 0 7 Q-5.5 6.8 -10 1.5Z" fill="' + lipC + '"/><path d="M-10 1.5 Q1 5 11 -3" ' + line + ' stroke-width="2"/>'), lip: [-4 * sx, 5.2] };
        return { svg: g('<path d="M-9 1 Q1 6 10 -3.5" ' + line + ' stroke-width="2.6"/><path d="M8.6 -5.2 q2.6 .6 2.8 2.6" ' + line + ' stroke-width="1.6"/>'), lip: [0, 4] };
      case 'o':
        return { svg: g('<ellipse cy="2" rx="4.6" ry="5.8" fill="' + dark + '" stroke="' + (ch === 'mar' ? marLineC : INK) + '" stroke-width="2"/>' + (ch === 'mar' ? '<path d="M-4.6 2 A4.6 5.8 0 0 0 4.6 2" fill="none" stroke="' + lipC + '" stroke-width="2"/>' : '')), lip: [-2.6 * sx, 7.6] };
      case 'sleep':
        if (ch === 'mar') return { svg: g('<path d="M-6.5 .5 Q0 4 6.5 .5 Q3.2 5.6 0 5.9 Q-3.2 5.6 -6.5 .5Z" fill="' + lipC + '"/><path d="M-6.5 .5 Q0 4 6.5 .5" ' + line + ' stroke-width="1.7"/>'), lip: [-2.6 * sx, 4] };
        return { svg: g('<path d="M-4 .5 Q0 3 4 .5" ' + line + ' stroke-width="2.2"/>'), lip: [0, 3] };
      case 'kiss': // labios fruncidos, hacia delante
        return { svg: g('<path d="M-2 -5 Q4 -7 5.4 -2.4 Q8 -1 6.4 1.8 Q8 5 4.6 6.6 Q0 7.8 -1.6 5 Q-3.6 0 -2 -5Z" fill="' + lipC + '" stroke="' + marLineC + '" stroke-width="1.8" stroke-linejoin="round"/><path d="M1 -.2 Q4 .8 6.4 .4" fill="none" stroke="' + marLineC + '" stroke-width="1.4" stroke-linecap="round"/><path d="M1.6 -3.6 q1.6 -.8 2.6 0" stroke="#f4b6b6" stroke-width="1.2" fill="none" stroke-linecap="round"/>'), lip: [2.2 * sx, 6.4] };
    }
    return { svg: '', lip: [0, 0] };
  }

  function piercing(x, y) {
    return '<g><circle cx="' + r(x) + '" cy="' + r(y + 1.6) + '" r="2.7" fill="none" stroke="#8d939b" stroke-width="2"/><circle cx="' + r(x) + '" cy="' + r(y + 1.6) + '" r="2.7" fill="none" stroke="#eef0f3" stroke-width="1.1"/><circle cx="' + r(x - 1.2) + '" cy="' + r(y + 3.4) + '" r=".8" fill="#fff"/></g>';
  }

  // Expresiones: ojos, cejas, boca, mejillas
  var EXPR = {
    ale: {
      base:       { eye: 'open',   brow: [0, 0],   mouth: 'smile' },
      feliz:      { eye: 'squint', brow: [2, 1],   mouth: 'grin' },
      sonrojado:  { eye: 'open',   brow: [1, 3.5], mouth: 'wavy', blush: 2, sweat: 1, look: 3 },
      risa:       { eye: 'happy',  brow: [3, 2],   mouth: 'laugh', blush: 1 },
      orgulloso:  { eye: 'lid',    brow: [4, -2],  mouth: 'smirk' },
      sorprendido:{ eye: 'big',    brow: [7, 3],   mouth: 'o' },
      dormido:    { eye: 'closed', brow: [-1, 1],  mouth: 'sleep' },
      tierno:     { eye: 'squint', brow: [1, 2],   mouth: 'soft', blush: 1 }
    },
    mar: {
      base:       { eye: 'open',   brow: [0, 0],   mouth: 'smile' },
      sonrisa:    { eye: 'squint', brow: [2, 1],   mouth: 'grin' },
      risa:       { eye: 'happy',  brow: [3, 2],   mouth: 'laugh', blush: 1 },
      sospecha:   { eye: 'lid',    brow: [0, -2],  mouth: 'smirk', browUp: 1 },
      beso:       { eye: 'closed', brow: [1, 2],   mouth: 'kiss', blush: 2 },
      dormida:    { eye: 'closed', brow: [-1, 1],  mouth: 'sleep' },
      tierna:     { eye: 'squint', brow: [1, 2],   mouth: 'soft', blush: 1 }
    }
  };

  /* Vistas: posiciones de rasgos en el marco 240×280 (mirando a la DERECHA en 3/4 y perfil). */
  var VIEW = {
    front:   { eyes: [[97, 135, 1, -1], [143, 135, 1, 1]], brows: [[97, 111, 1, -1], [143, 111, 1, 1]], mouth: [120, 163, 1], cheeks: [[86, 156, 14, 8.5], [154, 156, 14, 8.5]], nose: 'M118.5 150 q1.6 2.4 3.4 .4' },
    '34':    { eyes: [[110, 135, .96, -1], [155, 134, .78, 1]], brows: [[109, 111, .95, -1], [156, 110, .75, 1]], mouth: [143, 163, .9], cheeks: [[96, 157, 14, 8.5], [166, 155, 9, 8]], nose: 'M159 148 q3 3 .5 4.6' },
    profile: { eyes: [[160, 134, .58, 1]], brows: [[161, 110, .6, 1]], mouth: [180, 164, .5], cheeks: [[152, 156, 12, 8]], nose: '' }
  };
  var VIEW_MAR = {
    front:   { eyes: [[95, 129, 1, -1], [145, 129, 1, 1]], brows: [[94, 109, 1, -1], [146, 109, 1, 1]], mouth: [120, 163, 1], cheeks: [[86, 150, 16, 9], [154, 150, 16, 9]], nose: 'M116 144 C118 148 123 148 125 144' },
    '34':    { eyes: [[113, 129, .92, -1], [155, 129, .80, 1]], brows: [[112, 109, .92, -1], [156, 109, .80, 1]], mouth: [142, 162, .85], cheeks: [[100, 149, 14, 8.5], [163, 148, 10, 8]], nose: 'M148 140 q3.2 2.8 .4 4.3' },
    profile: { eyes: [[158, 130, .62, 1]], brows: [[159, 109, .62, 1]], mouth: [178, 163, .5], cheeks: [[150, 150, 13, 8.5]], nose: '' }
  };

  function viewOf(ch, view) { return ch === 'mar' ? VIEW_MAR[view] : VIEW[view]; }

  function browsOf(ch, view, exName) {
    var V = viewOf(ch, view), E = EXPR[ch][exName], o = '';
    V.brows.forEach(function (b) {
      var lift = E.brow[0] + (E.browUp && b[3] > 0 ? 4 : 0);
      var tilt = E.brow[1] + (E.browUp && b[3] > 0 ? 2 : 0);
      o += brow(b[0], b[1], b[2], b[3], ch, lift, tilt);
    });
    return o;
  }
  function features(ch, view, exName) {
    var V = viewOf(ch, view), E = EXPR[ch][exName], o = '';
    var C = ch === 'mar' ? MAR : ALE;
    // mejillas debajo de los ojos
    V.cheeks.forEach(function (c) { o += cheek(c[0], c[1] + (E.blush ? 1 : 0), c[2] + (E.blush ? 3 : 0), c[3] + (E.blush ? 1.5 : 0), ch, E.blush === 2); });
    if (V.nose) o += '<path d="' + V.nose + '" fill="none" stroke="' + (ch === 'mar' ? '#b08063' : C.sh2) + '" stroke-width="' + (ch === 'mar' ? '1.8' : '2') + '" stroke-linecap="round"/>';
    var look = E.look || 0;
    V.eyes.forEach(function (e) { o += eye(e[0] + look, e[1], e[2], 1, E.eye, ch, e[3]); });
    var M = mouth(E.mouth, V.mouth[0], V.mouth[1], V.mouth[2], ch);
    o += M.svg;
    if (E.sweat) o += '<path d="M' + (V.eyes[V.eyes.length - 1][0] + 26) + ' 104 q-5 8 -5 12 a5 5 0 0 0 10 0 q0 -4 -5 -12Z" fill="#cfeef8" stroke="#7fb6cf" stroke-width="1.4"/>';
    return o;
  }

  /* ---------------- Formas de cara (compartidas por los dos, con matices) ---------------- */
  var FACE = {
    ale: {
      front: 'M120 70 C157 70 179 95 179 128 C179 164 155 190 120 190 C85 190 61 164 61 128 C61 95 83 70 120 70Z',
      '34': 'M117 70 C157 70 183 96 183 129 C183 150 178 165 168 176 C156 188 140 192 124 192 C91 192 65 166 63 131 C61 96 83 70 117 70Z',
      profile: 'M112 62 C150 62 172 84 176 108 C178 122 183 134 189 144 C192 149 189 153 182 154 C183 159 184 164 181 169 C180 177 177 184 169 188 C157 194 140 194 126 190 C100 182 76 168 64 140 C54 98 76 62 112 62Z'
    },
    mar: {
      front: 'M120 74 C153 74 174 96 173 128 C172 156 156 178 138 188 C128 194 112 194 102 188 C84 178 68 156 67 128 C66 96 87 74 120 74Z',
      '34': 'M124 74 C158 74 178 98 176 128 C174 156 160 176 144 187 C136 192 124 193 114 189 C88 180 68 158 67 129 C66 98 88 74 124 74Z',
      profile: 'M114 66 C150 66 171 88 175 110 C177 123 180 134 186 143 C189 148 186 151 180 152 C181 157 182 162 179 167 C178 175 174 182 166 187 C155 192 140 192 126 188 C100 180 76 166 65 140 C55 102 78 66 114 66Z'
    }
  };
  var EARS = {
    front: [[62, 140, 1], [178, 140, -1]],
    '34': [[69, 141, 1]],
    profile: [[108, 141, 1]]
  };
  function ear(x, y, side, C) {
    // side 1: oreja a la izquierda del espectador (lóbulo interior hacia la derecha)
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (-side) + ' 1)">' +
      '<path d="M2 -14 C10 -16 14 -6 13 2 C12 10 7 15 1 14" fill="' + C.skin + '" stroke="' + INK + '" stroke-width="' + SW + '" stroke-linecap="round"/>' +
      '<path d="M3 -7 C8 -7 9 0 6 5" fill="none" stroke="' + C.sh2 + '" stroke-width="2" stroke-linecap="round"/></g>';
  }

  /* ---------------- Pelo de Alejandro ---------------- */
  var ALE_HAIR = {
    front: {
      back: 'M60 142 C48 96 70 42 120 39 C170 38 193 92 181 142 C177 128 173 120 168 114 L72 114 C67 120 63 130 60 142Z',
      front: 'M57 128 C48 86 74 46 118 41 C122 31 132 23 145 21 C139 28 139 34 142 41 C147 35 155 33 163 35 C156 39 154 44 156 50 C178 64 190 92 183 128 ' +
        'C181 120 177 113 172 109 C172 116 170 122 165 127 C164 115 159 105 152 99 C152 109 148 118 140 123 C139 112 134 104 127 100 ' +
        'C126 111 120 119 109 122 C111 112 109 104 104 99 C100 108 93 114 83 117 C86 110 86 103 84 98 C77 105 71 114 70 126 C66 119 61 121 57 128Z',
      shine: 'M76 86 C80 70 92 60 106 56 C96 64 88 74 84 88Z M114 52 C124 49 136 50 146 54 C136 55 126 55 116 57Z M154 60 C164 66 170 74 173 84 C166 78 160 72 152 66Z',
      strands: 'M104 60 C100 74 104 88 104 99 M126 58 C128 74 128 88 127 100 M150 66 C154 78 154 90 152 99 M86 74 C82 86 82 92 84 98'
    },
    '34': {
      back: 'M58 146 C44 96 70 41 122 39 C172 38 196 92 184 138 L176 122 L76 116 C70 124 64 134 58 146Z',
      front: 'M64 130 C54 88 80 47 124 41 C128 31 139 23 152 21 C146 28 146 34 149 41 C155 35 163 34 170 36 C163 40 161 45 163 51 C183 66 194 94 187 126 ' +
        'C185 118 182 112 178 109 C178 116 176 122 172 127 C171 115 166 106 160 101 C160 110 156 118 149 123 C148 112 143 104 136 100 ' +
        'C135 111 129 119 118 122 C120 112 118 104 113 99 C109 108 102 114 92 117 C95 110 95 103 93 98 C86 104 80 112 79 120 C76 122 72 120 68 124 C68 130 66 134 64 130Z',
      shine: 'M84 84 C88 68 100 59 114 55 C104 63 96 72 92 86Z M122 51 C132 48 144 49 154 53 C144 54 134 54 124 56Z M162 61 C171 67 176 75 179 84 C172 78 166 72 160 67Z',
      strands: 'M112 60 C108 74 112 88 113 99 M135 58 C137 74 137 88 136 100 M158 67 C162 79 162 91 160 101'
    },
    profile: {
      back: '',
      front: 'M110 38 C125 26 141 22 152 24 C146 29 145 34 148 39 C170 44 190 68 188 104 C184 100 180 99 176 101 C178 108 177 114 172 119 C169 112 163 108 156 108 ' +
        'C158 114 156 120 150 124 C146 116 140 111 132 110 C127 117 122 126 120 138 C115 133 110 130 104 128 C99 142 103 160 100 177 ' +
        'C88 180 72 174 63 162 C48 124 58 48 110 38Z',
      shine: 'M70 86 C76 68 90 56 106 50 C94 60 84 72 78 90Z M118 45 C130 42 142 44 152 48 C142 49 130 49 120 51Z M164 60 C172 66 178 74 181 84 C174 78 168 72 162 66Z',
      strands: 'M70 110 C72 130 78 146 86 158 M90 64 C84 84 86 104 92 118 M120 52 C122 70 124 90 126 106'
    }
  };

  /* ---------------- Curvas: Catmull-Rom → Bézier y mechones ---------------- */
  function smooth(pts, closed, t) {
    t = t == null ? 1 : t;
    var n = pts.length, d = 'M' + r(pts[0][0]) + ' ' + r(pts[0][1]);
    var get = function (i) { return closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]; };
    var segs = closed ? n : n - 1;
    for (var i = 0; i < segs; i++) {
      var p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      d += 'C' + r(p1[0] + (p2[0] - p0[0]) / 6 * t) + ' ' + r(p1[1] + (p2[1] - p0[1]) / 6 * t) + ' ' +
        r(p2[0] - (p3[0] - p1[0]) / 6 * t) + ' ' + r(p2[1] - (p3[1] - p1[1]) / 6 * t) + ' ' + r(p2[0]) + ' ' + r(p2[1]);
    }
    return d + (closed ? 'Z' : '');
  }
  // Mechón: espina de puntos, ancho en raíz w0 → w1 al final, punta afilada con rizo (curl, en unidades)
  function lock(sp, w0, w1, curl) {
    var n = sp.length, L = [], R = [], i;
    for (i = 0; i < n - 1; i++) {
      var a = sp[Math.max(0, i - 1)], b = sp[Math.min(n - 1, i + 1)];
      var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / len, ny = dx / len;
      var u = i / (n - 1), w = (w0 + (w1 - w0) * u) / 2;
      if (i === n - 2) w *= .62;
      L.push([sp[i][0] + nx * w, sp[i][1] + ny * w]);
      R.push([sp[i][0] - nx * w, sp[i][1] - ny * w]);
    }
    var tip = sp[n - 1].slice(), pv = sp[n - 2];
    var tdx = tip[0] - pv[0], tdy = tip[1] - pv[1], tl = Math.sqrt(tdx * tdx + tdy * tdy) || 1;
    tip = [tip[0] - tdy / tl * (curl || 0), tip[1] + tdx / tl * (curl || 0)];
    return { d: smooth(L.concat([tip]).concat(R.reverse()), true), sp: sp, w0: w0, w1: w1 };
  }
  function offsetLine(sp, from, to, off) {
    var n = sp.length, pts = [];
    for (var i = Math.floor(from * (n - 1)); i <= Math.ceil(to * (n - 1)) && i < n; i++) {
      var a = sp[Math.max(0, i - 1)], b = sp[Math.min(n - 1, i + 1)];
      var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / len, ny = dx / len;
      if (nx > 0) { nx = -nx; ny = -ny; } // lado de la luz: izquierda/arriba
      pts.push([sp[i][0] + nx * off, sp[i][1] + ny * off]);
    }
    return pts.length > 1 ? smooth(pts, false) : '';
  }
  function lockSVG(Lk, C, fill, sw) {
    var o = '<path d="' + Lk.d + '" fill="' + fill + '" stroke="#3f281e" stroke-width="' + (sw || 2.2) + '" stroke-linejoin="round"/>';
    var sh = offsetLine(Lk.sp, .1, .5, Lk.w0 * .14);
    if (sh) o += '<path d="' + sh + '" fill="none" stroke="' + C.hi2 + '" stroke-width="' + r(Lk.w0 * .26) + '" stroke-linecap="round" opacity=".38"/>' +
      '<path d="' + sh + '" fill="none" stroke="#9a8e96" stroke-width="' + r(Lk.w0 * .05) + '" stroke-linecap="round" opacity=".35"/>';
    var st = offsetLine(Lk.sp, .35, .9, -Lk.w0 * .14);
    if (st) o += '<path d="' + st + '" fill="none" stroke="' + C.hi + '" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>';
    return o;
  }
  function massSVG(pts, fill, sw, clipTop) {
    var d = smooth(pts, true);
    if (clipTop) return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw || SW) + '" stroke-linejoin="round" clip-path="url(#k-clip-hair-top)"/>';
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw || SW) + '" stroke-linejoin="round"/>';
  }
  defs.push('<clipPath id="k-clip-hair-top"><rect x="-50" y="-50" width="340" height="276"/></clipPath>');

  /* ---------------- Pelo de Mar de Miel (Opción A: sedoso arriba, ondas suaves atrás) ---------------- */
  var STAR_EARRING = 'M0 0 L2.5 5 L8 5.5 L3.8 9 L5.2 14.5 L0 11.2 L-5.2 14.5 L-3.8 9 L-8 5.5 L-2.5 5Z';
  function starEarring(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || .68) + ')"><path d="' + STAR_EARRING + '" fill="#e8c25a" stroke="#a87a24" stroke-width="1" stroke-linejoin="round"/></g>';
  }

  var MH = {
    front: {
      back: 'M112 42 C152 40 180 68 184 114 C188 148 192 184 188 218 C185 228 176 228 172 216 C168 202 162 192 152 186 C140 182 130 180 120 180 C110 180 100 182 88 186 C76 194 70 206 66 222 C60 232 48 232 44 220 C38 186 40 148 46 112 C52 68 78 42 112 42Z',
      backStroke: 'M42 204 C38 172 40 142 46 112 C52 68 78 42 112 42 C152 40 180 68 184 114 C188 144 191 174 189 204',
      frontFill: 'M110 44 C146 42 174 66 180 104 C178 120 174 128 172 134 C168 108 158 92 140 81 C128 74 116 74 110 76 C104 74 92 78 80 92 C68 108 69 134 64 162 C58 192 62 218 56 234 C48 228 46 218 48 204 C52 172 46 136 52 102 C58 64 82 44 110 44Z',
      frontStroke: 'M172 134 C168 108 158 92 140 81 C128 74 116 74 110 76 C104 74 92 78 80 92 C68 108 69 134 64 162 C58 192 62 216 56 230',
      partLine: 'M110 46 Q109 61 110 76',
      shine: 'M82 70 C94 56 112 52 130 54 C144 56 156 62 164 72 C148 64 130 62 112 63 C98 64 90 67 82 70Z',
      earSvg: '<path d="M170 134 C181 132 185 142 182 152 C179 159 172 161 167 157" fill="' + MAR.skin + '" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M172 140 C177 140 178 146 175 150" fill="none" stroke="' + MAR.sh2 + '" stroke-width="1.8" stroke-linecap="round"/>' +
        starEarring(175, 156, .68)
    },
    '34': {
      back: 'M116 42 C152 42 178 66 183 106 C185 128 182 152 174 174 C164 186 146 190 124 188 C94 188 74 202 68 228 C62 242 46 244 40 230 C34 200 38 168 42 132 C46 92 64 56 88 44 C98 42 108 42 116 42Z',
      backStroke: 'M38 214 C36 188 39 160 42 132 C46 92 64 56 88 44 C98 42 108 42 116 42 C152 42 178 66 183 106 C185 128 182 152 174 174',
      frontFill: 'M114 43 C148 43 174 68 180 106 C182 124 180 138 176 146 C173 118 164 96 146 82 C134 74 122 73 114 75 C106 73 96 77 84 91 C72 106 68 124 67 141 C66 168 64 218 56 236 C46 232 42 220 44 204 C46 170 42 132 50 100 C60 64 86 43 114 43Z',
      frontStroke: 'M176 146 C173 118 164 96 146 82 C134 74 122 73 114 75 C106 73 96 77 84 91 C72 106 68 124 67 141',
      partLine: 'M114 45 Q113 60 114 75',
      shine: 'M78 72 C92 56 112 51 132 54 C148 56 160 64 168 74 C150 65 132 63 114 64 C98 65 86 68 78 72Z',
      earSvg: ear(69, 141, 1, MAR) + starEarring(63, 151, .68)
    },
    profile: {
      back: 'M116 40 C150 40 174 62 178 96 C168 100 146 104 126 120 C114 146 112 182 114 222 C110 246 98 258 80 256 C64 254 52 246 44 252 C34 230 38 192 40 154 C42 112 52 72 78 52 C92 42 104 40 116 40Z',
      backStroke: 'M38 228 C37 204 39 178 40 154 C42 112 52 72 78 52 C92 42 104 40 116 40 C150 40 174 62 178 96',
      frontFill: 'M116 40 C150 40 174 64 176 98 C166 100 142 104 124 116 C112 126 106 134 102 146 C96 168 88 198 84 228 C82 242 74 254 60 254 C48 250 44 234 46 206 C48 170 44 132 52 96 C62 60 88 40 116 40Z',
      frontStroke: 'M176 98 C166 100 142 104 124 116 C112 126 106 134 102 146',
      partLine: '',
      shine: 'M68 88 C78 64 98 52 124 50 C140 49 154 54 164 62 C146 58 130 58 114 62 C92 68 78 78 68 88Z',
      earSvg: ear(108, 141, 1, MAR) + starEarring(102, 151, .68)
    }
  };
  // Pelo largo de espalda de Mar (k-mar-hair-back): mismo origen que la cabeza, alto 480.
  var MH_BACK_D = 'M112 42 C152 40 180 68 184 114 C190 162 200 220 194 278 C190 314 198 348 186 378 C176 398 158 408 142 396 C132 408 114 410 102 396 C88 408 68 402 56 382 C42 356 48 320 42 282 C34 224 38 160 46 112 C52 68 78 42 112 42Z';
  var MH_BACK_WAVES = '<path d="M74 176 C66 230 74 286 66 348 M120 190 C116 250 124 310 118 372 M166 176 C174 230 166 286 174 348" fill="none" stroke="' + MAR.hi + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
    '<path d="M94 220 C88 270 96 320 90 374 M146 220 C152 270 144 320 150 374" fill="none" stroke="' + MAR.hi2 + '" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>';

  /* ---------------- Ensamblado de cabezas ---------------- */
  function headParts(ch, view) {
    var C = ch === 'mar' ? MAR : ALE;
    var face = FACE[ch][view];
    var pre = 'k-' + ch + '-' + view;
    var hairFill = 'url(#k-hair-' + ch + ')';
    defs.push('<clipPath id="' + pre + '-clip"><path d="' + face + '"/></clipPath>');
    var P = { back: '', under: '', front: '' };
    var castShadow = '';
    if (ch === 'ale') {
      var H = ALE_HAIR[view];
      if (H.back) P.back = '<path d="' + H.back + '" fill="' + hairFill + '" stroke="' + INK + '" stroke-width="' + SW + '" stroke-linejoin="round"/>';
      var ears = '';
      EARS[view].forEach(function (e) { ears += ear(e[0], e[1], e[2], C); });
      P.front = '<path d="' + H.front + '" fill="' + hairFill + '" stroke="' + INK + '" stroke-width="' + SW + '" stroke-linejoin="round"/>' +
        '<path d="' + H.strands + '" fill="none" stroke="' + C.hi + '" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>' +
        '<path d="' + H.shine + '" fill="' + C.hi2 + '" opacity=".75"/>';
      if (view === 'profile') P.front += ears; else P.under = ears;
      castShadow = '<path d="' + H.front + '" fill="' + C.sh + '" opacity=".85" transform="translate(4 9)" filter="url(#k-blur4)"/>';
    } else {
      var M = MH[view];
      P.back = '<path d="' + M.back + '" fill="' + hairFill + '"/>' +
        '<path d="' + M.backStroke + '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>';
      P.front = '<path d="' + M.frontFill + '" fill="' + hairFill + '"/>' +
        '<path d="' + M.frontStroke + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        (M.partLine ? '<path d="' + M.partLine + '" fill="none" stroke="' + C.hi + '" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>' : '') +
        '<path d="' + M.shine + '" fill="' + C.hi2 + '" opacity=".65"/>' +
        M.earSvg;
      castShadow = '<path d="' + M.frontFill + '" fill="' + C.sh + '" opacity=".5" transform="translate(3 6)" filter="url(#k-blur4)"/>';
    }
    var lightX = view === 'front' ? 100 : view === '34' ? 112 : 150;
    P.skin = P.under + '<path d="' + face + '" fill="' + C.skin + '"/>' +
      '<g clip-path="url(#' + pre + '-clip)">' +
        '<path d="' + face + '" fill="url(#k-' + ch + '-vol)"/>' + castShadow +
        '<ellipse cx="' + lightX + '" cy="150" rx="26" ry="18" fill="#fff4ea" opacity=".2" filter="url(#k-blur4)"/>' +
        '<ellipse cx="120" cy="206" rx="60" ry="20" fill="' + C.sh2 + '" opacity="' + (ch === 'mar' ? '.18' : '.5') + '" filter="url(#k-blur4)"/>' +
      '</g>' +
      '<path d="' + face + '" fill="none" stroke="' + INK + '" stroke-width="' + SW + '" stroke-linejoin="round"/>';
    return P;
  }

  var HEADVB = '0 0 240 280';
  ['ale', 'mar'].forEach(function (ch) {
    ['front', '34', 'profile'].forEach(function (view) {
      var P = headParts(ch, view);
      var pre = 'k-' + ch + '-p-' + view;
      part(pre + '-back', P.back);
      part(pre + '-skin', P.skin);
      part(pre + '-front', P.front);
      Object.keys(EXPR[ch]).forEach(function (ex) {
        var id = 'k-' + ch + '-head-' + view + (ex === 'base' ? '' : '-' + ex);
        sym(id, HEADVB, '<use href="#' + pre + '-back"/><use href="#' + pre + '-skin"/>' + features(ch, view, ex) + '<use href="#' + pre + '-front"/>' + browsOf(ch, view, ex));
        if (ch === 'mar' && view !== 'front') {
          // Versión mirando a la IZQUIERDA (sufijo i): mantiene los mismos IDs sin piercing
          var idI = 'k-mar-head-' + view + 'i' + (ex === 'base' ? '' : '-' + ex);
          sym(idI, HEADVB, '<g transform="translate(240 0) scale(-1 1)"><use href="#' + pre + '-back"/><use href="#' + pre + '-skin"/>' + features(ch, view, ex) + '<use href="#' + pre + '-front"/>' + browsOf(ch, view, ex) + '</g>');
        }
      });
    });
  });
  // Pelo largo de espalda de Mar (va DETRÁS del cuerpo; mismo x,y que la cabeza)
  sym('k-mar-hair-back', '0 0 240 480', '<path d="' + MH_BACK_D + '" fill="url(#k-hair-mar)" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' + MH_BACK_WAVES);

  /* =====================================================================
     4. CUERPOS  (marco 240×440; cuello = (120,20) ↔ cabeza (120,192); pies en y≈432)
     Colocar cabeza: head.x = body.x ; head.y = body.y − 172 (misma escala)
     ===================================================================== */
  function mir(d) { // espeja un path absoluto (solo comandos M L C Q Z con coordenadas absolutas) respecto a x=120
    return d.replace(/(-?\d+\.?\d*)\s+(-?\d+\.?\d*)/g, function (m, x, y) { return r(240 - parseFloat(x)) + ' ' + y; });
  }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  var OL = ' stroke="' + INK + '" stroke-width="' + SW + '" stroke-linejoin="round" stroke-linecap="round"';
  var OLt = ' stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';

  // Mano relajada colgando (vista de frente). side=-1 mano a la izquierda del espectador.
  function handHang(cx, cy, C, side, nails) {
    var d = 'M-10 -14 C-14 -4 -13 10 -7 16 C-2 21 6 20 9 13 C12 6 11 -6 9 -14Z';
    var o = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + (-side) + ' 1)">' +
      P(d, C.skin, OL) +
      P('M8 -4 C14 -2 15 6 10 9', C.skin, OLt) + // pulgar hacia delante/dentro
      '<path d="M-6 9 l1.5 7 M-1 11 l.8 7.5 M4 10 l-.2 6" stroke="' + C.sh2 + '" stroke-width="1.6" stroke-linecap="round" fill="none"/>';
    if (nails) o += '<ellipse cx="-5" cy="16.4" rx="1.9" ry="1.5" fill="#7a1f2e"/><ellipse cx="0" cy="18.6" rx="1.9" ry="1.5" fill="#7a1f2e"/><ellipse cx="4.6" cy="16.6" rx="1.8" ry="1.4" fill="#7a1f2e"/><ellipse cx="11.2" cy="6.6" rx="1.7" ry="1.4" fill="#7a1f2e"/>';
    return o + '</g>';
  }
  function softShade(d, color, op) { return '<path d="' + d + '" fill="' + color + '" opacity="' + op + '" filter="url(#k-blur4)"/>'; }

  /* ---------- Alejandro: de pie ---------- */
  (function () {
    var C = ALE;
    var armL = 'M72 82 C64 108 58 136 56 160 C54 176 54 186 56 196 L77 198 C76 186 76 176 78 162 C80 138 84 116 91 92Z';
    var neck = 'M108 2 L132 2 L133 44 Q120 51 107 44Z';
    var shirt = 'M84 38 C96 31 108 30 120 33 C132 30 144 31 156 38 C168 42 178 52 182 66 L190 100 C182 106 170 108 161 106 L158 94 C160 132 160 172 163 210 C140 219 100 219 77 210 C80 172 80 132 82 94 L79 106 C70 108 58 106 50 100 L58 66 C62 52 72 42 84 38Z';
    var pants = 'M79 196 L161 196 C165 258 168 330 168 402 L126 404 L122.5 258 L117.5 258 L114 404 L72 402 C72 330 75 258 79 196Z';
    var shoe = 'M73 397 L115 397 C119 404 121 416 118 425 L69 427 C58 427 56 412 65 403Z';
    var o = '';
    // brazos (detrás de las mangas)
    o += P(armL, C.skin, OL) + P(mir(armL), C.skin, OL);
    o += softShade('M80 104 C76 130 72 160 72 196 L78 196 C78 162 82 132 88 104Z', C.sh, .8) + softShade(mir('M80 104 C76 130 72 160 72 196 L78 196 C78 162 82 132 88 104Z'), C.sh, .9);
    // manilla negra (muñeca DERECHA de él = izquierda del espectador)
    o += '<path d="M55 186 Q66 191.5 77 187" fill="none" stroke="#1f1a1c" stroke-width="5.5" stroke-linecap="round"/><path d="M57.5 185.5 Q63.5 188 69.5 187.6" fill="none" stroke="#5a5256" stroke-width="1.3" stroke-linecap="round"/>';
    // reloj plateado (muñeca IZQUIERDA de él = derecha del espectador)
    o += '<path d="M163 187 Q174 191.5 185 186" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle cx="174" cy="189.5" r="7" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.8"/><circle cx="174" cy="189.5" r="4.6" fill="#f2f4f6"/><path d="M174 189.5 L174 186.6 M174 189.5 L176.2 190.4" stroke="#4b4f55" stroke-width="1" stroke-linecap="round"/><circle cx="171.6" cy="187" r="1.2" fill="#fff"/>';
    o += handHang(65, 210, C, -1) + handHang(175, 210, C, 1);
    // pantalón
    o += P(pants, 'url(#k-pants-ale)', OL);
    o += softShade('M140 214 C146 270 150 340 150 400 L163 402 C164 330 161 262 158 214Z', '#b29a72', .8) + softShade('M118 262 L118 400 L112 402 L114 270Z', '#b29a72', .6);
    o += '<path d="M120 212 L120 248 M88 214 C94 226 102 230 110 229 M152 214 C146 226 138 230 130 229 M96 300 C98 320 97 340 94 360 M146 300 C144 320 145 340 148 360" fill="none" stroke="#a88f68" stroke-width="1.8" stroke-linecap="round"/>';
    // tenis blancos
    o += P(shoe, '#fbf7ef', OL) + P(mir(shoe), '#fbf7ef', OL);
    o += '<path d="M62 420 Q90 424 119 419 M178 420 Q150 424 121 419" fill="none" stroke="#c9bfb1" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M90 403 l8 4 M94 400 l8 4 M150 403 l-8 4 M146 400 l-8 4" stroke="#bdb2a3" stroke-width="1.6" stroke-linecap="round"/>' +
      softShade('M100 400 L116 400 C119 408 120 416 118 423 L104 424Z', '#d8cfc2', .9) + softShade(mir('M66 410 L80 404 L84 424 L70 425Z'), '#d8cfc2', .9);
    // cuello
    o += P(neck, C.skin, OL) + P('M108.5 3 L131.5 3 L132 24 Q120 31 108 24Z', C.sh, ' opacity=".85"');
    // camiseta negra
    o += P(shirt, 'url(#k-shirt-ale)', OL);
    o += '<g clip-path="url(#k-ale-shirt-clip)">' +
      softShade('M88 60 C94 100 92 150 90 200 L96 202 C98 150 100 100 96 58Z', '#4f474c', .35) +
      softShade('M62 66 C60 78 58 90 56 100 L70 102 C70 90 72 78 76 66Z', '#5b5257', .5) +
      softShade('M144 56 C152 100 154 160 158 212 L170 212 C166 160 162 100 156 56Z', '#100d0e', .7) +
      softShade('M84 30 C100 40 140 40 156 30 L156 50 C140 56 100 56 84 50Z', '#0d0b0c', .45) +
      '</g>';
    defs.push('<clipPath id="k-ale-shirt-clip"><path d="' + shirt + '"/></clipPath>');
    o += '<path d="M84 101 q8 5 14 3 M156 101 q-8 5 -14 3 M98 196 q10 -14 6 -36 M140 196 q-6 -12 -2 -30" fill="none" stroke="#4d4549" stroke-width="1.8" stroke-linecap="round"/>';
    // cuello redondo de la camiseta
    o += '<path d="M102 34 Q120 56 138 34 Q120 47 102 34Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
    sym('k-ale-body-stand', '0 0 240 440', o);
  })();

  /* ---------- Mar de Miel: de pie, vestido negro ---------- */
  (function () {
    var C = MAR;
    var neck = 'M110 2 L130 2 L131 44 Q120 51 109 44Z';
    var armL = 'M93 44 C80 46 71 60 70 82 C68 112 62 140 60 164 C59 178 59 186 61 194 L81 196 C80 186 80 176 82 164 C85 140 89 118 95 92Z';
    var dress = 'M92 42 L103 40 C108 54 113 61 120 62 C127 61 132 54 137 40 L148 42 C152 56 154 72 151 92 C149 112 146 130 147 148 C161 200 175 258 188 316 C168 330 142 334 120 334 C98 334 72 330 52 316 C65 258 79 200 93 148 C94 130 91 112 89 92 C86 72 88 56 92 42Z';
    var leg = 'M99 322 L115 322 L114 372 L100 372Z';
    var boot = 'M98 362 L116 362 C117 380 118 396 119 410 L119 418 L80 418 C76 418 75 410 81 406 C88 402 95 400 97 394Z';
    var sole = 'M78 415 L121 415 L121 428 C121 431 119 432 116 432 L80 432 C76 432 74 430 74 426 C74 420 75 416 78 415Z';
    var o = '';
    // piernas y botas negras de suela gruesa
    o += P(leg, C.skin, OL) + P(mir(leg), C.skin, OL) + softShade('M108 324 L114 324 L114 372 L108 372Z', C.sh, .8) + softShade(mir('M100 324 L106 324 L106 372 L100 372Z'), C.sh, .9);
    [boot, mir(boot)].forEach(function (b) { o += P(b, '#231c22', OL); });
    [sole, mir(sole)].forEach(function (b) { o += P(b, '#120d10', OL); });
    o += '<path d="M103 370 l9 4 M103 377 l9 -4 M103 384 l9 4 M103 391 l9 -4 M137 370 l-9 4 M137 377 l-9 -4 M137 384 l-9 4 M137 391 l-9 -4" stroke="#6d6070" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M84 408 C90 404 96 403 100 402 M156 408 C150 404 144 403 140 402" stroke="#4a3f48" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M78 421 L120 421 M162 421 L120 421" stroke="#3a3238" stroke-width="1.5"/>';
    // cuello
    o += P(neck, C.skin, OL) + P('M110.5 3 L129.5 3 L130 24 Q120 31 110 24Z', C.sh, ' opacity=".85"');
    // vestido
    o += P(dress, 'url(#k-dress-mar)', OL);
    defs.push('<clipPath id="k-mar-dress-clip"><path d="' + dress + '"/></clipPath>');
    o += '<g clip-path="url(#k-mar-dress-clip)">' +
      softShade('M92 60 C96 100 94 140 88 180 C80 230 70 280 62 320 L84 326 C90 280 98 230 104 180 C108 140 108 100 102 60Z', '#4a3f49', .55) +
      softShade('M140 60 C146 110 146 150 150 170 C162 220 172 270 180 330 L196 330 C182 260 164 200 150 140 C150 110 152 80 148 60Z', '#0c080b', .7) +
      softShade('M86 140 C110 150 130 150 154 140 L154 156 C130 166 110 166 86 156Z', '#0c080b', .45) +
      '</g>';
    o += '<path d="M104 170 C100 220 92 270 84 326 M120 176 C120 230 120 280 121 332 M137 170 C142 220 150 270 158 326 M94 150 Q120 160 146 150" fill="none" stroke="#3d333b" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M112 180 C111 230 110 280 106 330" fill="none" stroke="#0e0a0d" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>';
    // cadenita dorada fina
    o += '<path d="M107 44 Q120 66 133 44" fill="none" stroke="#e3b23c" stroke-width="1.3"/><circle cx="120" cy="56.5" r="2" fill="#f3cf6a" stroke="#a57a1c" stroke-width=".8"/>';
    // brazos desnudos (por delante del vestido)
    o += P(armL, C.skin, OL) + P(mir(armL), C.skin, OL);
    o += softShade('M84 100 C80 130 76 160 76 194 L83 194 C83 162 87 130 92 100Z', C.sh, .9) + softShade(mir('M84 100 C80 130 76 160 76 194 L83 194 C83 162 87 130 92 100Z'), C.sh, 1);
    o += softShade('M78 60 C82 52 88 50 92 52 L90 66 Z', '#eed0b8', .6);
    // pulsera trenzada morada (muñeca DERECHA de ella = izquierda del espectador)
    o += '<path d="M59.5 184 Q70 189.5 80.5 185.5" fill="none" stroke="#5c3590" stroke-width="6.4" stroke-linecap="round"/>' +
      '<path d="M59.5 184 Q70 189.5 80.5 185.5" fill="none" stroke="#9b72d4" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>';
    // moña negra (muñeca IZQUIERDA de ella)
    o += '<path d="M159.5 185.5 Q170 189.5 180.5 184" fill="none" stroke="#1f1a1c" stroke-width="4.6" stroke-linecap="round"/>';
    o += handHang(69, 207, C, -1, true) + handHang(171, 207, C, 1, true);
    // anillo con flor (mano izquierda de ella)
    o += '<path d="M166.5 216.5 l6 1.2" stroke="#e3b23c" stroke-width="2.2" stroke-linecap="round"/><circle cx="169.5" cy="216.2" r="2.4" fill="#f1a7b5" stroke="#b5566b" stroke-width=".9"/>';
    sym('k-mar-body-stand', '0 0 240 440', o);
  })();

  // Figuras completas de referencia (marco 240×620; pies en y≈604)
  sym('k-ale-full', '0 0 240 620', '<use href="#k-ale-body-stand" x="0" y="172" width="240" height="440"/><use href="#k-ale-head-front" x="0" y="0" width="240" height="280"/>');
  sym('k-mar-full', '0 0 240 620', '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/><use href="#k-mar-body-stand" x="0" y="172" width="240" height="440"/><use href="#k-mar-head-front" x="0" y="0" width="240" height="280"/>');

  /* =====================================================================
     4b. POSES EXTRA: sentados (3/4 mirando a la derecha) y de espaldas
     Mismo marco 240×440 y mismo cuello (120,20) → cabeza en (x, y−172).
     ===================================================================== */
  // Mano de perfil/3/4 apoyada (manopla con pulgar arriba), orientada a 'ang' grados
  function handRest(cx, cy, ang, C, nails) {
    var o = '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + ang + ')">' +
      P('M-8 -9 C2 -12 14 -9 16 -2 C18 6 12 10 2 10 C-6 10 -10 4 -8 -9Z', C.skin, OL) +
      P('M2 -10 C6 -17 13 -16 12 -9', C.skin, OLt) +
      '<path d="M5 2 l9 0 M4 6 l8 .6" stroke="' + C.sh2 + '" stroke-width="1.5" stroke-linecap="round"/>';
    if (nails) o += '<ellipse cx="15.6" cy="-1" rx="1.4" ry="1.8" fill="#7a1f2e"/><ellipse cx="14" cy="4.6" rx="1.4" ry="1.7" fill="#7a1f2e"/><ellipse cx="11" cy="8.6" rx="1.3" ry="1.5" fill="#7a1f2e"/>';
    return o + '</g>';
  }

  /* ---------- Alejandro sentado (a horcajadas, mirando a la derecha) ---------- */
  (function () {
    var C = ALE;
    var o = '';
    // brazo lejano (su izquierdo, con el reloj plateado) → hacia delante
    o += P('M140 52 C152 88 162 126 170 156 L186 150 C178 118 166 84 154 50Z', C.sh, OL);
    o += '<path d="M168 150 Q177 147 185 143" fill="none" stroke="#8f949b" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="177" cy="146.5" r="5.5" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="177" cy="146.5" r="3.5" fill="#f2f4f6"/>' +
      '<path d="M177 146.5 L177 144.3 M177 146.5 L178.7 147.2" stroke="#4b4f55" stroke-width=".9" stroke-linecap="round"/><circle cx="175.2" cy="144.6" r=".9" fill="#fff"/>';
    o += handRest(184, 158, 20, C);
    // pierna cercana (muslo hacia delante, pantorrilla colgando)
    var thigh = 'M86 180 L150 178 C170 178 198 184 214 196 C224 204 220 226 206 230 C186 232 150 234 120 236 C100 236 86 226 86 210Z';
    var shin = 'M188 206 L216 204 C220 240 220 272 216 296 L192 298 C192 272 190 240 188 206Z';
    o += P(shin, 'url(#k-pants-ale)', OL) + P(thigh, 'url(#k-pants-ale)', OL);
    o += softShade('M100 222 C140 226 180 226 210 222 L208 232 C180 236 140 236 100 232Z', '#a88f68', .8) + softShade('M206 214 L216 214 C218 250 218 276 214 294 L206 294Z', '#b29a72', .8);
    o += '<path d="M196 200 C204 206 208 214 208 222 M130 196 C150 200 170 200 186 196" fill="none" stroke="#a88f68" stroke-width="1.8" stroke-linecap="round"/>';
    o += P('M188 292 L218 292 C232 294 244 302 242 312 L186 314 C182 306 183 298 188 292Z', '#fbf7ef', OL) +
      '<path d="M186 310 L242 309" stroke="#c9bfb1" stroke-width="3" stroke-linecap="round"/><path d="M206 296 l6 6 M212 294 l6 6" stroke="#bdb2a3" stroke-width="1.6" stroke-linecap="round"/>';
    // cuello + torso 3/4
    o += P('M108 2 L132 2 L133 44 Q120 51 107 44Z', C.skin, OL) + P('M108.5 3 L131.5 3 L132 24 Q120 31 108 24Z', C.sh, ' opacity=".85"');
    var shirt = 'M92 38 C104 30 136 30 148 38 C160 44 166 56 168 70 L172 96 C164 102 156 104 148 102 L146 92 C148 130 150 160 152 194 C134 202 104 202 88 194 C90 160 90 120 92 92 L90 102 C82 104 74 102 68 98 L74 68 C76 52 84 42 92 38Z';
    o += P(shirt, 'url(#k-shirt-ale)', OL);
    defs.push('<clipPath id="k-ale-sit-clip"><path d="' + shirt + '"/></clipPath>');
    o += '<g clip-path="url(#k-ale-sit-clip)">' + softShade('M134 50 C142 100 144 150 148 200 L160 200 C158 150 156 100 150 50Z', '#100d0e', .7) + softShade('M96 60 C100 100 98 150 96 196 L102 196 C104 150 106 100 102 58Z', '#4f474c', .35) + '</g>';
    o += '<path d="M106 34 Q124 54 140 35 Q124 47 106 34Z" fill="#3b3438" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M100 196 q8 -12 6 -30 M134 194 q-4 -10 0 -24" fill="none" stroke="#4d4549" stroke-width="1.8" stroke-linecap="round"/>';
    // brazo cercano (su derecho, con la manilla negra) → codo atrás, mano sobre el muslo
    o += P('M70 96 C68 122 74 144 84 158 C98 172 118 182 138 188 L144 170 C126 164 110 156 100 142 C94 130 92 112 92 98Z', C.skin, OL);
    o += softShade('M88 140 C100 158 118 170 136 176 L138 184 C118 178 100 168 86 152Z', C.sh, .8);
    o += P('M68 66 L74 98 C82 104 90 104 96 100 L94 74Z', 'url(#k-shirt-ale)', OL); // manga cercana
    o += '<path d="M136.5 168.5 Q136.5 177.5 131.5 184.5" fill="none" stroke="#1f1a1c" stroke-width="4.8" stroke-linecap="round"/>' +
      '<path d="M136 171 Q136.5 176.5 134 181.5" fill="none" stroke="#5a5256" stroke-width="1.2" stroke-linecap="round"/>';
    o += handRest(152, 186, 14, C);
    sym('k-ale-body-sit', '0 0 240 440', o);
  })();

  /* ---------- Mar sentada (a horcajadas, mirando a la derecha) ---------- */
  (function () {
    var C = MAR;
    var o = '';
    // brazo lejano (su izquierdo: moña negra + anillo de flor) → hacia delante
    o += P('M142 52 C154 88 162 124 168 152 L184 146 C178 116 168 82 156 50Z', C.sh, OL);
    o += '<path d="M166 146 Q175 143 183 139" fill="none" stroke="#1f1a1c" stroke-width="4.4" stroke-linecap="round"/>';
    o += handRest(182, 154, 20, C, true);
    o += '<path d="M188.4 151 l-2 5.6" stroke="#e3b23c" stroke-width="2" stroke-linecap="round"/><circle cx="187.4" cy="153.8" r="2.3" fill="#f1a7b5" stroke="#b5566b" stroke-width=".9"/>';
    // pierna: pantorrilla + bota colgando
    o += P('M190 226 L210 226 L210 262 L192 262Z', C.skin, OL);
    o += P('M188 256 L212 256 C213 270 214 284 216 292 C228 292 240 298 240 308 L186 310 C184 296 186 272 188 256Z', '#231c22', OL) +
      P('M184 306 L242 304 L242 314 C242 317 240 318 236 318 L188 318 C184 318 183 314 184 306Z', '#120d10', OL) +
      '<path d="M194 262 l12 4 M194 270 l12 -4 M194 278 l12 4" stroke="#6d6070" stroke-width="1.5" stroke-linecap="round"/>';
    // falda cubriendo el muslo
    var skirt = 'M88 150 C100 156 140 158 152 150 C162 172 178 190 204 200 C222 208 226 226 212 234 C184 242 140 244 100 238 C84 234 80 214 84 196 C86 180 86 166 88 150Z';
    o += P(skirt, 'url(#k-dress-mar)', OL);
    o += '<path d="M150 170 C170 196 196 208 214 214 M120 186 C150 206 180 220 206 228 M100 200 C110 220 120 232 130 240" fill="none" stroke="#3d333b" stroke-width="1.8" stroke-linecap="round"/>' +
      softShade('M100 226 C140 236 180 236 212 226 L212 236 C180 244 140 244 100 236Z', '#0c080b', .6);
    // cuello + corpiño 3/4
    o += P('M110 2 L130 2 L131 44 Q120 51 109 44Z', C.skin, OL) + P('M110.5 3 L129.5 3 L130 24 Q120 31 110 24Z', C.sh, ' opacity=".85"');
    var bod = 'M94 42 L105 40 C110 54 116 61 123 61 C130 60 135 53 139 40 L150 42 C154 56 156 72 153 92 C151 112 150 132 152 152 C136 160 104 160 88 152 C90 132 92 112 90 92 C88 72 90 56 94 42Z';
    o += P(bod, 'url(#k-dress-mar)', OL);
    defs.push('<clipPath id="k-mar-sit-clip"><path d="' + bod + '"/></clipPath>');
    o += '<g clip-path="url(#k-mar-sit-clip)">' + softShade('M136 50 C144 90 146 130 150 160 L162 160 C158 120 156 80 150 50Z', '#0c080b', .7) + softShade('M98 60 C102 90 100 120 98 150 L104 150 C106 120 106 90 104 60Z', '#4a3f49', .5) + '</g>';
    o += '<path d="M109 44 Q122 66 135 44" fill="none" stroke="#e3b23c" stroke-width="1.3"/><circle cx="122" cy="56" r="2" fill="#f3cf6a" stroke="#a57a1c" stroke-width=".8"/>';
    // brazo cercano (su derecho: pulsera trenzada morada) → mano sobre la falda
    o += P('M94 44 C80 46 72 60 72 80 C70 108 72 132 82 150 C96 168 116 178 136 184 L142 166 C124 160 108 152 100 140 C94 126 94 108 96 92Z', C.skin, OL);
    o += softShade('M86 136 C98 156 116 168 134 174 L136 182 C116 176 98 164 84 148Z', C.sh, .9) + softShade('M78 60 C82 52 88 50 92 52 L90 66 Z', '#eed0b8', .6);
    o += '<path d="M134.5 164.5 Q135.5 174 130 181.5" fill="none" stroke="#5c3590" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M134.5 164.5 Q135.5 174 130 181.5" fill="none" stroke="#9b72d4" stroke-width="3" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>';
    o += handRest(150, 182, 14, C, true);
    sym('k-mar-body-sit', '0 0 240 440', o);
  })();

  /* ---------- De espaldas: cabezas y cuerpos ---------- */
  (function () {
    // Alejandro: nuca y coronilla
    var A = ALE, M = MAR;
    var aleBack = ear(61, 140, 1, A) + ear(179, 140, -1, A) +
      '<path d="M108 170 L132 170 L134 200 L106 200Z" fill="' + A.skin + '"/>' +
      '<path d="M58 132 C48 84 76 40 120 39 C164 40 192 84 182 132 C180 150 172 164 160 174 C156 168 150 166 146 172 C140 166 134 166 130 176 C124 168 116 168 110 176 C106 166 100 166 94 172 C90 166 84 168 80 174 C68 164 60 150 58 132Z" fill="url(#k-hair-ale)" stroke="' + INK + '" stroke-width="' + SW + '" stroke-linejoin="round"/>' +
      '<path d="M120 70 C110 90 104 120 108 160 M120 70 C134 92 140 120 136 160 M120 70 C96 80 80 104 76 140 M120 70 C146 80 162 104 166 140" fill="none" stroke="' + A.hi + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M112 44 C116 30 128 24 140 22 C134 30 134 36 138 42Z" fill="url(#k-hair-ale)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M80 80 C88 62 100 54 114 52 C102 60 94 70 88 84Z M126 50 C140 50 152 56 160 64 C150 60 140 58 128 56Z" fill="' + A.hi2 + '" opacity=".7"/>';
    sym('k-ale-head-back', HEADVB, aleBack);
    // Mar: melena vista desde atrás (cabeza); la melena larga sigue en k-mar-hair-back
    var mb = '<path d="M112 42 C152 40 180 68 184 114 C190 158 196 206 188 260 C176 276 158 280 144 270 C130 280 110 280 96 270 C82 280 64 276 52 260 C44 206 48 158 46 112 C52 68 78 42 112 42Z" fill="url(#k-hair-mar)" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M78 140 C72 184 78 224 72 260 M120 146 C116 190 124 230 118 266 M162 140 C168 184 162 224 168 260" fill="none" stroke="' + M.hi + '" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>' +
      '<path d="M70 92 C82 66 102 54 122 52 C140 52 156 58 168 70 C150 64 136 62 120 63 C100 64 84 74 70 92Z" fill="' + M.hi2 + '" opacity=".65"/>';
    sym('k-mar-head-back', HEADVB, mb);

    // Cuerpos de espaldas (reutilizan siluetas frontales; accesorios en el lado correcto visto por detrás)
    var C = ALE, o = '';
    var armL = 'M72 82 C64 108 58 136 56 160 C54 176 54 186 56 196 L77 198 C76 186 76 176 78 162 C80 138 84 116 91 92Z';
    o += P(armL, C.skin, OL) + P(mir(armL), C.skin, OL);
    o += '<path d="M55 186 Q66 191.5 77 187" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/>'; // reloj (su izq. queda a la izquierda vista por detrás)
    o += '<path d="M163 187 Q174 191.5 185 186" fill="none" stroke="#1f1a1c" stroke-width="5.5" stroke-linecap="round"/>';
    o += '<g transform="translate(65 210) scale(-1 1)">' + P('M-10 -14 C-14 -4 -13 10 -7 16 C-2 21 6 20 9 13 C12 6 11 -6 9 -14Z', C.skin, OL) + '</g>' +
      '<g transform="translate(175 210)">' + P('M-10 -14 C-14 -4 -13 10 -7 16 C-2 21 6 20 9 13 C12 6 11 -6 9 -14Z', C.skin, OL) + '</g>';
    o += P('M79 196 L161 196 C165 258 168 330 168 402 L126 404 L122.5 258 L117.5 258 L114 404 L72 402 C72 330 75 258 79 196Z', 'url(#k-pants-ale)', OL);
    o += '<path d="M88 214 l20 0 l-2 22 l-16 0Z M132 214 l20 0 l-2 22 l-16 0Z" fill="none" stroke="#a88f68" stroke-width="1.8" stroke-linejoin="round"/>';
    var shoe = 'M73 397 L115 397 C119 404 121 416 118 425 L69 427 C58 427 56 412 65 403Z';
    o += P(shoe, '#fbf7ef', OL) + P(mir(shoe), '#fbf7ef', OL);
    o += P('M108 2 L132 2 L133 44 Q120 51 107 44Z', C.skin, OL);
    o += P('M84 38 C96 31 108 30 120 33 C132 30 144 31 156 38 C168 42 178 52 182 66 L190 100 C182 106 170 108 161 106 L158 94 C160 132 160 172 163 210 C140 219 100 219 77 210 C80 172 80 132 82 94 L79 106 C70 108 58 106 50 100 L58 66 C62 52 72 42 84 38Z', 'url(#k-shirt-ale)', OL);
    o += '<path d="M104 34 Q120 40 136 34" fill="none" stroke="#3b3438" stroke-width="4" stroke-linecap="round"/><path d="M120 60 C118 110 118 160 120 206" fill="none" stroke="#4d4549" stroke-width="1.6" opacity=".7"/>';
    sym('k-ale-body-back', '0 0 240 440', o);

    C = MAR; o = '';
    var leg = 'M99 322 L115 322 L114 372 L100 372Z';
    var boot = 'M98 362 L116 362 C117 380 118 396 119 410 L119 418 L80 418 C76 418 75 410 81 406 C88 402 95 400 97 394Z';
    var sole = 'M78 415 L121 415 L121 428 C121 431 119 432 116 432 L80 432 C76 432 74 430 74 426 C74 420 75 416 78 415Z';
    o += P(leg, C.skin, OL) + P(mir(leg), C.skin, OL);
    [boot, mir(boot)].forEach(function (b) { o += P(b, '#231c22', OL); });
    [sole, mir(sole)].forEach(function (b) { o += P(b, '#120d10', OL); });
    o += P('M110 2 L130 2 L131 44 Q120 51 109 44Z', C.skin, OL);
    o += P('M92 42 L148 42 C152 56 154 72 151 92 C149 112 146 130 147 148 C161 200 175 258 188 316 C168 330 142 334 120 334 C98 334 72 330 52 316 C65 258 79 200 93 148 C94 130 91 112 89 92 C86 72 88 56 92 42Z', 'url(#k-dress-mar)', OL);
    o += '<path d="M104 170 C100 220 92 270 84 326 M137 170 C142 220 150 270 158 326 M94 150 Q120 160 146 150" fill="none" stroke="#3d333b" stroke-width="1.8" stroke-linecap="round"/>';
    var armM = 'M93 44 C80 46 71 60 70 82 C68 112 62 140 60 164 C59 178 59 186 61 194 L81 196 C80 186 80 176 82 164 C85 140 89 118 95 92Z';
    o += P(armM, C.skin, OL) + P(mir(armM), C.skin, OL);
    o += '<path d="M59.5 184 Q70 189.5 80.5 185.5" fill="none" stroke="#1f1a1c" stroke-width="4.6" stroke-linecap="round"/>'; // moña (su izquierda)
    o += '<path d="M159.5 185.5 Q170 189.5 180.5 184" fill="none" stroke="#5c3590" stroke-width="6.4" stroke-linecap="round"/><path d="M159.5 185.5 Q170 189.5 180.5 184" fill="none" stroke="#9b72d4" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>';
    o += '<g transform="translate(69 207) scale(-1 1)">' + P('M-10 -14 C-14 -4 -13 10 -7 16 C-2 21 6 20 9 13 C12 6 11 -6 9 -14Z', C.skin, OL) + '</g>' +
      '<g transform="translate(171 207)">' + P('M-10 -14 C-14 -4 -13 10 -7 16 C-2 21 6 20 9 13 C12 6 11 -6 9 -14Z', C.skin, OL) + '</g>';
    sym('k-mar-body-back', '0 0 240 440', o);
    sym('k-ale-back-full', '0 0 240 620', '<use href="#k-ale-body-back" x="0" y="172" width="240" height="440"/><use href="#k-ale-head-back" x="0" y="0" width="240" height="280"/>');
    // De espaldas la melena va DELANTE del cuerpo
    sym('k-mar-back-full', '0 0 240 620', '<use href="#k-mar-body-back" x="0" y="172" width="240" height="440"/><use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>' +
      '<path d="M70 96 C82 68 102 56 122 54 C140 54 156 60 168 72 C150 66 136 64 120 65 C100 66 84 76 70 96Z" fill="' + M.hi2 + '" opacity=".55"/>');
  })();

  // Figuras sentadas de referencia
  sym('k-ale-sit-full', '0 0 260 520', '<use href="#k-ale-body-sit" x="0" y="172" width="240" height="440"/><use href="#k-ale-head-34" x="0" y="0" width="240" height="280"/>');
  sym('k-mar-sit-full', '0 0 260 520', '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480" transform="translate(-14 0)"/><use href="#k-mar-body-sit" x="0" y="172" width="240" height="440"/><use href="#k-mar-head-34" x="0" y="0" width="240" height="280"/>');

  /* =====================================================================
     5. MAGIA: Chispa y la Abeja Grande
     ===================================================================== */
  var seed = 1;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  // contorno peludo: elipse con bultos alternos
  function fuzz(cx, cy, rx, ry, n, amp) { // devuelve un PATH (no puntos): festón de mechoncitos de pelo
    var pts = [];
    for (var i = 0; i < n; i++) { var t = Math.PI * 2 * i / n; pts.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, t]); }
    var d = 'M' + r(pts[0][0]) + ' ' + r(pts[0][1]);
    for (i = 0; i < n; i++) {
      var p = pts[i], q = pts[(i + 1) % n], tm = (p[2] + (i === n - 1 ? p[2] + Math.PI * 2 / n - p[2] : q[2])) / 2;
      if (i === n - 1) tm = p[2] + Math.PI / n;
      var k = amp * (.7 + rnd() * .7);
      var mx = cx + Math.cos(tm) * (rx + k * 1.6) + Math.cos(tm + 1.4) * k * .6, my = cy + Math.sin(tm) * (ry + k * 1.6) + Math.sin(tm + 1.4) * k * .6;
      d += 'Q' + r(mx) + ' ' + r(my) + ' ' + r(q[0]) + ' ' + r(q[1]);
    }
    return d + 'Z';
  }
  // pelitos: trazos cortos en el borde de una elipse
  function furStrokes(cx, cy, rx, ry, n, len, color, w, op, a0, a1) {
    var d = '';
    a0 = a0 || 0; a1 = a1 == null ? Math.PI * 2 : a1;
    for (var i = 0; i < n; i++) {
      var t = a0 + (a1 - a0) * (i + rnd() * .6) / n;
      var rr = .86 + rnd() * .1;
      var x = cx + Math.cos(t) * rx * rr, y = cy + Math.sin(t) * ry * rr;
      var l = len * (.6 + rnd() * .6);
      var tx = Math.cos(t + (rnd() - .5) * .5) * l, ty = Math.sin(t + (rnd() - .5) * .5) * l;
      d += 'M' + r(x) + ' ' + r(y) + 'q' + r(tx * .5 + ty * .15) + ' ' + r(ty * .5 - tx * .15) + ' ' + r(tx) + ' ' + r(ty);
    }
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + op + '"/>';
  }
  function cuteEye(x, y, rx, ry, closed) {
    if (closed) return '<path d="M' + (x - rx) + ' ' + y + ' Q' + x + ' ' + (y + ry * .9) + ' ' + (x + rx) + ' ' + y + '" fill="none" stroke="' + EYE + '" stroke-width="' + r(Math.max(1.6, rx * .32)) + '" stroke-linecap="round"/>';
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="url(#k-eye)"/>' +
      '<ellipse cx="' + r(x + rx * .3) + '" cy="' + r(y - ry * .36) + '" rx="' + r(rx * .42) + '" ry="' + r(ry * .38) + '" fill="#fff"/>' +
      '<circle cx="' + r(x - rx * .38) + '" cy="' + r(y + ry * .42) + '" r="' + r(rx * .18) + '" fill="#fff" opacity=".9"/>';
  }

  /* ---------- Chispa (marco 120×120; centro del cuerpo (60,66)) ---------- */
  (function () {
    var halo = '<circle cx="60" cy="64" r="56" fill="url(#k-honey-glow)"/>';
    var wing = function (cx, cy, rot) {
      return '<g transform="rotate(' + rot + ' ' + cx + ' ' + (cy + 16) + ')"><path d="M' + cx + ' ' + (cy + 17) + ' C' + (cx - 14) + ' ' + (cy + 8) + ' ' + (cx - 15) + ' ' + (cy - 16) + ' ' + cx + ' ' + (cy - 19) + ' C' + (cx + 15) + ' ' + (cy - 16) + ' ' + (cx + 14) + ' ' + (cy + 8) + ' ' + cx + ' ' + (cy + 17) + 'Z" fill="url(#k-wing)" stroke="#6cbfa8" stroke-width="1.8"/>' +
        '<path d="M' + cx + ' ' + (cy + 14) + ' L' + cx + ' ' + (cy - 12) + ' M' + cx + ' ' + (cy + 2) + ' l-6 -8 M' + cx + ' ' + (cy + 2) + ' l6 -8" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>' +
        '<ellipse cx="' + (cx - 4) + '" cy="' + (cy - 8) + '" rx="3" ry="6" fill="#fff" opacity=".55" transform="rotate(-14 ' + (cx - 4) + ' ' + (cy - 8) + ')"/></g>';
    };
    var wings = wing(48, 30, -28) + wing(70, 28, 22);
    var wingsDown = wing(42, 44, -62) + wing(76, 42, 58);
    defs.push('<clipPath id="k-chispa-clip"><ellipse cx="60" cy="68" rx="27" ry="22.5"/></clipPath>');
    var body = function (sleep) {
      return '<path d="M86 70 l9 2.5 l-9 3.5Z" fill="#6b4226" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<ellipse cx="60" cy="68" rx="27" ry="22.5" fill="url(#k-honey)"/>' +
        '<g clip-path="url(#k-chispa-clip)">' +
          '<path d="M66 40 C74 52 74 84 66 96 L76 96 C84 84 84 52 76 40Z" fill="#6b4226"/>' +
          '<path d="M80 40 C87 52 87 84 80 96 L90 96 C95 84 95 52 90 40Z" fill="#6b4226"/>' +
          '<ellipse cx="54" cy="84" rx="30" ry="10" fill="#c98a1c" opacity=".45" filter="url(#k-blur2)"/>' +
          '<ellipse cx="48" cy="56" rx="13" ry="7" fill="#fff6c9" opacity=".75" filter="url(#k-blur2)"/>' +
        '</g>' +
        '<ellipse cx="60" cy="68" rx="27" ry="22.5" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<path d="M48 48 C46 40 42 35 37 33 M58 46 C59 38 62 33 66 30" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="37" cy="33" r="3.2" fill="#6b4226"/><circle cx="66" cy="30" r="3.2" fill="#6b4226"/>' +
        '<circle cx="36" cy="32" r="1" fill="#fff" opacity=".8"/><circle cx="65" cy="29" r="1" fill="#fff" opacity=".8"/>' +
        cuteEye(44, 68, 4.6, 5.6, sleep) + cuteEye(57, 68, 4.6, 5.6, sleep) +
        '<ellipse cx="39" cy="77" rx="5" ry="3" fill="url(#k-blush)"/><ellipse cx="63" cy="77" rx="5" ry="3" fill="url(#k-blush)"/>' +
        (sleep ? '<path d="M48.5 77 q2 1.6 4 0" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>'
               : '<path d="M47 76 q3.5 3.6 7 0" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>');
    };
    // Partes en el MISMO marco: se superponen con los mismos x,y,width,height
    sym('k-chispa-halo', '0 0 120 120', halo);
    sym('k-chispa-alas', '0 0 120 120', wings);
    sym('k-chispa-cuerpo', '0 0 120 120', body(false));
    sym('k-chispa', '0 0 120 120', halo + wings + body(false));
    // Versión "viva": alas con a-flap y halo con a-glow ya aplicados (envolturas sin transform)
    sym('k-chispa-viva', '0 0 120 120', '<g class="a-glow">' + halo + '</g><g class="a-flap">' + wings + '</g>' + body(false));
    sym('k-chispa-dormida', '0 0 120 120', '<g opacity=".7">' + halo + '</g>' + wingsDown + body(true));
  })();

  /* ---------- La Abeja Grande, de perfil mirando a la DERECHA (marco 640×520) ----------
     Diseño unificado ("abita"): contorno suave de cuento, ámbar dorado (#k-bee-gold),
     café cacao cálido (#k-bee-brown), ojos grandes brillantes sin rubor y antenas lisas.
     Lomo (asientos): de x≈170 a x≈350 en y≈248. Jinete trasero ~ (215,250), delantero ~ (300,246). */
  (function () {
    var BINK = '#3b2516';
    var wingPath = function (rx, ry, tx, ty, w) { // raíz (rx,ry) → punta redondeada (tx,ty)
      var dx = tx - rx, dy = ty - ry, L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L, ny = dx / L;
      var c1 = [rx + dx * .26 + nx * w, ry + dy * .26 + ny * w], c2 = [rx + dx * .96 + nx * w * .92, ry + dy * .96 + ny * w * .92];
      var c3 = [rx + dx * 1.06 - nx * w * .62, ry + dy * 1.06 - ny * w * .62], c4 = [rx + dx * .32 - nx * w * .52, ry + dy * .32 - ny * w * .52];
      var d = 'M' + rx + ' ' + ry + ' C' + r(c1[0]) + ' ' + r(c1[1]) + ' ' + r(c2[0]) + ' ' + r(c2[1]) + ' ' + tx + ' ' + ty + ' C' + r(c3[0]) + ' ' + r(c3[1]) + ' ' + r(c4[0]) + ' ' + r(c4[1]) + ' ' + rx + ' ' + ry + 'Z';
      var vein = 'M' + rx + ' ' + ry + ' Q' + r(rx + dx * .5 + nx * w * .18) + ' ' + r(ry + dy * .5 + ny * w * .18) + ' ' + r(rx + dx * .86) + ' ' + r(ry + dy * .86) +
        ' M' + r(rx + dx * .46) + ' ' + r(ry + dy * .46) + ' l' + r(nx * w * .48 + dx * .1) + ' ' + r(ny * w * .48 + dy * .1);
      return '<path d="' + d + '" fill="url(#k-wing-big)" stroke="#3b2d26" stroke-width="3.6" stroke-linejoin="round"/>' +
        '<path d="' + vein + '" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity=".52"/>' +
        '<path d="M' + r(rx + dx * .35 + nx * w * .45) + ' ' + r(ry + dy * .35 + ny * w * .45) + ' Q' + r(rx + dx * .6 + nx * w * .6) + ' ' + r(ry + dy * .6 + ny * w * .6) + ' ' + r(rx + dx * .82 + nx * w * .5) + ' ' + r(ry + dy * .82 + ny * w * .5) + '" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".38"/>';
    };
    var wingBack = wingPath(296, 168, 96, -96, 94);
    var wingFront = wingPath(332, 172, 470, -92, 86);
    var stinger = '<path d="M82 328 C64 342 54 358 56 368 C68 368 88 358 106 342 Z" fill="url(#k-bee-brown)" stroke="' + BINK + '" stroke-width="4.2" stroke-linejoin="round"/>';
    // cuerpo liso y regordete con dos franjas café cacao
    defs.push('<clipPath id="k-abeja-clip"><ellipse cx="256" cy="256" rx="198" ry="122"/></clipPath>');
    var body = '<ellipse cx="256" cy="256" rx="198" ry="122" fill="url(#k-bee-gold)"/>' +
      '<g clip-path="url(#k-abeja-clip)">' +
        '<path d="M104 120 C76 196 76 316 110 396 L168 396 C134 316 134 196 160 120 Z" fill="url(#k-bee-brown)"/>' +
        '<path d="M232 118 C202 198 202 316 236 396 L354 396 C322 316 322 198 352 118 Z" fill="url(#k-bee-brown)"/>' +
        '<ellipse cx="250" cy="362" rx="220" ry="52" fill="#4f2d14" opacity=".36" filter="url(#k-blur8)"/>' +
        '<ellipse cx="228" cy="152" rx="145" ry="26" fill="#ffe794" opacity=".32" filter="url(#k-blur8)"/>' +
      '</g>' +
      '<ellipse cx="256" cy="256" rx="198" ry="122" fill="none" stroke="' + BINK + '" stroke-width="4.6"/>';
    // 6 patitas regordetas y curvas en café cacao (abiertas arriba en trazo para fundirse limpio con la panza)
    var beeLeg = function (x, y, tx, ty, w, fill) {
      var hw = w * .5, xL = x - hw, xR = x + hw;
      var cy = y + (ty - y) * .56;
      var cxL = xL + (tx - x) * .32 - 3, cxR = xR + (tx - x) * .18 + 14;
      var openD = 'M' + r(xL) + ' ' + r(y) +
        ' Q' + r(cxL) + ' ' + r(cy) + ' ' + r(tx - 5) + ' ' + r(ty - 3) +
        ' Q' + r(tx + 1) + ' ' + r(ty + 6) + ' ' + r(tx + 7) + ' ' + r(ty - 2) +
        ' Q' + r(cxR) + ' ' + r(cy) + ' ' + r(xR) + ' ' + r(y);
      return '<path d="' + openD + 'Z" fill="' + fill + '"/>' +
        '<path d="' + openD + '" fill="none" stroke="' + BINK + '" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>';
    };
    var legsBack = beeLeg(168, 344, 132, 408, 24, '#56361c') +
      beeLeg(268, 354, 236, 414, 25, '#56361c') +
      beeLeg(366, 344, 334, 408, 25, '#56361c');
    var legsFront = beeLeg(210, 326, 174, 412, 27, 'url(#k-bee-brown)') +
      beeLeg(314, 330, 282, 415, 29, 'url(#k-bee-brown)') +
      beeLeg(422, 326, 386, 410, 29, 'url(#k-bee-brown)');
    // collar mullido dorado + carita café cacao 3/4 + ojos grandes brillantes + sonrisa dulce
    var collar = '<ellipse cx="462" cy="240" rx="116" ry="114" fill="url(#k-bee-gold)" stroke="' + BINK + '" stroke-width="4.6"/>' +
      '<ellipse cx="448" cy="148" rx="68" ry="18" fill="#ffe794" opacity=".28" filter="url(#k-blur4)"/>';
    var beeEye = function (ex, ey, rx, ry, hx, hy, hrx, hry, hrot) {
      return '<ellipse cx="' + ex + '" cy="' + ey + '" rx="' + rx + '" ry="' + ry + '" fill="#1e1510"/>' +
        '<ellipse cx="' + hx + '" cy="' + hy + '" rx="' + hrx + '" ry="' + hry + '" fill="#ffffff" transform="rotate(' + hrot + ' ' + hx + ' ' + hy + ')"/>' +
        '<circle cx="' + r(ex + rx * .32) + '" cy="' + r(ey + ry * .42) + '" r="' + r(rx * .16) + '" fill="#ffffff" opacity=".45"/>';
    };
    var face = '<ellipse cx="484" cy="242" rx="91" ry="96" fill="url(#k-bee-face)" stroke="' + BINK + '" stroke-width="4.2"/>' +
      '<ellipse cx="470" cy="176" rx="44" ry="16" fill="#a87951" opacity=".32" filter="url(#k-blur4)"/>' +
      beeEye(454, 232, 20, 28, 448, 220, 6.8, 8.5, -14) +
      beeEye(538, 228, 14.5, 25, 534, 217, 5.2, 7.4, -12) +
      '<path d="M474 282 Q504 303 530 280" fill="none" stroke="#3b2314" stroke-width="4.6" stroke-linecap="round"/>' +
      '<path d="M494 298 Q504 303 514 298" fill="none" stroke="#452816" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>';
    // antenas curvas ahusadas sin bolitas
    var antennae = '<path d="M457 146 C446 106 436 74 422 57 Q426 51 432 56 C448 76 460 108 471 146 Z" fill="#4d3c32" stroke="#2d1e15" stroke-width="3.6" stroke-linejoin="round"/>' +
      '<path d="M519 152 C538 118 558 92 584 79 Q590 80 589 87 C568 102 548 128 533 156 Z" fill="#4d3c32" stroke="#2d1e15" stroke-width="3.6" stroke-linejoin="round"/>';
    var cuerpo = stinger + legsBack + body + legsFront + collar + face + antennae;
    var T = function (x) { return '<g transform="translate(0 100)">' + x + '</g>'; };
    sym('k-abeja-ala-atras', '0 0 640 520', T(wingBack));
    sym('k-abeja-ala-frente', '0 0 640 520', T(wingFront));
    sym('k-abeja-cuerpo', '0 0 640 520', T(cuerpo));
    sym('k-abeja', '0 0 640 520', T(wingBack + wingFront + cuerpo));
  })();

  /* ---------- La Abeja Grande de frente (marco 520×520, respaldo unificado) ---------- */
  (function () {
    var BINK = '#3b2516';
    var wing = function (flip) {
      return '<g transform="' + (flip ? 'translate(520 0) scale(-1 1)' : '') + '">' +
        '<path d="M204 196 C150 90 40 -10 8 40 C-24 92 80 196 198 226Z" fill="url(#k-wing-big)" stroke="#3b2d26" stroke-width="3.6" stroke-linejoin="round"/>' +
        '<path d="M198 212 Q110 120 30 50 M130 140 l-50 -14" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".52"/>' +
        '<path d="M140 96 Q90 44 48 28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".38"/></g>';
    };
    defs.push('<clipPath id="k-abeja-front-clip"><ellipse cx="260" cy="330" rx="150" ry="120"/></clipPath>');
    var body = '<ellipse cx="260" cy="330" rx="150" ry="120" fill="url(#k-bee-gold)"/>' +
      '<g clip-path="url(#k-abeja-front-clip)"><path d="M100 380 Q260 430 420 380 L420 420 Q260 470 100 420Z" fill="url(#k-bee-brown)"/><ellipse cx="260" cy="440" rx="170" ry="40" fill="#4f2d14" opacity=".36" filter="url(#k-blur8)"/></g>' +
      '<ellipse cx="260" cy="330" rx="150" ry="120" fill="none" stroke="' + BINK + '" stroke-width="4.6"/>';
    var arms = '<path d="M170 380 C160 410 170 440 196 446 M350 380 C360 410 350 440 324 446" fill="none" stroke="' + BINK + '" stroke-width="18" stroke-linecap="round"/>' +
      '<path d="M170 380 C160 410 170 440 196 446 M350 380 C360 410 350 440 324 446" fill="none" stroke="#694426" stroke-width="11" stroke-linecap="round"/>';
    var collar = '<ellipse cx="260" cy="236" rx="122" ry="116" fill="url(#k-bee-gold)" stroke="' + BINK + '" stroke-width="4.6"/>';
    var face = '<ellipse cx="260" cy="244" rx="98" ry="98" fill="url(#k-bee-face)" stroke="' + BINK + '" stroke-width="4.2"/>' +
      '<ellipse cx="242" cy="180" rx="42" ry="16" fill="#a87951" opacity=".32" filter="url(#k-blur4)"/>' +
      '<ellipse cx="222" cy="232" rx="18" ry="26" fill="#1e1510"/><ellipse cx="216" cy="221" rx="6.4" ry="8" fill="#fff" transform="rotate(-12 216 221)"/><circle cx="228" cy="243" r="2.8" fill="#fff" opacity=".45"/>' +
      '<ellipse cx="298" cy="232" rx="18" ry="26" fill="#1e1510"/><ellipse cx="292" cy="221" rx="6.4" ry="8" fill="#fff" transform="rotate(-12 292 221)"/><circle cx="304" cy="243" r="2.8" fill="#fff" opacity=".45"/>' +
      '<path d="M234 284 Q260 305 286 284" fill="none" stroke="#3b2314" stroke-width="4.6" stroke-linecap="round"/>';
    var antennae = '<path d="M216 146 C204 102 186 72 162 56 Q167 51 173 56 C194 74 214 106 229 148 Z" fill="#4d3c32" stroke="#2d1e15" stroke-width="3.6" stroke-linejoin="round"/>' +
      '<path d="M291 148 C306 106 326 74 347 56 Q353 51 358 56 C334 72 316 102 304 146 Z" fill="#4d3c32" stroke="#2d1e15" stroke-width="3.6" stroke-linejoin="round"/>';
    sym('k-abeja-front', '0 0 520 520', '<g transform="translate(0 40)">' + wing(false) + wing(true) + body + arms + collar + face + antennae + '</g>');
  })();
  /* ---------- La pareja montada en la Abeja Grande (marco 640×520, mismo que k-abeja) ----------
     Orden: alas → cuerpo de la abeja → Mar (detrás) → Alejandro (delante). Jinetes a escala .56 (Mar en translate(162 36), Alejandro en translate(250 32)). */
  sym('k-abeja-pareja', '0 0 640 520',
    '<use href="#k-abeja-ala-atras" width="640" height="520"/><use href="#k-abeja-ala-frente" width="640" height="520"/>' +
    '<use href="#k-abeja-cuerpo" width="640" height="520"/>' +
    '<g transform="translate(162 36) scale(.56)"><use href="#k-mar-sit-full" width="260" height="520"/></g>' +
    '<g transform="translate(250 32) scale(.56)"><use href="#k-ale-sit-full" width="260" height="520"/></g>');

  /* =====================================================================
     6. NATURALEZA Y OBJETOS
     ===================================================================== */
  function rot(px, py, cx, cy, a) { var c = Math.cos(a), s = Math.sin(a); return [cx + (px - cx) * c - (py - cy) * s, cy + (px - cx) * s + (py - cy) * c]; }

  /* ---------- Girasol (marco 200×200, centro 100,100) ---------- */
  (function () {
    seed = 9;
    var petal = function (len, wid, inner) { // pétalo apuntando hacia arriba desde el centro
      return 'M0 ' + (-inner) + ' C' + (-wid) + ' ' + (-inner - len * .25) + ' ' + (-wid * .8) + ' ' + (-inner - len * .8) + ' ' + (-wid * .08) + ' ' + (-inner - len) +
        ' Q0 ' + (-inner - len - 3) + ' ' + (wid * .08) + ' ' + (-inner - len) + ' C' + (wid * .8) + ' ' + (-inner - len * .8) + ' ' + wid + ' ' + (-inner - len * .25) + ' 0 ' + (-inner) + 'Z';
    };
    var ring = function (n, len, wid, inner, off, fill, jitter) {
      var o = '';
      for (var i = 0; i < n; i++) {
        var a = off + 360 * i / n + (rnd() - .5) * jitter, l = len * (.9 + rnd() * .18);
        o += '<path transform="translate(100 100) rotate(' + r(a) + ')" d="' + petal(l, wid * (.9 + rnd() * .2), inner) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
        o += '<path transform="translate(100 100) rotate(' + r(a) + ')" d="M0 ' + (-inner - 6) + ' L0 ' + r(-inner - l * .7) + '" stroke="#fff1b0" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>';
      }
      return o;
    };
    var seeds = '';
    for (var i = 8; i < 190; i++) {
      var rr = 2.3 * Math.sqrt(i), a = i * 2.39996;
      if (rr > 32) break;
      var x = 100 + Math.cos(a) * rr, y = 100 + Math.sin(a) * rr, s = .9 + rr / 32;
      seeds += 'M' + r(x - s) + ' ' + r(y) + 'a' + r(s) + ' ' + r(s) + ' 0 1 0 ' + r(2 * s) + ' 0a' + r(s) + ' ' + r(s) + ' 0 1 0 ' + r(-2 * s) + ' 0';
    }
    var disc = '<circle cx="100" cy="100" r="36" fill="url(#k-disc)" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="' + seeds + '" fill="#2e1a0d" opacity=".55"/>' +
      '<circle cx="100" cy="100" r="13" fill="#5c5326" opacity=".7"/>' +
      '<circle cx="100" cy="100" r="33" fill="none" stroke="#c99a3a" stroke-width="3" stroke-dasharray="2 3" opacity=".7"/>' +
      '<ellipse cx="90" cy="88" rx="14" ry="8" fill="#c08b4e" opacity=".35" filter="url(#k-blur2)"/>';
    var front = ring(21, 52, 13, 26, 8, 'url(#k-petal-back)', 4) + ring(21, 50, 13, 27, 0, 'url(#k-petal)', 5) + disc;
    sym('k-girasol-front', '0 0 200 200', front);
    // 3/4 (cabeza girada a la derecha): escorzo + cáliz verde asomando por la izquierda
    var sep = '';
    for (var k = 0; k < 9; k++) { var yy = 46 + k * 13.5; sep += '<path d="M78 ' + yy + ' C66 ' + (yy - 4) + ' 56 ' + (yy + 2) + ' 50 ' + (yy + 6) + ' C58 ' + (yy + 10) + ' 68 ' + (yy + 10) + ' 80 ' + (yy + 8) + 'Z" fill="' + (k % 2 ? '#4f8a3a' : '#5f9a44') + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>'; }
    sym('k-girasol-34', '0 0 200 200', '<ellipse cx="84" cy="100" rx="26" ry="60" fill="#5c9442" stroke="' + INK + '" stroke-width="2"/>' + sep +
      '<use href="#k-girasol-front" width="200" height="200" transform="translate(112 100) rotate(-6) scale(.62 1) translate(-100 -100)"/>');
    // de espaldas: corona de pétalos + cáliz verde con brácteas
    var bracts = '';
    for (var j = 0; j < 18; j++) bracts += '<path transform="translate(100 100) rotate(' + (j * 20 + 6) + ')" d="M-7 -22 C-8 -32 -3 -44 0 -50 C3 -44 8 -32 7 -22Z" fill="' + (j % 2 ? '#4f8a3a' : '#5f9a44') + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
    sym('k-girasol-back', '0 0 200 200', ring(21, 50, 13, 26, 4, 'url(#k-petal-back)', 4) + bracts +
      '<circle cx="100" cy="100" r="30" fill="#5c9442" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<circle cx="100" cy="100" r="30" fill="url(#k-vol-green)"/>' +
      '<path d="M100 100 C104 130 102 160 100 200" fill="none" stroke="#3f7432" stroke-width="12" stroke-linecap="round"/><circle cx="100" cy="102" r="9" fill="#3f7432" stroke="' + INK + '" stroke-width="2"/>');
  })();
  rad('k-vol-green', [[0, '#9ccc6e', .6], [.6, '#5c9442', 0], [1, '#2f5a26', .5]], .4, .35, .7);

  /* ---------- Hoja de girasol (marco 120×150; peciolo abajo en 60,146) ---------- */
  sym('k-hoja-girasol', '0 0 120 150',
    '<path d="M60 146 L60 128" stroke="#4f8a3a" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M60 130 C38 124 10 104 9 72 C8 44 30 20 60 6 C90 20 112 44 111 72 C110 104 82 124 60 130Z" fill="url(#k-leaf)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M60 126 L60 16 M60 100 L30 84 M60 100 L90 84 M60 74 L28 56 M60 74 L92 56 M60 50 L40 36 M60 50 L80 36" fill="none" stroke="#c8e6a0" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
    '<path d="M64 128 C88 120 108 100 110 70 C106 96 90 116 64 128Z" fill="#2f5a26" opacity=".35"/>');

  /* ---------- Girasol entero (planta) (marco 200×600; base del tallo 100,600) ---------- */
  sym('k-girasol-planta', '0 0 200 600',
    '<path d="M100 600 C96 480 106 360 100 160" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/>' +
    '<path d="M100 600 C96 480 106 360 100 160" fill="none" stroke="#5a9a40" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M98 590 C94 480 103 360 97 170" fill="none" stroke="#9ccc6e" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>' +
    '<use href="#k-hoja-girasol" width="120" height="150" transform="translate(99 330) rotate(-62) scale(.85) translate(-60 -146)"/>' +
    '<use href="#k-hoja-girasol" width="120" height="150" transform="translate(101 440) rotate(58) scale(.9) translate(-60 -146)"/>' +
    '<use href="#k-girasol-front" width="200" height="200" x="0" y="0"/>');

  /* ---------- Pino (marco 200×360; base del tronco 100,356) ---------- */
  function pine(outline, far) {
    var o = '<path d="M90 296 L88 354 L112 354 L110 296Z" fill="' + (far ? '#7a6a62' : '#6b4226') + '"' + (outline ? OLt : '') + '/>';
    var tiers = [[10, 70, 70], [50, 130, 92], [100, 200, 122], [160, 300, 160]];
    tiers.forEach(function (t, i) {
      var top = t[0], bot = t[1], w = t[2] / 2;
      var d = 'M100 ' + top + ' C' + (100 - w * .3) + ' ' + (top + (bot - top) * .4) + ' ' + (100 - w * .7) + ' ' + (bot - 18) + ' ' + (100 - w) + ' ' + bot +
        ' Q' + (100 - w * .66) + ' ' + (bot - 8) + ' ' + (100 - w * .4) + ' ' + (bot + 4) + ' Q' + (100 - w * .12) + ' ' + (bot - 6) + ' 100 ' + (bot + 6) +
        ' Q' + (100 + w * .12) + ' ' + (bot - 6) + ' ' + (100 + w * .4) + ' ' + (bot + 4) + ' Q' + (100 + w * .66) + ' ' + (bot - 8) + ' ' + (100 + w) + ' ' + bot +
        ' C' + (100 + w * .7) + ' ' + (bot - 18) + ' ' + (100 + w * .3) + ' ' + (top + (bot - top) * .4) + ' 100 ' + top + 'Z';
      o += '<path d="' + d + '" fill="' + (far ? '#7fa58a' : 'url(#k-pine)') + '"' + (outline ? OLt : '') + '/>';
      if (!far) o += '<path d="M100 ' + (top + 8) + ' C' + (100 - w * .25) + ' ' + (top + (bot - top) * .45) + ' ' + (100 - w * .55) + ' ' + (bot - 14) + ' ' + (100 - w * .82) + ' ' + (bot - 4) + '" fill="none" stroke="#7fb36a" stroke-width="' + (6 + i * 2) + '" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M' + (100 + w * .2) + ' ' + (top + (bot - top) * .55) + ' Q' + (100 + w * .5) + ' ' + (bot - 6) + ' ' + (100 + w * .9) + ' ' + (bot - 2) + '" fill="none" stroke="#1e3d22" stroke-width="' + (8 + i * 3) + '" stroke-linecap="round" opacity=".35"/>';
      else o += '<path d="M' + (100 + w * .1) + ' ' + (top + (bot - top) * .5) + ' Q' + (100 + w * .5) + ' ' + (bot - 6) + ' ' + (100 + w * .9) + ' ' + (bot - 2) + '" fill="none" stroke="#5f8670" stroke-width="' + (8 + i * 3) + '" stroke-linecap="round" opacity=".5"/>';
    });
    return o;
  }
  sym('k-pino', '0 0 200 360', pine(true, false));
  sym('k-pino-lejano', '0 0 200 360', pine(false, true));

  /* ---------- Nubes pintadas (sin contorno) ---------- */
  function cloud(id, vb, circles, grad, shade) {
    var u = circles.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join('');
    var base = circles[0][1];
    defs.push('<clipPath id="' + id + '-c">' + u + '</clipPath>');
    sym(id, vb, '<g fill="' + shade + '">' + u + '</g>' +
      '<g clip-path="url(#' + id + '-c)"><g fill="url(#' + grad + ')" transform="translate(-6 -9)">' + u + '</g>' +
      '<g fill="#fff" opacity=".55" filter="url(#k-blur4)" transform="translate(-14 -18) ">' + circles.slice(0, 3).map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] * .6 + '"/>'; }).join('') + '</g></g>');
  }
  cloud('k-nube-1', '0 0 320 170', [[80, 110, 46], [130, 78, 58], [196, 80, 52], [250, 112, 42], [160, 118, 50], [110, 128, 36], [215, 130, 34]], 'k-cloud', '#d8d3ea');
  cloud('k-nube-2', '0 0 260 120', [[60, 80, 34], [102, 56, 42], [152, 60, 36], [196, 84, 28], [128, 88, 32]], 'k-cloud', '#d8d3ea');
  cloud('k-nube-3', '0 0 420 200', [[70, 140, 46], [124, 104, 62], [196, 76, 76], [276, 96, 64], [340, 136, 46], [200, 146, 54], [130, 152, 40], [280, 154, 40]], 'k-cloud', '#d8d3ea');
  cloud('k-nube-atardecer', '0 0 320 170', [[80, 110, 46], [130, 78, 58], [196, 80, 52], [250, 112, 42], [160, 118, 50], [110, 128, 36], [215, 130, 34]], 'k-cloud-dusk', '#b98cb0');
  cloud('k-nube-noche', '0 0 260 120', [[60, 80, 34], [102, 56, 42], [152, 60, 36], [196, 84, 28], [128, 88, 32]], 'k-cloud-night', '#2e2a52');

  /* ---------- Cielo nocturno: estrella, destello, luna, luciérnaga ---------- */
  sym('k-estrella', '0 0 100 100', '<circle cx="50" cy="52" r="40" fill="url(#k-sun-halo)" opacity=".7"/>' +
    '<path d="' + (function () { var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 11 : 24; p.push([50 + Math.cos(a) * rr, 52 + Math.sin(a) * rr]); } return smooth(p, true, .35); })() + '" fill="#fff3c4" stroke="#e6c560" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="45" cy="47" r="3.5" fill="#fff" opacity=".9"/>');
  sym('k-destello', '0 0 60 60', '<circle cx="30" cy="30" r="20" fill="url(#k-sun-halo)" opacity=".6"/><path d="M30 6 Q33 27 54 30 Q33 33 30 54 Q27 33 6 30 Q27 27 30 6Z" fill="#fffbe6"/>');
  sym('k-luna', '0 0 200 200', '<circle cx="100" cy="100" r="96" fill="url(#k-moon-halo)"/>' +
    '<path d="M126 40 A62 62 0 1 0 150 150 A50 50 0 1 1 126 40Z" fill="#fff3c4" stroke="#e2cf8e" stroke-width="2"/>' +
    '<circle cx="84" cy="120" r="7" fill="#efe0a8" opacity=".8"/><circle cx="100" cy="146" r="4" fill="#efe0a8" opacity=".8"/><circle cx="74" cy="92" r="4.5" fill="#efe0a8" opacity=".8"/>');
  sym('k-luciernaga', '0 0 60 60', '<circle cx="30" cy="32" r="28" fill="url(#k-firefly-glow)"/>' +
    '<ellipse cx="24" cy="24" rx="5" ry="8" fill="#e9fbf5" opacity=".7" transform="rotate(-30 24 24)"/><ellipse cx="34" cy="23" rx="5" ry="8" fill="#e9fbf5" opacity=".7" transform="rotate(30 34 23)"/>' +
    '<ellipse cx="30" cy="35" rx="6" ry="7.5" fill="#f4ff9a" stroke="#c9d84a" stroke-width="1"/><circle cx="30" cy="26" r="4.6" fill="#4a3426"/><circle cx="31.4" cy="25" r="1.2" fill="#fff"/>');

  /* ---------- Murciélagos tiernos ---------- */
  (function () {
    var head = function (cx, cy) {
      return '<path d="M' + (cx - 22) + ' ' + (cy - 6) + ' L' + (cx - 26) + ' ' + (cy - 34) + ' L' + (cx - 8) + ' ' + (cy - 20) + 'Z M' + (cx + 22) + ' ' + (cy - 6) + ' L' + (cx + 26) + ' ' + (cy - 34) + ' L' + (cx + 8) + ' ' + (cy - 20) + 'Z" fill="#5a4a7e" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M' + (cx - 21) + ' ' + (cy - 12) + ' L' + (cx - 23) + ' ' + (cy - 27) + ' L' + (cx - 13) + ' ' + (cy - 19) + 'Z M' + (cx + 21) + ' ' + (cy - 12) + ' L' + (cx + 23) + ' ' + (cy - 27) + ' L' + (cx + 13) + ' ' + (cy - 19) + 'Z" fill="#c99ab8"/>' +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="26" ry="23" fill="url(#k-bat)" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<ellipse cx="' + (cx - 8) + '" cy="' + (cy - 10) + '" rx="10" ry="5" fill="#8a7bc4" opacity=".5" filter="url(#k-blur2)"/>' +
        cuteEye(cx - 10, cy + 1, 5.4, 6.6) + cuteEye(cx + 10, cy + 1, 5.4, 6.6) +
        '<ellipse cx="' + (cx - 17) + '" cy="' + (cy + 11) + '" rx="5.5" ry="3" fill="url(#k-blush)"/><ellipse cx="' + (cx + 17) + '" cy="' + (cy + 11) + '" rx="5.5" ry="3" fill="url(#k-blush)"/>' +
        '<path d="M' + (cx - 5) + ' ' + (cy + 11) + ' q5 4 10 0" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M' + (cx - 3) + ' ' + (cy + 12.5) + ' l1.2 3 l1.2 -2.4 M' + (cx + .6) + ' ' + (cy + 12.6) + ' l1.2 3 l1.2 -2.6" fill="#fff" stroke="#fff" stroke-width=".8"/>';
    };
    var wing = 'M88 62 C70 40 40 28 8 36 C16 46 18 56 14 66 C24 62 34 64 38 74 C46 68 56 70 60 80 C68 72 80 72 88 76Z';
    sym('k-murcielago', '0 0 200 130',
      '<path d="' + wing + '" fill="url(#k-bat)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="' + wing.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, function (m, x, y) { return (200 - x) + ' ' + y; }) + '" fill="url(#k-bat)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M84 64 L16 40 M80 68 L40 72 M80 70 L60 80 M116 64 L184 40 M120 68 L160 72 M120 70 L140 80" stroke="#8a7bc4" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="88" rx="16" ry="14" fill="#4a3d6a" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M94 100 l-2 6 M106 100 l2 6" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
      head(100, 62));
    sym('k-murcielago-plegado', '0 0 100 140',
      '<path d="M50 36 C22 40 16 70 20 100 C24 120 36 132 50 134 C64 132 76 120 80 100 C84 70 78 40 50 36Z" fill="url(#k-bat)" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M50 60 C40 76 36 100 40 124 M50 60 C60 76 64 100 60 124" fill="none" stroke="#2c2244" stroke-width="2" opacity=".6"/>' +
      '<path d="M30 70 C34 90 34 110 38 126 M70 70 C66 90 66 110 62 126" fill="none" stroke="#8a7bc4" stroke-width="1.6" opacity=".5"/>' +
      '<path d="M42 134 l-2 5 M58 134 l2 5" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
      head(50, 44));
  })();

  /* ---------- Flores silvestres (marco 80×160; base 40,160) ---------- */
  function wildflower(id, petalC, petalD, center) {
    var p = '';
    for (var i = 0; i < 5; i++) p += '<ellipse cx="40" cy="22" rx="9" ry="14" transform="rotate(' + (i * 72) + ' 40 40)" fill="' + petalC + '" stroke="' + INK + '" stroke-width="1.6"/>';
    sym(id, '0 0 80 160', '<path d="M40 160 C38 120 44 90 40 46" fill="none" stroke="#4f8a3a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M41 118 C52 108 62 108 68 98 C58 98 46 104 41 118Z" fill="#6aa452" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<path d="M40 132 C28 124 18 124 12 114 C22 114 34 118 40 132Z" fill="#6aa452" stroke="' + INK + '" stroke-width="1.4"/>' +
      p + '<circle cx="40" cy="40" r="9" fill="' + center + '" stroke="' + INK + '" stroke-width="1.6"/><circle cx="37" cy="37" r="2.6" fill="#fff6c9" opacity=".8"/>' +
      '<g fill="' + petalD + '" opacity=".55">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="40" cy="28" rx="3.5" ry="6" transform="rotate(' + a + ' 40 40)"/>'; }).join('') + '</g>');
  }
  wildflower('k-flor-lila', '#b79be0', '#8a6cc4', '#f5c64a');
  wildflower('k-flor-blanca', '#fbf6ee', '#d8cfe6', '#f5b841');

  /* ---------- Mata de pasto (marco 120×60; base y=60) ---------- */
  sym('k-pasto', '0 0 120 60', '<path d="M10 60 Q14 30 6 8 Q22 30 26 60 M24 60 Q32 22 40 2 Q38 30 40 60 M38 60 Q50 30 64 12 Q54 36 54 60 M52 60 Q62 34 84 20 Q70 40 70 60 M68 60 Q80 40 104 30 Q86 46 86 60 M84 60 Q96 44 114 40 Q100 50 100 60Z" fill="#7bb661" stroke="#4f8a3a" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<path d="M16 54 Q16 34 10 16 M44 54 Q42 30 40 10 M58 54 Q60 34 64 18" stroke="#a9d17a" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>');

  /* ---------- Cactus (marco 160×240; base 80,236) ---------- */
  sym('k-cactus', '0 0 160 240',
    '<path d="M50 120 C30 120 22 108 22 90 L22 70 C22 60 36 60 36 70 L36 92 C36 100 42 104 52 104Z" fill="url(#k-g-cactus)" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M110 140 C130 140 138 128 138 110 L138 80 C138 70 124 70 124 80 L124 112 C124 120 118 124 108 124Z" fill="url(#k-g-cactus)" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M54 236 L54 56 C54 30 106 30 106 56 L106 236Z" fill="url(#k-g-cactus)" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
    '<path d="M68 230 L68 48 M80 232 L80 40 M92 230 L92 48" stroke="#3e7448" stroke-width="2" opacity=".6"/>' +
    '<path d="M62 60 C62 120 60 180 62 230" stroke="#b6dc9c" stroke-width="5" opacity=".5" stroke-linecap="round"/>' +
    '<g stroke="#fff6d8" stroke-width="1.4" stroke-linecap="round">' + (function () { var d = ''; seed = 5; for (var i = 0; i < 26; i++) { var x = 58 + rnd() * 44, y = 50 + rnd() * 170; d += '<path d="M' + r(x) + ' ' + r(y) + ' l-3 -2 M' + r(x) + ' ' + r(y) + ' l3 -2"/>'; } return d; })() + '</g>' +
    '<circle cx="80" cy="34" r="9" fill="#f08aa8" stroke="' + INK + '" stroke-width="1.8"/><circle cx="72" cy="30" r="6" fill="#f6a8c0" stroke="' + INK + '" stroke-width="1.4"/><circle cx="88" cy="30" r="6" fill="#f6a8c0" stroke="' + INK + '" stroke-width="1.4"/><circle cx="80" cy="32" r="3" fill="#f5c64a"/>' +
    '<path d="M20 238 Q80 222 140 238Z" fill="#e9c891"/>');

  /* ---------- Mar: ola, espuma, caracola ---------- */
  sym('k-ola', '0 0 400 160',
    '<path d="M0 160 L0 110 C40 100 80 70 140 52 C200 34 260 40 290 64 C310 80 306 104 288 106 C276 107 270 96 278 88 C250 84 230 110 260 128 C300 150 360 120 400 110 L400 160Z" fill="url(#k-sea)" stroke="#0b6f8a" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M140 52 C200 34 260 40 290 64 C310 80 306 104 288 106 C276 107 270 96 278 88 C266 70 230 60 190 64 C160 66 140 60 140 52Z" fill="#f4fbfb"/>' +
    '<path d="M150 56 q10 -6 20 0 q10 -8 20 -2 q12 -6 22 0 q12 -4 22 2 q10 0 18 8" fill="none" stroke="#c6f1f0" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M40 128 C100 110 160 100 220 112 M30 146 C90 134 160 128 240 138" fill="none" stroke="#c6f1f0" stroke-width="3" stroke-linecap="round" opacity=".6"/>' +
    '<circle cx="300" cy="58" r="4" fill="#fff"/><circle cx="312" cy="70" r="3" fill="#fff"/><circle cx="296" cy="44" r="2.4" fill="#fff"/>');
  sym('k-espuma', '0 0 400 40', '<path d="M0 22 Q20 8 40 20 Q60 6 80 20 Q100 8 120 20 Q140 4 160 20 Q180 8 200 20 Q220 6 240 20 Q260 8 280 20 Q300 4 320 20 Q340 8 360 20 Q380 6 400 20 L400 30 Q300 40 200 32 Q100 40 0 30Z" fill="#f4fbfb" opacity=".95"/>' +
    '<g fill="none" stroke="#ffffff" stroke-width="2" opacity=".8"><circle cx="30" cy="30" r="3"/><circle cx="110" cy="32" r="2.4"/><circle cx="190" cy="30" r="3.4"/><circle cx="270" cy="33" r="2.4"/><circle cx="350" cy="30" r="3"/></g>');
  sym('k-caracola', '0 0 160 140',
    '<path d="M28 112 C16 84 34 52 64 38 L118 10 C124 7 130 12 127 18 L106 62 C98 92 76 120 44 124 C36 125 31 120 28 112Z" fill="url(#k-shell)" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M64 38 q6 -8 12 -4 M80 30 q6 -8 12 -4 M96 22 q5 -7 11 -4 M108 16 q4 -6 9 -3" fill="#fde3d4" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M56 46 C72 56 98 50 114 36 M44 64 C64 78 94 72 108 58 M36 86 C58 100 86 96 100 80 M100 28 C108 30 116 26 122 20" fill="none" stroke="#d4806a" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M28 112 C22 92 36 78 54 82 C70 86 72 108 58 119 C48 126 33 122 28 112Z" fill="#f9cfc4" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M36 108 C34 96 42 90 52 92 C60 94 62 106 54 112 C48 116 39 115 36 108Z" fill="#e98f86" opacity=".8"/>' +
    '<path d="M40 60 C52 48 70 40 92 32" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>');

  /* ---------- Calabaza (marco 160×140; base 80,136) ---------- */
  sym('k-calabaza', '0 0 160 140',
    '<path d="M80 30 C60 26 40 30 30 46 C16 66 18 104 36 120 C50 134 68 132 80 128 C92 132 110 134 124 120 C142 104 144 66 130 46 C120 30 100 26 80 30Z" fill="url(#k-pumpkin)" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
    '<path d="M80 32 C70 60 70 100 80 128 M80 32 C90 60 90 100 80 128 M56 34 C42 60 44 104 58 128 M104 34 C118 60 116 104 102 128" fill="none" stroke="#b8561c" stroke-width="2.2" opacity=".8"/>' +
    '<path d="M44 56 C40 70 40 90 46 104" fill="none" stroke="#ffd08a" stroke-width="5" stroke-linecap="round" opacity=".6"/>' +
    '<path d="M76 32 C74 20 78 10 88 6 C90 12 86 20 86 32Z" fill="#6a8a3a" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<path d="M88 14 C100 8 110 14 108 22" fill="none" stroke="#6a8a3a" stroke-width="2.4" stroke-linecap="round"/>');

  /* ---------- Farolito de papel (marco 80×110) — los "holas" ---------- */
  sym('k-farolito', '0 0 80 110', '<circle cx="40" cy="58" r="40" fill="url(#k-lamp)"/>' +
    '<path d="M28 24 L52 24 L52 30 L28 30Z" fill="#8c5a3c" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M24 30 C10 44 10 74 24 88 L56 88 C70 74 70 44 56 30Z" fill="#ffd98a" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M40 30 L40 88 M30 31 C24 50 24 70 30 87 M50 31 C56 50 56 70 50 87" fill="none" stroke="#e8a830" stroke-width="1.6"/>' +
    '<ellipse cx="40" cy="60" rx="12" ry="18" fill="#fff6d8" opacity=".75" filter="url(#k-blur4)"/>' +
    '<path d="M28 88 L52 88 L52 94 L28 94Z" fill="#8c5a3c" stroke="' + INK + '" stroke-width="1.6"/><path d="M40 94 L40 106" stroke="#d97b43" stroke-width="2"/>');

  window.KIT = {
    defs: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>' + defs.join('') + '</defs></svg>',
    ids: ids
  };
})();
