// arte/escenas/p19b-graduacion-familia.js â€” Vista 17 (PÃ¡gs. 33â€“34 Â· Acto III)
// Tema: GraduaciÃ³n de Mar de Miel y toda su familia fiel a ref_familia_graduacion.jpg bajo un atardecer dorado Ghibli.
(window.ESCENAS = window.ESCENAS || {})['p19b-graduacion-familia'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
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
  <!-- Pradera continua y luminosa (sin cortes ni parches bruscos en R) -->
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

  <!-- Vestido azul cielo de Mar de Miel -->
  <linearGradient id="s19b-sky-dress" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#c3e7fb"/>
    <stop offset=".48" stop-color="#8ecae6"/>
    <stop offset="1" stop-color="#65aad0"/>
  </linearGradient>
  <!-- SuÃ©ter rojo cÃ¡lido de Alejandro -->
  <linearGradient id="s19b-red-shirt" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ed594c"/>
    <stop offset=".55" stop-color="#d4392e"/>
    <stop offset="1" stop-color="#a5231b"/>
  </linearGradient>
  <!-- CÃ¡rdigan rosa de la abuelita -->
  <linearGradient id="s19b-cardigan" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fdc4d8"/>
    <stop offset="1" stop-color="#ec92b3"/>
  </linearGradient>
  <!-- Trajes oscuros con calidez Ghibli (nunca negro plano) -->
  <linearGradient id="s19b-coat" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#3a333d"/>
    <stop offset=".5" stop-color="#28232b"/>
    <stop offset="1" stop-color="#1b171d"/>
  </linearGradient>
  <!-- Tul blanco de la hermanita hadita -->
  <linearGradient id="s19b-tulle" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset=".65" stop-color="#f8f2ea"/>
    <stop offset="1" stop-color="#e5dcd2"/>
  </linearGradient>
  <!-- Diploma dorado -->
  <linearGradient id="s19b-diploma" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fffcf0"/>
    <stop offset=".6" stop-color="#ffe79e"/>
    <stop offset="1" stop-color="#f5c24b"/>
  </linearGradient>

  <!-- Ojo estilo Ghibli expresivo para familia y hermanitos -->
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

<!-- Colinas lejanas suaves sin contorno -->
<g filter="url(#k-soft)">
  <path d="M-30 630 C280 572 640 595 980 614 C1320 632 1680 568 2030 594 L2030 1030 L-30 1030Z"
        fill="url(#s19b-hill-far)" opacity=".6"/>
</g>

<!-- 2. PRADERA / TERRAZA DORADA CONTINUA (suave y sin cortes en R x1380-1940 y660-925) -->
<g filter="url(#k-gouache-lite)">
  <path d="M-30 735 C340 718 720 726 1020 698 C1280 672 1530 618 2030 628 L2030 1030 L-30 1030Z"
        fill="url(#s19b-meadow)"/>
</g>
<ellipse cx="1660" cy="795" rx="360" ry="155" fill="url(#s19b-r-glow)" filter="url(#k-soft)"/>

<!-- Nubes pastel de atardecer fuera de L y R -->
<g class="a-drift" style="animation-delay:-5s"><use href="#k-nube-atardecer" x="680" y="92" width="260" height="138" opacity=".62"/></g>
<g class="a-drift" style="animation-delay:-22s"><use href="#k-nube-atardecer" x="1665" y="72" width="265" height="140" opacity=".58"/></g>

<!-- Girasoles suaves en las orillas laterales -->
<g opacity=".88">
  <use href="#k-girasol-planta" x="34" y="618" width="112" height="336"/>
  <use href="#k-girasol-planta" x="1845" y="348" width="115" height="345"/>
</g>

<!-- Florecitas silvestres en la pradera izquierda/centro (fuera de R) -->
<g opacity=".78">
  <use href="#k-flor-lila" x="140" y="848" width="36" height="72"/>
  <use href="#k-flor-blanca" x="485" y="882" width="32" height="64"/>
  <use href="#k-flor-lila" x="885" y="845" width="34" height="68"/>
  <use href="#k-flor-blanca" x="1225" y="728" width="32" height="64"/>
</g>

<!-- 3. CONSTELACIÃ“N COMPARTIDA Y ARCO DE LUZ FESTIVO EN EL CIELO -->
<ellipse cx="1395" cy="185" rx="235" ry="112" fill="url(#s19b-const-halo)" opacity=".78"/>
<g id="s19b-constellation" opacity=".88">
  <path d="M585 525 C715 410 865 352 1005 336 C1130 320 1245 268 1375 142 C1455 86 1565 112 1675 182"
        fill="none" stroke="#fff7d4" stroke-width="2.6" stroke-dasharray="4 10" stroke-linecap="round"/>
  <path d="M1195 162 L1275 118 L1375 142 L1458 95 L1548 135 L1625 110 M1375 142 L1412 205 L1495 186 L1548 135"
        fill="none" stroke="#f5b841" stroke-width="1.8" stroke-dasharray="3 6" stroke-linecap="round"/>
  <g fill="#fffbe0" stroke="#e39d24" stroke-width="1">
    <circle cx="1195" cy="162" r="4"/><circle cx="1275" cy="118" r="4.5"/>
    <circle cx="1375" cy="142" r="5.5"/><circle cx="1458" cy="95" r="5"/>
    <circle cx="1548" cy="135" r="4.5"/><circle cx="1625" cy="110" r="4"/>
    <circle cx="1412" cy="205" r="4"/><circle cx="1495" cy="186" r="4.2"/>
  </g>
</g>

<!-- ========================================================================
     4. FAMILIA AGRUPADA EN SEMICÃRCULO CÃLIDO (x 160..920, y 420..920 â€” debajo de L y fuera del lomo 950!)
     ======================================================================== -->

<!-- Sombras suaves de contacto en el suelo -->
<g fill="#8c5a3c" opacity=".18" filter="url(#k-blur4)">
  <ellipse cx="220" cy="830" rx="46" ry="11"/>
  <ellipse cx="348" cy="902" rx="56" ry="13"/>
  <ellipse cx="486" cy="804" rx="44" ry="11"/>
  <ellipse cx="595" cy="884" rx="38" ry="10"/>
  <ellipse cx="662" cy="738" rx="42" ry="10"/>
  <ellipse cx="755" cy="892" rx="40" ry="10"/>
  <ellipse cx="835" cy="744" rx="44" ry="10"/>
  <ellipse cx="1142" cy="758" rx="38" ry="10"/>
  <ellipse cx="1400" cy="634" rx="56" ry="12"/>
  <ellipse cx="1612" cy="618" rx="54" ry="12"/>
</g>

<!-- 4A. FILA TRASERA IZQUIERDA (hombros agrupados cÃ¡lidamente en semicÃ­rculo) -->
<g id="s19b-family-back" filter="url(#k-fig)">

  <!-- 1) TÃ­a / MamÃ¡ 1 (extremo izquierdo: sombrero negro ancho + abrigo + bufanda rayada) -->
  <g transform="translate(222 442)">
    <path d="M-24 252 L-5 252 L-7 372 L-27 372Z M5 252 L24 252 L27 372 L7 372Z"
          fill="#242026" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-32 368 L-5 368 C-2 378 -4 386 -12 386 L-34 386 C-40 382 -38 372 -32 368Z" fill="#3a333b" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M5 368 L32 368 C38 372 40 382 34 386 L12 386 C4 386 2 378 5 368Z" fill="#3a333b" stroke="#5b3a2a" stroke-width="2.6"/>
    <line x1="-35" y1="382" x2="-6" y2="382" stroke="#e5dfd5" stroke-width="2.5"/>
    <line x1="6" y1="382" x2="35" y2="382" stroke="#e5dfd5" stroke-width="2.5"/>
    <path d="M-34 122 C-48 106 -58 88 -66 72 L-50 62 C-42 78 -34 94 -22 108Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-67 66 C-72 56 -64 48 -55 52 C-48 56 -48 66 -54 70 Z" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-34 114 C-38 96 -22 88 0 88 C22 88 38 96 34 114 L46 276 C20 286 -20 286 -46 276Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <!-- Solapas sutiles y pliegues del abrigo -->
    <path d="M-24 100 L-10 144 M24 100 L10 144" stroke="#524654" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Bufanda rayada cÃ¡lida -->
    <path d="M-16 94 L-30 242 L-10 244 L-2 102 Z M4 98 L16 240 L34 238 L20 94 Z"
          fill="#e7caa0" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M-14 112 L-24 232 M-8 112 L-16 232 M10 112 L21 230 M16 112 L27 230"
          stroke="#7b4a2a" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M-10 70 L10 70 L11 94 Q0 100 -11 94Z" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M0 16 C22 16 32 32 31 50 C30 68 16 80 0 80 C-16 80 -30 68 -31 50 C-32 32 -22 16 0 16Z"
          fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.8"/>
    <use href="#s19b-eye" x="-11" y="47" width="14" height="16"/><use href="#s19b-eye" x="11" y="47" width="14" height="16"/>
    <path d="M-17 37 Q-11 33 -5 36 M5 36 Q11 33 17 37" fill="none" stroke="#4a3126" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="-17" cy="57" rx="7" ry="4" fill="#f29b9b" opacity=".52"/>
    <ellipse cx="17" cy="57" rx="7" ry="4" fill="#f29b9b" opacity=".52"/>
    <path d="M-1 55 q2 2.4 0 4" fill="none" stroke="#b07c5e" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-9 63 Q0 71 9 63" fill="none" stroke="#5b3a2a" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="0" cy="24" rx="64" ry="14" fill="#1d191e" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-31 22 C-28 -4 28 -4 31 22 Z" fill="#2a242b" stroke="#5b3a2a" stroke-width="2.8"/>
  </g>

  <!-- 2) TÃ­o / PapÃ¡ 1 (sombrero de copa, barba, corbatÃ­n, abrigo) -->
  <g transform="translate(352 426)">
    <path d="M-23 260 L-5 260 L-6 372 L-24 372Z M5 260 L23 260 L24 372 L6 372Z" fill="#232026" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-36 118 C-40 98 -22 92 0 92 C22 92 40 98 36 118 L42 278 L-42 278Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="-14,92 14,92 0,148" fill="#faf5ec" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-10 100 L0 105 L10 100 L10 112 L0 107 L-10 112 Z" fill="#4e525c" stroke="#5b3a2a" stroke-width="1.8"/>
    <path d="M-10 70 L10 70 L11 94 Q0 100 -11 94Z" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M0 18 C21 18 30 33 29 51 C28 69 15 81 0 81 C-15 81 -28 69 -29 51 C-30 33 -21 18 0 18Z"
          fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-27 52 C-25 81 25 81 27 52 C20 62 9 65 0 65 C-9 65 -20 62 -27 52Z" fill="#3a2f2b" opacity=".88"/>
    <use href="#s19b-eye" x="-10" y="47" width="14" height="16"/><use href="#s19b-eye" x="10" y="47" width="14" height="16"/>
    <path d="M-15 37 Q-10 33 -4 36 M4 36 Q10 33 15 37" fill="none" stroke="#2b1d16" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-1 55 q2 2.2 0 3.6" fill="none" stroke="#9e6d50" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-8 63 Q0 71 8 63" fill="none" stroke="#fff6e8" stroke-width="2.3" stroke-linecap="round"/>
    <ellipse cx="0" cy="24" rx="44" ry="10" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-24 22 L-28 -24 C-12 -30 12 -30 28 -24 L24 22 Z" fill="#28242b" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-24 14 L24 14" stroke="#5c5260" stroke-width="5"/>
  </g>

  <!-- 3) Abuelito (traje oscuro, chaleco, corbatÃ­n negro, gafas rectangulares, bombÃ­n) -->
  <g transform="translate(486 422)">
    <path d="M-24 256 L-5 256 L-6 368 L-24 368Z M5 256 L24 256 L24 368 L6 368Z" fill="#232026" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-34 364 L-5 364 L-4 378 L-36 378 C-40 374 -39 367 -34 364Z" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M5 364 L34 364 C39 367 40 374 36 378 L4 378 Z" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-38 116 C-40 96 -22 90 0 90 C22 90 40 96 38 116 L44 268 C18 274 -18 274 -44 268Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-24 98 L-10 148 M24 98 L10 148" stroke="#524654" stroke-width="2" stroke-linecap="round"/>
    <polygon points="-15,90 15,90 0,145" fill="#faf5ec" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-13 100 L0 106 L13 100 L13 114 L0 108 L-13 114 Z" fill="#1d1a1f" stroke="#5b3a2a" stroke-width="1.8"/>
    <path d="M-10 70 L10 70 L11 92 Q0 98 -11 92Z" fill="#e6c0a2" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M0 20 C22 20 30 34 29 52 C28 70 15 82 0 82 C-15 82 -28 70 -29 52 C-30 34 -22 20 0 20Z"
          fill="#e6c0a2" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-29 42 C-32 28 -22 24 -17 28 M29 42 C32 28 22 24 17 28" fill="#8b8a8e" stroke="#5b3a2a" stroke-width="2"/>
    <use href="#s19b-eye" x="-10" y="48" width="14" height="16"/><use href="#s19b-eye" x="10" y="48" width="14" height="16"/>
    <rect x="-21" y="41" width="18" height="13" rx="3" fill="#ffffff" fill-opacity=".22" stroke="#5b3a2a" stroke-width="2.1"/>
    <rect x="3" y="41" width="18" height="13" rx="3" fill="#ffffff" fill-opacity=".22" stroke="#5b3a2a" stroke-width="2.1"/>
    <line x1="-3" y1="47" x2="3" y2="47" stroke="#5b3a2a" stroke-width="2"/>
    <ellipse cx="-16" cy="58" rx="6" ry="3.5" fill="#f29b9b" opacity=".45"/>
    <ellipse cx="16" cy="58" rx="6" ry="3.5" fill="#f29b9b" opacity=".45"/>
    <path d="M-1 57 q2 2.2 0 3.6" fill="none" stroke="#9e6d50" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-8 65 Q0 72 8 65" fill="none" stroke="#5b3a2a" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="0" cy="24" rx="44" ry="10" fill="#241c20" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-26 22 C-26 -6 26 -6 26 22 Z" fill="#35282e" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-25 16 Q0 20 25 16" fill="none" stroke="#6c4b4e" stroke-width="4"/>
  </g>

  <!-- 4) TÃ­a / MamÃ¡ 2 (pelo negro suelto ondulado con cuello visible â€” Â¡NO capucha! â€” brazo alzado festejando) -->
  <g transform="translate(662 444)">
    <path d="M-22 252 L-5 252 L-6 290 L-22 290Z M5 252 L22 252 L22 290 L6 290Z" fill="#231f25" stroke="#5b3a2a" stroke-width="2.6"/>
    <!-- Brazo derecho alzado celebrando -->
    <path d="M-24 108 L-34 26 L-18 24 L-10 100Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-34 22 C-36 12 -26 6 -18 12 C-14 18 -18 26 -26 26Z" fill="#e0b290" stroke="#5b3a2a" stroke-width="2.4"/>
    <!-- Pelo largo detrÃ¡s de los hombros -->
    <path d="M-32 42 C-38 78 -40 124 -30 148 L30 148 C40 124 38 78 32 42Z" fill="#171316" stroke="#5b3a2a" stroke-width="2.6"/>
    <!-- Blusa y chaqueta oscura con escote en V mostrando el cuello -->
    <path d="M-34 114 C-36 96 -20 90 0 90 C20 90 36 96 34 114 L42 268 L-42 268Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-12 90 L0 116 L12 90 Z" fill="#e0b290" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-9 70 L9 70 L10 92 Q0 96 -10 92Z" fill="#e0b290" stroke="#5b3a2a" stroke-width="2.4"/>
    <!-- Cabeza y cabello con raya al medio -->
    <path d="M0 20 C20 20 28 34 27 51 C26 68 14 80 0 80 C-14 80 -26 68 -27 51 C-28 34 -20 20 0 20Z"
          fill="#e0b290" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-28 46 C-28 14 28 14 28 46 C22 28 6 24 0 28 C-6 24 -22 28 -28 46Z" fill="#171316"/>
    <path d="M-28 42 C-32 66 -28 96 -22 114 M28 42 C32 66 28 96 22 114" fill="none" stroke="#171316" stroke-width="7" stroke-linecap="round"/>
    <use href="#s19b-eye" x="-9" y="48" width="14" height="16"/><use href="#s19b-eye" x="9" y="48" width="14" height="16"/>
    <path d="M-14 39 Q-9 36 -4 39 M4 39 Q9 36 14 39" fill="none" stroke="#2b1d16" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="-15" cy="57" rx="6" ry="3.5" fill="#f29b9b" opacity=".52"/>
    <ellipse cx="15" cy="57" rx="6" ry="3.5" fill="#f29b9b" opacity=".52"/>
    <path d="M-8 63 Q0 70 8 63" fill="none" stroke="#5b3a2a" stroke-width="2.3" stroke-linecap="round"/>
  </g>

  <!-- 5) TÃ­o / PapÃ¡ 2 (traje/capa oscura con cuello blanco + melena natural a los lados â€” Â¡NO capucha!) -->
  <g transform="translate(835 450)">
    <path d="M-22 252 L-5 252 L-6 292 L-22 292Z M5 252 L22 252 L22 292 L6 292Z" fill="#231f25" stroke="#5b3a2a" stroke-width="2.6"/>
    <!-- Capa / tÃºnica oscura con cuello blanco -->
    <path d="M-42 114 C-38 96 -20 90 0 90 C20 90 38 96 42 114 L48 272 C18 280 -18 280 -48 272Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-18 92 L0 112 L18 92 Z" fill="#faf5ec" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-26 112 L-30 264 M26 112 L30 264" stroke="#483e4a" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Melena oscura natural detrÃ¡s de la cara -->
    <path d="M-32 42 C-38 66 -38 90 -30 98 L30 98 C38 90 38 66 32 42 C26 12 -26 12 -32 42Z"
          fill="#1b171b" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-10 70 L10 70 L11 92 Q0 98 -11 92Z" fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M0 22 C20 22 28 35 27 52 C26 69 14 80 0 80 C-14 80 -26 69 -27 52 C-28 35 -20 22 0 22Z"
          fill="#e5be9e" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-27 42 C-20 20 20 20 27 42 C14 28 -14 28 -27 42Z" fill="#1b171b"/>
    <use href="#s19b-eye" x="-9" y="49" width="14" height="16"/><use href="#s19b-eye" x="9" y="49" width="14" height="16"/>
    <path d="M-14 39 Q-9 36 -4 39 M4 39 Q9 36 14 39" fill="none" stroke="#2b1d16" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="-15" cy="58" rx="6" ry="3.5" fill="#f29b9b" opacity=".48"/>
    <ellipse cx="15" cy="58" rx="6" ry="3.5" fill="#f29b9b" opacity=".48"/>
    <path d="M-7 65 Q0 71 7 65" fill="none" stroke="#5b3a2a" stroke-width="2.3" stroke-linecap="round"/>
  </g>
