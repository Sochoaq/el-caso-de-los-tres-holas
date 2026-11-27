# Dirección de arte v3: brazos, manos y contacto

Documento de auditoría y especificación. No cambia ningún archivo de producción: ni escenas ni `kit.js`.
Lo leen el agente KIT, los agentes ESCENA y el editor jefe.

**Queja del autor:** "Corrige la ergonomía de este diseño, esto se ve peor, lo de los brazos."
**Diagnóstico en una línea:** el libro no tiene un brazo estándar. Cada ilustrador lo resolvió a su manera y la mitad lo hizo con
un **trazo gordo de ancho fijo** (`fill="none" stroke-width="20–28"` encima de otro trazo café): 49 "tubos" en 6 escenas. Un trazo
así no tiene hombro, codo, ahusado ni muñeca, y la mano queda pegada al final sin seguir el eje. A eso se suman problemas de contacto:
manos que no tocan lo que sostienen, manos que salen delante de un cuerpo cuando el brazo pasa por detrás, y tres manos en el mismo sitio.

**Material revisado:** las 16 vistas `_capturas/v2/vista_0…15.png`, más 21 ampliaciones nuevas en `_capturas/v3_arte/z*.png`
(banco `ver.html?e=<id>&zoom=2.5–5&x=&y=`), la hoja del kit (`kit_cuerpos.png`, `kit_sentados.png`, `kit_abeja_pareja.png`)
y el código de `kit.js`, las 16 escenas y los generadores `arte/generadores/il3_gen1314.js` y `il3_gen1516.js`.

**Prueba del estándar:** `arte/v3/brazo_kit.js` (propuesta de código para el kit) y `arte/v3/brazo_estandar.html` (banco de pruebas).
Capturas: `_capturas/v3_arte/brazo_estandar.png` (hoja completa) y `_capturas/v3_arte/brazo_contacto_panel.png` (beso de p11-12 rehecho).

---

## 0. Correspondencia vista → archivo (importante: los ids NO coinciden con las páginas impresas)

| Vista | Archivo | Contenido | Págs. |
|---|---|---|---|
| 0 | `p01-portada.js` | Pareja de espaldas en la Abeja (portadilla y tapa) | 1 |
| 1 | `p02-dedicatoria.js` | Chispa dormida | 2 |
| 2 | `p00-la-flor.js` | Prólogo: él camina, ella brilla entre flores | 3–4 |
| 3 | `p03-04.js` | Mensajes perdidos: él en la cortina, ella en su ventana | 5–6 |
| 4 | `p05-06.js` | "Valentina": él en la cama, ella en la ventana con la carta | 7–8 |
| 5 | `p07-08.js` | Halloween: Super Basura y Brujita + la cama | 9–10 |
| 6 | `p09-10.js` | Vuelo con los murciélagos | 11–12 |
| 7 | `p11-12.js` | **Girasoles: el sí (beso en la mejilla)** | 13–14 |
| 8 | `p13-14.js` | **Montados en la Abeja**, montañas y desierto | 15–16 |
| 9 | `p15-16.js` | Aventuras: comida, teatro, corren de la mano | 17–18 |
| 10 | `p17-18.js` | **La casa (porche) + el sillón en la escalera** | 19–20 |
| 11 | `p19-20.js` | Cocina (chef y suchef) + cuarto noche/día | 21–22 |
| 12 | `p20b-travesia.js` | **Travesía en la Abeja** | 23–24 |
| 13 | `p21-22.js` | **San Andrés: abrazo y beso** | 25–26 |
| 14 | `p23-te-amo.js` | Te amo (sin personajes) | 27 |
| 15 | `p24-contraportada.js` | Contraportada (sin personajes) | 28 |

Coordenadas: siempre en el `viewBox` de la escena (dobles 2000×1000, sencillas 1000×1000). Las de los `<g transform>` internos se
convirtieron a coordenadas de escena y son **aproximadas (±15 u)**.

---

## 1. Inventario de problemas

Gravedad: **ALTA** = el lector lo ve sin buscarlo o rompe la lógica física (contacto falso, accesorio en la muñeca equivocada en un
plano protagonista). **MEDIA** = se nota al mirar el personaje. **BAJA** = pulido.

### 1.0 Kit (efecto multiplicador)

| # | Problema | Dónde / grep | Grav. |
|---|---|---|---|
| K1 | **No existe un brazo estándar en el kit.** Solo hay brazos fijos dentro de los cuerpos. Cada escena reinventa el brazo y 6 escenas usan el "tubo" de trazo: p11-12 (7 tubos), p13-14 (2), p15-16 (9), p17-18 (12), p19-20 (11) y p21-22 (8). Los generadores lo hacen explícito: `const tube = (d, w, fill, ow = 3) =>` en `il3_gen1314.js:11` (e igual en `il3_gen1516.js`). | `grep -n 'fill="none" stroke="#5b3a2a" stroke-width="2[0-9]"' arte/escenas/*.js` | ALTA |
| K2 | `k-ale-body-stand` / `k-mar-body-stand`: brazo de una sola curva ahusada (`var armL = 'M72 82 C64 108 58 136 56 160…'`, `kit.js` l. 589 y l. 634; también en los cuerpos de espaldas, l. 784 y l. 809). No tiene codo, el hombro nace debajo de la manga sin volumen y los dos brazos son espejo exacto (pose A rígida, sin contrapposto). Es la referencia que copiaron todos. | `grep -n "var armL" arte/kit.js` | ALTA |
| K3 | `k-ale-body-sit` / `k-mar-body-sit`: la mano del brazo lejano (`handRest(184, 158, 20…)` / `handRest(182, 154, 20…)`) queda **suspendida en el aire** delante del cuerpo, sin apoyarse en la rodilla, el pelaje ni la antena. | `grep -n "handRest(18[24]" arte/kit.js` | MEDIA |
| K4 | **"Bug conocido" de muñecas en `*-body-sit`: ya está corregido en el `kit.js` actual.** Lo verifiqué renderizando: el brazo cercano (a la izquierda de la pantalla) lleva manilla negra / pulsera morada (derecha del personaje) y el lejano lleva reloj / moña + anillo (izquierda). Hay una captura previa con nombre `_capturas/qa_kit_sit_fixed.png`. **La inversión que se ve en el libro está en las escenas generadas:** ver S8-a (p13-14, Mar) y S9-a (p15-16, Alejandro). | `_capturas/v3_arte/kit_sentados.png` | (ALTA en escenas) |
| K5 | Solo hay dos manos en el kit (`handHang` colgando, `handRest` apoyada). Falta una mano que **agarre** (los dedos envuelven el objeto) y una **abierta** (palma que acaricia o empuja). Por eso los puños "apoyan" cosas sin sostenerlas (celular, tallo del girasol, baranda, sillón). | `grep -n "function hand" arte/kit.js` | MEDIA |
| K6 | La piel de Mar está en `#dfba9d` en el kit (`var MAR = { skin: '#dfba9d'…`) pero el CONTRATO §5 dice `#c98c62`, y `il3_gen1314.js:9` usa `#c98c62`. Hay que fijar un único valor; el aprobado en pantalla parece `#dfba9d`. | `grep -n "skin: '#" arte/kit.js arte/generadores/*.js` | BAJA |

