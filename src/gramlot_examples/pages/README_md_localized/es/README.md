# Ejemplos de Gramlot

Aprende el framework actual construyendo un concepto a la vez: Source, Data, HTML/SVG, componentes de entrada, Data binding, comportamiento y contenedores. El orden de las lecciones sigue los requisitos de aprendizaje, no la cronología de lanzamiento.

## Una ruta a través de las lecciones

| Tema | Comienza aquí |
| --- | --- |
| [HTML y SVG](00-html_svg/README.md) | Etiquetas HTML y SVG, declaradas a través de Source. |
| [Campos y widgets de entrada](01-inputs/README.md) | Campos más complejos, valores tipados y validación compartida. |
| [Data y bindings](02-binding/README.md) | Rutas, valores por defecto y valores reactivos. |
| [Lógica, acciones y eventos](03-controllers/README.md) | Fórmulas, lógica y eventos. |
| [RPC e intercambio de datos](04-rpc/README.md) | Llamadas al servidor, Source remoto y Data perezoso. |
| [Contenedores y disposición](05-containers/README.md) | Regiones, pestañas, ventanas y espacios de trabajo de bandeja. |
| [Menús y barras de herramientas](05-menus/README.md) | Una jerarquía de comandos, varias presentaciones. |
| [Grid](05-grid/README.md) | Ejemplos progresivos de Bag grid, desde columnas básicas a un FrameGrid completo. |
| [Editores de documentos y código](06-editors/README.md) | Contenido de documentos, edición y vistas previas. |
| [Herramientas](07-tools/README.md) | Inspecciona y compone Source; Python añade un IDE de ejemplo. |
| [Grouplets](09-grouplets/README.md) | Fragmentos remotos, instancias separadas y contenido anidado. |
| [Composición y reutilización](08-composition/README.md) | Reutiliza pequeños ayudantes bajo diferentes rutas de datos. |
| [Tiempo real](10-realtime/README.md) | Ejemplos de streaming y análisis de micrófono en Data y gráficos (una demostración, listada bajo demostraciones de tiempo real, servidor e IA). |

La navegación agrupa estos temas en su raíz: Fundamentos, Campos e entradas, Data, lógica y RPC, Contenedores y disposición, Iconos y barras de herramientas, Grid, Gráficos, Editores y herramientas, Composición, luego las demostraciones.

Cada lección indica qué observar y proporciona source completo en Python y JavaScript. Comienza con su pequeño ejemplo, cambia un valor, luego compara el resultado visible con Source y Data. El mismo concepto puede reaparecer en una composición más compleja.

## Ejecuta un ejemplo aquí

Lee la lección, luego usa su playground de Gramlot incrustado. Abrelo en una pestaña separada para un espacio de trabajo más amplio. El botón Inspector expone su Data y Source. La compilación de documentación exporta módulos reales de Page/Logic en JavaScript a través del exportador serverless estándar; no ejecuta un servidor web Python dentro de Read the Docs. Su source de Python muestra las declaraciones de autoría equivalentes.

Utiliza la galería local de Python para endpoints de Python, características del sistema de archivos y los ejemplos que requieren un host Python activo. Un Worker del navegador puede ejecutar sus propios controladores JavaScript exportados; no proporciona almacén secreto ni conexión de base de datos.

## Usar la galería

Elige una lección en el árbol de navegación. **Ejemplo** muestra la página en ejecución;
**Descripción** describe qué intentar. **Código** muestra el código fuente de autoría. Arrastra su etiqueta de pestaña fuera de la franja para leer el código fuente en una ventana flotante. En **Configuración → Apariencia → Estilo**, compara Estándar, Blueprint y Pillow. Cambiar el tema base preserva los datos que ingresaste.

Cerrar una región o cambiar de pestañas preserva los controles según el contrato del contenedor propietario. La semántica Guardar/Cancelar de la aplicación sigue siendo lógica de la aplicación.

## Busca un componente o extiende el framework

Consulta la [lista de verificación de cobertura de características](../../../docs/035-feature-coverage.md) para ver qué enseñan las lecciones, qué se usa solamente y qué aún falta. La presencia en el catálogo no es prueba de que un ejemplo sea simple o completamente probado.

- [Referencia de widgets y parámetros](https://gramlot.readthedocs.io/en/latest/docs/public/345-widget-reference.html): declaraciones, valores por defecto, binding y colecciones.
- [Componentes y colecciones](https://gramlot.readthedocs.io/en/latest/docs/public/340-components-and-collections-guide.html): definiciones JS, descriptores Python generados, recursos y anulaciones.
- [Menús, barras de herramientas, marcos y ventanas](https://gramlot.readthedocs.io/en/latest/docs/public/350-menus-toolbars-and-windows.html): comandos compartidos y composición de ventanas.
- [Temas y CSS](https://gramlot.readthedocs.io/en/latest/docs/public/096-themes-and-css.html): densidad, paleta, etiquetas y tokens compartidos.

Utiliza paquetes principales, ejemplos y host coincidentes al comparar una instalación local con este manual. Los registros de ingeniería históricos no son la ruta de aprendizaje.

## Configuración y uso

El [manual del servidor Python](https://gramlot-py-server.readthedocs.io/en/latest/)
y el [manual del servidor JavaScript](https://gramlot-js-server.readthedocs.io/en/latest/)
poseen instalación e inicio. Este paquete suministra las páginas, galería y catálogo, y depende del núcleo de Gramlot; no contiene servidor web.

Cada lección común tiene `.py`, `.js` y `.md` archivos y opcionales `.css`. Los módulos JavaScript exportan Page y Logic; las páginas Python reutilizan la Logic del navegador. Los endpoints, fragmentos remotos y métodos nombrados siguen los contratos compartidos de Gramlot.

## Limitaciones docentes actuales

Los ejemplos son herramientas de aprendizaje, no aplicaciones empresariales completas. No proporcionan política de inicio de sesión, persistencia de base de datos ni un marco de registro/formulario. Verifique los requisitos del endpoint de la lección y el entorno seleccionado. Los ejemplos de JavaScript en línea también requieren una CSP compatible; una implementación solo con Logic nombrada debe usar Logic nombrada en lugar de simplemente habilitar la ejecución en línea.
