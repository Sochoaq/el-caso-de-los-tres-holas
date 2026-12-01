// arte/escenas/p24-contraportada.js — Vista #15 (Pág. 28): Contraportada v3 ("La escena, ya resuelta")
// Contratapa dura trasera recorta y 0–760; pág. 28 coloca el texto en S:[200,780,800,950].
// Toda la composición protagonista vive en y 320–730 dejando y 780–950 arena tibia clara y calma.
(window.ESCENAS = window.ESCENAS || {})['p24-contraportada'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s24-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#7ecde6"/>
    <stop offset=".34" stop-color="#b4e6ea"/>
    <stop offset=".68" stop-color="#f6e7c2"/>
    <stop offset=".9" stop-color="#ffd294"/>
    <stop offset="1" stop-color="#ffb978"/>
  </linearGradient>
  <radialGradient id="s24-sunhalo" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fffbef" stop-opacity=".98"/>
    <stop offset=".36" stop-color="#ffe7a3" stop-opacity=".68"/>
    <stop offset=".72" stop-color="#ffd082" stop-opacity=".22"/>
    <stop offset="1" stop-color="#ffbe6b" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s24-sand" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f0cd8f"/>
    <stop offset=".28" stop-color="#f6dfae"/>
    <stop offset=".58" stop-color="#fbf0d5"/>
    <stop offset="1" stop-color="#fdf7e8"/>
  </linearGradient>
  <linearGradient id="s24-sandfade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fbf0d6" stop-opacity="0"/>
    <stop offset=".38" stop-color="#fbf0d6" stop-opacity=".72"/>
    <stop offset="1" stop-color="#fdf7e8" stop-opacity=".98"/>
  </linearGradient>
  <linearGradient id="s24-wetsand" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e2ba7d"/>
    <stop offset="1" stop-color="#f0cd8f"/>
  </linearGradient>
  <radialGradient id="s24-glow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff4bf" stop-opacity=".95"/>
    <stop offset=".55" stop-color="#ffd96b" stop-opacity=".35"/>
    <stop offset="1" stop-color="#fff3c0" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s24-pearl" cx=".4" cy=".4" r=".5">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".65"/>
    <stop offset=".5" stop-color="#ffeef4" stop-opacity=".28"/>
    <stop offset="1" stop-color="#ffeef4" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s24-seaglow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffe9a6" stop-opacity=".75"/>
    <stop offset=".6" stop-color="#ffd080" stop-opacity=".22"/>
    <stop offset="1" stop-color="#ffc266" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s24-sunpath" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff7cf" stop-opacity=".9"/>
    <stop offset="1" stop-color="#ffd77a" stop-opacity=".08"/>
  </linearGradient>
  <linearGradient id="s24-brass" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f3d68a"/>
    <stop offset=".48" stop-color="#c99942"/>
    <stop offset="1" stop-color="#8a6224"/>
  </linearGradient>
  <radialGradient id="s24-glass" cx=".36" cy=".32" r=".75">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".46"/>
    <stop offset=".55" stop-color="#dff4ff" stop-opacity=".16"/>
    <stop offset="1" stop-color="#98c8e2" stop-opacity=".28"/>
  </radialGradient>
  <linearGradient id="s24-beam" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fff8d2" stop-opacity=".54"/>
    <stop offset=".7" stop-color="#ffe694" stop-opacity=".3"/>
    <stop offset="1" stop-color="#ffd56b" stop-opacity=".08"/>
  </linearGradient>
  <radialGradient id="s24-heartglow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fffef2" stop-opacity=".96"/>
    <stop offset=".45" stop-color="#ffe27a" stop-opacity=".7"/>
    <stop offset="1" stop-color="#ffc94d" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s24-paper" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fcf5e3"/>
    <stop offset="1" stop-color="#ecd9b4"/>
  </linearGradient>
  <linearGradient id="s24-env" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f5e6c8"/>
    <stop offset="1" stop-color="#e2c799"/>
  </linearGradient>
  <pattern id="s24-tartan" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-10)">
    <rect width="16" height="16" fill="#d9962b"/>
    <rect x="0" y="5" width="16" height="3.6" fill="#b8741c" opacity=".72"/>
    <rect x="5" y="0" width="3.6" height="16" fill="#b8741c" opacity=".72"/>
    <rect x="0" y="11.5" width="16" height="1.3" fill="#6b4226" opacity=".78"/>
    <rect x="11.5" y="0" width="1.3" height="16" fill="#6b4226" opacity=".78"/>
    <rect x="0" y="2.2" width="16" height=".9" fill="#f7e6bd" opacity=".75"/>
    <rect x="2.2" y="0" width=".9" height="16" fill="#f7e6bd" opacity=".75"/>
  </pattern>