### 1.1 Escenas

**Vista 0 · `p01-portada.js`** (la portada se rehace en v3; si se reutiliza algo, corregir antes)

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S0-a | El brazo izquierdo de él (reloj) cruza en horizontal sobre la melena de ella como un **palo con un codo en L cuadrado**. Nace de la axila sin hombro y la mano termina en el aire encima del pelo: no la abraza. | `M536.4 518.4C533.1 524.7` | x 490–540, y 515–570 | ALTA |
| S0-b | El brazo derecho de ella (pulsera) sale de dentro de la melena, sin hombro, y la mano queda pegada como un parche plano en la espalda de él. Los dos brazos se cruzan en **X a la misma altura** y la silueta no se lee. | `M502.8 544.7C508.5 550.8` | x 500–565, y 545–585 | MEDIA |
| S0-c | Los dos van sentados "sobre" el pelaje sin muslos ni piernas a horcajadas y parecen torsos apoyados. El cuello de él es un tubo largo de piel. | `M108 2 L132 2 L133 44 Q120 51 107 44Z" fill="#f3d3b8"` | x 470–640, y 380–640 | MEDIA |

**Vista 2 · `p00-la-flor.js`**

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S2-a | Alejandro camina con los dos brazos rígidos colgando y **sin balanceo contrario** a las piernas (pierna adelantada → brazo opuesto adelante). En el brazo derecho una franja clara de piel monta encima de la manga: el hombro nace sobre la camiseta. | `// Brazo derecho (cercano, con MANILLA negra` (l. 250) y `// Brazo izquierdo (lejano, con RELOJ` (l. 230) | x 330–430, y 500–850 | MEDIA |
| S2-b | Mar usa `k-mar-body-stand` tal cual: pose A simétrica. Para un momento contemplativo puede quedar, pero ganaría mucho con una mano rozando una flor o recogiendo el pelo. | `k-mar-body-stand` (l. 291, 294) | x 1290–1400, y 290–640 | BAJA |

**Vista 3 · `p03-04.js`**

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S3-a | Él: el brazo izquierdo (reloj) es un **muñón**. Solo se ve un antebrazo que sube desde la cadera, sin brazo superior, y la mano queda al lado del celular, que **flota** delante del pecho sin estar agarrado. | `// Antebrazo izquierdo: del codo (878, 694)` (l. 176) | x 800–900, y 560–700 | MEDIA |
| S3-b | Él: la mano que sujeta la cortina es un puño apoyado encima del borde. Los dedos no envuelven la tela. | `// Brazo DERECHO de Alejandro (detrás de la cortina` (l. 157) | x 750–790, y 620–670 | BAJA |
| S3-c | Ella: la mano de arriba que sostiene el teléfono **no tiene brazo** (mano huérfana) y la pulsera morada no se ve. La otra mano cruza el cuerpo. | `// Brazo DERECHO de Mar (lejano` (l. 272) · `M1544 300 L1550 293` | x 1510–1590, y 260–330 | MEDIA |

**Vista 4 · `p05-06.js`** (aquí ya existe un helper de miembro de grosor variable, `p05-06.js:19`; el brazo detrás de la nuca **es el mejor brazo del libro**, con codo y escorzo)

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S4-a | Él: el antebrazo con el celular sale de detrás de la rodilla. El brazo superior y el codo quedan tapados por la pierna, así que el antebrazo parece salir del muslo. | `// brazo cercano (derecho, MANILLA negra): sostiene el celular` (l. 295) | x 680–770, y 560–660 | BAJA |
| S4-b | Ella: la mano "bajo la mejilla" queda **debajo de la barbilla**, flotando sobre el cuello. El antebrazo es vertical desde el alféizar y no tiene un brazo superior visible. | `// brazo cercano (su IZQUIERDO, moña negra + anillo de flor)` (l. 170) | x 1620–1690, y 600–700 | MEDIA |

**Vista 5 · `p07-08.js`**

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S5-a | Super Basura: el brazo del escudo no se lee. La tapa de la caneca flota delante del pecho, no hay mano que la agarre y un aro beige semitransparente rodea el hombro. | `// brazo cercano (derecho, manilla negra) con la TAPA` (l. 171) | x 700–880, y 330–520 | MEDIA |
| S5-b | Brujita: el brazo izquierdo a la escoba es un palo recto (la mano sí toca). El brazo de la varita está bien: tiene codo. | `// brazo lejano (izquierdo): guante plateado` (l. 201) | x 470–560, y 640–720 | BAJA |
| S5-c | La cama con los brazos en corazón: es un recurso gráfico intencional y **funciona**. No se toca. | l. 320–335 | — | OK |

**Vista 6 · `p09-10.js`**

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S6-a | Los brazos alzados que cuelgan de los murciélagos son tubos rectos de **largo distinto**: el de él mide un 25 % más que el de ella. No hay hombro ni axila: el brazo sale del cuello de la camiseta. Al colgar, los hombros deberían subir hacia las orejas. | `// brazo lejano (su IZQUIERDO, reloj): arriba` (l. 201) · `// brazo cercano (su DERECHO, pulsera morada): arriba` (l. 166) | ella x 1110–1180, él x 1310–1370; y 220–420 | MEDIA |
| S6-b | Manos unidas: el contacto es correcto, pero los dos antebrazos son de grosor uniforme. | l. 158, 209 | x 1220–1290, y 500–540 | BAJA |

