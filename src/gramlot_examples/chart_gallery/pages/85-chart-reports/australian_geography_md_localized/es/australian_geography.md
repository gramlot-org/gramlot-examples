# Estados y suburbios

> **Lo que aprenderás** — Haz clic en un estado australiano para inspeccionar sus suburbios sin perder el año, la medida o la búsqueda.

Haz clic en un estado del mapa para cargar sus límites de suburbios ABS y filas de ventas. Usa Australia para volver. Cambia el año o la medida y busca en la cuadrícula: estas opciones se mantienen en su lugar en toda la exploración.

`selectedTerritory` impulsa el RPC existente. El proveedor une localidades de clientes a los límites de SAL 2021 de ABS. Los lugares sin coincidencia permanecen visibles en la tabla y los totales; no se asignan a un suburbio diferente. Las áreas grises no tienen ventas coincidentes. Los contadores muestran límites, áreas de ventas coincidentes y localidades sin coincidencia.

La geometría devuelta actualiza la configuración Bag. Tanto la cuadrícula como el gráfico continúan observando las filas de resultados. La configuración del gráfico incluye mapas 2D y barras 3D de ECharts en un mapa con línea base configurable. Los límites son aproximaciones estadísticas, no límites legales.
