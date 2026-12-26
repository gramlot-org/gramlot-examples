# Territorios

Haz coincidir filas con un pequeño mapa GeoJSON ficticio y cambia los valores mostrados.

## Pruébalo

Abre **Gráfico** en la barra de herramientas de la cuadrícula. Abre **Configuración de gráfico** para elegir motores, tipos y medidas compatibles. Busca en la cuadrícula mientras el gráfico flotante permanece abierto: el gráfico sigue las filas filtradas. Borra la búsqueda para restaurarlas. Cierra y reabre el gráfico: tu configuración se retiene.

## Lee las declaraciones

- `datapath="report"` da a este marco su propio ámbito de estado. Su configuración de gráfico es `report._chart`.
- `storepath=".rows"` lee las filas en ese ámbito. `rowMode="values"` dice que cada fila es una Bag de valores de campo.
- `searchOn=True` y `chart='map'` crean los controles de barra de herramientas compartida. El ejemplo no construye un campo de búsqueda ni botón de gráfico.
- `chart_engine` y `chart_captionField` inicializan el motor y la categoría. Los edits posteriores se mantienen en `._chart`, no en un objeto de aplicación separado.
- `frame.grid.struct()` y sus columnas describen cómo los mismos datos aparecen en la cuadrícula. Las declaraciones numéricas `dtype` proporcionan búsqueda y visualización de cuadrícula tipificadas.
- El TYTX adyacente contiene el conjunto de datos pequeño y la selección de medida inicial. No se necesita base de datos ni RPC personalizado.

## Lo que esto enseña

Este es un mapa ficticio de tres territorios. El texto JSON vive en Data; `dataFormula` lo analiza en el campo de configuración GeoJSON existente. Cada región de fila debe coincidir con una `properties.name`. `chart_mapValueField` elige la medida. Prueba mapas 2D en ECharts o Plotly; ECharts también ofrece 3D geográfico. No se requiere servicio de límites ni descarga de red.
