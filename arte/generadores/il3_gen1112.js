// Generador de arte/escenas/p11-12.js  (ILUSTRADOR 3) — el clímax: campo de girasoles, 6 dic 2025
const fs = require('fs');
let seed = 1112;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const R = (a, b) => a + (b - a) * rnd();
const r = n => Math.round(n * 10) / 10;
const INK = '#5b3a2a';
const ALE = { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f' };
const MAR = { skin: '#c98c62', sh: '#b07650', sh2: '#9c6644' };
const OL = (w = 3) => ` stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const tube = (d, w, fill, ow = 3) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + ow * 2}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const swayWrap = (inner, d) => `<g class="a-sway" style="animation-delay:${r(d)}s">${inner}</g>`;

/* =========== ENCUADRE (documentado para la rima de p21-22) =========== */
// Pareja: él cabeza en marco (AX,AY) escala sA; ella perfil-izq. besándole la mejilla derecha (del espectador)
const sA = 1.1, AX = 1036, AY = 116;     // cara de él centrada en ≈ (1168, 259); cuello (1168, 327)
const sM = 1.067;
const FX = 1240, FY = 330;                // foco de la pareja (al que miran todos los girasoles)
const HORIZ = 505;                        // horizonte (borde lejano del campo)
const SUNX = 1245, SUNY = 430;            // sol bajo detrás de la pareja

/* ---------------- DEFS propias ---------------- */
let defs = '';
defs += `<linearGradient id="s1112-sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#efc58e"/><stop offset=".3" stop-color="#f8d7a0"/><stop offset=".58" stop-color="#ffe6b2"/><stop offset=".78" stop-color="#fff1cf"/><stop offset="1" stop-color="#ffe3a8"/></linearGradient>`;
defs += `<radialGradient id="s1112-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffdf2" stop-opacity="1"/><stop offset=".12" stop-color="#fff6d2" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe49a" stop-opacity=".5"/><stop offset=".7" stop-color="#ffd27a" stop-opacity=".16"/><stop offset="1" stop-color="#ffc861" stop-opacity="0"/></radialGradient>`;
defs += `<linearGradient id="s1112-field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8bf55"/><stop offset=".18" stop-color="#d6a23a"/><stop offset=".45" stop-color="#8c8f38"/><stop offset="1" stop-color="#4f7330"/></linearGradient>`;
defs += `<linearGradient id="s1112-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c8" stop-opacity="0"/><stop offset=".5" stop-color="#ffeec2" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></linearGradient>`;
defs += `<linearGradient id="s1112-meadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6c3e6"/><stop offset="1" stop-color="#a893cc"/></linearGradient>`;
defs += `<radialGradient id="s1112-bokeh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset=".7" stop-color="#ffe9a8" stop-opacity=".4"/><stop offset="1" stop-color="#ffe09a" stop-opacity="0"/></radialGradient>`;
defs += `<radialGradient id="s1112-rim" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d6" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe2a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffc861" stop-opacity="0"/></radialGradient>`;
defs += `<linearGradient id="s1112-stem" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#86b856"/><stop offset="1" stop-color="#3f7432"/></linearGradient>`;
defs += `<linearGradient id="s1112-foli" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f9c46"/><stop offset="1" stop-color="#36612c"/></linearGradient>`;
defs += `<linearGradient id="s1112-softzone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d27a" stop-opacity="0"/><stop offset=".25" stop-color="#f6dc92" stop-opacity=".9"/><stop offset="1" stop-color="#f1cf78" stop-opacity="1"/></linearGradient>`;
// girasoles lejanos sin contorno (el disco desplazado = cabeza girada)
defs += `<symbol id="s1112-fs" viewBox="0 0 40 40" overflow="visible"><ellipse cx="20" cy="20" rx="13" ry="12" fill="#f0bb36"/><ellipse cx="18" cy="17" rx="9" ry="7" fill="#ffd862" opacity=".85"/><ellipse cx="25" cy="21" rx="5" ry="6.4" fill="#7a4e28"/></symbol>`;
defs += `<symbol id="s1112-fsb" viewBox="0 0 40 40" overflow="visible"><ellipse cx="20" cy="20" rx="13" ry="12" fill="#e2a52c"/><ellipse cx="20" cy="21" rx="7" ry="6.5" fill="#6f9a45"/></symbol>`;
// planta: tallo + hojas + cabeza (marco 200×560; cabeza centro 100,100; base 100,560)
const stemSym = (head, id) => `<symbol id="${id}" viewBox="0 0 200 560" overflow="visible">
  <path d="M100 560 C96 440 106 300 100 150" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
  <path d="M100 560 C96 440 106 300 100 150" fill="none" stroke="url(#s1112-stem)" stroke-width="9" stroke-linecap="round"/>
  <use href="#k-hoja-girasol" width="120" height="150" transform="translate(101 300) rotate(-58) scale(.9) translate(-60 -146)"/>
  <use href="#k-hoja-girasol" width="120" height="150" transform="translate(100 410) rotate(62) scale(.95) translate(-60 -146)"/>
  <use href="#${head}" width="200" height="200"/></symbol>`;
defs += stemSym('k-girasol-34', 's1112-p34');
defs += stemSym('k-girasol-back', 's1112-pbk');

defs += `<filter id="s1112-dof" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>`;
defs += `<filter id="s1112-rimf" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feGaussianBlur in="d" stdDeviation="9" result="b"/><feFlood flood-color="#fff3c0" flood-opacity=".95"/><feComposite in2="b" operator="in"/></filter>`;
/* ---------------- 1. FONDO ---------------- */
let bg = '';
bg += `<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s1112-sky)"/>`;
bg += `<circle cx="${SUNX}" cy="${SUNY}" r="820" fill="url(#s1112-sun)" opacity=".9"/>`;
bg += `<circle cx="${SUNX}" cy="${SUNY}" r="300" fill="url(#s1112-sun)"/>`;
// cordillera/bosque lejano muy pálido
bg += `<path d="M-30 452 C120 418 260 430 420 420 C560 410 640 436 760 430 C900 424 1000 412 1120 424 C1260 440 1380 412 1520 404 C1680 396 1820 420 2030 412 L2030 540 L-30 540Z" fill="#dcc6a2" opacity=".55"/>`;
bg += `<path d="M-30 482 C200 462 380 470 560 466 C760 460 900 478 1100 474 C1300 470 1500 462 1700 466 C1860 470 1960 462 2030 464 L2030 560 L-30 560Z" fill="#c4b688" opacity=".5"/>`;

let clouds = '';
const cl = (x, y, w, op, delay) => `<g class="a-drift" style="animation-delay:${delay}s"><use href="#k-nube-atardecer" x="${x}" y="${y}" width="${w}" height="${r(w * 170 / 320)}" opacity="${op}"/></g>`;
clouds += cl(110, 80, 290, .45, -3) + cl(400, 190, 200, .38, -17) + cl(1500, 40, 340, .7, -9) + cl(1800, 150, 220, .55, -25) + cl(700, 50, 250, .5, -30);

let rays = '';
[[-162, 40], [-144, 26], [-126, 34], [-104, 22], [-82, 30], [-60, 26], [-38, 34], [-18, 22]].forEach(([a, w], i) => {
  const L = 1400, a1 = (a - w / 20) * Math.PI / 180, a2 = (a + w / 20) * Math.PI / 180;
  rays += `<path d="M${SUNX} ${SUNY} L${r(SUNX + Math.cos(a1) * L)} ${r(SUNY + Math.sin(a1) * L)} L${r(SUNX + Math.cos(a2) * L)} ${r(SUNY + Math.sin(a2) * L)}Z" fill="#fff6d6" opacity="${i % 2 ? .14 : .09}"/>`;
});

/* ---------------- 2. PINOS (bosque alto que rodea el campo) ---------------- */
let pinesFar = '', pinesMid = '';
[[-20, 330, 100], [60, 310, 120], [160, 336, 92], [240, 322, 110], [340, 344, 88], [420, 330, 100], [500, 350, 84],
 [1430, 300, 104], [1510, 280, 120], [1960, 280, 120]].forEach(([x, y, w]) => { pinesFar += `<use href="#k-pino-lejano" x="${x}" y="${y}" width="${w}" height="${r(w * 1.8)}"/>`; });
[[600, 250, 140], [690, 196, 160], [790, 238, 146], [880, 290, 118],
 [1600, 190, 160], [1700, 100, 205], [1830, 60, 230], [1950, 110, 200]].forEach(([x, y, w]) => { pinesMid += `<use href="#k-pino" x="${x - w / 2}" y="${y}" width="${w}" height="${r(w * 1.8)}"/>`; });

/* ---------------- 3. PRADO LILA + LABERINTO DE SETOS ---------------- */
let meadow = '';
meadow += `<path d="M-30 ${HORIZ - 6} C150 ${HORIZ - 16} 330 ${HORIZ - 12} 520 ${HORIZ - 8} C680 ${HORIZ - 4} 820 ${HORIZ} 900 ${HORIZ + 4} L900 ${HORIZ + 62} C700 ${HORIZ + 70} 400 ${HORIZ + 74} -30 ${HORIZ + 80}Z" fill="url(#s1112-meadow)"/>`;
for (let i = 0; i < 220; i++) {
  const x = R(-20, 900), y = R(HORIZ - 6, HORIZ + 76), s = 1 + (y - HORIZ) / 30;
  if (y > HORIZ + 74 - (x / 900) * 12) continue;
  const c = rnd() < .8 ? (rnd() < .5 ? '#b79be0' : '#9f82d4') : '#fbf6ff';
  meadow += `<circle cx="${r(x)}" cy="${r(y)}" r="${r(Math.max(1, s))}" fill="${c}"/>`;
}
let maze = `<g transform="translate(590 ${HORIZ - 30})">`;
maze += `<path d="M0 30 L18 4 L262 4 L280 30Z" fill="#4f7a49"/>`;
maze += `<path d="M18 4 L262 4 L266 10 L14 10Z" fill="#8fba79"/>`;
maze += `<path d="M40 16 h70 M130 16 h100 M60 24 h90 M170 24 h70 M70 10 v8 M150 10 v14 M210 16 v12 M110 18 v10" stroke="#c9b58a" stroke-width="3" stroke-linecap="round"/>`;
maze += `<path d="M0 30 L280 30" stroke="#3d5f37" stroke-width="3"/></g>`;

/* ---------------- 4. CAMPO DE GIRASOLES en perspectiva ----------------
   Fila de profundidad k (1 = la de la pareja): cabeza en y = headY(k), tamaño = 92·k.
   Todas las cabezas giradas hacia la pareja (FX,FY): las de delante muestran la nuca. */
const headY = k => HORIZ + 8 + 34 * k + (k > 1 ? 380 * Math.pow(k - 1, 1.1) : 0);
const groundY = k => headY(k) + 260 * k;
let field = `<path d="M-30 ${HORIZ + 6} C400 ${HORIZ - 4} 800 ${HORIZ + 2} 1200 ${HORIZ - 4} C1600 ${HORIZ - 8} 1850 ${HORIZ} 2030 ${HORIZ - 2} L2030 1030 L-30 1030Z" fill="url(#s1112-field)"/>`;
let farHeads = '';
for (let k = .06; k < .55; k += .085) {
  const y0 = headY(k), sz = Math.max(8, 70 * k + 4);
  const n = Math.floor(2080 / (sz * 0.9));
  for (let i = 0; i < n; i++) {
    const x = i * (2080 / n) + R(-4, 4) + (Math.round(k * 100) % 2) * sz * .45 - 30;
    const y = y0 + R(-2.5, 2.5);
    if (x < 900 && k < .45) continue; // el prado lila
    const toLeft = x > FX + 30;
    const id = (Math.abs(x - FX) < 80 && k > .3) ? 's1112-fsb' : 's1112-fs';
    farHeads += `<use href="#${id}" x="${r(x - sz / 2)}" y="${r(y - sz / 2)}" width="${r(sz)}" height="${r(sz)}"${toLeft ? ` transform="translate(${r(2 * x)} 0) scale(-1 1)"` : ''}/>`;
  }
}
const head = (x, y, sz, forceBack) => {
  const dx = FX - x, dy = y - FY;
  let id = 'k-girasol-34', flip = dx < 0;
  if (forceBack || (Math.abs(dx) < 120 + (y - 560) * .5 && y > 560)) id = 'k-girasol-back';
  const look = Math.max(-16, Math.min(16, -dy / 22));
  const rot = flip ? -look : look;
  const s = sz / 200;
  return `<g transform="translate(${r(x)} ${r(y)}) rotate(${r(rot)}) scale(${r(flip ? -s : s)} ${r(s)})"><use href="#${id}" x="-100" y="-100" width="200" height="200"/></g>`;
};
const stem = (x, y, sz, len) => {
  const w = Math.max(3, sz * .075);
  const d = `M${r(x)} ${r(y + sz * .2)} C${r(x - sz * .05)} ${r(y + len * .5)} ${r(x + sz * .05)} ${r(y + len * .7)} ${r(x)} ${r(y + len)}`;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${r(w + 3)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#5a9a40" stroke-width="${r(w)}" stroke-linecap="round"/>`;
};
const leaf = (x, y, s, a) => `<use href="#k-hoja-girasol" width="120" height="150" transform="translate(${r(x)} ${r(y)}) rotate(${r(a)}) scale(${r(s * 100) / 100}) translate(-60 -146)"/>`;
const fieldRow = (k, opts = {}) => {
  const y0 = headY(k), sz = 92 * k, gap = sz * (opts.gap || .92);
  let foliage = '', heads = [];
  for (let x = (opts.x0 != null ? opts.x0 : -40) + R(0, gap * .5); x < (opts.x1 || 2060); x += gap * R(.9, 1.15)) {
    if (opts.skip && opts.skip(x)) continue;
    const y = y0 + R(-sz * .08, sz * .08);
    if (k >= .7) {
      foliage += stem(x, y, sz, groundY(k) - y + 40);
      foliage += leaf(x + R(-4, 4), y + sz * R(.9, 1.3), sz / 220, R(-75, -45));
      if (rnd() < .7) foliage += leaf(x + R(-4, 4), y + sz * R(1.4, 1.9), sz / 210, R(45, 75));
    }
    heads.push(head(x, y, sz * R(.9, 1.08)));
  }
  return { foliage, heads };
};
const inTextR = (x, y) => x > 1340 && x < 1990 && y > 640;
const rowsMid = [.6, .72, .86];
let midRows = '';
rowsMid.forEach(k => {
  const fr = fieldRow(k, { skip: x => (x < 880 && k < .7) });
  midRows += `<path d="M-30 ${r(headY(k) + 92 * k * .35)} L2060 ${r(headY(k) + 92 * k * .35)} L2060 1030 L-30 1030Z" fill="url(#s1112-foli)" opacity=".9"/>` + fr.foliage + fr.heads.join('');
});
const row1 = fieldRow(1.0, { skip: x => (x > 1560 && x < 1880) });
const animRow = (k, opts) => {
  const fr = fieldRow(k, opts);
  return { foliage: fr.foliage, heads: fr.heads.map(h => swayWrap(h, -R(0, 5))).join('') };
};
const row13 = animRow(1.25, { skip: x => (x > 1500) || (x > 950 && x < 1060) || (x > 1060 && x < 1440) });
// público de espaldas, justo delante de la pareja (les tapa la cadera)
let aud = { foliage: '', heads: '' };
[[1082, 622, 112], [1160, 612, 124], [1244, 620, 118], [1326, 610, 126], [1404, 624, 112]].forEach(([x, y, sz], i) => {
  aud.foliage += stem(x, y, sz, 330) + leaf(x, y + sz * 1.1, sz / 230, i % 2 ? 60 : -60);
  aud.heads += swayWrap(head(x, y, sz, true), -i * .8 - .3);
});
const row16 = animRow(1.6, { skip: x => x > 1060 || (x > 540 && x < 950) });
let beeFront = '';
[[1575, 1.02], [1640, 1.06], [1705, 1.0], [1770, 1.07], [1840, 1.02]].forEach(([x, k], i) => {
  const y = headY(k) + R(-5, 5), sz = 92 * k;
  beeFront += stem(x, y, sz, 200) + swayWrap(head(x, y, sz), -i * .9 - .3);
});

/* ---------------- 5. PAREJA ---------------- */
const KX = AX + 173 * sA, KY = AY + 152 * sA;            // mejilla derecha (del espectador) de él
const MX = r(KX - 55 * sM), MY = r(KY - 163 * sM);         // labios de ella en el perfil-izq. ≈ (55,163)
const toM = (x, y) => [r((x - MX) / sM), r((y - MY) / sM)];

let ale = '';
{
  const B = 172, C = ALE;
  // BRAZO DERECHO de él (izq. del espectador): mano en la nuca → gesto nervioso de la pregunta
  const shR = [74, B + 60], elR = [22, B + 22], haR = [56, 118];
  ale += tube(`M${shR[0]} ${shR[1]} Q${elR[0] - 6} ${elR[1] + 18} ${elR[0]} ${elR[1]} Q${elR[0] + 10} ${elR[1] - 40} ${haR[0]} ${haR[1]}`, 21, C.skin, 3);
  ale += `<path d="M${elR[0] + 4} ${elR[1] - 6} Q${elR[0] + 12} ${elR[1] - 36} ${haR[0] - 4} ${haR[1] + 10}" fill="none" stroke="${C.sh}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
  ale += `<path d="M${haR[0] - 17} ${haR[1] + 22} L${haR[0] + 3} ${haR[1] + 28}" stroke="#1f1a1c" stroke-width="7" stroke-linecap="round"/><path d="M${haR[0] - 14} ${haR[1] + 21} L${haR[0] - 4} ${haR[1] + 24}" stroke="#5a5256" stroke-width="1.5" stroke-linecap="round"/>`;
  ale += `<g transform="translate(${haR[0]} ${haR[1]}) rotate(-35)"><path d="M-14 -4 C-16 -22 -4 -30 6 -28 C16 -26 20 -14 16 0 C14 10 4 14 -4 12 C-10 10 -14 6 -14 -4Z" fill="${C.skin}"${OL(3)}/><path d="M-6 -24 l2 10 M1 -26 l1.5 11 M8 -24 l0 10" stroke="${C.sh2}" stroke-width="1.6" stroke-linecap="round"/></g>`;
  ale += tube(`M${shR[0] + 6} ${shR[1] + 4} L${r(shR[0] - 22)} ${r(shR[1] - 16)}`, 32, '#2f292c', 3);
  // BRAZO IZQUIERDO de él (der. del espectador): rodea la cintura de ella (la mano asoma en su espalda)
  const shL = [170, B + 70], elL = [196, B + 150];
  ale += tube(`M${shL[0]} ${shL[1]} Q${shL[0] + 18} ${shL[1] + 40} ${elL[0]} ${elL[1]} L${elL[0] + 40} ${elL[1] + 24}`, 21, C.skin, 3);
  // cuello + camiseta
  ale += `<path d="M108 ${B + 2} L132 ${B + 2} L133 ${B + 44} Q120 ${B + 51} 107 ${B + 44}Z" fill="${C.skin}"${OL()}/><path d="M108.5 ${B + 3} L131.5 ${B + 3} L132 ${B + 24} Q120 ${B + 31} 108 ${B + 24}Z" fill="${C.sh}" opacity=".85"/>`;
  const shirt = `M84 ${B + 38} C96 ${B + 31} 108 ${B + 30} 120 ${B + 33} C132 ${B + 30} 144 ${B + 31} 156 ${B + 38} C168 ${B + 42} 178 ${B + 52} 182 ${B + 66} L190 ${B + 100} C182 ${B + 106} 170 ${B + 108} 161 ${B + 106} L158 ${B + 94} C160 ${B + 132} 160 ${B + 172} 163 ${B + 230} C140 ${B + 239} 100 ${B + 239} 77 ${B + 230} C80 ${B + 172} 80 ${B + 132} 80 ${B + 90} C76 ${B + 70} 76 ${B + 52} 84 ${B + 38}Z`;
  ale += `<path d="${shirt}" fill="url(#k-shirt-ale)"${OL()}/>`;
  ale += `<path d="M156 ${B + 38} C170 ${B + 42} 180 ${B + 52} 184 ${B + 68} L194 ${B + 104} C184 ${B + 110} 172 ${B + 110} 164 ${B + 106} L158 ${B + 80}Z" fill="#2f292c"${OL()}/>`;
  ale += `<path d="M98 ${B + 226} q10 -14 6 -36 M140 ${B + 226} q-6 -12 -2 -30 M110 ${B + 120} q14 10 30 4" fill="none" stroke="#4d4549" stroke-width="1.8" stroke-linecap="round"/>`;
  ale += `<path d="M102 ${B + 34} Q120 ${B + 56} 138 ${B + 34} Q120 ${B + 47} 102 ${B + 34}Z" fill="#3b3438" stroke="${INK}" stroke-width="2.2"/>`;
  // luz de contraluz dorada en el hombro
  ale += `<path d="M150 ${B + 36} C170 ${B + 40} 182 ${B + 54} 188 ${B + 80}" fill="none" stroke="#ffd98a" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
  ale += `<path d="M79 ${B + 226} C100 ${B + 236} 140 ${B + 236} 162 ${B + 226} L165 ${B + 300} L76 ${B + 300}Z" fill="url(#k-pants-ale)"${OL()}/>`;
  // cabeza del kit: feliz + sonrojo extra + gotita (nervioso y feliz)
  ale += `<g transform="rotate(5 120 192)"><use href="#k-ale-head-front-feliz" width="240" height="280"/>`;
  ale += `<ellipse cx="88" cy="158" rx="18" ry="10" fill="url(#k-blush)" opacity=".9"/><ellipse cx="152" cy="158" rx="18" ry="10" fill="url(#k-blush)" opacity=".9"/>`;
  ale += `<path d="M78 156 l5 -7 M85 157 l5 -7 M92 158 l5 -7 M146 158 l5 -7 M153 159 l5 -7" stroke="#e0727a" stroke-width="2" stroke-linecap="round"/>`;
  ale += `<path d="M184 98 q-6 9 -6 13 a6 6 0 0 0 12 0 q0 -4 -6 -13Z" fill="#cfeef8" stroke="#7fb6cf" stroke-width="1.5"/></g>`;
}

let marHair = '', marBody = '', marArmR = '', marHead = '';
{
  const C = MAR, B = 172;
  // melena larga detrás (desplazada hacia su espalda)
  marHair += `<g transform="translate(34 4) rotate(6 120 120)"><use href="#k-mar-hair-back" width="240" height="480"/></g>`;
  const torso = `M100 ${B + 26} C110 ${B + 18} 130 ${B + 18} 142 ${B + 26} C156 ${B + 30} 166 ${B + 44} 166 ${B + 66} C165 ${B + 100} 160 ${B + 130} 164 ${B + 156} C176 ${B + 200} 190 ${B + 250} 200 ${B + 300} L60 ${B + 300} C70 ${B + 250} 82 ${B + 200} 92 ${B + 156} C94 ${B + 128} 86 ${B + 100} 84 ${B + 70} C82 ${B + 48} 88 ${B + 32} 100 ${B + 26}Z`;
  marBody += `<path d="M110 ${B + 2} L130 ${B + 2} L131 ${B + 40} Q120 ${B + 47} 109 ${B + 40}Z" fill="${C.skin}"${OL()}/><path d="M110.5 ${B + 3} L129.5 ${B + 3} L130 ${B + 22} Q120 ${B + 29} 110 ${B + 22}Z" fill="${C.sh}" opacity=".85"/>`;
  marBody += `<path d="M90 ${B + 30} C96 ${B + 20} 108 ${B + 18} 116 ${B + 24} L116 ${B + 50} L86 ${B + 54}Z" fill="${C.skin}"${OL()}/>`;
  marBody += `<path d="M124 ${B + 24} C136 ${B + 18} 156 ${B + 22} 162 ${B + 40} L160 ${B + 56} L126 ${B + 50}Z" fill="${C.skin}"${OL()}/>`;
  marBody += `<path d="${torso}" fill="url(#k-dress-mar)"${OL()}/>`;
  marBody += `<path d="M98 ${B + 30} Q120 ${B + 58} 146 ${B + 30}" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  marBody += `<path d="M100 ${B + 34} Q120 ${B + 56} 143 ${B + 33} L141 ${B + 44} Q120 ${B + 66} 102 ${B + 44}Z" fill="${C.skin}"/>`;
  marBody += `<path d="M108 ${B + 38} Q120 ${B + 54} 132 ${B + 38}" fill="none" stroke="#e3b23c" stroke-width="1.3"/><circle cx="120" cy="${B + 47}" r="2" fill="#f3cf6a" stroke="#a57a1c" stroke-width=".8"/>`;
  marBody += `<path d="M96 ${B + 160} Q128 ${B + 172} 162 ${B + 158}" fill="none" stroke="#3d333b" stroke-width="2" stroke-linecap="round"/>`;
  marBody += `<path d="M104 ${B + 176} C100 ${B + 220} 92 ${B + 260} 84 ${B + 300} M132 ${B + 178} C138 ${B + 230} 146 ${B + 270} 156 ${B + 300}" fill="none" stroke="#3d333b" stroke-width="1.8" stroke-linecap="round"/>`;
  marBody += `<path d="M152 ${B + 40} C166 ${B + 60} 164 ${B + 110} 162 ${B + 150} C170 ${B + 200} 186 ${B + 250} 196 ${B + 300}" fill="none" stroke="#ffd98a" stroke-width="3" opacity=".5" stroke-linecap="round"/>`;
  // mano IZQUIERDA de él (su reloj queda tapado por ella) abrazándola por la cintura: dedos abiertos sobre su espalda
  marBody += `<g transform="translate(170 ${B + 196}) rotate(180)"><path d="M-6 -12 C4 -16 14 -12 16 -4 C18 4 14 12 4 13 C-4 14 -8 8 -6 -12Z" fill="${ALE.skin}"${OL(3)}/>` + [[-4, -11], [-6, -3], [-6, 5], [-4, 12]].map(([x, y], k) => `<path d="M${x} ${y} L${x - 15 + Math.abs(k - 1.5) * 3} ${y + (k - 1.5) * 2}" stroke="${INK}" stroke-width="9.6" stroke-linecap="round"/><path d="M${x} ${y} L${x - 15 + Math.abs(k - 1.5) * 3} ${y + (k - 1.5) * 2}" stroke="${ALE.skin}" stroke-width="4.4" stroke-linecap="round"/>`).join('') + `</g>`;
  // BRAZO IZQUIERDO de ella (lado der. del espectador): sostiene contra el pecho el girasol que él le regaló
  const shL = [156, B + 44], elL = [186, B + 116], haL = [142, B + 142];
  const st = `M${haL[0] + 2} ${haL[1] + 30} C${haL[0] - 2} ${haL[1]} ${haL[0] - 6} ${haL[1] - 30} 126 ${B + 92}`;
  marBody += `<path d="${st}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="${st}" fill="none" stroke="#5a9a40" stroke-width="4.6" stroke-linecap="round"/>`;
  marBody += `<use href="#k-hoja-girasol" width="120" height="150" transform="translate(${haL[0] - 2} ${haL[1] - 14}) rotate(-62) scale(.34) translate(-60 -146)"/>`;
  marBody += `<use href="#k-girasol-34" width="200" height="200" transform="translate(126 ${B + 86}) rotate(-24) scale(-.42 .42) translate(-100 -100)"/>`;
  marBody += tube(`M${shL[0]} ${shL[1]} Q${shL[0] + 26} ${shL[1] + 30} ${elL[0]} ${elL[1]} Q${elL[0] - 10} ${elL[1] + 30} ${haL[0]} ${haL[1]}`, 19, C.skin, 3);
  marBody += `<path d="M${shL[0] + 10} ${shL[1] + 10} Q${shL[0] + 28} ${shL[1] + 34} ${elL[0] - 2} ${elL[1] - 2}" fill="none" stroke="#e3a57a" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
  marBody += `<path d="M${haL[0] + 16} ${haL[1] - 6} L${haL[0] + 18} ${haL[1] + 14}" stroke="#1f1a1c" stroke-width="5" stroke-linecap="round"/>`;
  marBody += `<g transform="translate(${haL[0]} ${haL[1]}) rotate(-80)"><path d="M-11 -10 C-4 -16 10 -14 13 -4 C15 6 10 14 0 14 C-9 14 -14 6 -11 -10Z" fill="${C.skin}"${OL(3)}/><path d="M-6 -2 l14 0 M-6 4 l13 1 M-5 9 l11 0" stroke="${C.sh2}" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="9" cy="-1" rx="2.4" ry="1.8" fill="#7a1f2e"/><ellipse cx="9" cy="5" rx="2.4" ry="1.8" fill="#7a1f2e"/><ellipse cx="8" cy="10.5" rx="2.2" ry="1.7" fill="#7a1f2e"/><path d="M-6 3 l1 7" stroke="#e3b23c" stroke-width="2.4" stroke-linecap="round"/><circle cx="-6" cy="6" r="2.8" fill="#f1a7b5" stroke="#b5566b" stroke-width=".9"/></g>`;
  // BRAZO DERECHO de ella (hacia él): codo abajo, mano abierta en la mejilla de él (pulsera morada)
  const jaw = toM(AX + 160 * sA, AY + 182 * sA);
  const shR = [96, B + 44], elR = [44, B + 118];
  marArmR += tube(`M${shR[0]} ${shR[1]} Q${shR[0] - 34} ${shR[1] + 34} ${elR[0]} ${elR[1]} Q${elR[0] + 2} ${r((elR[1] + jaw[1]) / 2 + 20)} ${jaw[0] + 4} ${jaw[1] + 24}`, 19, C.skin, 3);
  marArmR += `<path d="M${shR[0] - 10} ${shR[1] + 8} Q${shR[0] - 36} ${shR[1] + 38} ${elR[0] + 6} ${elR[1] - 2}" fill="none" stroke="#e3a57a" stroke-width="5" stroke-linecap="round" opacity=".55"/>`;
  marArmR += `<path d="M${jaw[0] - 7} ${jaw[1] + 40} L${jaw[0] + 15} ${jaw[1] + 38}" stroke="#5c3590" stroke-width="7.5" stroke-linecap="round"/><path d="M${jaw[0] - 7} ${jaw[1] + 40} L${jaw[0] + 15} ${jaw[1] + 38}" stroke="#9b72d4" stroke-width="4" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>`;
  marArmR += `<g transform="translate(${jaw[0] + 4} ${jaw[1] + 8}) rotate(-8)"><path d="M-12 14 C-16 0 -14 -16 -10 -26 C-8 -32 -2 -32 -1 -26 L0 -30 C1 -36 7 -36 8 -30 L9 -27 C11 -32 17 -31 17 -25 C18 -12 16 2 12 14Z" fill="${C.skin}"${OL(3)}/><path d="M-12 8 C-20 2 -22 -6 -18 -10 C-14 -10 -11 -4 -9 2" fill="${C.skin}"${OL(2.6)}/><path d="M-1 -26 L-1 -8 M8 -28 L8 -9" stroke="${C.sh2}" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="-6" cy="-27" rx="2.4" ry="2" fill="#7a1f2e"/><ellipse cx="3.6" cy="-31" rx="2.4" ry="2" fill="#7a1f2e"/><ellipse cx="13" cy="-27" rx="2.3" ry="1.9" fill="#7a1f2e"/></g>`;
  // cabeza del kit: perfil mirando a la IZQUIERDA (versión i, sin espejar), beso
  marHead += `<use href="#k-mar-head-profilei-beso" width="240" height="280"/>`;
}
defs += `<clipPath id="s1112-mclip"><rect x="-40" y="200" width="340" height="400"/></clipPath>`;
// ella: melena → cuerpo → cabeza → cuerpo otra vez recortado bajo la barbilla (el pelo cae a la espalda) → brazo a la mejilla de él
const mar = marHair + marBody + marHead + `<g clip-path="url(#s1112-mclip)">${marBody}</g>` + marArmR;
const marFront = '';
const backHand = '';


/* ---------------- 6. MAGIA: estela de Chispa → Abeja Grande ---------------- */
const CHX = 1262, CHY = 92, BEEX = 1700, BEEY = 380;
const trail = [];
for (let t = 0; t <= 1.0001; t += 0.025) {
  const x = CHX + (BEEX - CHX) * t + Math.sin(t * Math.PI * 3) * 44 * (1 - t * .4);
  const y = CHY + (BEEY - CHY) * t - Math.sin(t * Math.PI) * 70 + Math.cos(t * Math.PI * 3) * 22 - 22;
  trail.push([x, y, t]);
}
const trailD = 'M' + trail.map(p => `${r(p[0])} ${r(p[1])}`).join(' L');

/* ---------------- 7. POLEN / PÉTALOS ---------------- */
let pollen = '';
for (let i = 0; i < 80; i++) {
  const x = R(640, 2000), y = R(70, 760);
  if (x > 1370 && y > 640) continue;
  if (Math.hypot(x - BEEX, y - BEEY - 90) < 150) continue;
  if (x > 1030 && x < 1430 && y > 130 && y < 660) continue; // nada de motas sobre la pareja
  const s = R(1.6, 4.2);
  pollen += `<g class="a-twinkle" style="animation-delay:${r(-R(0, 3))}s"><circle cx="${r(x)}" cy="${r(y)}" r="${r(s * 2.6)}" fill="#ffe08a" opacity=".3"/><circle cx="${r(x)}" cy="${r(y)}" r="${r(s)}" fill="#fffbe0"/></g>`;
}
let petals = '';
const petal = (x, y, a, s, d) => `<g class="a-float" style="animation-delay:${d}s"><path transform="translate(${r(x)} ${r(y)}) rotate(${r(a)}) scale(${s})" d="M0 -10 C6 -6 6 6 0 12 C-6 6 -6 -6 0 -10Z" fill="url(#k-petal)" stroke="#c98a1c" stroke-width="1"/></g>`;
[[700, 470, 30, 1.2], [880, 300, 80, 1], [1010, 220, -40, 1.1], [1440, 150, 20, 1.3], [1530, 300, 120, 1], [1110, 60, 60, .9], [800, 610, -30, 1.4], [1680, 250, 10, 1.1], [1470, 500, 160, 1.2], [960, 420, 100, 1], [660, 200, 40, 1]].forEach((p, i) => petals += petal(p[0], p[1], p[2], p[3], -i * .6));

/* ---------------- 8. VIÑETA: manos entrelazadas ---------------- */
const inset = (() => {
  const W = 300, H = 210;
  let o = `<g transform="translate(588 690) rotate(-4)">`;
  o += `<rect x="-14" y="-14" width="${W + 28}" height="${H + 28}" rx="16" fill="#6a4530" opacity=".28" transform="translate(7 9)" filter="url(#k-blur4)"/>`;
  o += `<rect x="-14" y="-14" width="${W + 28}" height="${H + 28}" rx="16" fill="#faf4e8"${OL(3)}/>`;
  o += `<clipPath id="s1112-ins"><rect x="0" y="0" width="${W}" height="${H}" rx="9"/></clipPath>`;
  o += `<g clip-path="url(#s1112-ins)">`;
  o += `<rect x="0" y="0" width="${W}" height="${H}" fill="#efbd57"/>`;
  o += `<circle cx="150" cy="90" r="190" fill="url(#s1112-sun)"/>`;
  [[40, 36, 30], [256, 46, 26], [268, 172, 34], [26, 176, 28], [196, 18, 18], [110, 190, 20]].forEach(([x, y, s]) => o += `<circle cx="${x}" cy="${y}" r="${s}" fill="url(#s1112-bokeh)"/>`);
  o += `<g opacity=".45"><use href="#k-girasol-front" x="-70" y="110" width="160" height="160"/><use href="#k-girasol-front" x="226" y="-60" width="130" height="130"/></g>`;
  // --- antebrazo DERECHO de él desde la izquierda (manilla negra) ---
  o += tube('M-30 146 L96 116', 46, ALE.skin, 3.2);
  o += `<path d="M-30 158 L96 130" stroke="${ALE.sh}" stroke-width="12" stroke-linecap="round" opacity=".75"/>`;
  o += `<path d="M52 104 L62 150" stroke="#1f1a1c" stroke-width="12" stroke-linecap="round"/><path d="M53 108 L57 124" stroke="#5a5256" stroke-width="2.2" stroke-linecap="round"/>`;
  // --- antebrazo IZQUIERDO de ella desde la derecha (moña negra) ---
  o += tube('M330 146 L206 116', 42, MAR.skin, 3.2);
  o += `<path d="M330 158 L206 130" stroke="${MAR.sh}" stroke-width="10" stroke-linecap="round" opacity=".75"/>`;
  o += `<path d="M250 106 L242 148" stroke="#1f1a1c" stroke-width="8" stroke-linecap="round"/>`;
  // palma de él
  o += `<path d="M86 96 C104 86 128 88 140 96 L140 140 C126 146 104 146 90 140 C80 134 76 106 86 96Z" fill="${ALE.skin}"${OL(3)}/>`;
  // dedos de ELLA sobre el dorso de él (entrelazados), uñas vino, corazón en una uña
  const herF = [[98, 0], [112, 1], [126, 2], [138, 3]];
  herF.forEach(([y, i]) => {
    const x0 = 214, x1 = i === 3 ? 136 : 118 + i * 2, yy = y;
    o += `<path d="M${x0} ${yy - 6.5} L${x1} ${yy - 6.5} A6.5 6.5 0 0 0 ${x1} ${yy + 6.5} L${x0} ${yy + 6.5}" fill="${MAR.skin}"${OL(2.6)}/>`;
    o += `<path d="M${x1 + 3} ${yy - 4.6} A4.6 4.6 0 0 0 ${x1 + 3} ${yy + 4.6} L${x1 + 7} ${yy + 4.6} A4 4.6 0 0 0 ${x1 + 7} ${yy - 4.6}Z" fill="#7a1f2e"/>`;
    o += `<path d="M${x1 + 4} ${yy - 2.6} l3 0" stroke="#c96a78" stroke-width="1.4" stroke-linecap="round"/>`;
    if (i === 1) o += `<path transform="translate(${x1 + 5.5} ${yy + .5}) scale(.42)" d="M0 4 C-5 0 -6 -3.5 -3 -5 C-1.4 -6 0 -4.6 0 -3.4 C0 -4.6 1.4 -6 3 -5 C6 -3.5 5 0 0 4Z" fill="#f8cbd3"/>`;
  });
  // palma de ella
  o += `<path d="M214 92 C200 86 184 86 174 92 L174 146 C186 152 202 152 214 146 C224 138 226 102 214 92Z" fill="${MAR.skin}"${OL(3)}/>`;
  // anillo de flor en el anular de ella (3er dedo)
  o += `<path d="M168 119 L168 133" stroke="#e3b23c" stroke-width="3.6" stroke-linecap="round"/><g transform="translate(168 118)"><circle cx="-3" cy="-2.6" r="3.2" fill="#f7c3cd" stroke="#b5566b" stroke-width="1"/><circle cx="3" cy="-2.6" r="3.2" fill="#f7c3cd" stroke="#b5566b" stroke-width="1"/><circle cx="-3" cy="2.6" r="3.2" fill="#f7c3cd" stroke="#b5566b" stroke-width="1"/><circle cx="3" cy="2.6" r="3.2" fill="#f7c3cd" stroke="#b5566b" stroke-width="1"/><circle r="2.2" fill="#e3b23c"/></g>`;
  // dedos de ÉL sobre el dorso de ella (alternados)
  [[105, 0], [119, 1], [133, 2]].forEach(([y, i]) => {
    const x0 = 132, x1 = 196 - i * 2;
    o += `<path d="M${x0} ${y - 6.5} L${x1} ${y - 6.5} A6.5 6.5 0 0 1 ${x1} ${y + 6.5} L${x0} ${y + 6.5}" fill="${ALE.skin}"${OL(2.6)}/>`;
    o += `<path d="M${x1 - 1} ${y - 3.6} a3.6 3.6 0 0 1 0 7.2" fill="#fbe7d8" stroke="${ALE.sh2}" stroke-width="1"/>`;
  });
  // pulgar de él
  o += `<path d="M132 90 C142 80 162 78 170 84 C176 88 172 96 164 97 L136 99Z" fill="${ALE.skin}"${OL(2.6)}/>`;
  // mano DERECHA de ella apoyada encima desde abajo (pulsera morada)
  o += `<g transform="translate(-10 -18)">`;
  o += tube('M320 240 L232 182', 38, MAR.skin, 3.2);
  o += `<path d="M270 196 L252 224" stroke="#5c3590" stroke-width="12" stroke-linecap="round"/><path d="M270 196 L252 224" stroke="#9b72d4" stroke-width="6" stroke-linecap="round" stroke-dasharray="3.2 2.6"/>`;
  o += `<path d="M236 162 C222 152 196 150 184 158 C176 164 178 176 188 182 C202 190 222 194 236 190 C248 186 248 170 236 162Z" fill="${MAR.skin}"${OL(3)}/>`;
  [[188, 158, -16], [182, 168, -4], [184, 178, 8]].forEach(([x, y, a]) => o += `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M12 -5.5 L-6 -5.5 A5.5 5.5 0 0 0 -6 5.5 L12 5.5" fill="${MAR.skin}"${OL(2.4)}/><path d="M-4 -3.8 A3.8 3.8 0 0 0 -4 3.8 L-1 3.8 A3 3.8 0 0 0 -1 -3.8Z" fill="#7a1f2e"/></g>`);
  o += `</g>`;
  [[118, 58], [200, 62], [84, 80], [150, 40]].forEach(([x, y], i) => o += `<g class="a-twinkle" style="animation-delay:-${i * .7}s"><use href="#k-destello" x="${x - 12}" y="${y - 12}" width="24" height="24"/></g>`);
  o += `</g>`;
  o += `<rect x="0" y="0" width="${W}" height="${H}" rx="9" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  o += `<g transform="translate(150 -16) rotate(3)"><path d="M-52 -13 L52 -13 L48 -6 L52 1 L48 8 L52 14 L-52 14 L-48 7 L-52 0 L-48 -7Z" fill="#f5b841" opacity=".82"/><path d="M-40 -6 h80 M-40 6 h80" stroke="#fff3c4" stroke-width="2" stroke-dasharray="5 7" opacity=".8"/></g>`;
  o += `</g>`;
  return o;
})();

/* ---------------- 9. PRIMER PLANO ---------------- */
const plant = (x, base, h, id, flip) => {
  const w = h * 200 / 560;
  return `<g transform="translate(${r(x)} ${r(base)}) scale(${flip ? -1 : 1} 1)"><use href="#${id}" x="${r(-w / 2)}" y="${r(-h)}" width="${r(w)}" height="${r(h)}"/></g>`;
};
let fg = '';
fg += `<g transform="rotate(6 90 1000)">${plant(90, 1330, 1060, 's1112-p34', false)}</g>`;
fg += `<g transform="rotate(3 330 1000)">${plant(330, 1120, 520, 's1112-p34', false)}</g>`;
// esquina superior derecha: un girasol que se asoma desde fuera de cuadro, mirándolos
fg += `<g transform="translate(1930 360) rotate(-18) scale(-1.25 1.25)"><path d="M0 60 C-10 200 10 400 -20 760" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 60 C-10 200 10 400 -20 760" fill="none" stroke="url(#s1112-stem)" stroke-width="9" stroke-linecap="round"/><use href="#k-girasol-34" x="-100" y="-100" width="200" height="200"/></g>`;
let fgFlowers = '';
[[420, 960, 80, 'k-flor-lila'], [470, 985, 66, 'k-flor-blanca'], [520, 968, 74, 'k-flor-lila'], [140, 990, 64, 'k-flor-lila'], [560, 995, 58, 'k-flor-blanca'], [920, 985, 60, 'k-flor-lila'], [880, 1000, 52, 'k-flor-blanca'], [360, 990, 56, 'k-flor-blanca']].forEach(([x, y, h, id], i) => {
  fgFlowers += swayWrap(`<use href="#${id}" x="${x - h / 4}" y="${y - h}" width="${h / 2}" height="${h}"/>`, -i * .8);
});
// zona de texto R: girasoles cercanísimos desenfocados (calmo, claro)
let soft = '';
// primer plano desenfocado (profundidad de campo): luz dorada clara y calma para el texto R
soft += `<path d="M1170 1040 C1200 900 1290 800 1420 742 C1560 690 1760 676 2060 668 L2060 1040Z" fill="#f6dc94"/>`;
soft += `<path d="M1290 1040 C1320 930 1410 840 1540 792 C1680 744 1860 734 2060 730 L2060 1040Z" fill="#fcecbc"/>`;
[[1310, 950, 330, .3], [1640, 1040, 380, .26], [1960, 880, 300, .24], [1520, 790, 170, .26]].forEach(([x, y, s, o]) => {
  soft += `<g transform="translate(${x} ${y}) scale(${-s / 200} ${s / 200})" opacity="${o}"><use href="#k-girasol-front" x="-100" y="-100" width="200" height="200"/></g>`;
});
[[1480, 820, 90], [1720, 880, 120], [1900, 780, 70], [1400, 960, 70], [1820, 980, 90]].forEach(([x, y, s]) => soft += `<circle cx="${x}" cy="${y}" r="${s}" fill="url(#s1112-bokeh)"/>`);
// sombra suave bajo el dosel (profundidad) en la parte baja izquierda
defs += `<radialGradient id="s1112-vig" cx=".58" cy=".38" r=".75"><stop offset=".6" stop-color="#3a2a14" stop-opacity="0"/><stop offset="1" stop-color="#3a2a14" stop-opacity=".28"/></radialGradient>`;
const under = `<rect x="-30" y="640" width="2060" height="400" fill="url(#s1112-under)"/>`;
defs += `<linearGradient id="s1112-under" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4f24" stop-opacity="0"/><stop offset=".5" stop-color="#2f4f24" stop-opacity=".25"/><stop offset="1" stop-color="#22381c" stop-opacity=".5"/></linearGradient>`;

/* ---------------- ENSAMBLAJE ---------------- */
const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>${defs}</defs>
<!-- 1. cielo de hora mágica; el sol bajo justo detrás de la pareja -->
<g filter="url(#k-gouache)">${bg}</g>
<g>${rays}</g>
${clouds}
<!-- 2. pinos altos que rodean el campo -->
<g filter="url(#k-soft)" opacity=".5">${pinesFar}</g>
<g filter="url(#k-soft)" opacity=".9">${pinesMid}</g>
<rect x="-30" y="440" width="2060" height="190" fill="url(#s1112-haze)"/>
<!-- 3. laberinto de setos, prado lila, campo lejano -->
<g filter="url(#k-gouache-lite)">${field}${maze}${meadow}${farHeads}</g>
<rect x="-30" y="${HORIZ - 20}" width="2060" height="90" fill="url(#s1112-haze)" opacity=".8"/>
<!-- 4. filas medias: todas las cabezas giradas hacia ellos -->
<g filter="url(#k-gouache-lite)">${midRows}</g>
<rect x="-30" y="${HORIZ + 20}" width="2060" height="70" fill="url(#s1112-haze)" opacity=".55"/>
<g filter="url(#k-gouache-lite)">${row1.foliage}${row1.heads.join('')}</g>
<!-- luz de hora mágica bañando el campo -->
<circle cx="1240" cy="470" r="900" fill="url(#s1112-sun)" opacity=".35" style="mix-blend-mode:screen"/>
<!-- halo de contraluz detrás de la pareja -->
<g class="a-glow"><circle cx="1240" cy="330" r="300" fill="url(#s1112-rim)"/></g>
<!-- La Abeja Grande (Chispa ya crecida), tímida, se asoma detrás de los girasoles -->
<g transform="translate(${BEEX} ${BEEY + 90})"><g class="a-glow"><circle cx="0" cy="0" r="210" fill="url(#k-honey-glow)" opacity=".7"/></g></g>
<g class="a-float"><use href="#k-abeja-front" x="${BEEX - 175}" y="${BEEY - 90}" width="350" height="350"/></g>
${beeFront}
<!-- 5. la pareja (con halo de contraluz de su propia silueta) -->
<use href="#s1112-pareja" filter="url(#s1112-rimf)"/>
<g filter="url(#k-fig)"><g id="s1112-pareja">
  <g transform="translate(${AX} ${AY}) scale(${sA})">${ale}</g>
  <g transform="translate(${MX} ${MY}) scale(${sM})">${mar}${backHand}${marFront}</g>
</g></g>
<g filter="url(#k-gouache-lite)">${row13.foliage}${aud.foliage}</g>
${row13.heads}
${aud.heads}
<!-- Chispa brilla sobre ellos; su estela dorada crece hasta la abeja -->
<path d="${trailD}" fill="none" stroke="#fff3c4" stroke-width="26" stroke-linecap="round" opacity=".5" filter="url(#k-blur8)"/>
<path d="${trailD}" fill="none" stroke="#ffe7a0" stroke-width="7" stroke-linecap="round" opacity=".55" filter="url(#k-blur2)"/>
<path d="${trailD}" fill="none" stroke="#ffe08a" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 14" opacity=".95"/>
${trail.filter((p, i) => i % 4 === 2).map((p, i) => `<g class="a-twinkle" style="animation-delay:-${r(i * .37)}s"><use href="#k-destello" x="${r(p[0] - 9 - p[2] * 10)}" y="${r(p[1] - 9 - p[2] * 10)}" width="${r(18 + p[2] * 20)}" height="${r(18 + p[2] * 20)}"/></g>`).join('')}
<g class="a-glow"><circle cx="${CHX}" cy="${CHY}" r="120" fill="url(#k-honey-glow)" opacity=".8"/></g>
<g filter="url(#k-glow)"><circle cx="${CHX}" cy="${CHY}" r="46" fill="#fff3c4" opacity=".8"/></g>
<g class="a-float"><use href="#k-chispa-viva" x="${CHX - 75}" y="${CHY - 80}" width="150" height="150"/></g>
${petals}
${pollen}
<!-- 6. primer plano -->
<g filter="url(#s1112-dof)">${soft}</g>
${under}
<g filter="url(#k-gouache-lite)">${row16.foliage}</g>
${row16.heads}
${fg}
${fgFlowers}
<rect x="-30" y="-30" width="2060" height="1060" fill="url(#s1112-vig)"/>
<!-- 7. viñeta: sus manos unidas -->
<g filter="url(#k-fig)">${inset}</g>
<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;

const js = `// p11-12 — 6 de diciembre de 2025: el campo de girasoles (CLÍMAX). ILUSTRADOR 3.\n(window.ESCENAS = window.ESCENAS || {})['p11-12'] = \`\n${out}\`;\n`;
fs.writeFileSync('C:/Users/DELL/Cuento_Aniversario/arte/escenas/p11-12.js', js);
console.log('ok', (js.length / 1024).toFixed(1) + ' KB', 'MX', MX, 'MY', MY);
