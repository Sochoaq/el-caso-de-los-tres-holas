// Generador de arte/escenas/p13-14.js (ILUSTRADOR 3) — volando sobre el mundo en la Abeja Grande
const fs = require('fs');
let seed = 1314;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const R = (a, b) => a + (b - a) * rnd();
const r = n => Math.round(n * 10) / 10;
const INK = '#5b3a2a';
const ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
const MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60' };   // piel de Mar aprobada en pantalla (EDITORIAL_ARTE K6)
const OL = (w = 3) => ` stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const sway = (inner, d) => `<g class="a-sway" style="animation-delay:${r(d)}s">${inner}</g>`;

let defs = '';
defs += `<linearGradient id="s1314-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb9e0"/><stop offset=".38" stop-color="#9fd3ea"/><stop offset=".7" stop-color="#d6eef2"/><stop offset="1" stop-color="#f6f0de"/></linearGradient>`;
defs += `<linearGradient id="s1314-warm" x1="0" y1="0" x2="1" y2="0"><stop offset=".45" stop-color="#ffe6c4" stop-opacity="0"/><stop offset=".8" stop-color="#ffe0bb" stop-opacity=".3"/><stop offset="1" stop-color="#ffd7a8" stop-opacity=".42"/></linearGradient>`;
defs += `<linearGradient id="s1314-far" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9c9c2"/><stop offset=".45" stop-color="#b9cdb8"/><stop offset=".62" stop-color="#d9c3c6"/><stop offset="1" stop-color="#d8c0cc"/></linearGradient>`;
defs += `<linearGradient id="s1314-greenmt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb873"/><stop offset="1" stop-color="#4c8a4a"/></linearGradient>`;
defs += `<linearGradient id="s1314-mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e48c55"/><stop offset=".6" stop-color="#d27240"/><stop offset="1" stop-color="#b85c33"/></linearGradient>`;
defs += `<linearGradient id="s1314-ground" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fc46a"/><stop offset=".4" stop-color="#a7cf78"/><stop offset=".56" stop-color="#d9c98a"/><stop offset=".66" stop-color="#efcf96"/><stop offset="1" stop-color="#f3d6a2"/></linearGradient>`;
defs += `<linearGradient id="s1314-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fe6f2"/><stop offset=".5" stop-color="#4cc3d6"/><stop offset="1" stop-color="#1aa5b6"/></linearGradient>`;
defs += `<linearGradient id="s1314-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9dd06e"/><stop offset="1" stop-color="#5e9c48"/></linearGradient>`;
defs += `<linearGradient id="s1314-cup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fdc8a"/><stop offset=".5" stop-color="#6cc06a"/><stop offset="1" stop-color="#3f9a50"/></linearGradient>`;
defs += `<radialGradient id="s1314-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe8" stop-opacity="1"/><stop offset=".2" stop-color="#fff3c4" stop-opacity=".85"/><stop offset=".55" stop-color="#ffe6a8" stop-opacity=".3"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>`;
// flores silvestres propias (rosa, azul, amarilla) — marco 80×160 como k-flor-*
const flower = (id, pc, cc) => {
  let p = '';
  for (let i = 0; i < 5; i++) p += `<ellipse cx="40" cy="20" rx="11" ry="16" transform="rotate(${i * 72} 40 40)" fill="${pc}" stroke="${INK}" stroke-width="1.8"/>`;
  return `<symbol id="${id}" viewBox="0 0 80 160" overflow="visible"><path d="M40 160 C38 120 44 90 40 46" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M40 160 C38 120 44 90 40 46" fill="none" stroke="#5a9a40" stroke-width="3.4" stroke-linecap="round"/><path d="M41 118 C54 106 66 106 72 94 C60 94 46 102 41 118Z" fill="#6aa452" stroke="${INK}" stroke-width="1.6"/><path d="M40 134 C26 124 14 124 8 112 C20 112 34 118 40 134Z" fill="#6aa452" stroke="${INK}" stroke-width="1.6"/>${p}<circle cx="40" cy="40" r="10" fill="${cc}" stroke="${INK}" stroke-width="1.8"/><circle cx="37" cy="37" r="3" fill="#fff6c9" opacity=".8"/></symbol>`;
};
defs += flower('s1314-fy', '#ffd84a', '#f39a2b') + flower('s1314-fp', '#f4a7c0', '#f7d24a') + flower('s1314-fb', '#6c95e0', '#f7d24a');

