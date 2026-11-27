# KIT_GUIA — catálogo y reglas de uso del kit visual

`arte/kit.js` define `window.KIT = { defs, ids }`. El motor inyecta `KIT.defs` **una vez** (svg oculto 0×0).
Las escenas solo usan `<use href="#k-…">`, `fill="url(#k-…)"` y `filter="url(#k-…)"`.
Banco de pruebas: `arte/ver.html` (hoja de modelos), `ver.html?ids=ale-head-34,mar-full&celda=300` (detalle),
`ver.html?e=<id>&zonas=1&zoom=2&x=1200&y=500` (escena, zoom centrado en x,y).
Plantilla de composición completa: `arte/escenas/_demo-kit.js` (no es una página del libro).

---

## 0. Regla de oro de `<use>` con símbolos

Un `<symbol>` **siempre** se usa con `width` y `height` = tamaño de su viewBox × escala. Sin ellos el navegador
lo estira al 100 % del lienzo.

```svg
<!-- tamaño natural -->
<use href="#k-girasol-front" x="300" y="500" width="200" height="200"/>
<!-- a escala 0.5: multiplica width/height (x,y es la esquina superior izquierda del marco) -->
<use href="#k-girasol-front" x="300" y="500" width="100" height="100"/>
<!-- o con transform (útil para componer varias piezas con el mismo marco) -->
<g transform="translate(1080 400) scale(.8)"> …piezas a tamaño natural… </g>
```

Todos los viewBox empiezan en `0 0`, así que un punto (px,py) del marco cae en la escena en
`(x + px·s, y + py·s)`.

## 1. Personajes

### Marcos y anclajes (iguales para Alejandro y Mar)

| Pieza | viewBox | Anclaje |
|---|---|---|
| Cabeza (`k-*-head-*`) | `0 0 240 280` | **cuello = (120,192)**; centro de cara ≈ (120,130); barbilla y≈189; coronilla y≈40 |
| Pelo largo de Mar (`k-mar-hair-back`) | `0 0 240 480` | **mismo origen que la cabeza**: mismo x,y que la cabeza |
| Cuerpo (`k-*-body-*`) | `0 0 240 440` | **cuello = (120,20)**; pies (suela) y≈432; manos y≈210 |
| Figura completa (`k-*-full`, `k-*-back-full`) | `0 0 240 620` | pies y≈604, centro x=120 |
| Figura sentada (`k-*-sit-full`) | `0 0 260 520` | asiento (bajo del muslo) ≈ (130, 408) |

**Componer cabeza + cuerpo** (misma escala s):
`cabeza.x = cuerpo.x` · `cabeza.y = cuerpo.y − 172·s`. En un grupo a escala, a tamaño natural:

```svg
<g transform="translate(1250 410) scale(.78)">
  <use href="#k-mar-hair-back"   x="0" y="0"   width="240" height="480"/>  <!-- 1º: melena DETRÁS del cuerpo -->
  <use href="#k-mar-body-stand"  x="0" y="172" width="240" height="440"/>
  <use href="#k-mar-head-34i-sonrisa" x="0" y="0" width="240" height="280"/>
</g>
```
Orden de capas: `hair-back` → cuerpo → cabeza (Mar). Alejandro: cuerpo → cabeza.
**De espaldas** la melena va DELANTE del cuerpo: cuerpo → `k-mar-hair-back` (ya resuelto en `k-mar-back-full`).

Escala recomendada: figura de pie (620 u) en una doble de 1000 de alto → s ≈ 0.55–0.85 (primer plano);
0.3–0.45 (plano general). Mar es algo más baja en la realidad: ponla a `s·0.97` y con los pies a la misma línea.
Grosor de contorno: 3 u en el marco → a s=0.8 queda 2.4 u, dentro del rango del contrato.

### Cabezas: vistas y expresiones
Vistas: `front` (de frente), `34` (tres cuartos **mirando a la derecha**), `profile` (perfil a la derecha),
`back` (nuca, solo `k-ale-head-back`, `k-mar-head-back`).

