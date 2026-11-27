# Dirección de cubiertas v3: "el amor como un misterio que ella resolvió"

Documento de **evaluación y especificación** (dirección de diseño de cubiertas). No toca ningún archivo de producción.
Lo leen: MOTOR (`libro.html`), ESCENA (`p01-portada`, `p24-contraportada` y la nueva página de la carta), KIT y el editor literario.

Fuentes revisadas: `arte/CONTRATO.md` (§3 zonas, §5 personajes, §8 recorte de la tapa), `arte/GUION_LITERARIO.md`,
`arte/escenas/p01-portada.js`, `arte/escenas/p24-contraportada.js`, `libro.html` (`coverExt`, `backExt`, `.cv-*`, `.recess`,
`.plate-in`, `BOOK`, `ZONAS`, `buildPrint`), capturas `_capturas/v2/vista_0|7|13|15.png`, `estilo_elegido_abeja.png`, y la captura
nueva de la tapa cerrada `_capturas/v3_portada/tapa_actual.png` (+ `escena_p01.png`, la escena completa en 1000×1000).

---

## 0. Restricciones técnicas que condicionan todo

| Hecho del motor | Consecuencia para la v3 |
|---|---|
| La tapa dura (`coverExt`) es tela de lino azul con título y subtítulo en **foil HTML** y una lámina (`.plate-in`, 55 × 44 cqw, proporción 1,25) que muestra `p01-portada` **recortada a y 200–1000**. | La escena 1000×1000 tiene que funcionar dos veces: **completa** en la pág. 1 (portadilla) y **recortada** en la tapa. Todo lo importante va en **y ≥ 400**. |
| En la pág. 1 el título va encima de la escena, en la zona `S: [120, 60, 880, 380]`. | La banda y 60–380 debe ser cielo calmo. En la tapa esa banda (y 200–380) es el 22 % superior de la lámina: sirve para el aire y el halo de Chispa. |
| La contratapa (`backExt`) muestra `p24-contraportada` en y 0–760; la pág. 28 pone su texto en `S: [200, 780, 800, 950]`. | Los objetos de la contraportada van en y 380–760. |
| Las escenas no pueden llevar texto ni números (§2). | La **coma dorada** sirve como *glifo-símbolo*: es una forma, no una palabra. Para "221B" o el monograma se pide una excepción puntual (§3.4) o un overlay del motor. |
| El PDF (`buildPrint`) imprime solo las 28 páginas, sin la tapa. | La portadilla (pág. 1) tiene que vender sola el concepto en papel. |
| Fuentes cargadas: Fredoka, Nunito, Patrick Hand. | Hay que añadir una serif de misterio (§4.1). |

---

## 1. Crítica de la portada actual

**Veredicto:** es una tapa bien *fabricada* (la tela, el foil, las esquinas y el gofrado de la lámina tienen nivel de editorial), pero la ilustración y el título **no venden el concepto v3** y fallan en miniatura.

1. **Jerarquía.** El foil del título manda, y está bien que mande, pero la lámina queda pequeña (55 % del ancho). La imagen, que es el gancho emocional, está encogida dentro de un marco con mucha tela vacía debajo (y 79–95 %). Sobra tela y falta imagen.
2. **Título genérico.** "Nuestra historia" lo podría llevar cualquier fotolibro de aniversario. No dice nada de *ellos*, no promete género y no tiene juego de palabras. Además, Fredoka 700 redondeada suena a app infantil y no a clásico de colección. El subtítulo "De tres holas a un hogar" sí es bueno y propio, pero es un resumen, no un anzuelo.
3. **Composición.** La escena es un **mapa-resumen** de cuatro biomas (noche, girasoles, desierto, mar) en franjas verticales. Se lee como una infografía del libro, no como un momento. El punto focal real, la forma más grande y de más contraste en el centro, es **el abdomen rayado de la Abeja Grande visto por detrás**. El ojo cae en la cola de la abeja.
4. **Personajes de espaldas.** Ella y él aparecen de nuca, pequeños (unos 40 px de alto en la tapa a 1600×900, unos 15 px en una miniatura de 200 px). En una tapa la cara es el primer imán. De espaldas no hay expresión, química ni Mar de Miel reconocible: se pierden su cara aprobada (estilo F), el piercing y las argollas.
5. **Legibilidad en miniatura.** A 200 px el título se lee, pero la lámina se reduce a manchas: una masa amarilla en el centro, una franja turquesa y una franja índigo. No hay silueta. Una buena tapa se reconoce por su **silueta** (un sombrero, una lupa, un sobre rojo) y esta no la tiene.
6. **¿Vende el concepto?** No. Nada dice misterio, nada dice carta, nada dice que **ella** es la protagonista activa. La v2 contaba "volamos juntos por paisajes". La v3 cuenta "ella descubrió el secreto", y la tapa tiene que **plantear la pregunta**.