**Vista 7 · `p11-12.js` · CLÍMAX** (grupo de él: `translate(1036 116) scale(1.1)`; grupo de ella: `translate(1152 109.3) scale(1.067)`)

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S7-a | **El brazo de ella hacia la cara de él es un tubo torcido en U**, sin codo, que nace en el escote (no en el hombro). La mano le **tapa la boca** en vez de acunar la mejilla. | `M96 214 Q64 240 42 216 Q32 196 39 175` | x 1185–1260, y 290–345 | ALTA |
| S7-b | **Contacto imposible:** el brazo izquierdo de él pasa por detrás de ella (`M164 234 Q202 278 242 316`), pero su mano con reloj se dibuja **delante** del vestido, en la barriga de ella. Además se juntan tres manos en la cadera de ella: la de él y la de ella con el girasol. | `translate(154 326) rotate(-14)` · `mano izquierda de él (con reloj plateado)` | x 1300–1340, y 435–475 | ALTA |
| S7-c | El brazo izquierdo de ella (girasol) es un tubo en C y la mano está girada (`rotate(-82)`): sostiene el tallo con los nudillos hacia ella. | `M156 216 Q180 250 176 286 Q168 310 134 304` | x 1290–1345, y 340–440 | MEDIA |
| S7-d | El brazo derecho de él cuelga como un tubo recto, y la "manga" es otro trazo de 36 u encima (`M84 228 L72 264`): manga y brazo son el mismo cilindro. | `M84 228 Q62 288 82 350` | x 1100–1135, y 365–505 | MEDIA |

**Vista 8 · `p13-14.js` · montados en la Abeja** (generado por `il3_gen1314.js`)

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S8-a | **Accesorios invertidos en Mar.** El torso está de frente. El brazo alzado con el vaso queda a la izquierda de la pantalla, así que es su brazo **derecho**, y lleva la moña negra. El brazo que va al hombro de él lleva la pulsera morada. Origen: `il3_gen1314.js:139` ("BRAZO IZQUIERDO … en alto") y `:154`. | escena: `M267.2 133.7 L269.2 145.7` (pulsera) | brazo alzado x 380–470, y 300–520 | ALTA |
| S8-b | El brazo de ella al hombro de él es un **tubo horizontal largo** sin codo, y la mano queda pegada como un parche sobre la manga: no rodea el hombro. | generador `:160` `let o = tube(` | x 440–560, y 430–480 | ALTA |
| S8-c | Él (`k-ale-body-sit`): la mano lejana con el reloj flota delante de la cara de la abeja sin agarrar nada (ver K3). | `k-ale-body-sit` (l. 29) | x 590–625, y 575–600 | MEDIA |
| S8-d | Mar no tiene piernas a horcajadas. El vestido cae como un tubo hasta el lomo y el cuerpo parece **hundido** en la abeja. No hay sombra de contacto. | generador `:122` "cuerpo de Mar sentada" | x 330–420, y 500–620 | MEDIA |

**Vista 9 · `p15-16.js` · corren de la mano** (generado por `il3_gen1516.js`)

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S9-a | **Accesorios invertidos en Alejandro.** Con el torso y la cara de frente, el reloj va en el brazo de la izquierda de la pantalla (su derecho) y la manilla en el brazo que toma la mano de ella. Origen: `il3_gen1516.js:134` y `:148`. | escena: `<circle cx="41" cy="288" r="5" fill="#c9ccd1"` | x 1050–1110, y 420–470 | ALTA |
| S9-b | Brazos de tubo de grosor uniforme. El brazo de él nace **detrás** de la manga y la manga flota encima como una hombrera. | generador `:149` `tube('M156 232 Q190 262` | x 1100–1200, y 360–460 | MEDIA |
| S9-c | El brazo lejano de ella desaparece detrás del pelo y la mano reaparece suelta en el otro lado. | generador `:160` `M132 222 Q170 236 186 214` | mano x 1380–1400, y 320–345 | MEDIA |

**Vista 10 · `p17-18.js` · casa (izq.) y sillón (der.)**

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S10-a | **El sillón flota.** Él levanta las manos abiertas en "jazz hands" a 15–30 u del fondo del sillón, que además está girado −9° hacia el lado contrario a la pendiente. Ningún peso descansa en sus manos. | sillón `translate(1250 552) rotate(-9)` · manos `translate(38 -84) rotate(-84)` | manos x 1265–1375, y 545–575 | ALTA |
| S10-b | Los brazos alzados de él son tubos de 22 u (≈1/7 de la cara, la mitad de lo que pide el chibi), sin codo y en C perfecta. Nacen debajo de unas **mangas horizontales que no giran** con el brazo. | `M74 62 C40 44 22 10 26 -30` · mangas `M64 64 C66 50 76 40 86 38 L84 52` | x 1255–1375, y 545–640 | ALTA |
| S10-c | **Escala incoherente:** él a `scale(0.54)` y ella a `scale(0.76)` en la misma escalera y casi el mismo plano. Su cabeza es un 30 % menor y él parece un niño. | `translate(1252 606) scale(0.54)` vs `translate(1062 522) scale(0.76)` | — | ALTA |
| S10-d | El brazo de ella a la baranda es un **palito recto** (`M164 76 C198 62 218 28 228 -14`). El puño se apoya en el pasamanos sin rodearlo. | `M164 76 C198 62 218 28 228 -14` | x 1185–1240, y 505–580 | MEDIA |
| S10-e | La mano en jarra (pulsera) es un tubo en C tapado por el pelo. La mano en la cintura se lee como una cuña. | `M74 68 C46 96 42 132 64 156` | x 1090–1135, y 625–700 | BAJA |
| S10-f | **Porche (p17):** el brazo derecho de ella cruza el pecho de él en horizontal hasta el hombro contrario. Es una barra recta y parece una **llave de lucha**, no un abrazo. | `M68 242 C34 248 4 246 -22 242` | x 640–690, y 672–690 | ALTA |
| S10-g | Porche: el brazo izquierdo de él "rodeando la cintura" pasa por detrás. Su mano reaparece en la cintura externa de ella (bien), pero el brazo derecho cuelga rígido y recto. | `M168 238 C206 250 248 276 280 306` · `Mano izquierda de Alejandro asomando` (l. 334) | x 690–790, y 680–720 | MEDIA |