</defs>

<!-- 1. Cielo de atardecer turquesa/dorado de San Andrés -->
<rect x="-30" y="-30" width="1060" height="480" fill="url(#s24-sky)"/>
<circle cx="505" cy="424" r="320" fill="url(#s24-sunhalo)"/>
<circle cx="505" cy="438" r="36" fill="#fff7d4" opacity=".95"/>
<circle cx="505" cy="438" r="26" fill="#fffdf2"/>

<!-- Nubes pintadas en deriva suave (despejadas detrás de las 3 chispas) -->
<g class="a-drift"><use href="#k-nube-atardecer" x="52" y="64" width="230" height="122" opacity=".76"/></g>
<g class="a-drift" style="animation-delay:-15s"><use href="#k-nube-atardecer" x="720" y="260" width="205" height="108" opacity=".68"/></g>
<g class="a-drift" style="animation-delay:-28s"><use href="#k-nube-1" x="580" y="328" width="165" height="86" opacity=".4"/></g>

<!-- 2. Mar de los Siete Colores (y 440–596) -->
<rect x="-30" y="440" width="1060" height="185" fill="#175d91"/>
<g filter="url(#k-gouache-lite)">
  <path d="M-30 458 Q240 453 510 459 T1030 457 L1030 630 L-30 630Z" fill="#1280a6"/>
  <path d="M-30 482 Q260 476 520 484 T1030 481 L1030 630 L-30 630Z" fill="#0fa3b1"/>
  <path d="M-30 510 Q250 503 510 512 T1030 508 L1030 630 L-30 630Z" fill="#32c9d2"/>
  <path d="M-30 538 Q240 531 520 540 T1030 536 L1030 630 L-30 630Z" fill="#78e3eb"/>
  <path d="M-30 564 Q240 558 520 566 T1030 562 L1030 630 L-30 630Z" fill="#bbf5ed"/>
  <path d="M-30 458 Q240 453 510 459 T1030 457 M-30 482 Q260 476 520 484 T1030 481 M-30 510 Q250 503 510 512 T1030 508 M-30 538 Q240 531 520 540 T1030 536"
        fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".26"/>
  <!-- Sendero dorado del atardecer sobre el agua -->
  <ellipse cx="505" cy="454" rx="220" ry="38" fill="url(#s24-seaglow)"/>
  <path d="M491 442 L519 442 L562 585 L448 585Z" fill="url(#s24-sunpath)" opacity=".5" filter="url(#k-blur4)"/>
</g>

<!-- Cayo soleado lejano con palmeras en el horizonte derecho -->
<g filter="url(#k-soft)" opacity=".68">
  <path d="M746 442 C780 424 856 422 908 442Z" fill="#7d8e82"/>
  <path d="M816 428 C818 410 814 398 820 388 M820 388 q-16 2 -22 10 M820 388 q16 0 22 8 M820 388 q-6 -12 -18 -12 M820 388 q8 -12 20 -10"
        stroke="#627d6e" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  <path d="M844 430 C846 416 843 406 848 398 M848 398 q-13 2 -18 8 M848 398 q13 0 18 7"
        stroke="#627d6e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
</g>

