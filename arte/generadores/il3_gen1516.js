// Generador de arte/escenas/p15-16.js (ILUSTRADOR 3) — muchas aventuras: teatro, comida rica, deporte, candado
const fs = require('fs');
let seed = 1516;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const R = (a, b) => a + (b - a) * rnd();
const r = n => Math.round(n * 10) / 10;
const INK = '#5b3a2a';
const ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
const MAR = { skin: '#dfba9d', sh: '#c39576', sh2: '#a87c60' };   // piel de Mar aprobada en pantalla (EDITORIAL_ARTE K6)
const OL = (w = 3) => ` stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const tube = (d, w, fill, ow = 3) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + ow * 2}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sway = (inner, d) => `<g class="a-sway" style="animation-delay:${r(d)}s">${inner}</g>`;
const anim = (cls, inner, d) => `<g class="${cls}" style="animation-delay:${r(d)}s">${inner}</g>`;

let defs = '';
defs += `<linearGradient id="s1516-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde8cc"/><stop offset=".45" stop-color="#f9d29a"/><stop offset=".8" stop-color="#f4b96a"/><stop offset="1" stop-color="#ee9f55"/></linearGradient>`;
defs += `<linearGradient id="s1516-skyv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1dc" stop-opacity=".7"/><stop offset=".5" stop-color="#fff1dc" stop-opacity="0"/></linearGradient>`;
defs += `<linearGradient id="s1516-curt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f3418"/><stop offset=".25" stop-color="#c2532c"/><stop offset=".5" stop-color="#d97b43"/><stop offset=".75" stop-color="#b44a26"/><stop offset="1" stop-color="#8f3418"/></linearGradient>`;
defs += `<pattern id="s1516-folds" width="44" height="1000" patternUnits="userSpaceOnUse"><rect width="44" height="1000" fill="url(#s1516-curt)"/></pattern>`;
defs += `<linearGradient id="s1516-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2a967"/><stop offset="1" stop-color="#f3cf94"/></linearGradient>`;
defs += `<linearGradient id="s1516-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#f5c341"/><stop offset="1" stop-color="#c98a1c"/></linearGradient>`;
defs += `<linearGradient id="s1516-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e0" stop-opacity=".0"/><stop offset=".25" stop-color="#fff8e0" stop-opacity=".45"/><stop offset="1" stop-color="#fff3c4" stop-opacity=".15"/></linearGradient>`;
defs += `<radialGradient id="s1516-spot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe8" stop-opacity=".9"/><stop offset=".6" stop-color="#fff0c0" stop-opacity=".35"/><stop offset="1" stop-color="#ffe6a0" stop-opacity="0"/></radialGradient>`;
defs += `<radialGradient id="s1516-cloud" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#fff4e6"/><stop offset="1" stop-color="#f2d6c8"/></radialGradient>`;
defs += `<radialGradient id="s1516-plate" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#f4efe8"/><stop offset="1" stop-color="#ddd3c6"/></radialGradient>`;
defs += `<filter id="s1516-cl" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="6"/><feOffset dy="8"/><feComponentTransfer><feFuncA type="linear" slope=".25"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
// girasol del público con gafitas de ópera (impertinentes): mira hacia arriba a la derecha (marco 200×260)
defs += `<symbol id="s1516-fan" viewBox="0 0 200 260" overflow="visible">
  <path d="M100 260 C98 220 104 180 100 150" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M100 260 C98 220 104 180 100 150" fill="none" stroke="#5a9a40" stroke-width="8" stroke-linecap="round"/>
  <use href="#k-girasol-34" x="0" y="0" width="200" height="200" transform="rotate(-14 100 100)"/>
  <path d="M100 200 C120 180 136 160 150 130" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M100 200 C120 180 136 160 150 130" fill="none" stroke="#6aa452" stroke-width="6" stroke-linecap="round"/>
  <path d="M150 130 L156 104" stroke="#a67412" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(152 90) rotate(-14) scale(1.5)"><circle cx="-12" cy="0" r="11" fill="#dff3fb" stroke="#a67412" stroke-width="4.5"/><circle cx="12" cy="0" r="11" fill="#dff3fb" stroke="#a67412" stroke-width="4.5"/><path d="M-2 0 h4" stroke="#a67412" stroke-width="4"/><path d="M-16 -4 a5 5 0 0 1 5 -4 M8 -4 a5 5 0 0 1 5 -4" stroke="#fff" stroke-width="2" fill="none"/></g>
  <use href="#k-hoja-girasol" width="120" height="150" transform="translate(98 230) rotate(-60) scale(.5) translate(-60 -146)"/>
