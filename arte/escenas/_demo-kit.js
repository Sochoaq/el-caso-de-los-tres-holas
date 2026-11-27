// Escena de DEMOSTRACIÓN del kit (no forma parte del libro). Plantilla de composición para ilustradores.
// Ver: arte/ver.html?e=_demo-kit&zonas=1   (usa las zonas de p11-12 como ejemplo)
(window.ESCENAS = window.ESCENAS || {})['_demo-kit'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
  <!-- 1. FONDO LEJANO: cielo + sol + colinas (un solo grupo con k-gouache) -->
  <g filter="url(#k-gouache)">
    <rect x="-30" y="-30" width="2060" height="1060" fill="url(#k-sky-day)"/>
    <circle cx="260" cy="170" r="260" fill="url(#k-sun-halo)"/>
    <path d="M0 610 C260 540 520 560 760 590 C1000 620 1240 530 1500 545 C1720 558 1880 590 2000 580 L2000 1000 L0 1000Z" fill="url(#k-grass-far)"/>
  </g>
  <!-- nubes (sin contorno), con deriva -->
  <g class="a-drift"><use href="#k-nube-3" x="1250" y="60" width="420" height="200"/></g>
  <g class="a-drift" style="animation-delay:-14s"><use href="#k-nube-2" x="700" y="150" width="260" height="120" opacity=".9"/></g>
  <!-- pinos lejanos (sin contorno, desenfoque atmosférico en UN grupo) -->
  <g filter="url(#k-soft)" opacity=".9">
    <use href="#k-pino-lejano" x="20" y="400" width="120" height="216"/>
    <use href="#k-pino-lejano" x="110" y="370" width="140" height="252"/>
    <use href="#k-pino-lejano" x="230" y="420" width="110" height="198"/>
    <use href="#k-pino-lejano" x="1580" y="380" width="140" height="252"/>
    <use href="#k-pino-lejano" x="1700" y="350" width="160" height="288"/>
    <use href="#k-pino-lejano" x="1850" y="400" width="130" height="234"/>
  </g>
  <!-- 2. PLANO MEDIO: campo de girasoles (mirando a la pareja) -->
  <g filter="url(#k-gouache-lite)">
    <path d="M0 700 C300 650 700 660 1000 680 C1300 700 1700 650 2000 670 L2000 1000 L0 1000Z" fill="#c9b23a"/>
    <use href="#k-girasol-planta" x="700" y="520" width="80" height="240"/>
    <use href="#k-girasol-planta" x="820" y="540" width="70" height="210"/>
    <use href="#k-girasol-planta" x="1480" y="520" width="80" height="240"/>
    <use href="#k-girasol-planta" x="1560" y="540" width="74" height="222"/>
  </g>
  <!-- La Abeja Grande, tímida, asomándose detrás de los girasoles -->
  <g class="a-float"><use href="#k-abeja-front" x="1600" y="420" width="260" height="260"/></g>
  <g>
    <use href="#k-girasol-planta" x="1640" y="560" width="100" height="300"/>
    <use href="#k-girasol-planta" x="1760" y="580" width="96" height="290"/>
    <use href="#k-girasol-planta" x="1540" y="600" width="96" height="290"/>
  </g>
  <!-- 3. PERSONAJES: cuerpo + cabeza (cabeza.y = cuerpo.y − 172·escala) -->
  <g transform="translate(1080 400) scale(.8)" filter="url(#k-fig)">
    <use href="#k-ale-body-stand" x="0" y="172" width="240" height="440"/>
    <use href="#k-ale-head-34-tierno" x="0" y="0" width="240" height="280"/>
  </g>
  <g transform="translate(1250 410) scale(.78)" filter="url(#k-fig)">
    <use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>
    <use href="#k-mar-body-stand" x="0" y="172" width="240" height="440"/>
    <use href="#k-mar-head-34i-sonrisa" x="0" y="0" width="240" height="280"/>
  </g>
  <g class="a-float"><use href="#k-chispa-viva" x="1215" y="330" width="80" height="80"/></g>
  <!-- 4. PRIMER PLANO: girasoles grandes recortados -->
  <use href="#k-girasol-planta" x="40" y="560" width="190" height="570"/>
  <use href="#k-girasol-planta" x="1840" y="600" width="170" height="510"/>
  <use href="#k-flor-lila" x="420" y="880" width="50" height="100"/>
  <use href="#k-flor-blanca" x="480" y="900" width="44" height="88"/>
  <use href="#k-flor-lila" x="560" y="890" width="46" height="92"/>
  <!-- 5. PAPEL: un único rect encima de todo -->
  <rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
