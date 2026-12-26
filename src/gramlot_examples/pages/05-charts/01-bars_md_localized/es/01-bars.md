# Gráficos y datos en vivo

Cambia los ingresos de North, abre Chart y observa los mismos Data en la cuadrícula y el gráfico.

## Pruébalo

Abre **Chart** en la barra de herramientas de la cuadrícula. Abre **Configuración de Chart** para elegir motores, tipos y medidas compatibles. Busca en la cuadrícula mientras el gráfico flotante permanece abierto: el gráfico sigue las filas filtradas. Borra la búsqueda para restaurarlas. Cierra y reabre el gráfico: tu configuración se retiene.

## Lee las declaraciones

- `datapath="report"` da a este frame su propio alcance de estado. Su configuración de gráfico es `report._chart`.
- `storepath=".rows"` lee las filas en ese alcance. `rowMode="values"` dice que cada fila es un Bag de valores de campo.
- `searchOn=True` y `chart='bar'` crean los controles de barra de herramientas compartida. El ejemplo no construye un campo de búsqueda ni un botón de gráfico.
- `chart_engine` y `chart_captionField` inicializan el motor y la categoría. Las ediciones posteriores se mantienen en `._chart`; no es un objeto de aplicación separado.
- `frame.grid.struct()` y sus columnas describen cómo aparecen los mismos datos en la cuadrícula. Las declaraciones `dtype` proporcionan búsqueda y visualización de cuadrícula tipificadas.
- El TYTX adyacente contiene el pequeño conjunto de datos y la selección de medida inicial. No se necesita base de datos ni RPC personalizado.

## Observa la reactividad

Cambia **ingresos de North** antes o después de abrir Chart. La entrada escribe directamente en `report.rows.north.revenue`; el gráfico se actualiza sin una llamada de redibujado. Usa Inspector para cambiar el mismo valor de Data o `report._chart.chartType`: ambas rutas usan las mismas suscripciones.

## Lo que esto enseña

Los gráficos comparan valores de categoría preparados. Cambia las medidas seleccionadas o elige gráficos horizontales/apilados en la configuración compartida. Vega admite gráficos básicos; las opciones no admitidas no se proponen.