</symbol>`;

/* ---------- FONDO: telón de fondo pintado (cielo de atardecer miel) ---------- */
let bg = `<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s1516-sky)"/><rect x="-30" y="-30" width="2060" height="700" fill="url(#s1516-skyv)"/>`;
bg += `<circle cx="1000" cy="420" r="520" fill="url(#s1516-spot)" opacity=".6"/>`;
// colinas pintadas del telón (planas, de escenografía)
bg += `<path d="M-30 700 C200 620 400 640 600 600 C800 560 1000 620 1200 590 C1400 560 1600 600 1800 570 C1900 556 1980 560 2030 566 L2030 800 L-30 800Z" fill="#e9a35f" opacity=".75"/>`;
bg += `<path d="M-30 740 C260 690 520 710 760 680 C1000 650 1300 700 1560 670 C1760 650 1900 660 2030 650 L2030 800 L-30 800Z" fill="#d9874a" opacity=".7"/>`;
let skyClouds = '';
[[260, 330, 260, -6], [1350, 120, 240, -19], [700, 180, 200, -29]].forEach(([x, y, w, d]) => skyClouds += `<g class="a-drift" style="animation-delay:${d}s"><use href="#k-nube-atardecer" x="${x}" y="${y}" width="${w}" height="${r(w * 170 / 320)}" opacity=".8"/></g>`);
// estrellitas del telón
let stars = '';
[[880, 120], [1060, 210], [1240, 80], [760, 300], [1450, 330], [560, 380]].forEach(([x, y], i) => stars += anim('a-twinkle', `<use href="#k-estrella" x="${x - 16}" y="${y - 16}" width="32" height="32"/>`, -i * .5));

/* ---------- ESCENARIO ---------- */
let floor = `<path d="M-30 780 L2030 780 L2030 1030 L-30 1030Z" fill="url(#s1516-floor)"/>`;
for (let i = -12; i <= 12; i++) { const x0 = 1000 + i * 70, x1 = 1000 + i * 200; floor += `<path d="M${x0} 780 L${x1} 1030" stroke="#c98a4e" stroke-width="2" opacity=".45"/>`; }
[812, 856, 916, 990].forEach(y => floor += `<path d="M-30 ${y} L2030 ${y}" stroke="#c98a4e" stroke-width="2" opacity=".35"/>`);
floor += `<path d="M-30 780 L2030 780" stroke="#9e5a2c" stroke-width="6"/><path d="M-30 786 L2030 786" stroke="#ffe0a8" stroke-width="2" opacity=".7"/>`;
// candilejas (luces del borde del escenario) — solo fuera de la zona de texto R
let footlights = '';
for (let x = 220; x < 1340; x += 110) footlights += `<g transform="translate(${x} 792)"><ellipse cx="0" cy="0" rx="22" ry="8" fill="#7a4a26"/>${anim('a-glow', `<circle cx="0" cy="-6" r="26" fill="url(#k-lamp)"/>`, -x / 300)}<ellipse cx="0" cy="-4" rx="9" ry="6" fill="#fff6d8"/></g>`;

// telones laterales y bambalina
const curtainL = `<path d="M-30 -30 L58 -30 C62 160 76 320 128 470 C116 520 120 560 140 620 C150 700 120 860 92 1030 L-30 1030Z" fill="url(#s1516-folds)"${OL(4)}/>
  <path d="M20 -30 C20 200 30 380 40 500 M44 -30 C48 200 66 380 90 490 M70 560 C80 700 70 880 50 1030 M120 640 C124 760 104 900 80 1030" fill="none" stroke="#7a2a12" stroke-width="5" opacity=".5"/>
  <path d="M32 -30 C34 200 44 380 62 500" fill="none" stroke="#f08b55" stroke-width="5" opacity=".45"/>
  <path d="M40 500 C80 520 120 520 150 500 C160 520 150 548 136 552 C100 560 60 552 34 536Z" fill="url(#s1516-gold)"${OL(3)}/>
  <path d="M146 520 C160 560 154 600 150 640" stroke="#c98a1c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M140 636 L160 636 L166 680 L134 680Z" fill="url(#s1516-gold)"${OL(2.6)}/>`;
const curtainR = `<g transform="translate(2000 0) scale(-1 1)">${curtainL.replace('C150 700 120 860 92 1030', 'C140 700 70 860 46 1030').replace('M70 560 C80 700 70 880 50 1030 M120 640 C124 760 104 900 80 1030', 'M70 560 C76 700 56 880 30 1030')}</g>`;
let valance = `<path d="M-30 -30 L2030 -30 L2030 26`;
for (let x = 2030; x >= -30; x -= 85) valance += ` Q${x - 42} 56 ${x - 85} 26`;
valance += ` Z" fill="#b44a26"${OL(4)}/>`;
valance += `<path d="M-30 22 L2030 22" stroke="url(#s1516-gold)" stroke-width="6"/>`;
for (let x = 12; x < 2000; x += 85) valance += `<circle cx="${x}" cy="44" r="4.5" fill="#f5c341" stroke="#a67412" stroke-width="1.5"/>`;

/* ---------- CAMINO DE NUBES ---------- */
const pathPts = [[100, 780], [380, 690], [700, 640], [1000, 628], [1300, 640], [1560, 600], [1760, 540], [2060, 470]];
let cloudPath = '';
{
  // banda base + borlas (círculos a lo largo)
  let top = 'M' + pathPts.map(p => `${p[0]} ${p[1] - 40}`).join(' L'), bot = pathPts.slice().reverse().map(p => `${p[0]} ${p[1] + 34}`).join(' L');
  cloudPath += `<path d="${top} L${bot}Z" fill="url(#s1516-cloud)"/>`;
  for (let i = 0; i < pathPts.length - 1; i++) {
    const [x0, y0] = pathPts[i], [x1, y1] = pathPts[i + 1];
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 46);
    for (let j = 0; j < n; j++) {
      const t = j / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      cloudPath += `<circle cx="${r(x + R(-8, 8))}" cy="${r(y - 34 + R(-6, 4))}" r="${r(R(30, 44))}" fill="url(#s1516-cloud)"/>`;
      cloudPath += `<circle cx="${r(x + R(-8, 8))}" cy="${r(y + 26 + R(-4, 6))}" r="${r(R(26, 38))}" fill="#f6e2d6"/>`;
    }
  }
}

