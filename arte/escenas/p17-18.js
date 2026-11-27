// Escena p17-18 — Un hogar juntos y el sillón imposible (Vista #10)
(window.ESCENAS = window.ESCENAS || {})['p17-18'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s1718-skyL" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fdf1d6"/>
    <stop offset=".48" stop-color="#fbe2b6"/>
    <stop offset=".78" stop-color="#f6cf98"/>
    <stop offset="1" stop-color="#eebd82"/>
  </linearGradient>
  <linearGradient id="s1718-wall" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#fbeedb"/>
    <stop offset=".55" stop-color="#f3dec3"/>
    <stop offset="1" stop-color="#dfc09a"/>
  </linearGradient>
  <radialGradient id="s1718-inside" cx=".5" cy=".52" r=".62">
    <stop offset="0" stop-color="#fff4cc"/>
    <stop offset=".55" stop-color="#fad588"/>
    <stop offset="1" stop-color="#e2a452"/>
  </radialGradient>
  <linearGradient id="s1718-roof" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fbd75a"/>
    <stop offset="1" stop-color="#e9a72e"/>
  </linearGradient>
  <linearGradient id="s1718-seed" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#5a4a42"/>
    <stop offset=".45" stop-color="#3f322d"/>
    <stop offset="1" stop-color="#2c2320"/>
  </linearGradient>
  <linearGradient id="s1718-wallR" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fdf0da"/>
    <stop offset=".48" stop-color="#f5e1c2"/>
    <stop offset="1" stop-color="#edd0a8"/>
  </linearGradient>
  <linearGradient id="s1718-beam" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fff7dc" stop-opacity=".78"/>
    <stop offset=".55" stop-color="#fff4cf" stop-opacity=".34"/>
    <stop offset="1" stop-color="#fff4cf" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="s1718-sofa" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#72d6d4"/>
    <stop offset=".45" stop-color="#38a6a8"/>
    <stop offset="1" stop-color="#237e84"/>
  </linearGradient>
  <linearGradient id="s1718-sofa-seat" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#86e0dd"/>
    <stop offset=".55" stop-color="#4dbdbe"/>
    <stop offset="1" stop-color="#2d9094"/>
  </linearGradient>
  <linearGradient id="s1718-wood" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#b47e54"/>
    <stop offset="1" stop-color="#8c5a3c"/>
  </linearGradient>
  <pattern id="s1718-stars" width="32" height="32" patternUnits="userSpaceOnUse">
    <rect width="32" height="32" fill="#9a96a3"/>
    <path d="M8 6 l1.5 3.2 3.4.4 -2.5 2.2 .7 3.4 -3.1 -1.8 -3.1 1.8 .7 -3.4 -2.5 -2.2 3.4 -.4Z" fill="#fffdf8" opacity=".92"/>
    <circle cx="24" cy="22" r="1.7" fill="#fffdf8" opacity=".88"/>
  </pattern>
  <clipPath id="s1718-winclip"><circle cx="526" cy="638" r="95"/></clipPath>
  <clipPath id="s1718-doorclip"><path d="M638 834 L638 632 C638 576 684 548 738 548 C792 548 838 576 838 632 L838 834Z"/></clipPath>
</defs>

<!-- ==================== PÁGINA IZQUIERDA (p17: Casa semilla de girasol) ==================== -->
<g filter="url(#k-gouache)">
  <rect x="-30" y="-30" width="1035" height="1060" fill="url(#s1718-skyL)"/>
  <circle cx="210" cy="520" r="420" fill="url(#k-sun-halo)" opacity=".9"/>
  <circle cx="210" cy="560" r="150" fill="url(#k-sun)" opacity=".8"/>
  <circle cx="210" cy="575" r="62" fill="#fff6d8"/>
  <path d="M-30 640 C120 600 260 596 400 618 C560 642 700 600 860 606 C930 609 980 616 1005 620 L1005 1030 L-30 1030Z" fill="#d9c98f"/>
  <path d="M-30 690 C150 660 300 672 460 690 C640 710 800 676 1005 690 L1005 1030 L-30 1030Z" fill="#b9c77a"/>
</g>

<!-- Árboles y prado lejano -->
<g filter="url(#k-soft)" opacity=".85">
  <g transform="translate(60 640) scale(1)"><rect x="-5" y="-10" width="10" height="40" fill="#8a7a62"/><circle cx="0" cy="-40" r="34" fill="#9fb57a"/><circle cx="-22" cy="-22" r="24" fill="#9fb57a"/><circle cx="22" cy="-20" r="26" fill="#9fb57a"/></g>
  <g transform="translate(110 650) scale(0.8)"><rect x="-5" y="-10" width="10" height="40" fill="#8a7a62"/><circle cx="0" cy="-40" r="34" fill="#aebf85"/><circle cx="-22" cy="-22" r="24" fill="#aebf85"/><circle cx="22" cy="-20" r="26" fill="#aebf85"/></g>
  <g transform="translate(905 628) scale(1.1)"><rect x="-5" y="-10" width="10" height="40" fill="#8a7a62"/><circle cx="0" cy="-40" r="34" fill="#9fb57a"/><circle cx="-22" cy="-22" r="24" fill="#9fb57a"/><circle cx="22" cy="-20" r="26" fill="#9fb57a"/></g>
  <g transform="translate(960 640) scale(0.8)"><rect x="-5" y="-10" width="10" height="40" fill="#8a7a62"/><circle cx="0" cy="-40" r="34" fill="#aebf85"/><circle cx="-22" cy="-22" r="24" fill="#aebf85"/><circle cx="22" cy="-20" r="26" fill="#aebf85"/></g>
  <circle cx="57" cy="693" r="4.4" fill="#f2c13a"/><circle cx="126" cy="685" r="4.7" fill="#e3a92d"/><circle cx="199" cy="692" r="2.9" fill="#f2c13a"/><circle cx="270" cy="665" r="3.4" fill="#e3a92d"/><circle cx="379" cy="684" r="4.3" fill="#f2c13a"/><circle cx="461" cy="718" r="3.5" fill="#f2c13a"/><circle cx="548" cy="723" r="3.6" fill="#f2c13a"/><circle cx="636" cy="695" r="2.1" fill="#e3a92d"/><circle cx="754" cy="701" r="4.5" fill="#e3a92d"/><circle cx="856" cy="699" r="4.3" fill="#f2c13a"/><circle cx="941" cy="691" r="4.3" fill="#f2c13a"/>
  <circle cx="85" cy="678" r="2.7" fill="#f2c13a"/><circle cx="154" cy="654" r="3.7" fill="#f2c13a"/><circle cx="213" cy="656" r="3.9" fill="#f2c13a"/><circle cx="302" cy="667" r="2.9" fill="#f2c13a"/><circle cx="427" cy="678" r="3.9" fill="#f2c13a"/><circle cx="495" cy="700" r="4.9" fill="#f2c13a"/><circle cx="612" cy="670" r="3.8" fill="#f2c13a"/><circle cx="716" cy="687" r="2.5" fill="#e3a92d"/><circle cx="794" cy="672" r="4.9" fill="#f2c13a"/><circle cx="897" cy="709" r="4.9" fill="#f2c13a"/><circle cx="977" cy="696" r="2.7" fill="#e3a92d"/>
</g>

<!-- Nubes calmas fuera de filtro -->
<g class="a-drift"><use href="#k-nube-atardecer" x="340" y="128" width="290" height="154" opacity=".52"/></g>
<g class="a-drift" style="animation-delay:-18s"><use href="#k-nube-1" x="710" y="62" width="215" height="114" opacity=".48"/></g>

<!-- Prado primer plano -->
<g filter="url(#k-gouache-lite)">
  <path d="M-30 840 C150 800 330 810 470 840 C620 870 820 850 1005 838 L1005 1030 L-30 1030Z" fill="#8fbf5f"/>
  <path d="M-30 900 C200 880 420 900 600 920 C780 940 900 925 1005 915 L1005 1030 L-30 1030Z" fill="#7bb661"/>
  <ellipse cx="740" cy="884" rx="220" ry="34" fill="#ffe39a" opacity=".55" filter="url(#k-blur8)"/>
</g>

<!-- Piedras del caminito -->
<g filter="url(#k-fig)">
  <ellipse cx="758" cy="902" rx="40" ry="14" fill="#e9dcc4" stroke="#5b3a2a" stroke-width="2.4"/><ellipse cx="752" cy="899" rx="24" ry="6" fill="#f8efdd"/>
  <ellipse cx="696" cy="936" rx="44" ry="15.5" fill="#e9dcc4" stroke="#5b3a2a" stroke-width="2.4"/><ellipse cx="690" cy="933" rx="26" ry="7" fill="#f8efdd"/>
  <ellipse cx="608" cy="962" rx="48" ry="17" fill="#e9dcc4" stroke="#5b3a2a" stroke-width="2.4"/><ellipse cx="602" cy="959" rx="28" ry="7.5" fill="#f8efdd"/>
  <ellipse cx="500" cy="986" rx="52" ry="18.5" fill="#e9dcc4" stroke="#5b3a2a" stroke-width="2.4"/><ellipse cx="494" cy="983" rx="31" ry="8" fill="#f8efdd"/>
</g>

<!-- Casita de semilla de girasol -->
<g filter="url(#k-fig)">
  <!-- Tallo y hojas laterales -->
  <path d="M402 880 C354 820 334 720 346 620 C354 560 346 500 334 455" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M402 880 C354 820 334 720 346 620 C354 560 346 500 334 455" fill="none" stroke="#5f9a3e" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M396 870 C354 812 340 720 350 622" fill="none" stroke="#86c25a" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  <g transform="translate(346 700) rotate(-62)"><use href="#k-hoja-girasol" x="-60" y="-146" width="120" height="150"/></g>
  <g transform="translate(350 600) rotate(55)"><use href="#k-hoja-girasol" x="-50" y="-125" width="100" height="125"/></g>
  <g transform="translate(366 790) rotate(70)"><use href="#k-hoja-girasol" x="-45" y="-112" width="90" height="112"/></g>

  <!-- Cuerpo/fachada de la casita -->
  <path d="M406 832 L408 566 C408 530 432 508 466 506 L844 506 C878 508 900 530 900 566 L902 832Z" fill="url(#s1718-wall)" stroke="#5b3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M407 760 L901 760 L902 832 L406 832Z" fill="url(#s1718-wood)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M438 764 v64 M474 764 v64 M510 764 v64 M546 764 v64 M582 764 v64 M618 764 v64 M654 764 v64 M690 764 v64 M726 764 v64 M762 764 v64 M798 764 v64 M834 764 v64 M870 764 v64" fill="none" stroke="#6f4630" stroke-width="2" stroke-linecap="round"/>
  <path d="M408 566 C408 530 432 508 466 506 L844 506 C878 508 900 530 900 566 L900 598 C770 584 540 584 408 598Z" fill="#b9875a" opacity=".32" filter="url(#k-blur4)"/>
  <path d="M428 620 q6 -3 12 0 M872 696 q6 -3 12 0 M636 552 q6 -3 12 0 M856 582 q5 -3 10 0" fill="none" stroke="#d4b48a" stroke-width="2" stroke-linecap="round"/>

  <!-- Interior visible en la ventana redonda (tablero "Felices mesesitos" + post-its + tira de 3 fotos) -->
  <g clip-path="url(#s1718-winclip)">
    <rect x="428" y="540" width="200" height="200" fill="url(#s1718-inside)"/>
    <!-- Lámpara cálida arriba -->
    <circle cx="546" cy="564" r="46" fill="url(#k-lamp)" opacity=".92"/>
    <path d="M546 540 L546 558" fill="none" stroke="#6b4a32" stroke-width="2" stroke-linecap="round"/>
    <path d="M536 558 h20 l-4 9 h-12z" fill="#f5b841" stroke="#5b3a2a" stroke-width="1.6" stroke-linejoin="round"/>

    <!-- Tablero blanco "Felices mesesitos" con flores dibujadas y post-its amarillos -->
    <g transform="rotate(-2.5 496 618)">
      <rect x="450" y="582" width="94" height="68" rx="4" fill="#fffdf8" stroke="#8a5f3b" stroke-width="2.6"/>
      <!-- Texto mudo de marcador rosado/azul -->
      <path d="M460 596 q9 -5 18 0 q8 4 16 -1 q7 -3 12 1" fill="none" stroke="#e47a97" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M464 607 q11 -3 22 0 q8 3 16 0" fill="none" stroke="#6fa8dc" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Florecitas dibujadas en el tablero -->
      <circle cx="468" cy="625" r="5" fill="#f08aa5"/><circle cx="468" cy="625" r="1.9" fill="#f7d25a"/><path d="M468 630 v8" stroke="#6aa04a" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="486" cy="628" r="4.6" fill="#f3c03a"/><circle cx="486" cy="628" r="1.8" fill="#6b4226"/><path d="M486 632.5 v7" stroke="#6aa04a" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="505" cy="623" r="4.8" fill="#b493e0"/><circle cx="505" cy="623" r="1.8" fill="#f7d25a"/><path d="M505 628 v8" stroke="#6aa04a" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="525" cy="627" r="4.6" fill="#f08aa5"/><circle cx="525" cy="627" r="1.8" fill="#f7d25a"/><path d="M525 631.5 v7" stroke="#6aa04a" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Post-its amarillos pegados abajo del tablero -->
      <rect x="456" y="644" width="14" height="14" rx="1" fill="#fae262" stroke="#c9a93a" stroke-width="1.2" transform="rotate(-6 463 651)"/>
      <rect x="473" y="646" width="14" height="14" rx="1" fill="#f9e97e" stroke="#c9a93a" stroke-width="1.2" transform="rotate(5 480 653)"/>
      <rect x="490" y="644" width="14" height="14" rx="1" fill="#fae262" stroke="#c9a93a" stroke-width="1.2" transform="rotate(-4 497 651)"/>
      <rect x="507" y="646" width="14" height="14" rx="1" fill="#f9e97e" stroke="#c9a93a" stroke-width="1.2" transform="rotate(7 514 653)"/>
      <rect x="524" y="644" width="14" height="14" rx="1" fill="#fae262" stroke="#c9a93a" stroke-width="1.2" transform="rotate(-5 531 651)"/>
    </g>

    <!-- Espejo ovalado + tira vertical de 3 fotos en la esquina -->
    <ellipse cx="585" cy="614" rx="25" ry="38" fill="#d3ebf2" stroke="#b78a4a" stroke-width="4.5"/>
    <path d="M571 592 q9 -11 20 -8 M569 606 l14 -14" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>
    <g transform="rotate(10 605 592)">
      <rect x="596" y="568" width="19" height="52" rx="1.5" fill="#fdfbf5" stroke="#8a745c" stroke-width="1.4"/>
      <rect x="599" y="571.5" width="13" height="13" fill="#e6c4a4"/>
      <rect x="599" y="587.5" width="13" height="13" fill="#f0d5b8"/>
      <rect x="599" y="603.5" width="13" height="13" fill="#dfba9d"/>
      <!-- Mini siluetas de la pareja en las 3 fotos -->
      <circle cx="603" cy="576" r="2.3" fill="#2a2124"/><circle cx="608" cy="577" r="2.3" fill="#131015"/>
      <circle cx="603.5" cy="592" r="2.3" fill="#2a2124"/><circle cx="608" cy="593" r="2.3" fill="#131015"/>
      <circle cx="603" cy="608" r="2.3" fill="#2a2124"/><circle cx="608" cy="609" r="2.3" fill="#131015"/>
    </g>

    <!-- Malla suave de panal en el borde de la ventana (deja ver claro el tablero y fotos) -->
    <circle cx="526" cy="638" r="95" fill="#fff7de" opacity=".12"/>
    <g opacity=".45" fill="none" stroke="#b87e3b" stroke-width="2.2">
      <path d="M446 575 l14 -24 h28 l14 24 l-14 24 h-28 z M488 551 l14 -24 h28 l14 24 l-14 24 h-28 z M530 575 l14 -24 h28 l14 24 l-14 24 h-28 z M572 551 l14 -24 h28 l14 24 l-14 24 h-28 z M446 623 l14 -24 h28 l14 24 l-14 24 h-28 z M572 623 l14 -24 h28 l14 24 l-14 24 h-28 z M446 671 l14 -24 h28 l14 24 l-14 24 h-28 z M488 695 l14 -24 h28 l14 24 l-14 24 h-28 z M530 671 l14 -24 h28 l14 24 l-14 24 h-28 z M572 671 l14 -24 h28 l14 24 l-14 24 h-28 z"/>
    </g>
    <path d="M460 598 L512 554" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".24"/>
  </g>

  <!-- Marco redondo de la ventana -->
  <circle cx="526" cy="638" r="93" fill="none" stroke="#a8743f" stroke-width="9"/>
  <circle cx="526" cy="638" r="98" fill="none" stroke="#5b3a2a" stroke-width="3.2"/>
  <circle cx="526" cy="638" r="88" fill="none" stroke="#5b3a2a" stroke-width="2.2"/>

  <!-- Repisa de la ventana + los 2 gatitos de cerámica guiñando el ojo -->
  <path d="M424 728 L628 728 L622 745 L430 745Z" fill="#b07a52" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Gatito 1: todo negro guiñando -->
  <g transform="translate(486 728)">
    <path d="M-14 0 C-17 -14 -15 -26 -10 -30 L-12 -42 L-4 -34 C-1 -35 3 -35 6 -34 L13 -42 L12 -30 C16 -26 18 -14 15 0Z" fill="#26201f" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M15 -4 C24 -6 26 -16 20 -20" fill="none" stroke="#26201f" stroke-width="5" stroke-linecap="round"/>
    <path d="M-9 -26 q2 -6 5 -2" stroke="#fff" stroke-width="2" fill="none" opacity=".75"/>
    <path d="M-8 -23 q3 2.6 6 0" fill="none" stroke="#f6e9cf" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="5" cy="-24" r="2.2" fill="#f4d35e"/>
    <path d="M-1.5 -20 l1.5 1.5 l1.5 -1.5" stroke="#f1a7b5" stroke-width="1.4" fill="none"/>
  </g>
  <!-- Gatito 2: negro con manchitas crema guiñando -->
  <g transform="translate(522 728)">
    <path d="M-14 0 C-17 -14 -15 -26 -10 -30 L-12 -42 L-4 -34 C-1 -35 3 -35 6 -34 L13 -42 L12 -30 C16 -26 18 -14 15 0Z" fill="#26201f" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M15 -4 C24 -6 26 -16 20 -20" fill="none" stroke="#26201f" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="-6" cy="-10" rx="5.5" ry="4.5" fill="#f3e1c0"/>
    <ellipse cx="7" cy="-25" rx="4.2" ry="3.2" fill="#f3e1c0"/>
    <ellipse cx="6" cy="-6" rx="4.2" ry="5" fill="#f3e1c0"/>
    <path d="M-9 -26 q2 -6 5 -2" stroke="#fff" stroke-width="2" fill="none" opacity=".75"/>
    <circle cx="-5" cy="-24" r="2.2" fill="#f4d35e"/>
    <path d="M2.5 -23 q3 2.6 6 0" fill="none" stroke="#f6e9cf" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M-1.5 -20 l1.5 1.5 l1.5 -1.5" stroke="#f1a7b5" stroke-width="1.4" fill="none"/>
  </g>
  <!-- Macetitas en la repisa -->
  <circle cx="574" cy="722" r="7" fill="#f08aa5" stroke="#5b3a2a" stroke-width="1.6"/>
  <circle cx="590" cy="718" r="6" fill="#fbd25a" stroke="#5b3a2a" stroke-width="1.6"/>
  <circle cx="606" cy="723" r="6.5" fill="#b493e0" stroke="#5b3a2a" stroke-width="1.6"/>

  <!-- Puerta arqueada abierta con luz cálida interior -->
  <g clip-path="url(#s1718-doorclip)">
    <rect x="634" y="544" width="210" height="295" fill="url(#s1718-inside)"/>
    <rect x="634" y="790" width="210" height="50" fill="#c98a4a" opacity=".55"/>
    <path d="M806 588 L838 574 L838 834 L806 822Z" fill="#9a6644" stroke="#5b3a2a" stroke-width="2"/>
    <circle cx="738" cy="640" r="82" fill="url(#k-lamp)" opacity=".85"/>
  </g>
  <path d="M636 834 L636 632 C636 574 682 544 738 544 C794 544 840 574 840 632 L840 834" fill="none" stroke="#5b3a2a" stroke-width="9.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M636 834 L636 632 C636 574 682 544 738 544 C794 544 840 574 840 632 L840 834" fill="none" stroke="#a8743f" stroke-width="4" stroke-linecap="round"/>

  <!-- Farolito miel en la entrada -->
  <circle cx="868" cy="624" r="48" fill="url(#k-lamp)"/>
  <path d="M858 588 h10 M863 588 v14" fill="none" stroke="#5b3a2a" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M852 602 h22 c4 0 6 3 6 7 v18 c0 5 -4 8 -9 8 h-16 c-5 0 -9 -3 -9 -8 v-18 c0 -4 2 -7 6 -7z" fill="#ffd36a" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M852 615 h22 M852 625 h22" fill="none" stroke="#e8a830" stroke-width="1.6" stroke-linecap="round"/>

  <!-- Techo de pétalos de girasol -->
  <path d="M368 530 C372 428 494 350 652 348 C810 350 932 428 936 530 C830 550 474 550 368 530Z" fill="url(#s1718-roof)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
  <g fill="#f7c631" stroke="#c98a1f" stroke-width="2">
    <path d="M540 364 c-14 10 -17 38 0 50 c17 -42 14 -48 0 -50z" transform="rotate(-20 540 370)"/>
    <path d="M578 362 c-14 10 -17 40 0 52 c17 -44 14 -50 0 -52z" transform="rotate(-12 578 368)" fill="#f5b841"/>
    <path d="M616 360 c-14 10 -17 42 0 54 c17 -46 14 -52 0 -54z" transform="rotate(-5 616 366)" fill="#fbd25a"/>
    <path d="M654 360 c-14 10 -17 42 0 54 c17 -46 14 -52 0 -54z" transform="rotate(2 654 366)" fill="#fbd25a"/>
    <path d="M692 360 c-14 10 -17 42 0 54 c17 -46 14 -52 0 -54z" transform="rotate(9 692 366)" fill="#f5b841"/>
    <path d="M730 362 c-14 10 -17 40 0 52 c17 -44 14 -50 0 -52z" transform="rotate(16 730 368)"/>
    <path d="M766 366 c-14 10 -17 38 0 50 c17 -42 14 -48 0 -50z" transform="rotate(22 766 372)" fill="#f5b841"/>

    <path d="M475 404 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(-22 475 410)" fill="#f5b841"/>
    <path d="M512 400 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(-17 512 406)"/>
    <path d="M549 398 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(-12 549 404)" fill="#fbd25a"/>
    <path d="M586 396 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(-7 586 402)" fill="#f5b841"/>
    <path d="M623 396 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(-2 623 402)" fill="#fbd25a"/>
    <path d="M660 396 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(3 660 402)"/>
    <path d="M697 396 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(8 697 402)" fill="#f5b841"/>
    <path d="M734 398 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(13 734 404)" fill="#fbd25a"/>
    <path d="M771 400 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(18 771 406)"/>
    <path d="M808 404 c-14 10 -17 44 0 56 c17 -48 14 -54 0 -56z" transform="rotate(23 808 410)" fill="#f5b841"/>

    <path d="M416 452 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(-22 416 458)" fill="#fbd25a"/>
    <path d="M452 448 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(-18 452 454)" fill="#f5b841"/>
    <path d="M488 446 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(-14 488 452)"/>
    <path d="M524 444 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(-10 524 450)" fill="#fbd25a"/>
    <path d="M560 442 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(-6 560 448)" fill="#f5b841"/>
    <path d="M596 442 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(-2 596 448)"/>
    <path d="M632 442 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(2 632 448)" fill="#fbd25a"/>
    <path d="M668 442 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(6 668 448)" fill="#f5b841"/>
    <path d="M704 442 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(10 704 448)"/>
    <path d="M740 444 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(14 740 450)" fill="#fbd25a"/>
    <path d="M776 446 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(18 776 452)" fill="#f5b841"/>
    <path d="M812 448 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(21 812 454)"/>
    <path d="M848 452 c-14 10 -17 50 0 62 c17 -54 14 -60 0 -62z" transform="rotate(24 848 458)" fill="#fbd25a"/>

    <path d="M388 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(-22 388 500)"/>
    <path d="M424 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(-18 424 500)" fill="#fbd25a"/>
    <path d="M460 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(-14 460 500)" fill="#f5b841"/>
    <path d="M496 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(-10 496 500)"/>
    <path d="M532 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(-6 532 500)" fill="#fbd25a"/>
    <path d="M568 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(-3 568 500)" fill="#f5b841"/>
    <path d="M604 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(0 604 500)"/>
    <path d="M640 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(3 640 500)" fill="#fbd25a"/>
    <path d="M676 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(6 676 500)" fill="#f5b841"/>
    <path d="M712 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(9 712 500)"/>
    <path d="M748 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(12 748 500)" fill="#fbd25a"/>
    <path d="M784 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(15 784 500)" fill="#f5b841"/>
    <path d="M820 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(18 820 500)"/>
    <path d="M856 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(21 856 500)" fill="#fbd25a"/>
    <path d="M892 494 c-14 10 -17 52 0 64 c17 -56 14 -62 0 -64z" transform="rotate(24 892 500)" fill="#f5b841"/>
  </g>
  <path d="M372 530 C474 550 830 550 932 530" fill="none" stroke="#5b3a2a" stroke-width="3.2" stroke-linecap="round"/>

  <!-- Cáscara superior + chimenea -->
  <path d="M560 370 C566 328 610 304 656 306 C704 308 744 334 748 368 L732 360 L716 372 L700 358 L682 372 L664 358 L646 372 L628 358 L610 372 L592 358 L576 372Z" fill="url(#s1718-seed)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M600 328 C590 340 586 354 590 364 M650 310 C646 328 646 348 648 364 M700 316 C708 332 712 348 710 362" fill="none" stroke="#efe3cf" stroke-width="6" stroke-linecap="round" opacity=".9"/>
  <path d="M800 398 L842 398 L842 360 L800 360Z" fill="#c9764a" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M794 352 L848 352 L848 364 L794 364Z" fill="#a85d38" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>

  <!-- Base de semilla de girasol -->
  <path d="M372 818 L392 806 L410 820 L432 804 L456 822 L480 806 L506 822 L532 806 L560 822 L590 806 L620 822 L650 806 L680 822 L710 806 L740 822 L770 806 L800 822 L828 806 L852 820 L878 804 L904 818 L928 810 C924 880 840 914 650 914 C460 914 376 880 372 818Z" fill="url(#s1718-seed)" stroke="#5b3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M430 826 C420 850 430 880 452 896 M520 824 C512 856 516 884 530 904 M610 826 C606 860 608 890 614 910 M700 826 C702 860 700 890 694 910 M790 826 C798 856 794 884 778 902 M870 824 C880 850 872 876 852 892" fill="none" stroke="#efe3cf" stroke-width="9" stroke-linecap="round" opacity=".85"/>
  <path d="M392 840 C460 870 840 870 912 836" fill="none" stroke="#1f1816" stroke-width="3" stroke-linecap="round" opacity=".35"/>

  <!-- Porche de madera amplio + tapete de bienvenida -->
  <path d="M614 834 L860 834 L870 858 L604 858Z" fill="url(#s1718-wood)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M612 847 L862 847" fill="none" stroke="#6f4630" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M674 862 C694 850 780 850 800 862 C780 871 694 871 674 862Z" fill="#d97b43" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M470 912 C462 930 470 944 458 960 M640 916 C644 936 636 950 646 968 M820 906 C832 924 828 940 842 956" fill="none" stroke="#8c6a4a" stroke-width="4" stroke-linecap="round"/>

  <!-- PAREJA DE PIE EN EL PORCHE EN ABRAZO ALEGRE (pies firmemente plantados en y≈846) -->
  <g transform="translate(652 572) scale(0.45)">
    <!-- Melena larga de Mar (DETRÁS de ambos) -->
    <g transform="translate(110 8) scale(0.97)">
      <use href="#k-mar-hair-back" width="240" height="480"/>
    </g>

    <!-- ALEJANDRO (izquierda, pies plantados en el porche) -->
    <g transform="translate(-14 0)">
      <!-- Brazo izquierdo de él (lado interno/derecho) rodeando la espalda/cintura de Mar con reloj plateado -->
      <path d="M168 238 C206 250 248 276 280 306" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round"/>
      <path d="M168 238 C206 250 248 276 280 306" fill="none" stroke="#f3d3b8" stroke-width="20" stroke-linecap="round"/>

      <!-- Piernas (pantalón beige) + tenis blancos plantados en el porche -->
      <path d="M79 368 L161 368 C165 430 168 502 168 574 L126 576 L122.5 430 L117.5 430 L114 576 L72 574 C72 502 75 430 79 368Z" fill="url(#k-pants-ale)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M120 384 L120 420 M96 472 C98 492 97 512 94 532 M146 472 C144 492 145 512 148 532" fill="none" stroke="#a88f68" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M73 569 L115 569 C119 576 121 588 118 597 L69 599 C58 599 56 584 65 575Z" fill="#fbf7ef" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M167 569 L125 569 C121 576 119 588 122 597 L171 599 C182 599 184 584 175 575Z" fill="#fbf7ef" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M62 592 Q90 596 119 591 M178 592 Q150 596 121 591" fill="none" stroke="#c9bfb1" stroke-width="3" stroke-linecap="round"/>

      <!-- Cuello y camiseta gris -->
      <path d="M108 174 L132 174 L133 216 Q120 223 107 216Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M84 210 C96 203 108 202 120 205 C132 202 144 203 156 210 C168 214 178 224 182 238 L190 272 C182 278 170 280 161 278 L158 266 C160 304 160 344 163 382 C140 391 100 391 77 382 C80 344 80 304 82 266 L79 278 C70 280 58 278 50 272 L58 238 C62 224 72 214 84 210Z" fill="#8b8789" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M102 206 Q120 228 138 206 Q120 219 102 206Z" fill="#6c686b" stroke="#5b3a2a" stroke-width="2.2"/>

      <!-- Brazo derecho de él (lado externo/izquierdo) descansando natural con manilla negra -->
      <path d="M68 252 C52 290 50 328 58 362" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round"/>
      <path d="M68 252 C52 290 50 328 58 362" fill="none" stroke="#f3d3b8" stroke-width="20" stroke-linecap="round"/>
      <path d="M46 346 Q57 352 67 346" fill="none" stroke="#1f1a1c" stroke-width="5.5" stroke-linecap="round"/>
      <g transform="translate(58 366) rotate(82)">
        <path d="M-3 -8 C4 -11 15 -12 21 -7 C26 -2 25 7 18 10 C11 12 2 11 -3 8Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M12 -2 L21 -2 M11 3 L19 4.5" fill="none" stroke="#d4a27f" stroke-width="1.5" stroke-linecap="round"/>
      </g>
      <!-- Cabeza feliz mirando a Mar -->
      <g transform="rotate(4 120 192)"><use href="#k-ale-head-34-feliz" width="240" height="280"/></g>
    </g>

    <!-- MAR DE MIEL (derecha, ambos pies con pantuflas plantados en el porche y=598) -->
    <g transform="translate(110 8) scale(0.97)">
      <!-- Piernas con pijama de estrellas + pantuflas rosadas bien plantadas en el piso -->
      <path d="M84 372 L156 372 C160 442 162 512 160 578 L126 580 L121 440 L119 440 L114 580 L80 578 C78 512 80 442 84 372Z" fill="url(#s1718-stars)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M71 574 C71 562 113 560 118 574 C122 588 110 598 94 598 C76 598 69 588 71 574Z" fill="#f4a7b9" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M169 574 C169 562 127 560 122 574 C118 588 130 598 146 598 C164 598 171 588 169 574Z" fill="#f4a7b9" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="94" cy="569" r="7.5" fill="#fff4f6" stroke="#5b3a2a" stroke-width="1.8"/>
      <circle cx="146" cy="569" r="7.5" fill="#fff4f6" stroke="#5b3a2a" stroke-width="1.8"/>

      <!-- Cuello y camiseta roja acogedora -->
      <path d="M110 174 L130 174 L131 216 Q120 223 109 216Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M110.5 175 L129.5 175 L130 196 Q120 203 110 196Z" fill="#c39576" opacity=".85"/>
      <path d="M88 212 C98 206 108 205 120 208 C132 205 142 206 152 212 C164 216 172 226 176 238 L182 268 C174 274 164 275 156 272 L154 264 C156 300 158 340 160 380 C140 389 100 389 80 380 C82 340 84 300 86 264 L84 272 C76 275 66 274 58 268 L64 238 C68 226 76 216 88 212Z" fill="#c8463f" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M104 209 Q120 229 136 209 Q120 221 104 209Z" fill="#9a322d" stroke="#5b3a2a" stroke-width="2.2"/>

      <!-- Mano izquierda de Alejandro asomando en la cintura externa de Mar con su reloj plateado -->
      <path d="M168 308 Q175 316 172 326" fill="none" stroke="#8f949b" stroke-width="5.6" stroke-linecap="round"/>
      <circle cx="172" cy="318" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/>
      <circle cx="172" cy="318" r="3.6" fill="#f2f4f6"/>
      <g transform="translate(160 322) rotate(168)">
        <path d="M-3 -8 C4 -11 15 -12 21 -7 C26 -2 25 7 18 10 C11 12 2 11 -3 8Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M12 -2 L21 -2 M11 3 L19 4.5" fill="none" stroke="#d4a27f" stroke-width="1.5" stroke-linecap="round"/>
      </g>

      <!-- Brazo izquierdo de ella (externo/derecho) sosteniendo tacita tibia (moña negra + anillo flor + uñas vino) -->
      <path d="M168 248 C186 278 190 308 168 320" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round"/>
      <path d="M168 248 C186 278 190 308 168 320" fill="none" stroke="#dfba9d" stroke-width="20" stroke-linecap="round"/>
      <path d="M174 238 L180 268 C170 274 160 272 152 266 L150 242Z" fill="#c8463f" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M138 302 L166 302 L164 334 C164 340 158 344 152 344 C146 344 140 340 140 334Z" fill="#fff3d8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M166 309 C176 309 176 324 165 324" fill="none" stroke="#5b3a2a" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M176 310 Q180 318 175 326" fill="none" stroke="#1f1a1c" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(168 322) rotate(185)">
        <path d="M-3 -8 C4 -11 15 -12 21 -7 C26 -2 25 7 18 10 C11 12 2 11 -3 8Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M12 -2 L21 -2 M11 3 L19 4.5" fill="none" stroke="#a87c60" stroke-width="1.5" stroke-linecap="round"/>
        <ellipse cx="22" cy="-3.5" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="20.5" cy="2.5" rx="1.6" ry="2" fill="#7a1f2e"/>
        <circle cx="14" cy="-1" r="2.6" fill="#f1a7b5" stroke="#b5566b" stroke-width="1"/>
      </g>

      <!-- Brazo derecho de ella (interno/izquierdo) rodeando el pecho/hombro de Alejandro (pulsera morada visible) -->
      <path d="M68 242 C34 248 4 246 -22 242" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round"/>
      <path d="M68 242 C34 248 4 246 -22 242" fill="none" stroke="#dfba9d" stroke-width="20" stroke-linecap="round"/>
      <path d="M62 234 L56 266 C66 272 78 270 86 264 L88 238Z" fill="#c8463f" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-10 232 Q-14 242 -10 251" fill="none" stroke="#5c3590" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M-10 232 Q-14 242 -10 251" fill="none" stroke="#9b72d4" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>
      <g transform="translate(-26 242) rotate(180)">
        <path d="M-3 -8 C4 -11 15 -12 21 -7 C26 -2 25 7 18 10 C11 12 2 11 -3 8Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M3 -9 C3 -18 12 -20 14 -11" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M12 -2 L21 -2 M11 3 L19 4.5" fill="none" stroke="#a87c60" stroke-width="1.5" stroke-linecap="round"/>
        <ellipse cx="22" cy="-3.5" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="20.5" cy="2.5" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="17" cy="7" rx="1.5" ry="1.8" fill="#7a1f2e"/>
      </g>

      <!-- Cabeza de Mar Opción A (34i sonrisa mirando a Alejandro) -->
      <g transform="rotate(-6 120 192)"><use href="#k-mar-head-34i-sonrisa" width="240" height="280"/></g>
    </g>
  </g>

  <!-- Girasol de la izquierda -->
  <g transform="translate(242 340)"><g class="a-sway" style="animation-delay:-1.2s"><use href="#k-girasol-34" x="0" y="0" width="180" height="180"/></g></g>
</g>

<!-- Humo de corazón de la chimenea (FUERA de filtros) -->
<g class="a-float">
  <path d="M822 340 C812 320 836 306 826 284 C818 266 838 252 832 232" fill="none" stroke="#fffaf0" stroke-width="12" stroke-linecap="round" opacity=".7"/>
  <path d="M840 214 c-6 -10 -20 -4 -14 6 l14 14 l14 -14 c6 -10 -8 -16 -14 -6z" fill="#fffaf0" opacity=".75"/>
</g>

<!-- Abejitas alegres en el jardín (FUERA de filtros) -->
<g class="a-float" style="animation-delay:-1s">
  <g transform="translate(150 760) rotate(-8) scale(-0.9 0.9)">
    <g class="a-flap" style="animation-delay:-0.1s"><ellipse cx="-4" cy="-22" rx="9" ry="15" transform="rotate(-25 -4 -22)" fill="#c9f2e6" fill-opacity=".85" stroke="#7fbfae" stroke-width="1.6"/><ellipse cx="6" cy="-22" rx="8" ry="13" transform="rotate(18 6 -22)" fill="#c9f2e6" fill-opacity=".75" stroke="#7fbfae" stroke-width="1.6"/></g>
    <path d="M-26 2 L-34 4 L-26 7Z" fill="#4a2e1a"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/><path d="M-12 -17 C-16 -6 -16 6 -12 17 M-2 -19 C-6 -6 -6 6 -2 19" fill="none" stroke="#5b3a2a" stroke-width="6"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="none" stroke="#5b3a2a" stroke-width="2.4"/><path d="M14 -16 C16 -26 22 -28 24 -30 M18 -14 C22 -22 28 -22 31 -24" fill="none" stroke="#4a2e1a" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="-30" r="2.2" fill="#4a2e1a"/><circle cx="31" cy="-24" r="2.2" fill="#4a2e1a"/><circle cx="12" cy="-2" r="3.6" fill="#2b1d16"/><circle cx="22" cy="-2" r="3.6" fill="#2b1d16"/><circle cx="13" cy="-3.3" r="1.3" fill="#fff"/><circle cx="23" cy="-3.3" r="1.3" fill="#fff"/><path d="M13 7 q4 4 8 0" fill="none" stroke="#2b1d16" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="5" r="3.4" fill="#f29b9b" opacity=".7"/><circle cx="23" cy="5" r="2.6" fill="#f29b9b" opacity=".7"/>
  </g>
</g>
<g class="a-float" style="animation-delay:-2.4s">
  <g transform="translate(932 430) rotate(6) scale(-0.75 0.75)">
    <g class="a-flap" style="animation-delay:-0.2s"><ellipse cx="-4" cy="-22" rx="9" ry="15" transform="rotate(-25 -4 -22)" fill="#c9f2e6" fill-opacity=".85" stroke="#7fbfae" stroke-width="1.6"/><ellipse cx="6" cy="-22" rx="8" ry="13" transform="rotate(18 6 -22)" fill="#c9f2e6" fill-opacity=".75" stroke="#7fbfae" stroke-width="1.6"/></g>
    <path d="M-26 2 L-34 4 L-26 7Z" fill="#4a2e1a"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/><path d="M-12 -17 C-16 -6 -16 6 -12 17 M-2 -19 C-6 -6 -6 6 -2 19" fill="none" stroke="#5b3a2a" stroke-width="6"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="none" stroke="#5b3a2a" stroke-width="2.4"/><path d="M14 -16 C16 -26 22 -28 24 -30 M18 -14 C22 -22 28 -22 31 -24" fill="none" stroke="#4a2e1a" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="-30" r="2.2" fill="#4a2e1a"/><circle cx="31" cy="-24" r="2.2" fill="#4a2e1a"/><circle cx="12" cy="-2" r="3.6" fill="#2b1d16"/><circle cx="22" cy="-2" r="3.6" fill="#2b1d16"/><circle cx="13" cy="-3.3" r="1.3" fill="#fff"/><circle cx="23" cy="-3.3" r="1.3" fill="#fff"/><path d="M13 7 q4 4 8 0" fill="none" stroke="#2b1d16" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="5" r="3.4" fill="#f29b9b" opacity=".7"/><circle cx="23" cy="5" r="2.6" fill="#f29b9b" opacity=".7"/>
  </g>
</g>
<g class="a-twinkle" style="animation-delay:0s"><use href="#k-destello" x="300" y="780" width="22" height="22" opacity=".9"/></g>
<g class="a-twinkle" style="animation-delay:-0.7s"><use href="#k-destello" x="456" y="456" width="22" height="22" opacity=".9"/></g>
<g class="a-twinkle" style="animation-delay:-1.4s"><use href="#k-destello" x="888" y="760" width="22" height="22" opacity=".9"/></g>
<g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-destello" x="240" y="640" width="22" height="22" opacity=".9"/></g>

<!-- Girasoles y flores primer plano -->
<g transform="translate(40 700)"><g class="a-sway"><use href="#k-girasol-planta" x="0" y="0" width="110" height="330"/></g></g>
<g transform="translate(130 760)"><g class="a-sway" style="animation-delay:-2s"><use href="#k-girasol-planta" x="0" y="0" width="90" height="270"/></g></g>
<use href="#k-flor-lila" x="260" y="900" width="40" height="80"/>
<use href="#k-flor-blanca" x="330" y="925" width="40" height="80"/>
<use href="#k-flor-lila" x="880" y="900" width="40" height="80"/>
<use href="#k-flor-blanca" x="930" y="930" width="40" height="80"/>
<use href="#k-pasto" x="200" y="950" width="110" height="55"/>
<use href="#k-pasto" x="380" y="965" width="110" height="55"/>
<use href="#k-pasto" x="860" y="955" width="110" height="55"/>
<use href="#k-pasto" x="560" y="990" width="110" height="55"/>


<!-- ==================== PÁGINA DERECHA (p18: El sillón imposible en la escalera) ==================== -->
<!-- Pared cálida de pasillo con luz solar -->
<g filter="url(#k-gouache)">
  <rect x="996" y="-30" width="1040" height="1060" fill="url(#s1718-wallR)"/>
  <circle cx="1220" cy="240" r="360" fill="url(#k-sun-halo)" opacity=".45"/>
</g>

<!-- Sombra suave del pasamanos y barrotes proyectada sobre la pared de yeso -->
<g opacity=".26" filter="url(#k-blur4)">
  <path d="M1066 802 L2040 -26" fill="none" stroke="#a67546" stroke-width="16" stroke-linecap="round"/>
  <path d="M1125 752 v95 M1205 684 v95 M1285 616 v95 M1365 548 v95 M1445 480 v95 M1525 412 v95 M1605 344 v95 M1685 276 v95 M1765 208 v95" fill="none" stroke="#a67546" stroke-width="7" stroke-linecap="round"/>
</g>

<!-- Ventana arqueada de pasillo con girasoles fuera -->
<g filter="url(#k-fig)">
  <path d="M1098 318 L1098 148 C1098 98 1138 68 1183 68 C1228 68 1268 98 1268 148 L1268 318Z" fill="#d8eef4" stroke="#5b3a2a" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="1208" cy="138" r="60" fill="#fffbe6" opacity=".9" filter="url(#k-blur8)"/>
  <use href="#k-girasol-front" x="1116" y="234" width="66" height="66"/>
  <use href="#k-girasol-front" x="1160" y="256" width="52" height="52"/>
  <path d="M1183 74 L1183 314 M1100 194 L1266 194" fill="none" stroke="#a8743f" stroke-width="6" stroke-linecap="round"/>
  <path d="M1088 318 L1278 318 L1284 334 L1082 334Z" fill="#b07a52" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M1098 318 L1098 148 C1098 98 1138 68 1183 68 C1228 68 1268 98 1268 148 L1268 318" fill="none" stroke="#5b3a2a" stroke-width="4" stroke-linejoin="round"/>
</g>

<!-- Haces cálidos de luz solar bañando la pared y escalera -->
<path d="M1102 326 L1268 318 L1840 660 L1440 800Z" fill="url(#s1718-beam)" opacity=".65"/>
<path d="M1146 326 L1234 322 L1700 580 L1490 640Z" fill="url(#s1718-beam)" opacity=".55"/>

<!-- Cuadro torcido con paisaje tierno + sombra en pared + clavo -->
<g filter="url(#k-fig)">
  <g transform="rotate(-14 1182 432)">
    <rect x="1126" y="390" width="114" height="92" rx="3" fill="#9c6c42" opacity=".28"/>
    <path d="M1122 384 L1238 384 L1238 478 L1122 478Z" fill="#b07a52" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <rect x="1133" y="395" width="94" height="72" fill="#e7d9bf"/>
    <rect x="1137" y="399" width="86" height="64" fill="#c7e8f3"/>
    <circle cx="1202" cy="416" r="9.5" fill="#f7c631"/>
    <ellipse cx="1164" cy="415" rx="14" ry="6" fill="#fffaf0" opacity=".85"/>
    <path d="M1137 446 C1158 432 1178 440 1223 428 L1223 463 L1137 463Z" fill="#9cc96f"/>
    <path d="M1137 454 C1168 442 1196 452 1223 444 L1223 463 L1137 463Z" fill="#7bb661"/>
    <circle cx="1156" cy="444" r="4" fill="#f5b841"/>
    <circle cx="1156" cy="444" r="1.6" fill="#6b4226"/>
  </g>
  <path d="M1182 362 L1152 387 M1182 362 L1212 378" fill="none" stroke="#6b4a32" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="1182" cy="362" r="3.2" fill="#6b4a32"/>
</g>

<!-- Pasamanos y barrotes traseros de madera -->
<g filter="url(#k-fig)">
  <path d="M1120 714 v140 M1200 646 v140 M1280 578 v140 M1360 510 v140 M1440 442 v140 M1520 374 v140 M1600 306 v140 M1680 238 v140 M1760 170 v140" fill="none" stroke="#9a6644" stroke-width="7" stroke-linecap="round"/>
  <path d="M1120 714 v140 M1200 646 v140 M1280 578 v140 M1360 510 v140 M1440 442 v140 M1520 374 v140 M1600 306 v140 M1680 238 v140 M1760 170 v140" fill="none" stroke="#5b3a2a" stroke-width="2" stroke-linecap="round" opacity=".5"/>
  <path d="M1060 764.5 L2040 -68.5" fill="none" stroke="#5b3a2a" stroke-width="16" stroke-linecap="round"/>
  <path d="M1060 764.5 L2040 -68.5" fill="none" stroke="#9a6644" stroke-width="10" stroke-linecap="round"/>
  <path d="M1250 603 v18 M1500 390.5 v18 M1750 178 v18" fill="none" stroke="#5b3a2a" stroke-width="4" stroke-linecap="round"/>
</g>

<!-- Escalera de madera + zócalo lateral (dejando x1380-1940 y680-925 calmo y claro) -->
<g filter="url(#k-gouache-lite)">
  <path d="M1030 1040 L1030 1070 L2040 211.5 L2040 1040Z" fill="#f4e2c5"/>
  <path d="M1030 1000 L1030 949 L1090 949 L1090 898 L1150 898 L1150 847 L1210 847 L1210 796 L1270 796 L1270 745 L1330 745 L1330 694 L1390 694 L1390 643 L1450 643 L1450 592 L1510 592 L1510 541 L1570 541 L1570 490 L1630 490 L1630 439 L1690 439 L1690 388 L1750 388 L1750 337 L1810 337 L1810 286 L1870 286 L1870 235 L1930 235 L1930 184 L1990 184 L1990 133 L2050 133 L2050 82 L2110 82 L2040 211.5 L1030 1070Z" fill="url(#s1718-wood)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <g fill="#d6a578">
    <path d="M1030 949 h60 v7 h-60z M1090 898 h60 v7 h-60z M1150 847 h60 v7 h-60z M1210 796 h60 v7 h-60z M1270 745 h60 v7 h-60z M1330 694 h60 v7 h-60z M1390 643 h60 v7 h-60z M1450 592 h60 v7 h-60z M1510 541 h60 v7 h-60z M1570 490 h60 v7 h-60z M1630 439 h60 v7 h-60z M1690 388 h60 v7 h-60z M1750 337 h60 v7 h-60z M1810 286 h60 v7 h-60z M1870 235 h60 v7 h-60z M1930 184 h60 v7 h-60z M1990 133 h60 v7 h-60z"/>
  </g>
  <path d="M1030 1070 L2040 211.5" fill="none" stroke="#6f4630" stroke-width="4" stroke-linecap="round"/>
  <path d="M1030 1074 L2040 215.5 L2040 234 L1030 1092Z" fill="#dfC39b" opacity=".55"/>
</g>

<!-- Rellano superior donde se atasca el sillón -->
<g filter="url(#k-gouache)">
  <rect x="1570.3" y="-40" width="483.7" height="314.7" fill="#f4dfbf"/>
</g>
<g filter="url(#k-fig)">
  <path d="M1570.3 274.7 L2050 274.7 L2050 308.7 L1570.3 308.7Z" fill="url(#s1718-wood)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M1580.3 278.7 L2050 278.7 M1616.3 292.7 L2050 292.7" fill="none" stroke="#7a4c33" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>
  <path d="M1570.3 308.7 L2050 308.7 L2050 322.7 L1584.3 322.7Z" fill="#b98a5e" opacity=".35"/>
  <path d="M1578.3 310.7 l8 14 l-6 9 l11 11 M1606.3 309.7 l5 11 l13 4" fill="none" stroke="#8c6a4a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</g>

<!-- El sillón azul aguamarina gruñón atascado -->
<g transform="translate(1250 552) rotate(-9) scale(0.95 0.98) translate(0 -194)" filter="url(#k-fig)">
  <path d="M24 186 L30 214 L44 214 L46 186Z" fill="#6b4226" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M336 186 L338 214 L352 214 L358 186Z" fill="#6b4226" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M30 60 C30 26 60 8 100 8 L280 8 C320 8 350 26 350 60 L350 150 L30 150Z" fill="url(#s1718-sofa)" stroke="#5b3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M52 24 C74 14 110 14 140 14 M240 14 C270 14 306 14 328 24" fill="none" stroke="#9ee8e4" stroke-width="2.6" stroke-linecap="round" opacity=".72"/>
  <path d="M190 14 L190 120" fill="none" stroke="#18575c" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>
  <path d="M40 126 C40 108 60 100 80 100 L300 100 C320 100 340 108 340 126 L340 168 L40 168Z" fill="url(#s1718-sofa-seat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M54 110 C70 106 110 106 176 106 M204 106 C270 106 310 106 326 110" fill="none" stroke="#9ee8e4" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round" opacity=".82"/>
  <path d="M190 104 L190 166" fill="none" stroke="#18575c" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M0 96 C0 70 20 60 40 60 C60 60 74 74 74 96 L74 190 L0 190Z" fill="url(#s1718-sofa)" stroke="#5b3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <!-- v3 · guiño: tres rasguños finos y paralelos en el brazo del sillón, del lado donde empuja ella -->
  <g><path d="M44 122 L66 156 M36 128 L58 162 M28 134 L50 168" fill="none" stroke="#18575c" stroke-width="2.6" stroke-linecap="round"/><path d="M46 121 L67 153 M38 127 L59 159 M30 133 L51 165" fill="none" stroke="#9ee8e4" stroke-width="1.1" stroke-linecap="round" opacity=".85"/></g>
  <path d="M306 96 C306 74 320 60 340 60 C360 60 380 70 380 96 L380 190 L306 190Z" fill="url(#s1718-sofa)" stroke="#5b3a2a" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M56 106 L56 164 M324 106 L324 164" fill="none" stroke="#18575c" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
  <path d="M0 168 L380 168 L380 194 L0 194Z" fill="#237e84" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M10 175 L370 175" fill="none" stroke="#9ee8e4" stroke-width="1.8" stroke-dasharray="7 5" opacity=".7"/>
  <ellipse cx="37" cy="80" rx="22" ry="12" fill="#9ee8e4" opacity=".68"/>
  <ellipse cx="343" cy="80" rx="22" ry="12" fill="#9ee8e4" opacity=".68"/>
  <circle cx="110" cy="40" r="3.4" fill="#18575c"/><circle cx="270" cy="40" r="3.4" fill="#18575c"/><circle cx="150" cy="30" r="3.4" fill="#18575c"/><circle cx="230" cy="30" r="3.4" fill="#18575c"/>
  <path d="M112 52 L152 62 M268 52 L228 62" fill="none" stroke="#5b3a2a" stroke-width="6" stroke-linecap="round"/>
  <path d="M118 72 C124 64 148 64 154 72 C150 88 122 88 118 72Z" fill="#fff" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="146" cy="76" r="6" fill="#2b1d16"/><circle cx="148" cy="74" r="1.8" fill="#fff"/>
  <path d="M226 72 C232 64 256 64 262 72 C258 88 230 88 226 72Z" fill="#fff" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="250" cy="76" r="6" fill="#2b1d16"/><circle cx="252" cy="74" r="1.8" fill="#fff"/>
  <path d="M116 72 C124 63 148 63 156 72 L156 66 C146 58 126 58 116 66Z" fill="#237e84"/>
  <path d="M224 72 C232 63 256 63 264 72 L264 66 C254 58 234 58 224 66Z" fill="#237e84"/>
  <path d="M116 72 C126 68 146 68 156 72 M224 72 C234 68 254 68 264 72" fill="none" stroke="#5b3a2a" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M164 108 C176 98 192 104 202 98 C212 94 220 100 226 104" fill="none" stroke="#5b3a2a" stroke-width="4.4" stroke-linecap="round"/>
  <ellipse cx="108" cy="100" rx="13" ry="6" fill="#f29b9b" opacity=".42"/>
  <ellipse cx="272" cy="100" rx="13" ry="6" fill="#f29b9b" opacity=".42"/>
  <path d="M296 20 l8 8 m6 -10 l-8 8 m14 6 l-8 -2" fill="none" stroke="#18575c" stroke-width="3.4" stroke-linecap="round"/>
</g>

<!-- Nubecitas de polvo y rayitas de atasco (FUERA de filtros) -->
<g class="a-float" style="animation-delay:-0.6s">
  <path d="M1500 314 c-10 -12 6 -20 -4 -34 M1518 320 c-8 -10 8 -18 0 -30" fill="none" stroke="#fff7ea" stroke-width="7" stroke-linecap="round" opacity=".88"/>
</g>
<g class="a-float" style="animation-delay:-1.9s" opacity=".9">
  <circle cx="1576" cy="318" r="16" fill="#fff6e4"/>
  <circle cx="1604" cy="312" r="12" fill="#fff6e4"/>
  <circle cx="1560" cy="330" r="11" fill="#fff6e4"/>
  <circle cx="1622" cy="322" r="8" fill="#fff6e4"/>
  <circle cx="1586" cy="338" r="7" fill="#fff6e4"/>
  <circle cx="1296" cy="542" r="12" fill="#fff6e4" opacity=".8"/>
  <circle cx="1280" cy="532" r="8" fill="#fff6e4" opacity=".75"/>
</g>
<path d="M1546 312 l-18 -10 M1550 332 l-22 0 M1636 328 l18 4" fill="none" stroke="#a8804f" stroke-width="3" stroke-linecap="round" opacity=".7"/>

<!-- Chispa sentada muy cómoda encima del sillón con su tacita + abejita abanicándola -->
<g transform="translate(1376 266)"><g class="a-float"><use href="#k-chispa-viva" x="0" y="0" width="84" height="84"/></g></g>
<g transform="translate(1440 304) rotate(-20)" filter="url(#k-fig)">
  <path d="M-2 0 h18 v11 c0 6 -4 9 -9 9 c-5 0 -9 -3 -9 -9z" fill="#fff4dc" stroke="#5b3a2a" stroke-width="2" stroke-linejoin="round"/>
  <path d="M0 2 h14 v4 h-14z" fill="#f5b841"/>
  <path d="M16 4 c6 0 6 7 0 7" fill="none" stroke="#5b3a2a" stroke-width="2" stroke-linecap="round"/>
</g>
<g transform="translate(1342 356)">
  <g class="a-float" style="animation-delay:-1.4s">
    <g transform="rotate(8) scale(-0.8 0.8)">
      <g class="a-flap" style="animation-delay:-0.12s"><ellipse cx="-4" cy="-22" rx="9" ry="15" transform="rotate(-25 -4 -22)" fill="#c9f2e6" fill-opacity=".85" stroke="#7fbfae" stroke-width="1.6"/><ellipse cx="6" cy="-22" rx="8" ry="13" transform="rotate(18 6 -22)" fill="#c9f2e6" fill-opacity=".75" stroke="#7fbfae" stroke-width="1.6"/></g>
      <path d="M-26 2 L-34 4 L-26 7Z" fill="#4a2e1a"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/><path d="M-12 -17 C-16 -6 -16 6 -12 17 M-2 -19 C-6 -6 -6 6 -2 19" fill="none" stroke="#5b3a2a" stroke-width="6"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="none" stroke="#5b3a2a" stroke-width="2.4"/><path d="M14 -16 C16 -26 22 -28 24 -30 M18 -14 C22 -22 28 -22 31 -24" fill="none" stroke="#4a2e1a" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="-30" r="2.2" fill="#4a2e1a"/><circle cx="31" cy="-24" r="2.2" fill="#4a2e1a"/><path d="M9 -3 q3 3 6 0 M18 -3 q3 3 6 0" fill="none" stroke="#2b1d16" stroke-width="1.8" stroke-linecap="round"/><path d="M12 9 q3 -2 6 1 q3 2 5 -1" fill="none" stroke="#2b1d16" stroke-width="1.6" stroke-linecap="round"/><path d="M-4 -24 q-3 5 0 7 q3 -2 0 -7z" fill="#bfe6ff" stroke="#6aa7c9" stroke-width="1"/><circle cx="8" cy="5" r="3.4" fill="#f29b9b" opacity=".7"/><circle cx="23" cy="5" r="2.6" fill="#f29b9b" opacity=".7"/>
    </g>
    <g transform="translate(-30 -6) rotate(-40)"><use href="#k-hoja-girasol" x="-18" y="-46" width="36" height="45"/></g>
  </g>
</g>

<!-- Enjambre de abejitas empujando desde abajo (FUERA de filtros) -->
<g transform="translate(1402 562)"><g class="a-float" style="animation-delay:0s"><g transform="rotate(1) scale(0.92)"><g class="a-flap"><ellipse cx="-4" cy="-22" rx="9" ry="15" transform="rotate(-25 -4 -22)" fill="#c9f2e6" fill-opacity=".85" stroke="#7fbfae" stroke-width="1.6"/><ellipse cx="6" cy="-22" rx="8" ry="13" transform="rotate(18 6 -22)" fill="#c9f2e6" fill-opacity=".75" stroke="#7fbfae" stroke-width="1.6"/></g><path d="M-26 2 L-34 4 L-26 7Z" fill="#4a2e1a"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/><path d="M-12 -17 C-16 -6 -16 6 -12 17 M-2 -19 C-6 -6 -6 6 -2 19" fill="none" stroke="#5b3a2a" stroke-width="6"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="none" stroke="#5b3a2a" stroke-width="2.4"/><path d="M14 -16 C16 -26 22 -28 24 -30 M18 -14 C22 -22 28 -22 31 -24" fill="none" stroke="#4a2e1a" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="-30" r="2.2" fill="#4a2e1a"/><circle cx="31" cy="-24" r="2.2" fill="#4a2e1a"/><path d="M9 -5 l5 3 l-5 3 M21 -5 l-5 3 l5 3" fill="none" stroke="#2b1d16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 9 q4 -3 8 0" fill="none" stroke="#2b1d16" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="5" r="3.4" fill="#f29b9b" opacity=".7"/><circle cx="23" cy="5" r="2.6" fill="#f29b9b" opacity=".7"/></g><path d="M2 -20 l-2 -14 M12 -16 l4 -13" fill="none" stroke="#5b3a2a" stroke-width="2.6" stroke-linecap="round"/></g></g>
<g transform="translate(1466 552)"><g class="a-float" style="animation-delay:-0.61s"><g transform="rotate(1) scale(0.92)"><g class="a-flap" style="animation-delay:-0.07s"><ellipse cx="-4" cy="-22" rx="9" ry="15" transform="rotate(-25 -4 -22)" fill="#c9f2e6" fill-opacity=".85" stroke="#7fbfae" stroke-width="1.6"/><ellipse cx="6" cy="-22" rx="8" ry="13" transform="rotate(18 6 -22)" fill="#c9f2e6" fill-opacity=".75" stroke="#7fbfae" stroke-width="1.6"/></g><path d="M-26 2 L-34 4 L-26 7Z" fill="#4a2e1a"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/><path d="M-12 -17 C-16 -6 -16 6 -12 17 M-2 -19 C-6 -6 -6 6 -2 19" fill="none" stroke="#5b3a2a" stroke-width="6"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="none" stroke="#5b3a2a" stroke-width="2.4"/><path d="M14 -16 C16 -26 22 -28 24 -30 M18 -14 C22 -22 28 -22 31 -24" fill="none" stroke="#4a2e1a" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="-30" r="2.2" fill="#4a2e1a"/><circle cx="31" cy="-24" r="2.2" fill="#4a2e1a"/><path d="M9 -5 l5 3 l-5 3 M21 -5 l-5 3 l5 3" fill="none" stroke="#2b1d16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 9 q4 -3 8 0" fill="none" stroke="#2b1d16" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="5" r="3.4" fill="#f29b9b" opacity=".7"/><circle cx="23" cy="5" r="2.6" fill="#f29b9b" opacity=".7"/></g><path d="M2 -20 l-2 -14 M12 -16 l4 -13" fill="none" stroke="#5b3a2a" stroke-width="2.6" stroke-linecap="round"/></g></g>
<g transform="translate(1530 542)"><g class="a-float" style="animation-delay:-1.22s"><g transform="rotate(1) scale(0.92)"><g class="a-flap" style="animation-delay:-0.14s"><ellipse cx="-4" cy="-22" rx="9" ry="15" transform="rotate(-25 -4 -22)" fill="#c9f2e6" fill-opacity=".85" stroke="#7fbfae" stroke-width="1.6"/><ellipse cx="6" cy="-22" rx="8" ry="13" transform="rotate(18 6 -22)" fill="#c9f2e6" fill-opacity=".75" stroke="#7fbfae" stroke-width="1.6"/></g><path d="M-26 2 L-34 4 L-26 7Z" fill="#4a2e1a"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/><path d="M-12 -17 C-16 -6 -16 6 -12 17 M-2 -19 C-6 -6 -6 6 -2 19" fill="none" stroke="#5b3a2a" stroke-width="6"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="none" stroke="#5b3a2a" stroke-width="2.4"/><path d="M14 -16 C16 -26 22 -28 24 -30 M18 -14 C22 -22 28 -22 31 -24" fill="none" stroke="#4a2e1a" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="-30" r="2.2" fill="#4a2e1a"/><circle cx="31" cy="-24" r="2.2" fill="#4a2e1a"/><path d="M9 -3 q3 3 6 0 M18 -3 q3 3 6 0" fill="none" stroke="#2b1d16" stroke-width="1.8" stroke-linecap="round"/><path d="M12 9 q3 -2 6 1 q3 2 5 -1" fill="none" stroke="#2b1d16" stroke-width="1.6" stroke-linecap="round"/><path d="M-4 -24 q-3 5 0 7 q3 -2 0 -7z" fill="#bfe6ff" stroke="#6aa7c9" stroke-width="1"/><circle cx="8" cy="5" r="3.4" fill="#f29b9b" opacity=".7"/><circle cx="23" cy="5" r="2.6" fill="#f29b9b" opacity=".7"/></g><path d="M2 -20 l-2 -14 M12 -16 l4 -13" fill="none" stroke="#5b3a2a" stroke-width="2.6" stroke-linecap="round"/></g></g>
<g transform="translate(1590 532)"><g class="a-float" style="animation-delay:-1.83s"><g transform="rotate(1) scale(0.92)"><g class="a-flap" style="animation-delay:-0.21s"><ellipse cx="-4" cy="-22" rx="9" ry="15" transform="rotate(-25 -4 -22)" fill="#c9f2e6" fill-opacity=".85" stroke="#7fbfae" stroke-width="1.6"/><ellipse cx="6" cy="-22" rx="8" ry="13" transform="rotate(18 6 -22)" fill="#c9f2e6" fill-opacity=".75" stroke="#7fbfae" stroke-width="1.6"/></g><path d="M-26 2 L-34 4 L-26 7Z" fill="#4a2e1a"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/><path d="M-12 -17 C-16 -6 -16 6 -12 17 M-2 -19 C-6 -6 -6 6 -2 19" fill="none" stroke="#5b3a2a" stroke-width="6"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="none" stroke="#5b3a2a" stroke-width="2.4"/><path d="M14 -16 C16 -26 22 -28 24 -30 M18 -14 C22 -22 28 -22 31 -24" fill="none" stroke="#4a2e1a" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="-30" r="2.2" fill="#4a2e1a"/><circle cx="31" cy="-24" r="2.2" fill="#4a2e1a"/><path d="M9 -5 l5 3 l-5 3 M21 -5 l-5 3 l5 3" fill="none" stroke="#2b1d16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 9 q4 -3 8 0" fill="none" stroke="#2b1d16" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="5" r="3.4" fill="#f29b9b" opacity=".7"/><circle cx="23" cy="5" r="2.6" fill="#f29b9b" opacity=".7"/></g><path d="M2 -20 l-2 -14 M12 -16 l4 -13" fill="none" stroke="#5b3a2a" stroke-width="2.6" stroke-linecap="round"/></g></g>
<g transform="translate(1650 451)"><g class="a-float" style="animation-delay:-0.9s"><g transform="scale(-0.85 0.85)"><g class="a-flap"><ellipse cx="-4" cy="-22" rx="9" ry="15" transform="rotate(-25 -4 -22)" fill="#c9f2e6" fill-opacity=".85" stroke="#7fbfae" stroke-width="1.6"/><ellipse cx="6" cy="-22" rx="8" ry="13" transform="rotate(18 6 -22)" fill="#c9f2e6" fill-opacity=".75" stroke="#7fbfae" stroke-width="1.6"/></g><path d="M-26 2 L-34 4 L-26 7Z" fill="#4a2e1a"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="#f5b841" stroke="#5b3a2a" stroke-width="2.4"/><path d="M-12 -17 C-16 -6 -16 6 -12 17 M-2 -19 C-6 -6 -6 6 -2 19" fill="none" stroke="#5b3a2a" stroke-width="6"/><ellipse cx="0" cy="0" rx="25" ry="19" fill="none" stroke="#5b3a2a" stroke-width="2.4"/><path d="M14 -16 C16 -26 22 -28 24 -30 M18 -14 C22 -22 28 -22 31 -24" fill="none" stroke="#4a2e1a" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="-30" r="2.2" fill="#4a2e1a"/><circle cx="31" cy="-24" r="2.2" fill="#4a2e1a"/><path d="M9 -3 q3 3 6 0 M18 -3 q3 3 6 0" fill="none" stroke="#2b1d16" stroke-width="1.8" stroke-linecap="round"/><path d="M12 9 q3 -2 6 1 q3 2 5 -1" fill="none" stroke="#2b1d16" stroke-width="1.6" stroke-linecap="round"/><path d="M-4 -24 q-3 5 0 7 q3 -2 0 -7z" fill="#bfe6ff" stroke="#6aa7c9" stroke-width="1"/><circle cx="8" cy="5" r="3.4" fill="#f29b9b" opacity=".7"/><circle cx="23" cy="5" r="2.6" fill="#f29b9b" opacity=".7"/></g></g></g>

<!-- Cojín aguamarina cayéndose por el impacto -->
<g transform="translate(1700 436.5)"><g class="a-float" style="animation-delay:-.8s"><g transform="rotate(28)" filter="url(#k-fig)"><path d="M-30 -22 C-10 -29 10 -29 30 -22 C36 0 36 9 30 22 C10 29 -10 29 -30 22 C-36 4 -36 -6 -30 -22Z" fill="url(#s1718-sofa-seat)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/><path d="M-23 -16 C-8 -21 8 -21 23 -16" fill="none" stroke="#9ee8e4" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round" opacity=".8"/><circle r="3.4" fill="#18575c"/></g></g></g>

<!-- ALEJANDRO esforzándose debajo del sillón (pies bien apoyados en dos peldaños) -->
<g transform="translate(1252 606) scale(0.54)" filter="url(#k-fig)">
  <!-- Pierna izquierda (trasera/baja) y derecha (delantera/alta) sobre los escalones -->
  <path d="M98 204 C76 234 58 266 64 334" fill="none" stroke="#5b3a2a" stroke-width="46" stroke-linecap="round"/>
  <path d="M98 204 C76 234 58 266 64 334" fill="none" stroke="url(#k-pants-ale)" stroke-width="40" stroke-linecap="round"/>
  <path d="M142 204 C172 208 196 184 192 238" fill="none" stroke="#5b3a2a" stroke-width="46" stroke-linecap="round"/>
  <path d="M142 204 C172 208 196 184 192 238" fill="none" stroke="url(#k-pants-ale)" stroke-width="40" stroke-linecap="round"/>
  <!-- Tenis blancos apoyados en escalones (y_escena ≈ 796 y 745) -->
  <path d="M82 328 L42 328 C36 334 34 348 38 358 L86 359 C96 358 96 340 82 328Z" fill="#fbf7ef" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M94 352 Q66 356 36 352" fill="none" stroke="#c9bfb1" stroke-width="3" stroke-linecap="round"/>
  <path d="M174 232 L214 232 C220 238 222 252 218 262 L170 263 C160 262 160 244 174 232Z" fill="#fbf7ef" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M162 256 Q190 260 220 256" fill="none" stroke="#c9bfb1" stroke-width="3" stroke-linecap="round"/>

  <path d="M80 186 L160 186 L164 222 C140 230 100 230 78 222Z" fill="url(#k-pants-ale)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M120 196 L120 226" fill="none" stroke="#a88f68" stroke-width="1.8" stroke-linecap="round"/>

  <!-- Brazos sosteniendo el sillón arriba (manilla negra der., reloj plateado izq.) -->
  <path d="M74 62 C40 44 22 10 26 -30 C28 -50 32 -66 38 -84" fill="none" stroke="#5b3a2a" stroke-width="28" stroke-linecap="round"/>
  <path d="M74 62 C40 44 22 10 26 -30 C28 -50 32 -66 38 -84" fill="none" stroke="#f3d3b8" stroke-width="22" stroke-linecap="round"/>
  <path d="M166 62 C200 44 218 10 214 -30 C212 -50 208 -66 202 -84" fill="none" stroke="#5b3a2a" stroke-width="28" stroke-linecap="round"/>
  <path d="M166 62 C200 44 218 10 214 -30 C212 -50 208 -66 202 -84" fill="none" stroke="#f3d3b8" stroke-width="22" stroke-linecap="round"/>
  <path d="M14 -40 Q26 -34 38 -40" fill="none" stroke="#1f1a1c" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M202 -40 Q214 -34 226 -40" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/>
  <circle cx="214" cy="-37" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="214" cy="-37" r="3.6" fill="#f2f4f6"/>
  <g transform="translate(38 -84) rotate(-84) scale(1 -1)"><path d="M-3 -9 C3 -12 10 -12 14 -10 L24 -14 C28 -15 29 -10 26 -8 L17 -4 L27 -4 C31 -4 31 1 27 1 L17 2 L25 6 C28 8 26 12 22 10 L13 7 C9 11 3 11 -2 8Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M3 -10 C2 -18 9 -21 12 -14" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/></g>
  <g transform="translate(202 -84) rotate(-96) scale(1 1)"><path d="M-3 -9 C3 -12 10 -12 14 -10 L24 -14 C28 -15 29 -10 26 -8 L17 -4 L27 -4 C31 -4 31 1 27 1 L17 2 L25 6 C28 8 26 12 22 10 L13 7 C9 11 3 11 -2 8Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M3 -10 C2 -18 9 -21 12 -14" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/></g>

  <!-- Cuello y camiseta gris -->
  <path d="M108 2 L132 2 L133 44 Q120 51 107 44Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84 38 C96 31 108 30 120 33 C132 30 144 31 156 38 C166 42 174 52 176 64 C172 100 162 150 163 206 C140 215 100 215 77 206 C78 150 68 100 64 64 C66 52 74 42 84 38Z" fill="#8b8789" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M64 64 C66 50 76 40 86 38 L84 52 C74 60 64 70 54 80 L44 66Z" fill="#8b8789" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M176 64 C174 50 164 40 154 38 L156 52 C166 60 176 70 186 80 L196 66Z" fill="#8b8789" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M102 34 Q120 56 138 34 Q120 47 102 34Z" fill="#6c686b" stroke="#5b3a2a" stroke-width="2.2"/>

  <!-- Cabeza sonrojada (proporción natural) + gotitas de esfuerzo -->
  <g transform="translate(0 -172) rotate(-4 120 192)"><use href="#k-ale-head-front-sonrojado" width="240" height="280"/></g>
  <path d="M12 -64 q-9 15 0 20 q9 -5 0 -20z M230 -44 q-8 13 0 18 q8 -5 0 -18z M244 6 q-7 11 0 15 q7 -4 0 -15z" fill="#bfe6ff" stroke="#6aa7c9" stroke-width="1.8"/>
</g>

<!-- MAR DE MIEL al pie de la escalera — pose viva, expresiva, ambos pies bien plantados en los escalones -->
<g transform="translate(1062 522) scale(0.76)" filter="url(#k-fig)">
  <!-- Melena larga ondulada detrás -->
  <g transform="rotate(3 120 192)"><use href="#k-mar-hair-back" width="240" height="480"/></g>

  <g transform="translate(0 172)">
    <!-- Pierna trasera/derecha (en el 1er escalón y_escena≈954) y delantera/izquierda (en el 2do escalón y_escena≈902) -->
    <path d="M84 196 C78 260 72 325 74 388 L108 388 C110 330 116 266 120 230Z" fill="url(#s1718-stars)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M120 196 C152 216 172 248 164 334 L130 334 C134 270 126 244 108 228Z" fill="url(#s1718-stars)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <!-- Pantuflas rosadas completas y visibles sobre los escalones -->
    <path d="M62 384 C62 372 108 370 114 384 C118 398 106 408 88 408 C70 408 60 398 62 384Z" fill="#f4a7b9" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="88" cy="378" r="8" fill="#fff4f6" stroke="#5b3a2a" stroke-width="1.8"/>
    <path d="M126 330 C126 318 170 316 176 330 C180 344 168 354 150 354 C132 354 124 344 126 330Z" fill="#f4a7b9" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="152" cy="324" r="8" fill="#fff4f6" stroke="#5b3a2a" stroke-width="1.8"/>

    <!-- Brazo derecho de ella (lado izquierdo/atrás) con pulsera morada en la cintura expresiva ("¿Tu tres o mi tres?") -->
    <path d="M74 68 C46 96 42 132 64 156 C74 166 84 170 94 172" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round"/>
    <path d="M74 68 C46 96 42 132 64 156 C74 166 84 170 94 172" fill="none" stroke="#dfba9d" stroke-width="20" stroke-linecap="round"/>
    <path d="M64 62 L58 96 C68 102 80 100 88 94 L86 68Z" fill="#c8463f" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <!-- Pulsera morada trenzada en su muñeca derecha -->
    <path d="M76 161 Q84 170 82 180" fill="none" stroke="#5c3590" stroke-width="6.6" stroke-linecap="round"/>
    <path d="M76 161 Q84 170 82 180" fill="none" stroke="#9b72d4" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>
    <g transform="translate(94 172) rotate(-8)">
      <path d="M-2 -10 C8 -13 19 -11 21 -2 C23 8 15 12 6 11 C-1 10 -3 4 -2 -10Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M9 -9 C14 -6 15 -1 13 3 M17 -6 C20 -3 20 1 18 4" fill="none" stroke="#a87c60" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="22" cy="-2" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="20" cy="4" rx="1.6" ry="2" fill="#7a1f2e"/>
    </g>

    <!-- Cuello y camiseta roja ligeramente inclinada hacia la escalera -->
    <path d="M110 2 L130 2 L131 44 Q120 51 109 44Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110.5 3 L129.5 3 L130 24 Q120 31 110 24Z" fill="#c39576" opacity=".85"/>
    <path d="M88 40 C98 34 108 33 120 36 C132 33 142 34 152 40 C162 44 170 54 174 66 L180 96 C172 102 162 103 156 100 L154 92 C154 122 156 162 160 204 C138 213 102 213 80 204 C84 162 86 122 86 92 L84 100 C78 103 68 102 60 96 L66 66 C70 54 78 44 88 40Z" fill="#c8463f" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M140 56 C148 100 150 160 154 204 L158 204 C156 160 154 100 150 60Z" fill="#a3352f" opacity=".68"/>
    <path d="M104 38 Q120 58 136 38 Q120 50 104 38Z" fill="#8f2f2a" stroke="#5b3a2a" stroke-width="2.2"/>

    <!-- Brazo izquierdo de ella (hacia arriba/adelante en gesto animado hacia Alejandro; moña negra + anillo flor + uñas vino) -->
    <path d="M164 76 C198 62 218 28 228 -14" fill="none" stroke="#5b3a2a" stroke-width="26" stroke-linecap="round"/>
    <path d="M164 76 C198 62 218 28 228 -14" fill="none" stroke="#dfba9d" stroke-width="20" stroke-linecap="round"/>
    <path d="M174 64 L178 96 C168 102 158 100 150 94 L148 70Z" fill="#c8463f" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M216 -2 Q226 4 233 -2" fill="none" stroke="#1f1a1c" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(228 -18) rotate(-72)">
      <path d="M-2 -10 C8 -13 19 -11 22 -2 C24 7 15 12 6 11 C-1 10 -3 4 -2 -10Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M3 -9 C4 -18 13 -19 15 -10" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M11 -2 L21 -2 M10 4 L19 5" fill="none" stroke="#a87c60" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="22.5" cy="-2" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="20.5" cy="4.5" rx="1.6" ry="2" fill="#7a1f2e"/><ellipse cx="16.5" cy="8.5" rx="1.5" ry="1.8" fill="#7a1f2e"/>
      <circle cx="13.5" cy="-1.5" r="2.6" fill="#f1a7b5" stroke="#b5566b" stroke-width="1"/>
    </g>
  </g>

  <!-- Cabeza de Mar Opción A (34 sospecha mirando hacia arriba a Alejandro) -->
  <g transform="rotate(-8 120 192)"><use href="#k-mar-head-34-sospecha" width="240" height="280"/></g>
</g>

<!-- Textura final de papel acuarela/gouache -->
<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
