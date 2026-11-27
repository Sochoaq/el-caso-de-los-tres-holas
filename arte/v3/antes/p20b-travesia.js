// arte/escenas/p20b-travesia.js — Vista #12 (Págs. 23–24): La Travesía de Estrellas
// Acto IV: puente mágico El Principito × Studio Ghibli entre su hogar y San Andrés.
(window.ESCENAS = window.ESCENAS || {})['p20b-travesia'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s20b-sky" x1="0" y1="0" x2="1" y2=".55">
    <stop offset="0" stop-color="#0f132b"/>
    <stop offset=".45" stop-color="#1a1f42"/>
    <stop offset=".75" stop-color="#252c58"/>
    <stop offset=".9" stop-color="#174c6b"/>
    <stop offset="1" stop-color="#0fa3b1"/>
  </linearGradient>
  <linearGradient id="s20b-sea" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#111839"/>
    <stop offset=".42" stop-color="#122e52"/>
    <stop offset=".75" stop-color="#114b6a"/>
    <stop offset="1" stop-color="#0a1f36"/>
  </linearGradient>
  <radialGradient id="s20b-horizon-aqua" cx=".88" cy=".56" r=".42">
    <stop offset="0" stop-color="#72ddf7" stop-opacity=".75"/>
    <stop offset=".4" stop-color="#0fa3b1" stop-opacity=".42"/>
    <stop offset=".78" stop-color="#1a3f68" stop-opacity=".14"/>
    <stop offset="1" stop-color="#1a1f42" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s20b-horizon-core" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#c9fbff" stop-opacity=".85"/>
    <stop offset=".45" stop-color="#72ddf7" stop-opacity=".42"/>
    <stop offset="1" stop-color="#0fa3b1" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s20b-hill-far" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#232c4f"/>
    <stop offset="1" stop-color="#141a33"/>
  </linearGradient>
  <linearGradient id="s20b-hill-near" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#21383c"/>
    <stop offset=".45" stop-color="#172833"/>
    <stop offset="1" stop-color="#0e1926"/>
  </linearGradient>
  <radialGradient id="s20b-home-glow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffe799" stop-opacity=".85"/>
    <stop offset=".45" stop-color="#f5b841" stop-opacity=".35"/>
    <stop offset="1" stop-color="#f5b841" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s20b-inside" cx=".5" cy=".55" r=".6">
    <stop offset="0" stop-color="#fff4cb"/>
    <stop offset=".6" stop-color="#ffd174"/>
    <stop offset="1" stop-color="#df943c"/>
  </radialGradient>
  <linearGradient id="s20b-wall" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#edd5b3"/>
    <stop offset=".55" stop-color="#dcc099"/>
    <stop offset="1" stop-color="#b89872"/>
  </linearGradient>
  <linearGradient id="s20b-roof" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fbd75a"/>
    <stop offset=".65" stop-color="#e9a72e"/>
    <stop offset="1" stop-color="#ba7820"/>
  </linearGradient>
  <linearGradient id="s20b-bridge" x1="0" y1=".5" x2="1" y2=".3">
    <stop offset="0" stop-color="#ffd96b" stop-opacity=".75"/>
    <stop offset=".5" stop-color="#ffeaa0" stop-opacity=".45"/>
    <stop offset="1" stop-color="#72ddf7" stop-opacity=".18"/>
  </linearGradient>
  <radialGradient id="s20b-petalglow" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff5ba" stop-opacity=".9"/>
    <stop offset=".5" stop-color="#f7c631" stop-opacity=".35"/>
    <stop offset="1" stop-color="#f5b841" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s20b-dress" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffcf4"/>
    <stop offset=".55" stop-color="#fff1d2"/>
    <stop offset="1" stop-color="#f5cc6b"/>
  </linearGradient>
  <linearGradient id="s20b-linen" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#fcf5e8"/>
    <stop offset=".6" stop-color="#f3ead8"/>
    <stop offset="1" stop-color="#d8c8aa"/>
  </linearGradient>
  <clipPath id="s20b-winclip"><circle cx="308" cy="744" r="36"/></clipPath>
  <clipPath id="s20b-doorclip"><path d="M366 824 L366 742 C366 718 383 706 402 706 C421 706 438 718 438 742 L438 824Z"/></clipPath>
</defs>

<!-- 1. Cielo nocturno profundo y transición al mar turquesa en el horizonte derecho -->
<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s20b-sky)"/>
<rect x="-30" y="-30" width="2060" height="720" fill="url(#s20b-horizon-aqua)"/>
<ellipse cx="1920" cy="560" rx="360" ry="190" fill="url(#s20b-horizon-core)" opacity=".88"/>

