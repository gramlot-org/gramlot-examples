# Cola de carga y metadatos

Elija dos archivos y seleccione cada nombre de archivo en la cola. Ingrese un título y una descripción para cada uno, luego seleccione el primer archivo nuevamente para ver sus propios valores. **Cargar** envía cada archivo con los campos que pertenecen a su fila. El formulario se vuelve de solo lectura después de que comienza una transferencia.

El ejemplo utiliza el cargador compartido, un `selectedPath` enlace de datos y controles Gramlot ordinarios con una ruta de datos reactiva. La aplicación declara los campos y los valida en su operación de carga. Cuenta bytes y devuelve los campos pero no **persiste** contenidos de archivo. Cada archivo se limita a 1 MiB.

Las cargas necesitan un servidor que las acepte. El servidor Kajenn y el servidor Python Uvicorn de `gramlot-gallery` aceptan cargas. La exportación sin servidor también las acepta. Las galerías públicas alojadas, los otros servidores Python y el servidor Node.js/Bun no lo hacen: allí **Cargar** marca cada archivo «La carga no está disponible en este entorno». La línea en la parte superior de la página indica qué caso se aplica; elegir archivos y editar la cola funcionan en ambos.
