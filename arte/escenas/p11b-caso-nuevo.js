// arte/escenas/p11b-caso-nuevo.js — Doble "Expediente nuevo · El caso que nunca quiero cerrar"
// La misma noche del sí: entre los girasoles, el farolito del tercer hola crece por etapas
// hasta volverse la Abeja Grande. Ellos dos, de espaldas, la miran. Zonas de texto:
// L [60,50,620,380] cielo oscuro · R [1380,600,1940,925] pradera nocturna.
(window.ESCENAS = window.ESCENAS || {})['p11b-caso-nuevo'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s11b-sky" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#141736"/>
    <stop offset=".45" stop-color="#2b2557"/>
    <stop offset=".78" stop-color="#4b386e"/>
    <stop offset="1" stop-color="#7a4f6e"/>
  </linearGradient>
  <radialGradient id="s11b-horizon" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/>
    <stop offset=".4" stop-color="#f5b841" stop-opacity=".38"/>
    <stop offset="1" stop-color="#f5b841" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s11b-honey" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff6c4" stop-opacity=".95"/>
    <stop offset=".35" stop-color="#ffd572" stop-opacity=".55"/>
    <stop offset="1" stop-color="#f5b841" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s11b-hill-far" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3a3164"/>
    <stop offset="1" stop-color="#262048"/>
  </linearGradient>
  <linearGradient id="s11b-field" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2f4a3a"/>
    <stop offset=".5" stop-color="#22362c"/>
    <stop offset="1" stop-color="#16241e"/>
  </linearGradient>
</defs>

<!-- 1. Cielo nocturno con el resplandor de miel naciendo detrás de la Abeja Grande -->
<g filter="url(#k-gouache)">
  <rect x="-30" y="-30" width="2060" height="1060" fill="url(#s11b-sky)"/>
  <circle cx="1560" cy="420" r="560" fill="url(#s11b-horizon)" opacity=".55"/>
</g>

<!-- Estrellas -->
<g fill="#fff6d8">
  <g class="a-twinkle"><use href="#k-estrella" x="700" y="60" width="26" height="26"/></g>
  <g class="a-twinkle" style="animation-delay:-1.2s"><use href="#k-estrella" x="940" y="150" width="20" height="20"/></g>
  <g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-estrella" x="1120" y="40" width="24" height="24"/></g>
  <g class="a-twinkle" style="animation-delay:-.6s"><use href="#k-estrella" x="1880" y="90" width="22" height="22"/></g>
  <g class="a-twinkle" style="animation-delay:-1.7s"><use href="#k-estrella" x="1700" y="40" width="18" height="18"/></g>
  <g class="a-twinkle" style="animation-delay:-2.6s"><use href="#k-destello" x="560" y="420" width="22" height="22"/></g>
  <g class="a-twinkle" style="animation-delay:-.9s"><use href="#k-destello" x="1010" y="250" width="26" height="26"/></g>
  <g class="a-twinkle" style="animation-delay:-2.3s"><use href="#k-destello" x="1940" y="300" width="22" height="22"/></g>
  <g class="a-twinkle" style="animation-delay:-1.4s"><use href="#k-destello" x="150" y="440" width="20" height="20"/></g>
  <g class="a-twinkle" style="animation-delay:-.3s"><use href="#k-destello" x="1280" y="120" width="20" height="20"/></g>
</g>
<g class="a-float"><use href="#k-luna" x="790" y="70" width="130" height="130"/></g>
<g class="a-drift" style="animation-delay:-9s"><use href="#k-nube-noche" x="60" y="420" width="300" height="140" opacity=".55"/></g>

<!-- 2. Colinas lejanas -->
<g filter="url(#k-gouache-lite)">
  <path d="M-30 640 C120 590 260 600 400 620 C560 642 680 580 840 576 C1000 572 1120 620 1280 610 C1440 600 1560 560 1720 566 C1860 572 1960 600 2030 610 L2030 1030 L-30 1030Z" fill="url(#s11b-hill-far)"/>
  <path d="M-30 720 C160 680 320 700 520 708 C740 716 900 676 1100 680 C1320 684 1500 720 1700 712 C1860 706 1960 690 2030 694 L2030 1030 L-30 1030Z" fill="url(#s11b-field)"/>
</g>

<!-- 3. Sendero de miel: el farolito crece por etapas (x1 -> x1,9 -> x3,6) hasta ser la Abeja Grande -->
<path d="M720 640 C800 600 820 540 900 520 C990 498 1020 450 1090 420 C1170 386 1220 360 1300 330"
      fill="none" stroke="#ffd572" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 18" opacity=".85" class="a-glow"/>
<g class="a-stage" style="animation-delay:0s">
  <circle cx="790" cy="596" r="40" fill="url(#s11b-honey)" opacity=".7"/>
  <use href="#k-chispa-viva" x="772" y="578" width="36" height="36"/>
</g>
<g class="a-stage" style="animation-delay:.6s">
  <circle cx="935" cy="505" r="85" fill="url(#s11b-honey)" opacity=".85"/>
  <use href="#k-chispa-viva" x="900" y="470" width="70" height="70"/>
</g>
<g class="a-stage" style="animation-delay:1.2s">
  <circle cx="1120" cy="400" r="150" fill="url(#s11b-honey)"/>
  <use href="#k-chispa-halo" x="1045" y="325" width="150" height="150"/>
  <use href="#k-chispa-viva" x="1055" y="335" width="130" height="130"/>
</g>

<!-- La Abeja Grande, ya transformada -->
<g class="a-stage" style="animation-delay:1.8s">
  <circle cx="1590" cy="280" r="330" fill="url(#s11b-honey)" opacity=".8"/>
</g>
<g class="a-bob">
  <g transform="translate(1320 70)">
    <g class="a-flap"><use href="#k-abeja-ala-atras" x="0" y="0" width="560" height="455"/></g>
    <g class="a-flap" style="animation-delay:-.1s"><use href="#k-abeja-ala-frente" x="0" y="0" width="560" height="455"/></g>
    <g filter="url(#k-fig)"><use href="#k-abeja-cuerpo" x="0" y="0" width="560" height="455"/></g>
  </g>
</g>
<g class="a-twinkle" style="animation-delay:-.4s"><use href="#k-destello" x="1290" y="140" width="40" height="40"/></g>
<g class="a-twinkle" style="animation-delay:-1.1s"><use href="#k-destello" x="1860" y="210" width="34" height="34"/></g>
<g class="a-twinkle" style="animation-delay:-1.9s"><use href="#k-destello" x="1420" y="560" width="30" height="30"/></g>

<!-- 4. Girasoles de la noche, de espaldas mirando la luz -->
<g filter="url(#k-gouache-lite)" opacity=".9">
  <use href="#k-girasol-back" x="40" y="610" width="110" height="110"/>
  <use href="#k-girasol-back" x="250" y="630" width="100" height="100"/>
  <use href="#k-girasol-34" x="1000" y="640" width="96" height="96"/>
  <use href="#k-girasol-34" x="1190" y="650" width="90" height="90"/>
  <use href="#k-girasol-34" x="1290" y="662" width="80" height="80"/>
  <use href="#k-girasol-34" x="1980" y="620" width="96" height="96"/>
</g>

<!-- 5. Ellos dos, de espaldas, entre los girasoles (cuerpo entero, a la escala del resto del libro) -->
<g filter="url(#k-fig)">
  <ellipse cx="662" cy="928" rx="160" ry="17" fill="#0d1612" opacity=".45"/>
  <use href="#k-ale-back-full" x="502" y="505" width="164" height="423"/>
  <use href="#k-mar-back-full" x="625" y="513" width="160" height="415"/>
</g>

<!-- Primer plano: girasoles grandes y pasto -->
<g filter="url(#k-gouache-lite)">
  <use href="#k-girasol-planta" x="-40" y="560" width="160" height="480"/>
  <use href="#k-girasol-planta" x="250" y="620" width="140" height="420"/>
  <use href="#k-girasol-planta" x="960" y="660" width="130" height="390"/>
  <use href="#k-pasto" x="120" y="930" width="180" height="90"/>
  <use href="#k-pasto" x="860" y="940" width="160" height="80"/>
  <use href="#k-pasto" x="1220" y="944" width="170" height="80"/>
</g>
<g class="a-float" style="animation-delay:-1s"><use href="#k-luciernaga" x="410" y="760" width="30" height="30"/></g>
<g class="a-float" style="animation-delay:-2.4s"><use href="#k-luciernaga" x="1120" y="780" width="26" height="26"/></g>
<g class="a-float" style="animation-delay:-.4s"><use href="#k-luciernaga" x="1300" y="560" width="24" height="24"/></g>
</svg>`;