<!-- Reflejos suaves sobre el agua -->
<g fill="none" stroke="#fff7d6" stroke-linecap="round" opacity=".7">
  <path d="M493 449 q12 -2 24 0" stroke-width="1.8"/>
  <path d="M487 464 q18 -2 36 0" stroke-width="2"/>
  <path d="M481 484 q24 -2 48 0" stroke-width="2.2"/>
  <path d="M475 508 q30 -3 60 0" stroke-width="2.4"/>
  <path d="M471 534 q34 -3 68 0" stroke-width="2.5"/>
</g>
<g fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".48">
  <path d="M126 480 q20 -3 40 0"/><path d="M276 516 q26 -3 52 0"/><path d="M686 490 q24 -3 48 0"/><path d="M816 536 q22 -3 44 0"/>
</g>

<!-- 3. La Abeja Grande diminuta con dos figuritas alejándose hacia el horizonte (~500, 392) -->
<g transform="translate(500 392)">
  <g class="a-float" style="animation-delay:-1.1s">
    <!-- Estela suave de puntitos dorados -->
    <path d="M36 22 Q20 15 8 8" fill="none" stroke="#fff2b0" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="1.5 6" opacity=".8"/>
    <!-- Alas aqua translúcidas -->
    <path d="M-4 -4 C-22 -24 -40 -22 -42 -11 C-43 -2 -26 5 -5 1Z" fill="#b2e6e4" fill-opacity=".86" stroke="#3b2d26" stroke-width="1.3"/>
    <path d="M4 -5 C20 -25 38 -23 40 -12 C41 -3 25 4 5 0Z" fill="#b2e6e4" fill-opacity=".86" stroke="#3b2d26" stroke-width="1.3"/>
    <!-- Cuerpo liso a rayas ámbar/café cacao alejándose -->
    <ellipse cx="0" cy="4" rx="18" ry="13" fill="#e8a81c" stroke="#3b2516" stroke-width="1.7"/>
    <path d="M-14 0 Q0 -4 14 0 M-16 6 Q0 2 16 6 M-12 11 Q0 8 12 11" fill="none" stroke="#694426" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Cabecita cacao y antenas lisas mirando al horizonte -->
    <circle cx="0" cy="-7" r="7" fill="#6c4627" stroke="#3b2516" stroke-width="1.4"/>
    <path d="M-3 -13 Q-6 -20 -9 -21 M3 -13 Q6 -20 9 -21" fill="none" stroke="#4d3c32" stroke-width="1.3" stroke-linecap="round"/>
    <!-- Dos figuritas sentadas en su lomo (Mar de Miel detrás, Alejandro delante) -->
    <path d="M-2 -14 C-2 -19 6 -19 6 -14 L6 -7 L-2 -7Z" fill="#f3ead8" stroke="#4a2e1a" stroke-width="1"/>
    <circle cx="2" cy="-21" r="3.4" fill="#1f1a1c"/>
    <path d="M-8 -11 C-8 -16 0 -16 0 -11 L1 -3 L-9 -3Z" fill="#fff4d6" stroke="#4a2e1a" stroke-width="1"/>
    <circle cx="-4" cy="-18" r="3.6" fill="#1a1416"/>
    <path d="M-7 -18 C-10 -12 -9 -5 -6 -1" fill="none" stroke="#1a1416" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="0" cy="-2" r="30" fill="url(#s24-glow)" opacity=".38"/>
  </g>
</g>

<!-- 4. Orilla de arena tibia de San Andrés (y 780–950 completamente calma y clara para texto) -->
<g filter="url(#k-gouache-lite)">
  <path d="M-30 594 C200 572 420 582 600 570 C780 558 900 564 1030 556 L1030 1030 L-30 1030Z" fill="url(#s24-wetsand)"/>
  <path d="M-30 622 C200 600 420 610 600 598 C780 586 900 592 1030 584 L1030 1030 L-30 1030Z" fill="url(#s24-sand)"/>
</g>

