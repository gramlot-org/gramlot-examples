# Gráfico de caja

Comparar la distribución de puntuaciones de cinco equipos.

## Pruébalo

Editar una estadística en la cuadrícula. El cuadro de ese equipo cambia.

Hacer que una fila disminuya, por ejemplo un Q1 por encima de la mediana: el gráfico muestra un error que nombra al equipo.

Vaciar una celda: el equipo desaparece del gráfico.

## Leer las declaraciones

- Cada fila es un cuadro. `captionField='group'` es la categoría en el eje horizontal.
- `chartBoxplot` toma un atributo por estadística: `min`, `q1`, `median`, `q3` y `max`. Aquí nombran las columnas `minimum`, `q1`, `median`, `q3` y `maximum`. Los cinco son obligatorios.
- El gráfico no calcula estadísticas. No se aceptan datos sin procesar: el anfitrión proporciona los cinco valores por cuadro.
- La cuadrícula y el gráfico leen el mismo `.rows` Bag, por lo que una edición llega a ambos.
- Solo el motor ECharts dibuja un gráfico de caja.

## Lo que esto enseña

Un gráfico de caja se dibuja a partir de valores de resumen. Calcularlos a partir de muestras sin procesar corresponde aguas arriba del gráfico.