**Vista 11 · `p19-20.js`**

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S11-a | Cama de noche: los brazos salen del borde de la cobija como mangas pegadas **fuera** del ancho de los hombros, desconectadas de un torso que queda bajo la cobija. | `<!-- Brazo izquierdo de Alejandro (desde su hombro sobre el borde` (l. 419) | x 1240–1420, y 270–345 | MEDIA |
| S11-b | Cuarto de día: el cuello de él es una **caja** de piel que sobresale encima de la camiseta, y el brazo sobre la cobija es un tubo. | `<!-- Brazo izquierdo extendido con reloj plateado` (l. 610) | x 1180–1300, y 740–830 | MEDIA |
| S11-c | Cuarto de día: el hoodie de ella tiene un segundo contorno claro alrededor, como un aura blanca. | `<!-- Brazo izquierdo de Mar (lado derecho) sosteniendo tacita` (l. 572) | x 1290–1400, y 610–760 | BAJA |
| S11-d | Cocina: los dos brazos activos tienen codo y funcionan. El de los palillos de ella es buena referencia. | l. 177, 261 | — | OK |

**Vista 12 · `p20b-travesia.js`**

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S12-a | Los jinetes llevan brazos tubo rectos que cuelgan, y las cuatro manos **flotan** delante del cuerpo sin apoyarse en las rodillas ni en el pelaje. El brazo lejano de ella es corto. Los accesorios sí están bien. | `<!-- Brazo izquierdo (lejano, con moña negra` (l. 284) … `<!-- Brazo derecho (cercano, con manilla negra)` (l. 336) | x 1180–1320, y 300–420 | MEDIA |

**Vista 13 · `p21-22.js` · FINAL** (grupo de él: `translate(1036 116) scale(1.1)`; grupo de ella: `translate(1167.6 109.3) scale(1.067)`)

| # | Problema | grep | Coords | Grav. |
|---|---|---|---|---|
| S13-a | **El brazo derecho de él rodea su propia barriga** (`C60 278 68 318 104 334 C128 344 156 340 178 326`) y se lee como si se abrazara a sí mismo. | `M80 232 C60 278 68 318 104 334` | x 1100–1235, y 370–495 | ALTA |
| S13-b | El brazo de ella hacia la mejilla es una **horquilla**: baja y sube casi por el mismo sitio, con el antebrazo encima del brazo. El comentario lo confiesa: "curva suave y grácil sin quiebres". La mano en la mejilla sí funciona. | `M96 216 C74 236 58 262 56 276 C52 260 50 236 47 216` | x 1215–1275, y 330–405 | ALTA |
| S13-c | **Tres manos en el mismo punto** de la cintura de ella: la derecha de él (l. 321), la izquierda de él con reloj (l. 364) y la izquierda de ella (l. 372). Hay demasiadas manos para leerlas. | `translate(182 325) rotate(-14)` · `translate(172 362) rotate(176)` · `translate(160 344) rotate(102)` | x 1325–1375, y 440–505 | ALTA |
| S13-d | El brazo izquierdo de él por detrás tiene un quiebre en L duro (`… 204 316 L236 336`). | `M168 238 Q194 276 204 316 L236 336` | x 1220–1300, y 380–490 | BAJA |

**Vistas 1, 14 y 15:** no hay brazos humanos (Chispa / girasol). Sin observaciones.

### 1.2 Auditoría de muñecas (resumen)

Regla de lectura (debe entrar en el CONTRATO §5): **con el torso de frente o en 3/4, la izquierda de la pantalla es la derecha del
personaje. De espaldas es al revés.** En perfil, el brazo cercano es el derecho si mira a la derecha y el izquierdo si mira a la izquierda.

| Vista | Él: reloj izq. / manilla der. | Ella: pulsera der. / moña izq. |
|---|---|---|
| 0 portada (espaldas) | OK | OK |
| 2, 3, 4, 5, 6 | OK | OK (en la 3 la pulsera no se ve) |
| 7 p11-12 | OK | OK |
| **8 p13-14** | OK (`k-ale-body-sit`) | **INVERTIDO** (S8-a) |
| **9 p15-16** | **INVERTIDO** (S9-a) | OK |
| 10, 11, 12, 13 | OK | OK |
| kit `*-body-sit` | OK (verificado) | OK (verificado) |

---

## 2. Estándar de brazo para todo el libro

### 2.1 Construcción chibi (marco de cuerpo 240×440 con cabeza 240×280: las mismas unidades que el kit)

```
   (hombro)      brazo superior          codo        antebrazo            muñeca   mano (manopla)
     ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━●━━━━━━━━━━━━━━━━━━━━━━━━━━━━●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━●▄▄▄▄▄▄▄▄
   r 15           64 u, Ø26→21        r 10.5   58 u, Ø21→(22 a 1/3)→16    r 8     30×24 + pulgar
```

| Pieza | Alejandro | Mar de Miel | Regla |
|---|---|---|---|
| Hombro | esfera r 15 | r 13,5 | Va **dentro** de la manga, o se ve con un brillo suave si no hay manga. El brazo nace de la esfera, nunca del escote ni de la axila. |
| Brazo superior | 64 u, Ø 26 → 21 | 62 u, Ø 23 → 19 | Cápsula ahusada. El hombro y el codo quedan siempre separados por un largo. |
| Codo | r 10,5 | r 9,5 | Punto de giro explícito. Si se dobla más de 25°, lleva un pliegue corto en el lado interno. |
| Antebrazo | 58 u, Ø 21 → 22 (a 1/3) → 16 | 56 u, Ø 19 → 20 → 14 | Se abulta ligeramente cerca del codo y se afina en la muñeca. |
| Mano | manopla 30×24 + pulgar | ×0,92, uñas vino | Sigue el eje del antebrazo (giro máximo de ±45° en la muñeca). Tres poses: **relajada**, **abierta** (acaricia o empuja) y **agarre** (los dedos envuelven el objeto). |
| Largo total | ≈150 u | ≈145 u | Colgando, la punta de los dedos llega a la **cadera** o al arranque del muslo (y≈210–222 del cuerpo). |
| Grosor | Ø hombro ≈ 1/5 del ancho de la cara | igual | En el libro actual los tubos miden 1/7: demasiado finos para un chibi. |
| Manga (él) | campana que **gira con el brazo** y cubre el 45 % del brazo superior | sin mangas | La manga nunca es una pieza fija del torso. |

**Cómo se dibuja en SVG:** con **formas rellenas**, nunca con un trazo gordo. Primero va una capa de tinta (las mismas formas rellenas de
`#5b3a2a` con `stroke-width="6"`) y encima una capa de piel (las mismas formas, sin trazo). El resultado es **una sola silueta**
con un contorno uniforme de 3 u, sin líneas internas donde se tocan las piezas. Después van el modelado (sombra en el lado de abajo y
brillo en el hombro), la manga, la mano (con contorno propio de 3 u; la línea de la muñeca es deseable) y el accesorio, que es una
banda **perpendicular** al antebrazo.

