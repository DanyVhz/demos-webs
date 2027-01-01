# Qué plantilla usar

Siete puntos de partida. Las seis con nombre son también demos publicadas, así que el cliente puede probarlas antes de decidir.

```bash
npm run nuevo                                     # enseña la lista
npm run nuevo -- "Bar Manolo" --base quisquilla   # crea clientes/bar-manolo
```

| `--base` | Resuelve | Encaja en | Demo |
|---|---|---|---|
| `base` | Cualquier negocio: servicios, tienda, preguntas y contacto | taller, tienda pequeña, reformas, profesional autónomo |  |
| `quisquilla` | Carta con fotos, comanda y reserva de mesa | bar, restaurante, taberna, heladería, hamburguesería | [Ver](https://danyvhz.github.io/demos-webs/quisquilla/) |
| `pua` | Agenda de media en media hora para pedir cita | barbería, peluquería, uñas, estética, tatuaje, veterinario, peluquería canina | [Ver](https://danyvhz.github.io/demos-webs/pua/) |
| `bisagra` | Señalar una zona del cuerpo en un maniquí 3D y pedir cita | fisioterapia, osteopatía, masajes, podología, entrenador personal | [Ver](https://danyvhz.github.io/demos-webs/bisagra/) |
| `grena` | Encargo para el día siguiente según la hora a la que sale cada producto | panadería, obrador, pescadería, pollería, comida para llevar | [Ver](https://danyvhz.github.io/demos-webs/grena/) |
| `remolino` | Café a medida, pedido para recoger y venta de bolsas | cafetería, tostador, tetería, zumos | [Ver](https://danyvhz.github.io/demos-webs/remolino/) |
| `pepita` | Montar una caja de 4 o 6, con dedicatoria, y encargarla | cookies, bombones, donuts, cupcakes, jabones, velas | [Ver](https://danyvhz.github.io/demos-webs/pepita/) |

## Cómo elegir

Mira qué tiene que hacer quien entra, no el oficio. Una tetería que solo quiere enseñar la carta y dar mesa va mejor con `quisquilla` que con `remolino`. Si ninguna encaja, usa `base`: trae tienda, servicios y contacto.

## Qué se cambia en cada una

Siempre `src/negocio.js`, `public/icono.svg` y la imagen para compartir (`npm run og`). Además:

### Base
- `src/contenido.js`: textos, servicios y tienda
- `src/styles/tema.css`: color y letra

### Quisquilla
- `src/carta.js`: platos, precios, alérgenos, menú del día, horas de reserva y qué platos salen en la mesa de la portada
- `src/textos.js`: titular y textos
- `src/img/`: cada plato, foto desde arriba, recortada sin fondo, en `.webp` de 1000 px o más, con el nombre del `id`

### Púa
- `src/servicios.js`: servicios, precio y duración (1 tramo = 30 minutos). En `cogidas`, las horas ya dadas
- `src/textos.js`: titular, normas y textos. El peine y la palabra «púa» son de barbería: en otro oficio hay que cambiar el dibujo en `src/peine.js`
- `src/img/`: herramientas del oficio

### Bisagra
- `src/zonas.js`: zonas, qué se pregunta, pasos de la visita y tarifas
- `src/textos.js`: textos, dudas y señales de alarma. En salud, todo lo valida el profesional por escrito
- `src/Pagina.astro`: el dibujo del logotipo

### Greña
- `src/hornadas.js`: productos, precio, alérgenos, horas de salida y hora límite del encargo
- `src/textos.js`: textos y descripción de las fotos
- `src/img/`: cada producto en horizontal (1600 px o más). `hogaza.jpg` y `partida.jpg` son el antes y el después del tajo: mismo encuadre y misma luz

### Remolino
- `src/cafes.js`: cafés, leches, moliendas y precios
- `src/textos.js`: textos y descripción de las fotos
- `src/img/arriba.jpg` y `public/cafe.jpg`: la taza desde arriba y el círculo del café recortado de esa misma foto. Si cambia la taza, ajusta su sitio en `.taza .liquido` de `tema.css`

### Pepita
- `src/caja.js`: sabores, alérgenos, color de cada uno y precio de las cajas
- `src/textos.js`: titular y frase de la tapa
- `src/img/`: cada pieza desde arriba, sin fondo, cuadrada, en `.webp` de 640 px, con el nombre del `id`

## Qué no se hace solo

- **Las fotos.** Los platos de Quisquilla, los panes de Greña, las tazas de Remolino y las cookies de Pepita son de muestra. Un cliente necesita las suyas, con el encuadre que se indica arriba.
- **La agenda de Púa no está conectada.** Envía solicitudes y se confirman por teléfono. Las horas dadas se apuntan a mano en `cogidas`.
- **Los titulares.** «¿Qué os pongo?» o «Hoy ha subido bien» son de cada demo. Dos clientes de la misma ciudad no deberían compartirlos.
- **El color.** Cambia las primeras líneas de `src/styles/tema.css`. Comprueba después el contraste.

## Qué te protege

`npm run revisar` compara la web con su plantilla. Con `estado: 'real'` no deja publicar si quedan precios, textos o fotos de la demo, datos legales vacíos, el teléfono de ejemplo o enlaces rotos. Si una imagen de la plantilla vale tal cual, añádela a `permitidas` en `base.json`.

Cada cliente vive en `clientes/`, que no se sube a este repositorio. Es una web independiente: crea para ella un repositorio **privado**.