/* ---------- CIELO ---------- */
let sky = `<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s1314-sky)"/>`;
sky += `<circle cx="1760" cy="160" r="620" fill="url(#s1314-sun)" opacity=".85"/><circle cx="1760" cy="160" r="70" fill="#fffbe8"/>`;
const cloud = (id, x, y, w, op, d, ratio) => `<g class="a-drift" style="animation-delay:${d}s"><use href="#${id}" x="${x}" y="${y}" width="${w}" height="${r(w * ratio)}" opacity="${op}"/></g>`;
let clouds = '';
// banco de nubes claro detrás del texto L (calmo)
clouds += cloud('k-nube-3', -80, -10, 760, .95, -4, 200 / 420);
clouds += cloud('k-nube-1', 380, 110, 360, .9, -18, 170 / 320);
clouds += cloud('k-nube-2', 900, 70, 300, .85, -11, 120 / 260);
clouds += cloud('k-nube-3', 1180, 230, 420, .75, -27, 200 / 420);
clouds += cloud('k-nube-1', 1520, 30, 300, .8, -33, 170 / 320);
clouds += cloud('k-nube-2', 1760, 300, 240, .7, -6, 120 / 260);
clouds += cloud('k-nube-1', 1180, 20, 260, .85, -14, 170 / 320);