**Qué se conserva:** la tela de lino con foil dorado, las esquinas ornamentales, la lámina gofrada con filete de oro, la animación `foilShine` y el subtítulo "De tres holas a un hogar", que pasa a la portadilla o a la contraportada.

---

## 2. Tres conceptos de portada v3

Para los tres: escena `p01-portada` en 1000×1000. **(T)** = visible en la tapa (y 200–1000). **(P1)** = la zona de título de la pág. 1 (y 60–380) se mantiene calma. Los personajes, como siempre, siguen el CONTRATO §5. Las caras tienen radio ≥ 70 u para que sobrevivan en miniatura.

### Concepto A: "La detective y el sospechoso" ★ FAVORITO

**Idea:** Mar de Miel, detective con gorra de cazador, examina con una lupa al único sospechoso: Alejandro, sonrojado y "culpable", que esconde **a la espalda** el sobre lacrado. El lector ve la evidencia; ella todavía no. Es ironía dramática pura, como en la novela clásica, y además una tapa de amor: el "crimen" es que él le robó el corazón. Chispa hace de farol de detective y es la única fuente de luz.

**Composición (escena 1000×1000)**

| Elemento | Coordenadas | Notas |
|---|---|---|
| Cielo hora azul | y 0–560 | Degradado `#1b1f3b` (y 0) → `#3e2f5b` (y 300) → `#e9a25a` (y 540). Sin estrellas fuertes en y 60–380 (P1): solo 6–8 puntitos `a-twinkle` con opacidad ≤ 0,5. |
| Luna creciente | (905, 425), r 34 | Fuera de la zona de título. `#fff3c4`, halo suave. |
| Burbujas de la pipa de Chispa | x 520–700, y 300–460 | 5–7 círculos de contorno lavanda con opacidad 0,35, `a-float` desfasado. En P1 quedan dentro de la zona, pero son de bajo contraste. |
| Viaducto y **tren nocturno** | puente x 0–1000, y 560–600; tren x 60–430, y 515–562 | Silueta violeta oscuro, 7 ventanas `#ffd36b` con `a-twinkle`. El vapor sube y se enrosca en un **corazón** en (450, 480) con `a-drift` lento. |
| Colinas y pinos lejanos | y 540–610 | Sin contorno, desaturados. |
| Campo de girasoles, plano medio | y 600–780 | Todas las cabezas **giradas hacia ella**. En la fila central caben exactamente **10 girasoles** "testigos" (guiño a los diez de Christie). |
| Girasoles de primer plano | x 0–150 y x 880–1000, y 700–1000 | Marcan el encuadre, saturados, `a-sway`. |
| Camino con **dos rastros de huellas** | desde (430, 1000) y (640, 1000) hasta los pies de cada uno | Las huellas de ella (botines) y las de él (tenis) vienen separadas y **convergen**. |
| **Mar de Miel** | caja x 190–540, y 390–990; cabeza (360, 520), r 80 | **Tres cuartos** mirando a la derecha y al frente, inclinada hacia delante, una rodilla flexionada: pose de detective que se acerca. Ojos entrecerrados de sospecha juguetona, media sonrisa ladeada, piercing visible (a la izquierda del espectador), argollas. **Gorra de cazador** de tartán miel (`#d9962b` / `#6b4226` / crema) con las orejeras atadas en un moño arriba. Pelo largo y voluminoso que cae por la espalda hasta x 190. Vestido negro y capa corta tipo Inverness (`#231c22` con forro miel). **Mano izquierda** en la cintura. **Mano derecha** sosteniendo la lupa. Pulsera morada en la muñeca derecha. |
| **Lupa** | mango de (470, 790) a (548, 718); aro centrado en (600, 668), r 92, latón `#b8893a` de 10 u | Dentro del aro se ve, aumentado, el **girasol del bolsillo de él** y el centro de ese girasol dibuja una **coma dorada** (espiral de semillas). Brillo especular blanco a las 10 en punto del vidrio. |
| **Alejandro** | caja x 630–900, y 440–990; cabeza (765, 560), r 72 | **Tres cuartos** mirándola a ella (hacia la izquierda), cejas arriba, rubor fuerte, sonrisa nerviosa y una gotita de sudor cómica. Girasol pequeño en el bolsillo del pecho. **Mano izquierda** levantada a la altura del pecho, palma arriba, en gesto de "¿quién, yo?" (650, 705); lleva el reloj plateado. **Mano derecha** detrás de la espalda sujetando el sobre, que asoma por su cadera. |
| **Sobre lacrado** | x 850–960, y 735–815, rotado 12° | Papel crema, **lacre vino `#7a1f2e`** (el color de las uñas de ella) con una abeja en relieve y **tres arañazos dorados de miel** en diagonal sobre el papel. Dentro de la tapa es una lectura secundaria muy clara. |
| **Chispa**, el farol | (600, 470), cuerpo r 34; halo r 115 | `a-float` + `a-glow`. Lleva una **pipa de burbujas** diminuta. Un cono de luz (opacidad 0,22, `#fff3c4`) baja hacia la lupa y la cara de él. **Única fuente de luz**: luz cálida en las caras, contraluz violeta en los bordes. |
| **Abeja Grande** "Watson" | asoma tras los girasoles, x 880–1000, y 600–720 | Solo ojos, antenas y un **bombín** diminuto. Es un *easter egg* de segunda lectura. |

