// arte/escenas/p19c-tu-grado.js — Págs. 41–42 · Acto III (Caso n.º 17 · Tu graduación)
// Tema: Izquierda — Retrato familiar en la Universidad Nacional (fachada limpia del Auditorio León de Greiff,
//       su vestido rojo largo, su diploma de Ingeniera Industrial y el abuelo orgulloso de pie justo junto a ella).
//       Derecha   — Noche de celebración junto a Alejandro (traje negro y corbata roja) y Mar de Miel (vestido rojo),
//       cortinas metálicas negras y dorado-cobre, arco de globos, "Mi graduación" y mesita con ramos de girasoles y rosas.
(function () {
  'use strict';

  function chibiEye() {
    return '<ellipse rx="5.2" ry="6.1" fill="#fffdf8"/>' +
      '<ellipse cy=".4" rx="3.8" ry="4.6" fill="#2b1d16"/>' +
      '<circle cx="1.5" cy="-1.6" r="1.5" fill="#ffffff"/>' +
      '<circle cx="-1.2" cy="1.6" r=".7" fill="#ffffff" opacity=".88"/>' +
      '<path d="M-5.5 -1.4 C-4.2 -6.6 4.2 -6.6 5.5 -1.4" fill="none" stroke="#3b2820" stroke-width="1.9" stroke-linecap="round"/>';
  }

  function sunflowerHead(cx, cy, r) {
    var out = '<g transform="translate(' + cx + ' ' + cy + ')">';
    for (var i = 0; i < 12; i++) {
      var a = i * 30;
      var fill = (i % 2 === 0) ? '#f7c631' : '#e5a41c';
      out += '<path d="M0 0 C-3.2 -' + (r * 0.55) + ' -2.6 -' + (r * 0.96) + ' 0 -' + r + ' C2.6 -' + (r * 0.96) + ' 3.2 -' + (r * 0.55) + ' 0 0Z" fill="' + fill + '" stroke="#9e6712" stroke-width=".85" transform="rotate(' + a + ')"/>';
    }
    out += '<circle r="' + (r * 0.44) + '" fill="#593818" stroke="#3d240d" stroke-width="1.1"/>' +
      '<circle cx="-' + (r * 0.14) + '" cy="-' + (r * 0.14) + '" r="' + (r * 0.14) + '" fill="#8a5a26" opacity=".65"/>' +
      '</g>';
    return out;
  }

  function roseHead(cx, cy, r, fillCol) {
    return '<g transform="translate(' + cx + ' ' + cy + ')">' +
      '<circle r="' + r + '" fill="' + fillCol + '" stroke="#5b181b" stroke-width="1.3"/>' +
      '<path d="M-' + (r * 0.48) + ' -' + (r * 0.12) + ' Q0 -' + (r * 0.65) + ' ' + (r * 0.48) + ' -' + (r * 0.08) + ' Q' + (r * 0.35) + ' ' + (r * 0.48) + ' -' + (r * 0.28) + ' ' + (r * 0.36) + '" fill="none" stroke="#f27a7e" stroke-width="1.25" stroke-linecap="round"/>' +
      '</g>';
  }

  function bouquet(x, y, rot, sc) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + sc + ')">' +
      // Papel lila/lavanda suave del ramo
      '<polygon points="-24,10 26,10 8,62 -8,62" fill="#e6daf2" stroke="#5b3a2a" stroke-width="2.1" stroke-linejoin="round"/>' +
      '<path d="M-20 12 Q0 24 20 12" fill="#d5c2ea" stroke="#5b3a2a" stroke-width="1.5"/>' +
      '<path d="M-9 56 Q0 52 9 56" fill="none" stroke="#a884cc" stroke-width="2.5" stroke-linecap="round"/>' +
      // Hojas verdes
      '<ellipse cx="-24" cy="-2" rx="14" ry="7" transform="rotate(-35 -24 -2)" fill="#4d8a3f" stroke="#365c2b" stroke-width="1.5"/>' +
      '<ellipse cx="22" cy="-2" rx="14" ry="7" transform="rotate(30 22 -2)" fill="#4d8a3f" stroke="#365c2b" stroke-width="1.5"/>' +
      '<ellipse cx="0" cy="-18" rx="12" ry="6.5" fill="#5aa048" stroke="#365c2b" stroke-width="1.5"/>' +
      // Girasoles multipétalo + rosas rojas espiraladas
      sunflowerHead(-14, -5, 14) +
      sunflowerHead(13, -7, 14) +
      sunflowerHead(0, -19, 12.5) +
      roseHead(-2, 3, 9.2, '#c9282c') +
      roseHead(15, 7, 8.2, '#b81d22') +
      roseHead(-16, 8, 7.8, '#d43236') +
      '</g>';
  }

  // Ramo de pie en un florero de cobre; (x, y) es el punto donde el florero toca la mesa
  function floreroConRamo(x, y, sc, nombre) {
    return '<ellipse cx="' + (x + 4) + '" cy="' + y + '" rx="' + 24 * sc + '" ry="5" fill="#42312a" opacity=".35"/>' +
      bouquet(x, y - 62 * sc, 0, sc) +
      '<g data-apoya="mesa-ramos" data-nombre="' + nombre + '"><path d="M' + (x - 21 * sc) + ' ' + (y - 28 * sc) + ' L' + (x + 21 * sc) + ' ' + (y - 28 * sc) + ' L' + (x + 14 * sc) + ' ' + y + ' Q' + x + ' ' + (y + 4) + ' ' + (x - 14 * sc) + ' ' + y + 'Z" fill="#c47a52" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/></g>' +
      '<path d="M' + (x - 14 * sc) + ' ' + (y - 21 * sc) + ' L' + (x - 10 * sc) + ' ' + (y - 6 * sc) + '" stroke="#f0b48c" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
  }

  function diplomaFrame(x, y, w, h, rot) {
    var hw = w / 2, hh = h / 2;
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
      '<rect x="' + (-hw - 3) + '" y="' + (-hh - 3) + '" width="' + (w + 6) + '" height="' + (h + 6) + '" rx="4" fill="#1e2b45" stroke="#121a2d" stroke-width="2.4"/>' +
      '<rect x="' + (-hw) + '" y="' + (-hh) + '" width="' + w + '" height="' + h + '" rx="2" fill="#fcf6e4" stroke="#d5c69d" stroke-width="1.4"/>' +
      '<polygon points="' + (-hw) + ',' + (-hh) + ' ' + (-hw + 16) + ',' + (-hh) + ' ' + (-hw) + ',' + (-hh + 16) + '" fill="#1e2b45"/>' +
      '<polygon points="' + hw + ',' + (-hh) + ' ' + (hw - 16) + ',' + (-hh) + ' ' + hw + ',' + (-hh + 16) + '" fill="#1e2b45"/>' +
      '<polygon points="' + (-hw) + ',' + hh + ' ' + (-hw + 16) + ',' + hh + ' ' + (-hw) + ',' + (hh - 16) + '" fill="#1e2b45"/>' +
      '<polygon points="' + hw + ',' + hh + ' ' + (hw - 16) + ',' + hh + ' ' + hw + ',' + (hh - 16) + '" fill="#1e2b45"/>' +
      '<circle cx="0" cy="' + (-hh + 26) + '" r="8" fill="#e5b84b" stroke="#6e4b1c" stroke-width="1.4"/>' +
      '<circle cx="0" cy="' + (-hh + 26) + '" r="4" fill="#b7322a"/>' +
      '<text x="0" y="' + (-hh + 47) + '" text-anchor="middle" font-family="Georgia, serif" font-size="' + Math.round(w * 0.088) + '" font-weight="700" fill="#4e3d28">Universidad Nacional</text>' +
      '<text x="0" y="' + (-hh + 62) + '" text-anchor="middle" font-family="Georgia, serif" font-size="' + Math.round(w * 0.078) + '" fill="#6b5638">Ingeniera Industrial</text>' +
      '<line x1="' + (-hw * 0.58) + '" y1="' + (-hh + 72) + '" x2="' + (hw * 0.58) + '" y2="' + (-hh + 72) + '" stroke="#cbb88c" stroke-width="1.3"/>' +
      '<line x1="' + (-hw * 0.45) + '" y1="' + (-hh + 82) + '" x2="' + (hw * 0.45) + '" y2="' + (-hh + 82) + '" stroke="#d9caa4" stroke-width="1.2"/>' +
      '<text x="0" y="' + (hh - 32) + '" text-anchor="middle" font-family="Georgia, serif" font-size="' + Math.round(w * 0.095) + '" font-weight="700" letter-spacing="1.6" fill="#5e4a30">DIPLOMA</text>' +
      '<path d="M' + (-hw * 0.55) + ' ' + (hh - 16) + ' q8 -5 16 0 M' + (-8) + ' ' + (hh - 16) + ' q8 -5 16 0 M' + (hw * 0.25) + ' ' + (hh - 16) + ' q8 -5 16 0" fill="none" stroke="#8a7456" stroke-width="1.2" stroke-linecap="round"/>' +
      '</g>';
  }

  function balloon(cx, cy, rx, ry, fillId, rot) {
    return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ')">' +
      '<ellipse rx="' + rx + '" ry="' + ry + '" fill="url(#' + fillId + ')" stroke="#4c3226" stroke-width="1.8"/>' +
      '<ellipse cx="' + (-rx * 0.34) + '" cy="' + (-ry * 0.34) + '" rx="' + (rx * 0.22) + '" ry="' + (ry * 0.16) + '" fill="#ffffff" opacity=".46" transform="rotate(-24)"/>' +
      '</g>';
  }

  // Hojas de tinsel negras y dorado-cobre para cortina de fiesta (desde x=1012, nunca cruza al lomo izquierdo)
  var tinselStrips = '';
  for (var xT = 1012; xT <= 1988; xT += 16) {
    var isGold = xT >= 1330 && xT <= 1715;
    var col = isGold ? ((xT % 32 === 0) ? '#d98f5c' : '#b86e42') : ((xT % 32 === 0) ? '#26212c' : '#141019');
    var op = xT > 1650 ? '0.28' : (isGold ? '0.72' : '0.78');
    var sway = ((xT % 48) - 24) * 0.35;
    tinselStrips += '<path d="M' + xT + ' 20 Q' + (xT + sway) + ' 360 ' + (xT - sway * 0.4) + ' 690" fill="none" stroke="' + col + '" stroke-width="3.6" opacity="' + op + '"/>';
  }

  // Ladrillos suaves en la plaza UNAL (izquierda hasta x=1000)
  var bricks = '';
  for (var by = 595; by <= 990; by += 34) {
    var off = ((by / 34) % 2) * 28;
    for (var bx = -10 + off; bx < 995; bx += 64) {
      bricks += '<rect x="' + bx + '" y="' + by + '" width="58" height="28" rx="3" fill="#c77e66" opacity=".16"/>';
    }
  }

  // Letras globo doradas luminosas "Mi graduación" (centradas sobre la pareja derecha)
  var bannerText = '<g transform="translate(1310 226)" opacity=".95">' +
    '<text x="-175" y="-2" font-family="\'Playfair Display\', Georgia, serif" font-style="italic" font-weight="900" font-size="64" fill="url(#s19c-foil)" stroke="#9e6416" stroke-width="1.6" letter-spacing="1">Mi</text>' +
    '<text x="-76" y="14" font-family="\'Playfair Display\', Georgia, serif" font-style="italic" font-weight="900" font-size="60" fill="url(#s19c-foil)" stroke="#9e6416" stroke-width="1.5" letter-spacing=".5">graduación</text>' +
    '</g>';

  // Pareja derecha (Foto 5): Alejandro (traje negro, corbata roja) y Mar de Miel (vestido rojo) mejilla con mejilla, diploma en mano
  var coupleCelebration = '<g id="s19c-couple-night" filter="url(#k-fig)">' +
    // Sombra suave + destello cálido de piso bajo zapatos para separar del fondo oscuro
    '<ellipse cx="1216" cy="918" rx="174" ry="22" fill="#2a212e" opacity=".48"/>' +
    '<ellipse cx="1218" cy="918" rx="146" ry="14" fill="#09060c" opacity=".62"/>' +
    // Cabello largo trasero de Mar
    '<g transform="translate(1196 254) rotate(-8 110 220) scale(0.92)">' +
      '<use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>' +
    '</g>' +
    // ALEJANDRO (inclinado con cariño hacia la derecha, mejilla junto a Mar)
    '<g transform="translate(1062 240) rotate(8 120 260) scale(0.92)">' +
      '<path d="M76 406 L154 406 L158 688 L122 688 L116 480 L110 480 L104 688 L72 688 Z" fill="#17141a" stroke="#4c3b36" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<path d="M66 684 L106 684 L108 710 L54 710 C48 702 52 690 66 684Z" fill="#18141c" stroke="#5b4942" stroke-width="2.8"/>' +
      '<path d="M120 684 L162 684 C174 690 178 702 172 710 L118 710 Z" fill="#18141c" stroke="#5b4942" stroke-width="2.8"/>' +
      '<path d="M62 216 C36 254 40 318 68 354 L90 342 C68 312 66 268 82 232Z" fill="#1f1b24" stroke="#42312a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M64 202 C82 192 148 192 166 202 C178 214 176 312 170 416 C138 426 92 426 60 416 C54 312 52 214 64 202Z" fill="url(#s19c-suit)" stroke="#42312a" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<polygon points="94,196 136,196 115,310" fill="#fbf7ef" stroke="#42312a" stroke-width="2.2"/>' +
      '<polygon points="109,202 121,202 125,288 115,306 105,288" fill="#d93832" stroke="#42312a" stroke-width="2"/>' +
      '<path d="M88 200 L106 286 M142 200 L124 286" stroke="#3c3442" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M103 164 L127 164 L128 202 Q115 210 102 202Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.8"/>' +
      '<use href="#k-ale-head-front-feliz" x="-5" y="-12" width="240" height="280"/>' +
      '<ellipse cx="80" cy="144" rx="14" ry="8" fill="url(#k-blush)" opacity=".65"/>' +
      '<ellipse cx="148" cy="144" rx="14" ry="8" fill="url(#k-blush)" opacity=".65"/>' +
    '</g>' +
    // MAR DE MIEL (vestido rojo largo, mejilla apoyada suavemente hacia Alejandro)
    '<g transform="translate(1188 248) rotate(-8 120 260) scale(0.92)">' +
      '<ellipse cx="102" cy="702" rx="17" ry="8" fill="#e8d8cc" stroke="#5b3a2a" stroke-width="2.5"/>' +
      '<ellipse cx="138" cy="702" rx="17" ry="8" fill="#e8d8cc" stroke="#5b3a2a" stroke-width="2.5"/>' +
      '<path d="M107 168 L133 168 L134 214 Q120 222 106 214Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.8"/>' +
      '<path d="M84 214 C96 202 144 202 156 214 L154 242 L86 242Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4"/>' +
      '<path d="M82 230 C98 218 112 222 120 232 C128 222 142 218 158 230 C166 264 162 312 156 352 C178 468 192 594 198 696 C152 712 88 712 42 696 C48 594 62 468 84 352 C78 312 74 264 82 230Z" fill="url(#s19c-red-gown)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<path d="M68 236 C78 226 92 228 96 240 C92 256 76 258 66 250 Z" fill="#d92b32" stroke="#5b3a2a" stroke-width="2.4"/>' +
      '<path d="M172 236 C162 226 148 228 144 240 C148 256 164 258 174 250 Z" fill="#d92b32" stroke="#5b3a2a" stroke-width="2.4"/>' +
      '<path d="M98 370 C88 485 78 596 72 698 M120 374 L120 704 M142 370 C152 485 162 596 168 698" fill="none" stroke="#99191f" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M76 244 C56 286 58 342 82 372 L98 358 C78 334 78 290 92 252Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<use href="#k-mar-head-front-risa" x="0" y="-8" width="240" height="280"/>' +
    '</g>' +
    // DIPLOMA COMPARTIDO ENTRE AMBOS
    diplomaFrame(1218, 578, 152, 198, -2) +
    '<circle cx="1138" cy="594" r="11" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6"/>' +
    '<circle cx="1298" cy="602" r="11" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>' +
    '</g>';

  var svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="s19c-day-sky" x1="0" y1="0" x2=".9" y2="1">
    <stop offset="0" stop-color="#c3def0"/>
    <stop offset=".58" stop-color="#dcebf6"/>
    <stop offset="1" stop-color="#f2f6f9"/>
  </linearGradient>
  <linearGradient id="s19c-unal-wall" x1="0" y1="0" x2=".7" y2="1">
    <stop offset="0" stop-color="#f9f7f2"/>
    <stop offset=".65" stop-color="#f2efe7"/>
    <stop offset="1" stop-color="#e8e4da"/>
  </linearGradient>
  <linearGradient id="s19c-unal-wing" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#e7e4dc"/>
    <stop offset="1" stop-color="#efede5"/>
  </linearGradient>
  <linearGradient id="s19c-plaza" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#e4bfb0"/>
    <stop offset=".55" stop-color="#d5a694"/>
    <stop offset="1" stop-color="#c48e7a"/>
  </linearGradient>
  <linearGradient id="s19c-night-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#221723"/>
    <stop offset=".5" stop-color="#19131e"/>
    <stop offset="1" stop-color="#110d16"/>
  </linearGradient>
  <radialGradient id="s19c-night-r-quiet" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#140f1a" stop-opacity=".95"/>
    <stop offset=".7" stop-color="#140f1a" stop-opacity=".7"/>
    <stop offset="1" stop-color="#140f1a" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="s19c-red-gown" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ec3a42"/>
    <stop offset=".52" stop-color="#cc1e26"/>
    <stop offset="1" stop-color="#961219"/>
  </linearGradient>
  <linearGradient id="s19c-suit" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#312b36"/>
    <stop offset=".55" stop-color="#201b24"/>
    <stop offset="1" stop-color="#141118"/>
  </linearGradient>
  <linearGradient id="s19c-foil" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff8c8"/>
    <stop offset=".38" stop-color="#f7c448"/>
    <stop offset=".75" stop-color="#d48a20"/>
    <stop offset="1" stop-color="#fce288"/>
  </linearGradient>
  <radialGradient id="s19c-bal-gold" cx=".35" cy=".32" r=".7">
    <stop offset="0" stop-color="#ffe7ad"/>
    <stop offset=".5" stop-color="#d89242"/>
    <stop offset="1" stop-color="#7c471b"/>
  </radialGradient>
  <radialGradient id="s19c-bal-rose" cx=".35" cy=".32" r=".7">
    <stop offset="0" stop-color="#ffe0cc"/>
    <stop offset=".5" stop-color="#c67855"/>
    <stop offset="1" stop-color="#6b3724"/>
  </radialGradient>
  <radialGradient id="s19c-bal-black" cx=".35" cy=".32" r=".7">
    <stop offset="0" stop-color="#6a6275"/>
    <stop offset=".48" stop-color="#2c2734"/>
    <stop offset="1" stop-color="#120e16"/>
  </radialGradient>
  <radialGradient id="s19c-bal-pearl" cx=".35" cy=".32" r=".7">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".85"/>
    <stop offset=".6" stop-color="#dfd9d2" stop-opacity=".55"/>
    <stop offset="1" stop-color="#99918b" stop-opacity=".42"/>
  </radialGradient>

  <g id="s19c-eye">${chibiEye()}</g>
</defs>

<!-- ========================================================================
     1. FONDO DIVIDIDO EXACTO EN x=1000 — AUDITORIO LEÓN DE GREIFF / PLAZA CHE UNAL
     ======================================================================== -->
<!-- Cielo luminoso de Bogotá + nubes suaves -->
<rect x="-30" y="-30" width="1030" height="590" fill="url(#s19c-day-sky)"/>
<g opacity=".72">
  <ellipse cx="145" cy="48" rx="165" ry="44" fill="#ffffff"/>
  <ellipse cx="520" cy="40" rx="185" ry="48" fill="#ffffff"/>
  <ellipse cx="780" cy="72" rx="155" ry="42" fill="#f7fafc"/>
</g>
<!-- Cerros Orientales y árboles verdes del campus a la derecha (como foto real del León de Greiff) -->
<path d="M845 318 Q918 225 1000 202 L1000 510 L845 510 Z" fill="#8fa7b6" opacity=".52"/>
<g opacity=".9">
  <ellipse cx="942" cy="396" rx="46" ry="74" fill="#4f7443"/>
  <ellipse cx="980" cy="348" rx="44" ry="86" fill="#416437"/>
  <ellipse cx="964" cy="462" rx="52" ry="54" fill="#5e834d"/>
  <rect x="935" y="458" width="12" height="72" fill="#5b3f2e"/>
  <rect x="974" y="432" width="12" height="98" fill="#4d3426"/>
</g>

<!-- Ala baja adyacente al extremo izquierdo -->
<path d="M-30 225 L68 225 L68 534 L-30 534 Z" fill="#ebe9e1" stroke="#d5d0c4" stroke-width="1.6"/>
<rect x="-12" y="294" width="66" height="46" fill="#56676e" opacity=".78"/>
<rect x="-12" y="388" width="66" height="50" fill="#4e5d64" opacity=".78"/>

<!-- Prisma blanco del Auditorio León de Greiff en perspectiva (SIN letreros, fachada limpia) -->
<!-- Ala lateral izquierda -->
<path d="M62 146 L392 84 L392 436 L62 436 Z" fill="url(#s19c-unal-wing)" stroke="#d6d1c5" stroke-width="1.6"/>
<!-- Franja de ventanales altos sobre el alero izquierdo -->
<rect x="62" y="366" width="136" height="58" fill="#59686f" opacity=".72"/>
<path d="M84 366 V424 M106 366 V424 M128 366 V424 M150 366 V424 M172 366 V424" stroke="#d6d1c5" stroke-width="3.2"/>

<!-- Fachada blanca frontal principal limpia del Auditorio León de Greiff -->
<path d="M392 84 L922 126 L922 436 L392 436 Z" fill="url(#s19c-unal-wall)" stroke="#d5d0c4" stroke-width="1.8"/>
<!-- Cornisa superior finita + 4 reflectores diminutos sobre el techo -->
<path d="M62 146 L392 84 L922 126 L922 132 L392 91 L62 152 Z" fill="#c9c4b8"/>
<g fill="#5b5752">
  <rect x="200" y="110" width="8" height="7"/><rect x="466" y="79" width="8" height="7"/>
  <rect x="688" y="96" width="8" height="7"/><rect x="874" y="111" width="8" height="7"/>
</g>
<!-- Juntas sutiles de concreto del edificio blanco -->
<path d="M392 248 L922 262 M392 350 L922 354" fill="none" stroke="#e2ddd1" stroke-width="1.2" opacity=".75"/>

<!-- Pórtico inferior con columnas verticales de concreto y cristales oscuros (bajo y=436) -->
<g>
  <rect x="26" y="436" width="896" height="98" fill="#32383b"/>
  <!-- Columnas rítmicas del pórtico del Auditorio León de Greiff -->
  <path d="M68 436 V534 M120 436 V534 M172 436 V534 M224 436 V534 M276 436 V534 M328 436 V534 M392 436 V534 M472 436 V534 M552 436 V534 M632 436 V534 M712 436 V534 M792 436 V534 M868 436 V534 M914 436 V534" stroke="#cfc9bd" stroke-width="6"/>
  <!-- Pequeño letrero rojo de taquilla/puerta a la derecha (tal como la foto real) -->
  <rect x="880" y="446" width="32" height="10" rx="2" fill="#9c2828"/>
</g>

<!-- Gradas bajas de ladrillo y plaza de la Che exactas hasta x=1000 -->
<rect x="-30" y="534" width="1030" height="28" fill="#b47560" stroke="#8a5646" stroke-width="1.5"/>
<line x1="-30" y1="544" x2="1000" y2="544" stroke="#8a5646" stroke-width="1.2" opacity=".6"/>
<line x1="-30" y1="553" x2="1000" y2="553" stroke="#8a5646" stroke-width="1.2" opacity=".6"/>
<g filter="url(#k-gouache-lite)">
  <rect x="-30" y="562" width="1030" height="468" fill="url(#s19c-plaza)"/>
</g>
${bricks}

<!-- Derecha (Pág. 42): Salón nocturno estrictamente desde x=1000 -->
<rect x="1000" y="-30" width="1030" height="1060" fill="url(#s19c-night-bg)"/>
<g opacity=".34">
  <rect x="1640" y="40" width="380" height="620" fill="#1b2638"/>
  <path d="M1785 40 V660 M1640 320 H2020" stroke="#364256" stroke-width="8"/>
  <circle cx="1710" cy="220" r="12" fill="#ffe194"/><circle cx="1840" cy="255" r="9" fill="#ffd27d"/>
  <circle cx="1920" cy="195" r="11" fill="#ffe194"/><circle cx="1740" cy="460" r="7" fill="#ffd27d"/>
</g>
${tinselStrips}
<ellipse cx="1710" cy="840" rx="340" ry="190" fill="url(#s19c-night-r-quiet)"/>

<!-- ========================================================================
     2. PÁG. 41 (IZQUIERDA) — RETRATO FAMILIAR UNAL (11 PERSONAS, ABUELO PRESENTE)
     ======================================================================== -->
<g fill="#734535" opacity=".26" filter="url(#k-blur4)">
  <ellipse cx="145" cy="866" rx="28" ry="8"/><ellipse cx="228" cy="893" rx="24" ry="7"/>
  <ellipse cx="292" cy="858" rx="26" ry="8"/><ellipse cx="390" cy="864" rx="28" ry="8"/>
  <ellipse cx="428" cy="892" rx="22" ry="7"/><ellipse cx="536" cy="888" rx="48" ry="10"/>
  <ellipse cx="652" cy="884" rx="22" ry="7"/><ellipse cx="692" cy="856" rx="26" ry="8"/>
  <ellipse cx="772" cy="882" rx="24" ry="7"/><ellipse cx="845" cy="878" rx="28" ry="8"/>
</g>

<g id="s19c-unal-family" filter="url(#k-fig)">

  <!-- 1) Abuela de Tame -->
  <g transform="translate(145 588)">
    <path d="M-20 156 L-6 156 L-8 272 L-22 272Z M6 156 L20 156 L22 272 L8 272Z" fill="#e2b494" stroke="#5b3a2a" stroke-width="2.4"/>
    <ellipse cx="-14" cy="276" rx="14" ry="7" fill="#d8c3a5" stroke="#5b3a2a" stroke-width="2.2"/>
    <ellipse cx="14" cy="276" rx="14" ry="7" fill="#d8c3a5" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-32 4 L32 4 L40 184 C16 192 -16 192 -40 184Z" fill="#f7f4ef" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-28 110 Q-12 96 0 116 Q16 96 28 118 L34 180 C12 186 -12 186 -34 180Z" fill="#242026" opacity=".88"/>
    <path d="M-36 0 C-38 -14 -20 -18 -8 -14 L-6 122 L-40 122Z M36 0 C38 -14 20 -18 8 -14 L6 122 L40 122Z" fill="#231f25" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-9 -34 L9 -34 L10 -14 Q0 -9 -10 -14Z" fill="#e2b494" stroke="#5b3a2a" stroke-width="2.2"/>
    <circle cx="0" cy="-85" r="12" fill="#5e545b" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M0 -84 C19 -84 26 -72 25 -56 C24 -40 13 -29 0 -29 C-13 -29 -24 -40 -25 -56 C-26 -72 -19 -84 0 -84Z" fill="#e2b494" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-24 -64 C-22 -86 22 -86 24 -64 C14 -76 -14 -76 -24 -64Z" fill="#6b6068"/>
    <use href="#s19c-eye" x="-9" y="-58" width="12" height="14"/><use href="#s19c-eye" x="9" y="-58" width="12" height="14"/>
    <rect x="-19" y="-65" width="16" height="12" rx="3" fill="#fff" fill-opacity=".22" stroke="#5b3a2a" stroke-width="1.8"/>
    <rect x="3" y="-65" width="16" height="12" rx="3" fill="#fff" fill-opacity=".22" stroke="#5b3a2a" stroke-width="1.8"/>
    <line x1="-3" y1="-59" x2="3" y2="-59" stroke="#5b3a2a" stroke-width="1.8"/>
    <path d="M-7 -43 Q0 -37 7 -43" fill="none" stroke="#5b3a2a" stroke-width="2.1" stroke-linecap="round"/>
    ${bouquet(16, 62, -10, 0.9)}
    <circle cx="-12" cy="74" r="6.5" fill="#e2b494" stroke="#5b3a2a" stroke-width="2"/>
  </g>

  <!-- 2) Mamá / Tía #1 (raya ladeada, aretes dorados y ramo multipétalo) -->
  <g transform="translate(292 584)">
    <path d="M-16 176 L-5 176 L-6 266 L-17 266Z M5 176 L16 176 L17 266 L6 266Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <ellipse cx="-11" cy="270" rx="12" ry="6" fill="#231f25" stroke="#5b3a2a" stroke-width="2"/>
    <ellipse cx="11" cy="270" rx="12" ry="6" fill="#231f25" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-26 4 C-28 -12 -14 -16 0 -16 C14 -16 28 -12 26 4 L34 176 L-34 176Z" fill="#231f25" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-28 96 L28 96 L35 178 C12 184 -12 184 -35 178Z" fill="#9c2326" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-26 -54 C-32 -28 -30 4 -24 24 L24 24 C30 4 32 -28 26 -54Z" fill="#1b1619"/>
    <path d="M-8 -32 L8 -32 L9 -12 Q0 -7 -9 -12Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 -80 C18 -80 25 -68 24 -52 C23 -36 12 -26 0 -26 C-12 -26 -23 -36 -24 -52 C-25 -68 -18 -80 0 -80Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-24 -56 C-24 -84 24 -84 24 -56 C12 -74 -2 -76 -8 -68 C-14 -72 -20 -68 -24 -56Z" fill="#1b1619"/>
    <circle cx="-24" cy="-47" r="2.8" fill="#f5c24b" stroke="#5b3a2a" stroke-width="1.2"/>
    <circle cx="24" cy="-47" r="2.8" fill="#f5c24b" stroke="#5b3a2a" stroke-width="1.2"/>
    <use href="#s19c-eye" x="-8.5" y="-54" width="12" height="14"/><use href="#s19c-eye" x="8.5" y="-54" width="12" height="14"/>
    <path d="M-7 -40 Q0 -33 7 -40" fill="none" stroke="#5b3a2a" stroke-width="2" stroke-linecap="round"/>
    ${bouquet(-36, 48, -14, 0.85)}
    <circle cx="-26" cy="70" r="6.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
  </g>

  <!-- 3) ABUELO DE PIE JUNTO A VALENTINA (chaqueta café, gafas, sonrisa radiante y abrazo tras Valentina) -->
  <g id="s19c-abuelo-present" transform="translate(390 562)">
    <path d="M-21 154 L-5 154 L-7 294 L-23 294Z M5 154 L21 154 L23 294 L7 294Z" fill="#2a242b" stroke="#5b3a2a" stroke-width="2.6"/>
    <ellipse cx="-14" cy="298" rx="15" ry="8" fill="#1e1a20" stroke="#5b3a2a" stroke-width="2.2"/>
    <ellipse cx="14" cy="298" rx="15" ry="8" fill="#1e1a20" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-32 8 C-44 38 -46 72 -40 100 L-26 96 C-30 70 -30 42 -20 20Z" fill="#634f3d" stroke="#473424" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="-33" cy="102" r="7" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.1"/>
    <path d="M26 10 C48 18 68 34 80 50 L68 58 C56 44 40 30 22 22Z" fill="#5e4a38" stroke="#473424" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-32 6 C-34 -12 -18 -18 0 -18 C18 -18 34 -12 32 6 L38 164 C16 172 -16 172 -38 164Z" fill="#634f3d" stroke="#473424" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="0" y1="-4" x2="0" y2="164" stroke="#423225" stroke-width="2.4"/>
    <path d="M-12 -18 L0 -2 L12 -18" fill="#f7f2e8" stroke="#473424" stroke-width="1.8"/>
    <path d="M-24 98 L-10 112 M24 98 L10 112" stroke="#473424" stroke-width="2" stroke-linecap="round"/>
    <path d="M-10 -38 L10 -38 L11 -16 Q0 -10 -11 -16Z" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.5"/>
    <circle cx="-30" cy="-58" r="4.6" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2"/>
    <circle cx="30" cy="-58" r="4.6" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M0 -92 C21 -92 30 -76 29 -58 C28 -40 15 -28 0 -28 C-15 -28 -28 -40 -29 -58 C-30 -76 -21 -92 0 -92Z" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.8"/>
    <!-- Cabello plateado con volumen completo igual al de Tame (p12a) -->
    <path d="M-31 -62 C-34 -88 -20 -106 0 -106 C20 -106 34 -88 31 -62 C27 -74 20 -80 11 -82 C2 -84 -5 -81 -12 -82 C-20 -80 -27 -74 -31 -62 Z" fill="#7c818a" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M-20 -86 C-10 -98 12 -98 22 -86 C12 -91 -10 -91 -20 -86 Z" fill="#b4b9c2" opacity=".8"/>
    <path d="M-17 -70 Q-10 -74 -3 -70 M3 -70 Q10 -74 17 -70" fill="none" stroke="#50545c" stroke-width="2.2" stroke-linecap="round"/>
    <use href="#s19c-eye" x="-10" y="-61" width="13" height="15"/><use href="#s19c-eye" x="10" y="-61" width="13" height="15"/>
    <rect x="-21" y="-68" width="18" height="13" rx="3" fill="#252832" fill-opacity=".24" stroke="#22242b" stroke-width="2.2"/>
    <rect x="3" y="-68" width="18" height="13" rx="3" fill="#252832" fill-opacity=".24" stroke="#22242b" stroke-width="2.2"/>
    <path d="M-3 -62 L3 -62 M-28 -62 L-21 -62 M21 -62 L28 -62" fill="none" stroke="#22242b" stroke-width="2"/>
    <ellipse cx="-16" cy="-51" rx="6" ry="3.5" fill="#f29b9b" opacity=".52"/>
    <ellipse cx="16" cy="-51" rx="6" ry="3.5" fill="#f29b9b" opacity=".52"/>
    <path d="M-9 -44 Q0 -36 9 -44" fill="none" stroke="#5b3a2a" stroke-width="2.4" stroke-linecap="round"/>
  </g>

  <!-- 4) Papá / Tío #1 (mangas y brazos completos con camisa azul claro, pantalón oscuro, zapatos y barba corta) -->
  <g transform="translate(468 552)">
    <path d="M-16 116 L-4 116 L-5 240 L-16 240Z M4 116 L16 116 L16 240 L5 240Z" fill="#232a36" stroke="#5b3a2a" stroke-width="2.2"/>
    <ellipse cx="-10" cy="244" rx="12" ry="6" fill="#1e1a20" stroke="#5b3a2a" stroke-width="1.9"/>
    <ellipse cx="10" cy="244" rx="12" ry="6" fill="#1e1a20" stroke="#5b3a2a" stroke-width="1.9"/>
    <!-- Mangas y brazos relajados a ambos lados -->
    <path d="M-24 6 C-34 30 -36 62 -30 88 L-18 84 C-22 60 -22 34 -16 14Z" fill="#dde8f0" stroke="#5b3a2a" stroke-width="2.3" stroke-linejoin="round"/>
    <circle cx="-24" cy="88" r="6" fill="#e3bc9d" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M24 6 C34 30 36 62 30 88 L18 84 C22 60 22 34 16 14Z" fill="#dde8f0" stroke="#5b3a2a" stroke-width="2.3" stroke-linejoin="round"/>
    <circle cx="24" cy="88" r="6" fill="#e3bc9d" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-24 6 C-26 -10 -12 -16 0 -16 C12 -16 26 -10 24 6 L26 120 L-26 120Z" fill="#dde8f0" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-10 -16 L0 -4 L10 -16" fill="none" stroke="#8aa0b2" stroke-width="2"/>
    <line x1="0" y1="-2" x2="0" y2="112" stroke="#9eb2c2" stroke-width="1.8"/>
    <path d="M-8 -34 L8 -34 L9 -14 Q0 -9 -9 -14Z" fill="#e3bc9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 -82 C18 -82 25 -69 24 -52 C23 -36 12 -26 0 -26 C-12 -26 -23 -36 -24 -52 C-25 -69 -18 -82 0 -82Z" fill="#e3bc9d" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-22 -52 C-20 -26 20 -26 22 -52 C15 -42 6 -39 0 -39 C-6 -39 -15 -42 -22 -52Z" fill="#3a2f2b" opacity=".82"/>
    <path d="M-24 -60 C-24 -86 24 -86 24 -60 C14 -74 -14 -74 -24 -60Z" fill="#2a2220"/>
    <use href="#s19c-eye" x="-8.5" y="-56" width="12" height="14"/><use href="#s19c-eye" x="8.5" y="-56" width="12" height="14"/>
    <path d="M-6 -41 Q0 -36 6 -41" fill="none" stroke="#fff6ea" stroke-width="2" stroke-linecap="round"/>
  </g>

  <!-- 5) Mamá / Tía #2 (collar delicado, semirecogido y brazo abrazando su ramo) -->
  <g transform="translate(692 574)">
    <path d="M-15 180 L-5 180 L-6 276 L-16 276Z M5 180 L15 180 L16 276 L6 276Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <ellipse cx="-10" cy="280" rx="12" ry="6" fill="#211d24" stroke="#5b3a2a" stroke-width="2"/>
    <ellipse cx="10" cy="280" rx="12" ry="6" fill="#211d24" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-28 4 C-30 -12 -14 -16 0 -16 C14 -16 30 -12 28 4 L34 180 L-34 180Z" fill="#211d24" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-11 -12 Q0 -3 11 -12" fill="none" stroke="#f5c24b" stroke-width="2" stroke-linecap="round"/>
    <path d="M-28 -54 C-34 -26 -32 6 -24 24 L24 24 C32 6 34 -26 28 -54Z" fill="#1b1619"/>
    <path d="M-8 -34 L8 -34 L9 -12 Q0 -7 -9 -12Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M0 -82 C19 -82 26 -69 25 -53 C24 -37 13 -26 0 -26 C-13 -26 -24 -37 -25 -53 C-26 -69 -19 -82 0 -82Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6"/>
    <path d="M-25 -58 C-25 -86 25 -86 25 -58 C16 -70 8 -75 0 -76 C-8 -75 -16 -70 -25 -58Z" fill="#1b1619"/>
    <ellipse cx="0" cy="-84" rx="9" ry="5" fill="#1b1619"/>
    <use href="#s19c-eye" x="-9" y="-55" width="12" height="14"/><use href="#s19c-eye" x="9" y="-55" width="12" height="14"/>
    <path d="M-7 -40 Q0 -34 7 -40" fill="none" stroke="#5b3a2a" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M26 8 C34 36 22 64 0 74 L-8 62 C8 54 16 36 14 14Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    ${bouquet(-20, 52, 8, 0.88)}
    <circle cx="-12" cy="76" r="6.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
  </g>

  <!-- 6) Tío de Manizales (traje azul marino, camisa blanca, corbata oliva, gafas oscuras) -->
  <g transform="translate(845 554)">
    <path d="M-22 152 L-5 152 L-6 318 L-23 318Z M5 152 L22 152 L23 318 L6 318Z" fill="#1d283d" stroke="#5b3a2a" stroke-width="2.8"/>
    <ellipse cx="-14" cy="322" rx="16" ry="8" fill="#18151a" stroke="#5b3a2a" stroke-width="2.2"/>
    <ellipse cx="14" cy="322" rx="16" ry="8" fill="#18151a" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-36 8 C-38 -12 -20 -18 0 -18 C20 -18 38 -12 36 8 L42 164 C16 172 -16 172 -42 164Z" fill="#1f2c44" stroke="#5b3a2a" stroke-width="2.8" stroke-linejoin="round"/>
    <polygon points="-14,-18 14,-18 0,48" fill="#faf7f0" stroke="#5b3a2a" stroke-width="2"/>
    <polygon points="-4,-14 4,-14 6,34 0,46 -6,34" fill="#4f6b47" stroke="#364a30" stroke-width="1.6"/>
    <path d="M-34 10 C-48 40 -52 72 -58 98 L-44 102 C-38 78 -34 48 -24 22Z" fill="#1f2c44" stroke="#5b3a2a" stroke-width="2.6"/>
    <circle cx="-51" cy="101" r="6.5" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M34 10 C46 38 48 70 46 98 L34 98 C35 72 32 44 22 20Z" fill="#1f2c44" stroke="#5b3a2a" stroke-width="2.6"/>
    <circle cx="40" cy="100" r="6.5" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-10 -38 L10 -38 L11 -16 Q0 -10 -11 -16Z" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M0 -92 C21 -92 29 -77 28 -59 C27 -41 14 -29 0 -29 C-14 -29 -27 -41 -28 -59 C-29 -77 -21 -92 0 -92Z" fill="#ebcab2" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M-28 -64 C-28 -96 28 -96 28 -64 C16 -79 -16 -79 -28 -64Z" fill="#4a372a"/>
    <rect x="-21" y="-67" width="18" height="12" rx="4" fill="#2c242b" stroke="#42312a" stroke-width="2"/>
    <rect x="3" y="-67" width="18" height="12" rx="4" fill="#2c242b" stroke="#42312a" stroke-width="2"/>
    <line x1="-3" y1="-61" x2="3" y2="-61" stroke="#42312a" stroke-width="2"/>
    <ellipse cx="-16" cy="-50" rx="6" ry="3.4" fill="#f29b9b" opacity=".5"/>
    <ellipse cx="16" cy="-50" rx="6" ry="3.4" fill="#f29b9b" opacity=".5"/>
    <path d="M-8 -42 Q0 -35 8 -42" fill="none" stroke="#5b3a2a" stroke-width="2.3" stroke-linecap="round"/>
  </g>

  <!-- 7) VALENTINA CENTRO (vestido rojo largo y diploma UNAL) -->
  <g transform="translate(460 442) scale(0.76)">
    <use href="#k-mar-hair-back" x="0" y="0" width="240" height="480"/>
    <ellipse cx="104" cy="586" rx="15" ry="7" fill="#e8d8cc" stroke="#5b3a2a" stroke-width="2.5"/>
    <ellipse cx="136" cy="586" rx="15" ry="7" fill="#e8d8cc" stroke="#5b3a2a" stroke-width="2.5"/>
    <path d="M108 172 L132 172 L133 216 Q120 223 107 216Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.8"/>
    <path d="M84 214 C96 202 144 202 156 214 L154 242 L86 242Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M84 230 C98 220 112 224 120 234 C128 224 142 220 156 230 C164 264 160 308 154 344 C174 446 186 520 190 582 C150 596 90 596 50 582 C54 520 66 446 86 344 C80 308 76 264 84 230Z" fill="url(#s19c-red-gown)" stroke="#5b3a2a" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M68 236 C78 226 92 228 96 240 C92 256 76 258 66 250 Z" fill="#d92b32" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M172 236 C162 226 148 228 144 240 C148 256 164 258 174 250 Z" fill="#d92b32" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M98 358 C90 442 82 518 76 584 M120 362 L120 588 M142 358 C150 442 158 518 164 584" fill="none" stroke="#99191f" stroke-width="2" stroke-linecap="round" opacity=".68"/>
    <use href="#k-mar-head-front-risa" x="0" y="-6" width="240" height="280"/>
  </g>
  ${diplomaFrame(552, 668, 90, 118, 0)}
  <circle cx="504" cy="676" r="8" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>
  <circle cx="598" cy="676" r="8" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2"/>

  <!-- 8) Bisabuela adelante izquierda -->
  <g transform="translate(228 698)">
    <path d="M-14 128 L-4 128 L-5 190 L-15 190Z M4 128 L14 128 L15 190 L5 190Z" fill="#e6be9e" stroke="#5b3a2a" stroke-width="2.2"/>
    <ellipse cx="-10" cy="193" rx="12" ry="6" fill="#242026" stroke="#5b3a2a" stroke-width="2"/>
    <ellipse cx="10" cy="193" rx="12" ry="6" fill="#242026" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-30 2 L30 2 L38 134 C14 142 -14 142 -38 134Z" fill="#f9f7f2" stroke="#5b3a2a" stroke-width="2.5"/>
    <circle cx="-12" cy="108" r="3.2" fill="#e86ca0"/><circle cx="14" cy="104" r="3.4" fill="#e86ca0"/><circle cx="2" cy="116" r="2.8" fill="#5da65a"/>
    <path d="M-36 0 C-36 -14 -16 -18 0 -18 C16 -18 36 -14 36 0 L40 96 C20 100 10 92 6 82 L6 -6 L-6 -6 L-6 82 C-10 92 -20 100 -40 96Z" fill="#d9cab4" stroke="#5b3a2a" stroke-width="2.5" stroke-linejoin="round"/>
    <g transform="translate(26 42) rotate(12) scale(0.75)">
      <polygon points="-14,14 14,14 6,54 -6,54" fill="#dfe4eb" stroke="#5b3a2a" stroke-width="2"/>
      <circle cx="-6" cy="4" r="9" fill="#8b4fc2" stroke="#5b3a2a" stroke-width="1.4"/>
      <circle cx="8" cy="2" r="9" fill="#773ab0" stroke="#5b3a2a" stroke-width="1.4"/>
      <circle cx="0" cy="-9" r="9.5" fill="#9a5fd4" stroke="#5b3a2a" stroke-width="1.4"/>
    </g>
    <path d="M-7 -30 L7 -30 L8 -14 Q0 -10 -8 -14Z" fill="#e6be9e" stroke="#5b3a2a" stroke-width="2.1"/>
    <path d="M0 -74 C17 -74 23 -63 22 -49 C21 -35 11 -26 0 -26 C-11 -26 -21 -35 -22 -49 C-23 -63 -17 -74 0 -74Z" fill="#e6be9e" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-21 -56 C-18 -76 18 -76 21 -56 C10 -67 -10 -67 -21 -56Z" fill="#b8b3b0"/>
    <use href="#s19c-eye" x="-8" y="-51" width="11" height="13"/><use href="#s19c-eye" x="8" y="-51" width="11" height="13"/>
    <rect x="-17" y="-57" width="14" height="10" rx="3" fill="#fff" fill-opacity=".22" stroke="#6c5e56" stroke-width="1.6"/>
    <rect x="3" y="-57" width="14" height="10" rx="3" fill="#fff" fill-opacity=".22" stroke="#6c5e56" stroke-width="1.6"/>
    <path d="M-6 -38 Q0 -33 6 -38" fill="none" stroke="#5b3a2a" stroke-width="2" stroke-linecap="round"/>
  </g>

  <!-- 9) Luciana adelante junto a Valentina (moño lateral y manito tocando el diploma) -->
  <g transform="translate(428 730)">
    <path d="M-12 96 L-4 96 L-5 156 L-13 156Z M4 96 L12 96 L13 156 L5 156Z" fill="#f7f4ee" stroke="#5b3a2a" stroke-width="2.2"/>
    <ellipse cx="-9" cy="160" rx="10" ry="5" fill="#e8cfb2" stroke="#5b3a2a" stroke-width="1.9"/>
    <ellipse cx="9" cy="160" rx="10" ry="5" fill="#e8cfb2" stroke="#5b3a2a" stroke-width="1.9"/>
    <path d="M-16 0 C-24 22 -24 44 -18 62 L-9 58 C-14 42 -14 24 -8 6Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.1"/>
    <path d="M-16 -12 L16 -12 L18 22 L-18 22Z" fill="#ffffff" stroke="#5b3a2a" stroke-width="2.2"/>
    <path d="M-18 22 C-34 52 -38 82 -34 104 C-14 112 14 112 34 104 C38 82 34 52 18 22Z" fill="#f4f2ee" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M16 -2 C28 -8 42 -26 52 -42 L60 -35 C48 -18 34 -2 18 8Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="57" cy="-40" r="6" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-20 -58 C-24 -32 -22 -4 -16 6 L16 6 C22 -4 24 -32 20 -58Z" fill="#181316"/>
    <path d="M-6 -30 L6 -30 L7 -14 Q0 -10 -7 -14Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M0 -72 C16 -72 21 -61 20 -48 C20 -35 11 -26 0 -26 C-11 -26 -20 -35 -20 -48 C-21 -61 -16 -72 0 -72Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-20 -54 C-16 -74 16 -74 20 -54 C12 -64 4 -67 0 -62 C-6 -68 -14 -64 -20 -54Z" fill="#181316"/>
    <circle cx="-16" cy="-66" r="4" fill="#ffffff" stroke="#5b3a2a" stroke-width="1.3"/>
    <use href="#s19c-eye" x="-7.5" y="-50" width="11" height="13"/><use href="#s19c-eye" x="7.5" y="-50" width="11" height="13"/>
    <path d="M-5 -37 Q0 -32 5 -37" fill="none" stroke="#5b3a2a" stroke-width="1.9" stroke-linecap="round"/>
  </g>

  <!-- 10) Juanfe adelante derecha de Valentina -->
  <g transform="translate(652 722)">
    <path d="M-15 88 L-4 88 L-5 156 L-16 156Z M4 88 L15 88 L16 156 L5 156Z" fill="#1f1b24" stroke="#5b3a2a" stroke-width="2.3"/>
    <ellipse cx="-10" cy="160" rx="12" ry="6" fill="#faf7f2" stroke="#5b3a2a" stroke-width="2"/>
    <ellipse cx="10" cy="160" rx="12" ry="6" fill="#faf7f2" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M-24 2 C-32 22 -32 48 -26 66 L-16 62 C-20 46 -20 26 -14 10Z" fill="#211d25" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="-21" cy="67" r="5.5" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="1.9"/>
    <path d="M24 2 C32 22 32 48 26 66 L16 62 C20 46 20 26 14 10Z" fill="#211d25" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="21" cy="67" r="5.5" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="1.9"/>
    <path d="M-24 0 C-26 -14 -12 -18 0 -18 C12 -18 26 -14 24 0 L28 96 L-28 96Z" fill="#211d25" stroke="#5b3a2a" stroke-width="2.5"/>
    <polygon points="-11,-18 11,-18 0,24" fill="#faf7f2" stroke="#5b3a2a" stroke-width="1.8"/>
    <polygon points="-3.5,-14 3.5,-14 4.5,18 0,26 -4.5,18" fill="#3a4c6e" stroke="#222a3a" stroke-width="1.4"/>
    <path d="M-6 -32 L6 -32 L7 -14 Q0 -10 -7 -14Z" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M0 -74 C16 -74 22 -62 21 -48 C20 -35 11 -26 0 -26 C-11 -26 -20 -35 -21 -48 C-22 -62 -16 -74 0 -74Z" fill="#f0c8a8" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-22 -52 C-22 -78 22 -78 22 -52 C14 -64 4 -68 -2 -62 C-8 -66 -14 -62 -22 -52Z" fill="#221b1a"/>
    <use href="#s19c-eye" x="-8" y="-50" width="11" height="13"/><use href="#s19c-eye" x="8" y="-50" width="11" height="13"/>
    <path d="M-5 -37 Q0 -33 5 -37" fill="none" stroke="#5b3a2a" stroke-width="1.9" stroke-linecap="round"/>
  </g>

  <!-- 11) Prima / hermana mayor adelante derecha (con ambos brazos y manos suaves, flequillo distinto) -->
  <g transform="translate(772 708)">
    <path d="M-22 68 L22 68 L26 168 L4 168 L0 94 L-4 168 L-26 168 Z" fill="#211d24" stroke="#5b3a2a" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="-14" cy="172" rx="11" ry="5.5" fill="#f3ebd8" stroke="#5b3a2a" stroke-width="1.9"/>
    <ellipse cx="14" cy="172" rx="11" ry="5.5" fill="#f3ebd8" stroke="#5b3a2a" stroke-width="1.9"/>
    <!-- Brazos crema suaves a ambos lados -->
    <path d="M-24 2 C-32 24 -32 50 -24 68 L-14 64 C-20 48 -20 26 -14 10Z" fill="#f5ede0" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="-19" cy="69" r="5.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="1.9"/>
    <path d="M24 2 C32 24 32 50 24 68 L14 64 C20 48 20 26 14 10Z" fill="#f5ede0" stroke="#5b3a2a" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="19" cy="69" r="5.5" fill="#dfba9d" stroke="#5b3a2a" stroke-width="1.9"/>
    <path d="M-24 2 C-24 -12 -12 -16 0 -16 C12 -16 24 -12 24 2 L24 72 L-24 72Z" fill="#f5ede0" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-9 -16 L0 -5 L9 -16" fill="none" stroke="#c8b89e" stroke-width="2"/>
    <path d="M-21 -56 C-26 -28 -24 6 -18 20 L18 20 C24 6 26 -28 21 -56Z" fill="#1b1619"/>
    <path d="M-7 -30 L7 -30 L8 -14 Q0 -10 -8 -14Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2"/>
    <path d="M0 -72 C16 -72 22 -61 21 -48 C20 -35 11 -26 0 -26 C-11 -26 -20 -35 -21 -48 C-22 -61 -16 -72 0 -72Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.4"/>
    <path d="M-21 -54 C-18 -74 18 -74 21 -54 C10 -65 -4 -67 -10 -58 C-14 -62 -18 -58 -21 -54Z" fill="#1b1619"/>
    <use href="#s19c-eye" x="-7.5" y="-49" width="11" height="13"/><use href="#s19c-eye" x="7.5" y="-49" width="11" height="13"/>
    <path d="M-5 -36 Q0 -32 5 -36" fill="none" stroke="#5b3a2a" stroke-width="1.9" stroke-linecap="round"/>
  </g>