/* ---------- PLATO GIGANTE con cubiertos que bailan (comida rica) ---------- */
let plate = '';
{
  const cx = 520, cy = 560;
  plate += `<ellipse cx="${cx + 8}" cy="${cy + 92}" rx="210" ry="40" fill="#8a4a24" opacity=".2"/>`;
  plate += `<ellipse cx="${cx}" cy="${cy}" rx="230" ry="120" fill="url(#s1516-plate)"${OL(3.5)}/>`;
  plate += `<ellipse cx="${cx}" cy="${cy - 6}" rx="170" ry="84" fill="#fbf7f1" stroke="#d9cdbd" stroke-width="3"/>`;
  plate += `<ellipse cx="${cx}" cy="${cy - 2}" rx="226" ry="116" fill="none" stroke="#6c95e0" stroke-width="3" stroke-dasharray="10 8" opacity=".55"/>`;
  // espaguetis con salsa, albóndigas y albahaca
  let pasta = '';
  for (let i = 0; i < 26; i++) { const a = R(0, Math.PI * 2), rr = R(10, 100); const x = cx + Math.cos(a) * rr, y = cy - 20 + Math.sin(a) * rr * .45; pasta += `<path d="M${r(x - 30)} ${r(y)} q15 -14 30 0 t30 0" fill="none" stroke="#f3cf6a" stroke-width="7" stroke-linecap="round"/>`; }
  plate += `<ellipse cx="${cx}" cy="${cy - 24}" rx="130" ry="56" fill="#f0c55a"${OL(2.6)}/>` + pasta;
  plate += `<path d="M${cx - 80} ${cy - 40} C${cx - 40} ${cy - 76} ${cx + 50} ${cy - 76} ${cx + 90} ${cy - 36} C${cx + 60} ${cy - 10} ${cx - 50} ${cy - 10} ${cx - 80} ${cy - 40}Z" fill="#d9472b" opacity=".9"${OL(2.4)}/>`;
  [[cx - 40, cy - 46], [cx + 28, cy - 50], [cx - 4, cy - 30]].forEach(([x, y]) => plate += `<circle cx="${x}" cy="${y}" r="20" fill="#8c4a2a"${OL(2.4)}/><circle cx="${x - 6}" cy="${y - 6}" r="5" fill="#c27a54"/>`);
  [[cx + 6, cy - 72, -20], [cx + 22, cy - 66, 30]].forEach(([x, y, a]) => plate += `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 C-8 -10 -6 -20 0 -24 C6 -20 8 -10 0 0Z" fill="#5fae4a"${OL(2)}/>`);
  // vapor
  plate += `<path d="M${cx - 30} ${cy - 90} c-10 -20 10 -30 0 -50 M${cx + 10} ${cy - 96} c-10 -20 10 -30 0 -50 M${cx + 50} ${cy - 86} c-10 -20 10 -30 0 -50" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
}
// cubiertos bailarines con carita (tenedor, cuchillo, cuchara)
const face = (x, y) => `<circle cx="${x - 5}" cy="${y}" r="2.6" fill="${INK}"/><circle cx="${x + 5}" cy="${y}" r="2.6" fill="${INK}"/><path d="M${x - 4} ${y + 6} q4 4 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="${x - 9}" cy="${y + 5}" rx="3" ry="2" fill="#f29b9b" opacity=".7"/><ellipse cx="${x + 9}" cy="${y + 5}" rx="3" ry="2" fill="#f29b9b" opacity=".7"/>`;
const limbs = (y0, y1, kick) => `<path d="M-8 ${y0} l-22 -18 M8 ${y0} l22 -22 M-4 ${y1} l-10 ${24 + kick} M4 ${y1} l16 ${18 - kick}" stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
const fork = `<g>${limbs(60, 150, 6)}<path d="M-12 -40 L-12 0 M-4 -40 L-4 0 M4 -40 L4 0 M12 -40 L12 0" stroke="#c9ccd1" stroke-width="5" stroke-linecap="round"/><path d="M-14 -4 C-14 14 -8 24 -6 30 L-5 150 C-5 156 5 156 5 150 L6 30 C8 24 14 14 14 -4Z" fill="#dfe2e6"${OL(2.6)}/>${face(0, 70)}</g>`;
const knife = `<g>${limbs(66, 150, -6)}<path d="M-8 -50 C8 -40 12 0 10 36 L-8 36Z" fill="#e6e8ec"${OL(2.6)}/><rect x="-9" y="36" width="18" height="118" rx="8" fill="#b98a5a"${OL(2.6)}/>${face(0, 76)}</g>`;
const spoon = `<g>${limbs(64, 150, 4)}<ellipse cx="0" cy="-16" rx="18" ry="26" fill="#dfe2e6"${OL(2.6)}/><ellipse cx="-4" cy="-22" rx="7" ry="10" fill="#fff" opacity=".7"/><path d="M-5 8 L-5 150 C-5 156 5 156 5 150 L5 8Z" fill="#dfe2e6"${OL(2.6)}/>${face(0, 72)}</g>`;
let cutlery = '';
cutlery += `<g transform="translate(230 500) rotate(-16) scale(1.2)">${anim('a-bob', fork, -.5)}</g>`;
cutlery += `<g transform="translate(820 500) rotate(14) scale(1.2)">${anim('a-bob', knife, -2.5)}</g>`;
cutlery += `<g transform="translate(700 350) rotate(-8) scale(.95)">${anim('a-float', spoon, -1.2)}</g>`;
// notas musicales (dibujadas)
const note = (x, y, s, d) => anim('a-float', `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="10" ry="7.5" transform="rotate(-20)" fill="#7a2a12"/><path d="M9 -3 L9 -44 L26 -36" stroke="#7a2a12" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`, d);
let notes = '';
let confetti = '';
for (let i = 0; i < 34; i++) { const x = R(260, 1760), y = R(110, 560); if (x < 640 && y < 320) continue; const c = ['#f5c341', '#e27d60', '#8a7bc4', '#0fa3b1', '#fff3c4'][i % 5]; confetti += anim(i % 2 ? 'a-float' : 'a-twinkle', `<rect x="${r(x)}" y="${r(y)}" width="${r(R(6, 11))}" height="${r(R(10, 16))}" rx="2" fill="${c}" transform="rotate(${r(R(0, 180))} ${r(x)} ${r(y)})"/>`, -R(0, 4)); }
const glass = `<g>${limbs(70, 150, 5)}<path d="M-24 -40 L24 -40 C24 -6 12 10 0 12 C-12 10 -24 -6 -24 -40Z" fill="#f3e9f7" fill-opacity=".85"${OL(2.6)}/><path d="M-22 -22 L22 -22 C20 -4 10 8 0 9 C-10 8 -20 -4 -22 -22Z" fill="#a8324a"/><path d="M-3 12 L-3 150 M3 12 L3 150" stroke="${INK}" stroke-width="2.6"/><rect x="-2.5" y="12" width="5" height="138" fill="#f3e9f7"/><path d="M-14 -34 L-10 -10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>${face(0, 80)}</g>`;
cutlery += `<g transform="translate(380 360) rotate(10) scale(.8)">${anim('a-bob', glass, -3.4)}</g>`;
[[1460, 340, 1], [1390, 250, .8], [1500, 230, .9], [1080, 230, .7], [960, 330, .8], [380, 420, .8], [860, 430, .7]].forEach(([x, y, s], i) => notes += note(x, y, s, -i * .6));

/* ---------- LA PAREJA corriendo sobre el camino de nubes (de la mano) ---------- */
// v3 (ilustrador v3_B): brazos con el estándar KIT_ARM (arte/brazo.js); ya no hay tubos en los brazos.
// Lectura de muñecas: él va en 3/4 mirando a la derecha → el brazo a la IZQUIERDA de la pantalla es su DERECHO
// (manilla negra, se balancea atrás) y el que toma la mano de ella es su IZQUIERDO (reloj plateado).
// Ella tiene el torso de frente y mira atrás (cabeza 34i) → su brazo a la izquierda de la pantalla es su DERECHO
// (pulsera morada, toma la mano de él) y el de la derecha es su IZQUIERDO (moña + anillo de flor), alzado de alegría.
global.window = global.window || {};
require(require('path').join(__dirname, '..', 'brazo.js'));
const KA = window.KIT_ARM;
// codo por cinemática inversa: hombro, muñeca, largos y lado de flexión (+1 / -1)
const ik = (sh, wr, l1, l2, side) => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .01);
  const a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)), base = Math.atan2(dy, dx) + side * a;
  return [sh[0] + Math.cos(base) * l1, sh[1] + Math.sin(base) * l1];
};
const S = .8, HX = 1056, HY = 222;
const MXo = HX + 210 * S, MYo = HY - 2 * S;
const HAND_ALE = [216, 270];                  // muñeca de él (marco de él)
const HAND_MAR = [254 - 210, 270 + 2];        // muñeca de ella (marco de ella): su mano envuelve la de él
let ale = '';
{
  const C = ALE;
  // pierna trasera pateando hacia atrás (tenis blanco)
  ale += tube('M104 372 Q74 412 56 440 Q30 430 8 404', 34, '#d8c3a0', 3);
  ale += `<g transform="translate(6 402) rotate(-52)"><path d="M-22 -14 L12 -14 C18 -6 18 6 14 12 L-24 14 C-32 14 -32 0 -22 -14Z" fill="#fbf7ef"${OL(3)}/><path d="M-26 10 L14 9" stroke="#c9bfb1" stroke-width="3"/></g>`;
  // pierna delantera (entra en la nube)
  ale += tube('M136 372 Q170 410 186 470', 36, '#d8c3a0', 3);
  // torso inclinado hacia delante (camiseta negra)
  ale += `<path d="M108 196 L134 196 L136 230 L106 230Z" fill="${C.skin}"${OL()}/>`;
  ale += `<path d="M96 212 C112 202 140 202 156 210 C170 218 176 236 174 252 L170 278 C164 282 156 282 150 278 L150 300 C148 330 146 352 144 380 C124 388 98 388 82 378 C84 350 86 320 92 290 L84 300 C76 300 70 296 66 290 L76 246 C80 228 86 218 96 212Z" fill="url(#k-shirt-ale)"${OL()}/>`;
  ale += `<path d="M104 214 Q124 234 146 212 Q124 226 104 214Z" fill="#3b3438" stroke="${INK}" stroke-width="2.2"/>`;
  ale += `<path d="M84 376 C100 386 128 386 146 378 L150 398 C130 406 96 406 82 396Z" fill="#d8c3a0"${OL()}/>`;
  // brazo DERECHO (manilla negra, a la izquierda de la pantalla): se balancea hacia atrás al correr, codo doblado
  ale += KA.arm({ who: 'ale', sh: [92, 228], angU: 128, angF: 196, handAng: -10, pose: 'mitten', thumb: -1, sleeve: true, acc: 'manilla', shadeSide: -1 });
  // brazo IZQUIERDO (reloj plateado): adelante, toma la mano de ella (la mano de ella se pinta encima)
  ale += KA.arm({ who: 'ale', sh: [154, 228], el: ik([154, 228], HAND_ALE, 64, 58, 1), wr: HAND_ALE, handAng: -4, pose: 'mitten', thumb: -1, sleeve: true, acc: 'reloj' });
  // cabeza: 3/4 a la derecha, riéndose
  ale += `<g transform="rotate(6 120 192)"><use href="#k-ale-head-34-risa" width="240" height="280"/></g>`;
}
let mar = '';
{
  const C = MAR;
  // melena al viento (hacia atrás = izquierda)
  // pierna trasera (bota) pateando atrás
  mar += tube('M100 400 Q72 436 56 452', 18, C.skin, 3);
  mar += `<g transform="translate(46 452) rotate(-40)"><path d="M-10 -26 L10 -26 L12 4 C24 4 30 10 30 16 L-14 18 C-16 6 -12 -10 -10 -26Z" fill="#231c22"${OL(3)}/><path d="M-14 14 L30 13" stroke="#120d10" stroke-width="6"/></g>`;
  // pierna delantera hacia la nube
  mar += tube('M140 400 Q160 430 170 470', 18, C.skin, 3);
  // vestido negro al viento
  mar += `<path d="M110 196 L130 196 L131 230 L109 230Z" fill="${C.skin}"${OL()}/>`;
  mar += `<path d="M96 216 L106 214 C110 228 116 234 122 234 C128 234 134 228 138 214 L148 216 C152 232 152 250 150 268 C148 290 150 312 152 330 C170 360 182 392 186 424 C150 436 100 438 40 432 C20 430 0 420 -10 404 C20 402 48 396 70 380 C84 360 90 344 92 330 C94 310 92 288 90 268 C88 248 90 230 96 216Z" fill="url(#k-dress-mar)"${OL()}/>`;
  mar += `<path d="M160 360 C150 390 140 410 130 432 M120 350 C110 384 90 410 60 428 M80 380 C60 398 30 410 4 412" fill="none" stroke="#3d333b" stroke-width="2" stroke-linecap="round"/>`;
  mar += `<path d="M110 222 Q122 240 134 222" fill="none" stroke="#e3b23c" stroke-width="1.3"/>`;
  // brazo IZQUIERDO (moña negra + anillo de flor): alzado de alegría, palma abierta, por delante de la melena
  mar += KA.arm({ who: 'mar', sh: [144, 228], angU: -14, angF: -62, handAng: -10, pose: 'open', thumb: -1, acc: 'mona', ring: true });
  // brazo DERECHO (pulsera morada): hacia atrás, su mano envuelve la de él
  mar += KA.arm({ who: 'mar', sh: [100, 228], el: ik([100, 228], HAND_MAR, 62, 56, -1), wr: HAND_MAR, handAng: 6, pose: 'grip', thumb: 1, acc: 'pulsera', shadeSide: -1 });
  // cabeza mirando hacia atrás (hacia él), riendo — versión i del kit (no espejada)
  mar += `<g transform="rotate(-4 120 192)"><use href="#k-mar-head-34i-risa" width="240" height="280"/></g>`;
}
// manos entrelazadas (punto de unión) — encima de ambos
const J = [HX + 238 * S, HY + 280 * S];
const hands = '';   // v3: las manos unidas las dibujan los brazos KIT_ARM (la de ella, en agarre, encima de la de él)
// salpicaduras de nube bajo los pies
let puffs = '';
[[HX + 186 * S, HY + 476 * S, 26], [MXo + 170 * S, MYo + 474 * S, 24], [HX + 40 * S, HY + 470 * S, 16], [MXo + 30 * S, MYo + 486 * S, 14]].forEach(([x, y, s], i) => puffs += anim('a-twinkle', `<circle cx="${r(x)}" cy="${r(y)}" r="${s}" fill="#fff"/><circle cx="${r(x + s)}" cy="${r(y + 4)}" r="${s * .7}" fill="#fff8f0"/>`, -i * .4));
// líneas de velocidad
let speed = '';
[[1020, 420, 70], [1000, 470, 90], [1030, 520, 60]].forEach(([x, y, w]) => speed += `<path d="M${x} ${y} h${-w}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>`);