**Lectura en miniatura:** silueta triangular de gorra, lupa (círculo dorado) y sobre rojo. Tres formas icónicas y legibles a 160 px.

**Paleta:** noche `#1b1f3b`, violeta `#3e2f5b`, ámbar de horizonte `#e9a25a`, miel `#f5b841`, girasol `#f7c631`, latón `#b8893a`, **lacre vino `#7a1f2e`**, tartán `#d9962b` / `#6b4226`. Tela de la tapa: se mantiene el **azul medianoche** (continúa el cielo).

**Tipografía en la tapa (foil sobre tela):**
- Antetítulo: `EXPEDIENTE Nº 06·12` en Special Elite, 2,3 cqw, `letter-spacing:.32em`, top 8 %.
- **Título: "Elemental, mi amor"** en Playfair Display 900 *italic*, 10,5 cqw, dos líneas ("Elemental," / "mi amor"), `line-height:.95`, top 11 %.
- Subtítulo: "El caso de la carta escondida", Playfair Display 700 *italic*, 3,6 cqw, top 30 %, con el `ORN` de girasol como separador encima.
- La lámina **crece** a 62 × 49,6 cqw (misma proporción de 1,25), top 35 %.
- Pie: el `FOOT` de hexágonos se cambia por el **sello de la agencia** (§4.3) en foil, 9 cqw, y debajo "Investigado por Mar de Miel · Escrito por Alejandro" en Special Elite, 1,7 cqw.
- Detalle premium: **gofrado en seco** (sin foil) de un aro de lupa de 30 cqw que asoma tras la esquina superior derecha de la lámina. Se hace con `box-shadow: inset` sobre la tela, igual que `.recess`.

**Portadilla (pág. 1):** la misma escena completa. El cielo de la zona de título es oscuro, así que **`ZONAS['p01-portada'].S` pasa a `'oscuro'`** (texto crema). Título "Elemental, mi amor" + subtítulo "El caso de la carta escondida" + una línea pequeña en Special Elite: "Expediente Nº 06·12 · De tres holas a un hogar".

**Easter eggs de A:** coma dorada dentro del girasol; diez girasoles testigos; huellas que convergen; tren nocturno con vapor en forma de corazón; lacre del color de sus uñas; tres arañazos de miel; Watson-abeja con bombín; pipa de burbujas.

---

### Concepto B: "La carta de las comas" (bodegón Crime Club)

**Idea:** homenaje a las cubiertas surrealistas de novela negra de los 60 y 70: un objeto gigante como protagonista. Un **sobre lacrado enorme**, abierto, del que sale la carta. Las comas brillan en dorado y los personajes, pequeños pero de frente, juegan alrededor como en un cuento.

| Elemento | Coordenadas |
|---|---|
| Fondo de papel tapiz damasco vino con hexágonos | y 0–1000. Liso y oscuro en y 60–380 (P1). |
| Sobre (abierto, solapa arriba) | x 140–860, y 520–940, rotado −4°. Lacre partido en (500, 560), r 55, vino `#7a1f2e` con abeja. Tres arañazos de miel en la esquina inferior derecha. |
| Carta saliendo | x 230–770, y 400–720. Renglones mudos (garabatos de tinta sin letras) y **17 comas doradas** brillando con `a-twinkle` desfasado. |
| Mar de Miel sentada en el borde izquierdo del sobre | caja x 120–390, y 470–900; cabeza (255, 560), r 75 | Tres cuartos, con la lupa sobre la carta y boca de "¡oh!". |
| Alejandro asomándose tras la carta | caja x 620–860, y 420–700; cabeza (735, 500), r 70 | Tres cuartos, tapándose media cara con la mano y sonrojado. La otra mano agarra el borde de la carta. |
| Chispa dentro de la lupa | (330, 590) | Ilumina la carta. |
| Abeja Grande sosteniendo el sobre desde abajo | x 300–700, y 880–1000 | Solo patitas y sonrisa. |