### 2.2 Reglas de contacto

1. **Solapar entre 4 y 8 u.** Una mano que toca algo se monta sobre su borde. Nunca deja aire (S10-a) y nunca se hunde más de un tercio de la mano.
2. **Los dedos van delante de lo que agarran.** El objeto pasa entre la palma y los dedos: el tallo, el vaso o el pasamanos se dibujan *antes* que los dedos y *después* que la palma (o se usa la mano `grip`, que ya lo resuelve).
3. **Si un brazo pasa por detrás de un cuerpo, su mano no puede aparecer delante de ese cuerpo.** Solo asoman los dedos por el **borde** de la silueta, en el lado lejano (S7-b). Para eso está `noHand: true` en el brazo, y la mano se dibuja aparte, encima, en el borde.
4. **Una sola mano por zona de contacto.** Si dos manos tienen que coincidir, se entrelazan o se separan al menos 25 u (S13-c).
5. **El peso se ve.** Quien carga dobla los codos y las rodillas. Quien cuelga sube los hombros. Quien se sienta aplasta el muslo y proyecta una sombra de contacto (`#5b3a2a` con opacidad 0,15 bajo las manos y los muslos).
6. **Línea de acción.** Cada personaje en interacción se inclina entre 4° y 10° hacia el otro desde los pies (`rotate(-5 120 330)` en el marco del cuerpo). La pose A simétrica solo se usa en reposo absoluto.
7. **La escala de los dos personajes es la misma** cuando están en el mismo plano (Mar ×0,97). Si hace falta profundidad, se separan en y, no en escala (S10-c).

### 2.3 Código de referencia (probado)

La propuesta completa está en `arte/v3/brazo_kit.js`. Expone `KIT_ARM.arm(opts)`, `KIT_ARM.hand()` y `KIT_ARM.cap()`, y genera
10 símbolos de marco `0 0 220 220` con el **hombro en (40,40)**:

| Símbolo | Pose | Accesorio |
|---|---|---|
| `k-arm-ale-bent-reloj` / `-manilla` | codo ~95°, la mano sube al pecho o a la cara | reloj / manilla |
| `k-arm-ale-hang-reloj` / `-manilla` | colgando relajado, codo 12° | reloj / manilla |
| `k-arm-ale-lift-reloj` / `-manilla` | brazos arriba, palma abierta (cargar, saludar) | reloj / manilla |
| `k-arm-mar-reach-pulsera` / `-mona` | casi estirado (160°), palma abierta para alcanzar o acariciar | pulsera / moña + anillo |
| `k-arm-mar-bent-pulsera` / `-mona` | codo ~110°, mano en agarre (vaso, tallo, taza) | pulsera / moña + anillo |

**Uso en una escena** (se posiciona el hombro; giro y escala libres; `scale(-s s)` para el brazo del otro lado: el pulgar se espeja bien y
el accesorio es simétrico):

```svg
<use href="#k-arm-mar-reach-pulsera" width="220" height="220"
     transform="translate(1214 268) rotate(-20) scale(1.067 1.067) translate(-40 -40)"/>
```

**Uso paramétrico** (recomendado en generadores y escenas: el kit se carga antes que las escenas en `libro.html`, l. 422):

```js
// beso de p11-12 (marco del cuerpo de Mar, ya inclinado 5° hacia él)
KIT.arm({ who:'mar', sh:[94,58], el:[36,60], wr:[72,16], handAng:-22, pose:'open',  thumb:1,  acc:'pulsera' })
KIT.arm({ who:'mar', sh:[148,58], el:[153,118], wr:[101,108],              pose:'grip',  thumb:-1, acc:'mona', ring:true })
KIT.arm({ who:'ale', sh:[166,62], angU:62, angF:8, noHand:true, sleeve:true })   // pasa por detrás de ella
KIT.arm({ who:'ale', sh:[74,62],  angU:98, angF:80, handAng:6, sleeve:true, acc:'manilla', shadeSide:-1 })
```

**Snippet SVG estático 1 · `k-arm-ale-bent-reloj`** (brazo doblado con manga, reloj y manopla; salida literal del generador):

```svg
<symbol id="k-arm-ale-bent-reloj" viewBox="0 0 220 220" overflow="visible"><g class="k-arm">
  <g fill="#5b3a2a" stroke="#5b3a2a" stroke-width="6" stroke-linejoin="round">
    <path d="M25 40 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z"/>
    <path d="M27.1 38.2 L18.5 101.6 A10.5 10.5 0 0 0 39.1 105.3 L52.7 42.8 A13 13 0 1 0 27.1 38.2Z"/>
    <path d="M31.3 113.3 L49.9 108.9 A11.1 11.1 0 0 0 44.1 87.4 L25.8 93 A10.5 10.5 0 1 0 31.3 113.3Z"/>
    <path d="M51.1 108.6 L87.6 95.6 A8 8 0 0 0 83.5 80.1 L45.4 87.1 A11.1 11.1 0 1 0 51.1 108.6Z"/>
  </g>
  <g fill="#f3d3b8">
    <path d="M25 40 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0Z"/>
    <path d="M27.1 38.2 L18.5 101.6 A10.5 10.5 0 0 0 39.1 105.3 L52.7 42.8 A13 13 0 1 0 27.1 38.2Z"/>
    <path d="M31.3 113.3 L49.9 108.9 A11.1 11.1 0 0 0 44.1 87.4 L25.8 93 A10.5 10.5 0 1 0 31.3 113.3Z"/>
    <path d="M51.1 108.6 L87.6 95.6 A8 8 0 0 0 83.5 80.1 L45.4 87.1 A11.1 11.1 0 1 0 51.1 108.6Z"/>
  </g>
  <path d="M28.4 54.2 L22 101.8" stroke="#e2b796" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <path d="M39.1 107.5 L77.8 95.1" stroke="#e2b796" stroke-width="4.5" stroke-linecap="round" opacity=".8"/>
  <circle cx="36" cy="35" r="5" fill="#fbe6d4" opacity=".55"/>
  <path d="M33.2 94.4 Q31.6 100.1 37.1 98" fill="none" stroke="#d4a27f" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M23.2 35.2 L15.2 63.4 A20.5 20.5 0 0 0 55.3 70.5 L57.5 41.3 A17.5 17.5 0 1 0 23.2 35.2Z" fill="#2a2528" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M16.7 65.8 L53.1 72.2" stroke="#5b3a2a" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
  <g transform="translate(83 88.5) rotate(-35)">
    <path d="M-1 11 C9 14 24 14 30 6 C34 -1 32 -11 23 -13 C13 -15 4 -13 -1 -10Z" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M5 9 C8 19 17 20 19 12 C20 8 16 6 12 6" fill="#f3d3b8" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M20 -2 L30 -3 M18 -7 L27 -9" stroke="#d4a27f" stroke-width="1.6" stroke-linecap="round"/>
  </g>
  <g transform="translate(79.1 89.6) rotate(-15)">
    <path d="M0 -10.5 Q3 0 0 10.5" fill="none" stroke="#8f949b" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="1.5" cy="0" r="6" fill="#c9ccd1" stroke="#6f747b" stroke-width="1.6"/><circle cx="1.5" cy="0" r="3.8" fill="#f2f4f6"/>
    <path d="M1.5 0 L1.5 -2.4 M1.5 0 L3.3 .8" stroke="#4b4f55" stroke-width=".9" stroke-linecap="round"/>
  </g>
</g></symbol>
```

