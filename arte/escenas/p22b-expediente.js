// arte/escenas/p22b-expediente.js — Doble "Expediente final · Las comas de oro"
// Escritorio de detective a la luz de una lámpara: a la izquierda, el tablero de corcho con una pista
// de cada caso unida por hilo rojo; a la derecha, la ficha del expediente (el texto la ocupa).
// Zonas: L [60,50,620,330] sobre la pared · R [1100,90,1910,920] sobre la ficha de papel.
(window.ESCENAS = window.ESCENAS || {})['p22b-expediente'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s22b-wall" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2a2140"/>
    <stop offset=".6" stop-color="#3a2b4a"/>
    <stop offset="1" stop-color="#4a3346"/>
  </linearGradient>
  <radialGradient id="s22b-lamp" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffe7a6" stop-opacity=".85"/>
    <stop offset=".45" stop-color="#f5b841" stop-opacity=".32"/>
    <stop offset="1" stop-color="#f5b841" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s22b-desk" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#8c5a3c"/>
    <stop offset="1" stop-color="#5e3a26"/>
  </linearGradient>
  <linearGradient id="s22b-cork" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#d9a86c"/>
    <stop offset="1" stop-color="#c08a52"/>
  </linearGradient>
  <linearGradient id="s22b-paper" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffaf0"/>
    <stop offset="1" stop-color="#f6ead0"/>
  </linearGradient>
</defs>

<!-- Pared y luz de lámpara -->
<g filter="url(#k-gouache)">
  <rect x="-30" y="-30" width="2060" height="1060" fill="url(#s22b-wall)"/>
  <circle cx="820" cy="360" r="620" fill="url(#s22b-lamp)" opacity=".75"/>
</g>

<g transform="translate(75 135) scale(.85)">
<!-- Tablero de corcho -->
<g filter="url(#k-gouache-lite)">
  <rect x="70" y="360" width="880" height="470" rx="14" fill="#6b4329"/>
  <rect x="90" y="380" width="840" height="430" rx="8" fill="url(#s22b-cork)"/>
</g>

<!-- Hilo rojo entre las pistas -->
<path d="M190 470 L360 560 L520 455 L690 545 L840 450 M190 470 L230 690 L420 735 L600 680 L790 730 L840 450"
      fill="none" stroke="#c0392b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>

<!-- Pistas clavadas (una por etapa de la historia) -->
<g filter="url(#k-fig)">
  <g transform="translate(140 420) rotate(-4)"><rect width="100" height="100" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><use href="#k-farolito" x="26" y="12" width="48" height="66"/></g>
  <g transform="translate(305 505) rotate(3)"><rect width="110" height="100" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><use href="#k-murcielago" x="12" y="20" width="86" height="56"/></g>
  <g transform="translate(468 402) rotate(-2)"><rect width="104" height="100" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><use href="#k-calabaza" x="16" y="20" width="72" height="63"/></g>
  <g transform="translate(638 492) rotate(4)"><rect width="104" height="104" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><use href="#k-girasol-front" x="14" y="14" width="76" height="76"/></g>
  <g transform="translate(790 398) rotate(-5)"><rect width="100" height="104" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><use href="#k-cactus" x="26" y="12" width="52" height="78"/></g>
  <g transform="translate(180 640) rotate(3)"><rect width="104" height="100" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><circle cx="52" cy="50" r="40" fill="#2b2557"/><use href="#k-luna" x="17" y="15" width="70" height="70"/></g>
  <g transform="translate(370 690) rotate(-3)"><rect width="104" height="100" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><circle cx="53" cy="49" r="38" fill="#2b2557"/><use href="#k-estrella" x="22" y="18" width="62" height="62"/></g>
  <g transform="translate(548 632) rotate(2)"><rect width="104" height="100" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><use href="#k-ola" x="8" y="30" width="88" height="36"/></g>
  <g transform="translate(738 684) rotate(-4)"><rect width="104" height="100" rx="4" fill="#fffaf0" stroke="#8c6a4a" stroke-width="2"/><use href="#k-caracola" x="16" y="18" width="72" height="63"/></g>
  <!-- chinchetas doradas -->
  <g fill="#f5b841" stroke="#8a5507" stroke-width="1.6">
    <circle cx="190" cy="426" r="7"/><circle cx="360" cy="511" r="7"/><circle cx="520" cy="408" r="7"/><circle cx="690" cy="498" r="7"/><circle cx="840" cy="404" r="7"/>
    <circle cx="232" cy="646" r="7"/><circle cx="422" cy="696" r="7"/><circle cx="600" cy="638" r="7"/><circle cx="790" cy="690" r="7"/>
  </g>
</g>

</g>
<!-- Escritorio -->
<g filter="url(#k-gouache-lite)">
  <rect x="-30" y="860" width="2060" height="200" fill="url(#s22b-desk)"/>
  <rect x="-30" y="852" width="2060" height="14" fill="#a8744e"/>
</g>

<!-- la abejita con su lupa sobre el escritorio (detalle visual; no se nombra en el texto) -->
<g class="a-bob">
  <circle cx="420" cy="905" r="80" fill="url(#s22b-lamp)"/>
  <use href="#k-chispa-viva" x="360" y="840" width="120" height="120"/>
  <g transform="translate(470 880) rotate(-30)">
    <circle cx="0" cy="0" r="26" fill="#d8f1f5" fill-opacity=".45" stroke="#8a5507" stroke-width="6"/>
    <rect x="-5" y="24" width="10" height="44" rx="4" fill="#5b3a2a"/>
  </g>
</g>
<!-- Comas doradas sueltas sobre la mesa -->
<g fill="#f5b841" stroke="#a8690a" stroke-width="1.4">
  <g class="a-twinkle"><circle cx="650" cy="912" r="10"/><path d="M659 915 q1 13 -12 22 q5 -8 3 -16 z"/></g>
  <g class="a-twinkle" style="animation-delay:-1s"><circle cx="730" cy="928" r="10"/><path d="M739 931 q1 13 -12 22 q5 -8 3 -16 z"/></g>
  <g class="a-twinkle" style="animation-delay:-2s"><circle cx="810" cy="910" r="10"/><path d="M819 913 q1 13 -12 22 q5 -8 3 -16 z"/></g>
</g>

<!-- La ficha del expediente (papel) en la página derecha -->
<g filter="url(#k-gouache-lite)">
  <rect x="1078" y="66" width="860" height="878" rx="10" fill="#000" opacity=".22" transform="translate(10 12)"/>
  <rect x="1078" y="66" width="860" height="878" rx="10" fill="url(#s22b-paper)" stroke="#c9a46a" stroke-width="3"/>
  <rect x="1104" y="92" width="808" height="826" rx="6" fill="none" stroke="#e3c98f" stroke-width="2" stroke-dasharray="10 8"/>
</g>
<!-- cinta adhesiva que sujeta la ficha (como la nota de la pág. 24) -->
<g transform="rotate(-5 1508 70)"><rect x="1438" y="46" width="140" height="48" rx="3" fill="#f4e6bd" opacity=".88"/><path d="M1438 46 l-6 8 6 8 -6 8 6 8 -6 8 6 8 M1578 46 l6 8 -6 8 6 8 -6 8 6 8 -6 8" fill="none" stroke="#e6d3a0" stroke-width="2"/></g>
</svg>`;