/* ---------- LA ABEJA GRANDE, directora de orquesta ---------- */
const bee = `<g transform="translate(1530 92)"><g class="a-float"><use href="#k-abeja-front" width="230" height="230"/><path d="M78 196 L30 150" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M78 196 L30 150" stroke="#fff6d8" stroke-width="3.6" stroke-linecap="round"/><g class="a-twinkle"><use href="#k-destello" x="16" y="136" width="30" height="30"/></g></g></g>`;

/* ---------- BARANDA con el CANDADO dorado de corazón ---------- */
let rail = '';
{
  const x0 = 1600, x1 = 1900, yTop = 430, yBot = 540;
  rail += `<path d="M${x0} ${yTop} L${x1} ${yTop - 40}" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M${x0} ${yTop} L${x1} ${yTop - 40}" stroke="url(#s1516-gold)" stroke-width="10" stroke-linecap="round"/>`;
  rail += `<path d="M${x0} ${yBot - 26} L${x1} ${yBot - 66}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${x0} ${yBot - 26} L${x1} ${yBot - 66}" stroke="#e7b448" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 0; i <= 6; i++) { const x = x0 + (x1 - x0) * i / 6, yt = yTop - 40 * i / 6, yb = yBot - 40 * i / 6; rail += `<path d="M${r(x)} ${r(yt)} L${r(x)} ${r(yb)}" stroke="${INK}" stroke-width="9"/><path d="M${r(x)} ${r(yt)} L${r(x)} ${r(yb)}" stroke="#e7b448" stroke-width="5"/>`; }
  // candaditos de otros enamorados
  [[1650, 445, '#d97b43'], [1700, 438, '#8a7bc4'], [1830, 420, '#0fa3b1'], [1858, 414, '#e27d60']].forEach(([x, y, c]) => rail += `<path d="M${x - 6} ${y} a6 7 0 0 1 12 0" fill="none" stroke="#9aa0a8" stroke-width="3"/><rect x="${x - 9}" y="${y}" width="18" height="16" rx="3" fill="${c}"${OL(2)}/>`);
}
// el candado dorado de corazón "Storia D'Amore" (sin letras), brillando
const lock = `<g transform="translate(1760 436)">
  <g class="a-glow"><circle cx="0" cy="40" r="90" fill="url(#k-honey-glow)"/></g>
  <path d="M-20 18 L-20 -4 C-20 -32 20 -32 20 -4 L20 18" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
  <path d="M-20 18 L-20 -4 C-20 -32 20 -32 20 -4 L20 18" fill="none" stroke="#d9dde2" stroke-width="7" stroke-linecap="round"/>
  <path d="M0 96 C-30 74 -52 56 -52 32 C-52 12 -36 2 -22 2 C-10 2 -3 9 0 16 C3 9 10 2 22 2 C36 2 52 12 52 32 C52 56 30 74 0 96Z" fill="url(#s1516-gold)"${OL(3.4)}/>
  <path d="M-36 26 C-36 16 -28 12 -20 14" fill="none" stroke="#fff8d0" stroke-width="5" stroke-linecap="round" opacity=".9"/>
  <path d="M-26 44 C-14 50 14 50 26 44" fill="none" stroke="#b07a14" stroke-width="2" stroke-dasharray="4 4" opacity=".8"/>
  <circle cx="0" cy="60" r="6" fill="#8a5a10"/><path d="M0 60 L0 72" stroke="#8a5a10" stroke-width="4" stroke-linecap="round"/>
</g>`;
let lockSpark = '';
[[1700, 420], [1824, 470], [1790, 380], [1712, 520]].forEach(([x, y], i) => lockSpark += anim('a-twinkle', `<use href="#k-destello" x="${x - 14}" y="${y - 14}" width="28" height="28"/>`, -i * .7));

/* ---------- PÚBLICO: girasoles con gafitas de ópera ---------- */
let audience = '';
[[90, 880, 190], [230, 905, 170], [370, 890, 185], [520, 910, 165], [660, 895, 180], [810, 915, 160], [1110, 905, 170], [1250, 925, 150]].forEach(([x, y, s], i) => {
  const w = s, h = s * 1.3;
  audience += `<g transform="translate(${x} ${y})">${sway(`<use href="#s1516-fan" x="${r(-w / 2)}" y="${r(-h * .4)}" width="${w}" height="${r(h)}"/>`, -i * .7)}</g>`;
});
// fila trasera más pequeña
let audience2 = '';
[[160, 850, 120], [300, 862, 116], [450, 852, 120], [590, 866, 112], [740, 856, 118], [880, 868, 110], [1180, 860, 110]].forEach(([x, y, s], i) => {
  audience2 += `<use href="#s1516-fan" x="${r(x - s / 2)}" y="${r(y - s * .52)}" width="${s}" height="${r(s * 1.3)}"/>`;
});

// haz de luz de los reflectores sobre la pareja
const beams = `<path d="M300 -10 L400 -10 L1330 640 L1090 660Z" fill="url(#s1516-beam)" style="mix-blend-mode:screen"/><path d="M1700 -10 L1800 -10 L1420 640 L1200 650Z" fill="url(#s1516-beam)" style="mix-blend-mode:screen" opacity=".8"/><ellipse cx="1250" cy="640" rx="260" ry="50" fill="url(#s1516-spot)"/>`;

const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>${defs}</defs>
<!-- telón de fondo pintado: cielo de atardecer terracota → miel -->
<g filter="url(#k-gouache)">${bg}</g>
${skyClouds}
${stars}
<!-- escenario -->
<g filter="url(#k-gouache-lite)">${floor}</g>
${footlights}
<!-- camino de nubes -->
<g filter="url(#s1516-cl)">${cloudPath}</g>
${beams}
<!-- comida rica: plato gigante y cubiertos que bailan -->
<g filter="url(#k-fig)">${plate}</g>
${cutlery}
${notes}
${confetti}
<!-- baranda con el candado dorado de corazón -->
<g filter="url(#k-fig)">${rail}</g>
${lock}
${lockSpark}
<!-- la Abeja Grande les marca el ritmo -->
${bee}
<!-- ellos, corriendo de la mano sobre las nubes -->
${speed}
<g filter="url(#k-fig)">
  <g transform="translate(${r(MXo)} ${r(MYo)}) scale(${S})"><g transform="rotate(16 120 150)"><use href="#k-mar-hair-back" width="240" height="480"/></g></g>
  <g transform="translate(${HX} ${HY}) scale(${S})">${ale}</g>
  <g transform="translate(${r(MXo)} ${r(MYo)}) scale(${S})">${mar}</g>
  ${hands}
</g>
${puffs}
<!-- telones y bambalina -->
<g filter="url(#k-gouache-lite)">${curtainL}${curtainR}${valance}</g>
<!-- público de girasoles con gafitas de ópera -->
<g filter="url(#k-gouache-lite)">${audience2}</g>
${audience}
<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;
/* ---------- v3 · EASTER EGG (Expediente n.º 2 "Las pruebas"): tablero de corcho + hilo rojo ----------
   El teatro, la mesa y la carrera sobre nubes quedan unidos por un hilo rojo de detective con chinchetas,
   y el hilo termina ATADO al candado "Storia D'Amore" (EDITORIAL_TEXTOS, vista 9). Fuera de las zonas de texto. */
const pin = (x, y, c = '#c9433d') => `<g transform="translate(${x} ${y})"><ellipse cx="2" cy="4" rx="7" ry="3" fill="${INK}" opacity=".18"/><circle r="7" fill="${c}" stroke="${INK}" stroke-width="2"/><circle cx="-2.2" cy="-2.4" r="2.2" fill="#fff" opacity=".75"/></g>`;
const sag = (a, b, k) => `M${a[0]} ${a[1]} Q${r((a[0] + b[0]) / 2)} ${r(Math.max(a[1], b[1]) + k)} ${b[0]} ${b[1]}`;
const THREAD = [[226, 672], [512, 706], [1262, 668], [1748, 468]];
let clue = '';
// tablero de corcho diminuto colgado del alzapaño del telón izquierdo, con tres "fotos" mudas
clue += `<g transform="translate(226 724) rotate(-6)"><path d="M-6 -46 L0 -60 L6 -46" fill="none" stroke="#8c5a3c" stroke-width="2.4"/>
  <rect x="-58" y="-46" width="116" height="84" rx="5" fill="#8c5a3c" stroke="${INK}" stroke-width="3"/><rect x="-51" y="-39" width="102" height="70" rx="3" fill="#d4a46a"/>
  <g fill="#b98549" opacity=".7"><circle cx="-38" cy="-26" r="1.6"/><circle cx="-12" cy="-30" r="1.3"/><circle cx="24" cy="-24" r="1.5"/><circle cx="40" cy="12" r="1.4"/><circle cx="-30" cy="20" r="1.5"/><circle cx="6" cy="18" r="1.2"/></g>
  <g transform="translate(-30 -12) rotate(-8)"><rect x="-15" y="-15" width="30" height="34" fill="#fbf7ef" stroke="${INK}" stroke-width="1.6"/><path d="M-11 -11 h22 v18 h-22z" fill="#c9433d" opacity=".55"/><path d="M-11 7 L-4 -1 L2 4 L11 -4 V7Z" fill="#7a1f2e" opacity=".5"/></g>
  <g transform="translate(4 -8) rotate(6)"><rect x="-15" y="-15" width="30" height="34" fill="#fbf7ef" stroke="${INK}" stroke-width="1.6"/><path d="M-11 -11 h22 v18 h-22z" fill="#f3d6a2"/><ellipse cx="0" cy="-2" rx="9" ry="5" fill="#e48c55" opacity=".8"/></g>
  <g transform="translate(36 -10) rotate(-4)"><rect x="-13" y="-13" width="26" height="30" fill="#fbf7ef" stroke="${INK}" stroke-width="1.6"/><path d="M-9 -9 h18 v16 h-18z" fill="#f2cf7a"/><path d="M-2 6 C-8 0 -8 -5 -4 -5 C-2 -5 -1 -3 0 -2 C1 -3 2 -5 4 -5 C8 -5 8 0 2 6Z" fill="#c9433d"/></g>
  <path d="M-30 -12 L4 -8 L36 -10" fill="none" stroke="#c9433d" stroke-width="1.8"/>
  ${pin(-30, -26, '#c9433d')}${pin(4, -22, '#2f6fd6')}${pin(36, -22, '#f5b841')}</g>`;
// hilo rojo con caída suave entre chinchetas (sombra + hilo)
let th = '';
for (let i = 0; i < THREAD.length - 1; i++) th += sag(THREAD[i], THREAD[i + 1], i === 1 ? 70 : 34) + ' ';
clue += `<path d="${th}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity=".22" transform="translate(3 5)"/>`;
clue += `<path d="${th}" fill="none" stroke="#b5262c" stroke-width="3" stroke-linecap="round"/><path d="${th}" fill="none" stroke="#ef6b6b" stroke-width="1" stroke-linecap="round" stroke-dasharray="6 9" opacity=".8"/>`;
clue += THREAD.slice(0, 3).map(([x, y], i) => pin(x, y, ['#c9433d', '#2f6fd6', '#f5b841'][i])).join('');
// moñito atado al arco del candado
clue += `<g transform="translate(1748 468)"><path d="M0 0 C-14 -12 -22 -2 -14 6 C-8 10 -3 5 0 0 C3 5 8 10 14 6 C22 -2 14 -12 0 0Z" fill="#c9433d" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M0 0 L-6 18 M0 0 L7 17" stroke="#b5262c" stroke-width="2.6" stroke-linecap="round"/><circle r="3.2" fill="#b5262c" stroke="${INK}" stroke-width="1.4"/></g>`;
const clueBlock = `<!--s1516-hilo-->\n<g filter="url(#k-fig)">${clue}</g>\n<!--/s1516-hilo-->\n`;

const couple = `<!--s1516-pareja-->
<g filter="url(#k-fig)">
  <g transform="translate(${r(MXo)} ${r(MYo)}) scale(${S})"><g transform="rotate(16 120 150)"><use href="#k-mar-hair-back" width="240" height="480"/></g></g>
  <g transform="translate(${HX} ${HY}) scale(${S})">${ale}</g>
  <g transform="translate(${r(MXo)} ${r(MYo)}) scale(${S})">${mar}</g>
  ${hands}
</g>
<!--/s1516-pareja-->`;

const js = `// p15-16 — Muchas aventuras: teatro, comida rica, deporte y el candado. ILUSTRADOR 3.\n(window.ESCENAS = window.ESCENAS || {})['p15-16'] = \`\n${out}\`;\n`;
/* v3: la escena se pulió a mano después de generarse (telones, luces, plato…). Para no perder ese pulido, el generador
   SOLO reescribe los bloques marcados <!--s1516-pareja--> y <!--s1516-hilo-->.
   FULL=1 escribe la escena completa (sin el pulido a mano). OUT=ruta cambia el destino; SRC=ruta, el origen. */
const DEST = process.env.OUT || 'C:/Users/DELL/Cuento_Aniversario/arte/escenas/p15-16.js';
if (process.env.FULL) { fs.writeFileSync(DEST, js); console.log('ok FULL', (js.length / 1024).toFixed(1) + ' KB'); }
else {
  let cur = fs.readFileSync(process.env.SRC || 'C:/Users/DELL/Cuento_Aniversario/arte/escenas/p15-16.js', 'utf8');
  const swap = (m, fallback, block) => {
    const A = `<!--${m}-->`, B = `<!--/${m}-->`;
    let i = cur.indexOf(A), j;
    if (i >= 0) { j = cur.indexOf(B, i) + B.length; if (cur[j] === '\n' && block.endsWith('\n')) j++; }
    else [i, j] = fallback();
    if (i < 0 || j < i) throw new Error('no encuentro el bloque ' + m);
    cur = cur.slice(0, i) + block + cur.slice(j);
  };
  swap('s1516-pareja', () => { const i = cur.indexOf('<g filter="url(#k-fig)">\n  <g transform="translate(1224 220.4) scale(0.8)">'); return [i, cur.indexOf('\n</g>', i) + 5]; }, couple);
  swap('s1516-hilo', () => { const i = cur.indexOf('<!-- ellos, corriendo de la mano sobre las nubes -->'); return [i, i]; }, clueBlock);
  fs.writeFileSync(DEST, cur);
  console.log('ok (bloques pareja + hilo)', (cur.length / 1024).toFixed(1) + ' KB');
}
