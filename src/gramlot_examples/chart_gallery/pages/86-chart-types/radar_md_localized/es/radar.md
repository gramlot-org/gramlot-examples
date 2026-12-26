# Radar

Compara productos en cinco criterios.

## Pruébalo

Edita una puntuación en la cuadrícula. El polígono de ese producto se mueve en el eje de ese criterio.

Cada eje termina en la puntuación más alta de su columna. **Velocidad** es diferente: su máximo se fija en 10 en las opciones de serie, por lo que reducir cada puntuación de velocidad no lo reescala.

Vacía una celda: el producto pierde su polígono. Un polígono necesita un valor en cada eje, y un vértice vacío se situaría en el centro como un cero.

## Lee las declaraciones

- Cada fila es un polígono. `captionField='product'` lo nombra en la leyenda y la información sobre herramientas.
- Cada medida es un eje. `measures` enumera los criterios; el título en `seriesOptions` es el nombre del eje.
- `seriesOptions` puede llevar `min` y `max` para una medida. Sin ellos, el eje sigue los datos.
- La cuadrícula y el gráfico leen el mismo `.rows` Bag, por lo que una edición llega a ambos.
- Solo el motor ECharts dibuja un radar.

## Lo que esto enseña

Las columnas de medidas deciden la forma del gráfico. Agregar una columna numérica a `measures` añade un eje.
