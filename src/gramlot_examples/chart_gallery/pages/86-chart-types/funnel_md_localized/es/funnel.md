# Embudo

Mostrar las etapas de una canalización de ventas como un embudo.

## Pruébalo

Edita un número en la columna **Acuerdos** : haz doble clic en la celda, escribe, presiona Intro. El embudo se redibuja con el nuevo ancho. Vacía una celda: esa etapa desaparece del embudo; nunca se dibuja como cero. Escribe `0` para dibujar un cero.

Las etapas mantienen el orden de las filas. El gráfico no las ordena.

## Lee las declaraciones

- `frameGrid(storepath='.rows', rowMode='values')` y `chartFunnel(storepath='.rows', rowMode='values')` lee el mismo Data Bag. Una edición de celda escribe ese Bag y ambos se redibujan.
- `chartFunnel` toma `captionField` como el nombre de la etapa y una medida: `measure='deals'` la nombra.
- `seriesOptions='^.options'` contiene el título de la medida (`Deals`) mostrado en la información sobre herramientas.
- Un valor negativo es un error mostrado en el área del gráfico.
- Solo el motor ECharts dibuja un embudo.

## Lo que esto enseña

Un tipo de gráfico cambia cómo se dibujan las mismas filas. Los datos, la cuadrícula y los enlaces permanecen igual.