<!-- Espuma blanca de las olas en la orilla -->
<path d="M-30 594 C200 572 420 582 600 570 C780 558 900 564 1030 556" fill="none" stroke="#fffdf6" stroke-width="8.5" stroke-linecap="round" opacity=".95"/>
<g transform="translate(-30 585) rotate(-3)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".84"/></g>
<g transform="translate(360 572) rotate(-2)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".84"/></g>
<g transform="translate(720 560) rotate(-2)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".84"/></g>

<!-- Transición sedosa hacia S:[200,780,800,950] completamente limpia y clara -->
<rect x="-30" y="736" width="1060" height="294" fill="url(#s24-sandfade)"/>

<!-- 5. Dos rastros de huellas convergiendo hacia la orilla (y 596–720, holgadas en y 0–760 y lejos de y 780) -->
<g fill="#d6ae72" opacity=".72">
  <!-- Rastro izquierdo (más grande) -->
  <g transform="translate(334 718) rotate(22)"><ellipse rx="7.2" ry="11.5"/><circle cx="-3.8" cy="-13.5" r="2.1"/><circle cx="0" cy="-14.5" r="1.9"/><circle cx="3.8" cy="-13.5" r="1.7"/></g>
  <g transform="translate(356 694) rotate(20)"><ellipse rx="6.8" ry="11"/></g>
  <g transform="translate(382 670) rotate(24)"><ellipse rx="6.5" ry="10.5"/></g>
  <g transform="translate(412 646) rotate(22)"><ellipse rx="6.2" ry="10"/></g>
  <g transform="translate(440 622) rotate(24)"><ellipse rx="5.6" ry="9"/></g>
  <g transform="translate(468 600) rotate(22)"><ellipse rx="5" ry="8"/></g>
  <!-- Rastro derecho (más pequeño), convergiendo lado a lado hacia la orilla -->
  <g transform="translate(626 718) rotate(-20)"><ellipse rx="6.2" ry="10"/><circle cx="-3" cy="-11.5" r="1.9"/><circle cx="0" cy="-12.5" r="1.7"/><circle cx="3" cy="-11.5" r="1.5"/></g>
  <g transform="translate(604 694) rotate(-22)"><ellipse rx="5.9" ry="9.5"/></g>
  <g transform="translate(580 670) rotate(-24)"><ellipse rx="5.7" ry="9.2"/></g>
  <g transform="translate(556 646) rotate(-22)"><ellipse rx="5.4" ry="8.8"/></g>
  <g transform="translate(534 622) rotate(-24)"><ellipse rx="5" ry="8"/></g>
  <g transform="translate(510 600) rotate(-20)"><ellipse rx="4.6" ry="7.4"/></g>
</g>

<!-- 6. Girasol clavado en la arena (despejado de la Abeja Grande en 500,392) -->
<g filter="url(#k-fig)">
  <ellipse cx="382" cy="648" rx="34" ry="10" fill="#c99f68" opacity=".45" filter="url(#k-blur2)"/>
  <use href="#k-pasto" x="348" y="614" width="68" height="34" opacity=".9"/>
  <path d="M380 646 C378 594 366 534 356 478 C350 452 350 434 353 420" fill="none" stroke="#5b3a2a" stroke-width="13" stroke-linecap="round"/>
  <path d="M380 646 C378 594 366 534 356 478 C350 452 350 434 353 420" fill="none" stroke="#5f9a3e" stroke-width="8" stroke-linecap="round"/>
  <path d="M376 638 C374 594 363 536 354 480" fill="none" stroke="#9ccc6e" stroke-width="2" stroke-linecap="round" opacity=".65"/>
  <g transform="translate(369 572) rotate(-62)"><use href="#k-hoja-girasol" x="-36" y="-90" width="72" height="90"/></g>
  <g transform="translate(361 512) rotate(56)"><use href="#k-hoja-girasol" x="-32" y="-80" width="64" height="80"/></g>
  <g transform="translate(355 468) rotate(-52)"><use href="#k-hoja-girasol" x="-24" y="-60" width="48" height="60"/></g>
