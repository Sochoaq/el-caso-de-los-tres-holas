// v3 (ilustrador v3_B) — reescribe SOLO dos bloques marcados de arte/escenas/p20b-travesia.js:
//   <!--s20b-jinetes--> … <!--/s20b-jinetes-->  los dos jinetes en la Abeja Grande, con brazos KIT_ARM (arte/brazo.js)
//   <!--s20b-tren--> … <!--/s20b-tren-->        constelación del tren nocturno cuyo vapor dibuja un corazón (guiño Christie)
// El resto de la escena (pulida a mano) no se toca. Uso: node arte/generadores/v3B_p20b.js  [OUT=ruta] [SRC=ruta]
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

/* ---------- JINETES (marco de la abeja 640×520; cuerpos en marco de cabeza, cuello en (120,174)) ----------
   Lectura de muñecas: los dos miran a la derecha en 3/4 → el brazo CERCANO (izquierda de la pantalla) es el DERECHO.
   Él: derecho = manilla negra (mano apoyada en el muslo, junto a la rodilla); izquierdo = reloj (señala el rumbo).
   Ella: derecho = pulsera morada (rodea la cintura de él por debajo de su brazo); izquierdo = moña + anillo de flor
   (pasa por detrás de su espalda y la mano se apoya en el hombro lejano de él). */
const S = .56, AO = [248, 30], MO = [194, 34];
const a2m = q => [q[0] + (AO[0] - MO[0]) / S, q[1] + (AO[1] - MO[1]) / S];   // marco de él → marco de ella
const LIN = 'url(#s20b-linen)';
// Ella
const M_HUG = { sh: [96, 228], wr: a2m([100, 292]) };
const M_SHO = { sh: [148, 228], wr: a2m([156, 208]) };
const marHug = KA.arm({ who: 'mar', sh: M_HUG.sh, el: ik(M_HUG.sh, M_HUG.wr, 62, 56, 1), wr: M_HUG.wr, pose: 'open', thumb: -1, handAng: -4, acc: 'pulsera', shadeSide: -1 });
const shoOpts = { who: 'mar', sh: M_SHO.sh, el: ik(M_SHO.sh, M_SHO.wr, 62, 56, 1), wr: M_SHO.wr, pose: 'open', thumb: 1, handAng: 62, acc: 'mona', ring: true };
const marShoArm = KA.arm(Object.assign({}, shoOpts, { noHand: true }));
const marShoHand = KA.arm(shoOpts);
// Él
const A_PT = { who: 'ale', sh: [152, 234], angU: -24, angF: -42, handAng: -6, pose: 'open', thumb: -1, sleeve: true, sleeveFill: LIN, acc: 'reloj' };
const A_KN = { sh: [84, 250], wr: [150, 340] };
const aleKnee = KA.arm({ who: 'ale', sh: A_KN.sh, el: ik(A_KN.sh, A_KN.wr, 64, 58, 1), wr: A_KN.wr, pose: 'mitten', thumb: -1, handAng: 18, sleeve: true, sleeveFill: LIN, acc: 'manilla', shadeSide: -1 });

const marBody = `
      <use href="#k-mar-hair-back" x="0" y="0" width="240" height="480" transform="translate(-14 0)"/>
      <!-- brazo IZQUIERDO de ella (moña + anillo): pasa por detrás de la espalda de él (la mano se pinta después, sobre su hombro) -->
      ${marShoArm}
      <!-- Pierna descalza -->
      <path d="M190 398 L210 398 L210 436 L192 436Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M188 434 L212 434 C222 440 228 450 224 456 C212 460 194 460 184 454 C182 446 184 440 188 434Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Falda fluida blanca/miel -->
      <path d="M88 322 C100 328 140 330 152 322 C164 344 182 362 208 372 C226 380 228 398 214 406 C186 414 140 416 100 410 C84 406 80 386 84 368 C86 352 86 338 88 322Z"
            fill="url(#s20b-dress)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M150 342 C170 368 196 380 214 386 M120 358 C150 378 180 392 206 400" fill="none" stroke="#e4c275" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="150" cy="410" rx="64" ry="6" fill="${INK}" opacity=".15"/>
      <!-- Cuello + corpiño veraniego -->
      <path d="M110 174 L130 174 L131 216 Q120 223 109 216Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M94 214 L105 212 C110 226 116 233 123 233 C130 232 135 225 139 212 L150 214 C154 228 156 244 153 264 C151 284 150 304 152 324 C136 332 104 332 88 324 C90 304 92 284 90 264 C88 244 90 228 94 214Z"
            fill="url(#s20b-dress)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M109 216 Q122 238 135 216" fill="none" stroke="#e3b23c" stroke-width="1.3"/>
      <use href="#k-mar-head-34-sonrisa" x="0" y="0" width="240" height="280"/>
      <g transform="translate(86 100) rotate(-14)"><use href="#k-girasol-front" x="-26" y="-26" width="52" height="52"/></g>`;
