# Puntos de dispersión

Compara observaciones numéricas sin agrupar ni ajustar un modelo.

## Pruébalo

Abre **Chart** en la barra de herramientas de la cuadrícula. Abre **Chart settings** para elegir motores, tipos y medidas compatibles. Busca en la cuadrícula mientras el gráfico flotante permanece abierto: el gráfico sigue las filas filtradas. Borra la búsqueda para restaurarlas. Cierra y reabre el gráfico: tu configuración se conserva.

## Lee las declaraciones

- `datapath="report"` da a este marco su propio ámbito de estado. Su configuración de gráfico es `report._chart`.
- `storepath=".rows"` lee las filas en ese ámbito. `rowMode="values"` dice que cada fila es un Bag de valores de campo.
- `searchOn=True` y `chart='scatter'` crean los controles de barra de herramientas compartida. El ejemplo no construye un campo de búsqueda ni un botón de gráfico.
- `chart_engine` y `chart_captionField` inicializan el motor y la categoría. Las ediciones posteriores se mantienen en `._chart`; no es un objeto de aplicación separado.
- `frame.grid.struct()` y sus columnas describen cómo los mismos datos aparecen en la cuadrícula. Las declaraciones numéricas `dtype` proporcionan visualización y búsqueda tipificadas en la cuadrícula.
- El TYTX adyacente contiene el conjunto de datos pequeño y la selección de medida inicial. No se necesita base de datos ni RPC personalizado.

## Lo que esto enseña

Cada fila es un par observado. X es numérico; la medida seleccionada es Y. Los puntos muestran asociación, no un modelo ajustado ni una relación causal inferida.