| Alejandro (`k-ale-head-<vista>[-expr]`) | Mar de Miel (`k-mar-head-<vista>[-expr]`) |
|---|---|
| (sin sufijo) sonrisa suave | (sin sufijo) sonrisa con labios rosa |
| `-feliz` ojos sonrientes + boca abierta | `-sonrisa` sonrisa grande |
| `-sonrojado` nervioso, rayitas de rubor, gota | `-risa` ojos cerrados ∩ + carcajada |
| `-risa` ojos cerrados ∩ + carcajada | `-sospecha` párpado caído, ceja alzada, sonrisa de lado |
| `-orgulloso` párpados caídos + sonrisa de lado | `-beso` ojos cerrados, labios fruncidos, rubor |
| `-sorprendido` ojos grandes + boca "o" | `-dormida` |
| `-dormido` | `-tierna` ojos sonrientes + sonrisa suave + rubor |
| `-tierno` ojos sonrientes + rubor (mirándola) | |

Ejemplos: `k-ale-head-34-tierno`, `k-ale-head-profile-risa`, `k-mar-head-front-sospecha`, `k-mar-head-profile-beso`.

### Espejar (mirar a la izquierda)
- **Alejandro, cabezas:** se pueden espejar libremente:
  `<g transform="translate(X+240·s Y) scale(-s s)"><use href="#k-ale-head-34" width="240" height="280"/></g>`
- **Mar, cabezas: NUNCA espejes.** Usa las versiones con sufijo **`i`** (izquierda), que ya traen el piercing en
  su lado DERECHO: `k-mar-head-34i`, `k-mar-head-34i-beso`, `k-mar-head-profilei-beso`, etc. (todas las expresiones).
- **Cuerpos: no los espejes** (el reloj de él va en su muñeca IZQUIERDA, la manilla negra en la derecha; la pulsera
  morada de ella en su muñeca DERECHA, la moña negra y el anillo de flor en la izquierda). Si tienes que espejar
  un cuerpo, tapa y redibuja esos accesorios.
- La cabeza 3/4 o de perfil va bien sobre el cuerpo de frente (`body-stand`) para miradas laterales; la de perfil
  sobre cuerpo frontal queda forzada — úsala en primeros planos o con cuerpos dibujados en la escena.

### Cuerpos y poses
| id | qué es |
|---|---|
| `k-ale-body-stand` | de pie, frente: camiseta negra, pantalón beige, tenis blancos, reloj (izq.) y manilla (der.) |
| `k-mar-body-stand` | de pie, frente: vestido negro midi sin mangas, botas negras acordonadas, cadenita, pulsera morada (der.), moña negra y anillo de flor (izq.), uñas vino |
| `k-ale-body-sit`, `k-mar-body-sit` | sentados a horcajadas mirando a la derecha (para la Abeja); usar con cabezas `34`/`profile` |
| `k-ale-body-back`, `k-mar-body-back` | de espaldas (portada) |
| `k-ale-full`, `k-mar-full` | figuras completas de referencia (cabeza frontal) |
| `k-ale-sit-full`, `k-mar-sit-full` | sentados completos (cabeza 34) |
| `k-ale-back-full`, `k-mar-back-full` | de espaldas completos |

Manos: manoplas con 4 dedos insinuados; 2 brazos por personaje. Para poses que el kit no trae (abrazo, beso,
tomarse de la mano, vuelo) dibuja brazos/cuerpo en la escena copiando colores y contorno de abajo, y reutiliza
SIEMPRE las cabezas del kit para que la cara sea idéntica.

Colores para dibujar ropa/brazos propios: piel él `#f3d3b8`/sombra `#e2b796`; piel ella `#c98c62`/sombra `#b07650`;
camiseta `url(#k-shirt-ale)`; pantalón `url(#k-pants-ale)`; vestido `url(#k-dress-mar)`; pelo `url(#k-hair-ale)`,
`url(#k-hair-mar)`; contorno `#5b3a2a` 3 u, `stroke-linejoin="round" stroke-linecap="round"`.