<g filter="url(#k-gouache-lite)">
  <!-- Mar nocturno tranquilo extendido de lado a lado detrás de la colina (cero cortes verticales; zona R oscura y calma) -->
  <path d="M-30 618 C640 616 1400 614 1760 612 C1900 611 1980 612 2040 612 L2040 1040 L-30 1040Z" fill="url(#s20b-sea)"/>
  <path d="M1560 614 C1730 610 1900 610 2040 612 L2040 644 C1880 636 1700 630 1560 614Z" fill="#1b8096" opacity=".46"/>

  <!-- Colina lejana de ensueño en la izquierda (taper suave hasta y=1040) -->
  <path d="M-30 738 C160 686 380 692 590 730 C790 766 960 835 1090 1040 L-30 1040Z" fill="url(#s20b-hill-far)"/>
  <!-- Colina cercana donde descansa su hogar (taper suave hasta y=1040) -->
  <path d="M-30 818 C140 778 330 784 520 822 C720 862 885 925 1030 1040 L-30 1040Z" fill="url(#s20b-hill-near)"/>
  <ellipse cx="365" cy="760" rx="250" ry="175" fill="url(#s20b-home-glow)" opacity=".72"/>
</g>

<!-- Brillo sutil del agua en el horizonte derecho (encima de y=640 para respetar zona R) -->
<g opacity=".65" stroke-linecap="round">
  <path d="M1740 622 q28 -3 56 0 M1830 624 q42 -4 84 0 M1926 620 q35 -3 70 0" fill="none" stroke="#8ff2fa" stroke-width="2.4"/>
  <path d="M1790 634 q30 -3 60 0 M1880 636 q40 -4 80 0" fill="none" stroke="#42bfd0" stroke-width="1.8" opacity=".7"/>
</g>

<!-- 2. Nubes nocturnas suaves en deriva (fuera de grupos filtrados y de zonas L y R) -->
<g class="a-drift"><use href="#k-nube-noche" x="720" y="470" width="260" height="120" opacity=".48"/></g>
<g class="a-drift" style="animation-delay:-16s"><use href="#k-nube-noche" x="1520" y="450" width="280" height="128" opacity=".44"/></g>
<g class="a-drift" style="animation-delay:-28s"><use href="#k-nube-noche" x="1160" y="510" width="230" height="106" opacity=".36"/></g>

<!-- 3. Bóveda estrellada: estrellas finas + 4 constelaciones doradas de su historia (x 680–1640, y 80–400) -->
<g opacity=".55">
  <!-- Estrellitas tenues en zona L (muy sutiles para no competir con el texto) -->
  <circle cx="110" cy="435" r="1.4" fill="#fff5cf"/><circle cx="290" cy="465" r="1.6" fill="#fff5cf"/>
  <circle cx="485" cy="428" r="1.5" fill="#fff5cf"/><circle cx="620" cy="110" r="1.7" fill="#fff5cf"/>
  <circle cx="655" cy="275" r="1.5" fill="#fff5cf"/><circle cx="885" cy="92" r="1.8" fill="#fff5cf"/>
  <circle cx="930" cy="260" r="1.5" fill="#fff5cf"/><circle cx="1235" cy="92" r="1.8" fill="#fff5cf"/>
  <circle cx="1465" cy="255" r="1.6" fill="#fff5cf"/><circle cx="1710" cy="120" r="1.8" fill="#fff5cf"/>
  <circle cx="1840" cy="205" r="2" fill="#d9fbff"/><circle cx="1920" cy="315" r="1.8" fill="#c7f9ff"/>
  <circle cx="1775" cy="360" r="1.5" fill="#d9fbff"/><circle cx="1660" cy="390" r="1.5" fill="#fff5cf"/>
</g>