</g>

<!-- 4B. FILA DELANTERA IZQUIERDA: ABUELITA + HERMANITA GAFAS ROSAS + HERMANITA HADITA -->
<g id="s19b-family-front-left" filter="url(#k-fig)">

  <!-- 6) Abuelita sentada dulce (cÃ¡rdigan rosado + carterita fucsia con perlas + gafas + mocasines rosados) -->
  <g transform="translate(348 562)">
    <path d="M-36 226 L-46 322 M36 226 L46 322" stroke="#3b3136" stroke-width="6" stroke-linecap="round"/>
    <path d="M-28 228 L-10 228 L-14 318 L-31 318Z M10 228 L28 228 L31 318 L14 318Z"
          fill="#e2b494" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-35 316 C-37 328 -14 332 -10 322 L-12 314Z" fill="#f2889b" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M12 314 L10 322 C14 332 37 328 35 316Z" fill="#f2889b" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-48 172 L48 172 L58 242 C22 252 -22 252 -58 242Z"
          fill="#f9d8e2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-36 94 L36 94 L40 178 L-40 178Z" fill="#f6adc6" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-46 102 C-46 86 -26 84 -12 88 L-10 184 L-48 184Z" fill="url(#s19b-cardigan)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M46 102 C46 86 26 84 12 88 L10 184 L48 184Z" fill="url(#s19b-cardigan)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-46 124 C-52 154 -40 182 -16 192 L-10 178 C-26 170 -34 150 -32 126Z"
          fill="url(#s19b-cardigan)" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M46 124 C52 154 40 182 16 192 L10 178 C26 170 34 150 32 126Z"
          fill="url(#s19b-cardigan)" stroke="#5b3a2a" stroke-width="2.4"/>
    <circle cx="-12" cy="186" r="8" fill="#e6be9c" stroke="#5b3a2a" stroke-width="2.2"/>
    <circle cx="12" cy="186" r="8" fill="#e6be9c" stroke="#5b3a2a" stroke-width="2.2"/>
    <g transform="translate(0 190)">
      <path d="M-16 0 C-16 -14 16 -14 16 0" fill="none" stroke="#fff7f9" stroke-width="5" stroke-dasharray="1 6" stroke-linecap="round"/>
      <rect x="-24" y="0" width="48" height="28" rx="10" fill="#f24998" stroke="#5b3a2a" stroke-width="2.4"/>
      <circle cx="0" cy="14" r="4" fill="#ffd966" stroke="#5b3a2a" stroke-width="1.4"/>
    </g>
    <path d="M-9 68 L9 68 L10 90 Q0 96 -10 90Z" fill="#e6be9c" stroke="#5b3a2a" stroke-width="2.4"/>
    <circle cx="-28" cy="55" r="3.8" fill="#f5c24b" stroke="#5b3a2a" stroke-width="1.5"/>
    <circle cx="28" cy="55" r="3.8" fill="#f5c24b" stroke="#5b3a2a" stroke-width="1.5"/>
    <circle cx="0" cy="13" r="14" fill="#635a60" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M0 16 C21 16 29 30 28 48 C27 65 14 77 0 77 C-14 77 -27 65 -28 48 C-29 30 -21 16 0 16Z"
          fill="#e6be9c" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-27 38 C-27 14 27 14 27 38 C16 23 -16 23 -27 38Z" fill="#776d73" stroke="#5b3a2a" stroke-width="2.4"/>
    <use href="#s19b-eye" x="-10" y="45" width="14" height="16"/><use href="#s19b-eye" x="10" y="45" width="14" height="16"/>
    <rect x="-21" y="37" width="18" height="14" rx="4" fill="#ffffff" fill-opacity=".26" stroke="#9b7c86" stroke-width="2.1"/>
    <rect x="3" y="37" width="18" height="14" rx="4" fill="#ffffff" fill-opacity=".26" stroke="#9b7c86" stroke-width="2.1"/>
    <line x1="-3" y1="44" x2="3" y2="44" stroke="#9b7c86" stroke-width="2"/>
    <ellipse cx="-16" cy="56" rx="6.5" ry="3.8" fill="#f29b9b" opacity=".55"/>
    <ellipse cx="16" cy="56" rx="6.5" ry="3.8" fill="#f29b9b" opacity=".55"/>
    <path d="M-7 62 Q0 68 7 62" fill="none" stroke="#5b3a2a" stroke-width="2.3" stroke-linecap="round"/>
  </g>

  <!-- 7) Hermanita mayor con tÃºnica mÃ¡gica y gafas rosadas estilo Luna -->
  <g transform="translate(595 548)">
    <path d="M-18 242 L-5 242 L-6 318 L-19 318Z M5 242 L18 242 L19 318 L6 318Z"
          fill="#1e1b22" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-24 316 L-5 316 L-4 328 L-26 328 C-30 324 -28 318 -24 316Z" fill="#262129" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M5 316 L24 316 C28 318 30 324 26 328 L4 328 Z" fill="#262129" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-28 96 C-38 122 -42 152 -36 176 L-22 172 C-26 150 -24 128 -18 106Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6"/>
    <circle cx="-28" cy="178" r="6.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-28 96 C-30 82 -14 78 0 78 C14 78 30 82 28 96 L44 252 C18 260 -18 260 -44 252Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <polygon points="-10,80 10,80 0,115" fill="#faf5ec" stroke="#5b3a2a" stroke-width="1.8"/>
    <polygon points="-4,86 4,86 6,132 0,140 -6,132" fill="#2f5ca8" stroke="#5b3a2a" stroke-width="1.6"/>
    <path d="M22 96 L58 66 L64 78 L28 112Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="62" cy="70" r="7.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <line x1="65" y1="66" x2="94" y2="34" stroke="#6b4226" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="96" cy="32" r="5" fill="#fff7b2" opacity=".9"/>
    <path d="M-26 32 C-34 62 -32 100 -24 116 L24 116 C32 100 34 62 26 32Z" fill="#181316" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-7 64 L7 64 L8 80 Q0 85 -8 80Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 16 C19 16 26 28 25 44 C25 59 13 70 0 70 C-13 70 -25 59 -25 44 C-26 28 -19 16 0 16Z"
          fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-25 38 C-24 14 24 14 25 38 C15 26 -15 26 -25 38Z" fill="#181316"/>
    <g transform="translate(0 42) scale(1.12)">
      <use href="#s19b-eye" x="-10" y="0" width="14" height="16"/><use href="#s19b-eye" x="10" y="0" width="14" height="16"/>
    </g>
    <path d="M-25 36 L-15 30 L-5 34 L-2 46 L-12 52 L-23 47 Z" fill="#ff9ac2" fill-opacity=".4" stroke="#e85896" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M25 36 L15 30 L5 34 L2 46 L12 52 L23 47 Z" fill="#ff9ac2" fill-opacity=".4" stroke="#e85896" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="-5" y1="41" x2="5" y2="41" stroke="#e85896" stroke-width="2.3"/>
    <ellipse cx="-14" cy="54" rx="5.5" ry="3" fill="#f29b9b" opacity=".52"/>
    <ellipse cx="14" cy="54" rx="5.5" ry="3" fill="#f29b9b" opacity=".52"/>
    <path d="M-5 59 Q0 64 5 59" fill="none" stroke="#5b3a2a" stroke-width="2.1" stroke-linecap="round"/>
  </g>

  <!-- 8) Hermanita menor hadita (vestido blanco de tul + perlas + alitas translÃºcidas + antifaz perlado) -->
  <g transform="translate(758 580)">
    <path d="M-8 92 C-54 34 -68 106 -16 144 C-44 152 -44 196 -12 184 Z"
          fill="#f2fcff" fill-opacity=".76" stroke="#9ecfdc" stroke-width="2.2"/>
    <path d="M8 92 C54 34 68 106 16 144 C44 152 44 196 12 184 Z"
          fill="#f2fcff" fill-opacity=".76" stroke="#9ecfdc" stroke-width="2.2"/>
    <path d="M-16 222 L-4 222 L-5 294 L-16 294Z M4 222 L16 222 L16 294 L5 294Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-20 290 L-3 290 L-2 304 L-23 304 C-26 298 -24 292 -20 290Z" fill="#faf8f4" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M3 290 L20 290 C24 292 26 298 23 304 L2 304 Z" fill="#faf8f4" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-18 82 C-28 72 -38 62 -46 54 L-38 44 C-28 54 -18 64 -10 74Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M18 82 C28 72 38 62 46 54 L38 44 C28 54 18 64 10 74Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="-44" cy="48" r="6.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <circle cx="44" cy="48" r="6.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-18 76 L18 76 L20 124 L-20 124Z" fill="#ffffff" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-20 124 C-38 158 -48 200 -44 234 C-24 242 -10 232 0 242 C10 232 24 242 44 234 C48 200 38 158 20 124Z"
          fill="url(#s19b-tulle)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-28 162 Q0 174 28 162 M-36 196 Q0 208 36 196" fill="none" stroke="#dcd3ca" stroke-width="2"/>
    <path d="M-20 124 L20 124" stroke="#fffef9" stroke-width="5.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M-22 36 C-26 62 -24 88 -18 96 L18 96 C24 88 26 62 22 36Z" fill="#181316"/>
    <path d="M-6 60 L6 60 L7 76 Q0 81 -7 76Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 15 C17 15 24 26 23 41 C23 56 12 66 0 66 C-12 66 -23 56 -23 41 C-24 26 -17 15 0 15Z"
          fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-23 34 C-22 12 22 12 23 34 C12 24 -12 24 -23 34Z" fill="#181316"/>
    <path d="M-21 35 C-15 26 -5 29 0 33 C5 29 15 26 21 35 C18 44 6 44 0 40 C-6 44 -18 44 -21 35Z"
          fill="#fffdf7" stroke="#d4af56" stroke-width="2"/>
    <g transform="translate(0 37) scale(1.1)">
      <use href="#s19b-eye" x="-9" y="0" width="14" height="16"/><use href="#s19b-eye" x="9" y="0" width="14" height="16"/>
    </g>
    <ellipse cx="-13" cy="49" rx="5" ry="2.8" fill="#f29b9b" opacity=".52"/>
    <ellipse cx="13" cy="49" rx="5" ry="2.8" fill="#f29b9b" opacity=".52"/>
    <path d="M-4.5 54 Q0 59 4.5 54" fill="none" stroke="#5b3a2a" stroke-width="2.1" stroke-linecap="round"/>
  </g>