**Paleta:** vino `#5a1f2b`, damasco `#6e2a36`, crema `#f6ecd6`, oro `#e3b23c`. Tela de tapa **vino**.
**Tipografía:** Playfair Display SC 900 para el título en versales espaciadas; Caveat para una línea manuscrita.
**Título:** "La carta de las comas". **Subtítulo:** "Un misterio de amor verdadero".
**Fuerza:** es icónica y elegante, con la carta en el centro. **Debilidad:** los personajes quedan secundarios y destapa la solución en la tapa.

---

### Concepto C: "El Expreso de la Miel" (tren nocturno)

**Idea:** el interior de un compartimiento de tren de época, de noche. Ella, detective, lee la carta a la luz de Chispa. Él, enfrente, finge leer un cómic y la espía por encima. Afuera pasan los girasoles bajo la luna y la Abeja Grande vuela junto al tren.

| Elemento | Coordenadas |
|---|---|
| Pared del compartimiento, madera y tapizado vino | y 0–1000. Liso en y 60–380 (P1). |
| Ventana con arco | x 150–850, y 300–690. Afuera: luna, girasoles en movimiento y la Abeja Grande con farol en (720, 450). |
| Mesita con mantel y dos tazas | x 420–580, y 640–720. Chispa como lámpara en (500, 600), con halo r 110. Encima, el reloj de bolsillo plateado (el de él) y dos boletos perforados en forma de hexágono. |
| Mar de Miel sentada a la izquierda | caja x 110–430, y 460–990; cabeza (280, 560), r 78 | Tres cuartos hacia el espectador, con gorra, la lupa sobre la carta abierta y cara de descubrimiento. |
| Alejandro sentado a la derecha | caja x 590–900, y 470–990; cabeza (755, 575), r 72 | Tres cuartos, con un **cómic genérico** (portada amarilla con tres arañazos y sin logo) levantado como disfraz, asomando los ojos y sonrojado. |

**Paleta:** madera `#8c5a3c`, vino `#5a1f2b`, noche `#1b1f3b`, luna `#fff3c4`, miel.
**Título:** "El Expreso de la Miel". **Subtítulo:** "Un misterio en 365 estaciones".
**Fuerza:** atmósfera Christie y una narrativa rica. **Debilidad:** es interior y oscuro, tiene menos contraste en miniatura y más elementos.

### Por qué gana A
Es la única que cumple a la vez cuatro cosas: **ella es protagonista activa**, aparecen **las dos caras**, la **silueta es icónica** (gorra, lupa y sobre) y **plantea la pregunta sin dar la respuesta** (la carta está escondida, la coma aparece solo en la lupa). B se puede reaprovechar como **página de la carta** (§6) y C como **vista 12, la travesía**: el tren de constelaciones.

### Títulos alternativos (en orden)
1. **Elemental, mi amor**, con "El caso de la carta escondida" (favorito: corto, juego de palabras que ella capta al instante y romántico).
2. El misterio de los tres holas.
3. La carta de las comas.
4. El caso Mar de Miel.
5. Pistas de un amor verdadero.

---

## 3. Guiños de género sin violar propiedad intelectual

### 3.1 Sherlock Holmes (dominio público: Conan Doyle murió en 1930)
Se puede usar libremente lo canónico. Hay que **evitar** las caras y diseños de adaptaciones recientes (BBC, películas de Warner, etc.).