</g>
<circle cx="353" cy="414" r="110" fill="url(#s24-glow)" opacity=".65"/>
<g transform="translate(353 414)">
  <g class="a-sway">
    <use href="#k-girasol-34" x="-92" y="-92" width="184" height="184" transform="rotate(-12)"/>
  </g>
</g>

<!-- 7. Gorra de cazador tartán miel descansando de lado/3-4 en la arena (~256, 636) con Chispa dormida adentro -->
<ellipse cx="256" cy="672" rx="78" ry="17" fill="#c99f68" opacity=".45" filter="url(#k-blur2)"/>
<g filter="url(#k-fig)">
  <g transform="translate(256 636) rotate(-7)">
    <!-- Visera trasera (izquierda) y visera delantera (derecha) asimétricas de gorra de cazador -->
    <path d="M-86 12 C-76 -4 -52 -10 -36 -2 L-46 18 C-64 20 -78 18 -86 12Z" fill="#c9852a" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-74 10 C-62 12 -52 10 -42 6" fill="none" stroke="#8a5a1e" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M88 6 C76 -10 50 -14 34 -4 L44 18 C64 20 80 15 88 6Z" fill="#c9852a" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M44 8 C58 10 72 8 82 4" fill="none" stroke="#8a5a1e" stroke-width="1.4" stroke-linecap="round"/>
    <!-- Copa de tartán miel acostada -->
    <path d="M-56 12 C-58 -24 -28 -44 2 -44 C32 -44 60 -24 58 12 C52 38 28 44 2 44 C-24 44 -50 38 -56 12Z" fill="url(#s24-tartan)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M0 -44 C-2 -24 -2 -4 0 18" fill="none" stroke="#6b4226" stroke-width="1.8" opacity=".65"/>
    <!-- Orejera delantera caída a un lado + moñito arriba -->
    <path d="M-40 16 C-50 28 -48 42 -36 44 C-24 46 -18 32 -22 18Z" fill="url(#s24-tartan)" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M-2 -44 C-10 -52 -20 -52 -22 -46 C-19 -40 -10 -40 -2 -44Z" fill="#b8741c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M2 -44 C10 -52 20 -52 22 -46 C19 -40 10 -40 2 -44Z" fill="#b8741c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="0" cy="-44" r="3.4" fill="#8a5a1e" stroke="#5b3a2a" stroke-width="1.8"/>
    <!-- Interior crema acogedor donde duerme Chispa -->
    <ellipse cx="4" cy="10" rx="46" ry="23" fill="#f7e6c4" stroke="#5b3a2a" stroke-width="2.4"/>
    <ellipse cx="4" cy="12" rx="38" ry="17" fill="#edd3a1"/>
  </g>
</g>
<!-- Chispa dormida acurrucada adentro de la gorra -->
<use href="#k-chispa-dormida" x="214" y="578" width="90" height="90"/>
<g filter="url(#k-fig)">
  <g transform="translate(256 636) rotate(-7)">
    <!-- Borde frontal de la gorra arropando a Chispa -->
    <path d="M-42 14 C-26 30 -8 34 6 34 C20 34 38 30 50 14 C48 34 26 44 2 44 C-20 44 -38 34 -42 14Z" fill="url(#s24-tartan)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-30 26 C-10 34 18 34 38 26" fill="none" stroke="#f7e6bd" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>
  </g>
</g>

