# Gráfico circular y anular

Muestra cuatro totales regionales preparados como partes de un conjunto.

## Pruébalo

Abre **Gráfico** en la barra de herramientas de la cuadrícula. Abre **Configuración del gráfico** para elegir motores, tipos y medidas compatibles. Busca en la cuadrícula mientras el gráfico flotante permanece abierto: el gráfico sigue las filas filtradas. Borra la búsqueda para restaurarlas. Cierra y reabre el gráfico: tu configuración se conserva.

## Lee las declaraciones

- `datapath="report"` otorga a este marco su propio ámbito de estado. Su configuración de gráfico es `report._chart`.
- `storepath=".rows"` lee las filas en ese ámbito. `rowMode="values"` dice que cada fila es una Bag de valores de campo.
- `searchOn=True` y `chart='pie'` crean los controles de barra de herramientas compartida. El ejemplo no construye un campo de búsqueda ni un botón de gráfico.
- `chart_engine` y `chart_captionField` inicializan el motor y la categoría. Las ediciones posteriores se mantienen en `._chart`; no es un objeto de aplicación separado.
- `frame.grid.struct()` y sus columnas describen cómo los mismos datos aparecen en la cuadrícula. Las declaraciones numéricas `dtype` proporcionan visualización de cuadrícula tipificada y búsqueda.
- El TYTX adyacente contiene el conjunto de datos pequeño y la selección de medida inicial. No se necesita base de datos ni RPC personalizado.

## Lo que esto enseña

Cada fila es una parte preparada de un total. Compara Gráfico circular y Anular usando ECharts o Plotly; Vega ofrece Gráfico circular. El filtrado cambia qué partes se muestran, no las filas originales.
