# Kit de webs para clientes

Todo lo necesario para hacer webs de negocios pequeños: una plantilla, seis demos para enseñar y los documentos para tratar con el cliente.

| Carpeta | Qué es |
|---|---|
| `plantilla/` | La base, con tienda, cesta y pedidos. Se copia para cada cliente, no se edita para uno solo |
| `demos/quisquilla` | Taberna. El camarero apunta la comanda en el mantel y se reserva con ella |
| `demos/pua` | Barbería. La agenda es un peine y cada púa es una hora |
| `demos/bisagra` | Fisioterapia. Maniquí 3D para señalar dónde molesta |
| `demos/grena` | Panadería. Encargas el pan según a qué hora sale del horno |
| `demos/remolino` | Cafetería. Pones la leche, remueves la taza y pides para recoger |
| `demos/pepita` | Pastelería. Llenas una caja de cookies, escribes la tapa y la encargas |
| `clientes/` | Aquí aparece cada web nueva |
| `documentos/` | Cuestionario, propuesta y lista de entrega |

## Empezar

Necesitas [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install
npm run plantilla      # o: npm run quisquilla, npm run pua, npm run bisagra, npm run grena…
```

Se abre en `http://localhost:4321`. Para parar, `Ctrl + C`.

## Crear la web de un cliente

```bash
npm run nuevo -- "Bar Manolo"
```

Crea `clientes/bar-manolo`. El proceso completo está en [GUIA.md](GUIA.md).

## Ver las demos publicadas

`npm run demos` las compila juntas en `publico/`, con una portada que las enlaza. Con el repositorio en GitHub, el flujo **Publicar demos** hace lo mismo y las sube a GitHub Pages.

Los negocios de las demos no existen. Llevan un aviso visible y están fuera de Google. No quites ninguna de las dos cosas mientras sean conceptos.
