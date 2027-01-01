# Guía de trabajo

## 1. Antes de programar

1. Rellena `documentos/1-cuestionario-cliente.md` con el cliente.
2. Envíale la propuesta (`documentos/2-propuesta.md`) y espera su sí por escrito.
3. Pide fotos propias. Diez fotos buenas del local hacen más que cualquier animación.

## 2. Montar la web

```bash
npm run nuevo -- "Nombre del negocio" --base quisquilla
cd clientes/nombre-del-negocio
npm run dev
```

Sin `--base` parte de la plantilla base. Las demás están en [PLANTILLAS.md](PLANTILLAS.md). Dentro de la carpeta tienes `QUE-CAMBIAR.md`, con la lista exacta de esa plantilla.

Edita en este orden:

| Archivo | Qué cambia |
|---|---|
| `src/negocio.js` | Nombre, teléfono, dirección, horario, formulario y datos legales |
| `src/contenido.js` (base) o `src/textos.js` y el archivo de datos (sectores) | Textos, productos y precios |
| `src/styles/tema.css` | Colores, letra y espacios. Las primeras 15 líneas cambian casi todo |
| `src/img/` | Fotos. Astro las convierte a WebP en varios tamaños |
| `public/icono.svg` | Icono de la pestaña |

Para añadir fotos a la galería, en `src/contenido.js`:

```js
import barra from './img/barra.jpg';
// …
galeria: { titulo: 'El local', fotos: [{ src: barra, alt: 'Barra de zinc con seis taburetes' }] },
```

Después crea la imagen que sale al compartir el enlace: `npm run og`.

## 3. Hacer que no parezca una plantilla

La plantilla resuelve lo que no se ve. Lo que se recuerda tienes que ponerlo tú. Las demos siguen siempre la misma receta:

1. Busca un objeto del oficio: un mantel, un peine, un maniquí.
2. Haz que ese objeto **haga** lo que el cliente necesita: pedir, reservar, explicar.
3. Saca de él los colores y la letra.
4. Deja el resto en calma.

## 4. Formulario

En `negocio.js`, `formulario.destino`:

- `'whatsapp'`: abre WhatsApp con el mensaje escrito. Gratis y sin cuentas. Es lo más práctico para la mayoría.
- `'servicio'`: llega por correo. Crea un formulario en Formspree, Getform o similar, pega su dirección en `url` y su nombre en `proveedor`. Envía uno de prueba antes de entregar.
- `'demo'`: no envía nada.

Si preguntas por molestias, alergias o lesiones, pon `salud: true`. Son datos de salud y necesitan permiso expreso.

## Vender desde la web

La plantilla trae una tienda. Está en `src/contenido.js`, en `tienda`:

```js
import flexo from './img/flexo.jpg';
// …
productos: [
  { id: 'flexo', nombre: 'Flexo de brazo', detalle: 'Cable nuevo', precio: 48, foto: flexo, alt: 'Flexo negro', opciones: { nombre: 'Color', valores: ['Negro', 'Verde'] }, quedan: 3 },
],
entrega: { recogida: 'Recoger en el taller', envio: { texto: 'Envío a domicilio', precio: 7.5, gratisDesde: 120 } },
minimo: 0,
pago: [{ texto: 'Tarjeta al recoger', solo: 'recogida' }, 'Bizum'],
```

- El precio es un número con punto: `12.5`. `quedan: 0` lo marca como agotado.
- El pedido llega por donde diga `formulario.destino`: WhatsApp o correo.
- La cesta se guarda un día en el navegador del visitante. No usa cookies.
- `quedan` no se descuenta solo. Cámbialo y vuelve a publicar cuando vendas.
- Si el negocio no vende, borra `tienda` y la sección desaparece.
- Vender a distancia en España obliga a informar de precios con IVA, envío, devoluciones y desistimiento. Que el cliente lo confirme con su asesoría antes de publicar.

**Cobrar con tarjeta en la web** necesita una pasarela (Stripe, Redsys…) y un servidor pequeño que calcule el total. El kit no lo trae. Para empezar, puedes confirmar por WhatsApp y cobrar por Bizum o al recoger.

## 5. Revisar

```bash
npm run build
npm run revisar
```

`revisar` avisa de datos de ejemplo, textos legales sin rellenar, enlaces rotos, imágenes sin descripción y fotos pesadas. Si dice **Impide publicar**, no publiques. Con `estado: 'real'`, lo que antes era un aviso pasa a ser un error.

Mírala también en un móvil de verdad y pasa [PageSpeed Insights](https://pagespeed.web.dev) cuando esté publicada.

## 6. Publicar

Cada cliente, su propio repositorio **privado** y su propio alojamiento.

**Netlify, Vercel o Cloudflare Pages.** Conecta el repositorio. Comando: `npm run build`. Carpeta: `dist`. Después añade el dominio del cliente desde su panel. Revisa antes si su plan gratuito permite uso comercial.

**GitHub Pages.** La plantilla trae el flujo en `.github/workflows/pages.yml`. Actívalo en Settings → Pages → Source: GitHub Actions. Con plan gratuito, el repositorio tiene que ser público.

El dominio debe estar **a nombre del cliente**, con su correo y pagado por él.

## 7. Entregar

Sigue `documentos/3-lista-de-entrega.md`.

## Mejoras en la plantilla

Lo común vive en `plantilla/src/nucleo`. Si arreglas algo ahí:

```bash
npm run nucleo                 # lo lleva a las demos
npm run nucleo -- bar-manolo   # lo lleva a un cliente
```

Sustituye los archivos del núcleo en ese proyecto, así que no los personalices dentro de un cliente.

## Si algo falla

| Qué ves | Qué hacer |
|---|---|
| `command not found: npm` | Instala Node.js y abre otra terminal |
| `Cannot find package` | `npm install` en la carpeta raíz |
| La página sale en blanco | Lee la terminal: casi siempre es una coma o una comilla en `negocio.js` o `contenido.js` |
| Publicada sin estilos | La dirección de `url` en `negocio.js` no coincide con la real. Incluye la subcarpeta si la hay |
| El cliente ve la versión antigua | Caché del navegador. Recarga o espera unos minutos |
| No se mueve nada | Mira si tu sistema tiene activado "reducir movimiento". En ese caso es correcto |
| `npm audit` avisa de `svgo` o `css-select` | Son herramientas de compilación de Astro y no llegan a la web. No uses `--force`: instala un Astro antiguo. Actualiza con `npm update` |

## Lo que no hace este kit

- No cobra con tarjeta, no descuenta existencias y no tiene panel para que el cliente edite.
- Las horas libres de Púa son de ejemplo. Para reservas reales hay que conectar `src/agenda.js` con el programa de citas del negocio.
- Los textos legales son un punto de partida, no asesoría. Que los revise un profesional, sobre todo en salud.
- Los textos médicos de Bisagra son de muestra. Los tiene que validar el fisioterapeuta.
- Los alérgenos y los precios de Greña, Remolino y Pepita son de muestra. En un negocio real los da el cliente por escrito, producto a producto.
- Las fotos de Greña y Remolino están hechas con IA. Sirven para la demo: la web de un cliente lleva fotos de lo que vende de verdad.
