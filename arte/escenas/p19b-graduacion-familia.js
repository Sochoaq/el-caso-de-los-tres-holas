// arte/escenas/p19b-graduacion-familia.js — Págs. 39–40 · Acto III (Caso n.º 16 · Halloween en familia)
// Tema: Octubre de 2026 — Halloween en familia con los disfraces reales de las fotos (abuelo de bombín, saco, chaleco y corbatín;
// abuela con cárdigan rosa y flor en el moño; Mar de Miel con vestido celeste de capelina y Polaroid en mano; Alejandro de rojo)
// junto al tío de Manizales, papás, las mujeres M, Luciana angelito y Juanfe mago bajo un atardecer dorado.
(function () {
  'use strict';
  var KA = window.KIT_ARM;

  function polaroid(rot, accent) {
    return '<g transform="rotate(' + rot + ')">' +
      '<rect x="-12" y="-14" width="24" height="28" rx="2.4" fill="#fffdf7" stroke="#5b3a2a" stroke-width="1.6"/>' +
      '<rect x="-9" y="-11" width="18" height="16" rx="1.2" fill="#fce8c8" stroke="#d8b989" stroke-width=".9"/>' +
      '<circle cx="-2.5" cy="-3" r="3.4" fill="' + accent + '"/>' +
      '<circle cx="3.2" cy="-3.5" r="3.2" fill="#d94238"/>' +
      '<path d="M-8 3 Q0 -1 8 3 L8 5 L-8 5Z" fill="#f5b841" opacity=".7"/>' +
      '<line x1="-6" y1="9.5" x2="6" y2="9.5" stroke="#c89f6b" stroke-width="1.4" stroke-linecap="round"/>' +
      '</g>';
  }

  var aleBackArm = '<g transform="translate(1446 198) scale(0.76)">' +
    KA.arm({
      who: 'ale',
      sh: [78, 236],
      el: [26, 274],
      wr: [-22, 278],
      pose: 'open',
      thumb: 1,
      noHand: true,
      sleeve: true,
      sleeveFill: '#d9403c',
      shadeSide: 1
    }) +
    '</g>';

  var aleHero = '<g transform="translate(1446 198) scale(0.76)">' +
    // Piernas oscuras con pliegues de rodilla y tenis aterrizados en y_local=596
    '<path d="M84 360 L156 360 C158 430 160 508 160 578 L124 580 L120 428 L116 428 L112 580 L78 578 C78 508 80 430 84 360Z" fill="#25232b" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>' +
    '<path d="M96 470 Q100 476 104 470 M136 470 Q140 476 144 470 M118 378 L118 416" fill="none" stroke="#45404e" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M74 574 L114 574 L116 596 L64 596 C58 588 62 578 74 574Z" fill="#242026" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M126 574 L166 574 C178 578 182 588 176 596 L124 596 Z" fill="#242026" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>' +
    '<line x1="65" y1="592" x2="115" y2="592" stroke="#f5f2ec" stroke-width="3.8" stroke-linecap="round"/>' +
    '<line x1="125" y1="592" x2="175" y2="592" stroke="#f5f2ec" stroke-width="3.8" stroke-linecap="round"/>' +
    // Cuello y camiseta roja cálida
    '<path d="M108 174 L132 174 L133 216 Q120 223 107 216Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M84 210 C96 203 108 202 120 205 C132 202 144 203 156 210 C168 216 174 228 172 246 C168 292 164 336 164 374 C140 383 100 383 76 374 C76 336 72 292 68 246 C66 228 72 216 84 210Z" fill="url(#s19b-red-shirt)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>' +
    '<path d="M102 206 Q120 228 138 206 Q120 218 102 206Z" fill="#9c231c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<path d="M148 250 C152 292 152 332 156 372" fill="none" stroke="#8f1e18" stroke-width="10" stroke-linecap="round" opacity=".32"/>' +
    // Tira de morral café con peluche café de su disfraz vikingo sobre el hombro izquierdo (fotos reales de Halloween)
    '<path d="M144 205 C154 242 158 296 156 375 C160 375 164 374 166 372 C169 300 165 242 155 208Z" fill="#9e744a" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M150 250 L162 252 M152 300 L164 302" stroke="#6c4b2b" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M138 202 C152 214 168 232 172 260 C176 286 168 312 162 324 C150 308 144 268 136 226 Z" fill="#6b4b32" stroke="#422c1b" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<path d="M144 220 Q158 228 164 246 M148 256 Q162 266 166 284 M152 288 Q162 296 162 312" fill="none" stroke="#966c49" stroke-width="2.1" stroke-linecap="round"/>' +
    // Brazo izquierdo alzado celebrando (reloj plateado) con KIT_ARM
    KA.arm({
      who: 'ale',
      sh: [166, 236],
      el: [208, 198],
      wr: [226, 140],
      pose: 'open',
      thumb: -1,
      handAng: -14,
      sleeve: true,
      sleeveFill: '#d9403c',
      acc: 'reloj',
      shadeSide: -1
    }) +
    // Cabeza feliz mirando suavemente al frente/izquierda hacia Mar
    '<g transform="rotate(-5 120 192)"><use href="#k-ale-head-front-feliz" width="240" height="280"/>' +
    '<ellipse cx="86" cy="156" rx="15" ry="8.5" fill="url(#k-blush)" opacity=".7"/>' +
    '<ellipse cx="154" cy="156" rx="15" ry="8.5" fill="url(#k-blush)" opacity=".7"/></g>' +
    '</g>';

  var marHairBack = '<g transform="translate(1355 204) scale(0.75)">' +
    '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>' +
    '</g>';

  var marHero = '<g transform="translate(1355 204) scale(0.75)">' +
    // Piernas y tenis blancos suaves aterrizados en y_local=592 (mismo plano que Alejandro)
    '<path d="M98 482 L116 482 L114 566 L100 566Z M124 482 L142 482 L140 566 L126 566Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3"/>' +
    '<path d="M96 562 L117 562 L119 592 L80 592 C73 592 73 580 82 574 Z" fill="#fbf8f2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>' +
    '<path d="M123 562 L144 562 L158 574 C167 580 167 592 160 592 L121 592 Z" fill="#fbf8f2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>' +
    '<path d="M77 586 Q98 590 118 586 M122 586 Q142 590 163 586" fill="none" stroke="#cfc6b8" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M84 576 L92 585 M91 575 L99 585 M156 576 L148 585 M149 575 L141 585" fill="none" stroke="#262026" stroke-width="2.6" stroke-linecap="round"/>' +
    // Cuello
    '<path d="M110 174 L130 174 L131 216 Q120 223 109 216Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3"/>' +
    // Vestido azul cielo con capelina y cuello Peter Pan con botones (SIN toga ni birrete)
    '<path d="M88 212 C100 204 140 204 152 212 C162 222 158 264 150 304 C172 368 188 432 194 486 C162 500 78 500 46 486 C52 432 68 368 90 304 C82 264 78 222 88 212Z" fill="url(#s19b-sky-dress)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>' +
    '<path d="M84 210 C68 224 58 256 54 282 Q120 296 186 282 C182 256 172 224 156 210 C142 204 98 204 84 210Z" fill="#a8d8f7" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>' +
    '<path d="M104 206 L120 225 L94 233 C92 222 96 210 104 206Z M136 206 L120 225 L146 233 C148 222 144 210 136 206Z" fill="#8bc7ef" stroke="#5b3a2a" stroke-width="2.3" stroke-linejoin="round"/>' +
    '<circle cx="120" cy="240" r="3.4" fill="#64a4cf" stroke="#5b3a2a" stroke-width="1.4"/>' +
    '<circle cx="120" cy="257" r="3.4" fill="#64a4cf" stroke="#5b3a2a" stroke-width="1.4"/>' +
    '<path d="M89 304 Q120 315 151 304" fill="none" stroke="#5493bc" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M100 326 C92 384 82 438 74 490 M120 328 L120 494 M140 326 C148 384 158 438 166 490" fill="none" stroke="#64a4cf" stroke-width="2.1" stroke-linecap="round" opacity=".82"/>' +
    '<path d="M150 222 C154 252 150 280 144 300" fill="none" stroke="#c8ebff" stroke-width="3" stroke-linecap="round" opacity=".65"/>' +
    // Brazo derecho de Mar alzando alegremente su mano abierta saludando (limpio, sin objetos encima)
    KA.arm({
      who: 'mar',
      sh: [76, 232],
      el: [30, 178],
      wr: [22, 108],
      pose: 'open',
      thumb: 1,
      handAng: -12,
      sleeve: true,
      sleeveFill: '#87c7f0',
      acc: 'pulsera',
      shadeSide: 1
    }) +
    '<g class="a-twinkle" style="animation-delay:-.3s"><use href="#k-destello" x="-22" y="42" width="24" height="24" opacity=".92"/></g>' +
    '<g class="a-twinkle" style="animation-delay:-1.2s"><use href="#k-estrella" x="62" y="34" width="20" height="20" opacity=".88"/></g>' +
    // Cabeza 3/4 risa mirando cálidamente hacia Alejandro (cabello suelto con clip discreto, SIN birrete)
    '<g transform="rotate(4 120 192)"><use href="#k-mar-head-34-risa" width="240" height="280"/>' +
      '<ellipse cx="118" cy="54" rx="11" ry="4.2" fill="#4f82b5" stroke="#5b3a2a" stroke-width="1.8" transform="rotate(-8 118 54)"/>' +
    '</g>' +
    // Brazo izquierdo de Mar rodeando con cariño la cintura/costado de Alejandro (moña negra + anillo floral + manga celeste)
    KA.arm({
      who: 'mar',
      sh: [164, 232],
      el: [198, 280],
      wr: [242, 268],
      pose: 'open',
      thumb: -1,
      handAng: -10,
      sleeve: true,
      sleeveFill: '#87c7f0',
      acc: 'mona',
      ring: true,
      shadeSide: -1
    }) +
    '</g>';

  var svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <!-- Atardecer dorado-durazno luminoso en todo el pliego (tonos claros para tinta #3b2820) -->
  <linearGradient id="s19b-sky" x1="0" y1="0" x2=".95" y2=".95">
    <stop offset="0" stop-color="#fff5db"/>
    <stop offset=".32" stop-color="#ffe2b3"/>
    <stop offset=".65" stop-color="#ffc98c"/>
    <stop offset="1" stop-color="#f5aa6e"/>
  </linearGradient>
  <radialGradient id="s19b-sunset-orb" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fffef5" stop-opacity=".95"/>
    <stop offset=".35" stop-color="#ffeaa8" stop-opacity=".68"/>
    <stop offset=".72" stop-color="#ffc178" stop-opacity=".22"/>
    <stop offset="1" stop-color="#ffc178" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s19b-hill-far" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f7c88d"/>
    <stop offset="1" stop-color="#e5aa72"/>
  </linearGradient>
  <linearGradient id="s19b-meadow" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f6cf8a"/>
    <stop offset=".45" stop-color="#f4c87b"/>
    <stop offset=".78" stop-color="#fae0a8"/>
    <stop offset="1" stop-color="#f7d288"/>
  </linearGradient>
  <radialGradient id="s19b-r-glow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff0c8" stop-opacity=".75"/>
    <stop offset=".6" stop-color="#fbe4ae" stop-opacity=".35"/>
    <stop offset="1" stop-color="#f7d288" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s19b-const-halo" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff8d6" stop-opacity=".85"/>
    <stop offset=".5" stop-color="#ffd97d" stop-opacity=".28"/>
    <stop offset="1" stop-color="#ffd97d" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s19b-sky-dress" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#c3e7fb"/>
    <stop offset=".48" stop-color="#87c7f0"/>
    <stop offset="1" stop-color="#64aad4"/>
  </linearGradient>
  <linearGradient id="s19b-red-shirt" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ee5c4e"/>
    <stop offset=".55" stop-color="#d9403c"/>
    <stop offset="1" stop-color="#a8261e"/>
  </linearGradient>
  <linearGradient id="s19b-cardigan" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fdc4d8"/>
    <stop offset="1" stop-color="#ec92b3"/>
  </linearGradient>
  <linearGradient id="s19b-coat" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#3c3540"/>
    <stop offset=".5" stop-color="#2a242e"/>
    <stop offset="1" stop-color="#1d1820"/>
  </linearGradient>
  <linearGradient id="s19b-tulle" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset=".65" stop-color="#f8f2ea"/>
    <stop offset="1" stop-color="#e5dcd2"/>
  </linearGradient>
  <linearGradient id="s19b-diploma" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fffcf0"/>
    <stop offset=".6" stop-color="#ffe79e"/>
    <stop offset="1" stop-color="#f5c24b"/>
  </linearGradient>

  <g id="s19b-eye">
    <ellipse rx="5.8" ry="6.8" fill="#fffdf8"/>
    <ellipse cy=".4" rx="4.2" ry="5.1" fill="#2b1d16"/>
    <circle cx="1.8" cy="-1.9" r="1.7" fill="#ffffff"/>
    <circle cx="-1.5" cy="1.9" r=".8" fill="#ffffff" opacity=".88"/>
    <path d="M-6.2 -1.6 C-4.8 -7.4 4.8 -7.4 6.2 -1.6" fill="none" stroke="#3b2820" stroke-width="2" stroke-linecap="round"/>
  </g>
</defs>

<!-- 1. FONDO DE ATARDECER DORADO-DURAZNO LUMINOSO -->
<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s19b-sky)"/>
<circle cx="1010" cy="310" r="390" fill="url(#s19b-sunset-orb)"/>

<g filter="url(#k-soft)">
  <path d="M-30 630 C280 572 640 595 980 614 C1320 632 1680 568 2030 594 L2030 1030 L-30 1030Z" fill="url(#s19b-hill-far)" opacity=".6"/>
</g>

<!-- 2. PRADERA CONTINUA CON MATAS SUAVES (respetando L y R) -->
<g filter="url(#k-gouache-lite)">
  <path d="M-30 735 C340 718 720 726 1020 698 C1280 672 1530 618 2030 628 L2030 1030 L-30 1030Z" fill="url(#s19b-meadow)"/>
</g>
<ellipse cx="1660" cy="795" rx="360" ry="155" fill="url(#s19b-r-glow)" filter="url(#k-soft)"/>

<!-- Pastitos sutiles y florecitas en la pradera -->
<g opacity=".45">
  <use href="#k-pasto" x="128" y="810" width="84" height="42"/>
  <use href="#k-pasto" x="458" y="878" width="90" height="45"/>
  <use href="#k-pasto" x="850" y="790" width="86" height="43"/>
  <use href="#k-pasto" x="1125" y="740" width="84" height="42"/>
  <use href="#k-pasto" x="1310" y="644" width="76" height="38"/>
</g>
<g opacity=".82">
  <use href="#k-flor-lila" x="150" y="846" width="34" height="68"/>
  <use href="#k-flor-blanca" x="498" y="886" width="32" height="64"/>
  <use href="#k-flor-lila" x="875" y="846" width="34" height="68"/>
  <use href="#k-flor-blanca" x="1264" y="698" width="32" height="64"/>
</g>

<!-- Nubes pastel de atardecer fuera de L y R -->
<g class="a-drift" style="animation-delay:-5s"><use href="#k-nube-atardecer" x="680" y="92" width="260" height="138" opacity=".62"/></g>
<g class="a-drift" style="animation-delay:-22s"><use href="#k-nube-atardecer" x="1665" y="72" width="265" height="140" opacity=".58"/></g>

<!-- Girasoles suaves en las orillas laterales (tallo derecho despejado encima de R y=660) -->
<g opacity=".88">
  <use href="#k-girasol-planta" x="34" y="618" width="112" height="336"/>
  <use href="#k-girasol-planta" x="1868" y="325" width="102" height="306"/>
</g>

<!-- 3. CONSTELACIÓN COMPARTIDA -->
<ellipse cx="1445" cy="175" rx="245" ry="112" fill="url(#s19b-const-halo)" opacity=".78"/>
<g id="s19b-constellation" opacity=".88">
  <path d="M585 525 C715 410 865 352 1005 336 C1130 320 1245 268 1375 142 C1455 86 1565 112 1675 182"
        fill="none" stroke="#fff7d4" stroke-width="2.6" stroke-dasharray="4 10" stroke-linecap="round"/>
  <path d="M1210 162 L1290 118 L1390 142 L1470 95 L1560 135 L1638 110 M1390 142 L1428 205 L1510 186 L1560 135"
        fill="none" stroke="#f5b841" stroke-width="1.8" stroke-dasharray="3 6" stroke-linecap="round"/>
  <g fill="#fffbe0" stroke="#e39d24" stroke-width="1">
    <circle cx="1210" cy="162" r="4"/><circle cx="1290" cy="118" r="4.5"/>
    <circle cx="1390" cy="142" r="5.5"/><circle cx="1470" cy="95" r="5"/>
    <circle cx="1560" cy="135" r="4.5"/><circle cx="1638" cy="110" r="4"/>
    <circle cx="1428" cy="205" r="4"/><circle cx="1510" cy="186" r="4.2"/>
  </g>
</g>

<!-- ========================================================================
     4. PÁG. 39 — LOS 3 NÚCLEOS FAMILIARES AGRUPADOS CON CALIDEZ (cabezas y>=400, fuera de L!)
     ======================================================================== -->

<!-- Óvalos de sombra cálida aterrizada bajo cada núcleo y figura -->
<g fill="#a66e2c" opacity=".30" filter="url(#k-blur4)">
  <ellipse cx="218" cy="824" rx="54" ry="14"/>
  <ellipse cx="322" cy="892" rx="60" ry="15"/>
  <ellipse cx="446" cy="804" rx="48" ry="13"/>
  <ellipse cx="556" cy="804" rx="48" ry="13"/>
  <ellipse cx="682" cy="778" rx="46" ry="12"/>
  <ellipse cx="836" cy="784" rx="48" ry="12"/>
  <ellipse cx="622" cy="882" rx="42" ry="11"/>
  <ellipse cx="754" cy="892" rx="42" ry="11"/>
  <ellipse cx="1192" cy="754" rx="44" ry="11"/>
  <ellipse cx="1496" cy="648" rx="168" ry="22"/>
</g>

<!-- 4A. NÚCLEO 1 (ABUELOS DE TAME) + NÚCLEO 2 (TÍO DE MANIZALES) + NÚCLEO 3 (PAPÁ Y MUJERES M) -->
<g id="s19b-family-back" filter="url(#k-fig)">

  <!-- 1) Mujer de sombrero ancho negro y bufanda rayada café/crema saludando (extremo izquierdo de foto grupal Halloween) -->
  <g transform="translate(218 548)">
    <!-- Piernas y zapatos aterrizados en y_local=+276 (y=824) -->
    <path d="M-23 144 L-5 144 L-7 262 L-25 262Z M5 144 L23 144 L25 262 L7 262Z" fill="#242026" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-32 258 L-5 258 C-2 268 -4 276 -12 276 L-34 276 C-40 272 -38 262 -32 258Z" fill="#3a333b" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M5 258 L32 258 C38 262 40 272 34 276 L12 276 C4 276 2 268 5 258Z" fill="#3a333b" stroke="#5b3a2a" stroke-width="2.6"/>
    <line x1="-35" y1="272" x2="-6" y2="272" stroke="#e5dfd5" stroke-width="2.5"/>
    <line x1="6" y1="272" x2="35" y2="272" stroke="#e5dfd5" stroke-width="2.5"/>
    <!-- Brazo derecho curvado saludando con ternura -->
    <path d="M-32 10 C-52 -4 -60 -24 -64 -44 C-65 -52 -52 -55 -48 -46 C-44 -28 -36 -14 -22 -4Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-58" cy="-50" r="8" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.4"/>
    <!-- Brazo izquierdo hacia la espalda/hombro de la abuela -->
    <path d="M30 8 C52 22 68 46 72 70 C74 78 62 82 56 72 C52 52 40 32 24 22Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Abrigo negro con bufanda rayada -->
    <path d="M-34 6 C-38 -12 -22 -18 0 -18 C22 -18 38 -12 34 6 L46 168 C20 178 -20 178 -46 168Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-24 -6 L-12 42 M24 -6 L12 42 M-16 80 L-22 158 M16 80 L22 158" stroke="#524654" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M-16 -12 L-30 134 L-10 136 L-2 -4 Z M4 -8 L16 132 L34 130 L20 -12 Z" fill="#e7caa0" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M-14 6 L-24 124 M-8 6 L-16 124 M10 6 L21 122 M16 6 L27 122" stroke="#7b4a2a" stroke-width="2.3" stroke-linecap="round"/>
    <!-- Rostro cálido sin gafas y sombrero negro de ala ancha -->
    <path d="M-10 -38 L10 -38 L11 -14 Q0 -8 -11 -14Z" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M0 -92 C22 -92 32 -76 31 -58 C30 -40 16 -28 0 -28 C-16 -28 -30 -40 -31 -58 C-32 -76 -22 -92 0 -92Z" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.8"/>
    <use href="#s19b-eye" x="-11" y="-61" width="14" height="16"/><use href="#s19b-eye" x="11" y="-61" width="14" height="16"/>
    <path d="M-17 -71 Q-11 -75 -5 -72 M5 -72 Q11 -75 17 -71" fill="none" stroke="#4a3126" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="-17" cy="-51" rx="7" ry="4" fill="#f29b9b" opacity=".56"/>
    <ellipse cx="17" cy="-51" rx="7" ry="4" fill="#f29b9b" opacity=".56"/>
    <path d="M-1 -53 q2 2.4 0 4" fill="none" stroke="#b07c5e" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-9 -45 Q0 -37 9 -45" fill="none" stroke="#5b3a2a" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="0" cy="-84" rx="64" ry="14" fill="#1d191e" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-31 -86 C-28 -112 28 -112 31 -86 Z" fill="#2a242b" stroke="#5b3a2a" stroke-width="2.8"/>
  </g>

  <!-- 2) Tío (desde Manizales): sombrero de copa alto (y_top=401 >= 400!), barba cuidada, corbatín y 2.ª mini foto Polaroid -->
  <g transform="translate(446 535)">
    <path d="M-23 152 L-5 152 L-6 266 L-24 266Z M5 152 L23 152 L24 266 L6 266Z" fill="#232026" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-31 262 L-5 262 L-4 274 L-33 274 C-36 270 -35 264 -31 262Z" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M5 262 L31 262 C35 264 36 270 33 274 L4 274 Z" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-36 10 C-40 -10 -22 -16 0 -16 C22 -16 40 -10 36 10 L42 170 L-42 170Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="-14,-16 14,-16 0,40" fill="#faf5ec" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-10 -8 L0 -3 L10 -8 L10 4 L0 -1 L-10 4 Z" fill="#4e525c" stroke="#5b3a2a" stroke-width="1.8"/>
    <!-- Brazo derecho doblado con orgullo sosteniendo su mini Polaroid -->
    <path d="M-36 10 C-48 34 -48 64 -26 76 C-18 80 -10 74 -14 64 C-28 54 -28 36 -22 18Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="-18" cy="70" r="7.5" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.2"/>
    <g transform="translate(-26 56)">${polaroid(-10, '#87c7f0')}</g>
    <!-- Brazo izquierdo descansando cálido -->
    <path d="M36 10 C46 38 46 68 38 92 L26 88 C32 66 32 42 24 18Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="32" cy="92" r="7" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.2"/>
    <!-- Cabeza y sombrero de copa -->
    <path d="M-10 -38 L10 -38 L11 -14 Q0 -8 -11 -14Z" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M0 -90 C21 -90 30 -75 29 -57 C28 -39 15 -27 0 -27 C-15 -27 -28 -39 -29 -57 C-30 -75 -21 -90 0 -90Z" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-27 -56 C-25 -27 25 -27 27 -56 C20 -46 9 -43 0 -43 C-9 -43 -20 -46 -27 -56Z" fill="#3a2f2b" opacity=".88"/>
    <use href="#s19b-eye" x="-10" y="-61" width="14" height="16"/><use href="#s19b-eye" x="10" y="-61" width="14" height="16"/>
    <path d="M-15 -71 Q-10 -75 -4 -72 M4 -72 Q10 -75 15 -71" fill="none" stroke="#2b1d16" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="-16" cy="-51" rx="6" ry="3.5" fill="#f29b9b" opacity=".46"/>
    <ellipse cx="16" cy="-51" rx="6" ry="3.5" fill="#f29b9b" opacity=".46"/>
    <path d="M-1 -53 q2 2.2 0 3.6" fill="none" stroke="#9e6d50" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-8 -45 Q0 -37 8 -45" fill="none" stroke="#fff6e8" stroke-width="2.3" stroke-linecap="round"/>
    <ellipse cx="0" cy="-84" rx="44" ry="10" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-24 -86 L-27 -131 C-12 -136 12 -136 27 -131 L24 -86 Z" fill="#28242b" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-24 -94 L24 -94" stroke="#5c5260" stroke-width="5"/>
  </g>

  <!-- 3) Papá: bombín oscuro, gafas rectangulares, corbatín y 3.ª mini foto Polaroid -->
  <g transform="translate(556 548)">
    <path d="M-23 142 L-5 142 L-6 250 L-23 250Z M5 142 L23 142 L23 250 L6 250Z" fill="#232026" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-32 246 L-5 246 L-4 258 L-34 258 C-38 254 -37 248 -32 246Z" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M5 246 L32 246 C37 248 38 254 34 258 L4 258 Z" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-38 8 C-40 -12 -22 -18 0 -18 C22 -18 40 -12 38 8 L44 160 C18 166 -18 166 -44 160Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-24 -10 L-10 40 M24 -10 L10 40" stroke="#524654" stroke-width="2" stroke-linecap="round"/>
    <polygon points="-15,-18 15,-18 0,37" fill="#faf5ec" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-13 -8 L0 -2 L13 -8 L13 6 L0 0 L-13 6 Z" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="1.8"/>
    <!-- Brazo izquierdo sosteniendo la mini foto Polaroid en alto y visible -->
    <path d="M36 10 C48 26 48 44 34 52 L22 44 C32 36 34 26 24 16Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="28" cy="48" r="7.5" fill="#e6c0a2" stroke="#5b3a2a" stroke-width="2.2"/>
    <g transform="translate(26 32)">${polaroid(-8, '#87c7f0')}</g>
    <!-- Cabeza y sombrero -->
    <path d="M-10 -38 L10 -38 L11 -16 Q0 -10 -11 -16Z" fill="#e6c0a2" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M0 -88 C22 -88 30 -74 29 -56 C28 -38 15 -26 0 -26 C-15 -26 -28 -38 -29 -56 C-30 -74 -22 -88 0 -88Z" fill="#e6c0a2" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-29 -66 C-32 -80 -22 -84 -17 -80 M29 -66 C32 -80 22 -84 17 -80" fill="#8b8a8e" stroke="#5b3a2a" stroke-width="2"/>
    <use href="#s19b-eye" x="-10" y="-60" width="14" height="16"/><use href="#s19b-eye" x="10" y="-60" width="14" height="16"/>
    <rect x="-21" y="-67" width="18" height="13" rx="3" fill="#ffffff" fill-opacity=".22" stroke="#5b3a2a" stroke-width="2.1"/>
    <rect x="3" y="-67" width="18" height="13" rx="3" fill="#ffffff" fill-opacity=".22" stroke="#5b3a2a" stroke-width="2.1"/>
    <line x1="-3" y1="-61" x2="3" y2="-61" stroke="#5b3a2a" stroke-width="2"/>
    <ellipse cx="-16" cy="-50" rx="6" ry="3.5" fill="#f29b9b" opacity=".5"/>
    <ellipse cx="16" cy="-50" rx="6" ry="3.5" fill="#f29b9b" opacity=".5"/>
    <path d="M-1 -51 q2 2.2 0 3.6" fill="none" stroke="#9e6d50" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-8 -43 Q0 -36 8 -43" fill="none" stroke="#5b3a2a" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="0" cy="-84" rx="44" ry="10" fill="#241c20" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-26 -86 C-26 -114 26 -114 26 -86 Z" fill="#35282e" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-25 -92 Q0 -88 25 -92" fill="none" stroke="#6c4b4e" stroke-width="4"/>
  </g>

  <!-- 4) Mujer M #1 / Mamá (melena suelta, vestido negro fluido con cintura suave y brazo derecho saludando) -->
  <g transform="translate(682 566)">
    <path d="M-20 144 L-5 144 L-6 206 L-21 206Z M5 144 L20 144 L21 206 L6 206Z" fill="#231f25" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-25 204 L-5 204 L-4 214 L-27 214 C-30 210 -29 205 -25 204Z" fill="#1c181e" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M5 204 L25 204 C29 205 30 210 27 214 L4 214 Z" fill="#1c181e" stroke="#5b3a2a" stroke-width="2.2"/>
    <!-- Brazo derecho curvado saludando festejando -->
    <path d="M-28 6 C-42 -20 -46 -46 -42 -68 C-40 -76 -28 -76 -26 -66 C-28 -44 -24 -22 -14 -4Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-35" cy="-73" r="7.5" fill="#e0b290" stroke="#5b3a2a" stroke-width="2.2"/>
    <!-- Melena suelta detrás de los hombros -->
    <path d="M-32 -66 C-38 -30 -40 16 -30 40 L30 40 C40 16 38 -30 32 -66Z" fill="#171316" stroke="#5b3a2a" stroke-width="2.6"/>
    <!-- Vestido negro fluido con cintura suave -->
    <path d="M-32 6 C-34 -12 -18 -18 0 -18 C18 -18 34 -12 32 6 C28 32 28 54 34 80 L46 156 C18 164 -18 164 -46 156 L-34 80 C-28 54 -28 32 -32 6Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-24 64 Q0 72 24 64 M-16 82 L-22 152 M14 82 L20 152" fill="none" stroke="#4a404c" stroke-width="2" stroke-linecap="round"/>
    <path d="M-12 -18 L0 8 L12 -18 Z" fill="#e0b290" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-9 -38 L9 -38 L10 -16 Q0 -12 -10 -16Z" fill="#e0b290" stroke="#5b3a2a" stroke-width="2.4"/>
    <!-- Cabeza y raya al medio -->
    <path d="M0 -88 C20 -88 28 -74 27 -57 C26 -40 14 -28 0 -28 C-14 -28 -26 -40 -27 -57 C-28 -74 -20 -88 0 -88Z" fill="#e0b290" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-28 -62 C-28 -94 28 -94 28 -62 C22 -80 6 -84 0 -80 C-6 -84 -22 -80 -28 -62Z" fill="#171316"/>
    <path d="M-28 -66 C-32 -42 -28 -12 -22 6 M28 -66 C32 -42 28 -12 22 6" fill="none" stroke="#171316" stroke-width="7" stroke-linecap="round"/>
    <use href="#s19b-eye" x="-9" y="-60" width="14" height="16"/><use href="#s19b-eye" x="9" y="-60" width="14" height="16"/>
    <path d="M-14 -69 Q-9 -72 -4 -69 M4 -69 Q9 -72 14 -69" fill="none" stroke="#2b1d16" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="-15" cy="-51" rx="6" ry="3.5" fill="#f29b9b" opacity=".55"/>
    <ellipse cx="15" cy="-51" rx="6" ry="3.5" fill="#f29b9b" opacity=".55"/>
    <path d="M-8 -45 Q0 -38 8 -45" fill="none" stroke="#5b3a2a" stroke-width="2.3" stroke-linecap="round"/>
  </g>

  <!-- 5) Hombre disfrazado con peluca negra hasta los hombros, cuello blanco, barbita sutil y puño en alto (extremo derecho de foto real) -->
  <g transform="translate(836 576)">
    <path d="M-20 142 L-5 142 L-6 200 L-20 200Z M5 142 L20 142 L20 200 L6 200Z" fill="#231f25" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-25 198 L-5 198 L-4 208 L-27 208 C-30 204 -29 199 -25 198Z" fill="#1c181e" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M5 198 L25 198 C29 199 30 204 27 208 L4 208 Z" fill="#1c181e" stroke="#5b3a2a" stroke-width="2.2"/>
    <!-- Brazo derecho alzado celebrando con puño en alto como en la foto -->
    <path d="M-28 4 C-46 -22 -54 -56 -56 -88 C-58 -96 -44 -98 -42 -88 C-40 -58 -32 -28 -18 -6Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-49" cy="-93" r="8.5" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.3"/>
    <!-- Túnica/saco negro con cuello blanco -->
    <path d="M-36 4 C-32 -14 -16 -20 0 -20 C16 -20 32 -14 36 4 L44 154 C18 162 -18 162 -44 154Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-18 -18 L0 2 L18 -18 Z" fill="#faf5ec" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-18 52 L-22 148 M18 52 L22 148" stroke="#483e4a" stroke-width="2.1" stroke-linecap="round"/>
    <!-- Brazo izquierdo descansando -->
    <path d="M34 6 C44 34 44 64 36 90 L24 86 C30 62 30 36 22 14Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="30" cy="92" r="7" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.2"/>
    <!-- Peluca negra de disfraz hasta los hombros + bigote/barbita sutil -->
    <path d="M-34 -64 C-40 -40 -40 -14 -30 -4 L30 -4 C40 -14 40 -40 34 -64 C28 -96 -28 -96 -34 -64Z" fill="#1b171b" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-10 -38 L10 -38 L11 -16 Q0 -10 -11 -16Z" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M0 -86 C20 -86 28 -73 27 -56 C26 -39 14 -28 0 -28 C-14 -28 -26 -39 -27 -56 C-28 -73 -20 -86 0 -86Z" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-27 -66 C-18 -86 18 -86 27 -66 C14 -76 2 -74 0 -66 C-2 -74 -14 -76 -27 -66Z" fill="#1b171b"/>
    <use href="#s19b-eye" x="-9" y="-59" width="14" height="16"/><use href="#s19b-eye" x="9" y="-59" width="14" height="16"/>
    <path d="M-14 -69 Q-9 -72 -4 -69 M4 -69 Q9 -72 14 -69" fill="none" stroke="#2b1d16" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="-15" cy="-50" rx="5.5" ry="3.2" fill="#f29b9b" opacity=".42"/>
    <ellipse cx="15" cy="-50" rx="5.5" ry="3.2" fill="#f29b9b" opacity=".42"/>
    <path d="M-8 -45 Q0 -48 8 -45" fill="none" stroke="#3a2c26" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M-6 -41 Q0 -36 6 -41" fill="none" stroke="#5b3a2a" stroke-width="2.2" stroke-linecap="round"/>
  </g>
