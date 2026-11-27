// arte/escenas/p19a-nadar-distancia.js — Vista 16 (Págs. 31–32 · Acto III)
// Tema: Aprender a nadar bajo dos lunas bioluminiscentes + barca laboral, faro del hogar y linterna contra la fiebre.
(window.ESCENAS = window.ESCENAS || {})['p19a-nadar-distancia'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <!-- Cielo nocturno profundo aterciopelado estilo Life of Pi -->
  <linearGradient id="s19a-sky" x1="0" y1="0" x2="1" y2=".75">
    <stop offset="0" stop-color="#071128"/>
    <stop offset=".42" stop-color="#0c1e40"/>
    <stop offset=".75" stop-color="#143159"/>
    <stop offset=".92" stop-color="#284369"/>
    <stop offset="1" stop-color="#615266"/>
  </linearGradient>
  <radialGradient id="s19a-dawn-sun" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff8d6" stop-opacity=".95"/>
    <stop offset=".3" stop-color="#ffd573" stop-opacity=".72"/>
    <stop offset=".65" stop-color="#ff9f68" stop-opacity=".32"/>
    <stop offset="1" stop-color="#ff9f68" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s19a-moon-glow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fffbe6" stop-opacity=".92"/>
    <stop offset=".35" stop-color="#cceeff" stop-opacity=".42"/>
    <stop offset=".72" stop-color="#72ddf7" stop-opacity=".14"/>
    <stop offset="1" stop-color="#0c1e40" stop-opacity="0"/>
  </radialGradient>

  <!-- Océano nocturno profundo: bioluminiscente izquierda/centro, oscuro y calmo en zona R -->
  <linearGradient id="s19a-sea-base" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#092444"/>
    <stop offset=".45" stop-color="#081f3c"/>
    <stop offset=".78" stop-color="#061630"/>
    <stop offset="1" stop-color="#040f24"/>
  </linearGradient>
  <linearGradient id="s19a-horizon-sheen" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1d5f8c" stop-opacity=".42"/>
    <stop offset=".45" stop-color="#14446b" stop-opacity=".22"/>
    <stop offset="1" stop-color="#081f3c" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="s19a-bio-pool" cx=".45" cy=".5" r=".5">
    <stop offset="0" stop-color="#72ddf7" stop-opacity=".5"/>
    <stop offset=".45" stop-color="#0fa3b1" stop-opacity=".32"/>
    <stop offset=".78" stop-color="#f5b841" stop-opacity=".12"/>
    <stop offset="1" stop-color="#081f3c" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s19a-bio-honey" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffe79e" stop-opacity=".72"/>
    <stop offset=".45" stop-color="#f5b841" stop-opacity=".3"/>
    <stop offset="1" stop-color="#f5b841" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s19a-bio-aqua" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#b8fbff" stop-opacity=".78"/>
    <stop offset=".45" stop-color="#3ad6e8" stop-opacity=".32"/>
    <stop offset="1" stop-color="#0fa3b1" stop-opacity="0"/>
  </radialGradient>

  <!-- Haz de luz del faro del hogar -->
  <linearGradient id="s19a-beam" x1="1" y1=".15" x2="0" y2=".85">
    <stop offset="0" stop-color="#fff8d6" stop-opacity=".82"/>
    <stop offset=".35" stop-color="#ffd56b" stop-opacity=".42"/>
    <stop offset=".75" stop-color="#f5b841" stop-opacity=".14"/>
    <stop offset="1" stop-color="#f5b841" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="s19a-lantern-ray" x1=".7" y1="1" x2=".1" y2="0">
    <stop offset="0" stop-color="#fff6c9" stop-opacity=".82"/>
    <stop offset=".5" stop-color="#ffd166" stop-opacity=".32"/>
    <stop offset="1" stop-color="#ffbb55" stop-opacity="0"/>
  </linearGradient>

  <!-- Barca de madera y papel dorado -->
  <linearGradient id="s19a-wood" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#a86d48"/>
    <stop offset=".55" stop-color="#855132"/>
    <stop offset="1" stop-color="#5b3420"/>
  </linearGradient>
  <linearGradient id="s19a-paper-sail" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fff4c8"/>
    <stop offset=".55" stop-color="#f7c85c"/>
    <stop offset="1" stop-color="#d89228"/>
  </linearGradient>

  <!-- Faro casita y orilla -->
  <linearGradient id="s19a-cliff" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#48784e"/>
    <stop offset=".45" stop-color="#2c4f3d"/>
    <stop offset="1" stop-color="#142938"/>
  </linearGradient>
  <linearGradient id="s19a-tower" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#f8e8c8"/>
    <stop offset=".6" stop-color="#e5caa0"/>
    <stop offset="1" stop-color="#b69168"/>
  </linearGradient>

  <!-- Nube de fiebre disipándose -->
  <linearGradient id="s19a-fever-cloud" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2a2b4a"/>
    <stop offset=".58" stop-color="#4b4270"/>
    <stop offset="1" stop-color="#a68a98" stop-opacity=".4"/>
  </linearGradient>

  <!-- Recorte curvo suave en la línea de flotación (y=552) -->
  <clipPath id="s19a-mar-water">
    <path d="M180 320 L540 320 L540 554 Q360 562 180 554 Z"/>
  </clipPath>
  <clipPath id="s19a-ale-water">
    <path d="M460 320 L920 320 L920 556 Q690 564 460 556 Z"/>
  </clipPath>
</defs>

<!-- 1. FONDO LEJANO ATERCIOPELADO (sin bandas bruscas; zona L y zona R completamente oscuras y serenas) -->
<rect x="-30" y="-30" width="2060" height="440" fill="url(#s19a-sky)"/>
<ellipse cx="1920" cy="240" rx="360" ry="240" fill="url(#s19a-dawn-sun)"/>
<path d="M-30 398 C350 392 780 400 1000 398 C1260 394 1640 392 2030 394 L2030 1030 L-30 1030Z" fill="url(#s19a-sea-base)"/>
<rect x="-30" y="394" width="2060" height="48" fill="url(#s19a-horizon-sheen)"/>

<!-- Sutiles olas pintadas en el océano nocturno (ahusadas suavemente, sin cortes ni contraste en R) -->
<g filter="url(#k-soft)" opacity=".32">
  <path d="M-20 478 C220 458 460 488 740 472 C980 458 1220 482 1460 476 C1220 504 960 492 720 510 C440 526 200 496 -20 508Z" fill="#133d63"/>
  <path d="M60 612 C280 588 520 618 820 598 C1020 584 1180 602 1320 606 C1140 628 980 620 790 638 C510 656 270 624 60 632Z" fill="#0f3458"/>
</g>

<!-- 2. PLANO MEDIO ACUÁTICO: BIOLUMINISCENCIA ESTILO LIFE OF PI (x 60..1240, dejando zona R pura y oscura) -->
<g filter="url(#k-gouache-lite)">
  <ellipse cx="520" cy="635" rx="460" ry="225" fill="url(#s19a-bio-pool)"/>
  <ellipse cx="470" cy="565" rx="235" ry="96" fill="url(#s19a-bio-honey)" opacity=".72"/>
  <ellipse cx="780" cy="685" rx="260" ry="110" fill="url(#s19a-bio-aqua)" opacity=".44"/>

  <!-- Espiral bioluminiscente bajo la superficie -->
  <path d="M90 790 C220 710 420 740 530 820 C650 905 830 885 950 790 C1040 720 1120 700 1200 725"
        fill="none" stroke="#18b4c4" stroke-width="26" stroke-linecap="round" opacity=".24"/>
  <path d="M120 798 C250 725 430 752 540 825 C660 900 820 880 945 796"
        fill="none" stroke="#72ddf7" stroke-width="8" stroke-linecap="round" opacity=".46"/>
  <path d="M230 685 C340 645 480 658 585 705 C690 752 805 744 895 690"
        fill="none" stroke="#f5b841" stroke-width="6" stroke-linecap="round" opacity=".38"/>

  <!-- Easter Egg: Silueta sutil de mantarraya hecha de estrellas y miel bajo las olas -->
  <g opacity=".44">
    <path d="M350 855 C410 818 465 785 505 782 C540 780 578 818 655 832 C610 858 560 885 520 888 C475 892 435 872 350 855Z"
          fill="#2ad1df" stroke="#8ff7ff" stroke-width="2.5"/>
    <path d="M515 886 C548 912 588 928 638 934" fill="none" stroke="#ffd875" stroke-width="3" stroke-linecap="round"/>
  </g>
</g>

<!-- Estrellas tenues fuera de las zonas de texto -->
<g opacity=".58">
  <circle cx="660" cy="92" r="1.6" fill="#fff8de"/>
  <circle cx="710" cy="275" r="1.4" fill="#d9f7ff"/>
  <circle cx="915" cy="95" r="1.8" fill="#fff8de"/>
  <circle cx="940" cy="240" r="1.5" fill="#d9f7ff"/>
  <circle cx="1110" cy="110" r="1.7" fill="#fff8de"/>
  <circle cx="1230" cy="185" r="1.5" fill="#d9f7ff"/>
  <circle cx="1350" cy="105" r="1.8" fill="#fff8de"/>
  <circle cx="1450" cy="82" r="1.4" fill="#fff8de"/>
</g>
<g class="a-twinkle" style="animation-delay:-.4s"><use href="#k-destello" x="670" y="150" width="18" height="18" opacity=".7"/></g>
<g class="a-twinkle" style="animation-delay:-1.4s"><use href="#k-destello" x="920" y="160" width="16" height="16" opacity=".65"/></g>
<g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-destello" x="1280" y="120" width="20" height="20" opacity=".7"/></g>

<!-- 3. DOS LUNAS PLATEADAS GEMELAS (los dos meses del curso, fuera de L y del lomo) -->
<g id="s19a-twin-moons">
  <circle cx="755" cy="150" r="78" fill="url(#s19a-moon-glow)" opacity=".85"/>
  <circle cx="755" cy="150" r="32" fill="#f8fbff" filter="url(#k-glow)" opacity=".92"/>
  <circle cx="755" cy="150" r="31" fill="#f7f9ff" stroke="#d5e9f7" stroke-width="1.5"/>
  <circle cx="766" cy="158" r="5.5" fill="#dbe8f5" opacity=".55"/>
  <circle cx="745" cy="160" r="3.5" fill="#dbe8f5" opacity=".45"/>

  <circle cx="868" cy="178" r="70" fill="url(#s19a-moon-glow)" opacity=".8"/>
  <circle cx="868" cy="178" r="28" fill="#fff9e8" filter="url(#k-glow)" opacity=".9"/>
  <circle cx="868" cy="178" r="27" fill="#fffaf0" stroke="#e9dec4" stroke-width="1.5"/>
  <circle cx="859" cy="171" r="4.8" fill="#e8dcc0" opacity=".5"/>
  <circle cx="876" cy="186" r="6" fill="#e8dcc0" opacity=".45"/>

  <!-- Reflejo suave y brillante de las dos lunas sobre el agua (sin rayas oscuras!) -->
  <g filter="url(#k-blur4)" opacity=".55">
    <ellipse cx="755" cy="422" rx="28" ry="6" fill="#e4f6ff"/>
    <ellipse cx="755" cy="442" rx="18" ry="4" fill="#cceeff"/>
    <ellipse cx="868" cy="424" rx="24" ry="5" fill="#fff4d4"/>
    <ellipse cx="868" cy="444" rx="15" ry="3.5" fill="#ffe79e"/>
  </g>
</g>

<!-- 4. ORILLA DERECHA, FARO CASITA-GIRASOL, ARCOÍRIS TIBIO Y 3 HERMANITOS (encima de y=645 para respetar R!) -->
<g id="s19a-right-shore">
  <circle cx="1925" cy="250" r="68" fill="#fff5cc" filter="url(#k-glow)" opacity=".92"/>
  <circle cx="1925" cy="250" r="44" fill="url(#k-sun)"/>

  <!-- Arcoíris tibio suave protegiendo la orilla -->
  <g filter="url(#k-soft)" opacity=".82">
    <path d="M1505 465 C1545 315 1680 250 1815 268 C1900 280 1955 325 1985 385"
          fill="none" stroke="#ff9f68" stroke-width="13" stroke-linecap="round" opacity=".58"/>
    <path d="M1516 472 C1555 328 1684 265 1812 282 C1892 293 1945 335 1974 392"
          fill="none" stroke="#ffd86b" stroke-width="12" stroke-linecap="round" opacity=".68"/>
    <path d="M1527 479 C1565 341 1688 280 1809 296 C1884 306 1934 345 1962 398"
          fill="none" stroke="#8cf0dc" stroke-width="11" stroke-linecap="round" opacity=".56"/>
  </g>

  <!-- Acantilado / orilla verde-cálida del hogar (suavemente asentada en y=486..625, muy encima de R y=660) -->
  <g filter="url(#k-gouache-lite)">
    <path d="M1475 568 C1535 514 1625 488 1720 486 C1820 484 1920 498 2025 522 L2025 630 C1915 622 1775 620 1645 620 C1550 620 1492 606 1465 588Z"
          fill="url(#s19a-cliff)"/>
    <path d="M1535 544 C1635 516 1775 514 1945 538 C1865 566 1685 572 1535 544Z"
          fill="#629c58" opacity=".48"/>
  </g>
  <!-- Espuma suave junto al acantilado -->
  <path d="M1468 594 q36 -6 72 0 t72 2 t72 -2 t72 2" fill="none" stroke="#89dce6" stroke-width="2.8" stroke-linecap="round" opacity=".45"/>

  <!-- Faro dorado en forma de casita-girasol -->
  <g filter="url(#k-fig)">
    <path d="M1678 498 L1686 420 L1762 420 L1770 498 C1740 506 1705 506 1678 498Z"
          fill="#f4dfc0" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M1666 424 L1724 388 L1782 424Z" fill="#d97b43" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="1742" cy="460" r="13" fill="#ffe188" stroke="#5b3a2a" stroke-width="2.5"/>
    <path d="M1742 447 L1742 473 M1729 460 L1755 460" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M1696 498 L1696 462 C1696 452 1716 452 1716 462 L1716 498Z" fill="#8c5a3c" stroke="#5b3a2a" stroke-width="2.5"/>

    <path d="M1694 402 L1702 308 L1746 308 L1754 402Z" fill="url(#s19a-tower)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M1698 368 L1750 368 M1700 338 L1748 338" stroke="#d97b43" stroke-width="9" opacity=".75"/>
    <rect x="1692" y="302" width="64" height="10" rx="4" fill="#6b4226" stroke="#5b3a2a" stroke-width="2.5"/>
    <g transform="translate(1724 275)">
      <circle cx="0" cy="-24" r="7" fill="#f7c631" stroke="#5b3a2a" stroke-width="2"/>
      <circle cx="20" cy="-14" r="7" fill="#f7c631" stroke="#5b3a2a" stroke-width="2"/>
      <circle cx="22" cy="10" r="7" fill="#f7c631" stroke="#5b3a2a" stroke-width="2"/>
      <circle cx="-20" cy="-14" r="7" fill="#f7c631" stroke="#5b3a2a" stroke-width="2"/>
      <circle cx="-22" cy="10" r="7" fill="#f7c631" stroke="#5b3a2a" stroke-width="2"/>
      <rect x="-20" y="-22" width="40" height="44" rx="10" fill="#fff6cf" stroke="#5b3a2a" stroke-width="2.8"/>
      <path d="M0 11 C-11 2 -14 -7 -7 -12 C-2 -15 0 -9 0 -9 C0 -9 2 -15 7 -12 C14 -7 11 2 0 11Z"
            fill="#f5b841" stroke="#b86b18" stroke-width="1.8"/>
    </g>
    <path d="M1698 254 C1704 232 1744 232 1750 254Z" fill="#d97b43" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="1724" cy="232" r="5" fill="#f7c631" stroke="#5b3a2a" stroke-width="2"/>
  </g>

  <!-- Tres niñitos pequeñitos (hermanitos sanos, contentos y a salvo bajo el arcoíris tibio) -->
  <g id="s19a-three-siblings" filter="url(#k-fig)">
    <g transform="translate(1788 475)">
      <path d="M-8 14 L8 14 L12 42 L-12 42Z" fill="#4e598c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-4 42 L-4 58 M4 42 L4 58" stroke="#5b3a2a" stroke-width="3" stroke-linecap="round"/>
      <path d="M-8 20 L-18 6 M8 20 L16 30" stroke="#e5b899" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="0" cy="4" r="10.5" fill="#e5b899" stroke="#5b3a2a" stroke-width="2.2"/>
      <path d="M-11 2 C-11 -9 11 -9 11 2 C12 10 10 18 8 22 L4 12 L-4 12 L-8 22 C-10 18 -12 10 -11 2Z" fill="#1b1619"/>
      <circle cx="-3.5" cy="4" r="1.4" fill="#2b1d16"/><circle cx="3.5" cy="4" r="1.4" fill="#2b1d16"/>
      <path d="M-3 8 Q0 11 3 8" fill="none" stroke="#5b3a2a" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <g transform="translate(1826 485)">
      <path d="M-4 14 C-18 2 -20 22 -5 24 M4 14 C18 2 20 22 5 24" fill="#e8fbff" stroke="#8bc8d6" stroke-width="1.5" opacity=".88"/>
      <path d="M-7 12 L7 12 L13 38 L-13 38Z" fill="#fffdf6" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-4 38 L-5 52 M4 38 L5 52" stroke="#5b3a2a" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M-6 18 L-16 8 M6 18 L16 8" stroke="#dfba9d" stroke-width="3" stroke-linecap="round"/>
      <circle cx="0" cy="3" r="9.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
      <path d="M-9 1 C-9 -8 9 -8 9 1 C9 5 6 4 0 4 C-6 4 -9 5 -9 1Z" fill="#1a1518"/>
      <circle cx="-3" cy="3" r="1.3" fill="#2b1d16"/><circle cx="3" cy="3" r="1.3" fill="#2b1d16"/>
      <path d="M-2.5 7 Q0 9.5 2.5 7" fill="none" stroke="#5b3a2a" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <g transform="translate(1864 480)">
      <path d="M-8 14 L8 14 L9 38 L-9 38Z" fill="#a83b3b" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-4 38 L-4 54 M4 38 L4 54" stroke="#5b3a2a" stroke-width="3" stroke-linecap="round"/>
      <path d="M-8 20 L-16 30 M8 20 L18 6" stroke="#f0c8a8" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="0" cy="4" r="10" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2.2"/>
      <path d="M-10 2 C-10 -9 10 -9 10 2 C7 -1 3 0 0 1 C-3 0 -7 -1 -10 2Z" fill="#241c1a"/>
      <circle cx="-3.5" cy="4" r="3" fill="none" stroke="#3b2820" stroke-width="1.4"/>
      <circle cx="3.5" cy="4" r="3" fill="none" stroke="#3b2820" stroke-width="1.4"/>
      <path d="M-2.5 8.2 Q0 10.5 2.5 8.2" fill="none" stroke="#5b3a2a" stroke-width="1.5" stroke-linecap="round"/>
    </g>
  </g>
</g>

<!-- 5. HAZ CONTINUO DEL FARO SUAVE Y LUMINOSO + LINTERNA DISIPANDO LA NUBE DE FIEBRE -->
<g filter="url(#k-soft)">
  <polygon points="1720,268 1720,292 1285,560 1125,480" fill="url(#s19a-beam)"/>
  <polygon points="1712,268 1560,115 1395,220 1680,288" fill="url(#s19a-lantern-ray)" opacity=".88"/>
</g>
<!-- Hilo dorado suave cruzando el lomo sobre la superficie del mar (sin rayas rígidas) -->
<path d="M1210 518 C1100 502 1000 498 890 520" fill="none" stroke="#ffd870" stroke-width="6" filter="url(#k-blur4)" opacity=".32"/>
<g class="a-glow"><circle cx="1724" cy="275" r="54" fill="url(#s19a-honey-glow)" opacity=".88"/></g>

<!-- Nubecita oscura de fiebre disipándose suavemente en gotitas de estrella -->
<g id="s19a-fever-cloud-group">
  <g class="a-drift" style="animation-delay:-8s">
    <g filter="url(#k-soft)">
      <path d="M1430 220 C1408 220 1396 202 1405 186 C1412 174 1425 170 1435 174 C1444 152 1472 144 1495 156 C1514 146 1542 154 1550 176 C1568 176 1578 192 1570 208 C1562 222 1544 224 1528 222 Z"
            fill="url(#s19a-fever-cloud)" opacity=".85"/>
    </g>
    <path d="M1535 174 C1560 178 1574 198 1554 218" fill="none" stroke="#ffe28a" stroke-width="3.6" stroke-linecap="round" opacity=".82"/>
  </g>
  <g class="a-twinkle" style="animation-delay:-.3s"><use href="#k-estrella" x="1480" y="258" width="20" height="20" opacity=".9"/></g>
  <g class="a-twinkle" style="animation-delay:-1.1s"><use href="#k-destello" x="1535" y="295" width="22" height="22" opacity=".85"/></g>
  <g class="a-twinkle" style="animation-delay:-1.9s"><use href="#k-estrella" x="1440" y="320" width="16" height="16" opacity=".8"/></g>
  <g class="a-twinkle" style="animation-delay:-2.5s"><use href="#k-destello" x="1575" y="245" width="24" height="24" opacity=".9"/></g>
  <g class="a-twinkle" style="animation-delay:-.8s"><use href="#k-estrella" x="1605" y="340" width="18" height="18" opacity=".82"/></g>
</g>

<!-- 6. BARCA DE MADERA Y PAPEL DORADO CON ALEJANDRO (x 1075..1355, y 390..595) -->
<g transform="translate(1210 510)">
  <g class="a-bob" style="animation-delay:-1.5s">
    <g filter="url(#k-fig)">
      <ellipse cx="0" cy="48" rx="118" ry="18" fill="#061228" opacity=".55"/>
      <ellipse cx="10" cy="44" rx="95" ry="12" fill="#f5b841" opacity=".2"/>

      <line x1="-18" y1="-92" x2="-18" y2="12" stroke="#5b3a2a" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M-16 -88 L46 -12 L-16 0Z" fill="url(#s19a-paper-sail)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-16 -88 L6 -14 L-16 0" fill="#fff9e2" opacity=".45"/>
      <path d="M-20 -78 L-58 -24 L-20 -10Z" fill="#f7c85c" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>

      <g transform="translate(-14 -88) scale(.42)">
        <path d="M84 195 C88 158 96 142 120 142 C144 142 152 158 156 195 L164 256 L78 256Z"
              fill="#3d5278" stroke="#5b3a2a" stroke-width="4" stroke-linejoin="round"/>
        <path d="M108 118 L132 118 L133 152 Q120 160 107 152Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3.5"/>
        <path d="M142 156 C166 172 184 192 198 206 L186 220 C168 206 150 188 134 174Z"
              fill="#e2b796" stroke="#5b3a2a" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="186" cy="206" r="7" fill="#c9ccd1" stroke="#5b3a2a" stroke-width="2"/>
        <path d="M86 164 C76 190 88 214 118 228 L128 212 C106 202 98 188 104 170Z"
              fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M114 218 Q122 214 125 224" fill="none" stroke="#1f1a1c" stroke-width="6" stroke-linecap="round"/>
        <use href="#k-ale-head-34-tierno" x="0" y="-44" width="240" height="280"/>
      </g>

      <path d="M18 -4 L-36 58" stroke="#8c5a3c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-42" cy="64" rx="14" ry="6" transform="rotate(-48 -42 64)" fill="#a86d48" stroke="#5b3a2a" stroke-width="2.4"/>

      <g transform="translate(76 -10)">
        <line x1="0" y1="-12" x2="0" y2="2" stroke="#5b3a2a" stroke-width="2.2"/>
        <rect x="-9" y="2" width="18" height="22" rx="4" fill="#fff3b8" stroke="#5b3a2a" stroke-width="2.2"/>
        <ellipse cx="0" cy="13" rx="4.5" ry="3.2" fill="#d9962b"/>
      </g>

      <path d="M-112 6 C-72 16 68 16 116 4 C102 34 78 44 0 46 C-76 44 -98 34 -112 6Z"
            fill="url(#s19a-wood)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-100 12 C-45 20 50 20 102 10" fill="none" stroke="#c88d62" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M72 8 L116 4 L92 26 Z" fill="#f7c85c" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-112 6 L-76 8 L-92 24 Z" fill="#f7c85c" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    </g>
    <path d="M-126 48 q34 -6 68 0 t68 0 t68 0" fill="none" stroke="#ffe188" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
  </g>
</g>

<!-- 7. PAREJA EN EL MAR BIOLUMINISCENTE (cabezas debajo de L y1=390; barbilla de Alejandro arriba de sus brazos!) -->
<g id="s19a-couple-main" filter="url(#k-fig)">
  <!-- Anillos de luz en el agua -->
  <ellipse cx="365" cy="554" rx="115" ry="26" fill="none" stroke="#8ff7ff" stroke-width="3" opacity=".72"/>
  <ellipse cx="365" cy="558" rx="152" ry="34" fill="none" stroke="#ffd875" stroke-width="2" opacity=".5"/>
  <ellipse cx="648" cy="556" rx="164" ry="32" fill="none" stroke="#8ff7ff" stroke-width="3" opacity=".72"/>
  <ellipse cx="660" cy="560" rx="212" ry="40" fill="none" stroke="#f5b841" stroke-width="2" opacity=".45"/>

  <!-- MAR DE MIEL (corona y=397, barbilla y=512, hombros/brazos y=528..556) -->
  <g clip-path="url(#s19a-mar-water)">
    <use href="#k-mar-hair-back" x="275" y="365" width="182" height="365"/>
    <g transform="translate(275 365) scale(.76)">
      <path d="M110 174 L130 174 L131 224 Q120 232 109 224Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3"/>
      <path d="M84 224 C102 212 138 212 156 224 L164 278 L76 278Z" fill="#231c22" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M106 226 Q120 244 134 226" fill="none" stroke="#e3b23c" stroke-width="1.6"/>
      <circle cx="120" cy="236" r="2.2" fill="#f3cf6a"/>
    </g>
    <use href="#k-mar-head-34-tierna" x="275" y="365" width="182" height="213"/>
  </g>

  <!-- Brazo IZQUIERDO de Mar de Miel (su lado más alejado) con moña negra -->
  <path d="M392 528 C432 534 468 534 504 528 L506 543 C468 550 430 550 388 543Z"
        fill="#c9a082" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M489 529 Q493 537 490 545" fill="none" stroke="#1f1a1c" stroke-width="4.4" stroke-linecap="round"/>

  <!-- ALEJANDRO flotando alegre (corona y=399, barbilla y=514, hombros y=526..556 — brazos bien debajo de su barbilla!) -->
  <g clip-path="url(#s19a-ale-water)">
    <!-- Piernas y torso flotando suavemente hacia la derecha -->
    <path d="M604 532 C652 518 712 518 764 532 C792 540 822 542 850 538 L854 558 C810 564 760 564 712 558 C668 554 628 556 594 554Z"
          fill="#1b4d6e" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M582 524 C606 512 652 512 680 524 L678 558 L576 558Z"
          fill="#263859" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Cuello limpio debajo de la barbilla -->
    <path d="M578 504 L604 504 L606 530 Q592 536 578 530Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6"/>
    <g transform="translate(682 368) scale(-.76 .76)">
      <use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>
    </g>
  </g>

  <!-- Brazo DERECHO de Alejandro (su lado más alejado) con manilla negra -->
  <path d="M590 530 C562 530 534 530 508 530 L508 544 C534 544 562 544 592 544Z"
        fill="#e2b796" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M522 530 Q525 537 522 544" fill="none" stroke="#1f1a1c" stroke-width="4.6" stroke-linecap="round"/>

  <!-- Manos traseras unidas + anillo floral + uñas burdeos -->
  <g transform="translate(505 536)">
    <ellipse cx="0" cy="0" rx="12" ry="9" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4"/>
    <ellipse cx="6" cy="-5" rx="2" ry="1.5" fill="#7a1f2e"/>
    <ellipse cx="9" cy="0" rx="2" ry="1.5" fill="#7a1f2e"/>
    <ellipse cx="7" cy="5" rx="2" ry="1.5" fill="#7a1f2e"/>
    <circle cx="-1" cy="-3" r="2.6" fill="#f1a7b5" stroke="#b5566b" stroke-width="1"/>
  </g>

  <!-- Brazo DERECHO de Mar de Miel (primer plano, y=540..562) con pulsera trenzada morada -->
  <path d="M352 540 C386 550 426 552 468 548 L470 563 C425 568 382 564 345 554Z"
        fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M454 548 Q457 556 454 564" fill="none" stroke="#5c3590" stroke-width="6" stroke-linecap="round"/>
  <path d="M454 548 Q457 556 454 564" fill="none" stroke="#9b72d4" stroke-width="3" stroke-linecap="round" stroke-dasharray="2.4 2"/>

  <!-- Brazo IZQUIERDO de Alejandro (primer plano, y=544..564, bien debajo de la barbilla y=514!) con reloj plateado -->
  <path d="M624 544 C584 550 536 550 486 546 L486 561 C536 566 584 566 628 558Z"
        fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M512 546 Q515 554 512 562" fill="none" stroke="#8f949b" stroke-width="5" stroke-linecap="round"/>
  <circle cx="513" cy="554" r="5.8" fill="#c9ccd1" stroke="#5b3a2a" stroke-width="1.6"/>
  <circle cx="513" cy="554" r="3.6" fill="#f5f7f9"/>

  <!-- Manos delanteras unidas tiernamente -->
  <g transform="translate(478 555)">
    <ellipse cx="-6" cy="0" rx="12" ry="9" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4"/>
    <ellipse cx="7" cy="1" rx="12" ry="9" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.4"/>
    <ellipse cx="1" cy="-5" rx="1.8" ry="1.4" fill="#7a1f2e"/>
    <ellipse cx="3" cy="0" rx="1.8" ry="1.4" fill="#7a1f2e"/>
    <ellipse cx="1" cy="5" rx="1.8" ry="1.4" fill="#7a1f2e"/>
  </g>

  <!-- Línea de superficie del agua brillando en turquesa y miel -->
  <path d="M210 554 C315 549 410 560 505 556 C610 552 750 560 880 550"
        fill="none" stroke="#b9fbff" stroke-width="3.6" stroke-linecap="round" opacity=".9"/>
  <path d="M235 562 C360 558 525 566 685 562 C765 560 820 558 872 556"
        fill="none" stroke="#ffd875" stroke-width="2.2" stroke-linecap="round" opacity=".72"/>
  <circle cx="852" cy="540" r="5" fill="#d9fbff" opacity=".85"/>
  <circle cx="870" cy="528" r="3.5" fill="#ffe799" opacity=".8"/>
  <circle cx="886" cy="544" r="4.2" fill="#9ff7ff" opacity=".75"/>
</g>

<!-- 8. ESPIRALES DE BIOLUMINISCENCIA: PECES DORADOS Y MEDUSAS TRANSLÚCIDAS -->
<g id="s19a-biolum-creatures">
  <g transform="translate(205 645)">
    <g class="a-float" style="animation-delay:-0.5s">
      <ellipse cx="0" cy="10" rx="34" ry="42" fill="url(#s19a-bio-aqua)" opacity=".65"/>
      <path d="M-24 6 C-24 -22 24 -22 24 6 C14 11 -14 11 -24 6Z" fill="#72ddf7" fill-opacity=".48" stroke="#c8fbff" stroke-width="2"/>
      <path d="M-12 9 C-16 26 -10 38 -14 52 M0 10 C3 28 -3 42 1 58 M12 9 C16 25 10 38 14 50"
            fill="none" stroke="#b8fbff" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>
      <circle cx="-6" cy="-4" r="3" fill="#fff7cc" opacity=".85"/>
      <circle cx="7" cy="-2" r="2.2" fill="#fff7cc" opacity=".8"/>
    </g>
  </g>
  <g transform="translate(790 650) scale(.85)">
    <g class="a-float" style="animation-delay:-2.1s">
      <ellipse cx="0" cy="10" rx="32" ry="40" fill="url(#s19a-bio-honey)" opacity=".6"/>
      <path d="M-22 6 C-22 -20 22 -20 22 6 C12 10 -12 10 -22 6Z" fill="#ffd875" fill-opacity=".42" stroke="#fff2bd" stroke-width="2"/>
      <path d="M-10 8 C-14 25 -8 38 -12 50 M0 10 C2 28 -2 40 1 54 M10 8 C14 24 9 36 12 48"
            fill="none" stroke="#ffe699" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
  <g transform="translate(555 720) scale(.72)">
    <g class="a-float" style="animation-delay:-1.3s">
      <ellipse cx="0" cy="10" rx="30" ry="38" fill="url(#s19a-bio-aqua)" opacity=".55"/>
      <path d="M-20 6 C-20 -18 20 -18 20 6 C10 10 -10 10 -20 6Z" fill="#8ef3ff" fill-opacity=".45" stroke="#d8fcff" stroke-width="2"/>
      <path d="M-8 8 C-11 22 -7 35 -10 46 M0 10 C2 24 -2 36 0 48 M8 8 C11 22 7 34 10 45"
            fill="none" stroke="#bffbff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
    </g>
  </g>

  <g fill="#ffe17d" stroke="#fff8d6" stroke-width="1.2" opacity=".9">
    <g transform="translate(275 612) rotate(-14)"><path d="M-12 0 C-4 -6 6 -5 12 0 C6 5 -4 6 -12 0 M-12 0 L-19 -5 L-17 0 L-19 5Z"/></g>
    <g transform="translate(340 658) rotate(12)"><path d="M-11 0 C-3 -5 5 -4 11 0 C5 4 -3 5 -11 0 M-11 0 L-17 -4 L-15 0 L-17 4Z"/></g>
    <g transform="translate(432 678) rotate(4)"><path d="M-13 0 C-4 -6 7 -5 13 0 C7 5 -4 6 -13 0 M-13 0 L-20 -5 L-18 0 L-20 5Z"/></g>
    <g transform="translate(532 664) rotate(-12)"><path d="M-10 0 C-3 -5 5 -4 10 0 C5 4 -3 5 -10 0 M-10 0 L-16 -4 L-14 0 L-16 4Z"/></g>
    <g transform="translate(632 628) rotate(-18)"><path d="M-12 0 C-4 -6 6 -5 12 0 C6 5 -4 6 -12 0 M-12 0 L-18 -5 L-16 0 L-18 5Z"/></g>
    <g transform="translate(715 618) rotate(8)"><path d="M-10 0 C-3 -5 5 -4 10 0 C5 4 -3 5 -10 0 M-10 0 L-16 -4 L-14 0 L-16 4Z"/></g>
    <g transform="translate(970 675) rotate(-8)"><path d="M-11 0 C-3 -5 5 -4 11 0 C5 4 -3 5 -11 0 M-11 0 L-17 -4 L-15 0 L-17 4Z" opacity=".65"/></g>
    <g transform="translate(1030 695) rotate(6)"><path d="M-9 0 C-3 -4 4 -4 9 0 C4 4 -3 4 -9 0 M-9 0 L-14 -3 L-12 0 L-14 3Z" opacity=".55"/></g>
  </g>

  <g class="a-twinkle" style="animation-delay:-0.2s">
    <circle cx="290" cy="585" r="3" fill="#fff3b0"/><circle cx="385" cy="610" r="2.4" fill="#9ff7ff"/>
    <circle cx="485" cy="605" r="3.2" fill="#ffe17d"/><circle cx="595" cy="592" r="2.6" fill="#9ff7ff"/>
    <circle cx="710" cy="585" r="2.8" fill="#ffe17d"/><circle cx="885" cy="600" r="2.4" fill="#9ff7ff"/>
    <circle cx="985" cy="618" r="2.6" fill="#ffe17d"/><circle cx="1015" cy="575" r="2.2" fill="#9ff7ff"/>
  </g>
</g>

<!-- 9. CHISPA SOPLANDO BURBUJAS DORADAS LUMINOSAS (x=642, y=318 — fuera de L!) -->
<g class="a-float" style="animation-delay:-.7s">
  <use href="#k-chispa-viva" x="632" y="310" width="84" height="84"/>
</g>
<g id="s19a-bubbles">
  <g class="a-float" style="animation-delay:-1.2s">
    <circle cx="622" cy="378" r="10" fill="url(#s19a-bio-honey)" stroke="#ffe89e" stroke-width="1.5" opacity=".88"/>
    <circle cx="592" cy="396" r="13" fill="url(#s19a-bio-aqua)" stroke="#c8fbff" stroke-width="1.6" opacity=".85"/>
    <circle cx="556" cy="422" r="9" fill="url(#s19a-bio-honey)" stroke="#ffe89e" stroke-width="1.4" opacity=".82"/>
    <circle cx="526" cy="450" r="11" fill="url(#s19a-bio-honey)" stroke="#fff0b8" stroke-width="1.4" opacity=".78"/>
    <circle cx="640" cy="408" r="8" fill="url(#s19a-bio-aqua)" stroke="#c8fbff" stroke-width="1.3" opacity=".8"/>
  </g>
</g>

<!-- 10. Ondas sutiles y oscuras en zona R -->
<g opacity=".2" stroke="#184775" stroke-width="2.2" stroke-linecap="round" fill="none">
  <path d="M1440 720 q40 -4 80 0 M1690 765 q55 -5 110 0 M1520 845 q45 -4 90 0 M1770 885 q40 -4 80 0"/>
</g>

<!-- 11. TEXTURA DE PAPEL ENCIMA DE TODO (obligatorio) -->
<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