<!-- Estrellitas centelleantes fuera de las zonas de texto -->
<g class="a-twinkle" style="animation-delay:0s"><use href="#k-destello" x="632" y="180" width="18" height="18" opacity=".7"/></g>
<g class="a-twinkle" style="animation-delay:-.9s"><use href="#k-destello" x="905" y="140" width="16" height="16" opacity=".65"/></g>
<g class="a-twinkle" style="animation-delay:-1.7s"><use href="#k-destello" x="1245" y="148" width="18" height="18" opacity=".7"/></g>
<g class="a-twinkle" style="animation-delay:-2.3s"><use href="#k-destello" x="1740" y="245" width="22" height="22" opacity=".75"/></g>
<g class="a-twinkle" style="animation-delay:-1.2s"><use href="#k-destello" x="1880" y="385" width="24" height="24" opacity=".8"/></g>
<g class="a-twinkle" style="animation-delay:-2.7s"><use href="#k-destello" x="785" y="370" width="18" height="18" opacity=".65"/></g>

<!-- Constelación 1: Murciélago pequeñito (x 700–850, y 120–215) -->
<g id="s20b-const-bat" opacity=".82">
  <path d="M754 150 L748 130 L766 144 L784 144 L802 130 L796 150 L800 170 L775 186 L750 170 Z M750 162 L714 142 L704 176 L728 172 L750 176 M800 162 L836 142 L846 176 L822 172 L800 176"
        fill="none" stroke="#ffe496" stroke-width="1.4" stroke-dasharray="3 6" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#fff6cf">
    <circle cx="754" cy="150" r="2.6"/><circle cx="748" cy="130" r="2.4"/><circle cx="766" cy="144" r="2.2"/>
    <circle cx="784" cy="144" r="2.2"/><circle cx="802" cy="130" r="2.4"/><circle cx="796" cy="150" r="2.6"/>
    <circle cx="800" cy="170" r="2.3"/><circle cx="775" cy="186" r="3.4"/><circle cx="750" cy="170" r="2.3"/>
    <circle cx="714" cy="142" r="2.8"/><circle cx="704" cy="176" r="2.2"/><circle cx="728" cy="172" r="2.1"/>
    <circle cx="836" cy="142" r="2.8"/><circle cx="846" cy="176" r="2.2"/><circle cx="822" cy="172" r="2.1"/>
  </g>
</g>

<!-- Constelación 2: Sombrero de bruja (x 1080–1205, y 95–205) -->
<g id="s20b-const-hat" opacity=".82">
  <path d="M1146 98 L1120 144 L1110 176 L1080 186 L1144 196 L1204 184 L1172 174 L1162 134 L1146 98 M1110 176 L1172 174"
        fill="none" stroke="#ffe496" stroke-width="1.4" stroke-dasharray="3 6" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#fff6cf">
    <circle cx="1146" cy="98" r="3.4"/><circle cx="1120" cy="144" r="2.4"/><circle cx="1110" cy="176" r="2.5"/>
    <circle cx="1080" cy="186" r="2.7"/><circle cx="1144" cy="196" r="2.4"/><circle cx="1204" cy="184" r="2.7"/>
    <circle cx="1172" cy="174" r="2.5"/><circle cx="1162" cy="134" r="2.3"/>
  </g>
</g>

<!-- Constelación 3: Girasol abierto (x 1285–1425, y 115–245) -->
<g id="s20b-const-sunflower" opacity=".84">
  <path d="M1355 120 L1375 138 L1398 128 L1395 154 L1420 166 L1397 182 L1404 206 L1379 198 L1368 220 L1355 200 L1342 220 L1331 198 L1306 206 L1313 182 L1290 166 L1315 154 L1312 128 L1335 138 Z M1355 154 L1370 169 L1355 184 L1340 169 Z"
        fill="none" stroke="#ffe496" stroke-width="1.4" stroke-dasharray="3 6" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#fff6cf">
    <circle cx="1355" cy="120" r="3"/><circle cx="1398" cy="128" r="2.6"/><circle cx="1420" cy="166" r="2.9"/>
    <circle cx="1404" cy="206" r="2.6"/><circle cx="1368" cy="220" r="2.6"/><circle cx="1342" cy="220" r="2.6"/>
    <circle cx="1306" cy="206" r="2.6"/><circle cx="1290" cy="166" r="2.9"/><circle cx="1312" cy="128" r="2.6"/>
    <circle cx="1355" cy="154" r="2.3"/><circle cx="1370" cy="169" r="2.3"/><circle cx="1355" cy="184" r="2.3"/><circle cx="1340" cy="169" r="2.3"/>
  </g>