| Guiño | Dónde (vista / pág.) | Cómo |
|---|---|---|
| Gorra de cazador | Tapa y vista 0; vuelve en vista 13 (San Andrés) **colgada de una palmera** | Ella la lleva en la portada. Al final ya no la necesita: caso cerrado. |
| Lupa | Tapa, página de la carta y contraportada | Objeto recurrente. En la contraportada concentra el sol en un corazón (§5). |
| **Pipa de burbujas** | Chispa, vistas 0 y 3 | En lugar de tabaco, burbujas de jabón. |
| "**221B**" | Vista 10 (p17-18, la casita): número en la puerta o el buzón | Requiere excepción de texto (§3.4). Alternativa sin texto: **dos pares de huellas + 1 abeja** en el felpudo (2-2-1-B de "bee"). |
| "**Elemental**" | Título de la tapa. Burbuja de Chispa en la vista 4 cuando él adivina "¿Valentina?" | `<span class="say star">¡Elemental!</span>` |
| "El juego ha comenzado" (*The game is afoot*) | Encabezado del Caso Nº 1 (vista 3, 6 oct 2025) | Línea de la fecha: "6 de octubre de 2025 · El juego ha comenzado". |
| **"La mujer"** (Irene Adler: "para Sherlock Holmes ella es siempre *la* mujer") | Pág. 27 (Te amo), sobre la firma | "Para mí, tú siempre serás *la* mujer." |
| Los Irregulares de Baker Street | Vista 10 (sillón): las abejitas que empujan llevan gorritas de vendedor de periódicos | Los Irregulares de la Colmena. |
| Watson | Abeja Grande con **bombín** en la tapa y la vista 8 | Es el compañero fiel. |
| Reloj de bolsillo | Él ya lleva reloj plateado. En la vista C/12 aparece de bolsillo | El reloj es real (CONTRATO §5) y aquí se vuelve pista. |
| Violín | Vista 9 (teatro): un girasol del público toca un violín diminuto | Tamaño pequeño. |

### 3.2 Agatha Christie (obra y marcas vigentes: **no** usar Poirot, Miss Marple, sus bigotes y rasgos, ni títulos literales)
| Guiño | Dónde | Cómo |
|---|---|---|
| **El tren nocturno** | Tapa (silueta con vapor-corazón); vista 12 (travesía): la Abeja Grande arrastra un **vagón de pétalos iluminado** entre constelaciones | Es un tren genérico de época, sin nombre. |
| **Los diez** | Vista 7 (clímax): exactamente **10 girasoles** en primera fila que "se voltean a escuchar tu sí" | Los diez sospechosos se vuelven diez testigos de un final feliz. |
| **La carta envenenada → la carta enamorada** | Página de la carta (§6) | Mismo recurso del anónimo, al revés: el mensaje oculto es bueno. |
| **El misterio ABC → acróstico** | Página de la carta | El mensaje cifrado letra a letra. |
| **La reunión de sospechosos en el salón** | Vista 13 (San Andrés) o la travesía: al fondo, en fila, el murciélago cartero, los gatitos de cerámica, Chispa y las abejitas, todos aplaudiendo | Es el desenlace clásico con todos los personajes reunidos. |
| **Frasco "veneno"** | Vista 11 (cocina): un frasco de miel con una etiqueta muda de calavera **tachada** y un corazón encima | Gag visual. |
| Máquina de escribir | Encabezados de "Caso" en Special Elite (§4) | Es tipografía, no un personaje. |

### 3.3 Wolverine (Marvel / Disney: **no** dibujar al personaje, su traje amarillo y azul, su máscara, garras en un humano, su nombre, su logo ni la palabra "bub")
| Guiño abstracto | Dónde | Cómo |
|---|---|---|
| **Tres arañazos dorados de miel** | Sobre de la tapa; lacre de la carta; contraportada | Tres trazos paralelos en diagonal, como gotas de miel. Es un motivo genérico. |
| **Peluche de glotón** (el animal real, *Gulo gulo*: no es propiedad intelectual) | Vista 11 (dormitorio): sobre la cama de ella, junto a los gatitos de cerámica | Es el guiño más fino, porque solo una fan lo entiende. |
| **Cómic genérico sin logo** | Mesita de noche, vista 11; en manos de él en el concepto C | Portada amarilla con tres arañazos y sin texto. |
| **El corazón que sana solo** | Pág. 27 o contraportada: un corazón con una curita que se despega sola, con destellitos | Frase opcional en el texto: "Contigo, todo sana." |
| **Placa militar** | Vista 13: él la lleva con un girasol grabado en lugar de nombre | Es un objeto genérico. |

### 3.4 Petición al CONTRATO (§2: texto en escenas)
Se pide una excepción mínima para **3 micro-inscripciones** de 6–14 u de alto como máximo, color tinta y nunca en zonas de texto: "221B" (vista 10), la coma dorada (es glifo, ya permitido como forma) y el monograma "M·A" del lacre. Si no se aprueba, el MOTOR las pone como overlay `<span class="egg">` posicionado en %.

---

## 4. Sistema editorial v3: tipografía, casos y sello

