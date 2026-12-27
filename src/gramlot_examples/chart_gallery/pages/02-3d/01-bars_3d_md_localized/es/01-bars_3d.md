# Barras 3D

Compare ingresos por región y trimestre usando dos dimensiones categóricas.

## Pruébalo

Abrir **Gráfico** en la barra de herramientas de la cuadrícula. Abrir **Configuración del gráfico** para elegir motores, tipos y medidas compatibles. Buscar en la cuadrícula mientras el gráfico flotante permanece abierto: el gráfico sigue las filas filtradas. Borrar la búsqueda para restaurarlas. Cerrar y reabrir el gráfico: se retiene la configuración.

## Leer las declaraciones

- `datapath="report"` da a este marco su propio ámbito de estado. La configuración del gráfico es `report._chart`.
- `storepath=".rows"` lee las filas en ese ámbito. `rowMode="values"` dice que cada fila es una Bag de valores de campo.
- `searchOn=True` y `chart='bar3D'` crean los controles de barra de herramientas compartida. El ejemplo no construye un campo de búsqueda ni un botón de gráfico.
- `chart_engine` y `chart_captionField` inicializan el motor y la categoría. Las ediciones posteriores se mantienen en `._chart`, no en un objeto de aplicación separado.
- `frame.grid.struct()` y sus columnas describen cómo los mismos datos aparecen en la cuadrícula. Las declaraciones numéricas `dtype` proporcionan búsqueda y visualización de cuadrícula tipada.
- El TYTX adyacente contiene el pequeño conjunto de datos y la selección de medida inicial. No se necesita base de datos ni RPC personalizado.

## Lo que esto enseña

Región y Trimestre son dos dimensiones categóricas; Ingresos es la altura. `chart_secondCaptionField` proporciona la segunda dimensión. Este tipo se implementa con ECharts GL; las barras de malla personalizadas de Plotly están fuera del ámbito compatible.
