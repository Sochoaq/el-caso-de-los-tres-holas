// arte/escenas/p21-22.js — Vista #13 (Págs. 25–26): GRAN FINAL San Andrés
// Acto IV: Aquí, donde el Mar y la Miel se encuentran.
(window.ESCENAS = window.ESCENAS || {})['p21-22'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s2122-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f3a698"/>
    <stop offset=".25" stop-color="#f8bf9f"/>
    <stop offset=".55" stop-color="#ffd9a6"/>
    <stop offset=".82" stop-color="#ffcb84"/>
    <stop offset="1" stop-color="#ffb870"/>
  </linearGradient>
  <radialGradient id="s2122-sun" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fffdf0"/>
    <stop offset=".25" stop-color="#fff3c4"/>
    <stop offset=".55" stop-color="#ffd27a" stop-opacity=".55"/>
    <stop offset="1" stop-color="#ffb35c" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s2122-backlight" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff1c8" stop-opacity=".85"/>
    <stop offset=".5" stop-color="#ffe0a0" stop-opacity=".35"/>
    <stop offset="1" stop-color="#ffd08a" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s2122-petalglow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/>
    <stop offset=".45" stop-color="#ffd25a" stop-opacity=".45"/>
    <stop offset="1" stop-color="#ffc040" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s2122-sand" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f2d5a2"/>
    <stop offset="1" stop-color="#f8e5c0"/>
  </linearGradient>
  <linearGradient id="s2122-dress" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffcf4"/>
    <stop offset=".62" stop-color="#fff3da"/>
    <stop offset="1" stop-color="#f6cf76"/>
  </linearGradient>
  <linearGradient id="s2122-linen" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#fbf4e6"/>
    <stop offset=".6" stop-color="#f3ead8"/>
    <stop offset="1" stop-color="#dccdb0"/>
  </linearGradient>
  <linearGradient id="s2122-path" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/>
    <stop offset="1" stop-color="#ffd36b" stop-opacity=".1"/>
  </linearGradient>
  <linearGradient id="s2122-trunk" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#a9835a"/>
    <stop offset="1" stop-color="#7d5a3a"/>
  </linearGradient>
  <radialGradient id="s2122-seaglow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffb98a" stop-opacity=".45"/>
    <stop offset="1" stop-color="#ffb98a" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s2122-seaglow2" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffe6a0" stop-opacity=".7"/>
    <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
  </radialGradient>
</defs>

<!-- 1. Cielo de atardecer sereno (zona L [60,50,620,390] calma y clara) -->
<g filter="url(#k-gouache)">
  <rect x="-30" y="-30" width="2060" height="600" fill="url(#s2122-sky)"/>
  <circle cx="700" cy="540" r="560" fill="url(#s2122-sun)" opacity=".88"/>
  <circle cx="1230" cy="330" r="460" fill="url(#s2122-backlight)"/>
</g>

<!-- Rayos dorados de atardecer irradiando desde el sol (sin invadir texto L) -->
<g opacity=".18">
  <path d="M700 556 L780 -40 L940 -40Z" fill="#fff7d6"/>
  <path d="M700 556 L1080 -40 L1270 -40Z" fill="#fff7d6"/>
  <path d="M700 556 L1480 -40 L1690 -40Z" fill="#fff7d6"/>
  <path d="M700 556 L1860 40 L2040 160Z" fill="#fff7d6"/>
</g>

<!-- Nubes en deriva (fuera de zona L) -->
<g class="a-drift"><use href="#k-nube-atardecer" x="820" y="106" width="360" height="190" opacity=".75"/></g>
<g class="a-drift" style="animation-delay:-12s"><use href="#k-nube-atardecer" x="1550" y="56" width="290" height="154" opacity=".68"/></g>
<g class="a-drift" style="animation-delay:-25s"><use href="#k-nube-atardecer" x="280" y="405" width="220" height="118" opacity=".4"/></g>
<g class="a-drift" style="animation-delay:-6s"><use href="#k-nube-1" x="1480" y="430" width="200" height="106" opacity=".28"/></g>

<!-- Aves marinas lejanas -->
<g fill="none" stroke="#8a5e52" stroke-width="3" stroke-linecap="round" opacity=".68">
  <path d="M846 330 q7 -8 14 0 q7 -8 14 0"/>
  <path d="M898 300 q5.6 -6.4 11.2 0 q5.6 -6.4 11.2 0"/>
  <path d="M750 270 q4.9 -5.6 9.8 0 q4.9 -5.6 9.8 0"/>
</g>

<!-- Sol dorado bajo sobre el horizonte -->
<circle cx="700" cy="554" r="155" fill="url(#k-sun)" opacity=".48"/>
<circle cx="700" cy="556" r="70" fill="#fff3c8"/>
<circle cx="700" cy="556" r="58" fill="#fffbea"/>

<!-- 2. Mar de los Siete Colores: 7 bandas sedosas luminosas -->
<g filter="url(#k-gouache-lite)">
  <!-- 1. Azul índigo profundo del horizonte -->
  <rect x="-30" y="558" width="2060" height="472" fill="#1e4d7b"/>
  <!-- 2. Azul zafiro -->
  <path d="M-30 584 Q180 578 420 584 T940 582 T1480 585 T2040 583 L2040 1030 L-30 1030Z" fill="#18699c"/>
  <!-- 3. Teal caribeño -->
  <path d="M-30 622 Q200 615 460 622 T980 620 T1520 623 T2040 619 L2040 1030 L-30 1030Z" fill="#1387aa"/>
  <!-- 4. Turquesa intenso -->
  <path d="M-30 668 Q220 658 480 668 T1020 664 T1560 667 T2040 664 L2040 1030 L-30 1030Z" fill="#0fa3b1"/>
  <!-- 5. Aguamarina luminoso -->
  <path d="M-30 726 Q240 714 520 726 T1060 722 T1600 725 T2040 722 L2040 1030 L-30 1030Z" fill="#35c8d1"/>
  <!-- 6. Menta cristalina -->
  <path d="M-30 788 Q260 776 560 788 T1120 782 T1660 785 T2040 780 L2040 1030 L-30 1030Z" fill="#77e3ec"/>
  <!-- 7. Espuma aguamarina clara en la orilla -->
  <path d="M-30 854 Q260 842 580 852 T1160 846 T1680 844 T2040 840 L2040 1030 L-30 1030Z" fill="#b6f3eb"/>

  <!-- Brillos finos entre las bandas del mar -->
  <g fill="none" stroke="#ffffff" stroke-linecap="round" opacity=".24">
    <path d="M-30 584 Q180 578 420 584 T940 582 T1480 585 T2040 583" stroke-width="1.8"/>
    <path d="M-30 622 Q200 615 460 622 T980 620 T1520 623 T2040 619" stroke-width="2.1"/>
    <path d="M-30 668 Q220 658 480 668 T1020 664 T1560 667 T2040 664" stroke-width="2.4"/>
    <path d="M-30 726 Q240 714 520 726 T1060 722 T1600 725 T2040 722" stroke-width="2.7"/>
    <path d="M-30 788 Q260 776 560 788 T1120 782 T1660 785 T2040 780" stroke-width="3"/>
  </g>

  <!-- Sendero dorado de luz sobre el agua -->
  <ellipse cx="740" cy="590" rx="980" ry="145" fill="url(#s2122-seaglow)"/>
  <ellipse cx="700" cy="576" rx="420" ry="70" fill="url(#s2122-seaglow2)"/>
  <path d="M680 560 L720 560 L880 1000 L520 1000Z" fill="url(#s2122-path)" opacity=".55" filter="url(#k-blur8)"/>
  <g fill="none" stroke="#fff4c4" stroke-linecap="round">
    <path d="M688 568 q15 -4 30 0" stroke-width="2" opacity=".9"/>
    <path d="M680 586 q20 -4 40 0" stroke-width="2.2" opacity=".9"/>
    <path d="M668 606 q26 -4 52 0" stroke-width="2.4" opacity=".9"/>
    <path d="M664 628 q30 -4 60 0" stroke-width="2.6" opacity=".85"/>
    <path d="M660 652 q36 -4 72 0" stroke-width="2.8" opacity=".85"/>
    <path d="M656 678 q42 -4 84 0" stroke-width="3.1" opacity=".8"/>
    <path d="M650 706 q48 -4 96 0" stroke-width="3.4" opacity=".8"/>
    <path d="M642 736 q54 -4 108 0" stroke-width="3.6" opacity=".75"/>
    <path d="M636 768 q60 -4 120 0" stroke-width="3.8" opacity=".75"/>
    <path d="M626 802 q66 -4 132 0" stroke-width="4.2" opacity=".7"/>
    <path d="M618 838 q72 -4 144 0" stroke-width="4.5" opacity=".7"/>
    <path d="M606 876 q78 -4 156 0" stroke-width="4.8" opacity=".65"/>
    <path d="M598 916 q84 -4 168 0" stroke-width="5.2" opacity=".6"/>
    <path d="M590 956 q90 -4 180 0" stroke-width="5.5" opacity=".55"/>
  </g>
</g>

<!-- Cayo lejano de San Andrés y velero -->
<g filter="url(#k-soft)" opacity=".72">
  <path d="M150 560 C190 536 300 530 380 560Z" fill="#9a8a7a"/>
  <path d="M230 540 C232 518 228 502 234 488" stroke="#7d6e62" stroke-width="4" fill="none"/>
  <path d="M234 488 q-18 2 -26 12 M234 488 q18 0 26 10 M234 488 q-8 -14 -22 -14 M234 488 q10 -14 24 -12" stroke="#7d6e62" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M262 540 C264 518 260 502 266 488" stroke="#7d6e62" stroke-width="4" fill="none"/>
  <path d="M266 488 q-18 2 -26 12 M266 488 q18 0 26 10 M266 488 q-8 -14 -22 -14 M266 488 q10 -14 24 -12" stroke="#7d6e62" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M300 540 C302 518 298 502 304 488" stroke="#7d6e62" stroke-width="4" fill="none"/>
  <path d="M304 488 q-18 2 -26 12 M304 488 q18 0 26 10 M304 488 q-8 -14 -22 -14 M304 488 q10 -14 24 -12" stroke="#7d6e62" stroke-width="4" fill="none" stroke-linecap="round"/>
</g>
<g opacity=".72">
  <path d="M470 554 L520 554 L512 562 L478 562Z" fill="#8d7b6c"/>
  <path d="M494 550 L494 506 L516 548Z" fill="#fff1dc"/>
</g>

<!-- 3. Arena tibia y espuma de orilla (zona R [1380,700,1940,925] calma y clara) -->
<g filter="url(#k-gouache-lite)">
  <path d="M-30 990 C240 960 560 910 820 850 C960 818 1060 786 1160 766 C1320 736 1520 716 1700 700 C1820 690 1940 684 2040 680 L2040 1040 L-30 1040Z" fill="#e9c993"/>
  <path d="M-30 1010 C260 985 580 940 840 884 C980 852 1080 822 1180 804 C1340 774 1540 752 1720 738 C1840 730 1950 724 2040 722 L2040 1040 L-30 1040Z" fill="url(#s2122-sand)"/>
  <path d="M-30 990 C240 960 560 910 820 850 C960 818 1060 786 1160 766 C1320 736 1520 716 1700 700 C1820 690 1940 684 2040 680" fill="none" stroke="#fffdf6" stroke-width="10" stroke-linecap="round" opacity=".95"/>
  <path d="M-30 975 C250 948 560 900 816 842 C956 810 1056 778 1156 758 C1316 728 1516 708 1700 692 C1820 682 1940 676 2040 672" fill="none" stroke="#e6fbfb" stroke-width="5" opacity=".8" stroke-dasharray="40 18"/>
</g>

<!-- Espuma ondulada de la orilla -->
<g transform="translate(-20 948) rotate(-6)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>
<g transform="translate(360 900) rotate(-8)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>
<g transform="translate(720 834) rotate(-12)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>
<g transform="translate(1080 760) rotate(-9)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>
<g transform="translate(1450 712) rotate(-5)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>
<g transform="translate(1800 684) rotate(-3)"><use href="#k-espuma" x="0" y="-20" width="400" height="40" opacity=".85"/></g>

<!-- Huellas y corazón en la arena (fuera de zona R) -->
<g fill="#dfbd88" opacity=".72">
  <g transform="translate(1196 978) rotate(-8)"><ellipse rx="11" ry="17"/></g>
  <g transform="translate(1236 952) rotate(6)"><ellipse rx="9" ry="15"/></g>
  <g transform="translate(1210 920) rotate(-6)"><ellipse rx="11" ry="17"/></g>
  <g transform="translate(1250 896) rotate(8)"><ellipse rx="9" ry="15"/></g>
  <g transform="translate(1226 866) rotate(-4)"><ellipse rx="11" ry="17"/></g>
  <g transform="translate(1262 842) rotate(6)"><ellipse rx="9" ry="15"/></g>
  <g transform="translate(1326 980) rotate(4)"><ellipse rx="8" ry="13"/></g>
  <g transform="translate(1300 950) rotate(-6)"><ellipse rx="8" ry="13"/></g>
  <g transform="translate(1336 918) rotate(6)"><ellipse rx="8" ry="13"/></g>
  <g transform="translate(1312 888) rotate(-6)"><ellipse rx="8" ry="13"/></g>
  <g transform="translate(1340 858) rotate(4)"><ellipse rx="8" ry="13"/></g>
</g>
<path d="M1110 940 C1070 912 1060 884 1084 872 C1100 864 1110 876 1114 884 C1120 872 1134 862 1150 872 C1170 888 1150 916 1110 940Z" fill="none" stroke="#d6ae74" stroke-width="5" stroke-linecap="round" opacity=".88"/>
<g filter="url(#k-fig)">
  <use href="#k-caracola" x="960" y="930" width="64" height="56"/>
  <g transform="translate(1348 958) rotate(14)">
    <path d="M0 -20 L5.5 -5.5 L20 -5.5 L8.5 3.5 L12.5 18 L0 9 L-12.5 18 L-8.5 3.5 L-20 -5.5 L-5.5 -5.5Z" fill="#f2a07a" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="2" fill="#fff0e0"/>
  </g>
</g>

<!-- 4. Palmera inclinada en el borde derecho -->
<g filter="url(#k-fig)">
  <path d="M2040 760 C2000 640 1960 480 1930 330 C1916 260 1900 190 1880 130 L1906 124 C1930 186 1948 254 1962 324 C1990 470 2026 620 2060 740Z" fill="url(#s2122-trunk)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <g fill="none" stroke="#6b4a30" stroke-width="2.4" stroke-linecap="round">
    <path d="M1886 140 q14 6 28 0"/><path d="M1890 190 q14 6 28 0"/><path d="M1895 240 q14 6 28 0"/>
    <path d="M1902 290 q14 6 28 0"/><path d="M1912 340 q14 6 28 0"/><path d="M1923 390 q14 6 28 0"/>
    <path d="M1936 440 q14 6 28 0"/><path d="M1951 490 q14 6 28 0"/><path d="M1968 540 q14 6 28 0"/>
    <path d="M1987 590 q14 6 28 0"/><path d="M2008 640 q14 6 28 0"/>
  </g>
  <g transform="translate(1892 126) rotate(160)"><path d="M0 0 C69 -24 161 -20 230 12 C161 0 69 4 0 8Z" fill="#4f8a3a" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 4 C80 -10 161 -8 220 10" fill="none" stroke="#2f5a2c" stroke-width="2" stroke-linecap="round"/></g>
  <g transform="translate(1892 126) rotate(196)"><path d="M0 0 C75 -24 175 -20 250 12 C175 0 75 4 0 8Z" fill="#5c9a42" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 4 C87 -10 175 -8 240 10" fill="none" stroke="#2f5a2c" stroke-width="2" stroke-linecap="round"/></g>
  <g transform="translate(1892 126) rotate(226)"><path d="M0 0 C60 -24 140 -20 200 12 C140 0 60 4 0 8Z" fill="#4f8a3a" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 4 C70 -10 140 -8 190 10" fill="none" stroke="#2f5a2c" stroke-width="2" stroke-linecap="round"/></g>
  <g transform="translate(1892 126) rotate(130)"><path d="M0 0 C63 -24 147 -20 210 12 C147 0 63 4 0 8Z" fill="#5c9a42" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 4 C73 -10 147 -8 200 10" fill="none" stroke="#2f5a2c" stroke-width="2" stroke-linecap="round"/></g>
  <g transform="translate(1892 126) rotate(256)"><path d="M0 0 C51 -24 119 -20 170 12 C119 0 51 4 0 8Z" fill="#6aa84a" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/></g>
  <g transform="translate(1892 126) rotate(100)"><path d="M0 0 C51 -24 119 -20 170 12 C119 0 51 4 0 8Z" fill="#4f8a3a" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/></g>
  <g transform="translate(1892 126) rotate(60)"><path d="M0 0 C42 -24 98 -20 140 12 C98 0 42 4 0 8Z" fill="#5c9a42" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/></g>
  <circle cx="1884" cy="138" r="12" fill="#8c5a3c" stroke="#5b3a2a" stroke-width="2.4"/>
  <circle cx="1902" cy="142" r="11" fill="#7a4c33" stroke="#5b3a2a" stroke-width="2.4"/>
</g>

<!-- 5. Chispa volando hacia la puesta de sol con reflejo dorado sobre el mar -->
<path d="M1180 210 C1080 230 980 300 900 380 C860 420 820 450 790 470" fill="none" stroke="#fff3b8" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="3 12" opacity=".95"/>
<g class="a-float" style="animation-delay:-.7s"><use href="#k-chispa-viva" x="744" y="420" width="74" height="74"/></g>
<g transform="translate(700 710)">
  <g class="a-glow">
    <g transform="scale(1 -.6)" opacity=".85">
      <use href="#k-chispa-halo" x="-60" y="-60" width="120" height="120"/>
      <use href="#k-chispa-alas" x="-50" y="-50" width="100" height="100" opacity=".55"/>
    </g>
    <ellipse rx="22" ry="9" fill="#fff6cf" opacity=".9"/>
  </g>
</g>

<!-- 6. Pétalos de girasol flotando como luces sobre el mar -->
<g>
  <g transform="translate(120 640)"><g class="a-bob" style="animation-delay:-0.0s"><ellipse rx="48" ry="19" fill="url(#s2122-petalglow)"/><g transform="scale(1.2 .7) rotate(-20)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/><path d="M-12 -3 C-4 -6 6 -6 12 -3" stroke="#fff3b0" stroke-width="2" fill="none"/></g><path d="M-31 9.6 q31 6 62 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(260 700)"><g class="a-bob" style="animation-delay:-0.6s"><ellipse rx="52" ry="21" fill="url(#s2122-petalglow)"/><g transform="scale(1.3 .8) rotate(-12)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-34 10.6 q34 6 68 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(420 650)"><g class="a-bob" style="animation-delay:-1.2s"><ellipse rx="48" ry="19" fill="url(#s2122-petalglow)"/><g transform="scale(1.2 .8) rotate(12)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-31 9.8 q31 6 62 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(560 760)"><g class="a-bob" style="animation-delay:-1.8s"><ellipse rx="57" ry="23" fill="url(#s2122-petalglow)"/><g transform="scale(1.4 .9) rotate(-15)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-37 11.5 q37 6 74 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(620 860)"><g class="a-bob" style="animation-delay:-2.4s"><ellipse rx="65" ry="26" fill="url(#s2122-petalglow)"/><g transform="scale(1.6 1) rotate(12)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-42 13 q42 6 84 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(380 820)"><g class="a-bob" style="animation-delay:-3.0s"><ellipse rx="62" ry="24.8" fill="url(#s2122-petalglow)"/><g transform="scale(1.6 1) rotate(18)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-40 12.4 q40 6 80 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(180 860)"><g class="a-bob" style="animation-delay:-3.6s"><ellipse rx="65" ry="26" fill="url(#s2122-petalglow)"/><g transform="scale(1.6 1) rotate(-3)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-42 13 q42 6 84 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(800 690)"><g class="a-bob" style="animation-delay:-4.2s"><ellipse rx="52" ry="20.8" fill="url(#s2122-petalglow)"/><g transform="scale(1.3 .8) rotate(-16)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-33 10.4 q33 6 66 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(900 760)"><g class="a-bob" style="animation-delay:-4.8s"><ellipse rx="57" ry="23" fill="url(#s2122-petalglow)"/><g transform="scale(1.4 .9) rotate(-15)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-37 11.5 q37 6 74 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(470 930)"><g class="a-bob" style="animation-delay:-5.4s"><ellipse rx="70" ry="28" fill="url(#s2122-petalglow)"/><g transform="scale(1.8 1.1) rotate(-2)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-45 14 q45 6 90 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(1180 660)"><g class="a-bob" style="animation-delay:-1.5s"><ellipse rx="49" ry="19.9" fill="url(#s2122-petalglow)"/><g transform="scale(1.2 .8) rotate(-1)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-32 10 q32 6 64 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
  <g transform="translate(1500 640)"><g class="a-bob" style="animation-delay:-3.4s"><ellipse rx="48" ry="19.3" fill="url(#s2122-petalglow)"/><g transform="scale(1.2 .7) rotate(-18)"><path d="M-22 0 C-12 -9 12 -9 22 0 C12 9 -12 9 -22 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="2"/><path d="M-16 0 L16 0" stroke="#e8a92a" stroke-width="1.6"/></g><path d="M-31 9.6 q31 6 62 0" fill="none" stroke="#fff8d8" stroke-width="1.8" opacity=".75"/></g></g>
</g>

<!-- Pétalos suaves cayendo en la brisa -->
<g>
  <g transform="translate(1000 300)"><g class="a-float" style="animation-delay:-0.0s"><g transform="rotate(32) scale(.9)"><path d="M0 -14 C8 -8 8 8 0 14 C-8 8 -8 -8 0 -14Z" fill="#f7c631" stroke="#c98a1f" stroke-width="1.6"/><path d="M0 -10 L0 10" stroke="#e0a52a" stroke-width="1.2"/></g></g></g>
  <g transform="translate(930 420)"><g class="a-float" style="animation-delay:-0.9s"><g transform="rotate(54) scale(.9)"><path d="M0 -14 C8 -8 8 8 0 14 C-8 8 -8 -8 0 -14Z" fill="#f7c631" stroke="#c98a1f" stroke-width="1.6"/><path d="M0 -10 L0 10" stroke="#e0a52a" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1080 140)"><g class="a-float" style="animation-delay:-1.7s"><g transform="rotate(67) scale(.9)"><path d="M0 -14 C8 -8 8 8 0 14 C-8 8 -8 -8 0 -14Z" fill="#f7c631" stroke="#c98a1f" stroke-width="1.6"/><path d="M0 -10 L0 10" stroke="#e0a52a" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1420 220)"><g class="a-float" style="animation-delay:-2.5s"><g transform="rotate(133) scale(.9)"><path d="M0 -14 C8 -8 8 8 0 14 C-8 8 -8 -8 0 -14Z" fill="#f7c631" stroke="#c98a1f" stroke-width="1.6"/><path d="M0 -10 L0 10" stroke="#e0a52a" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1500 380)"><g class="a-float" style="animation-delay:-3.2s"><g transform="rotate(148) scale(.9)"><path d="M0 -14 C8 -8 8 8 0 14 C-8 8 -8 -8 0 -14Z" fill="#f7c631" stroke="#c98a1f" stroke-width="1.6"/><path d="M0 -10 L0 10" stroke="#e0a52a" stroke-width="1.2"/></g></g></g>
  <g transform="translate(760 300)"><g class="a-float" style="animation-delay:-1.3s"><g transform="rotate(134) scale(.9)"><path d="M0 -14 C8 -8 8 8 0 14 C-8 8 -8 -8 0 -14Z" fill="#f7c631" stroke="#c98a1f" stroke-width="1.6"/><path d="M0 -10 L0 10" stroke="#e0a52a" stroke-width="1.2"/></g></g></g>