/* ---------- MONTAÑAS ---------- */
let far = `<path d="M-30 520 L-30 430 C40 400 90 340 150 330 C210 322 250 380 300 370 C370 356 400 300 460 296 C530 292 560 360 640 356 C720 352 760 300 840 306 C920 312 960 370 1040 380 C1100 388 1140 420 1180 470 L1180 540 L-30 540Z" fill="#a9c6c0" opacity=".85"/>`;
far += `<path d="M1120 520 L1150 452 L1290 452 L1310 480 L1400 480 L1420 420 L1600 420 L1618 462 L1700 466 L1716 430 L1860 430 L1880 470 L2030 470 L2030 540 L1120 540Z" fill="#d9bcc6"/>`;
far += `<path d="M1150 452 L1290 452 L1294 460 L1152 460Z M1420 420 L1600 420 L1604 430 L1422 430Z M1716 430 L1860 430 L1864 440 L1718 440Z" fill="#f2dde0"/>`;
far += `<path d="M1600 420 L1618 462 L1640 464 L1622 424Z M1290 452 L1310 480 L1330 480 L1306 454Z M1860 430 L1880 470 L1900 470 L1876 432Z" fill="#b89aab" opacity=".8"/>`;
far += `<path d="M1150 520 L1170 470 L1260 470 L1275 500 L1360 500 L1380 456 L1540 456 L1560 490 L1640 494 L1660 470 L1760 470 L1776 498 L1900 500 L1920 476 L2030 476 L2030 540 L1150 540Z" fill="#e7b294" opacity=".8"/>`;
// montañas verdes (izquierda)
let mid = `<path d="M-30 600 L-30 470 C30 440 70 400 130 392 C190 384 220 430 270 428 C330 426 360 380 420 376 C490 372 520 430 590 436 C660 442 700 404 760 410 C830 416 880 470 950 480 C1010 488 1060 500 1120 520 C1150 540 1170 570 1180 600Z" fill="url(#s1314-greenmt)"/>`;
mid += `<path d="M130 392 C150 430 140 470 170 520 M420 376 C440 420 430 470 460 530 M760 410 C770 450 760 500 790 540" fill="none" stroke="#3f7a42" stroke-width="10" stroke-linecap="round" opacity=".35"/>`;
mid += `<path d="M120 400 C100 440 60 470 20 490 M410 384 C380 420 340 450 300 470" fill="none" stroke="#a6d68f" stroke-width="10" stroke-linecap="round" opacity=".4"/>`;
// mesas terracota (derecha)
mid += `<path d="M1080 600 L1080 520 C1120 500 1160 470 1200 468 L1230 440 L1380 440 L1400 470 C1440 480 1470 500 1500 498 L1520 420 L1700 420 L1720 480 C1760 490 1800 486 1840 470 L1860 452 L1960 452 L1990 480 L2030 486 L2030 600Z" fill="url(#s1314-mesa)"/>`;
mid += `<path d="M1380 440 L1230 440 L1200 468 L1215 470 L1240 452 L1380 452Z M1700 420 L1520 420 L1500 498 L1512 498 L1530 432 L1700 432Z" fill="#f6b07a" opacity=".7"/>`;
mid += `<path d="M1236 456 L1376 456 M1240 474 L1390 474 M1526 438 L1696 438 M1522 458 L1700 458 M1530 478 L1712 478 M1864 466 L1956 466" stroke="#f2a774" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
mid += `<path d="M1440 500 L1470 470 L1500 500 L1520 560 L1430 560Z" fill="#9a4a28" opacity=".55"/>`;
mid += `<path d="M1700 420 L1720 480 C1740 486 1760 488 1780 486 L1760 430Z M1380 440 L1400 470 L1430 476 L1410 446Z" fill="#a54e2a" opacity=".45"/>`;

/* ---------- SUELO: valle verde → desierto, con río ---------- */
let ground = `<path d="M-30 1030 L-30 560 C200 548 420 556 620 552 C820 548 1000 560 1200 556 C1500 550 1750 556 2030 552 L2030 1030Z" fill="url(#s1314-ground)"/>`;
// dunas suaves y estratos
ground += `<path d="M1180 640 C1320 610 1460 628 1600 612 C1760 594 1900 610 2030 600 L2030 640 C1880 650 1720 640 1560 656 C1420 668 1300 660 1180 676Z" fill="#e8b97c" opacity=".55"/>`;
ground += `<path d="M1260 760 C1460 730 1700 740 2030 724 L2030 760 C1760 770 1500 770 1260 790Z" fill="#f7deae" opacity=".7"/>`;
// colinas verdes con pinos (izquierda media)
ground += `<path d="M-30 612 C150 584 300 592 450 614 C620 638 760 612 900 602 C1020 594 1120 612 1210 650 C1250 668 1280 692 1296 724 L-30 724Z" fill="#7fb862"/>`;
ground += `<path d="M-30 690 C200 662 420 670 620 694 C800 714 960 706 1070 720 C1130 730 1170 756 1190 800 L-30 820Z" fill="#6ea957"/>`;
// río: nace entre las mesas y baja serpenteando hacia el centro
const river = `M1460 560 C1440 590 1380 600 1350 630 C1310 668 1380 700 1330 740 C1280 780 1150 790 1120 850 C1096 900 1150 960 1120 1040 L1260 1040 C1270 970 1220 910 1250 870 C1290 820 1400 800 1430 750 C1470 690 1400 660 1440 628 C1470 606 1490 584 1480 560Z`;
ground += `<path d="${river}" fill="url(#s1314-river)"/>`;
ground += `<path d="M1458 566 C1430 600 1372 612 1350 640 C1330 670 1392 704 1346 744 M1130 860 C1110 910 1150 960 1134 1030" fill="none" stroke="#e9fbff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
// orillas verdes del río (oasis)
ground += `<path d="M1300 640 C1280 670 1300 700 1290 730 C1240 770 1130 780 1090 840 L1060 840 C1100 760 1220 750 1270 720 C1290 690 1270 660 1300 640Z" fill="#8cc06a" opacity=".8"/>`;
ground += `<path d="M1500 580 C1480 620 1470 650 1490 690 C1470 740 1420 780 1330 820 L1310 810 C1400 770 1450 730 1460 690 C1440 650 1460 610 1480 576Z" fill="#9bc777" opacity=".7"/>`;