</g>

<!-- ========================================================================
     5. LADO DERECHO DEL LOMO: HERMANITO CON VARITA (x=1142) + MAR DE MIEL Y ALEJANDRO (encima de R)
     ======================================================================== -->

<!-- 5A. Hermanito menor con gafas redondas y varita soltando chispitas (x=1142, y=424..760) -->
<g id="s19b-little-brother" filter="url(#k-fig)">
  <g transform="translate(1142 424)">
    <path d="M-18 242 L-4 242 L-5 316 L-19 316Z M4 242 L18 242 L19 316 L5 316Z"
          fill="#221f26" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-22 314 L-3 314 L-2 328 L-25 328 C-28 322 -26 316 -22 314Z" fill="#222026" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M3 314 L22 314 C26 316 28 322 25 328 L2 328 Z" fill="#222026" stroke="#5b3a2a" stroke-width="2.2"/>
    <line x1="-23" y1="326" x2="-3" y2="326" stroke="#9be36d" stroke-width="2.6"/>
    <line x1="3" y1="326" x2="23" y2="326" stroke="#9be36d" stroke-width="2.6"/>
    <path d="M-28 98 C-36 126 -38 156 -32 178 L-18 174 C-22 154 -22 130 -16 108Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6"/>
    <circle cx="-24" cy="180" r="6.5" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-28 98 C-30 82 -14 78 0 78 C14 78 30 82 28 98 L40 250 C16 258 -16 258 -40 250Z"
          fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-10 82 L-16 248 M10 82 L16 248" stroke="#a62b2b" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="-10,80 10,80 0,115" fill="#faf5ec" stroke="#5b3a2a" stroke-width="1.8"/>
    <polygon points="-4,86 4,86 6,130 0,138 -6,130" fill="#a62b2b" stroke="#5b3a2a" stroke-width="1.6"/>
    <path d="M22 96 L58 64 L64 76 L28 112Z" fill="url(#s19b-coat)" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="63" cy="68" r="7.5" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2"/>
    <line x1="66" y1="65" x2="96" y2="28" stroke="#6b4226" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="98" cy="25" r="6" fill="#fff7b2" opacity=".95"/>
    <path d="M-7 64 L7 64 L8 80 Q0 85 -8 80Z" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 16 C19 16 26 28 25 44 C25 59 13 70 0 70 C-13 70 -25 59 -25 44 C-26 28 -19 16 0 16Z"
          fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-25 42 C-25 14 25 14 25 42 C18 30 10 26 2 32 C-4 26 -14 28 -25 42Z" fill="#221b1a" stroke="#5b3a2a" stroke-width="2.2"/>
    <g transform="translate(0 43) scale(1.1)">
      <use href="#s19b-eye" x="-9.5" y="0" width="14" height="16"/><use href="#s19b-eye" x="9.5" y="0" width="14" height="16"/>
    </g>
    <circle cx="-10" cy="43" r="8.5" fill="#ffffff" fill-opacity=".16" stroke="#221c20" stroke-width="3"/>
    <circle cx="10" cy="43" r="8.5" fill="#ffffff" fill-opacity=".16" stroke="#221c20" stroke-width="3"/>
    <line x1="-1.5" y1="43" x2="1.5" y2="43" stroke="#221c20" stroke-width="2.6"/>
    <ellipse cx="-14" cy="54" rx="5.5" ry="3" fill="#f29b9b" opacity=".5"/>
    <ellipse cx="14" cy="54" rx="5.5" ry="3" fill="#f29b9b" opacity=".5"/>
    <path d="M-5 59 Q0 64 5 59" fill="none" stroke="#5b3a2a" stroke-width="2.1" stroke-linecap="round"/>
  </g>
