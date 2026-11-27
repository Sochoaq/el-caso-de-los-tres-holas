// v3 (ilustrador v3_B) — parches de brazos (estándar KIT_ARM de arte/brazo.js) y easter eggs v3 en escenas pintadas a mano.
// Siempre parte del respaldo arte/v3/antes/<escena>.js y aplica reemplazos EXACTOS: si un fragmento no existe, falla.
// Uso: node arte/generadores/v3B_parches.js [p19-20 p03-04 ...]   (sin argumentos: todas)   OUT_DIR=carpeta opcional
const fs = require('fs'), path = require('path');
global.window = global.window || {};
require(path.join(__dirname, '..', 'brazo.js'));
const KA = window.KIT_ARM;
const INK = '#5b3a2a';
const r = n => Math.round(n * 10) / 10;
const ik = (sh, wr, l1, l2, side) => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .01);
  const a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)), b = Math.atan2(dy, dx) + side * a;
  return [sh[0] + Math.cos(b) * l1, sh[1] + Math.sin(b) * l1];
};
const L = { ale: [64, 58], mar: [62, 56] };
// brazo con codo por IK: o.sh, o.wr, o.bend (+1/-1)
const armIK = o => KA.arm(Object.assign({}, o, { el: o.el || ik(o.sh, o.wr, L[o.who][0], L[o.who][1], o.bend || 1) }));
// brazo dentro de un grupo a escala, con coordenadas de ESCENA para hombro y muñeca
const armScene = (o, k) => {
  const sh = o.sh, loc = p => [r((p[0] - sh[0]) / k), r((p[1] - sh[1]) / k)];
  const q = Object.assign({}, o, { sh: [0, 0], wr: loc(o.wr), el: o.el ? loc(o.el) : undefined });
  return `<g transform="translate(${sh[0]} ${sh[1]}) scale(${k})">${armIK(q)}</g>`;
};
// manga larga (hoodie / camisa) sobre un brazo KIT_ARM: cápsulas con tinta + relleno hasta 'upto' del antebrazo
const longSleeve = (o, fill, upto = .72) => {
  const D = KA.DIM[o.who], el = o.el || ik(o.sh, o.wr, L[o.who][0], L[o.who][1], o.bend || 1);
  const end = [el[0] + (o.wr[0] - el[0]) * upto, el[1] + (o.wr[1] - el[1]) * upto];
  const sh = [KA.cap(o.sh, D.rs + 4, el, D.re + 5), KA.cap(el, D.re + 5, end, D.rw + 6)];
  const dir = [o.wr[0] - el[0], o.wr[1] - el[1]], n = Math.hypot(dir[0], dir[1]), nn = [-dir[1] / n, dir[0] / n], cw = D.rw + 5;
  return `<g fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round">${sh.map(d => `<path d="${d}"/>`).join('')}</g>` +
    `<g fill="${fill}">${sh.map(d => `<path d="${d}"/>`).join('')}</g>` +
    `<path d="M${r(end[0] + nn[0] * cw)} ${r(end[1] + nn[1] * cw)} L${r(end[0] - nn[0] * cw)} ${r(end[1] - nn[1] * cw)}" stroke="#5a5060" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M${r(el[0] + nn[0] * 4)} ${r(el[1] + nn[1] * 4)} q${r(dir[0] / n * 8)} ${r(dir[1] / n * 8)} ${r(dir[0] / n * 14 - nn[0] * 3)} ${r(dir[1] / n * 14 - nn[1] * 3)}" fill="none" stroke="#4a414e" stroke-width="2" stroke-linecap="round"/>`;
};
const hoodieArm = (o, fill = '#26202a') => armIK(o) + longSleeve(o, fill);

const P = {};

