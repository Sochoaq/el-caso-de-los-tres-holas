// arte/escenas/p23-te-amo.js — Vista #14 (Pág. 27): Cierre "Te amo ♡"
// Papel crema luminoso y limpio en S:[200,220,800,780] con marco de pétalos y Chispa dormida en laguna turquesa.
(window.ESCENAS = window.ESCENAS || {})['p23-te-amo'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s23-bg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffdf8"/>
    <stop offset=".54" stop-color="#fdf7e7"/>
    <stop offset=".73" stop-color="#e5f7f4"/>
    <stop offset=".86" stop-color="#aae6ea"/>
    <stop offset="1" stop-color="#56c7d4"/>
  </linearGradient>
  <radialGradient id="s23-center" cx=".5" cy=".46" r=".48">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>
    <stop offset=".65" stop-color="#fffaf0" stop-opacity=".6"/>
    <stop offset="1" stop-color="#fff8e6" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s23-lagoon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e5f7f4" stop-opacity="0"/>
    <stop offset=".28" stop-color="#b2ebee" stop-opacity=".75"/>
    <stop offset=".65" stop-color="#76d8e3" stop-opacity=".9"/>
    <stop offset="1" stop-color="#44bdcc" stop-opacity=".95"/>
  </linearGradient>
  <radialGradient id="s23-warm" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffeaa8" stop-opacity=".75"/>
    <stop offset=".55" stop-color="#ffd572" stop-opacity=".28"/>
    <stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s23-shadow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#1f8d9c" stop-opacity=".42"/>
    <stop offset="1" stop-color="#1f8d9c" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s23-petal-wash" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffe78c"/>
    <stop offset=".55" stop-color="#f7c631"/>
    <stop offset="1" stop-color="#e9a422"/>
  </linearGradient>
  <linearGradient id="s23-brass" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f3d68a"/>
    <stop offset=".5" stop-color="#c99942"/>
    <stop offset="1" stop-color="#8a6224"/>
  </linearGradient>
  <linearGradient id="s23-case" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#9e6238"/>
    <stop offset=".55" stop-color="#7a4626"/>
    <stop offset="1" stop-color="#5a3119"/>
  </linearGradient>
  <radialGradient id="s23-glass" cx=".35" cy=".3" r=".75">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".58"/>
    <stop offset=".55" stop-color="#dff4ff" stop-opacity=".2"/>
    <stop offset="1" stop-color="#98c8e2" stop-opacity=".35"/>
  </radialGradient>
</defs>

<!-- 1. Fondo crema luminoso sin manchas oscuras en la zona de texto S:[200,220,800,780] -->
<rect x="-30" y="-30" width="1060" height="1060" fill="url(#s23-bg)"/>
<ellipse cx="500" cy="460" rx="440" ry="380" fill="url(#s23-center)"/>

<!-- Laguna turquesa suave en el tercio inferior (y 760–1030) -->
<g filter="url(#k-gouache-lite)">
  <path d="M-30 780 Q240 765 520 778 T1030 772 L1030 1030 L-30 1030Z" fill="url(#s23-lagoon)"/>
  <ellipse cx="705" cy="890" rx="280" ry="110" fill="url(#s23-warm)"/>
</g>

<!-- 2. Marco delicado de pétalos acuarela-gouache y motas doradas en las esquinas exteriores (fuera de S) -->
<g opacity=".48" filter="url(#k-soft)">
  <ellipse cx="75" cy="70" rx="140" ry="120" fill="url(#s23-warm)"/>
  <ellipse cx="925" cy="75" rx="140" ry="120" fill="url(#s23-warm)"/>
  <ellipse cx="60" cy="640" rx="95" ry="130" fill="url(#s23-warm)" opacity=".65"/>
  <ellipse cx="940" cy="620" rx="95" ry="130" fill="url(#s23-warm)" opacity=".65"/>
</g>

<!-- Pétalos translúcidos pintados en esquina superior izquierda -->
<g>
  <g transform="translate(54 68) rotate(32)" opacity=".55">
    <path d="M0 -36 C17 -19 17 19 0 36 C-17 19 -17 -19 0 -36Z" fill="url(#s23-petal-wash)"/>
    <path d="M0 -24 L0 24" stroke="#fff7cf" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>
  </g>
  <g transform="translate(118 46) rotate(68)" opacity=".45">
    <path d="M0 -29 C14 -15 14 15 0 29 C-14 15 -14 -15 0 -29Z" fill="url(#s23-petal-wash)"/>
  </g>
  <g transform="translate(46 144) rotate(-18)" opacity=".46">
    <path d="M0 -28 C13 -15 13 15 0 28 C-13 15 -13 -15 0 -28Z" fill="url(#s23-petal-wash)"/>
  </g>
  <g transform="translate(154 106) rotate(44)" opacity=".36">
    <path d="M0 -21 C10 -11 10 11 0 21 C-10 11 -10 -11 0 -21Z" fill="#ffe17d"/>
  </g>
  <g transform="translate(86 228) rotate(-32)" opacity=".36">
    <path d="M0 -19 C9 -10 9 10 0 19 C-9 10 -9 -10 0 -19Z" fill="#f7c631"/>
  </g>
  <g transform="translate(112 520) rotate(22)" opacity=".32">
    <path d="M0 -17 C8 -9 8 9 0 17 C-8 9 -8 -9 0 -17Z" fill="#ffe17d"/>
  </g>
</g>

<!-- Pétalos translúcidos pintados en esquina superior derecha -->
<g>
  <g transform="translate(944 74) rotate(-36)" opacity=".55">
    <path d="M0 -36 C17 -19 17 19 0 36 C-17 19 -17 -19 0 -36Z" fill="url(#s23-petal-wash)"/>
    <path d="M0 -24 L0 24" stroke="#fff7cf" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>
  </g>
  <g transform="translate(880 50) rotate(-72)" opacity=".44">
    <path d="M0 -28 C13 -15 13 15 0 28 C-13 15 -13 -15 0 -28Z" fill="url(#s23-petal-wash)"/>
  </g>
  <g transform="translate(952 152) rotate(22)" opacity=".46">
    <path d="M0 -25 C12 -14 12 14 0 25 C-12 14 -12 -14 0 -25Z" fill="url(#s23-petal-wash)"/>
  </g>
  <g transform="translate(848 118) rotate(-42)" opacity=".36">
    <path d="M0 -20 C9 -10 9 10 0 20 C-9 10 -9 -10 0 -20Z" fill="#ffe17d"/>
  </g>
  <g transform="translate(904 285) rotate(28)" opacity=".36">
    <path d="M0 -18 C8 -9 8 9 0 18 C-8 9 -8 -9 0 -18Z" fill="#f7c631"/>
  </g>
  <g transform="translate(884 560) rotate(-25)" opacity=".32">
    <path d="M0 -17 C8 -9 8 9 0 17 C-8 9 -8 -9 0 -17Z" fill="#ffe17d"/>
  </g>
</g>

<!-- Motas doradas flotando suavemente en los márgenes -->
<g fill="#f5b841" opacity=".45">
  <circle cx="96" cy="182" r="4"/><circle cx="136" cy="295" r="2.8"/><circle cx="78" cy="402" r="3.5"/>
  <circle cx="118" cy="645" r="3.2"/><circle cx="884" cy="188" r="3.8"/><circle cx="862" cy="368" r="2.8"/>
  <circle cx="922" cy="445" r="3.6"/><circle cx="878" cy="672" r="3.2"/>
</g>

<!-- 3. Reflejos y destellos suaves en la laguna turquesa -->
<g fill="none" stroke="#ffffff" stroke-linecap="round">
  <path d="M40 822 q24 -4 48 0" stroke-width="2.4" opacity=".55"/>
  <path d="M160 854 q28 -4 56 0" stroke-width="2.6" opacity=".6"/>
  <path d="M310 818 q22 -4 44 0" stroke-width="2.2" opacity=".45"/>
  <path d="M420 842 q26 -4 52 0" stroke-width="2.4" opacity=".55"/>
  <path d="M120 920 q24 -4 48 0" stroke-width="2.5" opacity=".55"/>
  <path d="M295 954 q30 -4 60 0" stroke-width="2.8" opacity=".5"/>
  <path d="M475 942 q26 -4 52 0" stroke-width="2.4" opacity=".55"/>
  <path d="M885 836 q22 -4 44 0" stroke-width="2.4" opacity=".5"/>
  <path d="M905 918 q26 -4 52 0" stroke-width="2.6" opacity=".55"/>
</g>

<!-- Ondas concéntricas alrededor del girasol flotante (cx=705, cy=882) -->
<g fill="none" stroke="#ffffff" stroke-linecap="round">
  <ellipse cx="705" cy="882" rx="142" ry="42" stroke-width="3" opacity=".82"/>
  <ellipse cx="705" cy="882" rx="198" ry="60" stroke-width="2.4" opacity=".55"/>
  <ellipse cx="705" cy="882" rx="262" ry="80" stroke-width="2" opacity=".35"/>
</g>
<g fill="none" stroke="#45b7c6" stroke-linecap="round">
  <ellipse cx="705" cy="885" rx="148" ry="45" stroke-width="1.6" opacity=".35"/>
  <ellipse cx="705" cy="885" rx="204" ry="63" stroke-width="1.6" opacity=".24"/>
</g>

<!-- 4. Girasol flotante con hojas integradas debajo y Chispa dormida acurrucada encima -->
<g transform="translate(705 876)">
  <g class="a-bob">
    <g filter="url(#k-fig)">
      <ellipse cx="0" cy="20" rx="122" ry="32" fill="url(#s23-shadow)"/>
      <!-- Hojas ancladas orgánicamente debajo de los pétalos del girasol -->
      <g transform="translate(-52 6) rotate(-108)"><use href="#k-hoja-girasol" x="-28" y="-72" width="56" height="72"/></g>
      <g transform="translate(54 8) rotate(106)"><use href="#k-hoja-girasol" x="-27" y="-68" width="54" height="68"/></g>
      <!-- Flor de girasol flotando en escorzo -->
      <g transform="scale(1 .58)"><use href="#k-girasol-front" x="-124" y="-124" width="248" height="248"/></g>
      <!-- Lupa pequeña cerrada descansando sobre un pétalo junto a Chispa -->
      <g transform="translate(-68 18) rotate(-14)">
        <ellipse cx="2" cy="5" rx="23" ry="10" fill="#b97614" opacity=".42"/>
        <!-- Funda plegable de cuero/latón cerrada bajo el aro -->
        <path d="M-24 -2 C-24 -12 -6 -14 14 -10 C25 -7 28 0 24 6 C14 12 -14 12 -24 5Z" fill="url(#s23-case)" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M-19 -2 C-10 -8 8 -8 20 -3" fill="none" stroke="#c88d5c" stroke-width="1.3" stroke-linecap="round" opacity=".65"/>
        <!-- Aro de latón y lente asomando apenas en descanso -->
        <ellipse cx="-2" cy="-2" rx="16.5" ry="9.5" fill="#fff7dc" fill-opacity=".35"/>
        <ellipse cx="-2" cy="-2" rx="16.5" ry="9.5" fill="url(#s23-glass)"/>
        <ellipse cx="-2" cy="-2" rx="16.5" ry="9.5" fill="none" stroke="#5b3a2a" stroke-width="5.6"/>
        <ellipse cx="-2" cy="-2" rx="16.5" ry="9.5" fill="none" stroke="url(#s23-brass)" stroke-width="3.2"/>
        <path d="M-12 -5 A11 6 0 0 1 -2 -8.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".88"/>
        <!-- Pestillo / bisagra de cierre en latón -->
        <path d="M13 -8 L25 -5 L24 3 L13 4Z" fill="url(#s23-brass)" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="19" cy="-2" r="2.2" fill="#5b3a2a"/>
        <circle cx="28" cy="-1" r="3" fill="none" stroke="#c99942" stroke-width="1.8"/>
      </g>
    </g>
    <!-- Chispa dormida acurrucada en el centro del girasol -->
    <g transform="translate(-56 -104)">
      <use href="#k-chispa-dormida" x="0" y="0" width="112" height="112"/>
    </g>
  </g>
</g>

<!-- Burbujitas de sueño flotando sobre Chispa -->
<g transform="translate(772 810)">
  <g class="a-float" style="animation-delay:-1s">
    <circle cx="0" cy="0" r="5" fill="none" stroke="#7ec8d4" stroke-width="2"/>
    <circle cx="22" cy="-14" r="7.2" fill="none" stroke="#7ec8d4" stroke-width="2"/>
    <circle cx="50" cy="-30" r="9.5" fill="none" stroke="#7ec8d4" stroke-width="2"/>
  </g>
</g>

<!-- Pétalos flotando suavemente en la laguna turquesa -->
<g transform="translate(260 896)">
  <g class="a-bob" style="animation-delay:-2s">
    <g transform="scale(1 .6) rotate(18)"><path d="M-20 0 C-10 -8 10 -8 20 0 C10 8 -10 8 -20 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="1.8"/></g>
    <path d="M-22 7 q22 5 44 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".72"/>
  </g>
</g>
<g transform="translate(910 946)">
  <g class="a-bob" style="animation-delay:-4s">
    <g transform="scale(1 .6) rotate(-26)"><path d="M-20 0 C-10 -8 10 -8 20 0 C10 8 -10 8 -20 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="1.8"/></g>
    <path d="M-22 7 q22 5 44 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".72"/>
  </g>
</g>
<g transform="translate(150 960)">
  <g class="a-bob" style="animation-delay:-1s">
    <g transform="scale(1 .6) rotate(52)"><path d="M-18 0 C-9 -7 9 -7 18 0 C9 7 -9 7 -18 0Z" fill="#f9cc3c" stroke="#d08f1f" stroke-width="1.8"/></g>
    <path d="M-20 7 q20 5 40 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".72"/>
  </g>
</g>

<!-- Destellos centelleantes en las esquinas exteriores -->
<g class="a-twinkle" style="animation-delay:0s"><use href="#k-destello" x="150" y="76" width="22" height="22" opacity=".75"/></g>
<g class="a-twinkle" style="animation-delay:-0.9s"><use href="#k-destello" x="842" y="72" width="22" height="22" opacity=".75"/></g>
<g class="a-twinkle" style="animation-delay:-1.7s"><use href="#k-destello" x="888" y="782" width="20" height="20" opacity=".72"/></g>
<g class="a-twinkle" style="animation-delay:-2.4s"><use href="#k-destello" x="92" y="788" width="20" height="20" opacity=".7"/></g>

<rect width="1000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
