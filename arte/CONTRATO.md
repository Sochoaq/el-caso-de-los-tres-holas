# Contrato de producción — "Nuestra historia: De tres holas a un hogar"

Libro ilustrado de aniversario (Alejandro y Mar de Miel). 24 páginas, 21 × 21 cm. Todo vive en
`C:\Users\DELL\Cuento_Aniversario\`. Todos los agentes leen este contrato y lo respetan al pie de la letra:
la coherencia entre ilustraciones hechas por agentes distintos depende de él.

Antes de empezar, lee también:
- `guion_libro.html` — guion aprobado (lo real + la magia + easter eggs de cada página).
- `CONTEXTO_COMPLETO_CUENTO_PARA_CLAUDE.md` — biografía, detalles reales, ropa por escena.
- Referencias visuales: `estilo_elegido_abeja.png` (ESTILO aprobado: pintura gouache/lápiz de color de
  cuento infantil tipo Ghibli, la pareja sobre una abeja gigante), `estilo_F_chibi_tierno.jpg` (CARA de
  Mar de Miel aprobada: ojos grandes brillantes con destellos, mejillas rosadas, pelo negro largo ondulado
  con volumen). Ábrelas con la herramienta Read para verlas.

## 1. Archivos y responsables

| Archivo | Qué es | Responsable |
|---|---|---|
| `libro.html` | Motor del libro: visor, paso de página, portada, tipografía, impresión | agente MOTOR |
| `arte/kit.js` | Sistema visual compartido: filtros SVG, paleta, personajes, objetos | agente KIT |
| `arte/ver.html` | Banco de pruebas: muestra una escena con las zonas de texto superpuestas | agente KIT |
| `arte/escenas/<id>.js` | Una ilustración por archivo | agentes ESCENA |
| `_capturas/` | Capturas de verificación | todos |

Nadie edita archivos de otro responsable. Si necesitas algo de otro archivo, documéntalo en tu informe final.

## 2. Formato de una escena

```js
// arte/escenas/p11-12.js
(window.ESCENAS = window.ESCENAS || {})['p11-12'] = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" preserveAspectRatio="xMidYMid slice">
  ... (puede usar <use href="#k-..."/> del kit)
</svg>`;
```

- Página doble: `viewBox="0 0 2000 1000"`. El lomo está en x = 1000. El motor la corta en dos hojas.
- Página sola: `viewBox="0 0 1000 1000"`.
- Los ids nuevos dentro de una escena llevan el prefijo de la escena: `s1112-…` para p11-12, `s01-…` para p01, etc.
  (todas las escenas viven en el mismo documento; un id repetido rompe otra página).
- Nada de texto, letras ni números dibujados (salvo letreros mudos sin legibilidad). El texto lo pone el motor.
- Sin imágenes externas, sin `<script>`, sin fuentes. Solo SVG puro + `<use>` del kit.
- Peso orientativo: 30–150 KB por escena. Riqueza sí, ruido no.

### Ids de escena y vistas
`p01-portada`, `p02-dedicatoria`, `p03-04`, `p05-06`, `p07-08`, `p09-10`, `p11-12`, `p13-14`, `p15-16`,
`p17-18`, `p19-20`, `p21-22`, `p23-te-amo`, `p24-contraportada`.

## 3. Zonas de texto (obligatorio dejarlas tranquilas)

El texto va en el borde exterior de cada hoja, nunca junto al lomo. Dentro de una zona de texto el
dibujo debe ser **calmo**: cielo, pared, mar, pasto lejano; sin caras, sin detalle fino, sin contraste fuerte.
Coordenadas en el viewBox de la escena.

**Zona del lomo:** x 950–1050 en dobles: sin caras ni manos ni detalles importantes.

