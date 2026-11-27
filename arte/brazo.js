/* =====================================================================
   v3 — Estándar de brazo chibi (OFICIAL). Se carga después de kit.js.
   Expone window.KIT_ARM = { arm(opts), symbols(), defs, ids }.
   Fusiona sus símbolos k-arm-* en window.KIT. Escenas: usar KIT_ARM.arm({...}) al construir su string.

   Construcción (marco de CUERPO 240×440, cabeza 240×280, misma escala):
     hombro  = esfera r 15 (Ale) / 13.5 (Mar) metida en la manga
     brazo   = cápsula ahusada hombro→codo   (r 13 → 10.5)   largo 64
     antebrazo = cápsula codo→muñeca         (r 10.5 → 8)   largo 58, con abultado a 1/3
     mano    = manopla 30×24 con pulgar, en el eje del antebrazo
     total hombro→punta de dedos ≈ 150 → la mano colgando llega a la cadera (y≈210 del cuerpo)
   Dibujo: capa de tinta (formas rellenas de #5b3a2a con trazo 6) + capa de piel encima
   (mismas formas, sin trazo) = UNA silueta continua con contorno de 3 u. Nada de stroke gordo.
   ===================================================================== */
(function () {
  'use strict';
  var INK = '#5b3a2a';
  var SKIN = {
    ale: { skin: '#f3d3b8', sh: '#e2b796', sh2: '#d4a27f', hi: '#fbe6d4' },
    mar: { skin: '#dfba9d', sh: '#c9a082', sh2: '#a87c60', hi: '#eed0b8' }
  };
  var DIM = {
    ale: { rs: 15, ru: 13, re: 10.5, rw: 8, lu: 64, lf: 58, hand: 1 },
    mar: { rs: 13.5, ru: 11.5, re: 9.5, rw: 7, lu: 62, lf: 56, hand: .92 }
  };
  function f(n) { return Math.round(n * 10) / 10; }
  function P(p) { return f(p[0]) + ' ' + f(p[1]); }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k]; }
  function len(a) { return Math.hypot(a[0], a[1]); }
  function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function deg(v) { return Math.atan2(v[1], v[0]) * 180 / Math.PI; }

  // Cápsula ahusada entre dos círculos (p1,r1) y (p2,r2): tangentes exteriores + arcos.
  function cap(p1, r1, p2, r2) {
    var d = sub(p2, p1), L = len(d), u = mul(d, 1 / L), n = [-u[1], u[0]];
    var s = (r1 - r2) / L, c = Math.sqrt(Math.max(0, 1 - s * s));
    var mA = add(mul(u, s), mul(n, c)), mB = sub(mul(u, s), mul(n, c));
    var A1 = add(p1, mul(mA, r1)), A2 = add(p2, mul(mA, r2)), B1 = add(p1, mul(mB, r1)), B2 = add(p2, mul(mB, r2));
    return 'M' + P(A1) + ' L' + P(A2) + ' A' + f(r2) + ' ' + f(r2) + ' 0 0 0 ' + P(B2) +
      ' L' + P(B1) + ' A' + f(r1) + ' ' + f(r1) + ' 0 1 0 ' + P(A1) + 'Z';
  }
  function circ(p, r) { return 'M' + f(p[0] - r) + ' ' + f(p[1]) + ' a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(2 * r) + ' 0 a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(-2 * r) + ' 0Z'; }

  /* Manopla en marco local: muñeca en (0,0), dedos hacia +x. thumb = +1 pulgar hacia +y local, -1 hacia -y.
     pose: 'mitten' (relajada), 'open' (palma abierta: dedos un poco separados, para acariciar/empujar),
           'grip' (puño que agarra: dedos doblados, se ve el barril de un objeto de ~14 u). */
  function hand(C, k, thumb, pose, nails) {
    var t = thumb, o = '';
    var palm = pose === 'grip'
      ? 'M-1 -11 C8 -14 19 -13 23 -6 C26 0 25 9 18 12 C11 14 3 13 -1 10Z'
      : 'M-1 -11 C9 -14 24 -14 30 -6 C34 1 32 11 23 13 C13 15 4 13 -1 10Z';
    var th = pose === 'open'
      ? 'M5 ' + (-9 * t) + ' C6 ' + (-21 * t) + ' 16 ' + (-25 * t) + ' 20 ' + (-17 * t) + ' C21 ' + (-12 * t) + ' 16 ' + (-8 * t) + ' 12 ' + (-7 * t)
      : 'M5 ' + (-9 * t) + ' C8 ' + (-19 * t) + ' 17 ' + (-20 * t) + ' 19 ' + (-12 * t) + ' C20 ' + (-8 * t) + ' 16 ' + (-6 * t) + ' 12 ' + (-6 * t);
    if (t < 0) palm = palm.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, function (m, x, y) { return x + ' ' + (-parseFloat(y)); });
    o += '<g transform="scale(' + k + ')">';
    o += '<path d="' + palm + '" fill="' + C.skin + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    o += '<path d="' + th + '" fill="' + C.skin + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>';
    if (pose === 'grip') {
      o += '<path d="M14 ' + (-8 * t) + ' C18 ' + (-4 * t) + ' 18 ' + (4 * t) + ' 14 ' + (8 * t) + ' M8 ' + (-6 * t) + ' C11 ' + (-2 * t) + ' 11 ' + (4 * t) + ' 8 ' + (8 * t) + '" fill="none" stroke="' + C.sh2 + '" stroke-width="1.6" stroke-linecap="round"/>';
    } else {
      o += '<path d="M20 ' + (2 * t) + ' L30 ' + (3 * t) + ' M18 ' + (7 * t) + ' L27 ' + (9 * t) + (pose === 'open' ? ' M22 ' + (-3 * t) + ' L31 ' + (-3 * t) : '') + '" stroke="' + C.sh2 + '" stroke-width="1.6" stroke-linecap="round"/>';
    }
    if (nails) {
      var tipX = pose === 'grip' ? 22 : 30;
      [[-2, 0], [3, 0], [8, -1.5]].forEach(function (q) { o += '<ellipse cx="' + (tipX + q[1]) + '" cy="' + (q[0] * t + 2 * t) + '" rx="1.6" ry="1.9" fill="#7a1f2e"/>'; });
    }
    return o + '</g>';
  }

  // Accesorio en la muñeca: banda perpendicular al antebrazo.
  function acc(type, rw) {
    var h = rw + 2.5, o = '';
    if (type === 'reloj') {
      o += '<path d="M0 ' + (-h) + ' Q3 0 0 ' + h + '" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/>' +
        '<circle cx="1.5" cy="0" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="1.5" cy="0" r="3.8" fill="#f2f4f6"/>' +
        '<path d="M1.5 0 L1.5 -2.4 M1.5 0 L3.3 .8" stroke="#4b4f55" stroke-width=".9" stroke-linecap="round"/>';
    } else if (type === 'manilla') {
      o += '<path d="M0 ' + (-h) + ' Q3 0 0 ' + h + '" fill="none" stroke="#1f1a1c" stroke-width="5.5" stroke-linecap="round"/>' +
        '<path d="M-.6 ' + (-h + 2) + ' Q1.6 0 -.6 ' + (h - 3) + '" fill="none" stroke="#5a5256" stroke-width="1.2" stroke-linecap="round"/>';
    } else if (type === 'pulsera') {
      o += '<path d="M0 ' + (-h) + ' Q3 0 0 ' + h + '" fill="none" stroke="#5c3590" stroke-width="6.4" stroke-linecap="round"/>' +
        '<path d="M0 ' + (-h) + ' Q3 0 0 ' + h + '" fill="none" stroke="#9b72d4" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>';
    } else if (type === 'mona') {
      o += '<path d="M0 ' + (-h) + ' Q3 0 0 ' + h + '" fill="none" stroke="#1f1a1c" stroke-width="4.6" stroke-linecap="round"/>';
    }
    return o;
  }

  /* arm(opts)
     who: 'ale' | 'mar'
     sh: [x,y] centro del hombro · el: codo · wr: muñeca  (los largos se respetan solos si usas angU/angF)
     o bien angU / angF en grados (0 = hacia la derecha, 90 = hacia abajo) y se calculan el y wr con los largos estándar.
     handAng: giro extra de la mano respecto al antebrazo (grados) · thumb: +1/-1 · pose: 'mitten'|'open'|'grip'
     sleeve: true para manga corta de camiseta (Ale) · sleeveFill: relleno de la manga
     acc: 'reloj'|'manilla'|'pulsera'|'mona'|null · ring: true (anillo de flor de Mar)
     noHand: true para un brazo que pasa por DETRÁS de otro cuerpo (la mano se dibuja aparte, encima, donde asoma) */
  function arm(o) {
    var who = o.who || 'ale', C = SKIN[who], D = DIM[who];
    var sh = o.sh;
    var el = o.el || add(sh, [Math.cos(o.angU * Math.PI / 180) * D.lu, Math.sin(o.angU * Math.PI / 180) * D.lu]);
    var wr = o.wr || add(el, [Math.cos(o.angF * Math.PI / 180) * D.lf, Math.sin(o.angF * Math.PI / 180) * D.lf]);
    var uF = sub(wr, el), LF = len(uF); uF = mul(uF, 1 / LF);
    var nF = [-uF[1], uF[0]];
    var swell = add(el, mul(uF, LF * .33));
    var shapes = [circ(sh, D.rs), cap(sh, D.ru, el, D.re), cap(el, D.re, swell, D.re * 1.06), cap(swell, D.re * 1.06, wr, D.rw)];
    var s = '<g class="k-arm">';
    // 1) capa de tinta (contorno exterior de la silueta unida)
    s += '<g fill="' + INK + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round">' + shapes.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>';
    // 2) capa de piel
    s += '<g fill="' + C.skin + '">' + shapes.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>';
    // 3) modelado: sombra en el lado de abajo del antebrazo y del brazo + brillo de hombro
    var side = o.shadeSide || 1;
    var uU = sub(el, sh), LU = len(uU); uU = mul(uU, 1 / LU); var nU = [-uU[1], uU[0]];
    s += '<path d="M' + P(add(lerp(sh, el, .25), mul(nU, side * (D.ru - 4)))) + ' L' + P(add(el, mul(nU, side * (D.re - 3.5)))) + '" stroke="' + C.sh + '" stroke-width="5" stroke-linecap="round" opacity=".8"/>';
    s += '<path d="M' + P(add(lerp(el, wr, .15), mul(nF, side * (D.re - 3.5)))) + ' L' + P(add(lerp(el, wr, .85), mul(nF, side * (D.rw - 3)))) + '" stroke="' + C.sh + '" stroke-width="4.5" stroke-linecap="round" opacity=".8"/>';
    s += '<circle cx="' + f(sh[0] - 4) + '" cy="' + f(sh[1] - 5) + '" r="5" fill="' + C.hi + '" opacity=".55"/>';
    // 4) pliegue del codo (solo si el codo está doblado más de 25°)
    var bend = Math.acos(Math.max(-1, Math.min(1, uU[0] * uF[0] + uU[1] * uF[1]))) * 180 / Math.PI;
    if (bend > 25) {
      var cross = uU[0] * uF[1] - uU[1] * uF[0]; // lado interno del codo
      var inner = mul(add(nU, nF), cross > 0 ? 0.5 : -0.5);
      var c0 = add(el, mul(inner, D.re * 0.9));
      s += '<path d="M' + P(add(c0, mul(uU, -5))) + ' Q' + P(add(c0, mul(inner, -2))) + ' ' + P(add(c0, mul(uF, 5))) + '" fill="none" stroke="' + C.sh2 + '" stroke-width="1.8" stroke-linecap="round"/>';
    }
    // 5) manga corta (rota con el brazo)
    if (o.sleeve) {
      var a = sh, b = lerp(sh, el, .46), ra = D.rs + 2.5, rb = D.ru + 7.5;
      s += '<path d="' + cap(a, ra, b, rb) + '" fill="' + (o.sleeveFill || '#2a2528') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
      s += '<path d="M' + P(add(b, mul(nU, rb - 2))) + ' L' + P(add(b, mul(nU, -(rb - 2)))) + '" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>';
    }
    // 6) mano (en el eje del antebrazo, girada handAng)
    var ha = deg(uF) + (o.handAng || 0);
    var hk = (o.handScale || 1) * D.hand;
    if (!o.noHand) { s += '<g transform="translate(' + P(add(wr, mul(uF, -2))) + ') rotate(' + f(ha) + ')">' + hand(C, hk, o.thumb || 1, o.pose || 'mitten', who === 'mar');
    if (o.ring) s += '<g transform="scale(' + hk + ')"><path d="M15 ' + (-6 * (o.thumb || 1)) + ' l1.5 ' + (8 * (o.thumb || 1)) + '" stroke="#e3b23c" stroke-width="2.2" stroke-linecap="round"/><circle cx="15.5" cy="' + (-2 * (o.thumb || 1)) + '" r="2.5" fill="#f1a7b5" stroke="#b5566b" stroke-width=".9"/></g>';
    s += '</g>'; }
    // 7) accesorio de muñeca
    if (o.acc) s += '<g transform="translate(' + P(add(wr, mul(uF, -6))) + ') rotate(' + f(deg(uF)) + ')">' + acc(o.acc, D.rw) + '</g>';
    return s + '</g>';
  }

  /* Símbolos de referencia (marco 0 0 220 220, HOMBRO en (40,40)).
     Uso: <use href="#k-arm-ale-bent-reloj" width="220" height="220"
               transform="translate(HX HY) rotate(GIRO) scale(S S) translate(-40 -40)"/>
     Para el brazo del otro lado de la pantalla: scale(-S S) (el accesorio es simétrico, el pulgar se espeja bien). */
  var SH = [40, 40];
  var REF = {
    // codo doblado ~95°: brazo hacia abajo y algo adelante, antebrazo sube hacia el pecho/la cara del otro
    'k-arm-ale-bent': { who: 'ale', angU: 100, angF: -15, handAng: -20, pose: 'mitten', thumb: -1, sleeve: true },
    // casi estirado (codo ~160°) hacia delante-arriba, palma abierta para acariciar / alcanzar
    'k-arm-mar-reach': { who: 'mar', angU: 35, angF: 10, handAng: -25, pose: 'open', thumb: -1 },
    // extras útiles
    'k-arm-ale-hang': { who: 'ale', angU: 96, angF: 84, handAng: 0, pose: 'mitten', thumb: 1, sleeve: true, shadeSide: -1 },
    'k-arm-mar-bent': { who: 'mar', angU: 98, angF: -20, handAng: -15, pose: 'grip', thumb: -1 },
    'k-arm-ale-lift': { who: 'ale', angU: -120, angF: -80, handAng: 90, pose: 'open', thumb: 1, sleeve: true }
  };
  var ACC = { ale: [['reloj'], ['manilla']], mar: [['pulsera'], ['mona', true]] };
  var defs = [], ids = [];
  Object.keys(REF).forEach(function (id) {
    var base = REF[id];
    ACC[base.who].forEach(function (a) {
      var o = {}; for (var k in base) o[k] = base[k];
      o.sh = SH; o.acc = a[0]; o.ring = !!a[1];
      var sid = id + '-' + a[0];
      ids.push(sid);
      defs.push('<symbol id="' + sid + '" viewBox="0 0 220 220" overflow="visible">' + arm(o) + '</symbol>');
    });
  });
  window.KIT_ARM = { arm: arm, cap: cap, hand: hand, defs: defs.join(''), ids: ids, DIM: DIM, SKIN: SKIN };
  if (window.KIT && window.KIT.defs && window.KIT.defs.indexOf('k-arm-') < 0) {
    window.KIT.defs = window.KIT.defs.replace('</defs>', defs.join('') + '</defs>');
    window.KIT.ids = (window.KIT.ids || []).concat(ids);
  }
})();