</g>

<!-- Constelación 4: Casita acogedora (x 1495–1635, y 112–232) -->
<g id="s20b-const-house" opacity=".82">
  <path d="M1565 114 L1502 162 L1520 162 L1520 222 L1610 222 L1610 162 L1628 162 Z M1520 162 L1610 162 M1554 222 L1554 186 L1576 186 L1576 222"
        fill="none" stroke="#ffe496" stroke-width="1.4" stroke-dasharray="3 6" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#fff6cf">
    <circle cx="1565" cy="114" r="3.4"/><circle cx="1502" cy="162" r="2.6"/><circle cx="1520" cy="162" r="2.2"/>
    <circle cx="1520" cy="222" r="2.7"/><circle cx="1610" cy="222" r="2.7"/><circle cx="1610" cy="162" r="2.2"/>
    <circle cx="1628" cy="162" r="2.6"/><circle cx="1554" cy="186" r="2.1"/><circle cx="1576" cy="186" r="2.1"/>
  </g>
</g>

<!-- 4. Puente luminoso de pétalos dorados desde el techo de la casa hasta el cielo nocturno -->
<path d="M362 598 C450 568 550 568 655 546 C770 522 860 470 985 444 C1120 416 1265 416 1435 446 C1580 472 1730 500 1890 546"
      fill="none" stroke="url(#s20b-bridge)" stroke-width="46" stroke-linecap="round" filter="url(#k-blur8)" opacity=".58"/>
<path d="M362 598 C450 568 550 568 655 546 C770 522 860 470 985 444 C1120 416 1265 416 1435 446 C1580 472 1730 500 1890 546"
      fill="none" stroke="#ffeaa4" stroke-width="2.5" stroke-dasharray="3 14" stroke-linecap="round" opacity=".75"/>