<!-- 8. Lupa de latón tumbada en la arena (~498, 666) concentrando un rayo de sol en un corazón de luz (~572, 708) -->
<ellipse cx="472" cy="683" rx="64" ry="17" fill="#c99f68" opacity=".42" filter="url(#k-blur2)"/>
<g filter="url(#k-fig)">
  <path d="M458 680 L404 704" stroke="#5b3a2a" stroke-width="12.5" stroke-linecap="round"/>
  <path d="M458 680 L404 704" stroke="#7a4a2a" stroke-width="7.8" stroke-linecap="round"/>
  <path d="M456 678 L406 701" stroke="#b07a4a" stroke-width="2" stroke-linecap="round" opacity=".82"/>
  <path d="M460 679 L450 684" stroke="#d4a448" stroke-width="9.5" stroke-linecap="round"/>
  <g transform="translate(498 666) rotate(-14)">
    <ellipse cx="0" cy="0" rx="42" ry="28.5" fill="#f7e8c6" opacity=".42"/>
    <ellipse cx="0" cy="0" rx="42" ry="28.5" fill="url(#s24-glass)"/>
    <ellipse cx="0" cy="0" rx="42" ry="28.5" fill="none" stroke="#5b3a2a" stroke-width="10"/>
    <ellipse cx="0" cy="0" rx="42" ry="28.5" fill="none" stroke="url(#s24-brass)" stroke-width="6"/>
    <ellipse cx="0" cy="-1" rx="39" ry="26" fill="none" stroke="#fff3c6" stroke-width="1.2" opacity=".7"/>
    <path d="M-25 -7 A28 19 0 0 1 -5 -20" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round" opacity=".8"/>
    <circle cx="0" cy="-21" r="2.1" fill="#ffffff" opacity=".82"/>
  </g>
</g>
<!-- Rayo de sol concentrado por la lupa + pequeño corazón de luz cálido en la arena (~572, 708) -->
<path d="M512 666 L544 676 L584 708 L558 712Z" fill="url(#s24-beam)" pointer-events="none"/>
<circle cx="572" cy="708" r="32" fill="url(#s24-heartglow)" opacity=".9" pointer-events="none"/>
<g transform="translate(572 708) rotate(-10) scale(1 .76)" pointer-events="none">
  <path d="M0 14 C-13 5.5 -20 -3 -15 -11 C-11 -17 -3.5 -16 0 -9.5 C3.5 -16 11 -17 15 -11 C20 -3 13 5.5 0 14Z"
        fill="#fff8d4" stroke="#ffd466" stroke-width="2.2" stroke-linejoin="round" opacity=".95"/>
  <path d="M0 9.5 C-8.5 3.8 -13 -2 -10 -7.5 C-7.5 -11.5 -2.8 -10.5 0 -5.8 C2.8 -10.5 7.5 -11.5 10 -7.5 C13 -2 8.5 3.8 0 9.5Z"
        fill="#ffffff" opacity=".92"/>
</g>