const aleBody = `
      <!-- brazo IZQUIERDO de él (reloj): señala hacia delante, hacia Chispa y el mar turquesa -->
      ${KA.arm(A_PT)}
      <!-- Pierna beige arremangada y pie descalzo -->
      <path d="M188 378 L216 376 C220 408 220 434 216 456 L192 458 C192 434 190 408 188 378Z" fill="url(#k-pants-ale)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M86 352 L150 350 C170 350 198 356 214 368 C224 376 220 398 206 402 C186 404 150 406 120 408 C100 408 86 398 86 382Z" fill="url(#k-pants-ale)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="152" cy="408" rx="64" ry="6" fill="${INK}" opacity=".15"/>
      <path d="M188 452 L218 450 L218 462 L188 464Z" fill="#e6d3ae" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M190 462 L216 462 C226 468 232 478 228 484 C216 488 196 488 186 482 C184 474 186 468 190 462Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Cuello + camisa lino crema -->
      <path d="M108 174 L132 174 L133 216 Q120 223 107 216Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M92 210 C104 202 136 202 148 210 C160 216 166 228 168 242 L172 268 C164 274 156 276 148 274 L146 264 C148 302 150 332 152 366 C134 374 104 374 88 366 C90 332 90 292 92 264 L90 274 C82 276 74 274 68 270 L74 240 C76 224 84 214 92 210Z"
            fill="url(#s20b-linen)" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M108 208 L122 238 L138 208" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>`;
// recorte para la mano de ella sobre el hombro de él (marco de ella): solo asoma la mano, no el antebrazo
const hw = M_SHO.wr;
const riders = `<!--s20b-jinetes-->
    <!-- MAR DE MIEL (detrás, a horcajadas mirando a la derecha) -->
    <g transform="translate(${MO[0]} ${MO[1]}) scale(${S})">${marBody}
    </g>
    <!-- ALEJANDRO (delante, a horcajadas mirando a la derecha, camisa de lino) -->
    <g transform="translate(${AO[0]} ${AO[1]}) scale(${S})">${aleBody}
    </g>
    <!-- brazo DERECHO de ella (pulsera): rodea la cintura de él y pasa por DEBAJO de su brazo cercano -->
    <g transform="translate(${MO[0]} ${MO[1]}) scale(${S})">${marHug}</g>
    <!-- brazo DERECHO de él (manilla): la mano descansa en el muslo, junto a la rodilla; luego su cabeza -->
    <g transform="translate(${AO[0]} ${AO[1]}) scale(${S})">${aleKnee}
      <use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>
    </g>
    <!-- la mano izquierda de ella (moña + anillo) asoma sobre el hombro lejano de él -->
    <clipPath id="s20b-mano-hombro"><circle cx="${r(hw[0] + 8)}" cy="${r(hw[1] + 4)}" r="24"/></clipPath>
    <g transform="translate(${MO[0]} ${MO[1]}) scale(${S})"><g clip-path="url(#s20b-mano-hombro)">${marShoHand}</g></g>
    <!--/s20b-jinetes-->`;

