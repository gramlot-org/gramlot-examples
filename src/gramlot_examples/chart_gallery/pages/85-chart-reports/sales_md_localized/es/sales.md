# Ventas australianas

> **Lo que aprenderás** — Comparar ventas anuales en vivo en una cuadrícula, mapa y gráfico de barras.

El anfitrión proporciona `SalesCharts` y la geometría del estado australiano. `load_report` delega al proveedor existente; su consulta anual calcula totales y comparaciones en el servidor. Busca en la cuadrícula para filtrar ambos gráficos. Selecciona un año y luego Recarga. Un año vacío mantiene la configuración intacta; una comparación fallida conserva el último informe exitoso. El período cargado pertenece a los datos devueltos, no simplemente al selector.

`ChartReportPage` se comparte entre esta página y los dos ejemplos de representación de filas. Su implementación está en `gramlot_examples/base/chart_report.py`; esta reutilización es intencional.