<!-- 9. Carta abierta con lacre partido (#7a1f2e), 3 arañazos dorados, sujeta por la caracola (~732, 628) + 3 marquitas en la arena -->
<ellipse cx="722" cy="684" rx="86" ry="21" fill="#c99f68" opacity=".44" filter="url(#k-blur2)"/>
<g filter="url(#k-fig)">
  <g transform="translate(716 662) rotate(-9)">
    <rect x="-64" y="-33" width="128" height="76" rx="3" fill="url(#s24-env)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-64 -33 L0 -66 L64 -33Z" fill="#f3e2be" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M-52 -45 L50 -45 L52 12 L-52 12Z" fill="url(#s24-paper)" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <g fill="none" stroke="#7c6352" stroke-width="1.8" stroke-linecap="round" opacity=".72">
      <path d="M-38 -33 Q-20 -35 -5 -33 M3 -33 Q18 -35 33 -33"/>
      <path d="M-38 -22 Q-17 -24 4 -22 M12 -22 Q25 -23 37 -22"/>
      <path d="M-38 -11 Q-19 -9 2 -11 M10 -11 Q23 -12 35 -11"/>
      <path d="M-38 0 Q-15 -2 10 0"/>
    </g>
    <g fill="#d9962b" opacity=".9">
      <circle cx="-1" cy="-31" r="1.7"/><circle cx="7" cy="-20" r="1.7"/><circle cx="6" cy="-9" r="1.7"/><circle cx="14" cy="1" r="1.7"/>
    </g>
    <path d="M-64 -33 L0 12 L64 -33 L64 43 L-64 43Z" fill="url(#s24-paper)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-62 41 L-14 6 M62 41 L14 6" fill="none" stroke="#d5bc92" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Lacre partido color vino #7a1f2e -->
    <g transform="translate(-8 14)">
      <path d="M-16 -2 C-16 -12 -7 -17 1 -15 C3 -9 -1 -4 2 1 C-1 6 2 11 -1 16 C-11 16 -17 7 -16 -2Z"
            fill="#7a1f2e" stroke="#4e1019" stroke-width="1.8" stroke-linejoin="round"/>
      <g transform="translate(6 2) rotate(12)">
        <path d="M0 -15 C9 -15 17 -8 16 1 C16 10 9 16 0 16 C2 10 -1 5 2 1 C-1 -4 3 -9 0 -15Z"
              fill="#7a1f2e" stroke="#4e1019" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M5 -4 L9 4 M6 0 L11 0" stroke="#e0ad4f" stroke-width="1.4" stroke-linecap="round"/>
      </g>
      <path d="M-10 -3 L-6 5 M-7 -3 L-12 -3" stroke="#e0ad4f" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>
      <path d="M-11 -9 C-9 -12 -5 -13 -2 -12" fill="none" stroke="#a8374a" stroke-width="1.4" stroke-linecap="round"/>
    </g>
    <!-- Tres arañazos dorados de miel diagonales en la esquina del sobre -->
    <g stroke-linecap="round">
      <path d="M24 30 L42 12 M31 34 L49 16 M38 38 L56 20" stroke="#b97a16" stroke-width="3.6" opacity=".45"/>
      <path d="M24 30 L42 12 M31 34 L49 16 M38 38 L56 20" stroke="#f2c144" stroke-width="2.2" opacity=".95"/>
    </g>
  </g>
  <!-- Caracola nacarada de San Andrés sujetando la carta abierta -->
  <g transform="translate(674 568) rotate(-10)">
    <use href="#k-caracola" x="0" y="0" width="134" height="117"/>
    <ellipse cx="52" cy="58" rx="34" ry="20" fill="url(#s24-pearl)"/>
  </g>
</g>

<!-- Tres marquitas finas en la arena junto a la caracola (guiño sutil) -->
<g stroke-linecap="round" opacity=".78">
  <path d="M806 682 L826 664 M815 687 L835 669 M824 692 L844 674" stroke="#c99b60" stroke-width="3.2"/>
  <path d="M807 683 L827 665 M816 688 L836 670 M825 693 L845 675" stroke="#faeccd" stroke-width="1.3"/>
</g>

<!-- 10. Arco dorado con las 3 chispitas doradas de miel volando arriba -->
<path d="M174 282 C258 198 360 144 480 128 C598 112 702 138 802 198" fill="none" stroke="#ffe799" stroke-width="13" stroke-linecap="round" opacity=".45" filter="url(#k-blur4)"/>
<path d="M174 282 C258 198 360 144 480 128 C598 112 702 138 802 198" fill="none" stroke="#f5b841" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 12" opacity=".95"/>

<circle cx="210" cy="262" r="50" fill="url(#s24-glow)"/>
<g class="a-float" style="animation-delay:0s"><use href="#k-chispa-viva" x="182" y="234" width="56" height="56"/></g>

<circle cx="484" cy="130" r="60" fill="url(#s24-glow)"/>
<g class="a-float" style="animation-delay:-1.3s"><use href="#k-chispa-viva" x="451" y="97" width="66" height="66"/></g>

<circle cx="776" cy="192" r="68" fill="url(#s24-glow)"/>
<g class="a-float" style="animation-delay:-2.6s"><use href="#k-chispa-viva" x="738" y="154" width="76" height="76"/></g>

<!-- Destellos dorados en el cielo -->
<g class="a-twinkle" style="animation-delay:0s"><use href="#k-destello" x="326" y="172" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-0.7s"><use href="#k-destello" x="620" y="108" width="22" height="22"/></g>
<g class="a-twinkle" style="animation-delay:-1.4s"><use href="#k-destello" x="858" y="266" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-destello" x="132" y="330" width="18" height="18"/></g>

<rect width="1000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
