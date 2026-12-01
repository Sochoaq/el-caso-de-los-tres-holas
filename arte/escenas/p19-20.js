// Escena p19-20 — Chef y suchef + Nuestro cuarto noche y día (Vista #16, págs. 31–32)
(function () {
  var KA = window.KIT_ARM;
  function arm(o) { return KA ? KA.arm(o) : ''; }
  function hoodieSleeves(sh, el, wr, ink, fill) {
    // Mangas arremangadas del hoodie oversize hasta el codo (sobre KIT_ARM)
    var d1 = KA ? KA.cap(sh, 17, el, 14) : '';
    var d2 = KA ? KA.cap(el, 14, [el[0] + (wr[0] - el[0]) * 0.42, el[1] + (wr[1] - el[1]) * 0.42], 12.5) : '';
    if (!d1) return '';
    return '<g fill="' + ink + '" stroke="' + ink + '" stroke-width="6" stroke-linejoin="round"><path d="' + d1 + '"/><path d="' + d2 + '"/></g>' +
      '<g fill="' + fill + '"><path d="' + d1 + '"/><path d="' + d2 + '"/></g>';
  }
  function plushBee(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="24" rx="34" ry="6" fill="#3b2516" opacity=".16"/>' +
      // Alitas aqua suaves
      '<ellipse cx="-8" cy="-23" rx="12" ry="17" transform="rotate(-24 -8 -23)" fill="#bfeceb" stroke="#3b2d26" stroke-width="2.4"/>' +
      '<ellipse cx="10" cy="-24" rx="11" ry="16" transform="rotate(20 10 -24)" fill="#bfeceb" stroke="#3b2d26" stroke-width="2.4"/>' +
      // Patitas curvas café cacao de peluche
      '<path d="M-20 14 Q-24 22 -18 25 Q-12 22 -12 15 Z M-5 16 Q-8 24 -2 26 Q4 23 3 16 Z M10 15 Q8 23 14 25 Q19 22 18 14 Z" fill="#694426" stroke="#3b2516" stroke-width="2.2" stroke-linejoin="round"/>' +
      // Cuerpo mullido ámbar dorado con franjas café cacao
      '<ellipse cx="-4" cy="2" rx="31" ry="22" fill="#e8a81c" stroke="#3b2516" stroke-width="2.8"/>' +
      '<path d="M-21 -14 C-26 -2 -26 10 -20 19 L-12 20 C-17 10 -17 -2 -12 -16 Z M-6 -19 C-11 -4 -11 10 -5 23 L6 23 C1 10 1 -4 6 -18 Z" fill="#694426"/>' +
      '<ellipse cx="-6" cy="-9" rx="19" ry="7" fill="#ffe794" opacity=".42"/>' +
      '<ellipse cx="-4" cy="2" rx="31" ry="22" fill="none" stroke="#3b2516" stroke-width="2.8"/>' +
      // Pespunte sutil de peluche
      '<path d="M-24 4 C-14 14 4 14 12 6" fill="none" stroke="#b37412" stroke-width="1.4" stroke-dasharray="3 3" opacity=".6"/>' +
      // Collar dorado + carita café cacao ("abita")
      '<ellipse cx="17" cy="0" rx="18" ry="19" fill="#e8a81c" stroke="#3b2516" stroke-width="2.8"/>' +
      '<ellipse cx="20" cy="1" rx="14.5" ry="15" fill="#6d4728" stroke="#3b2516" stroke-width="2.5"/>' +
      // Ojos ovalados brillantes + sonrisa dulce (sin rubor)
      '<ellipse cx="16" cy="-1" rx="2.9" ry="4" fill="#1e1510"/><ellipse cx="15.1" cy="-2.5" rx="1" ry="1.3" fill="#fff"/>' +
      '<ellipse cx="27" cy="-1.5" rx="2.2" ry="3.6" fill="#1e1510"/><ellipse cx="26.3" cy="-2.8" rx=".8" ry="1.1" fill="#fff"/>' +
      '<path d="M19 6 Q23 10 27 6" fill="none" stroke="#3b2314" stroke-width="2" stroke-linecap="round"/>' +
      // Antenas lisas sin bolitas
      '<path d="M16 -15 Q14 -26 9 -32 M25 -14 Q29 -24 35 -29" fill="none" stroke="#3b2516" stroke-width="2.8" stroke-linecap="round"/>' +
      '</g>';
  }
  function plushShark(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="24" rx="40" ry="6.5" fill="#5b3a2a" opacity=".16"/>' +
      // Cola bifurcada suave hacia la derecha
      '<path d="M30 2 C44 -10 56 -16 58 -22 C52 -10 48 0 42 4 C48 10 54 18 56 24 C44 20 36 14 30 10Z" fill="#6b95b8" stroke="#47617a" stroke-width="2.6" stroke-linejoin="round"/>' +
      // Aleta dorsal redondeada arriba
      '<path d="M-8 -18 C-4 -40 12 -44 18 -36 C16 -26 14 -20 12 -16Z" fill="#6b95b8" stroke="#47617a" stroke-width="2.6" stroke-linejoin="round"/>' +
      // Aleta lateral trasera
      '<path d="M-12 -2 C-22 -14 -30 -12 -26 -2Z" fill="#5a83a8" stroke="#47617a" stroke-width="2.2" stroke-linejoin="round"/>' +
      // Cuerpo mullido de tiburón de peluche (Blåhaj)
      '<path d="M-46 4 C-46 -12 -26 -22 2 -20 C22 -18 36 -8 38 4 C36 16 20 24 -6 24 C-30 24 -46 16 -46 4Z" fill="#6b95b8" stroke="#47617a" stroke-width="3" stroke-linejoin="round"/>' +
      // Pancita crema suave
      '<path d="M-44 6 C-34 18 -14 23 12 22 C24 21 32 16 34 10 C18 12 -16 12 -44 6Z" fill="#f7f2e7"/>' +
      '<path d="M-40 6 C-16 11 12 11 32 9" fill="none" stroke="#b9c6d2" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      // Branquias bordadas
      '<path d="M-12 -3 Q-10 2 -12 7 M-6 -2 Q-4 2 -6 6 M0 -1 Q2 2 0 5" fill="none" stroke="#47617a" stroke-width="1.8" stroke-linecap="round"/>' +
      // Aleta frontal tierna
      '<path d="M-2 10 C-8 22 4 28 12 22 C14 16 10 10 6 8Z" fill="#6b95b8" stroke="#47617a" stroke-width="2.5" stroke-linejoin="round"/>' +
      // Ojito botón + brillo + rubor + sonrisita dulce
      '<circle cx="-27" cy="-5" r="3.8" fill="#1e242b"/><circle cx="-26" cy="-6.2" r="1.4" fill="#fff"/>' +
      '<ellipse cx="-24" cy="2" rx="4.2" ry="2.4" fill="#f29b9b" opacity=".72"/>' +
      '<path d="M-41 6 Q-34 10 -29 7" fill="none" stroke="#47617a" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }
  var o = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s1920-wall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fdf4e1"/>
    <stop offset=".68" stop-color="#f7e3c2"/>
    <stop offset="1" stop-color="#efd3a8"/>
  </linearGradient>
  <linearGradient id="s1920-wood" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#c08a5c"/>
    <stop offset="1" stop-color="#8c5a3c"/>
  </linearGradient>
  <linearGradient id="s1920-cab" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e9c99a"/>
    <stop offset="1" stop-color="#d4a877"/>
  </linearGradient>
  <linearGradient id="s1920-lampcone" x1=".5" y1="0" x2=".5" y2="1">
    <stop offset="0" stop-color="#fff4c4" stop-opacity=".62"/>
    <stop offset=".55" stop-color="#ffe194" stop-opacity=".24"/>
    <stop offset="1" stop-color="#ffe194" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="s1920-night" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#171a36"/>
    <stop offset=".58" stop-color="#252950"/>
    <stop offset="1" stop-color="#3d2f5c"/>
  </linearGradient>
  <linearGradient id="s1920-day" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fde8c2"/>
    <stop offset=".45" stop-color="#fff2d8"/>
    <stop offset="1" stop-color="#fce9c9"/>
  </linearGradient>
  <linearGradient id="s1920-blanket" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2e3d7c"/>
    <stop offset=".58" stop-color="#22295c"/>
    <stop offset="1" stop-color="#191d42"/>
  </linearGradient>
  <linearGradient id="s1920-stardust" x1="1" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff6cc" stop-opacity=".85"/>
    <stop offset=".55" stop-color="#ffd970" stop-opacity=".55"/>
    <stop offset="1" stop-color="#f5b841" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="s1920-ray" x1="1" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff5c8" stop-opacity=".78"/>
    <stop offset=".55" stop-color="#fff2be" stop-opacity=".3"/>
    <stop offset="1" stop-color="#fff2be" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="s1920-moonlight" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/>
    <stop offset="1" stop-color="#fff3c4" stop-opacity="0"/>
  </radialGradient>
  <clipPath id="s1920-win">
    <path d="M1534 672 L1534 584 C1534 548 1572 528 1682 528 C1792 528 1830 548 1830 584 L1830 672Z"/>
  </clipPath>
  <clipPath id="s1920-nightclip">
    <path d="M1000 -30 L2040 -30 L2040 486 C1960 470 1900 512 1820 496 C1740 480 1680 512 1600 498 C1520 484 1460 514 1380 500 C1300 486 1240 512 1160 498 C1090 486 1040 504 1000 496Z"/>
  </clipPath>
  <pattern id="s1920-tiles" width="40" height="40" patternUnits="userSpaceOnUse">
    <rect width="40" height="40" fill="#f6ead6"/>
    <rect x="1.5" y="1.5" width="37" height="37" rx="4" fill="#fbf3e4" stroke="#e3cfae" stroke-width="1.5"/>
    <circle cx="20" cy="20" r="3" fill="#e9b26a" opacity=".48"/>
  </pattern>
</defs>

<!-- ==================== PÁGINA IZQUIERDA (p19: Cocina — Chef y suchef) ==================== -->
<!-- Pared cálida de cocina (zona calma arriba izquierda x60-620 y50-420) -->
<g filter="url(#k-gouache)">
  <rect x="-30" y="-30" width="1035" height="1060" fill="url(#s1920-wall)"/>
  <circle cx="885" cy="215" r="350" fill="url(#k-lamp)" opacity=".55"/>
</g>

<!-- Cono suave de luz de la lámpara colgante sobre la cocina -->
<path d="M876 164 L934 164 L1020 680 L540 680Z" fill="url(#s1920-lampcone)"/>

<!-- Estante de madera arriba a la derecha -->
<g filter="url(#k-fig)">
  <path d="M690 250 L990 250 L990 266 L690 266Z" fill="url(#s1920-wood)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M700 266 L716 290 L726 266Z M964 266 L974 290 L984 266Z" fill="#8c5a3c" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Frasco de harina -->
  <path d="M712 250 L712 196 C712 186 720 180 730 180 L758 180 C768 180 774 186 774 196 L774 250Z" fill="#fff7e8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M716 184 L770 184 L770 172 L716 172Z" fill="#d97b43" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M716 214 L770 214 L770 248 L716 248Z" fill="#f8f1e3"/>
  <path d="M722 222 h40" stroke="#e8dcc6" stroke-width="3" stroke-linecap="round"/>
  <!-- Frasco de miel -->
  <path d="M792 250 L792 210 C792 196 802 190 814 190 L826 190 C838 190 846 196 846 210 L846 250Z" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M798 192 L840 192 L840 180 L798 180Z" fill="#8c5a3c" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
  <ellipse cx="808" cy="216" rx="6" ry="10" fill="#ffe7a3" opacity=".8"/>
  <!-- Maceta aromática -->
  <path d="M866 250 L870 226 L902 226 L906 250Z" fill="#d97b43" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
  <g transform="translate(886 226)">
    <path d="M0 0 C-4 -16 -14 -22 -22 -26 M0 0 C4 -18 12 -24 22 -28 M0 0 C0 -16 2 -26 0 -36" fill="none" stroke="#5f9a3e" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="-22" cy="-26" rx="9" ry="5" fill="#7bb661" stroke="#5b3a2a" stroke-width="1.6"/>
    <ellipse cx="22" cy="-28" rx="9" ry="5" fill="#7bb661" stroke="#5b3a2a" stroke-width="1.6"/>
    <ellipse cx="0" cy="-38" rx="5" ry="9" fill="#7bb661" stroke="#5b3a2a" stroke-width="1.6"/>
  </g>
  <!-- Tacita -->
  <path d="M926 250 L926 222 L956 222 L956 250Z" fill="#e27d60" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M956 230 c10 0 10 14 0 14" fill="none" stroke="#5b3a2a" stroke-width="2.4" stroke-linecap="round"/>
</g>

<!-- Lámpara colgante cálida -->
<g filter="url(#k-fig)">
  <path d="M905 -10 L905 120" fill="none" stroke="#4a3328" stroke-width="3" stroke-linecap="round"/>
  <path d="M866 162 C866 136 882 120 905 120 C928 120 944 136 944 162Z" fill="#d9962b" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M874 156 C878 140 890 128 905 128" fill="none" stroke="#f7d27a" stroke-width="3" stroke-linecap="round"/>
</g>
<circle cx="905" cy="172" r="88" fill="url(#k-lamp)" opacity=".95"/>
<ellipse cx="905" cy="164" rx="22" ry="8" fill="#fff8dc"/>

<!-- Azulejos de cocina -->
<g filter="url(#k-gouache-lite)">
  <rect x="-20" y="600" width="1025" height="210" fill="url(#s1920-tiles)"/>
  <rect x="-20" y="596" width="1025" height="10" fill="#e3c79c"/>
</g>

<!-- Pizza girando sola en el aire (FUERA de k-fig para a-float) -->
<g transform="translate(182 558) rotate(-8)">
  <g class="a-float" style="animation-delay:-.4s">
    <g filter="url(#k-fig)">
      <ellipse cx="0" cy="0" rx="112" ry="46" fill="#e9b468" stroke="#5b3a2a" stroke-width="3.2"/>
      <ellipse cx="0" cy="-3" rx="96" ry="37" fill="#d9573f"/>
      <ellipse cx="0" cy="-4" rx="88" ry="33" fill="#f7e3a2" opacity=".95"/>
      <ellipse cx="-50" cy="-10" rx="10" ry="5" fill="#c9402e" stroke="#8f2a20" stroke-width="1.4"/>
      <ellipse cx="-12" cy="8" rx="9" ry="5" fill="#c9402e" stroke="#8f2a20" stroke-width="1.4"/>
      <ellipse cx="30" cy="-14" rx="9" ry="5" fill="#c9402e" stroke="#8f2a20" stroke-width="1.4"/>
      <ellipse cx="58" cy="6" rx="10" ry="5" fill="#c9402e" stroke="#8f2a20" stroke-width="1.4"/>
      <ellipse cx="-30" cy="16" rx="9" ry="5" fill="#c9402e" stroke="#8f2a20" stroke-width="1.4"/>
      <ellipse cx="8" cy="-22" rx="9" ry="5" fill="#c9402e" stroke="#8f2a20" stroke-width="1.4"/>
      <ellipse cx="-70" cy="4" rx="10" ry="5" fill="#c9402e" stroke="#8f2a20" stroke-width="1.4"/>
      <ellipse cx="44" cy="20" rx="9" ry="5" fill="#c9402e" stroke="#8f2a20" stroke-width="1.4"/>
      <ellipse cx="-28" cy="-6" rx="8" ry="4" transform="rotate(20 -28 -6)" fill="#5f9a3e"/>
      <ellipse cx="20" cy="6" rx="8" ry="4" transform="rotate(-30 20 6)" fill="#5f9a3e"/>
      <ellipse cx="64" cy="-6" rx="8" ry="4" transform="rotate(10 64 -6)" fill="#5f9a3e"/>
      <ellipse cx="-62" cy="14" rx="8" ry="4" transform="rotate(40 -62 14)" fill="#5f9a3e"/>
      <path d="M-108 -4 C-90 -30 -40 -44 0 -46" fill="none" stroke="#f6cf8e" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
    <path d="M-150 -6 C-150 -60 -60 -90 10 -86 M150 10 C150 60 70 84 -10 82" fill="none" stroke="#c98a4a" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="14 12" opacity=".72"/>
    <path d="M18 -94 l-14 8 l12 8" fill="none" stroke="#c98a4a" stroke-width="3.4" stroke-linecap="round" opacity=".72"/>
  </g>
</g>

<!-- Sushis nadando como peces por el aire + sushi de corazón junto a Mar -->
<g transform="translate(110 470)"><g class="a-float" style="animation-delay:0s"><g transform="rotate(-10) scale(0.9)" filter="url(#k-fig)"><path d="M-24 0 L-44 -14 C-40 -4 -40 4 -44 14Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4 -21 C2 -32 12 -34 16 -30 C10 -26 8 -22 8 -18Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/><circle r="22" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.4"/><circle r="17" fill="#fffdf6"/><circle cx="-2" cy="1" r="7.5" fill="#f28b6e"/><circle cx="5" cy="-4" r="4" fill="#7bb661"/><circle cx="4" cy="6" r="3.4" fill="#f5b841"/><circle cx="10" cy="-8" r="2.6" fill="#2b1d16"/><circle cx="10.8" cy="-8.8" r=".9" fill="#fff"/></g><circle cx="-54" cy="-6" r="4" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".8"/><circle cx="-66" cy="-14" r="2.6" fill="none" stroke="#bfe6ff" stroke-width="1.4" opacity=".7"/></g></g>
<g transform="translate(250 448)"><g class="a-float" style="animation-delay:-0.7s"><g transform="rotate(6) scale(0.8)" filter="url(#k-fig)"><path d="M-24 0 L-44 -14 C-40 -4 -40 4 -44 14Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4 -21 C2 -32 12 -34 16 -30 C10 -26 8 -22 8 -18Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/><circle r="22" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.4"/><circle r="17" fill="#fffdf6"/><circle cx="-2" cy="1" r="7.5" fill="#f28b6e"/><circle cx="5" cy="-4" r="4" fill="#7bb661"/><circle cx="4" cy="6" r="3.4" fill="#f5b841"/><circle cx="10" cy="-8" r="2.6" fill="#2b1d16"/><circle cx="10.8" cy="-8.8" r=".9" fill="#fff"/></g><circle cx="-48" cy="-6" r="4" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".8"/><circle cx="-59" cy="-14" r="2.6" fill="none" stroke="#bfe6ff" stroke-width="1.4" opacity=".7"/></g></g>
<g transform="translate(80 600)"><g class="a-float" style="animation-delay:-1.4s"><g transform="rotate(-20) scale(0.85)" filter="url(#k-fig)"><path d="M-24 0 L-44 -14 C-40 -4 -40 4 -44 14Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4 -21 C2 -32 12 -34 16 -30 C10 -26 8 -22 8 -18Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/><circle r="22" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.4"/><circle r="17" fill="#fffdf6"/><circle cx="-2" cy="1" r="7.5" fill="#f28b6e"/><circle cx="5" cy="-4" r="4" fill="#7bb661"/><circle cx="4" cy="6" r="3.4" fill="#f5b841"/><circle cx="10" cy="-8" r="2.6" fill="#2b1d16"/><circle cx="10.8" cy="-8.8" r=".9" fill="#fff"/></g><circle cx="-51" cy="-6" r="4" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".8"/><circle cx="-63" cy="-14" r="2.6" fill="none" stroke="#bfe6ff" stroke-width="1.4" opacity=".7"/></g></g>
<g transform="translate(300 660)"><g class="a-float" style="animation-delay:-2.1s"><g transform="rotate(10) scale(0.75)" filter="url(#k-fig)"><path d="M-24 0 L-44 -14 C-40 -4 -40 4 -44 14Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4 -21 C2 -32 12 -34 16 -30 C10 -26 8 -22 8 -18Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/><circle r="22" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.4"/><circle r="17" fill="#fffdf6"/><circle cx="-2" cy="1" r="7.5" fill="#f28b6e"/><circle cx="5" cy="-4" r="4" fill="#7bb661"/><circle cx="4" cy="6" r="3.4" fill="#f5b841"/><circle cx="10" cy="-8" r="2.6" fill="#2b1d16"/><circle cx="10.8" cy="-8.8" r=".9" fill="#fff"/></g><circle cx="-45" cy="-6" r="4" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".8"/><circle cx="-55" cy="-14" r="2.6" fill="none" stroke="#bfe6ff" stroke-width="1.4" opacity=".7"/></g></g>
<g transform="translate(840 330)"><g class="a-float" style="animation-delay:-2.8s"><g transform="rotate(-24) scale(0.9)" filter="url(#k-fig)"><path d="M-24 0 L-44 -14 C-40 -4 -40 4 -44 14Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4 -21 C2 -32 12 -34 16 -30 C10 -26 8 -22 8 -18Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/><circle r="22" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.4"/><circle r="17" fill="#fffdf6"/><circle cx="-2" cy="1" r="7.5" fill="#f28b6e"/><circle cx="5" cy="-4" r="4" fill="#7bb661"/><circle cx="4" cy="6" r="3.4" fill="#f5b841"/><circle cx="10" cy="-8" r="2.6" fill="#2b1d16"/><circle cx="10.8" cy="-8.8" r=".9" fill="#fff"/></g><circle cx="-54" cy="-6" r="4" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".8"/><circle cx="-66" cy="-14" r="2.6" fill="none" stroke="#bfe6ff" stroke-width="1.4" opacity=".7"/></g></g>
<g transform="translate(900 420)"><g class="a-float" style="animation-delay:-3.5s"><g transform="rotate(-10) scale(0.8)" filter="url(#k-fig)"><path d="M-24 0 L-44 -14 C-40 -4 -40 4 -44 14Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4 -21 C2 -32 12 -34 16 -30 C10 -26 8 -22 8 -18Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/><circle r="22" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.4"/><circle r="17" fill="#fffdf6"/><circle cx="-2" cy="1" r="7.5" fill="#f28b6e"/><circle cx="5" cy="-4" r="4" fill="#7bb661"/><circle cx="4" cy="6" r="3.4" fill="#f5b841"/><circle cx="10" cy="-8" r="2.6" fill="#2b1d16"/><circle cx="10.8" cy="-8.8" r=".9" fill="#fff"/></g><circle cx="-48" cy="-6" r="4" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".8"/><circle cx="-59" cy="-14" r="2.6" fill="none" stroke="#bfe6ff" stroke-width="1.4" opacity=".7"/></g></g>
<g transform="translate(940 560)"><g class="a-float" style="animation-delay:-4.9s"><g transform="rotate(-14) scale(0.85)" filter="url(#k-fig)"><path d="M-24 0 L-44 -14 C-40 -4 -40 4 -44 14Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4 -21 C2 -32 12 -34 16 -30 C10 -26 8 -22 8 -18Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/><circle r="22" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.4"/><circle r="17" fill="#fffdf6"/><circle cx="-2" cy="1" r="7.5" fill="#f28b6e"/><circle cx="5" cy="-4" r="4" fill="#7bb661"/><circle cx="4" cy="6" r="3.4" fill="#f5b841"/><circle cx="10" cy="-8" r="2.6" fill="#2b1d16"/><circle cx="10.8" cy="-8.8" r=".9" fill="#fff"/></g><circle cx="-51" cy="-6" r="4" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".8"/><circle cx="-63" cy="-14" r="2.6" fill="none" stroke="#bfe6ff" stroke-width="1.4" opacity=".7"/></g></g>

<!-- Sushi en forma de corazón flotando junto a Mar -->
<g transform="translate(596 544)">
  <g class="a-float" style="animation-delay:-1.1s">
    <g transform="scale(1.32) rotate(-6)" filter="url(#k-fig)">
      <path d="M-24 0 L-44 -14 C-40 -4 -40 4 -44 14Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-4 -21 C2 -32 12 -34 16 -30 C10 -26 8 -22 8 -18Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 26 C-30 6 -36 -10 -26 -20 C-18 -28 -6 -24 0 -14 C6 -24 18 -28 26 -20 C36 -10 30 6 0 26Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M0 18 C-22 4 -26 -8 -20 -14 C-14 -20 -6 -16 0 -8 C6 -16 14 -20 20 -14 C26 -8 22 4 0 18Z" fill="#fffdf6"/>
      <path d="M0 8 C-9 2 -11 -3 -8 -6 C-5 -9 -2 -7 0 -4 C2 -7 5 -9 8 -6 C11 -3 9 2 0 8Z" fill="#f28b6e"/>
      <circle cx="12" cy="-8" r="2.6" fill="#2b1d16"/><circle cx="12.8" cy="-8.8" r=".9" fill="#fff"/>
    </g>
    <circle cx="-62" cy="-8" r="4.5" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".85"/>
    <circle cx="-75" cy="-16" r="3" fill="none" stroke="#bfe6ff" stroke-width="1.4" opacity=".75"/>
  </g>
</g>

<!-- ALEJANDRO cocinando (camiseta gris + delantal enharinado + reloj izq + manilla der) -->
<g transform="translate(330 470) scale(0.95)" filter="url(#k-fig)">
  <g transform="translate(0 172)">
    <path d="M108 2 L132 2 L133 44 Q120 51 107 44Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M84 38 C96 31 108 30 120 33 C132 30 144 31 156 38 C168 42 178 52 182 66 L190 100 C182 106 170 108 161 106 L158 94 C160 132 160 172 163 230 L77 230 C80 172 80 132 82 94 L79 106 C70 108 58 106 50 100 L58 66 C62 52 72 42 84 38Z" fill="#8b8789" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M102 34 Q120 56 138 34 Q120 47 102 34Z" fill="#6c686b" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M88 82 L152 82 L156 100 C160 140 162 190 164 232 L76 232 C78 190 80 140 84 100Z" fill="#fbf3e2" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M90 84 C96 60 106 46 112 40 M150 84 C144 60 134 46 128 40" fill="none" stroke="#e6d8bd" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="110" cy="140" rx="18" ry="11" fill="#fff" opacity=".9"/>
    <ellipse cx="136" cy="176" rx="12" ry="8" fill="#fff" opacity=".85"/>
    <!-- Brazo izquierdo (con reloj plateado) lanzando harina -->
    <path d="M172 74 C204 70 226 52 236 22" fill="none" stroke="#5b3a2a" stroke-width="28" stroke-linecap="round"/>
    <path d="M172 74 C204 70 226 52 236 22" fill="none" stroke="#f3d3b8" stroke-width="22" stroke-linecap="round"/>
    <path d="M182 66 L190 100 C182 106 170 108 161 106 L158 80Z" fill="#8b8789" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M222 40 Q232 46 242 42" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="232" cy="44" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="232" cy="44" r="3.6" fill="#f2f4f6"/>
    <g transform="translate(236 22) rotate(-70)"><path d="M-3 -8 C4 -11 15 -12 21 -7 C26 -2 25 7 18 10 C11 12 2 11 -3 8Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M3 -9 C3 -18 12 -20 14 -11" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 -2 L21 -2 M11 3 L19 4.5" fill="none" stroke="#d4a27f" stroke-width="1.5" stroke-linecap="round"/></g>
    <ellipse cx="226" cy="30" rx="10" ry="6" fill="#fff" opacity=".75"/>
    <!-- Brazo derecho (con manilla negra) -->
    <path d="M68 74 C52 110 48 150 62 190" fill="none" stroke="#5b3a2a" stroke-width="28" stroke-linecap="round"/>
    <path d="M68 74 C52 110 48 150 62 190" fill="none" stroke="#f3d3b8" stroke-width="22" stroke-linecap="round"/>
    <path d="M58 66 L50 100 C58 106 70 108 79 106 L84 80Z" fill="#8b8789" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 170 Q60 176 70 172" fill="none" stroke="#1f1a1c" stroke-width="5.5" stroke-linecap="round"/>
  </g>
  <g transform="rotate(6 120 192)">
    <use href="#k-ale-head-34-risa" width="240" height="280"/>
    <g opacity=".9" filter="url(#k-blur2)">
      <ellipse cx="96" cy="166" rx="24" ry="16" fill="#fffdf8"/>
      <ellipse cx="160" cy="158" rx="16" ry="13" fill="#fffdf8"/>
      <ellipse cx="132" cy="186" rx="20" ry="8" fill="#fffdf8"/>
      <ellipse cx="80" cy="128" rx="12" ry="18" fill="#fffdf8"/>
      <circle cx="148" cy="108" r="9" fill="#fffdf8"/>
    </g>
    <g fill="#fffdf8" opacity=".9"><circle cx="96" cy="70" r="7"/><circle cx="118" cy="58" r="5"/><circle cx="150" cy="78" r="6"/><circle cx="74" cy="94" r="5"/></g>
    <!-- Gorrito de chef proporcionado -->
    <g transform="rotate(14 126 64)">
      <path d="M88 39 C55 29 59 -15 94 -5 C92 -25 122 -26 126 -11 C134 -26 164 -23 158 -3 C195 -12 197 29 164 39Z" fill="#fffdf7" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M107 36 C109 9 113 2 118 -1 M143 36 C143 9 139 3 134 0" fill="none" stroke="#e4dccb" stroke-width="3" stroke-linecap="round"/>
      <path d="M84 37 L168 37 L170 64 C143 70 109 70 82 64Z" fill="#f4efe4" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M90 48 L162 48" stroke="#e1d8c6" stroke-width="2"/>
    </g>
  </g>
</g>

<!-- MAR DE MIEL Opción A cocinando (hoodie negro oversize, gafas redondas finas, pulsera morada MUY visible con palillos) -->
<g transform="translate(664 446) scale(0.95)" filter="url(#k-fig)">
  <use href="#k-mar-hair-back" width="240" height="480"/>
  <g transform="translate(0 172)">
    <!-- Cuello piel Opción A -->
    <path d="M110 2 L130 2 L131 44 Q120 51 109 44Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110.5 3 L129.5 3 L130 24 Q120 31 110 24Z" fill="#c39576" opacity=".85"/>
    <!-- Hoodie negro oversize + delantal enharinado -->
    <path d="M78 40 C94 28 108 30 120 34 C132 30 146 28 162 40 C182 46 194 60 200 80 L210 120 C200 128 186 130 176 126 L172 110 C174 150 176 190 178 232 L62 232 C64 190 66 150 68 110 L64 126 C54 130 40 128 30 120 L40 80 C46 60 58 46 78 40Z" fill="#26202a" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M88 40 C96 54 108 60 120 60 C132 60 144 54 152 40 C146 30 134 26 120 28 C106 26 94 30 88 40Z" fill="#3a323e" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M108 58 L104 92 M132 58 L136 92" fill="none" stroke="#d9d2c8" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="104" cy="94" r="3" fill="#d9d2c8"/><circle cx="136" cy="94" r="3" fill="#d9d2c8"/>
    <path d="M86 100 L154 100 L158 116 C162 150 164 196 166 234 L74 234 C76 196 78 150 82 116Z" fill="#fbf3e2" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M88 102 C92 82 98 68 104 60 M152 102 C148 82 142 68 136 60" fill="none" stroke="#e6d8bd" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="128" cy="160" rx="14" ry="9" fill="#fff" opacity=".88"/>
    <ellipse cx="104" cy="136" rx="9" ry="6" fill="#fff" opacity=".78"/>

    <!-- Brazo izquierdo (derecho del espectador) apoyado alegre sobre el mesón con moña negra, anillo flor y uñas vino -->
    <path d="M182 84 C210 106 218 134 198 158" fill="none" stroke="#5b3a2a" stroke-width="40" stroke-linecap="round"/>
    <path d="M182 84 C210 106 218 134 198 158" fill="none" stroke="#26202a" stroke-width="34" stroke-linecap="round"/>
    <path d="M198 106 C208 124 206 140 198 152" fill="none" stroke="#3a323e" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M188 152 Q198 158 206 150" fill="none" stroke="#1f1a1c" stroke-width="5.4" stroke-linecap="round"/>
    <g transform="translate(194 166) rotate(148)">
      <path d="M-3 -8 C4 -11 15 -12 21 -7 C26 -2 25 7 18 10 C11 12 2 11 -3 8Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M3 -9 C3 -18 12 -20 14 -11" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M12 -2 L21 -2 M11 3 L19 4.5" fill="none" stroke="#a87c60" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="22.5" cy="-3.5" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="21" cy="2.5" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="17.5" cy="7" rx="1.5" ry="1.8" fill="#7a1f2e"/>
      <circle cx="13" cy="-2" r="2.6" fill="#f1a7b5" stroke="#b5566b" stroke-width="1"/>
    </g>
  </g>

  <!-- Cabeza Opción A 34i sonrisa + gafas redondas finas alineadas (ojos 34i en 85,129 y 127,129) + gorro chef proporcionado -->
  <g transform="rotate(-4 120 192)">
    <use href="#k-mar-head-34i-sonrisa" width="240" height="280"/>
    <!-- Gafas redondas finas metálicas alineadas a sus ojos Opción A -->
    <g>
      <ellipse cx="127" cy="129" rx="19" ry="18.5" fill="#e8f4f8" fill-opacity=".16" stroke="#8a6d4a" stroke-width="2.5"/>
      <ellipse cx="85" cy="129" rx="15.5" ry="18" fill="#e8f4f8" fill-opacity=".16" stroke="#8a6d4a" stroke-width="2.5"/>
      <path d="M108 128 q-4 -3 -8 0 M146 127 L174 122" fill="none" stroke="#8a6d4a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M118 121 q5 -4 11 -4 M76 121 q5 -4 10 -4" fill="none" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>
    </g>
    <!-- Gorro de chef proporcionado (igual al de Alejandro) -->
    <g transform="rotate(-10 120 56)">
      <path d="M84 36 C49 26 53 -20 90 -9 C88 -30 120 -31 124 -15 C132 -31 164 -28 158 -7 C197 -17 199 26 164 36Z" fill="#fffdf7" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M104 33 C106 6 110 -2 115 -5 M142 33 C142 6 138 0 133 -3" fill="none" stroke="#e4dccb" stroke-width="3" stroke-linecap="round"/>
      <path d="M80 34 L168 34 L170 62 C142 68 106 68 78 62Z" fill="#f4efe4" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M86 46 L162 46" stroke="#e1d8c6" stroke-width="2"/>
    </g>
  </g>

  <!-- Brazo DERECHO de ella (izquierda del espectador) sosteniendo palillos, manga arremangada mostrando antebrazo + PULSERA MORADA TRENZADA -->
  <g transform="translate(0 172)">
    <!-- Manga oversize arremangada hasta medio antebrazo -->
    <path d="M66 84 C36 78 16 62 6 38" fill="none" stroke="#5b3a2a" stroke-width="40" stroke-linecap="round"/>
    <path d="M66 84 C36 78 16 62 6 38" fill="none" stroke="#26202a" stroke-width="34" stroke-linecap="round"/>
    <path d="M38 72 C24 62 16 50 12 38" fill="none" stroke="#3a323e" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <!-- Antebrazo y muñeca descubierta con piel #dfba9d -->
    <path d="M6 38 C0 24 -2 10 -2 -4" fill="none" stroke="#5b3a2a" stroke-width="24" stroke-linecap="round"/>
    <path d="M6 38 C0 24 -2 10 -2 -4" fill="none" stroke="#dfba9d" stroke-width="18" stroke-linecap="round"/>
    <!-- Borde del puño del hoodie -->
    <ellipse cx="7" cy="39" rx="17" ry="7" transform="rotate(-24 7 39)" fill="#26202a" stroke="#5b3a2a" stroke-width="2.6"/>
    <!-- Pulsera trenzada morada MUY clara en muñeca derecha -->
    <path d="M-13 6 Q-2 13 9 7" fill="none" stroke="#5c3590" stroke-width="7.2" stroke-linecap="round"/>
    <path d="M-13 6 Q-2 13 9 7" fill="none" stroke="#9b72d4" stroke-width="3.8" stroke-linecap="round" stroke-dasharray="2.8 2.2"/>
    <!-- Mano sosteniendo los palillos + uñas vino -->
    <g transform="translate(-2 -6) rotate(-100) scale(1.05)">
      <path d="M-2 -10 C8 -13 19 -11 21 -2 C23 8 15 12 6 11 C-1 10 -3 4 -2 -10Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M9 -9 C14 -6 15 -1 13 3 M17 -6 C20 -3 20 1 18 4" fill="none" stroke="#a87c60" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="21.5" cy="-2.5" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="19.5" cy="3.5" rx="1.6" ry="2" fill="#7a1f2e"/>
    </g>
    <!-- Palillos de bambú -->
    <path d="M-8 -18 L-54 -92 M0 -20 L-40 -98" fill="none" stroke="#c98a4a" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M-8 -18 L-54 -92 M0 -20 L-40 -98" fill="none" stroke="#e9b97c" stroke-width="1.6" stroke-linecap="round"/>
  </g>
</g>

<!-- Chispa con gorrito de chef (FUERA de filtros) -->
<g transform="translate(298 442)">
  <g class="a-float" style="animation-delay:-2s">
    <use href="#k-chispa-viva" x="0" y="0" width="82" height="82"/>
    <g transform="translate(40 16) scale(.35)" filter="url(#k-fig)">
      <g transform="rotate(-10)">
        <path d="M-26 -21 C-51 -30 -48 -67 -23 -58 C-24 -75 -3 -77 0 -63 C6 -77 27 -74 23 -57 C49 -65 50 -30 26 -21Z" fill="#fffdf7" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-13 -24 C-12 -46 -9 -53 -6 -55 M12 -24 C12 -46 10 -51 6 -54" fill="none" stroke="#e4dccb" stroke-width="3" stroke-linecap="round"/>
        <path d="M-30 -22 L30 -22 L32 0 C12 6 -12 6 -32 0Z" fill="#f4efe4" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-24 -13 L24 -13" stroke="#e1d8c6" stroke-width="2"/>
      </g>
    </g>
  </g>
</g>

<!-- Estela mágica de palillos -->
<g opacity=".9"><path d="M604 410 C650 350 720 320 790 330" fill="none" stroke="#f7d27a" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 10"/></g>
<g class="a-twinkle" style="animation-delay:0s"><use href="#k-destello" x="602" y="386" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-0.8s"><use href="#k-destello" x="680" y="326" width="20" height="20"/></g>
<g class="a-twinkle" style="animation-delay:-1.6s"><use href="#k-destello" x="760" y="312" width="20" height="20"/></g>

<!-- Mesón y muebles de cocina -->
<g transform="translate(0 96)" filter="url(#k-fig)">
  <path d="M-20 700 L1005 700 L1005 738 L-20 738Z" fill="url(#s1920-wood)" stroke="#5b3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M-20 704 L1005 704 L1005 712 L-20 712Z" fill="#d9a36c" opacity=".7"/>
  <path d="M-20 738 L1005 738 L1005 1040 L-20 1040Z" fill="url(#s1920-cab)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M34 768 L316 768 L316 1010 L34 1010Z" fill="#e7c597" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="175" cy="790" r="7" fill="#b07a52" stroke="#5b3a2a" stroke-width="2"/>
  <path d="M364 768 L636 768 L636 1010 L364 1010Z" fill="#e7c597" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="500" cy="790" r="7" fill="#b07a52" stroke="#5b3a2a" stroke-width="2"/>
  <path d="M694 768 L966 768 L966 1010 L694 1010Z" fill="#e7c597" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="830" cy="790" r="7" fill="#b07a52" stroke="#5b3a2a" stroke-width="2"/>
  <!-- Harina espolvoreada, masa y rodillo -->
  <path d="M40 704 C40 690 60 684 150 684 C240 684 270 690 270 704Z" fill="#c99366" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <ellipse cx="150" cy="690" rx="70" ry="6" fill="#fffdf6" opacity=".9"/>
  <path d="M330 690 L470 690 C478 690 482 696 482 702 C482 708 478 712 470 712 L330 712 C322 712 318 708 318 702 C318 696 322 690 330 690Z" fill="#e2b57e" stroke="#5b3a2a" stroke-width="2.6"/>
  <path d="M296 696 h22 v12 h-22z M482 696 h22 v12 h-22z" fill="#b07a52" stroke="#5b3a2a" stroke-width="2.4"/>
  <!-- Esterilla y rollo de sushi -->
  <path d="M520 706 L640 706 L656 690 L536 690Z" fill="#d8c27a" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M546 691 L532 705 M566 691 L552 705 M586 691 L572 705 M606 691 L592 705 M626 691 L612 705 M646 691 L632 705" stroke="#b39a4e" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M548 698 C548 684 600 684 618 690 C628 694 626 702 616 704 L556 706Z" fill="#2d3b2c" stroke="#5b3a2a" stroke-width="2.4"/>
  <path d="M558 694 C576 688 596 688 610 692 L606 698 L560 700Z" fill="#fffdf6"/>
  <!-- Bowl coral y bolsa de harina -->
  <path d="M760 702 C760 724 790 736 820 736 C850 736 880 724 880 702Z" fill="#f08a6a" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <ellipse cx="820" cy="702" rx="60" ry="10" fill="#fffdf6" stroke="#5b3a2a" stroke-width="2.4"/>
  <path d="M900 702 L904 640 C904 630 912 624 922 626 L962 632 C972 634 976 642 974 652 L968 702Z" fill="#f8f1e3" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <ellipse cx="934" cy="676" rx="14" ry="8" fill="#f5b841" opacity=".8"/>
  <circle cx="300" cy="690" r="13" fill="#d9573f" stroke="#5b3a2a" stroke-width="2.4"/>
  <circle cx="276" cy="694" r="10" fill="#e2664a" stroke="#5b3a2a" stroke-width="2.2"/>
</g>

<!-- Nubecita de harina saliendo del costal + copos flotantes de harina como nieve (FUERA de filtros) -->
<g class="a-float" style="animation-delay:-1.5s">
  <g opacity=".85" transform="translate(0 96)">
    <circle cx="936" cy="606" r="22" fill="#fffdf8"/><circle cx="960" cy="590" r="16" fill="#fffdf8"/>
    <circle cx="914" cy="592" r="14" fill="#fffdf8"/><circle cx="940" cy="572" r="11" fill="#fffdf8"/>
  </g>
</g>
<g class="a-float" style="animation-delay:-0.3s" fill="#ffffff">
  <circle cx="668" cy="410" r="4.2" opacity=".8"/><circle cx="718" cy="368" r="3.4" opacity=".82"/><circle cx="775" cy="442" r="4.8" opacity=".78"/>
  <circle cx="815" cy="296" r="3.6" opacity=".85"/><circle cx="868" cy="364" r="4.6" opacity=".82"/><circle cx="928" cy="482" r="3.8" opacity=".8"/>
  <circle cx="486" cy="442" r="4.5" opacity=".85"/><circle cx="412" cy="402" r="3.6" opacity=".8"/><circle cx="364" cy="480" r="4.8" opacity=".85"/>
  <circle cx="536" cy="496" r="3.4" opacity=".78"/><circle cx="624" cy="488" r="4.2" opacity=".82"/><circle cx="246" cy="414" r="3.2" opacity=".75"/>
  <circle cx="142" cy="512" r="3.5" opacity=".72"/><circle cx="310" cy="590" r="4.4" opacity=".8"/><circle cx="556" cy="634" r="4.6" opacity=".82"/>
  <circle cx="752" cy="614" r="4.8" opacity=".85"/><circle cx="892" cy="628" r="4.2" opacity=".82"/><circle cx="634" cy="686" r="3.6" opacity=".8"/>
  <circle cx="426" cy="662" r="4.4" opacity=".82"/><circle cx="188" cy="692" r="3.8" opacity=".75"/><circle cx="954" cy="672" r="4.2" opacity=".84"/>
</g>
<g class="a-float" style="animation-delay:-2.1s" fill="#fffdf8">
  <circle cx="645" cy="340" r="2.8" opacity=".75"/><circle cx="745" cy="198" r="3.2" opacity=".82"/><circle cx="852" cy="172" r="3.8" opacity=".85"/>
  <circle cx="912" cy="238" r="4.2" opacity=".82"/><circle cx="792" cy="518" r="3.5" opacity=".8"/><circle cx="510" cy="670" r="5" opacity=".84"/>
  <circle cx="352" cy="665" r="4.1" opacity=".82"/><circle cx="272" cy="516" r="3.4" opacity=".76"/><circle cx="45" cy="526" r="3.6" opacity=".75"/>
</g>


<!-- ==================== PÁGINA DERECHA ARRIBA (p20 NOCHE: Luna arropándolos con estrellas) ==================== -->
<g clip-path="url(#s1920-nightclip)">
  <rect x="996" y="-30" width="1044" height="560" fill="url(#s1920-night)"/>
  <circle cx="1815" cy="155" r="300" fill="url(#s1920-moonlight)"/>
  <circle cx="1075" cy="335" r="195" fill="url(#k-lamp)" opacity=".75"/>

  <!-- Estrellas nocturnas tranquilas -->
  <g fill="#fff3c4">
    <circle cx="1074" cy="105" r="2.1" opacity=".9"/><circle cx="1194" cy="143" r="2.8" opacity=".5"/><circle cx="1325" cy="24" r="1.7" opacity=".7"/>
    <circle cx="1408" cy="101" r="2.1" opacity=".5"/><circle cx="1455" cy="19" r="1.9" opacity=".8"/><circle cx="1524" cy="66" r="2.6" opacity=".9"/>
    <circle cx="1586" cy="189" r="2.7" opacity=".55"/><circle cx="1667" cy="209" r="1.6" opacity=".7"/><circle cx="1687" cy="116" r="1.9" opacity=".7"/>
    <circle cx="1736" cy="36" r="1.6" opacity=".6"/><circle cx="1799" cy="37" r="2" opacity=".5"/><circle cx="1927" cy="93" r="2.4" opacity=".65"/>
    <circle cx="1962" cy="138" r="1.4" opacity=".8"/><circle cx="1981" cy="44" r="2.4" opacity=".8"/>
  </g>

  <!-- Nubes nocturnas suaves -->
  <g class="a-drift"><use href="#k-nube-noche" x="1080" y="24" width="210" height="96" opacity=".38"/></g>
  <g class="a-drift" style="animation-delay:-20s"><use href="#k-nube-noche" x="1480" y="38" width="175" height="82" opacity=".34"/></g>

  <!-- Mesita de noche y lámpara cálida a la izquierda -->
  <g filter="url(#k-fig)">
    <path d="M1026 485 L1026 382 L1082 382 L1082 485Z" fill="#6b4a5a" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M1048 382 L1052 332 L1058 332 L1062 382Z" fill="#c9a46a" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M1032 334 L1080 334 L1070 290 L1042 290Z" fill="#f6c46a" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <circle cx="1056" cy="314" r="64" fill="url(#k-lamp)"/>

  <!-- Cabecera de cama acogedora y almohadas suaves -->
  <g filter="url(#k-fig)">
    <path d="M1108 310 L1108 198 C1108 148 1158 122 1218 122 L1502 122 C1562 122 1612 148 1612 198 L1612 310Z" fill="#5b4060" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M1138 198 C1138 166 1162 150 1202 150 L1518 150 C1558 150 1582 166 1582 198" fill="none" stroke="#7a5a80" stroke-width="4" stroke-linecap="round"/>
    <circle cx="1360" cy="148" r="10" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/>
    <!-- Almohadas -->
    <path d="M1146 270 C1140 236 1172 222 1236 224 C1314 226 1344 240 1342 270 C1338 304 1306 314 1246 314 C1182 314 1152 302 1146 270Z" fill="#d4ccf0" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M1368 270 C1362 236 1394 222 1458 224 C1536 226 1566 240 1564 270 C1560 304 1528 314 1468 314 C1404 314 1374 302 1368 270Z" fill="#d4ccf0" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>

    <!-- Hombros arropados con pijama antes de la cobija -->
    <path d="M1182 332 C1194 294 1232 284 1272 292 C1294 296 1310 310 1318 334Z" fill="#464352" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M1382 334 C1390 308 1408 294 1434 290 C1474 284 1506 296 1516 334Z" fill="#26202a" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  </g>

  <!-- Pareja mirándose tiernamente antes de dormir (Opción A sin espejar) -->
  <g filter="url(#k-fig)">
    <!-- Melena larga de Mar sobre su almohada -->
    <g transform="translate(1358 156) scale(.64) rotate(18 120 192)"><use href="#k-mar-hair-back" width="240" height="480"/></g>
    <!-- Alejandro (mirando tierno a Mar) -->
    <g transform="translate(1192 168) scale(.64) rotate(-8 120 192)"><use href="#k-ale-head-34-tierno" width="240" height="280"/></g>
    <!-- Mar Opción A (mirando tierna a Alejandro) -->
    <g transform="translate(1354 166) scale(.64) rotate(10 120 192)"><use href="#k-mar-head-34i-tierna" width="240" height="280"/></g>
  </g>

  <!-- Cobija de noche estrellada arropándolos + manos juntas descansando con reloj plateado y pulsera morada -->
  <g filter="url(#k-fig)">
    <path d="M1098 332 C1164 316 1234 334 1304 326 C1374 318 1446 332 1524 318 C1584 308 1624 294 1662 272 C1676 264 1688 272 1684 286 C1672 316 1646 346 1632 378 L1632 490 L1098 490Z" fill="url(#s1920-blanket)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- Doblez suave de la cobija -->
    <path d="M1104 336 C1170 320 1238 338 1306 330 C1376 322 1448 336 1526 322 C1584 312 1626 298 1662 276" fill="none" stroke="#6677cc" stroke-width="5" stroke-linecap="round"/>
    <path d="M1195 382 C1210 420 1206 456 1196 488 M1490 368 C1506 410 1504 452 1492 488" fill="none" stroke="#141735" stroke-width="3" stroke-linecap="round" opacity=".55"/>

<!-- v3: brazos KIT_ARM que salen de debajo de la cobija (recortados en el doblez) -->
    <clipPath id="s1920-bajo-cobija"><path d="M1230 338 C1290 336 1330 334 1360 334 C1400 334 1440 338 1480 336 L1480 430 L1230 430Z"/></clipPath>
    <g clip-path="url(#s1920-bajo-cobija)"><g transform="translate(1288 318) scale(0.66)"><g class="k-arm"><g fill="#5b3a2a" stroke="#5b3a2a" stroke-width="6" stroke-linejoin="round"><path d="M-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z"/><path d="M-9.1 9.3 L19.9 37.8 A10.5 10.5 0 0 0 35.5 23.8 L10.2 -8.1 A13 13 0 1 0 -9.1 9.3Z"/><path d="M19.9 37.8 L33.5 51.2 A11.1 11.1 0 0 0 48.6 34.9 L34.2 22.4 A10.5 10.5 0 1 0 19.9 37.8Z"/><path d="M34.4 52 L64.7 76 A8 8 0 0 0 75.6 64.3 L49.5 35.8 A11.1 11.1 0 1 0 34.4 52Z"/></g><g fill="#f3d3b8"><path d="M-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z"/><path d="M-9.1 9.3 L19.9 37.8 A10.5 10.5 0 0 0 35.5 23.8 L10.2 -8.1 A13 13 0 1 0 -9.1 9.3Z"/><path d="M19.9 37.8 L33.5 51.2 A11.1 11.1 0 0 0 48.6 34.9 L34.2 22.4 A10.5 10.5 0 1 0 19.9 37.8Z"/><path d="M34.4 52 L64.7 76 A8 8 0 0 0 75.6 64.3 L49.5 35.8 A11.1 11.1 0 1 0 34.4 52Z"/></g><path d="M0.1 13.6 L22.1 35" stroke="#e2b796" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M28.9 41.3 L59.9 67.5" stroke="#e2b796" stroke-width="4.5" stroke-linecap="round" opacity=".8"/><circle cx="-4" cy="-5" r="5" fill="#fbe6d4" opacity=".55"/><g transform="translate(68.2 68.3) rotate(12.9)"><g transform="scale(1)"><path d="M-1 11 C9 14 24 14 30 6 C34 -1 32 -11 23 -13 C13 -15 4 -13 -1 -10Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M5 9 C8 19 17 20 19 12 C20 8 16 6 12 6" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 -2 L30 -3 M18 -7 L27 -9" stroke="#d4a27f" stroke-width="1.6" stroke-linecap="round"/></g></g><g transform="translate(65.3 65.6) rotate(42.9)"><path d="M0 -10.5 Q3 0 0 10.5" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/><circle cx="1.5" cy="0" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="1.5" cy="0" r="3.8" fill="#f2f4f6"/><path d="M1.5 0 L1.5 -2.4 M1.5 0 L3.3 .8" stroke="#4b4f55" stroke-width=".9" stroke-linecap="round"/></g></g></g><g transform="translate(1404 318) scale(0.66)"><g class="k-arm"><g fill="#5b3a2a" stroke="#5b3a2a" stroke-width="6" stroke-linejoin="round"><path d="M-13.5 0 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z"/><path d="M-8.5 -7.7 L-34.4 20.9 A9.5 9.5 0 0 0 -20.9 34.4 L7.7 8.5 A11.5 11.5 0 1 0 -8.5 -7.7Z"/><path d="M-33 19.7 L-48.3 31.2 A10.1 10.1 0 0 0 -35.8 47 L-21.1 34.5 A9.5 9.5 0 1 0 -33 19.7Z"/><path d="M-49.2 31.9 L-77.5 58.5 A7 7 0 0 0 -68.8 69.4 L-36.6 47.6 A10.1 10.1 0 1 0 -49.2 31.9Z"/></g><g fill="#dfba9d"><path d="M-13.5 0 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z"/><path d="M-8.5 -7.7 L-34.4 20.9 A9.5 9.5 0 0 0 -20.9 34.4 L7.7 8.5 A11.5 11.5 0 1 0 -8.5 -7.7Z"/><path d="M-33 19.7 L-48.3 31.2 A10.1 10.1 0 0 0 -35.8 47 L-21.1 34.5 A9.5 9.5 0 1 0 -33 19.7Z"/><path d="M-49.2 31.9 L-77.5 58.5 A7 7 0 0 0 -68.8 69.4 L-36.6 47.6 A10.1 10.1 0 1 0 -49.2 31.9Z"/></g><path d="M-1.5 12.1 L-23.1 31.5" stroke="#c9a082" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M-30.4 37.4 L-63.4 61.3" stroke="#c9a082" stroke-width="4.5" stroke-linecap="round" opacity=".8"/><circle cx="-4" cy="-5" r="5" fill="#eed0b8" opacity=".55"/><g transform="translate(-71.1 62.4) rotate(169.4)"><g transform="scale(0.92)"><path d="M-1 -11 C9 -14 24 -14 30 -6 C34 1 32 11 23 13 C13 15 4 13 -1 10Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M5 -9 C6 -21 16 -25 20 -17 C21 -12 16 -8 12 -7" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 2 L30 3 M18 7 L27 9 M22 -3 L31 -3" stroke="#a87c60" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="30" cy="0" rx="1.6" ry="1.9" fill="#7a1f2e"/><ellipse cx="30" cy="5" rx="1.6" ry="1.9" fill="#7a1f2e"/><ellipse cx="28.5" cy="10" rx="1.6" ry="1.9" fill="#7a1f2e"/></g></g><g transform="translate(-68 59.9) rotate(141.4)"><path d="M0 -9.5 Q3 0 0 9.5" fill="none" stroke="#5c3590" stroke-width="6.4" stroke-linecap="round"/><path d="M0 -9.5 Q3 0 0 9.5" fill="none" stroke="#9b72d4" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2.6 2.2"/></g></g></g></g>
    <path d="M1272 334 C1296 330 1318 332 1338 331 M1358 331 C1380 330 1404 334 1428 333" fill="none" stroke="#6677cc" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- Estrellas doradas dibujadas en la cobija (tranquilas, acogedoras) -->
  <g fill="#ffd96b" opacity=".9">
    <path d="M1146 392 l1.6 3.4 3.6 .5 -2.6 2.4 .6 3.6 -3.2 -1.8 -3.2 1.8 .6 -3.6 -2.6 -2.4 3.6 -.5Z"/>
    <path d="M1238 430 l1.6 3.4 3.6 .5 -2.6 2.4 .6 3.6 -3.2 -1.8 -3.2 1.8 .6 -3.6 -2.6 -2.4 3.6 -.5Z"/>
    <path d="M1356 420 l1.6 3.4 3.6 .5 -2.6 2.4 .6 3.6 -3.2 -1.8 -3.2 1.8 .6 -3.6 -2.6 -2.4 3.6 -.5Z"/>
    <path d="M1458 408 l1.6 3.4 3.6 .5 -2.6 2.4 .6 3.6 -3.2 -1.8 -3.2 1.8 .6 -3.6 -2.6 -2.4 3.6 -.5Z"/>
    <path d="M1568 358 l1.6 3.4 3.6 .5 -2.6 2.4 .6 3.6 -3.2 -1.8 -3.2 1.8 .6 -3.6 -2.6 -2.4 3.6 -.5Z"/>
    <path d="M1536 446 l1.6 3.4 3.6 .5 -2.6 2.4 .6 3.6 -3.2 -1.8 -3.2 1.8 .6 -3.6 -2.6 -2.4 3.6 -.5Z"/>
    <circle cx="1186" cy="446" r="2.2"/><circle cx="1296" cy="448" r="2.2"/><circle cx="1414" cy="450" r="2.2"/><circle cx="1604" cy="410" r="2.4"/>
  </g>

  <!-- Estela luminosa de polvo de estrellas saliendo de la Luna y arropando la cobija (SIN brazo raro) -->
  <path d="M1794 236 C1760 282 1712 292 1656 276" fill="none" stroke="url(#s1920-stardust)" stroke-width="28" stroke-linecap="round" filter="url(#k-blur8)"/>
  <path d="M1800 232 C1766 284 1712 296 1652 276" fill="none" stroke="#fff3c4" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="10 10" opacity=".88"/>
  <path d="M1784 218 C1748 266 1702 274 1644 260" fill="none" stroke="#ffd970" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="5 9" opacity=".7"/>

  <!-- Destellos y estrellitas titilando (FUERA de filtros) -->
  <g class="a-twinkle" style="animation-delay:0s"><use href="#k-estrella" x="1710" y="256" width="26" height="26"/></g>
  <g class="a-twinkle" style="animation-delay:-0.9s"><use href="#k-estrella" x="1658" y="246" width="24" height="24"/></g>
  <g class="a-twinkle" style="animation-delay:-1.7s"><use href="#k-destello" x="1748" y="228" width="20" height="20"/></g>
  <g class="a-twinkle" style="animation-delay:-0.5s"><use href="#k-estrella" x="1152" y="408" width="24" height="24"/></g>
  <g class="a-twinkle" style="animation-delay:-1.4s"><use href="#k-estrella" x="1508" y="388" width="24" height="24"/></g>
  <g class="a-twinkle" style="animation-delay:-2.3s"><use href="#k-estrella" x="1296" y="438" width="24" height="24"/></g>

  <!-- Luna creciente dulce y serena -->
  <circle cx="1835" cy="162" r="165" fill="url(#s1920-moonlight)"/>
  <g filter="url(#k-fig)">
    <g transform="translate(1828 32) scale(.82) translate(-1790 -20)">
      <path d="M1790 20 A150 150 0 1 1 1790 320 A175 175 0 1 0 1790 20Z" fill="#fff3c4" stroke="#e6c66a" stroke-width="3.4"/>
      <path d="M1846 132 q12 10 24 0" fill="none" stroke="#a9873a" stroke-width="5" stroke-linecap="round"/>
      <path d="M1844 196 q14 12 28 0" fill="none" stroke="#a9873a" stroke-width="4.4" stroke-linecap="round"/>
      <ellipse cx="1878" cy="166" rx="13" ry="8" fill="#f2a7a0" opacity=".7"/>
      <circle cx="1904" cy="80" r="8" fill="#f1dfa0"/><circle cx="1924" cy="240" r="10" fill="#f1dfa0"/><circle cx="1890" cy="280" r="5" fill="#f1dfa0"/>
    </g>
  </g>
</g>


<!-- ==================== PÁGINA DERECHA ABAJO (p20 DÍA: Reconstrucción cálida de mañana) ==================== -->
<!-- Fondo luminoso y calmo de mañana (zona de texto R: x1380-1940 y680-925 queda limpia y clara) -->
<g filter="url(#k-gouache)">
  <rect x="996" y="470" width="1040" height="560" fill="url(#s1920-day)"/>
  <circle cx="1760" cy="610" r="390" fill="url(#k-sun-halo)" opacity=".72"/>
  <!-- Suelo cálido de madera clara y tapete crema muy suave (bajo contraste para el texto) -->
  <rect x="996" y="902" width="1040" height="130" fill="#f2d8ae" opacity=".75"/>
  <ellipse cx="1520" cy="952" rx="340" ry="42" fill="#faeccf" opacity=".65"/>
</g>

<!-- Ventana soleada con sol sonriente asomándose (elevada arriba de y=635 para despejar el texto R) -->
<g transform="translate(0 -18) translate(1682 518) scale(1 0.80) translate(-1682 -518)"><g filter="url(#k-fig)">
  <path d="M1534 672 L1534 584 C1534 548 1572 528 1682 528 C1792 528 1830 548 1830 584 L1830 672Z" fill="#cfeaf4" stroke="#5b3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <g clip-path="url(#s1920-win)">
    <rect x="1524" y="520" width="316" height="160" fill="#bfe6f3"/>
    <circle cx="1790" cy="608" r="128" fill="url(#k-sun-halo)"/>
    <!-- Sol sonriente asomándose por la derecha de la ventana -->
    <g transform="translate(1786 608)">
      <circle r="60" fill="#ffd36b" stroke="#e8a830" stroke-width="3"/>
      <circle r="48" fill="#ffe08a"/>
      <path d="M-36 -8 q6 -8 12 0 M-10 -10 q6 -8 12 0" fill="none" stroke="#7a4a1c" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-30" cy="-2" r="4.2" fill="#5b3a2a"/><circle cx="-4" cy="-4" r="4.2" fill="#5b3a2a"/>
      <circle cx="-29" cy="-3.5" r="1.5" fill="#fff"/><circle cx="-3" cy="-5.5" r="1.5" fill="#fff"/>
      <path d="M-28 14 q10 10 22 0" fill="none" stroke="#7a4a1c" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="-40" cy="10" rx="7.5" ry="4.5" fill="#f29b9b" opacity=".7"/>
      <ellipse cx="2" cy="10" rx="7" ry="4.5" fill="#f29b9b" opacity=".6"/>
    </g>
  </g>
  <path d="M1682 532 L1682 672 M1536 604 L1828 604" fill="none" stroke="#c7a27a" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M1534 672 L1534 584 C1534 548 1572 528 1682 528 C1792 528 1830 548 1830 584 L1830 672" fill="none" stroke="#5b3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M1520 672 L1844 672 L1850 685 L1514 685Z" fill="#e2c49a" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <!-- Cortinas suaves y macetita en el alféizar -->
  <path d="M1504 522 C1526 554 1534 612 1520 672 L1498 672 C1508 624 1502 570 1488 528Z" fill="#f6c9b0" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M1860 522 C1838 554 1830 612 1844 672 L1866 672 C1856 624 1862 570 1876 528Z" fill="#f6c9b0" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M1480 518 L1884 518 L1884 528 L1480 528Z" fill="#b07a52" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M1556 672 L1560 652 L1582 652 L1586 672Z" fill="#d97b43" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/>
  <path d="M1571 652 C1569 642 1561 638 1556 636 M1571 652 C1574 640 1581 637 1586 635" fill="none" stroke="#5f9a3e" stroke-width="3" stroke-linecap="round"/>
  <circle cx="1571" cy="634" r="5" fill="#f7c631" stroke="#5b3a2a" stroke-width="1.4"/>
</g></g>

<!-- Haces amplios y suaves de luz dorada entrando por la ventana hacia Mar y el cuarto -->
<path d="M1536 604 L1828 604 L1580 910 L1180 860Z" fill="url(#s1920-ray)" opacity=".55"/>
<path d="M1536 566 L1682 566 L1420 790 L1250 740Z" fill="url(#s1920-ray)" opacity=".45"/>

<!-- CAMA ACOGEDORA DE MAÑANA VISTA DE FRENTE (x 1034..1372, dejando R:[1380..1940, 680..925] 100% libre) -->
<g filter="url(#k-fig)">
  <!-- Cuadrito tierno en la pared de mañana arriba de la cabecera -->
  <g transform="translate(1180 532) scale(0.84)">
    <rect x="0" y="0" width="58" height="46" rx="3" fill="#fffaf0" stroke="#b07a52" stroke-width="3"/>
    <rect x="7" y="7" width="44" height="32" fill="#d9eef5"/>
    <circle cx="36" cy="20" r="8" fill="#f7c631"/>
    <circle cx="36" cy="20" r="3.2" fill="#6b4226"/>
    <path d="M36 28 v10" stroke="#5f9a3e" stroke-width="2.4"/>
  </g>
  <!-- Cabecera amplia de madera tibia -->
  <path d="M1042 780 L1042 632 C1042 598 1072 582 1110 582 L1298 582 C1336 582 1366 598 1366 632 L1366 780Z" fill="url(#s1920-wood)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M1066 640 C1066 614 1084 602 1114 602 L1294 602 C1324 602 1342 614 1342 640" fill="none" stroke="#d8a272" stroke-width="3.6" stroke-linecap="round" opacity=".65"/>
  <circle cx="1204" cy="594" r="6" fill="#f5b841" stroke="#5b3a2a" stroke-width="2"/>
  <!-- Dos almohadas esponjosas lado a lado -->
  <path d="M1054 748 C1050 714 1076 696 1126 698 C1178 700 1198 716 1196 748 C1194 778 1170 788 1126 788 C1080 788 1058 776 1054 748Z" fill="#fffaf2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M1212 748 C1208 714 1234 696 1284 698 C1336 700 1356 716 1354 748 C1352 778 1328 788 1284 788 C1238 788 1216 776 1212 748Z" fill="#fffaf2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Estructura y patas de madera -->
  <path d="M1038 824 L1370 824 L1370 912 L1038 912Z" fill="#f5e6cc" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M1046 912 L1056 948 L1072 948 L1078 912Z M1330 912 L1336 948 L1352 948 L1362 912Z" fill="#8c5a3c" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
</g>

<!-- PAREJA SENTADA EN LA CAMA MIRÁNDOSE CON TERNURA AL DESPERTAR -->
<g filter="url(#k-fig)">
  <!-- ALEJANDRO (lado izquierdo de la cama, x centro = 1130) -->
  <g transform="translate(1060 632) scale(0.58)">
    <g transform="translate(0 172)">
      <!-- Cuello + camiseta gris apoyado en su almohada -->
      <path d="M108 4 L132 4 L133 44 Q120 51 107 44Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M74 44 C90 32 106 32 120 35 C134 32 150 32 166 44 L172 160 L68 160Z" fill="#8b8789" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M102 36 Q120 56 138 36" fill="none" stroke="#6c686b" stroke-width="3" stroke-linecap="round"/>
      <!-- Brazos con KIT_ARM visibles sobre la sábana -->
      ${arm({ who: 'ale', sh: [74, 68], el: [54, 118], wr: [90, 144], pose: 'mitten', thumb: 1, handAng: -10, sleeve: true, sleeveFill: '#8b8789', acc: 'manilla' })}
      ${arm({ who: 'ale', sh: [166, 68], el: [184, 114], wr: [216, 138], pose: 'open', thumb: -1, handAng: -15, sleeve: true, sleeveFill: '#8b8789', acc: 'reloj', shadeSide: -1 })}
    </g>
    <g transform="rotate(6 120 192)">
      <use href="#k-ale-head-34-tierno" width="240" height="280"/>
    </g>
  </g>

  <!-- MAR DE MIEL Opción A (lado derecho de la cama, x centro = 1278, mirando a Alejandro) -->
  <g transform="translate(1208 628) scale(0.58)">
    <g transform="rotate(2 120 192)"><use href="#k-mar-hair-back" width="240" height="480"/></g>
    <g transform="translate(0 172)">
      <path d="M110 4 L130 4 L131 44 Q120 51 109 44Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <!-- Hoodie negro oversize con capucha y cordones -->
      <path d="M72 42 C90 30 106 30 120 34 C134 30 150 30 168 42 L174 164 L66 164Z" fill="#26202a" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M88 40 C96 54 108 60 120 60 C132 60 144 54 152 40 C146 30 134 26 120 28 C106 26 94 30 88 40Z" fill="#3a323e" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M108 58 L104 94 M132 58 L136 94" fill="none" stroke="#d9d2c8" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="104" cy="96" r="3" fill="#d9d2c8"/><circle cx="136" cy="96" r="3" fill="#d9d2c8"/>
      <!-- Tacita tibia de mañana claramente visible encima de la sábana -->
      <path d="M102 92 L138 92 L136 132 C136 140 130 144 120 144 C110 144 104 140 104 132Z" fill="#e27d60" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M138 102 C150 102 150 122 136 122" fill="none" stroke="#5b3a2a" stroke-width="3" stroke-linecap="round"/>
      <path d="M106 96 L134 96 L134 102 L106 102Z" fill="#6b4226"/>
      <!-- Brazos con KIT_ARM + mangas arremangadas del hoodie (pulsera morada DER / moña negra + anillo flor IZQ) -->
      ${arm({ who: 'mar', sh: [68, 72], el: [54, 112], wr: [96, 116], pose: 'grip', thumb: 1, handAng: -8, acc: 'pulsera' })}
      ${hoodieSleeves([68, 72], [54, 112], [96, 116], '#5b3a2a', '#26202a')}
      ${arm({ who: 'mar', sh: [172, 72], el: [186, 112], wr: [144, 116], pose: 'grip', thumb: -1, handAng: 8, acc: 'mona', ring: true, shadeSide: -1 })}
      ${hoodieSleeves([172, 72], [186, 112], [144, 116], '#5b3a2a', '#26202a')}
    </g>
    <!-- Cabeza Opción A 34i sonrisa mirando a Alejandro + gafas redondas finas alineadas -->
    <g transform="rotate(-4 120 192)">
      <use href="#k-mar-head-34i-sonrisa" width="240" height="280"/>
      <g>
        <ellipse cx="127" cy="129" rx="19" ry="18.5" fill="#e8f4f8" fill-opacity=".16" stroke="#8a6d4a" stroke-width="2.5"/>
        <ellipse cx="85" cy="129" rx="15.5" ry="18" fill="#e8f4f8" fill-opacity=".16" stroke="#8a6d4a" stroke-width="2.5"/>
        <path d="M108 128 q-4 -3 -8 0 M146 127 L174 122" fill="none" stroke="#8a6d4a" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M118 121 q5 -4 11 -4 M76 121 q5 -4 10 -4" fill="none" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>
      </g>
    </g>
    <!-- Vaporcito de la taza -->
    <path d="M114 256 c-6 -10 5 -16 -1 -26 M128 258 c-5 -9 5 -14 0 -22" fill="none" stroke="#fffdf8" stroke-width="4.5" stroke-linecap="round" opacity=".82"/>
  </g>
</g>

<!-- Edredón amarillo miel con doblez blanco de sábana arropándolos a la cintura (x 1038..1370) -->
<g filter="url(#k-fig)">
  <path d="M1038 820 C1120 810 1288 810 1370 820 L1370 844 L1038 844Z" fill="#fffaf2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M1038 836 C1120 826 1288 826 1370 836 L1370 910 L1038 910Z" fill="#f7d987" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M1046 846 C1130 838 1280 838 1362 846" fill="none" stroke="#e8bf5a" stroke-width="3" stroke-linecap="round"/>
  <path d="M1134 850 C1140 866 1138 886 1132 906 M1250 850 C1256 866 1254 886 1248 906" fill="none" stroke="#dfb046" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>
  <circle cx="1090" cy="892" r="5" fill="#fffaf0"/><circle cx="1090" cy="892" r="2" fill="#e8a830"/>
  <circle cx="1204" cy="895" r="5" fill="#fffaf0"/><circle cx="1204" cy="895" r="2" fill="#e8a830"/>
  <circle cx="1324" cy="893" r="5" fill="#fffaf0"/><circle cx="1324" cy="893" r="2" fill="#e8a830"/>
</g>

<!-- SUS TRES PELUCHES FAVORITOS SENTADOS EN LA CAMA (abeja grande de peluche, abejita chiquita de peluche y tiburón de peluche) -->
<g filter="url(#k-fig)">
  ${plushBee(1106, 870, 0.94, -4)}
  ${plushBee(1174, 882, 0.54, 6)}
  ${plushShark(1296, 872, 1.12, -5)}
</g>

<!-- Chispa saludando la mañana (arriba de y=680, FUERA de filtros) -->
<g transform="translate(1412 566)"><g class="a-float" style="animation-delay:-2.4s"><use href="#k-chispa-viva" x="0" y="0" width="66" height="66"/></g></g>

<!-- Nubes esponjosas pintadas separando poéticamente la noche y el día (y≈466..518) -->
<g filter="url(#k-gouache-lite)" opacity=".97">
  <g transform="translate(1000 468) scale(1.1)"><circle cx="0" cy="10" r="34" fill="#fff6e6"/><circle cx="40" cy="0" r="42" fill="#fff8ec"/><circle cx="86" cy="12" r="32" fill="#fff6e6"/><ellipse cx="44" cy="30" rx="80" ry="16" fill="#fde6c4"/></g>
  <g transform="translate(1150 482) scale(0.9)"><circle cx="0" cy="10" r="34" fill="#fff6e6"/><circle cx="40" cy="0" r="42" fill="#fff8ec"/><circle cx="86" cy="12" r="32" fill="#fff6e6"/><ellipse cx="44" cy="30" rx="80" ry="16" fill="#fde6c4"/></g>
  <g transform="translate(1300 464) scale(1.2)"><circle cx="0" cy="10" r="34" fill="#fff6e6"/><circle cx="40" cy="0" r="42" fill="#fff8ec"/><circle cx="86" cy="12" r="32" fill="#fff6e6"/><ellipse cx="44" cy="30" rx="80" ry="16" fill="#fde6c4"/></g>
  <g transform="translate(1470 484) scale(0.95)"><circle cx="0" cy="10" r="34" fill="#fff6e6"/><circle cx="40" cy="0" r="42" fill="#fff8ec"/><circle cx="86" cy="12" r="32" fill="#fff6e6"/><ellipse cx="44" cy="30" rx="80" ry="16" fill="#fde6c4"/></g>
  <g transform="translate(1640 468) scale(1.1)"><circle cx="0" cy="10" r="34" fill="#fff6e6"/><circle cx="40" cy="0" r="42" fill="#fff8ec"/><circle cx="86" cy="12" r="32" fill="#fff6e6"/><ellipse cx="44" cy="30" rx="80" ry="16" fill="#fde6c4"/></g>
  <g transform="translate(1800 482) scale(1)"><circle cx="0" cy="10" r="34" fill="#fff6e6"/><circle cx="40" cy="0" r="42" fill="#fff8ec"/><circle cx="86" cy="12" r="32" fill="#fff6e6"/><ellipse cx="44" cy="30" rx="80" ry="16" fill="#fde6c4"/></g>
  <g transform="translate(1940 468) scale(0.9)"><circle cx="0" cy="10" r="34" fill="#fff6e6"/><circle cx="40" cy="0" r="42" fill="#fff8ec"/><circle cx="86" cy="12" r="32" fill="#fff6e6"/><ellipse cx="44" cy="30" rx="80" ry="16" fill="#fde6c4"/></g>
</g>

<!-- Textura final de papel acuarela/gouache -->
<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
  (window.ESCENAS = window.ESCENAS || {})['p19-20'] = o;
})();