// pinos en las colinas verdes
let pines = '';
[[70, 560, 70], [140, 548, 84], [230, 572, 64], [520, 590, 66], [600, 574, 80], [690, 592, 60], [870, 600, 70], [940, 612, 58], [320, 600, 56]].forEach(([x, y, w]) => {
  pines += `<use href="#k-pino" x="${x - w / 2}" y="${r(y - w * 1.8 + 60)}" width="${w}" height="${r(w * 1.8)}"/>`;
});
// cactus del desierto (fuera de la zona de texto R)
let cacti = '';
[[1250, 650, 70], [1560, 640, 80], [1650, 715, 120], [1780, 660, 74], [1880, 706, 104], [1470, 700, 90], [1390, 610, 50], [1700, 600, 46]].forEach(([x, y, h], i) => {
  cacti += sway(`<use href="#k-cactus" x="${r(x - h / 3)}" y="${r(y - h)}" width="${r(h * 2 / 3)}" height="${h}"/>`, -i * .9);
});
// cactus grandes en el borde derecho (enmarcan)
cacti += `<use href="#k-cactus" x="1930" y="560" width="160" height="240"/>`;
cacti += sway(`<use href="#k-cactus" x="1690" y="470" width="180" height="270"/>`, -2.2);
// piedras
let rocks = '';
[].forEach(([x, y, w, h]) => {
  rocks += `<path d="M${x - w / 2} ${y} C${x - w / 2} ${y - h * .5} ${x - w * .35} ${y - h * .8} ${x - w * .3} ${y - h} L${x + w * .3} ${y - h} C${x + w * .35} ${y - h * .8} ${x + w / 2} ${y - h * .5} ${x + w / 2} ${y}Z" fill="#d97b43" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  rocks += `<path d="M${x + w * .1} ${y - h + 4} L${x + w * .3} ${y - h + 4} C${x + w * .4} ${y - h * .6} ${x + w * .44} ${y - h * .3} ${x + w * .44} ${y - 2} L${x + w * .14} ${y - 2}Z" fill="#a9552c" opacity=".55"/>`;
  rocks += `<path d="M${x - w * .44} ${y - h * .3} h${w * .88} M${x - w * .4} ${y - h * .6} h${w * .8}" stroke="#f2a774" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
});
for (let i = 0; i < 26; i++) { const x = R(1200, 2000), y = R(600, 760); if (x > 1370 && y > 700) continue; rocks += `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(R(6, 12))}" ry="${r(R(4, 7))}" fill="#9aa86a" opacity=".8"/>`; }
[[1700, 760, 30], [1420, 700, 20], [1880, 740, 24]].forEach(([x, y, s]) => rocks += `<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s * .55}" fill="#c98a5a"/><ellipse cx="${x - s * .2}" cy="${y - s * .2}" rx="${s * .6}" ry="${s * .3}" fill="#e7b183" opacity=".7"/>`);