### 4.1 Fuentes
Reemplazar la línea 10 de `libro.html` por:
```html
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@600;700;800&family=Patrick+Hand&family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Special+Elite&family=Caveat:wght@500;700&display=swap" rel="stylesheet">
```
| Rol | Fuente | Por qué |
|---|---|---|
| Títulos: tapa, casos, capitulares | **Playfair Display** 700/900 y su *italic* | Serif de alto contraste, de novela de detectives editorial. Tiene ¿ ¡ ñ y tildes. |
| Antetítulos, expedientes, sellos y fechas | **Special Elite** | Máquina de escribir, de expediente policial. |
| La carta de él | **Caveat** 500/700 | Manuscrita **legible** (las letras ocultas tienen que leerse). |
| Cuerpo narrativo | Nunito 700 (se mantiene) | La legibilidad de picture book no se toca. |
| Diálogos | Patrick Hand (se mantiene) | |
| Interfaz | Fredoka (se mantiene solo en la UI) | |

Fallbacks: `'Playfair Display', Georgia, serif`, `'Special Elite', 'Courier New', monospace` y `Caveat, 'Patrick Hand', cursive`. **Antes de `window.print()`** se espera `await document.fonts.ready`. Si el libro se va a regalar para abrirlo sin conexión, conviene autoalojar las tres fuentes nuevas en `fonts/` (WOFF2) con `@font-face`.

### 4.2 Encabezado de caso (interior)
Se coloca sobre la `.date` actual, en las páginas L que abren capítulo:
```html
<span class="caso">Expediente 06·12 — Caso Nº 1</span>
<p class="caso-t">El misterio de los tres holas</p>
<span class="date">6 de octubre de 2025 · El juego ha comenzado</span>
```
```css
.caso{display:block;font:400 1.9cqw/1.2 'Special Elite',monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);opacity:.9}
.caso-t{font:italic 700 4.6cqw/1.08 'Playfair Display',Georgia,serif;margin:.6cqw 0 1.4cqw;color:var(--fg);text-shadow:var(--tsh);text-wrap:balance}
.date{font-family:'Special Elite',monospace;font-weight:400;letter-spacing:.12em}      /* v3 */
.cap .box:first-of-type .txt::first-letter{font-family:'Playfair Display',serif;font-weight:900}  /* capitular v3 */
```
Ojo: la altura de las zonas está calibrada (GUION §2). Hay que verificar que el bloque caso + título + fecha + texto cabe en cada zona L; el encabezado suma unas 9 cqw.

**Mapa de casos propuesto** (el editor literario manda en los nombres finales):

| Vista | Encabezado |
|---|---|
| 2 La flor | Expediente abierto · *La flor que brillaba distinto* |
| 3 Tres holas | Caso Nº 1 · *El misterio de los tres holas* (el viento travieso es el principal sospechoso) |
| 4 Valentina | Caso Nº 2 · *El nombre secreto* |
| 5 Disfraces | Caso Nº 3 · *La noche de los disfraces* |
| 6 Cueva | Caso Nº 4 · *La cueva de los murciélagos* |
| **nueva** | Caso Nº 5 · *La carta de las comas* (§6) |
| 7 Girasoles | **Caso resuelto** · *El sí entre girasoles* (con el sello "RESUELTO" estampado) |
| 8–9 Aventuras | Bitácora de la detective · *Nuevas pistas* |
| 10 Hogar | Caso Nº 6 · *El enigma del tres* ("¿tu tres o mi tres?") |
| 11 Cocina | Caso Nº 7 · *Chef y suchef* |
| 12 Travesía | Caso Nº 8 · *El expreso de las estrellas* |
| 13 San Andrés | Epílogo · *Caso abierto para siempre* |

### 4.3 Sello de la agencia (elemento gráfico recurrente)
Lo define el MOTOR en el `<defs>` de `libro.html` como `#m-sello`. Ahí el texto sí está permitido.
- **Forma:** dos anillos concéntricos (r 46 y r 40 en un viewBox de 100). En el centro, un **hexágono de panal** con una **lupa cruzada por una abejita**. Texto en arco (Special Elite, `textPath`): **"AGENCIA MAR DE MIEL · CASOS DEL CORAZÓN · DESDE 2025"**.
- **Tinta:** rojo sello `#a3242f` con opacidad .8 y `mix-blend-mode:multiply`. Textura de tinta irregular con un `mask` de `feTurbulence` (baseFrequency .9) para que se vean faltas de tinta, como un sello de goma real.
- **Uso:** 10–12 cqw, rotado −8° a −12°, en la esquina **exterior inferior** de la zona de cada página de caso, sin tapar el texto.
- **Variantes:** con el centro cambiado por "RESUELTO" en diagonal (vista 7), "CASO Nº 5" (carta) y "ARCHIVO: PARA SIEMPRE" (contraportada). En la tapa va en **foil** en lugar del `FOOT`.
- **Membrete:** una línea fina de puntos `· · ·` + "EXP. 06·12" en Special Elite, 1,5 cqw, opacidad .55, junto al folio de cada página, como una carpeta de archivo.