<!-- Pétalos de girasol despegando del techo y cruzando el lomo (x 340–1560) -->
<g>
  <g transform="translate(362 596)"><g class="a-float" style="animation-delay:-0.2s"><ellipse rx="24" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(-38)"><path d="M-13 0 C-7 -6 7 -6 13 0 C7 6 -7 6 -13 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.3"/><path d="M-9 0 L9 0" stroke="#ffe799" stroke-width="1.2"/></g></g></g>
  <g transform="translate(415 576)"><g class="a-float" style="animation-delay:-0.9s"><ellipse rx="26" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(-18)"><path d="M-14 0 C-8 -6 8 -6 14 0 C8 6 -8 6 -14 0Z" fill="#f5b841" stroke="#b87c18" stroke-width="1.3"/><path d="M-10 0 L10 0" stroke="#ffe799" stroke-width="1.2"/></g></g></g>
  <g transform="translate(476 572)"><g class="a-float" style="animation-delay:-1.5s"><ellipse rx="22" ry="11" fill="url(#s20b-petalglow)"/><g transform="rotate(14)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(544 562)"><g class="a-float" style="animation-delay:-2.1s"><ellipse rx="25" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(-24)"><path d="M-14 0 C-7 -6 7 -6 14 0 C7 6 -7 6 -14 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.3"/></g></g></g>
  <g transform="translate(612 554)"><g class="a-float" style="animation-delay:-0.6s"><ellipse rx="26" ry="13" fill="url(#s20b-petalglow)"/><g transform="rotate(8)"><path d="M-15 0 C-8 -6 8 -6 15 0 C8 6 -8 6 -15 0Z" fill="#f5b841" stroke="#b87c18" stroke-width="1.3"/><path d="M-10 0 L10 0" stroke="#ffe799" stroke-width="1.2"/></g></g></g>
  <g transform="translate(684 538)"><g class="a-float" style="animation-delay:-2.7s"><ellipse rx="24" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(-22)"><path d="M-13 0 C-7 -6 7 -6 13 0 C7 6 -7 6 -13 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(756 518)"><g class="a-float" style="animation-delay:-1.2s"><ellipse rx="28" ry="14" fill="url(#s20b-petalglow)"/><g transform="rotate(-14)"><path d="M-15 0 C-8 -7 8 -7 15 0 C8 7 -8 7 -15 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.3"/><path d="M-10 0 L10 0" stroke="#ffe799" stroke-width="1.2"/></g></g></g>
  <g transform="translate(826 494)"><g class="a-float" style="animation-delay:-3.1s"><ellipse rx="24" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(18)"><path d="M-13 0 C-7 -6 7 -6 13 0 C7 6 -7 6 -13 0Z" fill="#f5b841" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(894 470)"><g class="a-float" style="animation-delay:-0.4s"><ellipse rx="28" ry="14" fill="url(#s20b-petalglow)"/><g transform="rotate(-16)"><path d="M-15 0 C-8 -7 8 -7 15 0 C8 7 -8 7 -15 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.3"/></g></g></g>
  <g transform="translate(932 458)"><g class="a-float" style="animation-delay:-1.3s"><ellipse rx="22" ry="11" fill="url(#s20b-petalglow)"/><g transform="rotate(24)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(968 450)"><g class="a-float" style="animation-delay:-2.0s"><ellipse rx="26" ry="13" fill="url(#s20b-petalglow)"/><g transform="rotate(10)"><path d="M-14 0 C-7 -6 7 -6 14 0 C7 6 -7 6 -14 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.3"/></g></g></g>
  <g transform="translate(1018 438)"><g class="a-float" style="animation-delay:-1.7s"><ellipse rx="28" ry="14" fill="url(#s20b-petalglow)"/><g transform="rotate(-12)"><path d="M-15 0 C-8 -6 8 -6 15 0 C8 6 -8 6 -15 0Z" fill="#f5b841" stroke="#b87c18" stroke-width="1.3"/><path d="M-10 0 L10 0" stroke="#ffe799" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1056 446)"><g class="a-float" style="animation-delay:-2.8s"><ellipse rx="22" ry="11" fill="url(#s20b-petalglow)"/><g transform="rotate(-26)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1088 428)"><g class="a-float" style="animation-delay:-3.4s"><ellipse rx="24" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(20)"><path d="M-13 0 C-7 -6 7 -6 13 0 C7 6 -7 6 -13 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1152 440)"><g class="a-float" style="animation-delay:-0.8s"><ellipse rx="22" ry="11" fill="url(#s20b-petalglow)"/><g transform="rotate(-18)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1360 448)"><g class="a-float" style="animation-delay:-2.4s"><ellipse rx="24" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(14)"><path d="M-13 0 C-7 -6 7 -6 13 0 C7 6 -7 6 -13 0Z" fill="#f5b841" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1458 462)"><g class="a-float" style="animation-delay:-1.1s"><ellipse rx="25" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(-10)"><path d="M-13 0 C-7 -6 7 -6 13 0 C7 6 -7 6 -13 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1612 492)"><g class="a-float" style="animation-delay:-2.9s"><ellipse rx="24" ry="12" fill="url(#s20b-petalglow)"/><g transform="rotate(12)"><path d="M-13 0 C-7 -5 7 -5 13 0 C7 5 -7 5 -13 0Z" fill="#f7c631" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
  <g transform="translate(1735 516)"><g class="a-float" style="animation-delay:-0.5s"><ellipse rx="22" ry="11" fill="url(#s20b-petalglow)"/><g transform="rotate(-14)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0Z" fill="#fbd25a" stroke="#b87c18" stroke-width="1.2"/></g></g></g>
</g>

<!-- 5. Su hogar semilla de girasol en la colina inferior izquierda (x 140–520, y 560–940) -->
<g filter="url(#k-fig)">
  <!-- Siluetas suaves de pasto/plantas nocturnas en la colina -->
  <g opacity=".65">
    <use href="#k-pasto" x="95" y="805" width="76" height="38"/>
    <use href="#k-pasto" x="505" y="838" width="84" height="42"/>
    <use href="#k-pasto" x="635" y="868" width="70" height="35"/>
  </g>
  <!-- Sendero de piedritas iluminado por la casa -->
  <ellipse cx="422" cy="856" rx="22" ry="8" fill="#8f7f6d" stroke="#362822" stroke-width="2"/>
  <ellipse cx="458" cy="878" rx="26" ry="9" fill="#7d6e5e" stroke="#362822" stroke-width="2"/>
  <ellipse cx="504" cy="902" rx="28" ry="10" fill="#6b5e51" stroke="#362822" stroke-width="2"/>

  <!-- Tallo y hojas que abrazan la casita (continuidad con p17-18) -->
  <path d="M236 846 C206 808 196 756 206 704 C212 670 206 638 198 614"
        fill="none" stroke="#3d2b22" stroke-width="16" stroke-linecap="round"/>
  <path d="M236 846 C206 808 196 756 206 704 C212 670 206 638 198 614"
        fill="none" stroke="#3d6b34" stroke-width="11" stroke-linecap="round"/>
  <g transform="translate(206 742) rotate(-58)"><use href="#k-hoja-girasol" x="-34" y="-82" width="68" height="84"/></g>
  <g transform="translate(212 690) rotate(52)"><use href="#k-hoja-girasol" x="-28" y="-68" width="56" height="70"/></g>

  <!-- Cuerpo de la casita -->
  <path d="M242 824 L244 686 C244 666 258 656 276 655 L446 655 C464 656 478 666 478 686 L480 824Z"
        fill="url(#s20b-wall)" stroke="#472d22" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M243 792 L479 792 L480 824 L242 824Z" fill="#6b442d" stroke="#472d22" stroke-width="2.8" stroke-linejoin="round"/>

  <!-- Ventana redonda tipo panal encendida con luz tibia -->
  <g clip-path="url(#s20b-winclip)">
    <rect x="270" y="706" width="76" height="76" fill="url(#s20b-inside)"/>
    <path d="M276 744 h64 M308 712 v64" stroke="#8a5a32" stroke-width="3.2" opacity=".75"/>
    <circle cx="308" cy="726" r="18" fill="url(#k-lamp)" opacity=".85"/>
  </g>
  <circle cx="308" cy="744" r="36" fill="none" stroke="#472d22" stroke-width="4.5"/>
  <circle cx="308" cy="744" r="33" fill="none" stroke="#9e6d3b" stroke-width="3"/>

  <!-- Puerta arqueada entreabierta con luz de hogar -->
  <g clip-path="url(#s20b-doorclip)">
    <rect x="364" y="704" width="76" height="122" fill="url(#s20b-inside)"/>
    <path d="M418 714 L440 708 L440 826 L418 820Z" fill="#7c4f34" stroke="#472d22" stroke-width="2"/>
  </g>
  <path d="M366 824 L366 742 C366 718 383 706 402 706 C421 706 438 718 438 742 L438 824"
        fill="none" stroke="#472d22" stroke-width="5" stroke-linejoin="round"/>
  <path d="M366 824 L366 742 C366 718 383 706 402 706 C421 706 438 718 438 742 L438 824"
        fill="none" stroke="#a8743f" stroke-width="2.4" stroke-linejoin="round"/>

  <!-- Farolito junto a la puerta -->
  <circle cx="462" cy="726" r="26" fill="url(#k-lamp)" opacity=".9"/>
  <path d="M454 714 h16 v16 h-16Z" fill="#ffd978" stroke="#472d22" stroke-width="2" stroke-linejoin="round"/>

  <!-- Techo de pétalos dorados de girasol (con algunos pétalos soltándose hacia el cielo) -->
  <path d="M222 666 C230 612 294 576 362 574 C430 576 492 612 500 666 C444 678 278 678 222 666Z"
        fill="url(#s20b-roof)" stroke="#472d22" stroke-width="3.2" stroke-linejoin="round"/>
  <g stroke="#b87a1c" stroke-width="1.6" fill="#f7c631">
    <path d="M276 620 c-6 8 -6 22 0 30 c6 -8 6 -22 0 -30z" transform="rotate(-18 276 635)"/>
    <path d="M314 606 c-6 8 -6 24 0 32 c6 -8 6 -24 0 -32z" transform="rotate(-10 314 622)"/>
    <path d="M356 600 c-6 8 -6 24 0 32 c6 -8 6 -24 0 -32z" transform="rotate(-2 356 616)"/>
    <path d="M398 604 c-6 8 -6 24 0 32 c6 -8 6 -24 0 -32z" transform="rotate(8 398 620)"/>
    <path d="M438 618 c-6 8 -6 22 0 30 c6 -8 6 -22 0 -30z" transform="rotate(18 438 633)"/>
  </g>
</g>

<!-- Luciérnagas alrededor del jardín nocturno de la casa -->
<g class="a-float" style="animation-delay:-0.5s"><use href="#k-luciernaga" x="150" y="655" width="32" height="32"/></g>
<g class="a-float" style="animation-delay:-2.1s"><use href="#k-luciernaga" x="515" y="705" width="28" height="28"/></g>

<!-- 6. Centro-derecha (x 1060–1480, y 260–580): La Abeja Grande con Mar de Miel (Opción A) y Alejandro -->
<g transform="translate(1062 252) scale(.64)">
  <g class="a-float" style="animation-delay:-0.8s">
    <!-- Alas de la Abeja Grande -->
    <use href="#k-abeja-ala-atras" x="0" y="0" width="640" height="520"/>
    <use href="#k-abeja-ala-frente" x="0" y="0" width="640" height="520"/>
    <!-- Cuerpo peludo de la Abeja Grande -->
    <use href="#k-abeja-cuerpo" x="0" y="0" width="640" height="520"/>

    <!-- MAR DE MIEL (detrás, sentada a horcajadas mirando hacia la derecha, Opción A, ropa ligera blanca/miel) -->
    <g transform="translate(158 34) scale(.56)">
      <use href="#k-mar-hair-back" x="0" y="0" width="240" height="480" transform="translate(-14 0)"/>
      <!-- Brazo izquierdo (lejano, con moña negra + anillo de flor) -->
      <path d="M142 52 C154 88 162 124 168 152 L184 146 C178 116 168 82 156 50Z" transform="translate(0 172)" fill="#c39576" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M166 318 Q175 315 183 311" fill="none" stroke="#1f1a1c" stroke-width="4.4" stroke-linecap="round"/>
      <g transform="translate(182 326) rotate(20)">
        <path d="M-8 -9 C2 -12 14 -9 16 -2 C18 6 12 10 2 10 C-6 10 -10 4 -8 -9Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="15.6" cy="-1" rx="1.4" ry="1.8" fill="#7a1f2e"/><ellipse cx="14" cy="4.6" rx="1.4" ry="1.7" fill="#7a1f2e"/>
      </g>
      <circle cx="187.4" cy="325.8" r="2.3" fill="#f1a7b5" stroke="#b5566b" stroke-width=".9"/>
      <!-- Pierna descalza -->
      <path d="M190 398 L210 398 L210 436 L192 436Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M188 434 L212 434 C222 440 228 450 224 456 C212 460 194 460 184 454 C182 446 184 440 188 434Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Falda fluida blanca/miel -->
      <path d="M88 322 C100 328 140 330 152 322 C164 344 182 362 208 372 C226 380 228 398 214 406 C186 414 140 416 100 410 C84 406 80 386 84 368 C86 352 86 338 88 322Z"
            fill="url(#s20b-dress)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M150 342 C170 368 196 380 214 386 M120 358 C150 378 180 392 206 400" fill="none" stroke="#e4c275" stroke-width="2" stroke-linecap="round"/>
      <!-- Cuello + corpiño veraniego -->
      <path d="M110 174 L130 174 L131 216 Q120 223 109 216Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M94 214 L105 212 C110 226 116 233 123 233 C130 232 135 225 139 212 L150 214 C154 228 156 244 153 264 C151 284 150 304 152 324 C136 332 104 332 88 324 C90 304 92 284 90 264 C88 244 90 228 94 214Z"
            fill="url(#s20b-dress)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M109 216 Q122 238 135 216" fill="none" stroke="#e3b23c" stroke-width="1.3"/>
      <!-- Brazo derecho (cercano, con pulsera trenzada morada) -->
      <path d="M94 216 C80 218 72 232 72 252 C70 280 72 304 82 322 C96 340 116 350 136 356 L142 338 C124 332 108 324 100 312 C94 298 94 280 96 264Z"
            fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M134.5 336.5 Q135.5 346 130 353.5" fill="none" stroke="#5c3590" stroke-width="6" stroke-linecap="round"/>
      <path d="M134.5 336.5 Q135.5 346 130 353.5" fill="none" stroke="#9b72d4" stroke-width="3" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>
      <g transform="translate(150 354) rotate(14)">
        <path d="M-8 -9 C2 -12 14 -9 16 -2 C18 6 12 10 2 10 C-6 10 -10 4 -8 -9Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="15.6" cy="-1" rx="1.4" ry="1.8" fill="#7a1f2e"/><ellipse cx="14" cy="4.6" rx="1.4" ry="1.7" fill="#7a1f2e"/>
      </g>
      <use href="#k-mar-head-34-sonrisa" x="0" y="0" width="240" height="280"/>
      <g transform="translate(86 100) rotate(-14)"><use href="#k-girasol-front" x="-26" y="-26" width="52" height="52"/></g>
    </g>

    <!-- ALEJANDRO (delante, sentado a horcajadas mirando a la derecha, camisa crema lino + pantalón beige descalzo) -->
    <g transform="translate(248 30) scale(.56)">
      <!-- Brazo izquierdo (lejano, con reloj plateado) -->
      <path d="M140 224 C152 260 162 298 170 328 L186 322 C178 290 166 256 154 222Z" fill="#e2b796" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M168 322 Q177 319 185 315" fill="none" stroke="#8f949b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="177" cy="318.5" r="5.5" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/>
      <g transform="translate(184 330) rotate(20)">
        <path d="M-8 -9 C2 -12 14 -9 16 -2 C18 6 12 10 2 10 C-6 10 -10 4 -8 -9Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      </g>
      <!-- Pierna beige arremangada y pie descalzo -->
      <path d="M188 378 L216 376 C220 408 220 434 216 456 L192 458 C192 434 190 408 188 378Z" fill="url(#k-pants-ale)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M86 352 L150 350 C170 350 198 356 214 368 C224 376 220 398 206 402 C186 404 150 406 120 408 C100 408 86 398 86 382Z" fill="url(#k-pants-ale)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M188 452 L218 450 L218 462 L188 464Z" fill="#e6d3ae" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M190 462 L216 462 C226 468 232 478 228 484 C216 488 196 488 186 482 C184 474 186 468 190 462Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Cuello + camisa lino crema -->
      <path d="M108 174 L132 174 L133 216 Q120 223 107 216Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M92 210 C104 202 136 202 148 210 C160 216 166 228 168 242 L172 268 C164 274 156 276 148 274 L146 264 C148 302 150 332 152 366 C134 374 104 374 88 366 C90 332 90 292 92 264 L90 274 C82 276 74 274 68 270 L74 240 C76 224 84 214 92 210Z"
            fill="url(#s20b-linen)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M108 208 L122 238 L138 208" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Brazo derecho (cercano, con manilla negra) -->
      <path d="M70 268 C68 294 74 316 84 330 C98 344 118 354 138 360 L144 342 C126 336 110 328 100 314 C94 302 92 284 92 270Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M68 238 L74 270 C82 276 90 276 96 272 L94 246Z" fill="url(#s20b-linen)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M136.5 340.5 Q136.5 349.5 131.5 356.5" fill="none" stroke="#1f1a1c" stroke-width="4.8" stroke-linecap="round"/>
      <g transform="translate(152 358) rotate(14)">
        <path d="M-8 -9 C2 -12 14 -9 16 -2 C18 6 12 10 2 10 C-6 10 -10 4 -8 -9Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      </g>
      <use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>
    </g>
  </g>
</g>

<!-- 7. Chispa volando justo adelante sosteniendo un pétalo luminoso de girasol como brújula dorada -->
<g class="a-float" style="animation-delay:-1.3s">
  <circle cx="1548" cy="392" r="68" fill="url(#k-honey-glow)" opacity=".8"/>
  <use href="#k-chispa-viva" x="1484" y="346" width="84" height="84"/>
  <!-- Pétalo brújula dorado brillante que Chispa sostiene hacia el horizonte turquesa -->
  <g transform="translate(1564 394) rotate(10)">
    <ellipse cx="14" cy="0" rx="22" ry="14" fill="url(#s20b-petalglow)"/>
    <path d="M-4 0 C6 -8 24 -7 34 0 C24 7 6 8 -4 0Z" fill="#ffe066" stroke="#b87c18" stroke-width="1.6"/>
    <path d="M0 0 L28 0" stroke="#fff8d6" stroke-width="1.8" stroke-linecap="round"/>
  </g>
  <!-- Manita/patita de Chispa sosteniendo la base del pétalo -->
  <circle cx="1556" cy="395" r="4" fill="#f5b841" stroke="#5b3a2a" stroke-width="1.6"/>
</g>

<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
