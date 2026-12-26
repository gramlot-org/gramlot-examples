# Líneas y áreas

Compare muestras numéricas suministradas como líneas o áreas; pruebe uPlot para líneas.

## Pruébelo

Abra **Gráfico** en la barra de herramientas de la cuadrícula. Abra **Configuración del gráfico** para elegir motores, tipos y medidas compatibles. Busque en la cuadrícula mientras el gráfico flotante permanece abierto: el gráfico sigue las filas filtradas. Borre la búsqueda para restaurarlas. Cierre y reabre el gráfico: su configuración se retiene.

## Lea las declaraciones

- `datapath="report"` proporciona a este marco su propio ámbito de estado. Su configuración de gráfico es `report._chart`.
- `storepath=".rows"` lee las filas en ese ámbito. `rowMode="values"` dice que cada fila es una Bag de valores de campo.
- `searchOn=True` y `chart='line'` crean los controles de barra de herramientas compartidos. El ejemplo no construye un campo de búsqueda ni un botón de gráfico.
- `chart_engine` y `chart_captionField` inicializan el motor y la categoría. Las ediciones posteriores se mantienen en `._chart`, no en un objeto de aplicación separado.
- `frame.grid.struct()` y sus columnas describen cómo aparecen los mismos datos en la cuadrícula. Las declaraciones numéricas `dtype` proporcionan visualización de cuadrícula tipificada y búsqueda.
- El TYTX adyacente contiene el pequeño conjunto de datos y la selección de medida inicial. No se necesita base de datos ni RPC personalizado.

## Lo que esto enseña

Use posiciones de muestra numéricas en X. Compare línea y área en ECharts o Plotly; uPlot acepta solo líneas. Una línea conecta muestras suministradas: el gráfico no inventa mediciones faltantes.