/* ---------- PRIMER PLANO IZQUIERDO: loma con flores grandes (como la referencia) ---------- */
let hill = `<path d="M-30 1040 L-30 800 C120 770 300 780 480 810 C640 836 800 850 980 900 L1010 1040Z" fill="url(#s1314-hill)"/>`;
hill += `<path d="M-30 820 C120 792 300 800 480 828 C640 852 800 866 980 912" fill="none" stroke="#c4e89a" stroke-width="6" stroke-linecap="round" opacity=".55"/>`;
for (let i = 0; i < 40; i++) { const x = R(0, 960), y = R(840, 1000); hill += `<use href="#k-pasto" x="${r(x)}" y="${r(y)}" width="${r(R(40, 70))}" height="${r(R(20, 34))}" opacity=".8"/>`; }
let flowers = '';
[['s1314-fy', 120, 1010, 210], ['s1314-fp', 640, 1000, 150], ['s1314-fb', 760, 1020, 170], ['s1314-fb', 860, 1010, 140], ['k-flor-blanca', 450, 1000, 120], ['s1314-fp', 560, 1010, 120], ['s1314-fy', 300, 1010, 130], ['k-flor-lila', 380, 1000, 110], ['k-flor-blanca', 940, 1000, 100], ['s1314-fb', 30, 1000, 120]].forEach(([id, x, base, h], i) => {
  flowers += `<g transform="translate(${x} ${base})">${sway(`<use href="#${id}" x="${-h / 4}" y="${-h}" width="${h / 2}" height="${h}"/>`, -i * .7)}</g>`;
});
// girasol grande en la esquina (rima con el clímax)
flowers += `<g transform="translate(-10 1040) rotate(10)">${sway(`<path d="M0 0 C-4 -120 6 -220 0 -330" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0 C-4 -120 6 -220 0 -330" fill="none" stroke="#5a9a40" stroke-width="9" stroke-linecap="round"/><use href="#k-hoja-girasol" width="120" height="150" transform="translate(0 -170) rotate(60) translate(-60 -146)"/><use href="#k-girasol-34" x="-110" y="-440" width="220" height="220"/>`, -1.2)}</g>`;

