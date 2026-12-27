# Archivos adjuntos

Elija uno o más archivos pequeños antes de guardar el registro. Permanecen en la cola del navegador. Haga clic en **Guardar registro**: los archivos en cola se cargan automáticamente. Seleccione un archivo adjunto cargado en la lista para ver una vista previa de texto o imagen rasterizada compatible, o elimínelo con **Eliminar archivo adjunto**. Los archivos seleccionados después de guardar se cargan automáticamente.

Esta es una demostración en memoria propiedad de la aplicación, no almacenamiento permanente: el registro y los archivos solo son accesibles en la sesión de página actual; recargar pierde el acceso y los datos permanecen en memoria hasta que finaliza el proceso o Worker. Cada archivo está limitado a 1 MiB. La aplicación vincula el registro a su sesión de página, utiliza el gestor de archivos adjuntos reutilizable y proporciona sus propias operaciones de carga, lista, vista previa y eliminación. Es público y no tiene inicio de sesión; las aplicaciones reales deben proporcionar su propia identidad autenticada, permisos de registro y almacenamiento persistente.

El cargador lee el identificador de registro guardado del contexto compartido Bag de la aplicación cuando comienza cada carga. Los metadatos específicos del archivo permanecen separados.

Las cargas necesitan un servidor que las acepte. El servidor Kajenn y el servidor Python Uvicorn de `gramlot-gallery` aceptan cargas. La exportación sin servidor también las acepta. Las galerías públicas alojadas, los otros servidores Python y el servidor Node.js/Bun no lo hacen: allí **Carga** marca cada archivo con «La carga no está disponible en este entorno». La línea en la parte superior de la página indica cuál es el caso; seleccionar archivos y editar la cola funcionan en ambos.