---

## 5. Contraportada v3

**Concepto: "La escena, ya resuelta".** Es la misma playa de San Andrés al atardecer (continuidad con la vista 13), pero vacía de personajes. Quedan **las evidencias** sobre la arena, como en la última página de una novela de detectives.

Escena `p24-contraportada` (la tapa trasera muestra y 0–760; el texto de la pág. 28 va en y 780–950):

| Elemento | Coordenadas |
|---|---|
| Cielo de atardecer y mar | y 0–560. Al fondo, sobre el horizonte (480, 400), la **Abeja Grande con dos figuritas** se aleja volando, muy pequeña. |
| **Gorra de cazador** en la arena con **Chispa dormida dentro** | (290, 640), 140 × 80 u |
| **Lupa** tumbada | aro en (540, 690), r 60. Concentra un rayo de sol que dibuja un **corazón de luz** en la arena en (600, 735). |
| **Carta abierta** con el lacre partido, sujeta por la **caracola** (la que ya existe) | (740, 640), 170 × 120 u. Tres arañazos de miel en la esquina del sobre. |
| Girasol clavado en la arena (el que ya existe) | x 470–530, y 380–700 |
| Dos rastros de huellas, juntos | desde (380, 1000) hasta la orilla (560, 560), lado a lado |

**Texto en la tela (foil o crema, Playfair Display italic, 3,2 cqw, bajo la lámina):**

> Tres holas perdidos en el viento.
> Un nombre adivinado.
> Una carta con un secreto escondido entre sus comas.
> Toda buena detective lo sabe: las pistas no mienten.
> Y todas llevaban a lo mismo. A ti.

Debajo, en Special Elite, 1,7 cqw, dos "reseñas" de broma, como en la contraportada de una novela:
**«Elemental.»** — Chispa · **«Un misterio con final feliz.»** — La Abeja Grande

Y el sello **"ARCHIVO: PARA SIEMPRE"** en foil en la esquina inferior.
**Pág. 28:** "De tres holas a un hogar" se mantiene; añadir debajo, en Special Elite, "Caso Nº 06·12 · cerrado con un sí".

---

## 6. La página de la carta

**Ubicación recomendada:** una **doble nueva `p10b-la-carta`** entre la vista 6 (cueva) y la vista 7 (girasoles). La página **L** es la carta (texto HTML del motor sobre una escena de papel). La página **R** es Mar de Miel en su escritorio, de **tres cuartos**, con la gorra puesta, la lupa en la mano, Chispa de lámpara y los ojos muy abiertos con la mano en la boca: acaba de descubrir el mensaje. Esto lleva el libro a 30 páginas; hay que coordinarlo con el editor literario. Alternativa sin ampliar: sustituir la mitad L de la vista 7 y llevar el texto de la fecha a la R.

> **Texto de la carta:** usar la **carta real de Alejandro, verbatim**. Este documento no inventa su contenido. Requisito: las primeras letras después de las comas deben formar "QUIERESSERMINOVIA" (17 letras, 17 comas significativas).

### 6.1 Diseño visual
- **Escena (`p10b-la-carta`, mitad L):** escritorio de madera `#8c5a3c` con luz de lámpara cálida. Encima, una **hoja crema verjurada** (`#f6ecd6`, líneas de corondel muy suaves) de x 90 a 910 y de y 70 a 930, rotada −1,5°, con **bordes de barba** (deckle) irregulares, **dos pliegues** horizontales (en y 360 y y 640, sombra muy leve) y una **marca de aro de miel** de una taza (r 60, opacidad .12) en una esquina. Abajo a la derecha (820, 880), el **lacre partido** vino `#7a1f2e` con abeja y monograma, más sus tres arañazos dorados. Zona de texto calma: x 150–850, y 110–860, tono claro.
- **Texto:** Caveat 500, 3,3 cqw, `line-height:1.5`, tinta `#3b2820` con `text-shadow: 0 0 .05cqw rgba(59,40,32,.4)` para que parezca tinta absorbida. Encabezado "Mar de Miel:" y firma "Alejandro" en Caveat 700. Fecha arriba en Special Elite: "5 de diciembre de 2025" (o la fecha real).