</g>

<!-- ========================================================================
     3. PÁG. 42 (DERECHA) — CELEBRACIÓN NOCTURNA + ARCO DE GLOBOS + PAREJA + RAMOS
     ======================================================================== -->
${bannerText}
${coupleCelebration}

<!-- Mesa apoyada con patas finas y mantel hasta el zócalo de R (despejando todo el texto) -->
<g id="s19c-right-bouquets" filter="url(#k-fig)">
  <!-- Globo cobre lateral atado con cinta curva al borde derecho de la mesa -->
  <path d="M1920 472 Q1928 518 1916 566" fill="none" stroke="#d8b084" stroke-width="1.8"/>
  ${balloon(1916, 430, 35, 41, 's19c-bal-rose', 10)}
  <!-- Patas metálicas de la mesita aterrizadas sobre el piso abajo (x >= 1952 para despejar R, o mesa recogida en x=1672..1948 con faldón y patas laterales discretas) -->
  <path data-superficie="mesa-ramos" d="M1690 558 L1930 558 L1948 588 L1672 588Z" fill="#d9cab4" stroke="#42312a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M1672 588 L1948 588 L1947 599 L1673 599Z" fill="#b9a68c" stroke="#42312a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M1682 599 L1682 652 L1938 652 L1938 599 Z" fill="#2b212d" stroke="#42312a" stroke-width="2"/>
  <path d="M1696 602 L1696 664 M1924 602 L1924 664" stroke="#3c3040" stroke-width="6" stroke-linecap="round"/>
  ${floreroConRamo(1752, 577, 1.3, 'florero izquierdo')}
  ${floreroConRamo(1862, 577, 1.26, 'florero derecho')}