## 2. Magia

| id | viewBox | notas |
|---|---|---|
| `k-chispa` | 0 0 120 120 | completa estática; cuerpo centrado en (60,66); tamaño en escena 40–70 u → width/height 60–110 |
| `k-chispa-viva` | 0 0 120 120 | **ya trae** `a-flap` en las alas y `a-glow` en el halo. Envuélvela en `<g class="a-float">` |
| `k-chispa-halo`, `k-chispa-alas`, `k-chispa-cuerpo` | 0 0 120 120 | piezas en el MISMO marco: superponer con mismo x,y,w,h. Ej.: `<g class="a-flap"><use href="#k-chispa-alas" …/></g>` |
| `k-chispa-dormida` | 0 0 120 120 | ojos cerrados, alas bajas, halo tenue (p02, p23) |
| `k-abeja` | 0 0 640 520 | Abeja Grande de perfil mirando a la derecha. **Lomo/asientos:** x 170–350, y≈248. Cara centrada en (478,340) |
| `k-abeja-cuerpo`, `k-abeja-ala-atras`, `k-abeja-ala-frente` | 0 0 640 520 | piezas en el mismo marco para meter jinetes: alas → cuerpo → jinetes |
| `k-abeja-pareja` | 0 0 640 520 | la abeja con Mar (detrás, `translate(162 36) scale(.56)` de `k-mar-sit-full`) y Alejandro (delante, `translate(250 32) scale(.56)` de `k-ale-sit-full`) |
| `k-abeja-front` | 0 0 520 520 | de frente, alas abiertas (asomándose tímida en p11-12) |

Para jinetes con otra ropa (San Andrés): copia la estructura de `k-abeja-pareja` con tus cuerpos y las cabezas del kit.
Para mirar a la izquierda espeja la abeja (no tiene asimetrías), pero NO los jinetes: usa cabezas `34i` y redibuja.

## 3. Naturaleza y objetos

| id | viewBox | base / anclaje |
|---|---|---|
| `k-girasol-front`, `k-girasol-34`, `k-girasol-back` | 0 0 200 200 | centro de la flor (100,100); `-34` mira a la derecha (espejar libre) |
| `k-girasol-planta` | 0 0 200 600 | flor arriba (0–200), base del tallo (100,600) |
| `k-hoja-girasol` | 0 0 120 150 | peciolo (60,146) |
| `k-pino` (con contorno) / `k-pino-lejano` (sin contorno, desaturado) | 0 0 200 360 | base del tronco (100,356) |
| `k-nube-1`, `k-nube-atardecer` | 0 0 320 170 | sin contorno |
| `k-nube-2`, `k-nube-noche` | 0 0 260 120 | |
| `k-nube-3` | 0 0 420 200 | |
| `k-estrella` | 0 0 100 100 | centro (50,52) |
| `k-destello` | 0 0 60 60 | centro (30,30) |
| `k-luna` | 0 0 200 200 | creciente con halo |
| `k-luciernaga` | 0 0 60 60 | centro (30,32) |
| `k-murcielago` (alas abiertas) | 0 0 200 130 | cuerpo (100,80) |
| `k-murcielago-plegado` | 0 0 100 140 | pies (50,138) |
| `k-flor-lila`, `k-flor-blanca` | 0 0 80 160 | base del tallo (40,160) |
| `k-pasto` | 0 0 120 60 | base y=60 |
| `k-cactus` | 0 0 160 240 | base (80,236) |
| `k-ola` | 0 0 400 160 | rizo de ola con espuma |
| `k-espuma` | 0 0 400 40 | línea de espuma para orillas (repetir en x) |
| `k-caracola` | 0 0 160 140 | |
| `k-calabaza` | 0 0 160 140 | base (80,136); sin cara (añádela tú) |
| `k-farolito` | 0 0 80 110 | farol de papel encendido (los "holas") |

