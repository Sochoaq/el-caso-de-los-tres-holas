// arte/escenas/p24-contraportada.js — Vista #15 (Pág. 28): Contraportada
// Contratapa recorta y 0–760; pág. 28 coloca "De tres holas a un hogar" en S:[200,780,800,950].
(window.ESCENAS = window.ESCENAS || {})['p24-contraportada'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s24-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#8cd7ed"/>
    <stop offset=".42" stop-color="#c6eeed"/>
    <stop offset=".78" stop-color="#f2f6dc"/>
    <stop offset="1" stop-color="#ffefc2"/>
  </linearGradient>
  <radialGradient id="s24-sunhalo" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff8d6" stop-opacity=".95"/>
    <stop offset=".45" stop-color="#ffe8a3" stop-opacity=".55"/>
    <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s24-sand" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f1d094"/>
    <stop offset=".32" stop-color="#f7e2b6"/>
    <stop offset=".62" stop-color="#fbf0d6"/>
    <stop offset="1" stop-color="#fdf6e6"/>
  </linearGradient>
  <linearGradient id="s24-sandfade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fbf0d7" stop-opacity="0"/>
    <stop offset=".35" stop-color="#fbf0d7" stop-opacity=".65"/>
    <stop offset="1" stop-color="#fdf6e6" stop-opacity=".95"/>
  </linearGradient>
  <linearGradient id="s24-wetsand" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e4be82"/>
    <stop offset="1" stop-color="#f1d094"/>
  </linearGradient>
  <radialGradient id="s24-glow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff4bf" stop-opacity=".95"/>
    <stop offset=".55" stop-color="#ffd96b" stop-opacity=".35"/>
    <stop offset="1" stop-color="#fff3c0" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s24-dune" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#f6e0b4"/>
    <stop offset=".7" stop-color="#ebd09c"/>
    <stop offset="1" stop-color="#e5c58e" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s24-pearl" cx=".4" cy=".4" r=".5">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".65"/>
    <stop offset=".5" stop-color="#ffeef4" stop-opacity=".28"/>
    <stop offset="1" stop-color="#ffeef4" stop-opacity="0"/>
  </radialGradient>
</defs>

<!-- 1. Cielo radiante de San Andrés (sin manchas grises) + Mar de los Siete Colores -->
<rect x="-30" y="-30" width="1060" height="510" fill="url(#s24-sky)"/>
<circle cx="470" cy="340" r="350" fill="url(#s24-sunhalo)"/>

<!-- Base marina limpia sin desplazamientos en la línea del horizonte -->
<rect x="-30" y="442" width="1060" height="190" fill="#176b9e"/>
<g filter="url(#k-gouache-lite)">
  <!-- Bandas sedosas del Mar de los Siete Colores (y 462–585) -->
  <path d="M-30 466 Q240 459 510 467 T1030 464 L1030 640 L-30 640Z" fill="#0fa3b1"/>
  <path d="M-30 498 Q260 491 520 500 T1030 496 L1030 640 L-30 640Z" fill="#32c9d2"/>
  <path d="M-30 534 Q250 526 510 536 T1030 530 L1030 640 L-30 640Z" fill="#78e3eb"/>
  <path d="M-30 564 Q240 556 520 566 T1030 560 L1030 640 L-30 640Z" fill="#bbf5ed"/>
  <path d="M-30 466 Q240 459 510 467 T1030 464 M-30 498 Q260 491 520 500 T1030 496 M-30 534 Q250 526 510 536 T1030 530"
        fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".28"/>
</g>

<!-- Nubes pintadas en deriva suave -->
<g class="a-drift"><use href="#k-nube-1" x="72" y="72" width="240" height="128" opacity=".8"/></g>
<g class="a-drift" style="animation-delay:-16s"><use href="#k-nube-2" x="712" y="132" width="200" height="92" opacity=".75"/></g>

<!-- Cayo soleado lejano con palmeras en el horizonte derecho -->
<g filter="url(#k-soft)" opacity=".65">
  <path d="M726 444 C758 426 838 424 892 444Z" fill="#709c90"/>
  <path d="M798 430 C800 412 796 400 802 390 M802 390 q-16 2 -22 10 M802 390 q16 0 22 8 M802 390 q-6 -12 -18 -12 M802 390 q8 -12 20 -10"
        stroke="#5d8a7e" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M824 432 C826 418 823 408 828 400 M828 400 q-13 2 -18 8 M828 400 q13 0 18 7"
        stroke="#5d8a7e" stroke-width="2.8" fill="none" stroke-linecap="round"/>
</g>

<!-- Destellos suaves sobre el agua turquesa -->
<g fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity=".55">
  <path d="M130 485 q20 -3 40 0"/><path d="M290 522 q26 -3 52 0"/><path d="M680 492 q24 -3 48 0"/><path d="M810 540 q22 -3 44 0"/>
</g>

<!-- 2. Orilla de arena tibia de San Andrés (y 780–950 calma y clara para el texto) -->
<g filter="url(#k-gouache-lite)">
  <path d="M-30 606 C200 578 420 588 600 574 C780 562 900 568 1030 558 L1030 1030 L-30 1030Z" fill="url(#s24-wetsand)"/>
  <path d="M-30 630 C200 606 420 616 600 602 C780 590 900 596 1030 586 L1030 1030 L-30 1030Z" fill="url(#s24-sand)"/>
</g>

<!-- Espuma blanca de las olas en la orilla -->
<path d="M-30 606 C200 578 420 588 600 574 C780 562 900 568 1030 558" fill="none" stroke="#fffdf6" stroke-width="9" stroke-linecap="round" opacity=".95"/>
<g transform="translate(-30 596) rotate(-3)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>
<g transform="translate(360 580) rotate(-2)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>
<g transform="translate(720 564) rotate(-2)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>

<!-- Zona calma S:[200,780,800,950] con transición degradada sin corte -->
<rect x="-30" y="690" width="1060" height="340" fill="url(#s24-sandfade)"/>

<!-- Duna tibia suave bajo el girasol y la caracola (respirando holgadamente dentro de y 0–760) -->
<ellipse cx="520" cy="676" rx="260" ry="42" fill="url(#s24-dune)"/>
<ellipse cx="468" cy="682" rx="48" ry="12" fill="#cfa972" opacity=".45" filter="url(#k-blur2)"/>
<ellipse cx="614" cy="690" rx="76" ry="15" fill="#cfa972" opacity=".4" filter="url(#k-blur2)"/>

<!-- 3. Emblema central (y 210–720, holgado tanto en contratapa como en pág. 28): Girasol + Caracola + Estrella de mar -->
<g filter="url(#k-fig)">
  <!-- Pastito costero sutil en la base del girasol -->
  <use href="#k-pasto" x="424" y="644" width="84" height="42" opacity=".9"/>
  <!-- Tallo curvo orgánico del girasol -->
  <path d="M468 682 C476 610 462 528 452 442 C448 412 452 388 462 370" fill="none" stroke="#5b3a2a" stroke-width="15" stroke-linecap="round"/>
  <path d="M468 682 C476 610 462 528 452 442 C448 412 452 388 462 370" fill="none" stroke="#5f9a3e" stroke-width="9.5" stroke-linecap="round"/>
  <path d="M464 674 C471 610 458 530 449 446" fill="none" stroke="#9ccc6e" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>
  <!-- Hojas exuberantes del girasol -->
  <g transform="translate(462 584) rotate(-62)"><use href="#k-hoja-girasol" x="-46" y="-114" width="92" height="114"/></g>
  <g transform="translate(458 504) rotate(56)"><use href="#k-hoja-girasol" x="-40" y="-100" width="80" height="100"/></g>
  <g transform="translate(460 448) rotate(-52)"><use href="#k-hoja-girasol" x="-30" y="-76" width="60" height="76"/></g>
</g>

<!-- Halo cálido detrás de la flor del girasol -->
<circle cx="470" cy="356" r="145" fill="url(#s24-glow)" opacity=".75"/>
<g transform="translate(470 356)">
  <g class="a-sway">
    <use href="#k-girasol-34" x="-125" y="-125" width="250" height="250" transform="rotate(-12)"/>
  </g>
</g>

<!-- Caracola nacarada de San Andrés junto al girasol -->
<g filter="url(#k-fig)">
  <g transform="translate(534 576) rotate(-14)">
    <use href="#k-caracola" x="0" y="0" width="176" height="154"/>
    <ellipse cx="66" cy="76" rx="46" ry="26" fill="url(#s24-pearl)"/>
  </g>
</g>

<!-- Estrella de mar coral y conchita nacarada sobre la arena -->
<g filter="url(#k-fig)">
  <g transform="translate(352 676) rotate(-12)">
    <path d="M0 -18 L5.5 -5.5 L18.5 -5.5 L8 3 L12 16.5 L0 8 L-12 16.5 L-8 3 L-18.5 -5.5 L-5.5 -5.5Z" fill="#f29c78" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="2.2" fill="#fff0e0"/>
    <circle cx="-6" cy="-2" r="1.2" fill="#fff0e0" opacity=".8"/><circle cx="6" cy="-2" r="1.2" fill="#fff0e0" opacity=".8"/>
  </g>
  <g transform="translate(766 668)">
    <path d="M-15 6 C-15 -11 15 -11 15 6Z" fill="#f8cbc2" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M0 6 L0 -6 M-7 6 L-4 -5 M7 6 L4 -5" stroke="#d99a8e" stroke-width="1.6" stroke-linecap="round"/>
  </g>
</g>

<!-- 4. Arco dorado de polvo de estrellas con las 3 chispitas de miel ("De tres holas a un hogar") -->
<path d="M170 296 C250 212 348 158 465 138 C584 118 692 142 794 202" fill="none" stroke="#ffe799" stroke-width="14" stroke-linecap="round" opacity=".45" filter="url(#k-blur4)"/>
<path d="M170 296 C250 212 348 158 465 138 C584 118 692 142 794 202" fill="none" stroke="#f5b841" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 12" opacity=".95"/>

<circle cx="206" cy="276" r="52" fill="url(#s24-glow)"/>
<g class="a-float" style="animation-delay:0s"><use href="#k-chispa-viva" x="178" y="248" width="56" height="56"/></g>

<circle cx="472" cy="138" r="62" fill="url(#s24-glow)"/>
<g class="a-float" style="animation-delay:-1.3s"><use href="#k-chispa-viva" x="438" y="104" width="68" height="68"/></g>

<circle cx="774" cy="196" r="72" fill="url(#s24-glow)"/>
<g class="a-float" style="animation-delay:-2.6s"><use href="#k-chispa-viva" x="734" y="156" width="80" height="80"/></g>

<!-- Destellos dorados en el cielo -->
<g class="a-twinkle" style="animation-delay:0s"><use href="#k-destello" x="318" y="182" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-0.7s"><use href="#k-destello" x="614" y="112" width="22" height="22"/></g>
<g class="a-twinkle" style="animation-delay:-1.4s"><use href="#k-destello" x="854" y="276" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-destello" x="128" y="346" width="18" height="18"/></g>

<rect width="1000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
