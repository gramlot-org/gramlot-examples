# Gráficos

> **Qué aprenderás** — Conecta un almacén de datos a cuadrículas y gráficos, cambia la configuración mediante vinculaciones, compara motores y anima señales e instantáneas.

Un gráfico tiene **dos entradas en el almacén de datos**: las filas a mostrar y la configuración que describe cómo mostrarlas. Ambas son Bags. Cambiar cualquiera de las entradas actualiza el gráfico mediante las vinculaciones reactivas de Gramlot: edita un valor, cambia una medida o eje, filtra la cuadrícula o reemplaza filas recibidas de un servidor. Las acciones de la aplicación no necesitan llamar a un método de redibujado.

`frameGrid` usa `storepath` para las filas y su propio `datapath` para el estado de la interfaz. `chart=True` añade el icono del gráfico a su barra de herramientas existente. `chart="bar"` también elige el tipo inicial. `chart_*` proporciona la configuración inicial; la configuración activa se encuentra en `._chart` debajo de la ruta de datos del marco. La configuración existente se conserva cuando se cierra y se reabre la ventana. Cada frameGrid necesita una ruta de datos distinta, incluso cuando varios marcos comparten el mismo almacén de filas.

`searchOn=True` añade búsqueda a la misma barra de herramientas. El gráfico sigue la vista filtrada de esa cuadrícula. La búsqueda no elimina filas de la Bag original. Abre el Inspector para comparar filas, `._chart` y Source mientras pruebas los ejemplos.

## Elige una ruta

- **Barras y tendencias:** un almacén de datos detrás de una cuadrícula y un gráfico, incluyendo ventas australianas.
- **Tiempo:** avanza a través de instantáneas de ventas mensuales preparadas.

## Galería de gráficos

Los gráficos de pastel y rosquilla, puntos de dispersión, barras y superficies 3D, mapas y los tipos de gráficos (calibres, embudo, radar, coordenadas paralelas, mapa de calor, sankey, velas, diagrama de caja, árbol solar y sunburst) están en la
[galería de gráficos](/chart_gallery/). La galería de gráficos se vincula de nuevo a esta galería.

## Motores

| Motor | Uso implementado en Gramlot | Pruébalo aquí |
| --- | --- | --- |
| ECharts | Gráficos 2D, vistas 3D cartesianas y geográficas; 3D carga ECharts GL | Barras y tendencias; acciones, barras 3D y mapas en la galería de gráficos |
| Plotly | Gráficos 2D nativos, dispersión/línea/superficie 3D y mapas 2D | Comparaciones de motores; 3D numérico en la galería de gráficos |
| Vega | Gráficos de barras, líneas y pastel | Cambia el motor en un gráfico simple |
| uPlot | Líneas con un campo X numérico o de fecha | Tendencias con posiciones de muestra numéricas |

Se trata de capacidades de adaptador implementadas, no de todas las funciones que ofrecen las bibliotecas externas. Los motores se cargan cuando se usan. La configuración compartida muestra opciones compatibles; la configuración externa no admitida se informa en lugar de convertirse silenciosamente. 3D requiere soporte WebGL del navegador.

## Lee el código

Python y JavaScript declaran la misma interfaz. Las filas de muestra iniciales y la configuración opcional están en el archivo adyacente `_data.tytx` archivo, por lo que los datos generados no oscurecen la lección. Abre **Explicación** para el rol de cada declaración. Las mediciones se preparan en sentido ascendente: el renderizador no calcula totales empresariales ni agrupa registros por ti. Todos estos ejemplos funcionan sin una base de datos.


## Continúa con los informes en vivo originales

La galería de servidor configurada también expone **Gráficos · Informes en vivo**: Ventas australianas, instantáneas diarias/mensuales, desglose de estado a suburbio, la transmisión de seno rodante y ambas representaciones de filas de Bag. Estos utilizan los proveedores y ejemplos originales; los requisitos de base de datos y geografía se documentan en esa sección.
