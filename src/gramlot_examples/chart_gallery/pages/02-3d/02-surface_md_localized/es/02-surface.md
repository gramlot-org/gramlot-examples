# Puntos y superficies

Compare una retícula numérica como una superficie, puntos 3D o líneas 3D.

## Pruébelo

Abra **Chart** en la barra de herramientas de la cuadrícula. Abra **Configuración de gráfico** para elegir motores, tipos y medidas compatibles. Busque en la cuadrícula mientras el gráfico flotante permanece abierto: el gráfico sigue las filas filtradas. Borre la búsqueda para restaurarlas. Cierre y reabre el gráfico: su configuración se retiene.

## Lea las declaraciones

- `datapath="report"` da a este marco su propio ámbito de estado. Su configuración de gráfico es `report._chart`.
- `storepath=".rows"` lee las filas en ese ámbito. `rowMode="values"` dice que cada fila es una Bag de valores de campo.
- `searchOn=True` y `chart='surface'` crean los controles compartidos de la barra de herramientas. El ejemplo no construye un campo de búsqueda ni un botón de gráfico.
- `chart_engine` y `chart_captionField` inicializan el motor y la categoría. Las ediciones posteriores se mantienen en `._chart`, no en un objeto de aplicación separado.
- `frame.grid.struct()` y sus columnas describen cómo los mismos datos aparecen en la cuadrícula. Las declaraciones numéricas `dtype` proporcionan visualización y búsqueda de cuadrícula tipificadas.
- El TYTX adyacente contiene el conjunto de datos pequeño y la selección de medida inicial. No se necesita base de datos ni RPC personalizado.

## Lo que esto enseña

X e Y son coordenadas numéricas en una retícula pequeña completa; Height es el valor Z suministrado. Compare Surface, Scatter 3D y Line 3D con Plotly o ECharts. Surface muestra las muestras proporcionadas, no una agregación empresarial.