**Snippet SVG estático 2 · `k-arm-mar-reach-pulsera`** (brazo casi estirado con la palma abierta, pulsera y uñas vino):

```svg
<symbol id="k-arm-mar-reach-pulsera" viewBox="0 0 220 220" overflow="visible"><g class="k-arm">
  <g fill="#5b3a2a" stroke="#5b3a2a" stroke-width="6" stroke-linejoin="round">
    <path d="M26.5 40 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z"/>
    <path d="M33.7 49.6 L85.6 83.5 A9.5 9.5 0 0 0 96.5 68 L46.9 30.8 A11.5 11.5 0 1 0 33.7 49.6Z"/>
    <path d="M88.8 84.9 L106.9 88.6 A10.1 10.1 0 0 0 110.4 68.8 L92.1 66.2 A9.5 9.5 0 1 0 88.8 84.9Z"/>
    <path d="M108.1 88.8 L145.3 92.3 A7 7 0 0 0 147.7 78.5 L111.5 69 A10.1 10.1 0 1 0 108.1 88.8Z"/>
  </g>
  <g fill="#dfba9d">
    <path d="M26.5 40 a13.5 13.5 0 1 0 27 0 a13.5 13.5 0 1 0 -27 0Z"/>
    <path d="M33.7 49.6 L85.6 83.5 A9.5 9.5 0 0 0 96.5 68 L46.9 30.8 A11.5 11.5 0 1 0 33.7 49.6Z"/>
    <path d="M88.8 84.9 L106.9 88.6 A10.1 10.1 0 0 0 110.4 68.8 L92.1 66.2 A9.5 9.5 0 1 0 88.8 84.9Z"/>
    <path d="M108.1 88.8 L145.3 92.3 A7 7 0 0 0 147.7 78.5 L111.5 69 A10.1 10.1 0 1 0 108.1 88.8Z"/>
  </g>
  <path d="M48.4 55 L87.3 80.5" stroke="#c9a082" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <path d="M98 82.9 L137 87.8" stroke="#c9a082" stroke-width="4.5" stroke-linecap="round" opacity=".8"/>
  <circle cx="36" cy="35" r="5" fill="#eed0b8" opacity=".55"/>
  <g transform="translate(144 84.9) rotate(-15) scale(.92)">
    <path d="M-1 11 C9 14 24 14 30 6 C34 -1 32 -11 23 -13 C13 -15 4 -13 -1 -10Z" fill="#dfba9d" stroke="#5b3a2a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M5 9 C6 21 16 25 20 17 C21 12 16 8 12 7" fill="#dfba9d" stroke="#5b3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M20 -2 L30 -3 M18 -7 L27 -9 M22 3 L31 3" stroke="#a87c60" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="30" cy="0" rx="1.6" ry="1.9" fill="#7a1f2e"/><ellipse cx="30" cy="-5" rx="1.6" ry="1.9" fill="#7a1f2e"/><ellipse cx="28.5" cy="-10" rx="1.6" ry="1.9" fill="#7a1f2e"/>
  </g>
  <g transform="translate(140 84.2) rotate(10)">
    <path d="M0 -9.5 Q3 0 0 9.5" fill="none" stroke="#5c3590" stroke-width="6.4" stroke-linecap="round"/>
    <path d="M0 -9.5 Q3 0 0 9.5" fill="none" stroke="#9b72d4" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2.6 2.2"/>
  </g>
</g></symbol>
```

**Verificación:** `_capturas/v3_arte/brazo_estandar.png`.
- **Panel 1:** los cuatro símbolos de referencia y el diagrama de proporción.
- **Panel 2:** el mismo torso de Alejandro con los brazos de tubo actuales (los de p11-12 y p21-22) frente a los brazos nuevos. La diferencia se ve de un vistazo: hombro, codo, manga que gira y mano en el eje.
- **Panel 3, ampliado en `brazo_contacto_panel.png`:** el beso de p11-12 rehecho con las cabezas del kit. La mano de ella acuna la mejilla, el codo descansa entre los dos cuerpos, la mano de él con el tallo y los dedos de él asoman en la cintura lejana de ella.

---

## 3. Plan de corrección priorizado

### Fase A: kit (multiplica en todo el libro; hacerlo primero)

1. **Fusionar `arte/v3/brazo_kit.js` en `kit.js`** como `KIT.arm()`, `KIT.hand()` y los 10 símbolos `k-arm-*`. Añadir dos manos, `open` y `grip`, y la opción `noHand`. Documentar el marco (hombro en 40,40) en `KIT_GUIA.md` §1. *Resuelve la causa de K1 y K5.*
2. **Torsos sin brazos:** `k-ale-torso-stand`, `k-mar-torso-stand`, `k-ale-torso-sit` y `k-mar-torso-sit`. Son los cuerpos actuales sin `armL` ni manos y **sin mangas en el torso** (la manga viaja con el brazo). Deben marcar las coordenadas de los hombros: Ale (74,62) y (166,62); Mar (94,58) y (148,58). Así ninguna escena tiene que redibujar el torso para cambiar un brazo.
3. **Rehacer los brazos de `k-*-body-stand`** con `arm()` colgando: codo a 12°, el pulgar hacia delante, la mano a la altura de la cadera y una leve asimetría (un codo 8° más doblado). *K2.*
4. **`k-*-body-sit`:** el brazo lejano apoya la mano en la rodilla (agarre suave sobre el pantalón o la falda) en vez de flotar. Hay que mantener el lado de los accesorios, que ya está bien. *K3, K4.*
5. **Contrato:** añadir a §5 la regla de lectura de muñecas (§1.2) y las reglas de contacto (§2.2), y fijar la piel de Mar en un solo valor. *K6.*
6. **Lint de muñecas:** un script de QA en `arte/generadores/` que busque en cada escena el `#c9ccd1` (reloj), el `#5c3590` (pulsera), el `#1f1a1c` en bandas de muñeca y la moña. Debe listar su x de escena frente al x del cuello del personaje y avisar cuando el reloj quede a la izquierda del cuello con el torso de frente. Es barato y habría atrapado S8-a y S9-a.