</g>

<!-- 4B. FILA DELANTERA FAMILIAR: ABUELA + NIÑA GAFAS ROSAS + LUCIANA ANGELITO -->
<g id="s19b-family-front-left" filter="url(#k-fig)">

  <!-- 6) Abuela de Tame sentada dulce (cárdigan rosa, bolso, gafas y 1.ª mini foto Polaroid en su regazo) -->
  <g transform="translate(322 674)">
    <path d="M-36 116 L-46 210 M36 116 L46 210" stroke="#3b3136" stroke-width="6" stroke-linecap="round"/>
    <path d="M-28 118 L-10 118 L-14 206 L-31 206Z M10 118 L28 118 L31 206 L14 206Z" fill="#e2b494" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-35 204 C-37 216 -14 220 -10 210 L-12 202Z" fill="#f2889b" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M12 202 L10 210 C14 220 37 216 35 204Z" fill="#f2889b" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-48 62 L48 62 L58 132 C22 142 -22 142 -58 132Z" fill="#f9d8e2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-36 -16 L36 -16 L40 68 L-40 68Z" fill="#f6adc6" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-46 -8 C-46 -24 -26 -26 -12 -22 L-10 74 L-48 74Z" fill="url(#s19b-cardigan)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M46 -8 C46 -24 26 -26 12 -22 L10 74 L48 74Z" fill="url(#s19b-cardigan)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-46 14 C-52 44 -40 72 -16 82 L-10 68 C-26 60 -34 40 -32 16Z" fill="url(#s19b-cardigan)" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M46 14 C52 44 40 72 16 82 L10 68 C26 60 34 40 32 16Z" fill="url(#s19b-cardigan)" stroke="#5b3a2a" stroke-width="2.4"/>
    <!-- Carterita fucsia + mini foto Polaroid en su regazo -->
    <g transform="translate(8 82)">
      <path d="M-16 0 C-16 -14 16 -14 16 0" fill="none" stroke="#fff7f9" stroke-width="5" stroke-dasharray="1 6" stroke-linecap="round"/>
      <rect x="-22" y="0" width="44" height="26" rx="9" fill="#f24998" stroke="#5b3a2a" stroke-width="2.4"/>
      <circle cx="0" cy="13" r="3.8" fill="#ffd966" stroke="#5b3a2a" stroke-width="1.4"/>
    </g>
    <g transform="translate(-20 76)">${polaroid(-10, '#87c7f0')}</g>
    <circle cx="-14" cy="76" r="8" fill="#e6be9c" stroke="#5b3a2a" stroke-width="2.2"/>
    <circle cx="14" cy="76" r="8" fill="#e6be9c" stroke="#5b3a2a" stroke-width="2.2"/>
    <!-- Cabeza dulce, moño y gafas redondas -->
    <path d="M-9 -42 L9 -42 L10 -20 Q0 -14 -10 -20Z" fill="#e6be9c" stroke="#5b3a2a" stroke-width="2.4"/>
    <circle cx="-28" cy="-55" r="3.8" fill="#f5c24b" stroke="#5b3a2a" stroke-width="1.5"/>
    <circle cx="28" cy="-55" r="3.8" fill="#f5c24b" stroke="#5b3a2a" stroke-width="1.5"/>
    <circle cx="0" cy="-97" r="14" fill="#635a60" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M0 -94 C21 -94 29 -80 28 -62 C27 -45 14 -33 0 -33 C-14 -33 -27 -45 -28 -62 C-29 -80 -21 -94 0 -94Z" fill="#e6be9c" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-27 -72 C-27 -96 27 -96 27 -72 C16 -87 -16 -87 -27 -72Z" fill="#776d73" stroke="#5b3a2a" stroke-width="2.4"/>
    <!-- Balaca / moño de florecitas rosadas y blancas visible encima del cabello (fotos 0 y 3) -->
    <g>
      <circle cx="-13" cy="-91" r="5" fill="#f9a8c8" stroke="#5b3a2a" stroke-width="1.4"/>
      <circle cx="-4" cy="-93" r="4.8" fill="#fffaf4" stroke="#5b3a2a" stroke-width="1.4"/>
      <circle cx="5" cy="-93" r="5" fill="#f9a8c8" stroke="#5b3a2a" stroke-width="1.4"/>
      <circle cx="13" cy="-91" r="4.6" fill="#fffaf4" stroke="#5b3a2a" stroke-width="1.4"/>
      <circle cx="-4" cy="-93" r="1.4" fill="#f7c631"/>
      <circle cx="5" cy="-93" r="1.4" fill="#f7c631"/>
    </g>
    <use href="#s19b-eye" x="-10" y="-65" width="14" height="16"/><use href="#s19b-eye" x="10" y="-65" width="14" height="16"/>
    <rect x="-21" y="-73" width="18" height="14" rx="4" fill="#ffffff" fill-opacity=".26" stroke="#9b7c86" stroke-width="2.1"/>
    <rect x="3" y="-73" width="18" height="14" rx="4" fill="#ffffff" fill-opacity=".26" stroke="#9b7c86" stroke-width="2.1"/>
    <line x1="-3" y1="-66" x2="3" y2="-66" stroke="#9b7c86" stroke-width="2"/>
    <ellipse cx="-16" cy="-54" rx="6.5" ry="3.8" fill="#f29b9b" opacity=".55"/>
    <ellipse cx="16" cy="-54" rx="6.5" ry="3.8" fill="#f29b9b" opacity=".55"/>
    <path d="M-7 -48 Q0 -42 7 -48" fill="none" stroke="#5b3a2a" stroke-width="2.3" stroke-linecap="round"/>
  </g>

  <!-- 7) Niña mayor con capa mágica, corbata azul, gafas rosadas y varita luminosa -->
  <g transform="translate(622 674)">
    <path d="M-17 132 L-5 132 L-6 198 L-18 198Z M5 132 L17 132 L18 198 L6 198Z" fill="#1e1b22" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-24 196 L-5 196 L-4 208 L-26 208 C-30 204 -28 198 -24 196Z" fill="#262129" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M5 196 L24 196 C28 198 30 204 26 208 L4 208 Z" fill="#262129" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-28 -14 C-38 12 -40 42 -34 66 L-20 62 C-24 40 -24 18 -18 -4Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="-26" cy="68" r="6.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <!-- Capa acampanada -->
    <path d="M-28 -14 C-30 -28 -14 -32 0 -32 C14 -32 30 -28 28 -14 L44 142 C18 150 -18 150 -44 142Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <polygon points="-10,-30 10,-30 0,5" fill="#faf5ec" stroke="#5b3a2a" stroke-width="1.8"/>
    <polygon points="-4,-24 4,-24 6,22 0,30 -6,22" fill="#2f5ca8" stroke="#5b3a2a" stroke-width="1.6"/>
    <!-- Brazo izquierdo curvado alzando varita con estrellita brillante -->
    <path d="M22 -12 C38 -14 52 -24 60 -42 L48 -48 C40 -34 32 -26 20 -24Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="56" cy="-46" r="7" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <line x1="59" y1="-49" x2="88" y2="-78" stroke="#6b4226" stroke-width="3.2" stroke-linecap="round"/>
    <use href="#k-estrella" x="78" y="-92" width="22" height="22" opacity=".95"/>
    <!-- Cabeza y gafas rosadas -->
    <path d="M-26 -78 C-34 -48 -32 -10 -24 6 L24 6 C32 -10 34 -48 26 -78Z" fill="#181316" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-7 -46 L7 -46 L8 -30 Q0 -25 -8 -30Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 -94 C19 -94 26 -82 25 -66 C25 -51 13 -40 0 -40 C-13 -40 -25 -51 -25 -66 C-26 -82 -19 -94 0 -94Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-25 -72 C-24 -96 24 -96 25 -72 C15 -84 -15 -84 -25 -72Z" fill="#181316"/>
    <g transform="translate(0 -68) scale(1.12)">
      <use href="#s19b-eye" x="-10" y="0" width="14" height="16"/><use href="#s19b-eye" x="10" y="0" width="14" height="16"/>
    </g>
    <path d="M-25 -74 L-15 -80 L-5 -76 L-2 -64 L-12 -58 L-23 -63 Z" fill="#ff9ac2" fill-opacity=".4" stroke="#e85896" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M25 -74 L15 -80 L5 -76 L2 -64 L12 -58 L23 -63 Z" fill="#ff9ac2" fill-opacity=".4" stroke="#e85896" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="-5" y1="-69" x2="5" y2="-69" stroke="#e85896" stroke-width="2.3"/>
    <ellipse cx="-14" cy="-56" rx="5.5" ry="3" fill="#f29b9b" opacity=".52"/>
    <ellipse cx="14" cy="-56" rx="5.5" ry="3" fill="#f29b9b" opacity=".52"/>
    <path d="M-5 -51 Q0 -46 5 -51" fill="none" stroke="#5b3a2a" stroke-width="2.1" stroke-linecap="round"/>
  </g>

  <!-- 8) Luciana (angelito): vestido blanco de tul acampanado, perlas, alitas y aureola -->
  <g transform="translate(754 688)">
    <path d="M-8 -16 C-54 -74 -68 -2 -16 36 C-44 44 -44 88 -12 76 Z" fill="#f2fcff" fill-opacity=".76" stroke="#9ecfdc" stroke-width="2.2"/>
    <path d="M8 -16 C54 -74 68 -2 16 36 C44 44 44 88 12 76 Z" fill="#f2fcff" fill-opacity=".76" stroke="#9ecfdc" stroke-width="2.2"/>
    <path d="M-15 122 L-4 122 L-5 192 L-15 192Z M4 122 L15 122 L15 192 L5 192Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-20 188 L-3 188 L-2 202 L-23 202 C-26 196 -24 190 -20 188Z" fill="#faf8f4" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M3 188 L20 188 C24 190 26 196 23 202 L2 202 Z" fill="#faf8f4" stroke="#5b3a2a" stroke-width="2.2"/>
    <!-- Brazos curvados celebrando hacia arriba -->
    <path d="M-16 -24 C-32 -28 -44 -42 -48 -58 L-36 -62 C-32 -48 -24 -38 -12 -34Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M16 -24 C32 -28 44 -42 48 -58 L36 -62 C32 -48 24 -38 12 -34Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="-43" cy="-62" r="6.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <circle cx="43" cy="-62" r="6.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <!-- Vestido blanco de tul -->
    <path d="M-18 -32 L18 -32 L20 16 L-20 16Z" fill="#ffffff" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-20 16 C-38 50 -48 92 -44 126 C-24 134 -10 124 0 134 C10 124 24 134 44 126 C48 92 38 50 20 16Z" fill="url(#s19b-tulle)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-28 54 Q0 66 28 54 M-36 88 Q0 100 36 88" fill="none" stroke="#dcd3ca" stroke-width="2"/>
    <path d="M-20 16 L20 16" stroke="#fffef9" stroke-width="5.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <!-- Cabeza, antifaz perlado y aureola -->
    <path d="M-22 -72 C-26 -46 -24 -20 -18 -12 L18 -12 C24 -20 26 -46 22 -72Z" fill="#181316"/>
    <path d="M-6 -48 L6 -48 L7 -32 Q0 -27 -7 -32Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 -93 C17 -93 24 -82 23 -67 C23 -52 12 -42 0 -42 C-12 -42 -23 -52 -23 -67 C-24 -82 -17 -93 0 -93Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-23 -74 C-22 -96 22 -96 23 -74 C12 -84 -12 -84 -23 -74Z" fill="#181316"/>
    <ellipse cx="0" cy="-106" rx="18" ry="5" fill="none" stroke="#f7c631" stroke-width="3.2"/>
    <path d="M-21 -73 C-15 -82 -5 -79 0 -75 C5 -79 15 -82 21 -73 C18 -64 6 -64 0 -68 C-6 -64 -18 -64 -21 -73Z" fill="#fffdf7" stroke="#d4af56" stroke-width="2"/>
    <g transform="translate(0 -71) scale(1.1)">
      <use href="#s19b-eye" x="-9" y="0" width="14" height="16"/><use href="#s19b-eye" x="9" y="0" width="14" height="16"/>
    </g>
    <ellipse cx="-13" cy="-59" rx="5" ry="2.8" fill="#f29b9b" opacity=".52"/>
    <ellipse cx="13" cy="-59" rx="5" ry="2.8" fill="#f29b9b" opacity=".52"/>
    <path d="M-4.5 -54 Q0 -49 4.5 -54" fill="none" stroke="#5b3a2a" stroke-width="2.1" stroke-linecap="round"/>
  </g>
</g>

<!-- ========================================================================
     5. PÁG. 40 — JUANFE (~4cm del lomo) Y PAREJA EN ABRAZO DE CELEBRACIÓN
     ======================================================================== -->

<!-- 5A. Juanfe (hermano mago, capa acampanada con ribete carmesí, gafas redondas y varita brillante) -->
<g id="s19b-little-brother" filter="url(#k-fig)">
  <g transform="translate(1192 532)">
    <path d="M-17 140 L-4 140 L-5 212 L-18 212Z M4 140 L17 140 L18 212 L5 212Z" fill="#221f26" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-22 210 L-3 210 L-2 222 L-25 222 C-28 217 -26 212 -22 210Z" fill="#222026" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M3 210 L22 210 C26 212 28 217 25 222 L2 222 Z" fill="#222026" stroke="#5b3a2a" stroke-width="2.2"/>
    <line x1="-23" y1="220" x2="-3" y2="220" stroke="#9be36d" stroke-width="2.6"/>
    <line x1="3" y1="220" x2="23" y2="220" stroke="#9be36d" stroke-width="2.6"/>
    <!-- Brazo derecho relajado -->
    <path d="M-28 -10 C-36 18 -36 46 -30 68 L-18 64 C-22 44 -22 22 -16 2Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="-23" cy="70" r="6.5" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2"/>
    <!-- Túnica/capa acampanada con ribete carmesí -->
    <path d="M-28 -10 C-30 -26 -14 -30 0 -30 C14 -30 30 -26 28 -10 L44 144 C18 152 -18 152 -44 144Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-11 -24 L-20 142 M11 -24 L20 142" stroke="#a62b2b" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="-10,-28 10,-28 0,7" fill="#faf5ec" stroke="#5b3a2a" stroke-width="1.8"/>
    <polygon points="-4,-22 4,-22 6,22 0,30 -6,22" fill="#a62b2b" stroke="#5b3a2a" stroke-width="1.6"/>
    <!-- Brazo izquierdo curvado con el codo doblado levantando su varita -->
    <path d="M22 -12 C40 -14 52 -24 60 -42 L48 -48 C42 -34 32 -26 20 -24Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="57" cy="-46" r="7" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2"/>
    <line x1="60" y1="-49" x2="90" y2="-84" stroke="#6b4226" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="92" cy="-86" r="6" fill="#fff7b2" opacity=".95"/>
    <use href="#k-destello" x="80" y="-102" width="22" height="22" opacity=".9"/>
    <!-- Cabeza y gafas redondas -->
    <path d="M-7 -44 L7 -44 L8 -28 Q0 -23 -8 -28Z" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 -92 C19 -92 26 -80 25 -64 C25 -49 13 -38 0 -38 C-13 -38 -25 -49 -25 -64 C-26 -80 -19 -92 0 -92Z" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-25 -66 C-25 -94 25 -94 25 -66 C18 -78 10 -82 2 -76 C-4 -82 -14 -80 -25 -66Z" fill="#221b1a" stroke="#5b3a2a" stroke-width="2.2"/>
    <g transform="translate(0 -65) scale(1.1)">
      <use href="#s19b-eye" x="-9.5" y="0" width="14" height="16"/><use href="#s19b-eye" x="9.5" y="0" width="14" height="16"/>
    </g>
    <circle cx="-10" cy="-65" r="8.5" fill="#ffffff" fill-opacity=".16" stroke="#221c20" stroke-width="3"/>
    <circle cx="10" cy="-65" r="8.5" fill="#ffffff" fill-opacity=".16" stroke="#221c20" stroke-width="3"/>
    <line x1="-1.5" y1="-65" x2="1.5" y2="-65" stroke="#221c20" stroke-width="2.6"/>
    <ellipse cx="-14" cy="-54" rx="5.5" ry="3" fill="#f29b9b" opacity=".5"/>
    <ellipse cx="14" cy="-54" rx="5.5" ry="3" fill="#f29b9b" opacity=".5"/>
    <path d="M-5 -49 Q0 -44 5 -49" fill="none" stroke="#5b3a2a" stroke-width="2.1" stroke-linecap="round"/>
  </g>
</g>

<!-- 5B. PROTAGONISTAS EN ABRAZO DE CELEBRACIÓN (pies en y≈648, encima de R y=710) -->
<g id="s19b-protagonists" filter="url(#k-fig)">
  ${aleBackArm}
  ${marHairBack}
  ${aleHero}
  ${marHero}
  <!-- Mano derecha de Alejandro (con manilla negra) asomando cariñosa alrededor de la cintura izquierda de Mar -->
  <g transform="translate(1418 424) rotate(8) scale(0.74)">
    <g transform="translate(-8 0) rotate(-6)">
      <path d="M-2 -9 Q3 0 -2 9" fill="none" stroke="#1c181a" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M-1 -6 Q2 0 -1 6" fill="none" stroke="#524a4f" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <path d="M-4 -9 C6 -11 16 -7 18 0 C19 7 12 11 2 10 C-6 9 -9 3 -4 -9Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M3 -9 C7 -16 14 -14 12 -7" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M7 0 L15 0 M6 4.5 L14 5" stroke="#d4a27f" stroke-width="1.5" stroke-linecap="round"/>
  </g>
</g>

<!-- 6. CHISPA VOLANDO FELIZ SOBRE EL ABRAZO -->
<g transform="translate(1470 86)">
  <g class="a-float" style="animation-delay:-.8s">
    <use href="#k-chispa-viva" x="-44" y="-44" width="88" height="88"/>
  </g>
</g>

<!-- 7. PÉTALOS DE GIRASOL Y ESTRELLAS DORADAS FESTIVAS -->
<g id="s19b-celebration-petals">
  <g transform="translate(965 390)"><g class="a-float" style="animation-delay:-.3s"><g transform="rotate(-18)"><path d="M-13 0 C-7 -6 7 -6 13 0 C7 6 -7 6 -13 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1015 352)"><g class="a-float" style="animation-delay:-1.4s"><g transform="rotate(22)"><path d="M-14 0 C-7 -6 7 -6 14 0 C7 6 -7 6 -14 0Z" fill="#f5b841" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1055 415)"><g class="a-float" style="animation-delay:-2.2s"><g transform="rotate(-10)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(925 460)"><g class="a-float" style="animation-delay:-0.9s"><g transform="rotate(14)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(725 412)"><g class="a-float" style="animation-delay:-1.9s"><g transform="rotate(-24)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1255 290)"><g class="a-float" style="animation-delay:-2.7s"><g transform="rotate(18)"><path d="M-13 0 C-7 -6 7 -6 13 0 C7 6 -7 6 -13 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(715 888) rotate(12)"><path d="M-10 0 C-5 -4 5 -4 10 0 C5 4 -5 4 -10 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1"/></g>
  <g transform="translate(882 885) rotate(-18)"><path d="M-10 0 C-5 -4 5 -4 10 0 C5 4 -5 4 -10 0Z" fill="#f5b841" stroke="#b87c18" stroke-width="1"/></g>
  <g transform="translate(1078 755) rotate(15)"><path d="M-10 0 C-5 -4 5 -4 10 0 C5 4 -5 4 -10 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1"/></g>

  <g class="a-twinkle" style="animation-delay:-0.5s"><use href="#k-destello" x="720" y="340" width="24" height="24" opacity=".9"/></g>
  <g class="a-twinkle" style="animation-delay:-1.3s"><use href="#k-estrella" x="985" y="295" width="24" height="24" opacity=".88"/></g>
  <g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-destello" x="1220" y="210" width="26" height="26" opacity=".92"/></g>
  <g class="a-twinkle" style="animation-delay:-1.7s"><use href="#k-estrella" x="1570" y="140" width="24" height="24" opacity=".9"/></g>
  <g class="a-twinkle" style="animation-delay:-0.8s"><use href="#k-destello" x="1710" y="265" width="24" height="24" opacity=".85"/></g>
</g>

<!-- 8. TEXTURA DE PAPEL ENCIMA DE TODO (obligatorio) -->
<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;

  (window.ESCENAS = window.ESCENAS || {})['p19b-graduacion-familia'] = svg;
})();