/* ======================= p19-20 ======================= */
P['p19-20'] = () => {
  const R = [];
  // --- NOCHE: los brazos nacen de los hombros BAJO la cobija; solo asoman antebrazos y manos sobre ella ---
  // él (izquierda, de espaldas en la almohada, mira a la derecha): su IZQUIERDO = reloj, hacia ella
  // ella (derecha, cabeza 34i): su DERECHO = pulsera, hacia él; su mano se posa encima de la de él
  const k = .66;
  const aleN = armScene({ who: 'ale', sh: [1288, 318], el: [1306, 338], wr: [1334, 364], pose: 'mitten', thumb: -1, handAng: -30, acc: 'reloj' }, k);
  const marN = armScene({ who: 'mar', sh: [1404, 318], el: [1386, 336], wr: [1356, 360], pose: 'open', thumb: 1, handAng: 28, acc: 'pulsera', shadeSide: -1 }, k);
  const nightArms = `<!-- v3: brazos KIT_ARM que salen de debajo de la cobija (recortados en el doblez) -->
    <clipPath id="s1920-bajo-cobija"><path d="M1230 338 C1290 336 1330 334 1360 334 C1400 334 1440 338 1480 336 L1480 430 L1230 430Z"/></clipPath>
    <g clip-path="url(#s1920-bajo-cobija)">${aleN}${marN}</g>
    <path d="M1272 334 C1296 330 1318 332 1338 331 M1358 331 C1380 330 1404 334 1428 333" fill="none" stroke="#6677cc" stroke-width="5" stroke-linecap="round"/>`;
  R.push([/    <!-- Brazo izquierdo de Alejandro \(desde su hombro sobre el borde de la cobija\)[\s\S]*?<\/g>\n    <g transform="translate\(1358 374\)[\s\S]*?<\/g>\n/, nightArms + '\n']);
  // --- DÍA: almohada que rodeaba a Mar como un aura → más baja, asomando a su derecha ---
  R.push(['<path d="M1220 718 C1216 686 1244 666 1288 668 C1330 670 1352 688 1348 720 C1344 748 1316 756 1282 756 C1246 756 1224 744 1220 718Z" fill="#fffaf2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>',
    '<path d="M1300 790 C1298 766 1318 752 1342 754 C1364 756 1374 768 1372 790 C1370 808 1356 816 1336 816 C1316 816 1302 808 1300 790Z" fill="#fffaf2" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>']);
  // --- DÍA: brazos de Mar con mangas del hoodie (ya no tubos) ---
  const mR = { who: 'mar', sh: [62, 74], wr: [52, 188], bend: 1, pose: 'mitten', thumb: 1, handAng: 6, acc: 'pulsera', shadeSide: -1 };
  const mL = { who: 'mar', sh: [178, 74], el: [186, 134], wr: [152, 168], pose: 'grip', thumb: -1, handAng: 20, acc: 'mona', ring: true };
  R.push([/    <!-- Brazo derecho de Mar \(lado izquierdo\)[\s\S]*?<\/g>\n\n/, `    <!-- Brazo derecho de Mar (pantalla izq.): cuelga relajado; manga del hoodie y pulsera morada (KIT_ARM) -->\n    ${hoodieArm(mR)}\n\n`]);
  R.push([/    <path d="M182 86 C204 120 198 158 164 168" fill="none" stroke="#5b3a2a" stroke-width="38" stroke-linecap="round"\/>\n    <path d="M182 86 C204 120 198 158 164 168" fill="none" stroke="#26202a" stroke-width="32" stroke-linecap="round"\/>\n/, '']);
  R.push([/    <path d="M168 156 Q172 166 166 176" fill="none" stroke="#1f1a1c" stroke-width="5" stroke-linecap="round"\/>\n    <g transform="translate\(154 168\) rotate\(188\)">[\s\S]*?<\/g>\n/,
    `    <!-- brazo izquierdo (moña + anillo): la mano rodea la tacita (KIT_ARM, agarre) -->\n    ${hoodieArm(mL)}\n`]);
  // --- DÍA: Alejandro — cuello sin "caja" (bajo la camiseta) y brazos KIT_ARM ---
  R.push([/  <!-- Brazo derecho apoyado en el codo sobre la almohada \(con manilla negra\) -->\n[\s\S]*?  <!-- Torso y hombros recostados en camiseta gris -->\n/,
    `  <!-- Brazo derecho (manilla): apoyado en el codo sobre la almohada (KIT_ARM) -->\n  ${armScene({ who: 'ale', sh: [1134, 786], el: [1106, 816], wr: [1140, 830], pose: 'mitten', thumb: 1, handAng: 0, sleeve: true, sleeveFill: '#8b8789', acc: 'manilla', shadeSide: -1 }, .58)}\n` +
    `  <!-- Cuello: nace bajo la barbilla y entra en la camiseta -->\n  <path d="M1137 744 L1156 739 L1166 780 L1146 784Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M1138 748 L1155 744 L1158 756 Q1148 762 1140 758Z" fill="#e2b796" opacity=".8"/>\n  <!-- Torso y hombros recostados en camiseta gris -->\n`]);
  R.push([/  <!-- Brazo izquierdo extendido con reloj plateado descansando cerca de Mar -->\n[\s\S]*?  <!-- Cuello y cabeza mirando hacia arriba a Mar -->\n  <path d="M1136 748 L1158 742 L1164 770 L1142 776Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"\/>\n/,
    `  <!-- Brazo izquierdo (reloj): extendido hacia ella, la mano descansa en la sábana junto a su hoodie (KIT_ARM) -->\n  ${armScene({ who: 'ale', sh: [1222, 786], wr: [1264, 798], bend: -1, pose: 'mitten', thumb: -1, handAng: -24, sleeve: true, sleeveFill: '#8b8789', acc: 'reloj' }, .58)}\n  <!-- Cabeza mirando hacia arriba a Mar -->\n`]);
  // --- EASTER EGG (Wolverine sin dibujarlo): peluche de GLOTÓN (Gulo gulo) sobre la cama de ella ---
  const gloton = `
<!-- v3 · easter egg: peluche de GLOTÓN (el animal real, Gulo gulo) sentado en la cama, junto a la almohada de ella -->
<g transform="translate(1344 822) rotate(-6)" filter="url(#k-fig)">
  <ellipse cx="0" cy="22" rx="26" ry="5" fill="${INK}" opacity=".15"/>
  <path d="M-22 18 C-26 4 -22 -14 -8 -20 L8 -20 C22 -14 26 4 22 18 C10 24 -10 24 -22 18Z" fill="#4a3226" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M-23 10 C-20 -4 -12 -12 -2 -14 C-12 -6 -16 4 -17 16Z M23 10 C20 -4 12 -12 2 -14 C12 -6 16 4 17 16Z" fill="#d9b58a"/>
  <path d="M-14 18 C-16 24 -8 26 -6 20 M14 18 C16 24 8 26 6 20" fill="#3a271d" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M21 8 C33 4 38 14 32 20 C28 23 24 20 21 16" fill="#4a3226" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <g transform="translate(0 -26)">
    <circle cx="-13" cy="-12" r="5.5" fill="#4a3226" stroke="${INK}" stroke-width="2"/><circle cx="13" cy="-12" r="5.5" fill="#4a3226" stroke="${INK}" stroke-width="2"/>
    <circle cx="-13" cy="-12" r="2.4" fill="#c99a62"/><circle cx="13" cy="-12" r="2.4" fill="#c99a62"/>
    <ellipse cx="0" cy="0" rx="17" ry="15" fill="#4a3226" stroke="${INK}" stroke-width="2.6"/>
    <path d="M-13 -8 C-7 -13 7 -13 13 -8 C8 -9.5 -8 -9.5 -13 -8Z" fill="#d9b58a" stroke="#d9b58a" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="0" cy="5" rx="8.5" ry="6.5" fill="#8a6a52"/>
    <circle cx="-6.5" cy="-1" r="2.6" fill="#1a120e"/><circle cx="6.5" cy="-1" r="2.6" fill="#1a120e"/>
    <circle cx="-5.6" cy="-2" r=".9" fill="#fff"/><circle cx="7.4" cy="-2" r=".9" fill="#fff"/>
    <ellipse cx="0" cy="3" rx="2.4" ry="1.7" fill="#1a120e"/><path d="M-2.6 6.5 Q0 8.5 2.6 6.5" fill="none" stroke="#1a120e" stroke-width="1.2" stroke-linecap="round"/>
    <ellipse cx="-11" cy="5" rx="3" ry="2" fill="#f29b9b" opacity=".6"/><ellipse cx="11" cy="5" rx="3" ry="2" fill="#f29b9b" opacity=".6"/>
  </g>
  <path d="M-6 -6 L-4 6 M0 -7 L0 6 M6 -6 L4 6" stroke="#3a271d" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>
</g>
`;
  R.push(['\n<!-- Chispa saludando la mañana (arriba de y=680, FUERA de filtros) -->', gloton + '\n<!-- Chispa saludando la mañana (arriba de y=680, FUERA de filtros) -->']);
  return R;
};

const JS = s => JSON.stringify(s);   // literal JS para escenas que se construyen con código
const handAt = (who, x, y, ang, k, pose, thumb) => `<g transform="translate(${x} ${y}) rotate(${ang})">${KA.hand(KA.SKIN[who], k * KA.DIM[who].hand, thumb, pose, who === 'mar')}</g>`;

/* ======================= p03-04 (6 oct 2025: SIN anillo) ======================= */
P['p03-04'] = () => {
  const R = [], kA = .75, kM = .6;
  // Él, brazo DERECHO (manilla, detrás de la cortina): KIT_ARM sin mano; la mano en agarre se pinta encima del borde
  R.push(["  aleFig += P(tube([[784, 608], [768, 646], [776, 682]], 26, 22), ALE.sh);",
    `  aleFig += ${JS(armScene({ who: 'ale', sh: [784, 610], el: [770, 644], wr: [782, 668], noHand: true, sleeve: true, acc: 'manilla', shadeSide: -1 }, kA))};   // v3: KIT_ARM`]);
  R.push([/  aleFig \+= '<path d="M783 668 Q791 674 795 681"[^\n]*\n  aleFig \+= P\('M784 658 C775 656[^\n]*\n[^\n]*\n/,
    `  // v3: mano derecha en AGARRE: los dedos envuelven el borde de la cortina (encima de la tela)\n  aleFig += ${JS(handAt('ale', 786, 670, 206, kA, 'grip', -1))};\n`]);
  // Él, brazo IZQUIERDO (reloj): hombro → codo afuera → la mano agarra el celular por abajo, frente al pecho
  R.push([/  aleFig \+= P\(tube\(\[\[860, 622\], \[878, 694\], \[860, 668\]\], 25, 21\), ALE\.skin\);\n[\s\S]*?    '<path d="M860 663\.5 L860 661\.2 M860 663\.5 L862 664\.3"[^\n]*\n/, '']);
  R.push(["aleFig += '<g transform=\"translate(842 630) rotate(-18)\">'", "aleFig += '<g transform=\"translate(834 648) rotate(-14)\">'"]);
  R.push(["  aleFig += hand(850, 646, -110, ALE, 1.02, false, false);",
    `  // v3: brazo izquierdo KIT_ARM (manga que gira, codo, reloj) y mano en agarre sobre el celular\n  aleFig += ${JS(armScene({ who: 'ale', sh: [862, 616], el: [886, 652], wr: [858, 664], pose: 'grip', thumb: -1, handAng: 52, sleeve: true, acc: 'reloj' }, kA))};`]);
  // Ella, recostada boca abajo sobre el cojín: apoya los codos y sostiene el teléfono con las dos manos
  R.push(["  marFig += P(tube([[1606, 294], [1578, 326], [1542, 304]], 22, 18), MAR.sh);",
    `  // v3: brazo DERECHO (lejano, pulsera): codo apoyado en el cojín, la mano sostiene el teléfono por detrás\n  marFig += ${JS(armScene({ who: 'mar', sh: [1610, 296], el: [1588, 330], wr: [1556, 304], pose: 'open', thumb: 1, handAng: -10, acc: 'pulsera', shadeSide: -1 }, kM))};`]);
  R.push([/  marFig \+= '<path d="M1544 300 L1550 293" stroke="#5c3590"[^\n]*\n[^\n]*\n/, '']);
  R.push(["  marFig += hand(1534, 296, 155, MAR, .92, true, true);\n", '']);
  R.push([/  marFig \+= P\(tube\(\[\[1612, 304\], \[1590, 340\], \[1550, 330\]\], 24, 19\), MAR\.skin\);\n[\s\S]*?<circle cx="1549" cy="318\.5" r="2\.2" fill="#f1a7b5"[^\n]*\n/,
    `  // v3: brazo IZQUIERDO (cercano, moña negra; sin anillo: aún es octubre de 2025): codo en el cojín, agarra el teléfono por abajo\n  marFig += ${JS(armScene({ who: 'mar', sh: [1598, 304], el: [1574, 338], wr: [1550, 322], pose: 'grip', thumb: -1, handAng: 18, acc: 'mona' }, kM))};\n`]);
  return R;
};

/* ======================= p05-06 (oct–nov 2025: SIN anillo) ======================= */
// La gorrita de cazador de Chispa NO va aquí: EDITORIAL_TEXTOS la ubica solo en la vista 6 (cueva/carta).
P['p05-06'] = () => {
  const R = [];
  // Ella: brazo cercano (su IZQUIERDO, moña): codo adelantado sobre el alféizar y la palma abierta EN LA MEJILLA (no bajo la barbilla)
  R.push([/  mar \+= P\(tube\(\[\[156, 230\], \[180, 266\], \[200, 300\]\], 30, 27\), MAR\.skin\);\n[\s\S]*?<circle cx="143" cy="182" r="2\.4" fill="#f1a7b5"[^\n]*\n/,
    `  // v3: KIT_ARM — codo en el alféizar, antebrazo hacia la cara, palma abierta sobre la mejilla (sin anillo: aún no son novios)\n  mar += ${JS(KA.arm({ who: 'mar', sh: [158, 234], el: [198, 264], wr: [160, 208], pose: 'open', thumb: -1, handAng: -10, handScale: 1.2, acc: 'mona' }))};\n`]);
  // Él: brazo cercano (derecho, manilla): KIT_ARM con manga; la mano en agarre sostiene el celular, más cerca del pecho
  R.push([/  ale \+= P\(tube\(\[\[72, 248\], \[80, 300\], \[96, 346\]\], 32, 30\), ALE\.skin\);\n[\s\S]*?  ale \+= '<path d="M198 300 Q206 310 212 320"[^\n]*\n/, '']);
  R.push(["ale += '<g transform=\"translate(240 280) rotate(-28)\">'", "ale += '<g transform=\"translate(184 262) rotate(-24)\">'"]);
  R.push(["  ale += hand(224, 302, -40, ALE, 1.2, false);",
    `  // v3: KIT_ARM — hombro en la manga, codo junto a la cadera, el puño agarra el celular por abajo\n  ale += ${JS(KA.arm({ who: 'ale', sh: [76, 252], el: [90, 314], wr: [150, 302], pose: 'grip', thumb: -1, handAng: -38, handScale: 1.15, sleeve: true, sleeveFill: 'url(#k-shirt-ale)', acc: 'manilla', shadeSide: -1 }))};`]);
  // easter egg (EDITORIAL_TEXTOS vista 4): Chispa le sopla "Valentina" detrás de una lupa
  R.push(["  o += '<g class=\"a-float\"><use href=\"#k-chispa-viva\" x=\"622\" y=\"490\" width=\"88\" height=\"88\"/></g>';",
    "  o += '<g class=\"a-float\"><use href=\"#k-chispa-viva\" x=\"622\" y=\"490\" width=\"88\" height=\"88\"/>' +\n" +
    `    ${JS(`<g transform="translate(694 548) rotate(-24)"><path d="M0 14 L0 34" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/><path d="M0 14 L0 34" stroke="#8c5a3c" stroke-width="3.6" stroke-linecap="round"/><circle r="14" fill="#e8f6ff" fill-opacity=".35" stroke="${INK}" stroke-width="2.4"/><circle r="11.5" fill="none" stroke="#e3b23c" stroke-width="3"/><path d="M-6 -5 Q-3 -9 2 -9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/></g></g>`)};`]);
  return R;
};

/* ======================= p07-08 (1 nov 2025: SIN anillo) ======================= */
P['p07-08'] = () => {
  const R = [];
  // Super Basura: el brazo del escudo (derecho, manilla) — KIT_ARM + manga larga; la mano AGARRA el borde de la tapa
  R.push([/  al \+= P\(tube\(\[\[76, 236\], \[120, 296\], \[178, 316\]\], 36, 30\), '#262229'\);\n  al \+= '<path d="M166 304 Q160 316 166 328"[^\n]*\n/, '']);
  const shield = { who: 'ale', sh: [80, 236], el: [90, 298], wr: [140, 328], pose: 'grip', thumb: -1, handAng: -6, handScale: 1.2, acc: 'manilla' };
  R.push(["  al += lid;\n", `  al += lid;\n  // v3: KIT_ARM con manga larga; los dedos envuelven el borde de la tapa (encima del metal)\n  al += ${JS(armIK(shield) + longSleeve(shield, '#262229'))};\n`]);
  R.push(['stroke="#fff6cf" stroke-width="4" stroke-linecap="round" opacity=".55"/>', 'stroke="#fff6cf" stroke-width="4" stroke-linecap="round" opacity=".28"/>']);
  // Brujita: brazo lejano (izquierdo) a la escoba — KIT_ARM con codo + guante plateado largo; se conserva su mano plateada
  const broom = { who: 'mar', sh: [160, 236], el: [214, 274], wr: [238, 350], noHand: true, shadeSide: -1 };
  R.push([/  mw \+= P\(tube\(\[\[160, 236\], \[196, 290\], \[236, 352\]\], 28, 24\), MAR\.sh\);\n  mw \+= P\(tube\(\[\[200, 300\], \[236, 352\]\], 28, 26\), SILVER\.sh\);\n/,
    `  // v3: KIT_ARM con codo (ya no es un palo recto) + guante plateado hasta la muñeca\n  mw += ${JS(KA.arm(broom) + longSleeve(Object.assign({}, broom), '#aeb4c0', 1.02))};\n`]);
  return R;
};

/* ======================= p00-la-flor (prólogo: SIN anillo) ======================= */
// Él camina hacia la derecha con la pierna DERECHA adelante → balanceo contrario: brazo IZQUIERDO (reloj, lejano) adelante,
// brazo DERECHO (manilla, cercano) atrás. Mangas que giran con el brazo (KIT_ARM sleeve).
P['p00'] = () => {
  const R = [];
  R.push([/  ale \+= P\(tube\(\[\[146, 224\], \[166, 282\], \[176, 340\]\], 25, 21\), ALE\.sh\);\n[\s\S]*?  ale \+= P\('M169 336 C177 334 186 340 186 350[^\n]*\n/,
    `  // v3: brazo IZQUIERDO (lejano, reloj) adelante en el paso — KIT_ARM\n  ale += ${JS(KA.arm({ who: 'ale', sh: [150, 228], angU: 72, angF: 52, handAng: 8, pose: 'mitten', thumb: -1, sleeve: true, sleeveFill: 'url(#k-shirt-ale)', acc: 'reloj', shadeSide: 1 }).replace('fill="#f3d3b8"', 'fill="#e9c4a6"'))};\n`]);
  R.push([/  ale \+= P\(tube\(\[\[90, 232\], \[78, 294\], \[74, 352\]\], 25, 21\), ALE\.skin\);\n[\s\S]*?  ale \+= P\('M65 349 C61 359[^\n]*\n/,
    `  // v3: brazo DERECHO (cercano, manilla) atrás en el paso — KIT_ARM\n  ale += ${JS(KA.arm({ who: 'ale', sh: [88, 230], angU: 106, angF: 122, handAng: -6, pose: 'mitten', thumb: 1, sleeve: true, sleeveFill: 'url(#k-shirt-ale)', acc: 'manilla', shadeSide: -1 }))};\n`]);
  return R;
};

/* ======================= aplicar ======================= */
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(P);
for (const id of ids) {
  const file = id + (id === 'p00' ? '-la-flor' : '') + '.js';
  let s = fs.readFileSync(path.join(__dirname, '..', 'v3', 'antes', file), 'utf8');
  for (const [a, b] of P[id]()) {
    if (typeof a === 'string') { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${id}: fragmento encontrado ${n} veces: ${a.slice(0, 80)}`); s = s.replace(a, () => b); }
    else { const m = s.match(a); if (!m) throw new Error(`${id}: no encuentro ${a}`); s = s.replace(a, () => b); }
  }
  const out = path.join(process.env.OUT_DIR || path.join(__dirname, '..', 'escenas'), file);
  fs.writeFileSync(out, s);
  console.log('ok', id, (s.length / 1024).toFixed(1) + ' KB');
}