### Fase B: escenas por orden de impacto

| Orden | Escena | Qué arreglar | Problemas |
|---|---|---|---|
| 1 | **p11-12** (clímax) | Rehacer la pareja con torsos del kit + `arm()` según la pose de §3.1. Quitar los 7 tubos. | S7-a, b, c, d |
| 2 | **p21-22** (final) | Rehacer brazos según §3.5. Eliminar la mano duplicada en la cintura. | S13-a, b, c, d |
| 3 | **p17-18** (dos momentos) | Sillón según §3.3; unificar escala; rehacer el abrazo del porche (§3.6). | S10-a…g |
| 4 | **p13-14** | Arreglar en `il3_gen1314.js` (no a mano en la escena) y regenerar: accesorios, brazos y piernas (§3.2). | S8-a…d |
| 5 | **p15-16** | En `il3_gen1516.js`: intercambiar reloj y manilla de él (o el brazo que se extiende) y cambiar `tube()` por `KIT.arm()`. | S9-a, b, c |
| 6 | **p20b-travesia** | Pose de jinetes de §3.2 (versión de vuelo tranquilo). | S12-a |
| 7 | **p09-10** | Igualar el largo de los brazos alzados, añadir hombro y subir los hombros al colgar. | S6-a, b |
| 8 | **p19-20** | Brazos que nacen de los hombros bajo la cobija (la cobija tapa el brazo superior y deja ver solo antebrazos y manos); cuello de él; aura del hoodie. | S11-a, b, c |
| 9 | **p03-04** | Brazo superior visible y mano en agarre sobre el celular; brazo para la mano huérfana de ella. | S3-a, b, c |
| 10 | **p05-06**, **p07-08**, **p00** | Mano en la mejilla (no bajo la barbilla); mano que agarra el escudo; balanceo de brazos al caminar. | S4-b, S5-a, S2-a |
| — | **p01-portada** | **No se invierte tiempo:** la portada se rehace (ver §4). Si se reutiliza la pareja de espaldas, aplicar §3.4. | S0-a, b, c |

### 3.1 Beso en los girasoles (p11-12): pose correcta (probada en el banco)

- **Ella** (derecha, cabeza `k-mar-head-profilei-beso`, el cuerpo inclinado 5° hacia él desde los pies, de puntillas con el talón 8 u arriba).
  - **Mano derecha (pulsera):** palma **abierta sobre la mejilla izquierda de él**, debajo de donde ella besa. Los dedos suben hacia la sien y el pulgar queda sobre el pómulo. El **codo apoya en el pecho de él**, entre los dos cuerpos, y el antebrazo sube con unos 50° de inclinación. La mano nunca tapa la boca.
  - **Mano izquierda (moña + anillo):** agarre en el tallo del girasol a la altura del esternón. El tallo pasa entre la palma y los dedos, y la flor queda bajo su barbilla, girada hacia él.
- **Él** (izquierda, `k-ale-head-front-risa`).
  - **Brazo izquierdo (reloj):** rodea la cintura de ella **por detrás**. Se ve el brazo superior saliendo de su manga hasta el costado de ella, y luego solo **tres dedos y el reloj asomando** por el borde lejano de la cintura de ella (6–10 u sobre la silueta del vestido).
  - **Brazo derecho (manilla):** cuelga relajado con el codo a 10°, o, mejor para el acting, la mano cerrada a la altura del pecho, nervioso.
- **Contacto:** labios de ella con la mejilla de él (solape de 4 u). Mano de ella en la cara. Codo de ella en el pecho de él. Dedos de él en la cintura de ella. **Cuatro puntos y ninguno repetido.**

### 3.2 Montar en la Abeja (p13-14, travesía y, si se conserva, la portada)

- Los dos van **a horcajadas**: el muslo cercano descansa sobre el lomo, aplastado unos 4 u, con una sombra de contacto debajo. La pantorrilla cuelga por el costado y el pie queda a la altura del borde peludo. Mar lleva la falda abierta sobre el muslo (como en `k-mar-body-sit`), nunca un tubo que se hunde.
- **Él (delante):** las dos manos agarran el **collar de pelo de la abeja** detrás de la cabeza (mano `grip`, con los dedos delante del pelaje), los codos doblados unos 140° y los hombros un poco adelantados. En la travesía, que es un vuelo tranquilo, puede apoyar una mano en la rodilla y con la otra señalar.
- **Ella (detrás):**
  - **p13-14:** brazo derecho alzado con el vaso. Como está a la izquierda de la pantalla, **lleva la pulsera**. Codo a ~110°, a la altura de la oreja, y mano `grip` alrededor del vaso. El brazo izquierdo (moña + anillo) **rodea la cintura de él**: el antebrazo cruza el vientre de él por delante y la mano se apoya sobre la camiseta en su costado cercano.
  - **Travesía:** los dos brazos de ella alrededor de la cintura de él y la barbilla apoyada en su hombro.
- La distancia entre ellos no puede dejar aire entre el pecho de ella y la espalda de él.

### 3.3 El sillón en la escalera (p17-18)

- **Escala:** los dos a `scale(0.70)` (Mar ×0,97). Él va 2 escalones más arriba, **no más pequeño**.
- **El sillón** se gira para acompañar la pendiente de la escalera (unos −28°, no −9°) y descansa de verdad en tres apoyos: las manos de él (extremo alto), las abejitas (centro) y las manos de ella o el último escalón (extremo bajo).
- **Él** sube **de espaldas**, con las rodillas dobladas (una pierna en el escalón superior) y la espalda arqueada hacia atrás. Los **codos a la altura de los hombros, doblados unos 100° y hacia fuera**. Las **palmas planas bajo el borde del asiento**, con los dedos doblados alrededor del canto inferior y dibujados **encima** del sillón (solape de 6 u). Lleva gotas de esfuerzo y la cara roja.
- **Ella**, según el texto ("Subimos un sillón juntos"), **también carga**:
  - Al pie, sostiene la pata y el brazo bajo del sillón con las dos manos en agarre y la cadera echada atrás. Su línea de acción es una diagonal paralela a la escalera. El bocadillo "¿Tu tres o mi tres?" sale de ella mirando hacia arriba, hacia él.
  - Si se prefiere mantenerla "dirigiendo", la mano izquierda **rodea el pasamanos**: los dedos por encima del listón y el pulgar por debajo, el codo doblado a 120° y el brazo superior hacia abajo y adelante. La mano derecha va en jarra (`k-arm-mar-bent` con la mano en la cadera, el codo hacia fuera y visible delante del pelo).

