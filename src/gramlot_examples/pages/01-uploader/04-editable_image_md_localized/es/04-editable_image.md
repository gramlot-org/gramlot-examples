# Imágenes editables

Elige una imagen PNG, JPEG o WebP, ajusta su encuadre y confirma. El primer control almacena una URL de datos PNG en la Bag de datos de la página. El segundo envía el PNG a través de la operación de carga de la aplicación. Esta demostración devuelve una URL de datos temporal y no persiste la imagen; una aplicación puede en su lugar almacenar los bytes como archivo de servidor o en su base de datos y devolver una URL visible.

La página adjunta explícitamente el proveedor de cámara del navegador. Si el acceso a la cámara está disponible, **Tomar foto** abre una vista previa en vivo; la cámara se detiene después de capturar o cancelar y la imagen se abre en el mismo editor. Se requieren permisos del navegador y un contexto seguro.

Donde la captura de pantalla está disponible, **Capturar pantalla** abre el selector del navegador. Selecciona una pantalla, ventana o pestaña; el uso compartido se detiene después de un fotograma y el mismo editor te permite enmarcar el resultado. Pueden ser necesarios permisos del navegador y del sistema operativo.

Las cargas requieren un servidor que las acepte. El servidor Kajenn y el servidor Python Uvicorn de `gramlot-gallery` aceptan cargas. La exportación sin servidor también las acepta. Las galerías públicas alojadas, los otros servidores Python y el servidor Node.js/Bun no: allí **Cargar** marca cada archivo «La carga no está disponible en este entorno». La línea bajo **Carga de aplicación** dice qué caso se aplica; el **Solo navegador** control funciona en ambos.