</g>

<!-- Destellos suaves sobre el agua -->
<g class="a-twinkle" style="animation-delay:0s"><use href="#k-destello" x="870" y="510" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-0.8s"><use href="#k-destello" x="1030" y="580" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-1.6s"><use href="#k-destello" x="550" y="590" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-2.4s"><use href="#k-destello" x="1450" y="550" width="20" height="20"/></g>

<!-- Sombra suave de la pareja en la arena -->
<path transform="translate(52 0)" d="M1110 784 C1210 778 1370 776 1500 790 C1430 806 1230 808 1110 796Z" fill="#c9a26e" opacity=".45" filter="url(#k-blur4)"/>

<!-- 7. LA PAREJA — v3: eco del beso de p11-12 (brazo estándar; 3 contactos distintos: cara, cadera lejana, ninguno repetido) -->
<g filter="url(#k-fig)">

  <!-- ALEJANDRO (izquierda, camisa de lino crema, pantalón beige arremangado, descalzo, abrazándola con ternura) -->
  <g transform="translate(1088 116) scale(1.1)">
    <!-- v3: brazo IZQUIERDO de él (reloj) rodea la cintura de ella POR DETRÁS (solo el brazo; la mano asoma en la cadera lejana de ella) -->
    <g class="k-arm"><g fill="#5b3a2a" stroke="#5b3a2a" stroke-width="6" stroke-linejoin="round"><path d="M149 236 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z"/><path d="M153.3 243.3 L189.2 296.2 A10.5 10.5 0 0 0 207 285.1 L175.3 229.5 A13 13 0 1 0 153.3 243.3Z"/><path d="M195 300.4 L213.4 305.6 A11.1 11.1 0 0 0 218.8 284 L200.1 280 A10.5 10.5 0 1 0 195 300.4Z"/><path d="M214.7 305.9 L252.9 312.2 A8 8 0 0 0 256.7 296.7 L220 284.4 A11.1 11.1 0 1 0 214.7 305.9Z"/></g><g fill="#f3d3b8"><path d="M149 236 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z"/><path d="M153.3 243.3 L189.2 296.2 A10.5 10.5 0 0 0 207 285.1 L175.3 229.5 A13 13 0 1 0 153.3 243.3Z"/><path d="M195 300.4 L213.4 305.6 A11.1 11.1 0 0 0 218.8 284 L200.1 280 A10.5 10.5 0 1 0 195 300.4Z"/><path d="M214.7 305.9 L252.9 312.2 A8 8 0 0 0 256.7 296.7 L220 284.4 A11.1 11.1 0 1 0 214.7 305.9Z"/></g><path d="M164.8 254.3 L192 294" stroke="#e2b796" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M204.7 299.2 L244.5 307.1" stroke="#e2b796" stroke-width="4.5" stroke-linecap="round" opacity=".8"/><circle cx="160" cy="231" r="5" fill="#fbe6d4" opacity=".55"/><path d="M200.4 278.9 Q202 284.7 207.9 284.4" fill="none" stroke="#d4a27f" stroke-width="1.8" stroke-linecap="round"/><path d="M148.3 243.7 L161.2 270 A20.5 20.5 0 0 0 195.8 248.4 L177.8 225.3 A17.5 17.5 0 1 0 148.3 243.7Z" fill="#f3ead8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M163.9 270.8 L195.3 251.2" stroke="#5b3a2a" stroke-width="2.2" stroke-linecap="round" opacity=".6"/></g>

    <!-- Pantalón beige arremangado y pies descalzos -->
    <path d="M80 400 L162 400 C165 456 167 512 166 560 L127 562 L123 446 L118 446 L114 562 L74 560 C73 512 76 456 80 400Z" fill="url(#k-pants-ale)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M73 548 L115 550 L115 570 L72 568Z" fill="#e6d3ae" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M126 550 L167 548 L168 568 L126 570Z" fill="#e6d3ae" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M120 412 L120 444 M96 470 C98 494 97 516 94 536 M146 470 C144 494 145 516 148 536" fill="none" stroke="#a88f68" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M78 572 L110 572 C114 584 116 594 112 602 C100 606 82 606 70 602 C64 596 70 584 78 572Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M130 572 L162 572 C170 584 176 594 170 602 C158 606 140 606 128 602 C124 594 126 584 130 572Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M60 600 C80 590 110 592 122 602 C104 610 76 610 60 600Z M120 600 C140 590 170 592 184 602 C166 610 136 610 120 600Z" fill="#ecd2a2"/>

    <!-- Cuello y camisa de lino crema -->
    <path d="M108 174 L132 174 L133 216 Q120 223 107 216Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M108.5 175 L131.5 175 L132 196 Q120 203 108 196Z" fill="#e2b796" opacity=".85"/>
    <!-- v3: camisa sin mangas fijas (la manga de lino viaja con el brazo) -->
    <path d="M84 210 C96 203 108 202 120 205 C132 202 144 203 156 210 C166 214 172 222 172 236 C171 290 162 352 166 418 C140 428 100 428 74 418 C78 352 69 290 68 236 C68 222 74 214 84 210Z" fill="url(#s2122-linen)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M104 206 L120 248 L136 206 C130 204 124 204 120 206 C116 204 110 204 104 206Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M104 206 L94 214 L112 236 L120 248Z" fill="#fbf6ea" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M136 206 L146 214 L128 236 L120 248Z" fill="#fbf6ea" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M120 250 L120 420" fill="none" stroke="#ddd0b4" stroke-width="2" stroke-linecap="round"/>
    <circle cx="124" cy="270" r="3" fill="#efe3c8" stroke="#b7a580" stroke-width="1.2"/>
    <circle cx="124" cy="310" r="3" fill="#efe3c8" stroke="#b7a580" stroke-width="1.2"/>
    <circle cx="124" cy="350" r="3" fill="#efe3c8" stroke="#b7a580" stroke-width="1.2"/>
    <circle cx="124" cy="390" r="3" fill="#efe3c8" stroke="#b7a580" stroke-width="1.2"/>

    <!-- v3: brazo DERECHO de él (manilla negra) baja relajado por su costado; ya no se abraza a sí mismo -->
    <g class="k-arm"><g fill="#5b3a2a" stroke="#5b3a2a" stroke-width="6" stroke-linejoin="round"><path d="M62 236 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z"/><path d="M64.1 234.5 L56.6 298 A10.5 10.5 0 0 0 77.3 301.3 L89.8 238.5 A13 13 0 1 0 64.1 234.5Z"/><path d="M56.5 300 L57.9 319 A11.1 11.1 0 0 0 80 316.7 L77.4 297.8 A10.5 10.5 0 1 0 56.5 300Z"/><path d="M58 320.3 L65.2 358.4 A8 8 0 0 0 81 356.7 L80.1 318 A11.1 11.1 0 1 0 58 320.3Z"/></g><g fill="#f3d3b8"><path d="M62 236 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z"/><path d="M64.1 234.5 L56.6 298 A10.5 10.5 0 0 0 77.3 301.3 L89.8 238.5 A13 13 0 1 0 64.1 234.5Z"/><path d="M56.5 300 L57.9 319 A11.1 11.1 0 0 0 80 316.7 L77.4 297.8 A10.5 10.5 0 1 0 56.5 300Z"/><path d="M58 320.3 L65.2 358.4 A8 8 0 0 0 81 356.7 L80.1 318 A11.1 11.1 0 1 0 58 320.3Z"/></g><path d="M83.4 253.2 L73.9 300.3" stroke="#e2b796" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M74.9 307.1 L77.1 347.7" stroke="#e2b796" stroke-width="4.5" stroke-linecap="round" opacity=".8"/><circle cx="73" cy="231" r="5" fill="#fbe6d4" opacity=".55"/><path d="M60.1 231.5 L52.6 259.8 A20.5 20.5 0 0 0 92.9 266.2 L94.5 237 A17.5 17.5 0 1 0 60.1 231.5Z" fill="#f3ead8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M54.1 262.2 L90.7 268" stroke="#5b3a2a" stroke-width="2.2" stroke-linecap="round" opacity=".6"/><g transform="translate(72.8 354.9) rotate(88)"><g transform="scale(1)"><path d="M-1 -11 C9 -14 24 -14 30 -6 C34 1 32 11 23 13 C13 15 4 13 -1 10Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M5 -9 C8 -19 17 -20 19 -12 C20 -8 16 -6 12 -6" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 2 L30 3 M18 7 L27 9" stroke="#d4a27f" stroke-width="1.6" stroke-linecap="round"/></g></g><g transform="translate(72.4 350.9) rotate(84)"><path d="M0 -10.5 Q3 0 0 10.5" fill="none" stroke="#1f1a1c" stroke-width="5.5" stroke-linecap="round"/><path d="M-.6 -8.5 Q1.6 0 -.6 7.5" fill="none" stroke="#5a5256" stroke-width="1.2" stroke-linecap="round"/></g></g>

    <!-- Cabeza feliz y sonrojada de Alejandro -->
    <g transform="rotate(5 120 192)">
      <use href="#k-ale-head-front-feliz" width="240" height="280"/>
      <ellipse cx="88" cy="158" rx="18" ry="10" fill="url(#k-blush)" opacity=".9"/>
      <ellipse cx="152" cy="158" rx="18" ry="10" fill="url(#k-blush)" opacity=".9"/>
      <path d="M78 156 l5 -7 M85 157 l5 -7 M92 158 l5 -7 M146 158 l5 -7 M153 159 l5 -7" fill="none" stroke="#e0727a" stroke-width="2" stroke-linecap="round"/>
      <path d="M184 98 q-6 9 -6 13 a6 6 0 0 0 12 0 q0 -4 -6 -13Z" fill="#cfeef8" stroke="#7fb6cf" stroke-width="1.5"/>
    </g>
  </g>

  <!-- MAR DE MIEL (derecha, piel Opción A #dfba9d / #c39576, sin piercing, girasol en el pelo, vestido playa crema-miel) -->
  <g transform="translate(1204 109.3) scale(1.067)">
    <g transform="translate(34 4) rotate(6 120 120)"><use href="#k-mar-hair-back" width="240" height="480"/></g>

    <!-- Piernas y pies descalzos en la arena -->
    <path d="M104 520 C102 560 100 590 98 610" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round"/>
    <path d="M104 520 C102 560 100 590 98 610" fill="none" stroke="#dfba9d" stroke-width="20" stroke-linecap="round"/>
    <path d="M138 520 C142 558 146 588 150 606" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round"/>
    <path d="M138 520 C142 558 146 588 150 606" fill="none" stroke="#dfba9d" stroke-width="20" stroke-linecap="round"/>
    <path d="M86 604 C90 598 104 596 108 604 L112 626 C104 630 92 630 84 626Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M140 600 C146 594 158 594 160 602 L164 622 C156 628 144 628 136 622Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M74 626 C90 618 116 618 126 628 C108 636 86 636 74 626Z M128 622 C144 614 168 614 178 624 C160 632 140 632 128 622Z" fill="#ecd2a2"/>

    <!-- Cuello y hombros (Opción A #dfba9d / #c39576) -->
    <path d="M110 174 L130 174 L131 212 Q120 219 109 212Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110.5 175 L129.5 175 L130 194 Q120 201 110 194Z" fill="#c39576" opacity=".85"/>
    <path d="M90 202 C96 192 108 190 116 196 L116 230 L86 234Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M124 196 C136 190 156 194 162 212 L160 236 L126 230Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>

    <!-- Vestido fluido blanco/miel -->
    <path d="M92 232 C104 226 136 226 152 232 C160 262 158 296 162 326 C178 380 204 444 222 528 C204 538 178 532 160 540 C140 530 118 540 100 532 C84 538 62 532 44 538 C58 450 80 384 92 326 C90 296 86 262 92 232Z" fill="url(#s2122-dress)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M98 234 C98 214 104 202 108 196 M146 234 C148 214 146 204 142 198" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>
    <path d="M98 234 C98 214 104 202 108 196 M146 234 C148 214 146 204 142 198" fill="none" stroke="#e8c98a" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M94 236 C110 244 136 244 152 236 M96 326 Q126 338 162 324" fill="none" stroke="#e8c98a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M104 346 C98 400 82 460 70 528 M132 348 C140 410 152 470 166 534 M118 350 C118 420 118 470 120 536" fill="none" stroke="#efdcb2" stroke-width="2" stroke-linecap="round"/>
    <path d="M48 528 C70 520 98 530 120 524 C146 518 186 528 220 520" fill="none" stroke="#f0b84a" stroke-width="3.4" stroke-linecap="round"/>

    <!-- v3: mano IZQUIERDA de él (reloj plateado) asoma en la cadera LEJANA de ella; su brazo pasa por detrás -->
    <g transform="translate(188 346) rotate(-170)"><g transform="scale(1.0309278350515465)"><path d="M-1 -11 C9 -14 24 -14 30 -6 C34 1 32 11 23 13 C13 15 4 13 -1 10Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M5 -9 C8 -19 17 -20 19 -12 C20 -8 16 -6 12 -6" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 2 L30 3 M18 7 L27 9" stroke="#d4a27f" stroke-width="1.6" stroke-linecap="round"/></g></g><g transform="translate(192 346.8) rotate(-170) scale(1)"><path d="M0 -10.5 Q3 0 0 10.5" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/><circle cx="1.5" cy="0" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="1.5" cy="0" r="3.8" fill="#f2f4f6"/><path d="M1.5 0 L1.5 -2.4 M1.5 0 L3.3 .8" stroke="#4b4f55" stroke-width=".9" stroke-linecap="round"/></g>
    <!-- v3: brazo IZQUIERDO de ella (moña negra + anillo de flor + uñas vino): su mano se posa sobre la de él (una sola zona de contacto) -->
    <g class="k-arm"><g fill="#5b3a2a" stroke="#5b3a2a" stroke-width="6" stroke-linejoin="round"><path d="M132.5 228 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z"/><path d="M136.6 234.6 L172.2 285.5 A9.5 9.5 0 0 0 188.1 275.1 L155.8 222 A11.5 11.5 0 1 0 136.6 234.6Z"/><path d="M170.6 278.8 L168.7 293.9 A10.1 10.1 0 0 0 188.7 295.7 L189.5 280.5 A9.5 9.5 0 1 0 170.6 278.8Z"/><path d="M168.6 295.3 L169 326.1 A7 7 0 0 0 182.9 327.3 L188.6 297 A10.1 10.1 0 1 0 168.6 295.3Z"/></g><g fill="#dfba9d"><path d="M132.5 228 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z"/><path d="M136.6 234.6 L172.2 285.5 A9.5 9.5 0 0 0 188.1 275.1 L155.8 222 A11.5 11.5 0 1 0 136.6 234.6Z"/><path d="M170.6 278.8 L168.7 293.9 A10.1 10.1 0 0 0 188.7 295.7 L189.5 280.5 A9.5 9.5 0 1 0 170.6 278.8Z"/><path d="M168.6 295.3 L169 326.1 A7 7 0 0 0 182.9 327.3 L188.6 297 A10.1 10.1 0 1 0 168.6 295.3Z"/></g><path d="M148.2 245.1 L175 283.3" stroke="#c9a082" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M173.4 286.4 L172.6 318.8" stroke="#c9a082" stroke-width="4.5" stroke-linecap="round" opacity=".8"/><circle cx="142" cy="223" r="5" fill="#eed0b8" opacity=".55"/><path d="M169.4 277.8 Q174 281.5 171.7 287" fill="none" stroke="#a87c60" stroke-width="1.8" stroke-linecap="round"/><g transform="translate(176.2 324) rotate(129)"><g transform="scale(0.92)"><path d="M-1 11 C9 14 24 14 30 6 C34 -1 32 -11 23 -13 C13 -15 4 -13 -1 -10Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M5 9 C8 19 17 20 19 12 C20 8 16 6 12 6" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 -2 L30 -3 M18 -7 L27 -9" stroke="#a87c60" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="30" cy="0" rx="1.6" ry="1.9" fill="#7a1f2e"/><ellipse cx="30" cy="-5" rx="1.6" ry="1.9" fill="#7a1f2e"/><ellipse cx="28.5" cy="-10" rx="1.6" ry="1.9" fill="#7a1f2e"/></g><g transform="scale(0.92)"><path d="M15 6 l1.5 -8" stroke="#e3b23c" stroke-width="2.2" stroke-linecap="round"/><circle cx="15.5" cy="2" r="2.5" fill="#f1a7b5" stroke="#b5566b" stroke-width=".9"/></g></g><g transform="translate(176.5 320) rotate(95)"><path d="M0 -9.5 Q3 0 0 9.5" fill="none" stroke="#1f1a1c" stroke-width="4.6" stroke-linecap="round"/></g></g>
    <!-- Cabeza Opción A besando la mejilla (sin piercing) + girasol en el pelo -->
    <use href="#k-mar-head-profilei-beso" width="240" height="280"/>
    <g transform="translate(150 104) rotate(14)"><use href="#k-girasol-front" x="-38" y="-38" width="76" height="76"/></g>

    <!-- v3: brazo DERECHO de ella (pulsera morada): codo en el pecho de él, palma abierta en su mejilla (eco de p11-12) -->
    <g class="k-arm"><g fill="#5b3a2a" stroke="#5b3a2a" stroke-width="6" stroke-linejoin="round"><path d="M82.5 230 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z"/><path d="M90.1 220.1 L33.2 253.8 A9.5 9.5 0 0 0 42.3 270.5 L101.2 240.2 A11.5 11.5 0 1 0 90.1 220.1Z"/><path d="M46.6 266 L55.1 247.7 A10.1 10.1 0 0 0 36.6 239.8 L29.2 258.5 A9.5 9.5 0 1 0 46.6 266Z"/><path d="M55.4 246.8 L68.6 208.3 A7 7 0 0 0 55.8 202.8 L37 238.9 A10.1 10.1 0 1 0 55.4 246.8Z"/></g><g fill="#dfba9d"><path d="M82.5 230 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z"/><path d="M90.1 220.1 L33.2 253.8 A9.5 9.5 0 0 0 42.3 270.5 L101.2 240.2 A11.5 11.5 0 1 0 90.1 220.1Z"/><path d="M46.6 266 L55.1 247.7 A10.1 10.1 0 0 0 36.6 239.8 L29.2 258.5 A9.5 9.5 0 1 0 46.6 266Z"/><path d="M55.4 246.8 L68.6 208.3 A7 7 0 0 0 55.8 202.8 L37 238.9 A10.1 10.1 0 1 0 55.4 246.8Z"/></g><path d="M85.1 244.6 L40.9 267.3" stroke="#c9a082" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M36.1 251.2 L54.7 212.8" stroke="#c9a082" stroke-width="4.5" stroke-linecap="round" opacity=".8"/><circle cx="92" cy="225" r="5" fill="#eed0b8" opacity=".55"/><path d="M44.2 257.5 Q39.4 260.4 41.8 255.3" fill="none" stroke="#a87c60" stroke-width="1.8" stroke-linecap="round"/><g transform="translate(61.2 207.8) rotate(-92.8)"><g transform="scale(0.92)"><path d="M-1 11 C9 14 24 14 30 6 C34 -1 32 -11 23 -13 C13 -15 4 -13 -1 -10Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M5 9 C6 21 16 25 20 17 C21 12 16 8 12 7" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 -2 L30 -3 M18 -7 L27 -9 M22 3 L31 3" stroke="#a87c60" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="30" cy="0" rx="1.6" ry="1.9" fill="#7a1f2e"/><ellipse cx="30" cy="-5" rx="1.6" ry="1.9" fill="#7a1f2e"/><ellipse cx="28.5" cy="-10" rx="1.6" ry="1.9" fill="#7a1f2e"/></g></g><g transform="translate(59.6 211.5) rotate(-66.8)"><path d="M0 -9.5 Q3 0 0 9.5" fill="none" stroke="#5c3590" stroke-width="6.4" stroke-linecap="round"/><path d="M0 -9.5 Q3 0 0 9.5" fill="none" stroke="#9b72d4" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2.6 2.2"/></g></g>
  </g>
</g>

<!-- Corazoncito dorado flotando sobre el beso -->
<g class="a-float" style="animation-delay:-2s">
  <path d="M1276 96 c-7 -12 -24 -5 -17 7 l17 16 l17 -16 c7 -12 -10 -19 -17 -7z" fill="#ffd96b" stroke="#fff6d0" stroke-width="2" opacity=".95"/>
</g>

<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
