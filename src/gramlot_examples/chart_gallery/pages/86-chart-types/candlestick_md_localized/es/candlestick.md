# Velas japonesas

Siga una acción durante veinte días de cotización.

## Pruébelo

Edite un precio en la cuadrícula. La vela de ese día se mueve.

Vacíe una celda: el día desaparece del gráfico. Un precio vacío no es un precio, nunca se dibuja como cero.

## Lea las declaraciones

- Cada fila es una vela. `captionField='day'` es la categoría en el eje horizontal, en el orden de las filas.
- `chartCandlestick` toma un atributo por medida: `open`, `high`, `low` y `close`. Los cuatro son obligatorios: el Constructor rechaza el elemento sin uno.
- `upColor` y `downColor` en `seriesOptions` del primer conjunto de medidas establecen los colores de las velas. Sin ellos, ECharts utiliza los suyos.
- La cuadrícula y el gráfico leen el mismo `.rows` Bag, por lo que una edición llega a ambos.
- Solo el motor ECharts dibuja una vela.

## Lo que esto enseña

Cada atributo nombra la columna de una medida. El tipo de gráfico no mira los nombres de las columnas.