| Vista | Hoja | Zona de texto (x, y) | Tono del fondo en la zona |
|---|---|---|---|
| p01-portada | sola | x 120–880, y 60–380 (título centrado arriba) | claro |
| p02-dedicatoria | sola | x 200–800, y 330–680 | claro |
| p03-04 | L | x 60–620, y 50–700 | **oscuro** |
| p03-04 | R | x 1380–1940, y 560–950 | **oscuro** |
| p05-06 | L | x 60–620, y 50–950 (columna completa: hay muchos globos) | **oscuro** |
| p05-06 | R | x 1380–1940, y 50–330 | **oscuro** |
| p07-08 | L | x 60–620, y 50–480 | **oscuro** |
| p07-08 | R | x 1380–1940, y 620–950 | **oscuro** |
| p09-10 | L | x 60–620, y 50–300 | **oscuro** |
| p09-10 | R | x 1380–1940, y 680–950 | claro (amanecer dorado) |
| p11-12 | L | x 60–620, y 50–420 | claro |
| p11-12 | R | x 1380–1940, y 700–950 | claro |
| p13-14 | L | x 60–620, y 50–300 | claro |
| p13-14 | R | x 1380–1940, y 760–950 | claro |
| p15-16 | L | x 60–620, y 50–300 | claro |
| p15-16 | R | x 1380–1940, y 760–950 | claro |
| p17-18 | L | x 60–620, y 50–330 | claro |
| p17-18 | R | x 1380–1940, y 50–260 y también y 700–950 (globos) | claro |
| p19-20 | L | x 60–620, y 50–420 | claro |
| p19-20 | R | x 1380–1940, y 700–950 | claro (la mitad de abajo de esa hoja es de DÍA) |
| p21-22 | L | x 60–620, y 50–380 | claro (cielo de atardecer) |
| p21-22 | R | x 1380–1940, y 720–950 | claro (arena/agua clara) |
| p23-te-amo | sola | x 200–800, y 220–780 | claro |
| p24-contraportada | sola | x 200–800, y 780–950 | claro |

Tono **oscuro** = el motor pone texto crema; **claro** = texto café tinta `#3b2820`. Respeta el tono.

## 4. Estilo visual (el del libro aprobado)

- Cuento infantil **pintado a mano**: gouache + lápiz de color sobre papel cálido, aire Studio Ghibli.
- Formas redondeadas y suaves; contornos **café** (`#5b3a2a`, 2.5–4 u de grosor en un viewBox de 1000),
  nunca negro puro; los contornos se omiten en fondos lejanos (pintura sin línea).
- Profundidad por capas: fondo lejano desaturado y claro → plano medio → primer plano saturado.
- Luz: cada escena tiene UNA fuente de luz clara (sol, luna, lámpara, Chispa) y sombras coherentes.
- Textura: todas las escenas aplican los filtros del kit (`k-paper` encima de todo, `k-gouache` en las
  masas de color). No inventes filtros propios salvo efectos puntuales.
- Composición cinematográfica: plano y altura de cámara pensados, regla de tercios, recorrido de la
  mirada de izquierda a derecha hacia la página siguiente.

### Paleta base (HEX)
- Tinta/contorno `#5b3a2a` · texto `#3b2820` · papel `#faf4e8`
- Miel `#f5b841` · miel oscura `#d9962b` · girasol `#f7c631` · centro girasol `#6b4226`
- Noche `#1b1f3b` · violeta `#3e2f5b` · lavanda `#8a7bc4` · luna `#fff3c4`
- Verde pino `#3a6b35` · pasto `#7bb661` · pasto claro `#a9d17a` · cielo `#8ecae6` · cielo claro `#cfeaf4`
- Terracota `#d97b43` · coral `#e27d60` · madera `#8c5a3c` · crema hogar `#f3dec3`
- Turquesa `#0fa3b1` · aguamarina `#72ddf7` · atardecer `#ff9f68` · arena `#f4dcae`

## 5. Personajes (idénticos en todas las páginas)

Proporción cabeza:cuerpo ≈ 1:4 (tiernos, no chibi). Caras redondas.
**Ojos (ambos):** grandes, redondos, café muy oscuro `#2b1d16`, con un destello blanco grande arriba y uno
pequeño abajo. **Mejillas** `#f29b9b` con opacidad 0.6. Boca pequeña.

**Alejandro**
- Piel clara `#f3d3b8`, sombra `#e2b796`. Pelo negro `#1f1a1c` (brillo `#3a3236`), corto, flequillo
  despeinado en mechones hacia la frente. Cejas oscuras gruesas. Se sonroja fácil.
- Muñeca izquierda: reloj plateado `#c9ccd1`. Muñeca derecha: manilla negra `#1f1a1c`.
- Ropa por defecto: camiseta negra `#2a2528`, pantalón beige `#d8c3a0`, tenis blancos.

**Mar de Miel**
- Piel canela `#c98c62`, sombra `#b07650`. Pelo negro `#1a1416` (brillo `#3a2a2e`), **muy largo, ondulado,
  con mucho volumen**, cae por la espalda. Cejas oscuras definidas. Pestañas cortas arriba. Labios rosa `#d9777f`.
- **Piercing:** aro plateado diminuto en el lado DERECHO DE ELLA del labio inferior (si mira de frente,
  queda a la izquierda del espectador).
- Argollas doradas `#e3b23c`. Pulsera trenzada morada `#7b4fb0` en la muñeca derecha. Uñas vino `#7a1f2e`.
- Ropa por defecto: vestido negro `#231c22` sin mangas, botas negras.