/* ---------- CONSTELACIÓN DEL TREN NOCTURNO (x 1670–1910, y 120–330; fuera de L y R) ---------- */
const st = (x, y, rr = 2.4) => `<circle cx="${x}" cy="${y}" r="${rr}"/>`;
const loco = [[1846, 296], [1846, 266], [1868, 266], [1868, 252], [1880, 252], [1880, 272], [1902, 282], [1902, 312], [1846, 312]];
const car1 = [[1770, 280], [1834, 280], [1834, 312], [1770, 312]];
const car2 = [[1694, 284], [1758, 284], [1758, 314], [1694, 314]];
const poly = p => 'M' + p.map(q => q.join(' ')).join(' L') + 'Z';
let tren = `<!--s20b-tren-->
<!-- Constelación 5 (v3): tren nocturno de época (homenaje a Christie); su vapor sube y dibuja un corazón -->
<g opacity=".86">
  <path d="${poly(loco)} ${poly(car1)} ${poly(car2)} M1758 300 L1770 298 M1834 300 L1846 300 M1708 296 L1744 296 M1784 292 L1820 292"
        fill="none" stroke="#ffe496" stroke-width="1.4" stroke-dasharray="3 6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M1680 330 L1920 324" fill="none" stroke="#ffe496" stroke-width="1" stroke-dasharray="2 7" opacity=".6"/>
  <g fill="#fff6cf">
    ${loco.map(q => st(q[0], q[1])).join('')}${car1.map(q => st(q[0], q[1], 2.2)).join('')}${car2.map(q => st(q[0], q[1], 2.2)).join('')}
    ${st(1868, 324, 3.2)}${st(1888, 324, 3.2)}${st(1790, 322, 2.8)}${st(1818, 322, 2.8)}${st(1712, 324, 2.8)}${st(1740, 324, 2.8)}
  </g>
  <g class="a-twinkle" style="animation-delay:-.6s" fill="#ffd36b">${[1710, 1726, 1742, 1786, 1802, 1818].map((x, i) => `<rect x="${x - 5}" y="${i < 3 ? 291 : 287}" width="10" height="8" rx="1.5"/>`).join('')}</g>
</g>
<!-- vapor de la chimenea: bocanadas que suben y se enroscan en un corazón -->
<g class="a-drift" style="animation-delay:-12s">
  <g fill="#e8e4ff" opacity=".34">`;
const puffs = [[1874, 238, 7], [1866, 222, 8.5], [1852, 208, 9]];
// corazón de bocanadas, centrado en (1800,168)
for (let i = 0; i < 26; i++) {
  const t = i / 26 * Math.PI * 2;
  const x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
  puffs.push([r(1800 + x * 3.1), r(166 + y * 3.1), r(8 + (i % 3) * 1.6)]);
}
tren += puffs.map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}"/>`).join('');
tren += `</g>
  <g fill="#fff6cf">${st(1800, 150, 2.6)}${st(1776, 136, 2)}${st(1824, 136, 2)}${st(1800, 196, 2.4)}</g>
</g>
<g class="a-twinkle" style="animation-delay:-1.9s"><use href="#k-destello" x="1789" y="155" width="22" height="22" opacity=".85"/></g>
<!--/s20b-tren-->
`;

/* ---------- empalme ---------- */
const DEST = process.env.OUT || path.join(__dirname, '..', 'escenas', 'p20b-travesia.js');
let cur = fs.readFileSync(process.env.SRC || path.join(__dirname, '..', 'escenas', 'p20b-travesia.js'), 'utf8');
const swap = (m, fallback, block) => {
  const A = `<!--${m}-->`, B = `<!--/${m}-->`;
  let i = cur.indexOf(A), j;
  if (i >= 0) { j = cur.indexOf(B, i) + B.length; if (block.endsWith('\n') && cur[j] === '\n') j++; }
  else [i, j] = fallback();
  if (i < 0 || j < i) throw new Error('no encuentro el bloque ' + m);
  cur = cur.slice(0, i) + block + cur.slice(j);
};
swap('s20b-jinetes', () => {
  const i = cur.indexOf('<!-- MAR DE MIEL (detrás, sentada a horcajadas');
  const j = cur.indexOf('<use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>\n    </g>', i) + '<use href="#k-ale-head-34-feliz" x="0" y="0" width="240" height="280"/>\n    </g>'.length;
  return [i, j];
}, riders);
swap('s20b-tren', () => { const i = cur.indexOf('<!-- 4. Puente luminoso'); return [i, i]; }, tren);
fs.writeFileSync(DEST, cur);
console.log('ok p20b', (cur.length / 1024).toFixed(1) + ' KB');