/* ---------- LA ABEJA GRANDE con los dos ---------- */
// v3 (ilustrador v3_B): brazos con el estándar KIT_ARM (arte/brazo.js); ya no hay tubos de trazo.
// Lectura de muñecas: Mar tiene el torso de frente/3/4 → el brazo a la IZQUIERDA de la pantalla es su DERECHO
// (pulsera morada) y alza el vaso; el de la DERECHA de la pantalla es su IZQUIERDO (moña negra + anillo de flor:
// ya son novios, 6 dic 2025) y rodea la cintura de él por delante, con la palma abierta sobre su camiseta.
global.window = global.window || {};
require(require('path').join(__dirname, '..', 'brazo.js'));
const KA = window.KIT_ARM;
// marco de la abeja 640×520 (k-abeja-*): lomo/asientos x 170–350, y≈262
const BX = 180, BY = 392, SB = 1.15, ROT = -5;
const sR = .74;
const Ao = [226, -38];   // origen (marco cabeza) de Alejandro dentro del marco de la abeja
const Mo = [146, -34];   // origen de Mar: pegada a la espalda de él (en v2 estaba en 124 y quedaba aire entre los dos)
// coordenadas de cuerpo de Alejandro → coordenadas de cuerpo de Mar (misma escala sR)
const ale2mar = q => [q[0] + (Ao[0] - Mo[0]) / sR, q[1] + (Ao[1] - Mo[1]) / sR];
// cuerpo de Mar sentada (marco 240×440, cuello 120,20) SIN brazos (los pone KIT_ARM)
const marSit = (() => {
  const C = MAR; let o = '';
  // bota y pantorrilla colgando
  o += `<path d="M190 226 L210 226 L210 262 L192 262Z" fill="${C.skin}"${OL()}/>`;
  o += `<path d="M188 256 L212 256 C213 270 214 284 216 292 C228 292 240 298 240 308 L186 310 C184 296 186 272 188 256Z" fill="#231c22"${OL()}/><path d="M184 306 L242 304 L242 314 C242 317 240 318 236 318 L188 318 C184 318 183 314 184 306Z" fill="#120d10"${OL()}/>`;
  // falda sobre el muslo (ondeando por el viento hacia atrás)
  o += `<path d="M88 150 C100 156 140 158 152 150 C162 172 178 190 204 200 C222 208 226 226 212 234 C184 242 140 244 100 238 C80 240 56 246 40 236 C56 228 70 222 80 212 C84 190 86 166 88 150Z" fill="url(#k-dress-mar)"${OL()}/>`;
  o += `<path d="M150 170 C170 196 196 208 214 214 M120 186 C150 206 180 220 206 228 M60 232 C74 226 84 218 92 206" fill="none" stroke="#3d333b" stroke-width="1.8" stroke-linecap="round"/>`;
  // cuello + corpiño
  o += `<path d="M110 2 L130 2 L131 44 Q120 51 109 44Z" fill="${C.skin}"${OL()}/><path d="M110.5 3 L129.5 3 L130 24 Q120 31 110 24Z" fill="${C.sh}" opacity=".85"/>`;
  o += `<path d="M94 42 L105 40 C110 54 116 61 123 61 C130 60 135 53 139 40 L150 42 C154 56 156 72 153 92 C151 112 150 132 152 152 C136 160 104 160 88 152 C90 132 92 112 90 92 C88 72 90 56 94 42Z" fill="url(#k-dress-mar)"${OL()}/>`;
  o += `<path d="M109 44 Q122 66 135 44" fill="none" stroke="#e3b23c" stroke-width="1.3"/><circle cx="122" cy="56" r="2" fill="#f3cf6a" stroke="#a57a1c" stroke-width=".8"/>`;
  return o;
})();
// vaso verde de jugo de cactus (pajita, rodaja de cactus con flor, hielos) — versión pulida a mano de la escena
const cup = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M2 -46 L8 -92" stroke="#faf7ef" stroke-width="5.5" stroke-linecap="round"/><path d="M2 -46 L8 -92" stroke="#e27d60" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="5.5 5"/><path d="M-21 -56 L21 -56 L15 9 C14 15 -14 15 -15 9Z" fill="url(#s1314-cup)"${OL(2.8)}/><path d="M-20 -48 L20 -48 L18 -35 L-18 -35Z" fill="#d9f9c2" opacity=".78"/><ellipse cx="0" cy="-56" rx="21" ry="4.5" fill="#e9ffdc" stroke="${INK}" stroke-width="2.2"/><rect x="-7" y="-44" width="10" height="9" rx="2" fill="#e8ffea" opacity=".55" transform="rotate(14 -2 -39)"/><rect x="3" y="-42" width="9" height="8" rx="2" fill="#e8ffea" opacity=".5" transform="rotate(-12 7 -38)"/><path d="M-13 -32 L-9 4" stroke="#f0ffe8" stroke-width="4.2" stroke-linecap="round" opacity=".82"/><g transform="translate(17 -58)"><circle r="12" fill="#82cf6a" stroke="${INK}" stroke-width="2.2"/><circle r="8" fill="#cef2b4"/><path d="M-4 -2 l2 1 M3 -3 l1 2 M0 4 l1 -2" stroke="#4f8a3a" stroke-width="1.5" stroke-linecap="round"/><circle cx="6" cy="-10" r="3.4" fill="#f1889d" stroke="${INK}" stroke-width="1.4"/></g></g>`;
// BRAZO DERECHO de Mar (pulsera morada): alzado con el vaso, codo afuera, mano en agarre alrededor del vaso
const RAISE = { sh: [97, 54], el: [50, 18], wr: [44, -38], cup: [50, -44, 6], handAng: 72, thumb: 1 };
const marRaise = (() => {
  let o = cup(...RAISE.cup);   // el vaso va DETRÁS de los dedos: el puño lo envuelve
  o += KA.arm({ who: 'mar', sh: RAISE.sh, el: RAISE.el, wr: RAISE.wr, pose: 'grip', thumb: RAISE.thumb, handAng: RAISE.handAng, acc: 'pulsera', shadeSide: -1 });
  return o;
})();
// BRAZO IZQUIERDO de Mar (moña + anillo): rodea la cintura de él por delante; se pinta DESPUÉS de él
const HUG = { sh: [148, 54], el: [72, 112], wr: [124, 124], handAng: 4, thumb: -1 };   // el y wr en coordenadas de cuerpo de ÉL
const marHug = KA.arm({ who: 'mar', sh: HUG.sh, el: ale2mar(HUG.el), wr: ale2mar(HUG.wr), pose: 'open', thumb: HUG.thumb, handAng: HUG.handAng, acc: 'mona', ring: true });
// bombín de "Watson" en la cabeza de la Abeja Grande (guiño Holmes, vista 8) — marco de la abeja
const bombin = `<g transform="translate(476 236) rotate(-8)"><ellipse cx="0" cy="0" rx="40" ry="9" fill="#2b2326" stroke="${INK}" stroke-width="3"/><path d="M-25 -2 C-26 -26 -14 -36 0 -36 C14 -36 26 -26 25 -2 C14 3 -14 3 -25 -2Z" fill="#3a3034" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-24 -8 C-12 -4 12 -4 24 -8 L25 -2 C14 3 -14 3 -25 -2Z" fill="#c9433d"/><path d="M-14 -26 C-10 -31 -4 -33 2 -33" fill="none" stroke="#6a5c62" stroke-width="3" stroke-linecap="round"/></g>`;
const riders = `
  <!--s1314-jinetes-->
  <g transform="translate(${Mo[0]} ${Mo[1]}) scale(${sR})">
    <g transform="translate(-20 0) rotate(-10 120 140)"><use href="#k-mar-hair-back" width="240" height="480"/></g>
    <g transform="translate(0 172)">${marSit}</g>
    <use href="#k-mar-head-34-sonrisa" width="240" height="280"/>
    <g transform="translate(0 172)">${marRaise}</g>
  </g>
  <g transform="translate(${Ao[0]} ${Ao[1]}) scale(${sR})">
    <use href="#k-ale-body-sit" y="172" width="240" height="440"/>
    <use href="#k-ale-head-34-feliz" width="240" height="280"/>
  </g>
  <g transform="translate(${Mo[0]} ${Mo[1]}) scale(${sR})"><g transform="translate(0 172)">${marHug}</g></g>
  <!-- el brazo de ella pasa POR DEBAJO del brazo cercano de él: se repinta solo ese brazo del kit, recortado -->
  <clipPath id="s1314-brazo-ale"><path transform="translate(0 172)" d="M60 60 L99 68 L99 100 L97 126 L104 144 L96 162 L80 166 L62 142Z"/></clipPath>
  <g transform="translate(${Ao[0]} ${Ao[1]}) scale(${sR})"><g clip-path="url(#s1314-brazo-ale)"><use href="#k-ale-body-sit" y="172" width="240" height="440"/></g></g>
  ${bombin}
  <!--/s1314-jinetes-->`;
