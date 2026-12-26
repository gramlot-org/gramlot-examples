# Mapa de calor

Mostrar la actividad por día de la semana y hora.

## Pruébalo

Editar un número en **Eventos**. La celda de ese día y hora cambia de color, y la escala de colores sigue el nuevo mínimo y máximo de los datos.

Vaciar una celda: ese cuadrado permanece en blanco, nunca coloreado como cero.

## Leer las declaraciones

- `captionField='day'` es la categoría X y `secondCaptionField='hour'` es la categoría Y. Ambas provienen de las filas.
- La única medida `events` es el color de la celda. La escala va desde el valor más pequeño hasta el más grande presente.
- El color de la escala proviene de la `color` de la medida en `seriesOptions`.
- Dos filas con el mismo día y hora constituyen un error que se muestra en el área del gráfico. Prepara una fila por cada par.
- Solo el motor ECharts dibuja un mapa de calor.

## Lo que esto enseña

La cuadrícula enumera una fila por celda; el gráfico las organiza en dos dimensiones. No se calcula ningún pivote.