</g>

<!-- Arco festivo de globos (bajados ~10px para corte limpio de 3mm) + globo estrella destacado -->
<g id="s19c-balloon-arch" filter="url(#k-fig)">
  ${balloon(1044, 56, 42, 46, 's19c-bal-gold', -14)}
  ${balloon(1114, 66, 38, 42, 's19c-bal-rose', 6)}
  ${balloon(1184, 54, 43, 47, 's19c-bal-pearl', -6)}
  ${balloon(1254, 62, 40, 44, 's19c-bal-gold', 8)}
  ${balloon(1326, 50, 42, 46, 's19c-bal-black', -10)}
  ${balloon(1396, 64, 38, 42, 's19c-bal-rose', 12)}
  ${balloon(1468, 52, 44, 48, 's19c-bal-pearl', -8)}
  ${balloon(1542, 62, 40, 44, 's19c-bal-gold', 10)}
  ${balloon(1618, 78, 42, 46, 's19c-bal-rose', 16)}
  ${balloon(1684, 128, 40, 44, 's19c-bal-black', 22)}
  ${balloon(1742, 194, 42, 46, 's19c-bal-gold', 28)}
  ${balloon(1715, 268, 38, 42, 's19c-bal-black', 14)}
  ${balloon(1790, 282, 38, 42, 's19c-bal-rose', 20)}
  ${balloon(1792, 356, 36, 40, 's19c-bal-pearl', 10)}
  <!-- Globo estrella metálico negro con filo plateado, reflejos nítidos y cinta colgante -->
  <path d="M1676 452 Q1694 508 1698 566" fill="none" stroke="#b9b1c2" stroke-width="1.7" opacity=".78"/>
  <g transform="translate(1668 418) rotate(-14)">
    <polygon points="0,-42 12,-14 42,-12 18,8 26,38 0,20 -26,38 -18,8 -42,-12 -12,-14" fill="url(#s19c-bal-black)" stroke="#a398ad" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M-18 -20 L-6 -7 M4 -28 L8 -14 M-28 -4 L-12 -2" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>
  </g>
</g>

<!-- Chispa volando alegremente bajo el arco de globos, despejada de las letras -->
<g transform="translate(1612 172)">
  <g class="a-float" style="animation-delay:-.7s">
    <use href="#k-chispa-viva" x="-42" y="-42" width="84" height="84"/>
  </g>
</g>
<g class="a-twinkle" style="animation-delay:-.4s"><use href="#k-destello" x="1038" y="135" width="24" height="24" opacity=".9"/></g>
<g class="a-twinkle" style="animation-delay:-1.3s"><use href="#k-estrella" x="1486" y="128" width="22" height="22" opacity=".9"/></g>
<g class="a-twinkle" style="animation-delay:-2.1s"><use href="#k-destello" x="1605" y="290" width="24" height="24" opacity=".88"/></g>

<!-- 4. TEXTURA DE PAPEL ENCIMA DE TODO (obligatorio) -->
<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>
</svg>`;

  (window.ESCENAS = window.ESCENAS || {})['p19c-tu-grado'] = svg;
})();
