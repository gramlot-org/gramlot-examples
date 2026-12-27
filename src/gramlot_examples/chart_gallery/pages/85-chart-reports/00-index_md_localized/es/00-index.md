# Gráficos · Reportes en vivo

> **Qué aprenderás** — Utiliza los reportes de servidor existentes con el configurador de gráficos compartido. Tanto la configuración como las filas mostradas residen en Data: los cambios llegan a los gráficos a través de binding ordinarios.

## Comienza aquí

- **Ventas australianas:** totales de base de datos anuales, una cuadrícula y dos gráficos observando su vista filtrada. Compara ingresos, clientes distintos, ingresos por cliente y cambio anual.
- **Ventas a lo largo del tiempo:** instantáneas diarias o mensuales preparadas por el servidor con ejes de reproducción estables. La navegación temporal selecciona instantáneas; no agrega registros de negocio en el renderizador.
- **Estados y suburbios:** haz clic en un estado, inspecciona los límites de suburbios de ABS, luego regresa a Australia. El año, la medida y la búsqueda de cuadrícula permanecen seleccionados.
- **Filas de atributos / Filas de valores:** el mismo contrato de reporte con ambas representaciones de fila Bag, incluyendo resultados vacíos y solicitudes fallidas.

## Motores y reactividad

ECharts proporciona vistas 2D, 3D y geográficas; Plotly proporciona vistas 2D, 3D numérico y geográficas; Vega admite barras, líneas y gráficos circulares implementados; uPlot maneja señales de líneas numéricas/temporales. Los motores se cargan cuando se usan. El configurador ofrece combinaciones admitidas. 3D requiere WebGL.

Un gráfico lee el Bag de filas y su Bag de configuración. Cambiar cualquiera de ellos actualiza la vista. Filtrar la cuadrícula cambia la vista compartida sin eliminar filas de origen. Los gráficos independientes mantienen configuración independiente sobre ese mismo almacén.

## Requisitos previos del servidor

Las páginas de ventas utilizan el proveedor existente de PostgreSQL/Asqueel de solo lectura, geometría de estado australiana y archivos de localidades ABS SAL 2021. Estos son los reportes de base de datos originales, no accesorios de reemplazo. Los dos accesorios de fila nombrados explícitamente son ejemplos de calificación determinista. No se incluye ninguna aplicación de facturación.

Lo común **Gráficos** la sección introduce los componentes con lecciones más pequeñas. Estos reportes en vivo extienden esa sección con los casos originales de extremo a extremo. Separa Example, Explanation y Code para inspeccionarlos lado a lado.