### 6.2 Marcado automático (MOTOR)
El texto de la carta se pega tal cual. El motor envuelve las pistas:
```js
function marcarPistas(html){
  let i = 0;
  return html.replace(/,(\s*[¿¡"«“(]*)([A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/g,
    (m, pre, ch) => `,${pre}<span class="pista" data-i="${++i}">${ch}</span>`);
}
// verificación en consola: deben leerse 17 letras
const leido = [...document.querySelectorAll('.carta .pista')].map(s => s.textContent).join('').toUpperCase();
if (leido.normalize('NFD').replace(/\p{M}/gu,'') !== 'QUIERESSERMINOVIA') console.warn('Pistas de la carta:', leido);
```
Si la carta tiene comas que **no** forman parte del código, el autor las marca a mano con `{Q}` y se usa ese marcado en lugar de la regex.

### 6.3 Interacción en pantalla
1. **Lupa de Chispa** (puntero fino): sobre la carta, el cursor se convierte en un aro de latón de 16 cqw (`div.lupa` con `pointer-events:none`, borde `#b8893a`, `backdrop-filter:brightness(1.06) saturate(1.15)`, brillo especular). En cada `pointermove`, cada `.pista` cuyo centro quede a menos del radio recibe `.lit`: pasa a oro, sube a 700, `transform:scale(1.18)` y gana un halo `text-shadow:0 0 .8cqw #ffd36b`. Una pista encendida **se queda encendida**.
2. **Toque o teclado:** un botón discreto en Special Elite, "◉ Examinar con la lupa", con foco visible. Al tocarlo, **Chispa vuela de coma en coma** (`offset-path` o una interpolación entre los `getBoundingClientRect` de cada pista) y enciende cada letra en orden, con 160 ms entre una y otra. En móvil también se puede **arrastrar** la lupa con el dedo.
3. **Contador** en Special Elite, arriba a la derecha: "Pistas: 7 / 17".
4. **Revelación:** al llegar a 17, las letras se **clonan y vuelan** (técnica FLIP) a una línea bajo la firma, donde se componen en Playfair Display 900 *italic*, oro, 5,4 cqw: **¿QUIERES SER MI NOVIA?** Los signos ¿ y ? y los espacios aparecen con un fundido. Medio segundo después cae un **sello rojo "SÍ"** (Playfair 900, rotado −12°, con un rebote de escala de 1,6 a 1 y un sonido de sello si el sonido está activo). Ese "sí" enlaza con la vista siguiente: el sí entre girasoles.
5. **Accesibilidad:** un `aria-live="polite"` anuncia "Mensaje oculto: ¿Quieres ser mi novia?". Con `prefers-reduced-motion` se revelan todas las letras a la vez, sin vuelo.

### 6.4 En el PDF impreso
```css
@media print{
  .carta .pista{color:#9a6a1c;font-weight:700;text-decoration:underline dotted .06em #d9962b;text-underline-offset:.22em}
  .lupa,.carta-btn,.carta-cont{display:none!important}
  .carta .solucion{display:block}
}
```
- Las letras quedan en **miel oscura con un subrayado punteado**. Se nota si sabes buscarlas, pero no gritan.
- Al pie va una nota en Special Elite, 1,6 cqw: "Pista: lee la primera letra después de cada coma."
- Y, como en los libros de acertijos clásicos, la **solución invertida 180°** en la esquina inferior, a 1,5 cqw y con opacidad .6: "Solución: ¿Quieres ser mi novia?".

---

## 7. Lista de cambios para cada responsable (resumen)

- **ESCENA:** rehacer `p01-portada` (concepto A, §2) y `p24-contraportada` (§5). Nueva escena `p10b-la-carta` con la hoja y el escritorio (L) y Mar de Miel descubriendo el mensaje (R).
- **KIT:** objetos nuevos reutilizables: gorra de cazador (tartán miel), lupa de latón, sobre con lacre vino y abeja, Chispa con pipa de burbujas, bombín para la Abeja Grande, huellas, peluche de glotón y un cómic genérico.
- **MOTOR:** cargar las fuentes (§4.1); en `coverExt` y `backExt`, nuevo antetítulo, título y subtítulo, lámina de 62 × 49,6 cqw y sello en lugar del `FOOT`; `#m-sello` y sus variantes; `.caso` y `.caso-t`; capitular en Playfair; `ZONAS['p01-portada']` a `'oscuro'`; interacción y CSS de impresión de la carta (§6); actualizar `<title>`, la marca de la barra superior, `INDEX_ITEMS` y los textos `magia` de `BOOK`.
- **Editor literario:** confirmar el título ("Elemental, mi amor"), los nombres de los casos, la ubicación de la carta y el **texto verbatim de la carta**.