const bee = `<g transform="translate(${BX} ${BY}) rotate(${ROT}) scale(${SB})"><g class="a-float">
  <g class="a-flap"><use href="#k-abeja-ala-atras" width="640" height="520"/></g>
  <g class="a-flap" style="animation-delay:-.08s"><use href="#k-abeja-ala-frente" width="640" height="520"/></g>
  <g filter="url(#k-fig)"><use href="#k-abeja-cuerpo" width="640" height="520"/>${riders}</g>
</g></g>`;
// estela de vuelo: remolinos de viento y polen dorado detrás de la abeja
let trail = '';
trail += `<path d="M120 640 C60 600 0 610 -40 640" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
trail += `<path d="M150 560 C90 520 30 530 -20 520" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
trail += `<path d="M110 720 C70 700 30 706 0 720" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".45"/>`;
for (let i = 0; i < 22; i++) {
  const t = i / 22, x = 220 - t * 260 + R(-20, 20), y = 600 + Math.sin(t * 6) * 40 + R(-30, 30);
  trail += `<g class="a-twinkle" style="animation-delay:-${r(R(0, 3))}s"><circle cx="${r(x)}" cy="${r(y)}" r="${r(R(2, 5))}" fill="#ffe08a"/><circle cx="${r(x)}" cy="${r(y)}" r="${r(R(6, 12))}" fill="#fff3c4" opacity=".35"/></g>`;
}
// sombra de la abeja en las colinas
const shadow = `<ellipse cx="560" cy="905" rx="230" ry="26" fill="#2f5a26" opacity=".18" filter="url(#k-blur8)"/>`;
// pájaros lejanos
let birds = '';
[[1380, 200, 1], [1430, 230, .8], [1340, 250, .7], [1620, 330, .7]].forEach(([x, y, s], i) => birds += `<g class="a-float" style="animation-delay:-${i}s"><path transform="translate(${x} ${y}) scale(${s})" d="M-16 0 Q-8 -10 0 0 Q8 -10 16 0" fill="none" stroke="#6b5a50" stroke-width="3" stroke-linecap="round"/></g>`);
// destellos del río
let glints = '';
[[1360, 660], [1300, 760], [1180, 850], [1150, 960]].forEach(([x, y], i) => glints += `<g class="a-twinkle" style="animation-delay:-${i * .7}s"><use href="#k-destello" x="${x - 12}" y="${y - 12}" width="24" height="24"/></g>`);

