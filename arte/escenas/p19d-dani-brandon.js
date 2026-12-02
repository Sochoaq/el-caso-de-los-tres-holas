// arte/escenas/p19d-dani-brandon.js — Págs. 43–44 · Acto III (Caso n.º 18 · Tus cómplices de siempre)
// Tema: Izquierda — Atardecer en el césped universitario bajo guirnaldas de luces cálidas:
//       Dani (de crespitos esponjosos, aretico plateado y camisa azul pizarra), Mar de Miel (al centro,
//       aros dorados y blusa tropical/animal print) y Brandon (de crespitos cortos y camisa rojo terracota).
//       Derecha   — Alejandro descubre con lupa e hilo rojo de detective la pista inesperada:
//       Brandon (camisa roja) es su primo en segundo grado, descubierto solo gracias a conocer a Valentina.
(function () {
  'use strict';

  function sparkleDot(cx, cy, r, op) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffe79e" opacity="' + op + '"/>';
  }

  function fairyBulb(cx, cy, sc) {
    var s = sc || 1;
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">' +
      '<circle r="22" fill="url(#s19d-bulb-halo)" opacity=".72"/>' +
      '<rect x="-2.4" y="-7.5" width="4.8" height="4.2" rx="1" fill="#2c241d"/>' +
      '<ellipse cy="0" rx="5.2" ry="6.8" fill="#fff7cc" stroke="#f5b841" stroke-width="1.2"/>' +
      '<circle cx="-1.3" cy="-1.6" r="1.8" fill="#ffffff" opacity=".92"/>' +
      '</g>';
  }

  function cuteEyePair(y, dx, col) {
    var c = col || '#2b1d16';
    return '<g transform="translate(' + (-dx) + ' ' + y + ')">' +
      '<ellipse rx="5.5" ry="6.4" fill="#fffdf8"/>' +
      '<ellipse cy=".5" rx="4.1" ry="4.9" fill="' + c + '"/>' +
      '<circle cx="1.6" cy="-1.8" r="1.7" fill="#ffffff"/>' +
      '<circle cx="-1.3" cy="1.8" r=".85" fill="#ffffff" opacity=".88"/>' +
      '<path d="M-6 -1.5 C-4.4 -7.4 4.4 -7.4 6 -1.5" fill="none" stroke="#231916" stroke-width="2.1" stroke-linecap="round"/>' +
      '</g>' +
      '<g transform="translate(' + dx + ' ' + y + ')">' +
      '<ellipse rx="5.5" ry="6.4" fill="#fffdf8"/>' +
      '<ellipse cy=".5" rx="4.1" ry="4.9" fill="' + c + '"/>' +
      '<circle cx="1.6" cy="-1.8" r="1.7" fill="#ffffff"/>' +
      '<circle cx="-1.3" cy="1.8" r=".85" fill="#ffffff" opacity=".88"/>' +
      '<path d="M-6 -1.5 C-4.4 -7.4 4.4 -7.4 6 -1.5" fill="none" stroke="#231916" stroke-width="2.1" stroke-linecap="round"/>' +
      '</g>';
  }

  // Luces cálidas colgando en guirnaldas: izquierda bajo y=325 (sobre el trío, bajo zona L), derecha más arriba sobre el patio
  var lightsLeft = '';
  var leftBulbs = [
    [58, 344, .88], [134, 356, .96], [212, 366, 1.05], [292, 372, 1.02], [374, 373, 1.08],
    [456, 369, 1.04], [538, 362, .98], [620, 353, 1.05], [704, 346, .98], [788, 344, 1.02],
    [872, 347, .94], [952, 354, .92]
  ];
  for (var i = 0; i < leftBulbs.length; i++) {
    lightsLeft += fairyBulb(leftBulbs[i][0], leftBulbs[i][1], leftBulbs[i][2]);
  }

  var lightsRight = '';
  var rightBulbs = [
    [1045, 210, .92], [1135, 224, 1.0], [1230, 228, 1.02], [1328, 222, .96],
    [1425, 206, .9], [1522, 188, .86], [1615, 172, .9], [1705, 150, .96],
    [1798, 122, 1.02], [1890, 94, .94], [1968, 76, .88],
    [1180, 124, .76], [1285, 138, .8], [1392, 140, .78], [1498, 128, .74]
  ];
  for (var j = 0; j < rightBulbs.length; j++) {
    lightsRight += fairyBulb(rightBulbs[j][0], rightBulbs[j][1], rightBulbs[j][2]);
  }

  // Siluetas muy suaves de estudiantes disfrutando el atardecer en el césped lejano (ambiente universitario fiel a la foto)
  var bgStudents = '<g fill="#1c243a" opacity=".32">' +
    '<ellipse cx="140" cy="542" rx="18" ry="6"/><circle cx="138" cy="516" r="7"/><path d="M128 525 C132 518 144 518 148 525 L151 541 L126 541Z"/>' +
    '<circle cx="176" cy="520" r="6.5"/><path d="M167 528 C171 522 182 522 186 528 L188 543 L164 543Z"/>' +
    '<circle cx="818" cy="518" r="7"/><path d="M808 527 C813 520 824 520 828 527 L830 545 L806 545Z"/>' +
    '<circle cx="848" cy="522" r="6.5"/><path d="M839 530 C844 524 853 524 856 530 L859 545 L837 545Z"/>' +
    '<circle cx="912" cy="532" r="7"/><path d="M902 541 C908 534 918 534 924 541 L932 558 L898 558Z"/>' +
    '<circle cx="1062" cy="522" r="6.8"/><path d="M1053 530 C1058 523 1067 523 1072 530 L1074 548 L1051 548Z"/>' +
    '<circle cx="1878" cy="526" r="7"/><path d="M1868 535 C1874 528 1884 528 1890 535 L1896 552 L1864 552Z"/>' +
    '</g>';

  // Briznas sutiles en el césped
  var grassTufts = '';
  var tuftPts = [
    [95, 620], [180, 740], [310, 680], [450, 910], [640, 625], [860, 760], [940, 880],
    [1080, 710], [1260, 640], [1420, 740], [1560, 595], [1740, 585], [1880, 615]
  ];
  for (var g = 0; g < tuftPts.length; g++) {
    var gx = tuftPts[g][0], gy = tuftPts[g][1];
    grassTufts += '<path d="M' + gx + ' ' + gy + ' q-4 -11 -9 -14 M' + gx + ' ' + gy + ' q1 -13 4 -17 M' + gx + ' ' + gy + ' q6 -10 11 -12" fill="none" stroke="#4f7c51" stroke-width="1.8" stroke-linecap="round" opacity=".48"/>';
  }

  // =========================================================================
  // TRÍO EN EL CÉSPED (PÁG. 43, x ≈ 180..800) — FIEL A LA FOTO DE DANI, VALENTINA Y BRANDON
  // =========================================================================
  var trioLawn = '<g id="s19d-trio" filter="url(#k-fig)">' +
    // Sombras suavizadas en el césped
    '<ellipse cx="332" cy="894" rx="52" ry="12" fill="#13251a" opacity=".52"/>' +
    '<ellipse cx="488" cy="900" rx="50" ry="12" fill="#13251a" opacity=".54"/>' +
    '<ellipse cx="644" cy="894" rx="52" ry="12" fill="#13251a" opacity=".52"/>' +

    // -----------------------------------------------------------------------
    // 1) DANI (izquierda, cx=332) — Crespitos esponjosos, aretico plateado y camisa azul pizarra (#6a8ea6)
    // -----------------------------------------------------------------------
    '<g id="s19d-dani" transform="translate(332 480) rotate(2 0 180)">' +
      // Brazo derecho cálido abrazando detrás de Valentina hacia su hombro
      '<path d="M26 88 C68 88 106 102 142 114 L132 134 C98 122 64 112 24 110Z" fill="#7094ad" stroke="#492f22" stroke-width="2.6" stroke-linejoin="round"/>' +
      // Piernas (jean azul oscuro/grisáceo y tenis claros)
      '<path d="M-28 228 L28 228 L34 402 L6 402 L0 282 L-6 282 L-12 402 L-38 402Z" fill="#2c3342" stroke="#22191c" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M-42 396 L-10 396 L-8 414 L-48 414 C-52 408 -48 399 -42 396Z" fill="#e8e5dc" stroke="#3c2b24" stroke-width="2.4"/>' +
      '<path d="M4 396 L38 396 C46 399 48 408 42 414 L2 414Z" fill="#e8e5dc" stroke="#3c2b24" stroke-width="2.4"/>' +
      // Brazo izquierdo relajado bajo la manga
      '<path d="M-56 148 C-60 182 -52 214 -42 232 L-28 225 C-36 205 -42 178 -42 146Z" fill="#e2b799" stroke="#5b3a2a" stroke-width="2.4"/>' +
      '<circle cx="-35" cy="231" r="9" fill="#e2b799" stroke="#5b3a2a" stroke-width="2.4"/>' +
      // Camisa azul pizarra / grisácea (exacta a la foto)
      '<path d="M-46 86 C-28 74 28 74 46 86 C56 110 54 176 48 232 C18 242 -18 242 -48 232 C-54 176 -56 110 -46 86Z" fill="url(#s19d-shirt-dani)" stroke="#42312a" stroke-width="2.9" stroke-linejoin="round"/>' +
      // Manga izquierda sobre el brazo con bocamanga limpia
      '<path d="M-45 86 C-66 104 -70 132 -59 152 L-39 144 C-45 128 -44 114 -36 100" fill="#688ba4" stroke="#42312a" stroke-width="2.6" stroke-linejoin="round"/>' +
      // Cuello redondo de la camiseta + sombra
      '<path d="M-18 78 Q0 92 18 78" fill="none" stroke="#47667c" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-13 54 L13 54 L14 82 Q0 90 -14 82Z" fill="#dfb394" stroke="#5b3a2a" stroke-width="2.4"/>' +
      // CABEZA DE DANI (sonrisa cálida y amplia)
      // Volumen trasero de crespitos esponjosos (corona densa de rizos oscuros)
      '<g fill="#191518" stroke="#100d10" stroke-width="2">' +
        '<circle cx="-34" cy="-34" r="19"/><circle cx="-42" cy="-12" r="17"/><circle cx="-40" cy="12" r="15"/>' +
        '<circle cx="34" cy="-34" r="19"/><circle cx="42" cy="-12" r="17"/><circle cx="38" cy="12" r="14"/>' +
        '<circle cx="-18" cy="-54" r="22"/><circle cx="0" cy="-60" r="24"/><circle cx="19" cy="-54" r="22"/>' +
        '<circle cx="-2" cy="-42" r="22"/>' +
      '</g>' +
      // Oreja izquierda con diminuto aretico plateado (detalle fiel a la foto) y oreja derecha
      '<circle cx="-35" cy="12" r="8" fill="#dfb394" stroke="#5b3a2a" stroke-width="2.2"/>' +
      '<circle cx="-37" cy="16.5" r="2.7" fill="#e6f2ff" stroke="#7d8f9e" stroke-width="1"/>' +
      '<circle cx="34" cy="12" r="7.5" fill="#dfb394" stroke="#5b3a2a" stroke-width="2.2"/>' +
      // Rostro redondeado y amable
      '<path d="M0 -42 C24 -42 35 -24 34 6 C33 36 18 56 0 56 C-18 56 -33 36 -34 6 C-35 -24 -24 -42 0 -42Z" fill="#e5ba9c" stroke="#5b3a2a" stroke-width="2.8"/>' +
      // Crespitos cayendo suavemente sobre la frente
      '<g fill="#1d181c">' +
        '<circle cx="-24" cy="-28" r="12"/><circle cx="-10" cy="-34" r="13"/><circle cx="6" cy="-35" r="13"/>' +
        '<circle cx="22" cy="-28" r="12"/><circle cx="-30" cy="-15" r="10"/><circle cx="29" cy="-16" r="10"/>' +
      '</g>' +
      // Brillos suaves de rizos
      '<path d="M-20 -46 q8 -5 16 0 M4 -48 q9 -5 16 1 M-34 -28 q-3 -7 2 -11" fill="none" stroke="#3b343b" stroke-width="2.2" stroke-linecap="round"/>' +
      // Cejas expresivas y ojos sonrientes alegres
      '<path d="M-21 -12 Q-13 -18 -5 -13 M5 -13 Q13 -18 21 -12" fill="none" stroke="#22191c" stroke-width="3.2" stroke-linecap="round"/>' +
      cuteEyePair(-2, 13.5, '#2b1d16') +
      // Rubor cálido y amplia sonrisa blanca de oreja a oreja
      '<ellipse cx="-19" cy="14" rx="9" ry="5.5" fill="url(#k-blush)" opacity=".65"/>' +
      '<ellipse cx="19" cy="14" rx="9" ry="5.5" fill="url(#k-blush)" opacity=".65"/>' +
      '<path d="M-1.5 10 Q2 15 -1 18" fill="none" stroke="#b07c5c" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M-16 25 Q0 28 16 25 C14 40 -14 40 -16 25Z" fill="#ffffff" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M-12 27.5 Q0 29.5 12 27.5" fill="none" stroke="#e4dbd1" stroke-width="1.2"/>' +
    '</g>' +

    // -----------------------------------------------------------------------
    // 3) BRANDON (derecha, cx=644) — Rasgos cálidos, rizos definidos, cejas marcadas y sonrisa amplia en camisa terracota
    // -----------------------------------------------------------------------
    '<g id="s19d-brandon" transform="translate(644 492) rotate(-2 0 180)">' +
      // Brazo izquierdo cálido abrazando detrás de Valentina hacia su hombro
      '<path d="M-26 84 C-68 84 -106 98 -142 110 L-132 130 C-98 118 -66 108 -24 106Z" fill="#a84a45" stroke="#42312a" stroke-width="2.6" stroke-linejoin="round"/>' +
      // Piernas (jean oscuro + tenis oscuros)
      '<path d="M-26 220 L26 220 L32 390 L6 390 L0 274 L-6 274 L-12 390 L-36 390Z" fill="#232938" stroke="#181c26" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M-40 384 L-10 384 L-8 402 L-46 402 C-50 396 -46 387 -40 384Z" fill="#242126" stroke="#4e4644" stroke-width="2.3"/>' +
      '<path d="M4 384 L36 384 C44 387 46 396 40 402 L2 402Z" fill="#242126" stroke="#4e4644" stroke-width="2.3"/>' +
      // Brazo derecho relajado bajo la manga
      '<path d="M54 148 C58 182 52 214 42 234 L28 226 C36 206 42 178 42 146Z" fill="#d69f7a" stroke="#5b3a2a" stroke-width="2.4"/>' +
      '<circle cx="36" cy="233" r="9" fill="#d69f7a" stroke="#5b3a2a" stroke-width="2.4"/>' +
      // Camisa rojo terracota / ladrillo cálido con diminuto emblema bordado en el pecho
      '<path d="M-44 82 C-26 70 26 70 44 82 C54 106 50 170 44 226 C16 235 -16 235 -44 226 C-50 170 -54 106 -44 82Z" fill="url(#s19d-shirt-brandon)" stroke="#42312a" stroke-width="2.9" stroke-linejoin="round"/>' +
      // Manga derecha con bocamanga nítida
      '<path d="M43 84 C61 102 65 130 57 152 L38 144 C42 128 41 112 34 100" fill="#a84a45" stroke="#42312a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M-24 128 l3 -5 l3 5 l-3 4Z" fill="#6b2320" opacity=".75"/>' +
      '<path d="M-16 74 Q0 88 16 74" fill="none" stroke="#7a2c29" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-13 51 L13 51 L14 78 Q0 87 -14 78Z" fill="#d69f7a" stroke="#5b3a2a" stroke-width="2.4"/>' +
      '<path d="M-11 54 Q0 62 11 54" fill="#c2855f" opacity=".55"/>' +
      // CABEZA DE BRANDON (tez canela cálida, mandíbula definida, rizos sueltos en sienes y frente, sonrisa de ojitos curvos alegres)
      '<g fill="#171316" stroke="#0f0c0e" stroke-width="1.8">' +
        '<circle cx="-30" cy="-32" r="14"/><circle cx="-17" cy="-42" r="15.5"/><circle cx="-2" cy="-46" r="16"/>' +
        '<circle cx="14" cy="-44" r="15.5"/><circle cx="27" cy="-35" r="14"/><circle cx="34" cy="-19" r="12.5"/><circle cx="-34" cy="-18" r="12.5"/>' +
        '<circle cx="-34" cy="-3" r="10.5"/><circle cx="34" cy="-3" r="10.5"/>' +
      '</g>' +
      '<circle cx="-34" cy="10" r="7.2" fill="#d69f7a" stroke="#5b3a2a" stroke-width="2.2"/>' +
      '<circle cx="34" cy="10" r="7.2" fill="#d69f7a" stroke="#5b3a2a" stroke-width="2.2"/>' +
      // Rostro ligeramente más anguloso y cálido (pómulos y mentón definidos)
      '<path d="M0 -39 C23 -39 34 -22 33 4 C32 28 21 48 11 54 C5 57 -5 57 -11 54 C-21 48 -32 28 -33 4 C-34 -22 -23 -39 0 -39Z" fill="#d69f7a" stroke="#5b3a2a" stroke-width="2.8"/>' +
      // Rizos definidos cayendo suavemente sobre la frente y sienes
      '<g fill="#1b1619">' +
        '<circle cx="-23" cy="-24" r="10"/><circle cx="-11" cy="-30" r="11"/><circle cx="3" cy="-31" r="11.5"/>' +
        '<circle cx="16" cy="-26" r="10.5"/><circle cx="27" cy="-16" r="9.5"/><circle cx="-28" cy="-14" r="9"/>' +
        '<circle cx="-4" cy="-22" r="7"/><circle cx="10" cy="-21" r="6.5"/>' +
      '</g>' +
      '<path d="M-21 -37 q7 -5 13 0 M-4 -39 q8 -5 14 0 M14 -34 q6 -4 11 1" fill="none" stroke="#3d3339" stroke-width="2" stroke-linecap="round"/>' +
      // Cejas pobladas y arqueadas muy expresivas
      '<path d="M-23 -12 Q-14 -20 -5 -13 M5 -13 Q14 -20 23 -12" fill="none" stroke="#1e1518" stroke-width="3.8" stroke-linecap="round"/>' +
      // Ojitos curvos entrecerrados al reír (igual que su sonrisa en la foto)
      '<path d="M-21 1 Q-13 -8 -5 1 M5 1 Q13 -8 21 1" fill="none" stroke="#231712" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M-20 4.5 Q-13 6.5 -6 4.5 M6 4.5 Q13 6.5 20 4.5" fill="none" stroke="#b67d59" stroke-width="1.4" stroke-linecap="round" opacity=".82"/>' +
      // Mejillas, nariz marcada y sonrisa blanca ancha con hoyuelos
      '<ellipse cx="-20" cy="12" rx="9" ry="5.2" fill="url(#k-blush)" opacity=".58"/>' +
      '<ellipse cx="20" cy="12" rx="9" ry="5.2" fill="url(#k-blush)" opacity=".58"/>' +
      '<path d="M-3.5 11 Q0 16 3.5 11" fill="none" stroke="#9d6443" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M-21 19 Q-23 24 -20 29 M21 19 Q23 24 20 29" fill="none" stroke="#a66c4a" stroke-width="1.5" stroke-linecap="round" opacity=".72"/>' +
      '<path d="M-17 22 Q0 25 17 22 C15 39 -15 39 -17 22Z" fill="#ffffff" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M-13 24.5 Q0 26.8 13 24.5" fill="none" stroke="#e4dbd1" stroke-width="1.2"/>' +
    '</g>' +

    // -----------------------------------------------------------------------
    // 2) VALENTINA / MAR DE MIEL (centro, cx=488, ligeramente delante de sus amigos)
    // -----------------------------------------------------------------------
    '<g id="s19d-mar" transform="translate(488 492)">' +
      // Cabello largo oscuro atrás
      '<g transform="translate(-105 -52) scale(0.88)">' +
        '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>' +
      '</g>' +
      // Piernas con jean azul + tenis blancos
      '<path d="M-24 224 L24 224 L28 394 L6 394 L0 278 L-6 278 L-10 394 L-28 394Z" fill="#2c4466" stroke="#222a3a" stroke-width="2.7" stroke-linejoin="round"/>' +
      '<ellipse cx="-18" cy="398" rx="14" ry="7" fill="#f7f4ec" stroke="#5b3a2a" stroke-width="2.3"/>' +
      '<ellipse cx="18" cy="398" rx="14" ry="7" fill="#f7f4ec" stroke="#5b3a2a" stroke-width="2.3"/>' +
      // Blusa fiel a la foto: canesú superior oscuro calado con punticos + cuerpo con hojas tropicales verde/crema
      '<path d="M-36 78 C-20 68 20 68 36 78 L42 152 C40 184 36 210 34 226 C12 234 -12 234 -34 226 C-36 210 -40 184 -42 152Z" fill="#1d2221" stroke="#42312a" stroke-width="2.8" stroke-linejoin="round"/>' +
      // Canesú superior con textura sutil de manchas doradas/oscuras
      '<path d="M-35 79 C-18 70 18 70 35 79 L38 118 L-38 118Z" fill="#3a2f2a" opacity=".82"/>' +
      '<g fill="#c29c76" opacity=".46">' +
        '<circle cx="-18" cy="92" r="2.2"/><circle cx="-4" cy="88" r="2"/><circle cx="14" cy="94" r="2.3"/><circle cx="24" cy="105" r="2"/><circle cx="-22" cy="106" r="2"/><circle cx="4" cy="104" r="2.2"/>' +
      '</g>' +
      // Franja tropical con hojas de palma nítidas sobre fondo oscuro (igual a la blusa de la foto)
      '<path d="M-38 122 L38 122 L34 220 C12 227 -12 227 -34 220Z" fill="#213c2d"/>' +
      '<g fill="#dbe6d2" opacity=".82">' +
        '<path d="M-10 212 C-24 190 -30 166 -26 146 C-16 158 -8 180 -4 208Z"/>' +
        '<path d="M0 214 C-10 184 -6 152 4 134 C8 156 10 184 4 212Z"/>' +
        '<path d="M10 212 C22 188 30 164 26 144 C14 158 8 182 4 210Z"/>' +
      '</g>' +
      '<path d="M-20 156 Q-12 184 -6 212 M4 142 Q6 178 4 214 M22 154 Q14 182 8 210" fill="none" stroke="#487c54" stroke-width="2.1" stroke-linecap="round"/>' +
      // Brazos naturales con muñecas y manitas redondeadas suavemente juntas al frente
      '<path d="M-34 86 C-50 122 -44 166 -22 204 L-11 196 C-28 164 -34 126 -22 94Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<circle cx="-16" cy="202" r="7.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.3"/>' +
      '<path d="M34 86 C50 122 44 166 22 204 L11 196 C28 164 34 126 22 94Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<circle cx="16" cy="202" r="7.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.3"/>' +
      // Cuello + cadenita dorada fina + rostro de Mar de Miel del kit
      '<path d="M-11 46 L11 46 L12 80 Q0 88 -12 80Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4"/>' +
      '<path d="M-12 76 Q0 96 12 76" fill="none" stroke="#f2cf72" stroke-width="1.8" stroke-linecap="round"/>' +
      '<circle cx="0" cy="87" r="2.4" fill="#f7d774"/>' +
      '<g transform="translate(-105 -108) scale(0.88)">' +
        '<use href="#k-mar-head-front-risa" x="0" y="0" width="240" height="280"/>' +
      '</g>' +
    '</g>' +
    '</g>';

  // =========================================================================
  // DERECHA (PÁG. 44, x = 1000..2000) — ALEJANDRO, HILO ROJO Y LA PISTA DE BRANDON PRIMO
  // =========================================================================
  var alejandroDetective = '<g id="s19d-alejandro" transform="translate(1205 510)" filter="url(#k-fig)">' +
    '<ellipse cx="0" cy="382" rx="46" ry="11" fill="#13251a" opacity=".52"/>' +
    // Piernas y zapatos casuales
    '<path d="M-24 214 L24 214 L30 374 L6 374 L0 264 L-6 264 L-12 374 L-32 374Z" fill="#232c3d" stroke="#181e2b" stroke-width="2.8" stroke-linejoin="round"/>' +
    '<path d="M-36 368 L-8 368 L-6 385 L-42 385 C-46 379 -42 371 -36 368Z" fill="#1f1b20" stroke="#4e4542" stroke-width="2.3"/>' +
    '<path d="M4 368 L34 368 C42 371 44 379 38 385 L2 385Z" fill="#1f1b20" stroke="#4e4542" stroke-width="2.3"/>' +
    // Chaqueta/buzo azul marino casual sobre camiseta crema
    '<path d="M-40 78 C-24 68 24 68 40 78 C48 104 46 164 40 218 C14 226 -14 226 -40 218 C-46 164 -48 104 -40 78Z" fill="#28354d" stroke="#42312a" stroke-width="2.9" stroke-linejoin="round"/>' +
    '<polygon points="-14,72 14,72 0,130" fill="#f7f1e3" stroke="#42312a" stroke-width="1.8"/>' +
    // Brazo izquierdo relajado
    '<path d="M-42 84 C-60 110 -58 158 -42 190 L-26 184 C-38 156 -40 116 -28 96Z" fill="#2d3b56" stroke="#42312a" stroke-width="2.6"/>' +
    '<circle cx="-34" cy="188" r="8.5" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.3"/>' +
    // Brazo derecho levantado sosteniendo el mango de la lupa hacia la ficha
    '<path d="M38 82 C72 74 106 48 128 16 L142 28 C116 64 78 96 34 104Z" fill="#2d3b56" stroke="#42312a" stroke-width="2.6" stroke-linejoin="round"/>' +
    // Lupa dorada de detective alineada con el puño (mano empuñando el centro del mango)
    '<g transform="translate(162 -16) rotate(36)">' +
      '<rect x="-4" y="22" width="8" height="36" rx="4" fill="#6e4324" stroke="#3b2414" stroke-width="2"/>' +
      '<circle cx="0" cy="0" r="24" fill="#fffdf6" fill-opacity=".24" stroke="#e8b84b" stroke-width="5"/>' +
      '<circle cx="0" cy="0" r="20" fill="none" stroke="#9e6d1e" stroke-width="1.4"/>' +
      '<path d="M-11 -9 Q-3 -15 6 -10" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".78"/>' +
    '</g>' +
    '<circle cx="137" cy="19" r="9.2" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.4"/>' +
    // Cuello y rostro de Alejandro del kit (expresión 3/4 risueña)
    '<path d="M-11 46 L11 46 L12 76 Q0 84 -12 76Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.4"/>' +
    '<g transform="translate(-104 -116) scale(0.88)">' +
      '<use href="#k-ale-head-34-risa" x="0" y="0" width="240" height="280"/>' +
    '</g>' +
    '</g>';

  // Ficha del expediente que conecta Alejandro ↔ Brandon (¡Primos en segundo grado!)
  var clueCard = '<g id="s19d-clue-card" transform="translate(1615 368) rotate(-2.2)">' +
    // Sombra cálida tras la tarjeta
    '<rect x="-176" y="-134" width="356" height="268" rx="14" fill="#0d1324" opacity=".48" transform="translate(6 8)"/>' +
    // Papel crema cálido del expediente
    '<rect x="-178" y="-136" width="356" height="268" rx="12" fill="#fcf5e3" stroke="#5b3a2a" stroke-width="2.8"/>' +
    '<rect x="-166" y="-124" width="332" height="244" rx="8" fill="none" stroke="#dfcfa8" stroke-width="1.4" stroke-dasharray="6 4"/>' +
    // Cinta adhesiva superior y sello dorado de cera/miel (distinto a la tachuela de p15-16)
    '<rect x="-46" y="-150" width="92" height="24" rx="3" fill="#f2d694" opacity=".88" stroke="#b38840" stroke-width="1.2"/>' +
    '<circle cx="0" cy="-136" r="10.5" fill="#e5a428" stroke="#8f5b12" stroke-width="2"/>' +
    '<circle cx="0" cy="-136" r="5.5" fill="#fff0b8" stroke="#b37819" stroke-width="1.2"/>' +
    // Microtítulo del expediente
    '<text x="0" y="-96" text-anchor="middle" font-family="\'Special Elite\', \'Courier New\', monospace" font-size="15.5" letter-spacing="2" fill="#7a1f2e">PISTA INESPERADA</text>' +
    // Dos medallones redondos: Alejandro (izq) ↔ Brandon camisa roja (der)
    // Medallón Alejandro
    '<g transform="translate(-96 -22)">' +
      '<circle r="44" fill="#dce5f2" stroke="#5b3a2a" stroke-width="2.6"/>' +
      '<path d="M-24 34 C-22 14 22 14 24 34Z" fill="#28354d"/>' +
      '<circle cx="0" cy="-4" r="19" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2"/>' +
      '<path d="M-19 -6 C-20 -26 20 -26 19 -6 C13 -16 6 -18 2 -11 C-2 -18 -11 -16 -19 -6Z" fill="#1f1a1c"/>' +
      '<circle cx="-6" cy="-4" r="2" fill="#2b1d16"/><circle cx="6" cy="-4" r="2" fill="#2b1d16"/>' +
      '<path d="M-5 5 Q0 10 5 5" fill="none" stroke="#5b3a2a" stroke-width="1.8" stroke-linecap="round"/>' +
      '<text x="0" y="61" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="16" fill="#3b2820">Alejandro</text>' +
    '</g>' +
    // Medallón Brandon (camisa roja, tez cálida, cejas arqueadas, rizos y ojitos sonrientes)
    '<g transform="translate(96 -22)">' +
      '<circle r="44" fill="#fae2dc" stroke="#5b3a2a" stroke-width="2.6"/>' +
      '<path d="M-24 34 C-22 14 22 14 24 34Z" fill="#a84a45"/>' +
      '<circle cx="0" cy="-4" r="19" fill="#d69f7a" stroke="#5b3a2a" stroke-width="2"/>' +
      '<g fill="#191417"><circle cx="-17" cy="-9" r="6"/><circle cx="-13" cy="-16" r="7.5"/><circle cx="-3" cy="-21" r="8"/><circle cx="7" cy="-20" r="8"/><circle cx="15" cy="-14" r="7"/><circle cx="18" cy="-8" r="5.5"/></g>' +
      '<path d="M-11 -9 Q-7 -13 -3 -9 M3 -9 Q7 -13 11 -9" fill="none" stroke="#1e1518" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M-10 -3 Q-6 -6 -2 -3 M2 -3 Q6 -6 10 -3" fill="none" stroke="#231712" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M-8 4 Q0 6 8 4 C6 12 -6 12 -8 4Z" fill="#ffffff" stroke="#5b3a2a" stroke-width="1.5"/>' +
      '<text x="0" y="61" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="16" fill="#3b2820">Brandon</text>' +
    '</g>' +
    // Línea roja + hilo dorado de parentesco + insignia central
    '<line x1="-46" y1="-22" x2="46" y2="-22" stroke="#c93632" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>' +
    '<line x1="-46" y1="-22" x2="46" y2="-22" stroke="#f5c24b" stroke-width="1.4" stroke-dasharray="2 9" stroke-linecap="round"/>' +
    '<circle cx="0" cy="-22" r="13" fill="#fff2b8" stroke="#c93632" stroke-width="2.2"/>' +
    '<path d="M-4 -20 L0 -26 L4 -20 L0 -15 Z" fill="#c93632"/>' +
    // Texto de evidencia genealógica en la ficha (sin duplicar palabra por palabra la narración)
    '<text x="0" y="72" text-anchor="middle" font-family="Caveat, \'Patrick Hand\', cursive" font-weight="700" font-size="28" fill="#7a1f2e">Archivo familiar · 2.º grado</text>' +
    '<text x="0" y="102" text-anchor="middle" font-family="Caveat, \'Patrick Hand\', cursive" font-weight="600" font-size="22" fill="#5b3a2a">Solo lo descubrí gracias a ti ♡</text>' +
    '</g>';

  var svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s19d-sky" x1="0" y1="0" x2=".3" y2="1">
    <stop offset="0" stop-color="#131932"/>
    <stop offset=".45" stop-color="#222e4f"/>
    <stop offset=".8" stop-color="#3b486d"/>
    <stop offset="1" stop-color="#5b5978"/>
  </linearGradient>
  <linearGradient id="s19d-lawn" x1="0" y1="0" x2=".2" y2="1">
    <stop offset="0" stop-color="#3f6946"/>
    <stop offset=".48" stop-color="#2c4e36"/>
    <stop offset="1" stop-color="#1a3123"/>
  </linearGradient>
  <radialGradient id="s19d-lawn-quiet" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#15271c" stop-opacity=".88"/>
    <stop offset=".55" stop-color="#15271c" stop-opacity=".5"/>
    <stop offset="1" stop-color="#15271c" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="s19d-bulb-halo" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff4b8" stop-opacity=".95"/>
    <stop offset=".4" stop-color="#ffcf6e" stop-opacity=".46"/>
    <stop offset="1" stop-color="#ffcf6e" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s19d-shirt-dani" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#7fa3bc"/>
    <stop offset=".6" stop-color="#698da6"/>
    <stop offset="1" stop-color="#537288"/>
  </linearGradient>
  <linearGradient id="s19d-shirt-brandon" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#bc5c56"/>
    <stop offset=".6" stop-color="#a64742"/>
    <stop offset="1" stop-color="#87332f"/>
  </linearGradient>
  <filter id="s19d-thread-glow" x="-20%" y="-20%" width="140%" height="140%">
    <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>

<!-- ========================================================================
     1. FONDO ATARDECER EN EL CÉSPED UNIVERSITARIO (0..2000)
     ======================================================================== -->
<rect x="-30" y="-30" width="2060" height="585" fill="url(#s19d-sky)"/>

<!-- Estrellas suaves muy altas (sin competir con el texto) -->
<g fill="#fff8de">
  ${sparkleDot(720, 62, 2.2, .7)}${sparkleDot(845, 92, 1.8, .6)}${sparkleDot(955, 48, 2.4, .75)}
  ${sparkleDot(1120, 74, 2, .7)}${sparkleDot(1280, 44, 2.5, .75)}${sparkleDot(1540, 88, 2, .65)}
  ${sparkleDot(1760, 56, 2.2, .72)}${sparkleDot(1920, 120, 1.9, .62)}
</g>

<!-- Silueta lejana de edificios del campus con ventanitas tibias -->
<g fill="#26314c" opacity=".78">
  <path d="M-20 420 L110 420 L110 530 L-20 530Z"/>
  <path d="M680 412 L940 412 L940 530 L680 530Z"/>
  <path d="M1010 398 L1280 398 L1280 530 L1010 530Z"/>
  <path d="M1740 408 L2020 408 L2020 530 L1740 530Z"/>
</g>
<g fill="#ffd88c" opacity=".62">
  <rect x="24" y="452" width="18" height="24" rx="2"/><rect x="54" y="452" width="18" height="24" rx="2"/>
  <rect x="750" y="446" width="20" height="18" rx="2"/><rect x="782" y="446" width="20" height="18" rx="2"/>
  <rect x="1045" y="432" width="22" height="20" rx="2"/><rect x="1080" y="432" width="22" height="20" rx="2"/>
  <rect x="1790" y="440" width="22" height="18" rx="2"/><rect x="1828" y="440" width="22" height="18" rx="2"/>
  <rect x="1866" y="440" width="22" height="18" rx="2"/>
</g>

<!-- Copas de árboles nocturnos del campus (enmarcando suavemente, zona L calmada arriba a la izquierda) -->
<g fill="#1c273b" opacity=".88">
  <ellipse cx="48" cy="408" rx="108" ry="86"/>
  <ellipse cx="835" cy="395" rx="120" ry="95"/><ellipse cx="955" cy="410" rx="95" ry="82"/>
  <ellipse cx="1095" cy="400" rx="115" ry="90"/><ellipse cx="1925" cy="378" rx="135" ry="125"/>
</g>
<g fill="#263846" opacity=".68">
  <circle cx="72" cy="442" r="56"/><circle cx="882" cy="436" r="64"/><circle cx="1040" cy="430" r="58"/><circle cx="1905" cy="430" r="76"/>
</g>

<!-- CÉSPED VERDE DEL CAMPUS -->
<path d="M-30 526 Q480 510 1000 522 Q1520 534 2030 516 L2030 1030 L-30 1030Z" fill="url(#s19d-lawn)"/>
${bgStudents}
${grassTufts}

<!-- Zona calma oscura abajo a la derecha (degradado radial suave sin borde visible) -->
<ellipse cx="1680" cy="818" rx="390" ry="225" fill="url(#s19d-lawn-quiet)"/>

<!-- GUIRNALDAS DE BOMBILLITOS CÁLIDOS POR TODO EL CAMPUS -->
<g id="s19d-fairy-lights">
  <path d="M-20 332 Q420 388 1000 356" fill="none" stroke="#181c28" stroke-width="2.6" opacity=".82"/>
  <path d="M1006 196 Q1280 245 1545 182 Q1780 120 2020 68" fill="none" stroke="#181c28" stroke-width="2.6" opacity=".82"/>
  <path d="M1085 104 Q1330 156 1580 116" fill="none" stroke="#181c28" stroke-width="2" opacity=".65"/>
  ${lightsLeft}
  ${lightsRight}
</g>

<!-- ========================================================================
     2. PÁG. 43 (IZQUIERDA) — DANI, VALENTINA Y BRANDON EN EL CÉSPED
     ======================================================================== -->
${trioLawn}

<!-- ========================================================================
     3. PUENTE MÁGICO: HILO BICOLOR (CARMESÍ + MIEL) + ALEJANDRO + CHISPA + TARJETA
     ======================================================================== -->
<g id="s19d-red-thread" filter="url(#s19d-thread-glow)">
  <path d="M686 594 C810 606 920 612 1035 600 C1140 589 1272 552 1368 494 C1404 472 1432 438 1458 392" fill="none" stroke="#e44b42" stroke-width="3.6" stroke-dasharray="10 6" stroke-linecap="round"/>
  <path d="M686 594 C810 606 920 612 1035 600 C1140 589 1272 552 1368 494 C1404 472 1432 438 1458 392" fill="none" stroke="#f5c24b" stroke-width="1.6" stroke-dasharray="3 13" stroke-linecap="round"/>
  <circle cx="686" cy="594" r="5" fill="#ffd97a"/>
  <circle cx="944" cy="606" r="4" fill="#ffd97a"/>
  <circle cx="1042" cy="599" r="4" fill="#ffd97a"/>
</g>

${alejandroDetective}
${clueCard}

<!-- Chispa brillante guiando la conexión sobre la ficha (sin tocar la línea de lomo x=1000) -->
<g transform="translate(1395 162) scale(.86)">
  <use href="#k-chispa-viva" x="-60" y="-60" width="120" height="120"/>
</g>
<use href="#k-destello" x="1450" y="138" width="28" height="28" opacity=".85"/>
<use href="#k-destello" x="1792" y="218" width="24" height="24" opacity=".82"/>
<use href="#k-destello" x="932" y="576" width="24" height="24" opacity=".76"/>
<use href="#k-destello" x="1032" y="568" width="24" height="24" opacity=".76"/>

<!-- Destellos cálidos suaves flotando en el atardecer -->
<g opacity=".76">
  ${sparkleDot(155, 620, 3, .75)}${sparkleDot(845, 660, 2.8, .72)}${sparkleDot(1080, 790, 3.2, .75)}
  ${sparkleDot(1440, 560, 2.6, .68)}${sparkleDot(1890, 520, 3, .7)}
</g>

<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;

  (window.ESCENAS = window.ESCENAS || {})['p19d-dani-brandon'] = svg;
})();
