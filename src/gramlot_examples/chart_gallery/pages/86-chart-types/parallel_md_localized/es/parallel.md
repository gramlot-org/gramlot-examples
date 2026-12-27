# Coordenadas paralelas

Compara autos en cinco ejes numéricos.

## Pruébalo

Edita un valor en la cuadrícula. La línea de ese auto se dobla en el eje de esa columna. Arrastra a lo largo de un eje en el gráfico para seleccionar las líneas que pasan por ese rango.

Vacía una celda: la línea no tiene punto en ese eje, nunca un cero.

## Lee las declaraciones

- Cada fila es una polilínea. `captionField='car'` es su nombre en la información sobre herramientas.
- Cada medida en `measures` es un eje vertical, nombrado por su título en `seriesOptions`.
- `seriesOptions` puede llevar `min` y `max` para una medida; de lo contrario, el eje sigue los datos.
- El gráfico y la cuadrícula leen el mismo `.rows` Bag.
- Solo el motor ECharts dibuja coordenadas paralelas.

## Lo que esto enseña

Los ejes con diferentes unidades están lado a lado porque cada uno tiene su propia escala. El gráfico muestra cómo se comparan las filas, no cuán grande es un total.