const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>${defs}</defs>
<g filter="url(#k-gouache)">${sky}</g>
${clouds}
${birds}
<g filter="url(#k-gouache-lite)">${far}</g>
<g filter="url(#k-gouache)">${mid}</g>
<g filter="url(#k-gouache-lite)">${ground}${rocks}</g>
<g filter="url(#k-soft)" opacity=".95">${pines}</g>
${cacti}
${glints}
${shadow}
<g filter="url(#k-gouache-lite)">${hill}</g>
${trail}
<!-- la Abeja Grande con los dos (ella con el vaso verde de jugo de cactus) -->
${bee}
${flowers}
<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
const js = `// p13-14 — Volando sobre el mundo: montañas verdes que se vuelven desierto. ILUSTRADOR 3.\n(window.ESCENAS = window.ESCENAS || {})['p13-14'] = \`\n${out}\`;\n`;
/* v3: la escena se pulió a mano después de generarse (fondo, río, vaso…). Para no perder ese pulido, el generador
   SOLO reescribe el bloque de jinetes marcado con <!--s1314-jinetes--> … <!--/s1314-jinetes-->.
   FULL=1 escribe la escena completa (versión del generador, SIN el pulido a mano del fondo). OUT=ruta cambia el destino. */
const DEST = process.env.OUT || 'C:/Users/DELL/Cuento_Aniversario/arte/escenas/p13-14.js';
if (process.env.FULL) { fs.writeFileSync(DEST, js); console.log('ok FULL', (js.length / 1024).toFixed(1) + ' KB'); }
else {
  let cur = fs.readFileSync(process.env.SRC || 'C:/Users/DELL/Cuento_Aniversario/arte/escenas/p13-14.js', 'utf8');
  const A = '\n  <!--s1314-jinetes-->', B = '<!--/s1314-jinetes-->';
  let i = cur.indexOf(A), j;
  if (i >= 0) j = cur.indexOf(B, i) + B.length;
  else { // primera vez: bloque de jinetes del generador v2
    i = cur.indexOf('\n  <g transform="translate(124 -34) scale(0.74)">');
    j = cur.indexOf('</g>\n</g></g>', i);   // conserva el </g> que cierra el grupo k-fig
  }
  if (i < 0 || j <= i) throw new Error('no encuentro el bloque de jinetes');
  cur = cur.slice(0, i) + riders + cur.slice(j);
  fs.writeFileSync(DEST, cur);
  console.log('ok (bloque de jinetes)', (cur.length / 1024).toFixed(1) + ' KB');
}