## 4. Gradientes (objectBoundingBox: se estiran a la figura que los usa)
Cielos: `k-sky-day`, `k-sky-dawn` (noche→amanecer dorado), `k-sky-dusk` (atardecer), `k-sky-night`, `k-sky-night-glow`.
Mar: `k-sea` (horizonte→orilla turquesa/aguamarina), `k-sea-dusk`. Suelo: `k-sand`, `k-grass`, `k-grass-far`.
Luz (radiales, con transparencia al borde → círculos de luz): `k-lamp`, `k-sun`, `k-sun-halo`, `k-moon-halo`,
`k-honey-glow`, `k-firefly-glow`, `k-vignette`. Otros: `k-honey`, `k-petal`, `k-leaf`, `k-pine`, `k-cloud*`.

## 5. Filtros — cómo aplicarlos sin matar el rendimiento

| filtro | para qué | dónde |
|---|---|---|
| `k-paper` | grano + relieve de papel | **UN solo** rect al final: `<rect width="2000" height="1000" filter="url(#k-paper)" style="mix-blend-mode:multiply" pointer-events="none"/>` |
| `k-gouache` | borde orgánico, manchas de pigmento, pinceladas, borde acumulado | UN grupo con el fondo lejano (cielo + colinas). Una o dos veces por escena |
| `k-gouache-lite` | lo mismo, más suave | plano medio (campo, casas, mar) en uno o dos grupos |
| `k-fig` | textura de lápiz de color + temblor mínimo | grupo de cada personaje / objeto de primer plano: `<g filter="url(#k-fig)">` |
| `k-pencil` | trazo roto de lápiz | **solo** grupos de líneas (pasto dibujado a trazo, detalles). Sobre rellenos deja agujeros |
| `k-glow` | halo de luz | elementos luminosos pequeños (estrellas, farol, ventana) |
| `k-soft` / `k-soft-2` | desenfoque atmosférico | grupo de lejanías (pinos lejanos, montañas) |

Reglas:
1. **Agrupa, no repitas.** Un filtro sobre un `<g>` con 30 piezas cuesta casi lo mismo que sobre una; 30 filtros cuestan 30 veces.
2. **Sangrado:** `k-gouache`/`-lite` desplazan los bordes ±3–6 u. Los rects de fondo filtrados deben salirse del
   viewBox: `<rect x="-30" y="-30" width="2060" height="1060" …/>` (si no, aparecen muescas blancas en el borde).
3. **Nada animado dentro de un grupo filtrado** (se re-filtra cada fotograma). Pon nubes, Chispa, estrellas
   animadas FUERA de los grupos con `k-gouache`/`k-fig`.
4. Contornos: personajes y primer plano con contorno `#5b3a2a`; fondos lejanos sin contorno (`k-pino-lejano`, nubes).
5. Escala de textura: el grano está calibrado para la página a tamaño de libro; en `zoom=3` se ve más gordo de lo real.

## 6. Animación (contrato §6)
Clases `a-float a-sway a-twinkle a-flap a-drift a-glow a-bob`. **IMPORTANTE:** la animación usa la propiedad CSS
`transform`, que **reemplaza** el atributo `transform` del mismo elemento. Pon la clase en un `<g>` envoltorio SIN
atributo transform, o en un `<use>` posicionado solo con x/y:

```svg
<g class="a-float"><use href="#k-chispa-viva" x="1215" y="330" width="80" height="80"/></g>   ✔
<g class="a-float" transform="translate(300 200)">…</g>                                           ✘ (salta a 0,0)
<g transform="translate(300 200)"><g class="a-sway">…</g></g>                                     ✔
```
Desfase: `style="animation-delay:-1.3s"`. Las animaciones dentro de símbolos (k-chispa-viva) funcionan a través de `<use>`.

## 7. Ids de escena
Tus ids propios llevan el prefijo de tu escena (`s1112-…`). Nunca crees ids `k-…`.