**Ropa por escena** (ver CONTEXTO para detalle): Halloween — él antifaz negro + camiseta negra con emblema
azul `#2f6fd6` + capa; ella conjunto lila `#b79be0` con plateado `#d7dbe3`, medias lila, botas negras +
sombrero de bruja. Hogar/cocina — ella hoodie negro oversize y gafas redondas finas; él camiseta gris
`#8b8789`, delantales con harina. San Andrés — él camisa de lino crema `#f3ead8` y pantalón beige, descalzo;
ella vestido de playa blanco/miel con un girasol en el pelo.

**Chispa** — abejita de luz: cuerpo redondo miel `#f5b841` con 2 rayas café, halo dorado brillante,
alitas menta `#c9f2e6` translúcidas, ojitos grandes con destello, mejillas rosadas. Tamaño ~40–70 u.

**La Abeja Grande** — abejorro gigante y peludo (como en `estilo_elegido_abeja.png`): cara café redonda
`#6b4226` con ojos grandes brillantes y sonrisa dulce, cuerpo a rayas miel `#e8a830` / café `#4a2e1a` con
borde peludo, alas menta translúcidas `#bfeee2`, antenas. Los dos caben sentados en su lomo.

**Anatomía:** cada personaje tiene exactamente 2 brazos y 2 manos. Al dibujar un abrazo o tomarse de las
manos, decide explícitamente qué hace cada brazo. Manos simples de 4 dedos estilo cartoon o forma de manopla.

## 6. Animación (clases que el motor define; las escenas solo las aplican)

Aplica estas clases a grupos `<g>` dentro de las escenas. El motor las anima con CSS y las desactiva con
`prefers-reduced-motion` y al imprimir.

| Clase | Efecto |
|---|---|
| `a-float` | sube y baja suave (4 s) — Chispa, farolitos, abeja |
| `a-sway` | balanceo leve desde la base (5 s) — girasoles, flores, pasto |
| `a-twinkle` | parpadeo de opacidad (3 s, desfasado) — estrellas, luciérnagas, destellos |
| `a-flap` | aleteo rápido scaleY (0.25 s) — alas |
| `a-drift` | deriva horizontal lenta (40 s) — nubes |
| `a-glow` | pulso de brillo (3 s) — halos de luz |
| `a-bob` | balanceo de flotación en agua (6 s) |

Para que roten/escalen bien, el motor usa `transform-box: fill-box; transform-origin: center` (y `a-sway`
con origen abajo al centro). Variante de retardo: añade `style="animation-delay:-1.3s"` para desfasar.

## 7. Verificación visual (obligatoria)

Chrome headless funciona en esta máquina:

```bash
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1600,900 --virtual-time-budget=4000 \
  --screenshot="C:\\Users\\DELL\\Cuento_Aniversario\\_capturas\\<nombre>.png" \
  "file:///C:/Users/DELL/Cuento_Aniversario/arte/ver.html?e=p11-12"
```

Luego abre la captura con la herramienta Read y mírala de verdad. Itera hasta que la escena se vea como
una página de un libro ilustrado profesional publicado: composición, luz, profundidad, personajes
reconocibles y tiernos, manos correctas, zonas de texto calmas. Si algo se ve torpe, rehazlo.
Para ver un detalle, usa `--window-size` más grande o `ver.html?e=<id>&zoom=2`.

## 8. Notas del MOTOR (ya construido — obligatorias para ilustradores)

1. Una clase `a-*` SOBRESCRIBE el `transform` del mismo elemento. Nunca pongas `class="a-float"` en un
   `<g transform="...">`. Patrón correcto: `<g transform="translate(..)"><g class="a-float">…</g></g>`.
2. Amplitudes de animación en unidades del viewBox: `a-float` ≈ 10 u, `a-drift` ≈ ±34 u. Dimensiona en consecuencia.
3. La TAPA DURA muestra `p01-portada` recortada a y 200–1000: lo importante de la portada va en la mitad
   de abajo. La CONTRATAPA muestra `p24-contraportada` en y 0–760.
4. Dobles: exactamente `viewBox="0 0 2000 1000"`.
5. Prefija TODOS los ids propios (el motor los renombra por copia, pero solo los que la escena define).
6. Nada de `<script>` ni `<foreignObject>` (el motor los elimina).
7. Previsualiza también la escena dentro del libro real:
   `file:///C:/Users/DELL/Cuento_Aniversario/libro.html#<n>` (n = vista 0–13: 0 portada, 1 dedicatoria,
   2 = p03-04 … 11 = p21-22, 12 = p23, 13 = p24). Captura con `--window-size=1600,900 --virtual-time-budget=6000`.