### 3.4 Pareja de espaldas en la Abeja (portada actual, solo si se reutiliza)

- Él pasa el brazo izquierdo (reloj, a la izquierda de la pantalla porque está de espaldas) **alto, por los hombros de ella**: la mano en el hombro lejano de ella, encima del pelo, y el codo junto al costado de él.
- Ella rodea **la cintura** de él con el brazo derecho: la mano en la cadera lejana de él.
- Los dos brazos quedan a alturas distintas (hombros y cintura) y nunca forman una X.

### 3.5 Abrazo en San Andrés (p21-22)

- **Ella:**
  - **Mano derecha (pulsera):** en la mejilla de él, igual que en §3.1 (rima visual con el clímax), con el codo abajo entre los dos cuerpos y no la horquilla actual.
  - **Mano izquierda (moña + anillo):** **entrelazada con la mano derecha de él** (manilla) a la altura de la cadera, entre los dos cuerpos. Los dedos se alternan y las dos bandas de muñeca se ven juntas, como en la viñeta de p11-12.
- **Él:**
  - **Brazo izquierdo (reloj):** rodea la cintura de ella por detrás y solo asoman los dedos y el reloj en la cadera lejana de ella.
  - **Brazo derecho:** baja por su costado hasta la mano entrelazada. **No cruza su propia barriga.**
- **Resultado:** una mano en la cara, un par de manos entrelazadas y una mano en la cintura lejana. Tres zonas de contacto distintas.

### 3.6 Porche de la casa (p17)

- **Él (izquierda):** brazo izquierdo (reloj) por **los hombros** de ella, con la mano sobre su hombro lejano encima del pelo y el antebrazo apoyado en su espalda alta. El brazo derecho (manilla) cuelga relajado o con el pulgar en el bolsillo.
- **Ella (derecha):**
  - **Brazo derecho (pulsera):** rodea **la cintura** de él por detrás. La mano asoma en la cadera lejana de él o se apoya en su pecho, con el codo doblado y el antebrazo en diagonal. Nunca es una barra horizontal al hombro.
  - **Brazo izquierdo (moña + anillo):** sostiene la taza con agarre a la altura del pecho y el codo pegado al cuerpo.
- **Cabeza:** ella apoya la sien en el hombro de él (inclinada 8°).

---

## 4. Nota de portada v3: misterio romántico con fuerza de cartel

El concepto, las capas y las coordenadas están en `arte/v3/EDITORIAL_PORTADA.md` (concepto A, "La detective y el sospechoso"). Aquí solo
van tres decisiones de **composición y pose** para que tenga la fuerza de un póster de cine:

1. **Una diagonal dominante con la cámara baja (contrapicado de 15–20°).**
   - Mar va en primer plano, en 3/4, **inclinada hacia delante desde los pies** en una línea de acción en C, con el talón trasero levantado.
   - El brazo de la lupa avanza **hacia la cámara en escorzo**: brazo superior acortado al 70 %, mano y lupa al 120 %. Es `k-arm-mar-reach` girado hacia la cámara, de modo que el círculo de la lupa sea la forma más grande del cartel. Por el lente se ve **el ojo sonrojado de él, aumentado**, y ese es el punto focal.
   - La otra mano va en el ala de la gorra de cazador o en el cuello alzado de la gabardina: el gesto de "te pillé".
   - Él, en el plano medio, encoge los hombros hacia las orejas, con los **codos hacia fuera y las manos escondidas a la espalda**. Solo asoma una esquina del sobre lacrado por detrás de su cadera. El lector ve la evidencia y ella todavía no.
2. **Una sola luz que cuenta la historia y dos siluetas que se leen en negro.**
   - La luz es Chispa como farol lateral o una farola. Da sombras largas y medio rostro en luz cálida, con el resto en violeta.
   - **Prueba de silueta:** la portada rellena de negro a 200 px tiene que leerse. Para eso hacen falta la gorra de cazador, el círculo de la lupa, el brazo extendido, el sobre detrás de él y aire negativo entre los dos cuerpos: **un único punto de contacto**, la lupa casi tocando su nariz, y ningún brazo cruzado.
   - Guiño a Wolverine sin disfrazarla: **la sombra de ella en la pared o en la niebla** proyecta el peinado de puntas y la pose de cartel del mutante (la sombra en lugar de garras).
3. **Un triángulo con las caras en el tercio alto del recorte de la tapa.**
   - Las caras van en y 420–620 de la escena, para que sobrevivan al recorte `y 200–1000`. La cara de Mar es la más grande (r ≥ 80) y la de él mide un 80 % de la de ella. Los dos pies van en la misma línea de suelo, aunque él esté más atrás: profundidad por posición, no por escala.
   - **Miradas:** ella a él a través del lente; él de reojo al lector, cómplice.
   - Los girasoles testigos (el guiño a Christie) hacen de base del triángulo y giran sus caras hacia ella como un jurado.
   - **Ningún brazo recto ni simétrico:** cada brazo de la portada tiene codo visible y sigue el estándar de §2.

---

## 5. Archivos de esta auditoría

- `arte/v3/EDITORIAL_ARTE.md`: este documento.
- `arte/v3/brazo_kit.js`: el builder propuesto (`KIT_ARM.arm`, `hand`, `cap` y 10 símbolos `k-arm-*`). Para fusionarlo con `kit.js`, se renombra `window.KIT_ARM` a `KIT.arm` / `KIT.hand` y se añaden sus `defs` e `ids`.
- `arte/v3/brazo_estandar.html`: el banco de pruebas. Acepta `?vb=x,y,w,h` para ampliar.
- `_capturas/v3_arte/`: `brazo_estandar.png`, `brazo_contacto_panel.png`, `kit_sentados.png` (verificación K4), `kit_abeja_pareja.png`, `kit_cuerpos.png` y 21 ampliaciones `z<vista>_<escena>_<detalle>.png` de las escenas actuales.