</g>

<!-- 5B. PROTAGONISTAS: ALEJANDRO (camisa roja cÃ¡lida) Y MAR DE MIEL (vestido azul cielo + birrete + diploma) -->
<g id="s19b-protagonists" filter="url(#k-fig)">

  <!-- ALEJANDRO (pies en yâ‰ˆ614, totalmente encima de R y=660) -->
  <g transform="translate(1522 158) scale(.75)">
    <path d="M84 360 L156 360 L162 586 L124 586 L120 430 L116 430 L112 586 L78 586Z"
          fill="#262328" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M74 582 L114 582 L116 606 L64 606 C58 598 62 586 74 582Z" fill="#242026" stroke="#5b3a2a" stroke-width="3"/>
    <path d="M126 582 L166 582 C178 586 182 598 176 606 L124 606 Z" fill="#242026" stroke="#5b3a2a" stroke-width="3"/>
    <line x1="65" y1="602" x2="115" y2="602" stroke="#f5f2ec" stroke-width="4"/>
    <line x1="125" y1="602" x2="175" y2="602" stroke="#f5f2ec" stroke-width="4"/>

    <path d="M108 174 L132 174 L133 216 Q120 223 107 216Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3"/>

    <!-- SuÃ©ter / camisa roja cÃ¡lida -->
    <path d="M78 212 C94 202 146 202 162 212 C176 220 184 242 186 276 L166 286 L162 376 C138 384 102 384 78 376 L74 286 L54 276 C56 242 64 220 78 212Z"
          fill="url(#s19b-red-shirt)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M142 208 C154 226 168 258 176 296 L190 288 C184 252 170 222 158 206Z"
          fill="#a67c52" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M150 222 L162 230 M158 242 L170 250 M166 262 L178 270" stroke="#755232" stroke-width="2" stroke-linecap="round"/>

    <!-- Brazo DERECHO de Alejandro (manilla negra #1f1a1c) en gesto cÃ¡lido -->
    <path d="M58 272 C46 298 46 322 66 334 C76 340 88 336 94 328 L86 314 C78 320 72 318 68 312 C64 304 68 288 76 276Z"
          fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M78 318 Q84 326 90 322" fill="none" stroke="#1f1a1c" stroke-width="6" stroke-linecap="round"/>
    <path d="M88 314 C98 308 108 314 106 324 C104 334 94 336 86 328 Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6"/>

    <!-- Brazo IZQUIERDO de Alejandro (reloj plateado #c9ccd1) levantado festejando -->
    <path d="M178 268 C198 282 212 272 218 242 L200 236 C194 256 184 260 166 254Z"
          fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M198 248 Q208 254 214 246" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="206" cy="249" r="7.5" fill="#c9ccd1" stroke="#5b3a2a" stroke-width="1.8"/>
    <circle cx="206" cy="249" r="4.8" fill="#f5f7f9"/>
    <path d="M204 236 C202 224 216 218 222 228 C226 238 218 246 208 242 Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6"/>

    <g transform="translate(240 0) scale(-1 1)">
      <use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>
    </g>
  </g>

  <!-- MAR DE MIEL (OpciÃ³n A fiel, vestido azul cielo, birrete con borla dorada, alzando diploma dorado) -->
  <g transform="translate(1312 182) scale(.73)">
    <use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>

    <!-- Piernas y zapatos bicolor blanco/negro -->
    <path d="M98 485 L116 485 L114 575 L100 575Z M124 485 L142 485 L140 575 L126 575Z"
          fill="#dfba9d" stroke="#5b3a2a" stroke-width="3"/>
    <path d="M97 570 L116 570 L118 608 L78 608 C72 608 72 596 82 590 Z" fill="#faf7f0" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M78 594 C84 590 92 592 94 608 L76 608 C72 604 73 598 78 594Z" fill="#231c22"/>
    <path d="M124 570 L143 570 L158 590 C168 596 168 608 162 608 L122 608 Z" fill="#faf7f0" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M162 594 C156 590 148 592 146 608 L164 608 C168 604 167 598 162 594Z" fill="#231c22"/>

    <path d="M110 174 L130 174 L131 216 Q120 223 109 216Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3"/>

    <!-- Vestido azul cielo (fiel a ref_familia_graduacion.jpg) -->
    <path d="M86 212 C98 204 142 204 154 212 C164 220 164 252 156 306 C174 374 188 440 196 496 C164 510 76 510 44 496 C52 440 66 374 84 306 C76 252 76 220 86 212Z"
          fill="url(#s19b-sky-dress)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M98 214 Q120 238 142 214" fill="none" stroke="#5a9bc4" stroke-width="2.4"/>
    <path d="M88 308 Q120 318 152 308 M102 330 C94 390 86 445 78 500 M122 332 L121 504 M140 330 C148 390 156 445 164 500"
          fill="none" stroke="#5a9bc4" stroke-width="2.2" stroke-linecap="round"/>

    <!-- Brazo DERECHO de Mar apoyado con gracia a su costado/cadera (con MANILLA MORADA y uÃ±as burdeos nÃ­tidas) -->
    <path d="M86 212 C60 224 46 258 42 296 L74 302 C78 272 84 248 92 234Z"
          fill="url(#s19b-sky-dress)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M48 296 C46 326 52 350 66 364 L82 354 C72 342 68 320 70 300Z"
          fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <!-- Manilla morada trenzada en muÃ±eca DERECHA de ella -->
    <path d="M62 348 Q70 354 78 348" fill="none" stroke="#5c3590" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M62 348 Q70 354 78 348" fill="none" stroke="#9b72d4" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>
    <!-- Mano derecha natural reposando con uÃ±as burdeos -->
    <path d="M66 362 C62 374 68 384 78 382 C86 380 88 368 82 358 Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>
    <ellipse cx="72" cy="381" rx="2.2" ry="1.7" fill="#7a1f2e"/>
    <ellipse cx="78" cy="381" rx="2.2" ry="1.7" fill="#7a1f2e"/>
    <ellipse cx="83" cy="376" rx="2.1" ry="1.6" fill="#7a1f2e"/>

    <!-- Brazo IZQUIERDO de Mar ALZADO sosteniendo su DIPLOMA DORADO + moÃ±a negra + anillo floral + uÃ±as burdeos -->
    <path d="M154 212 C180 202 204 176 218 144 L196 132 C184 158 168 182 148 196Z"
          fill="url(#s19b-sky-dress)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M214 138 C226 112 234 86 238 62 L220 56 C214 80 204 108 194 132Z"
          fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M218 68 Q228 72 236 66" fill="none" stroke="#1f1a1c" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(230 42) rotate(-28)">
      <rect x="-46" y="-12" width="92" height="24" rx="6" fill="url(#s19b-diploma)" stroke="#5b3a2a" stroke-width="2.6"/>
      <ellipse cx="44" cy="0" rx="5" ry="12" fill="#e6b038" stroke="#5b3a2a" stroke-width="2"/>
      <rect x="-8" y="-13" width="16" height="26" rx="2" fill="#d94238" stroke="#5b3a2a" stroke-width="2"/>
      <path d="M-3 12 L-14 34 L-2 28 M3 12 L14 34 L2 28" fill="#d94238" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/>
    </g>
    <g transform="translate(229 52)">
      <ellipse cx="0" cy="0" rx="13" ry="11" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>
      <ellipse cx="-7" cy="-8" rx="2" ry="1.7" fill="#7a1f2e"/>
      <ellipse cx="0" cy="-9" rx="2" ry="1.7" fill="#7a1f2e"/>
      <ellipse cx="7" cy="-8" rx="2" ry="1.7" fill="#7a1f2e"/>
      <circle cx="4" cy="-2" r="3" fill="#f1a7b5" stroke="#b5566b" stroke-width="1"/>
    </g>

    <use href="#k-mar-head-front-sonrisa" x="0" y="0" width="240" height="280"/>

    <g transform="translate(120 46) rotate(-6)">
      <path d="M-40 10 L-36 -10 L36 -10 L40 10 Q0 20 -40 10Z" fill="#231c22" stroke="#5b3a2a" stroke-width="2.6"/>
      <polygon points="0,-32 68,-12 0,8 -68,-12" fill="#2d242b" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="0" cy="-12" r="4.5" fill="#f5b841" stroke="#5b3a2a" stroke-width="1.5"/>
      <path d="M0 -12 Q42 -10 52 24" fill="none" stroke="#f5b841" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M47 22 L57 22 L59 38 L45 38 Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.5"/>
    </g>
  </g>
</g>

<!-- 6. CHISPA VOLANDO FELIZ SOBRE EL DIPLOMA CON DIMINUTO BIRRETE DORADO -->
<g transform="translate(1485 110)">
  <g class="a-float" style="animation-delay:-.8s">
    <use href="#k-chispa-viva" x="-44" y="-44" width="88" height="88"/>
    <g transform="translate(0 -14) rotate(-8)">
      <polygon points="0,-10 18,-3 0,4 -18,-3" fill="#f7c631" stroke="#5b3a2a" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M0 -3 Q12 -1 14 10" fill="none" stroke="#d94238" stroke-width="1.8" stroke-linecap="round"/>
    </g>
  </g>
</g>

<!-- 7. PÃ‰TALOS DE GIRASOL Y ESTRELLAS DORADAS FESTIVAS -->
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
