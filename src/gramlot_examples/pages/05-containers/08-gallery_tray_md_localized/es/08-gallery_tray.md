# Bandeja de galería

Comience con un espacio de trabajo vacío. La barra de herramientas lee el catálogo de galería; seleccione un ejemplo y presione **Añadir** para abrirlo en una tarjeta a **zoom al 65%**. Añada el mismo ejemplo dos veces para comparar copias independientes.

## Pruébelo

1. Añada un ejemplo de campo de texto y un ejemplo de control deslizante. Nada se carga antes de presionar Añadir.
2. Edite un campo. Arrastre la tarjeta por su título, cambie el tamaño desde la esquina inferior derecha, luego regrese al campo: su valor se retiene.
3. Utilice el control de zoom de la tarjeta para ampliarla. El iframe se redimensiona con la tarjeta; el desplazamiento de página ordinario permanece disponible cuando su contenido necesita más espacio.
4. Añada más ejemplos. Las tarjetas comienzan en dos columnas y el espacio de trabajo crece verticalmente. Desplace el espacio de trabajo para alcanzar filas posteriores.
5. Cambie la capa de una tarjeta para superponer otra. En la misma capa, las tarjetas se detienen en el contacto. Cada tarjeta utiliza los controles estándar de selección, rotación y cambio de tamaño de la bandeja.

La bandeja y el carrusel se excluyen del selector para evitar incrustar recursivamente el selector en sí mismo. La lista incluye las lecciones de galería comunes, no herramientas específicas del host o complementos móviles nativos.

## Tres pequeñas responsabilidades

`main` compone un `framePane`: una barra de herramientas de menú regular encima de un `trayPane`. `example_picker` construye opciones agrupadas a partir del catálogo compartido, sin duplicar su lista.

El complemento `_data.tytx` inicializa un Bag de diseño vacío y un conteo de tarjetas cero. Ninguna lección se carga inicialmente.

El JavaScript compartido `addExample` el controlador escribe una fila de geometría en `galleryTray.layout`, identificado por el `node_label`. `scale=0.65` se almacena junto con la posición, tamaño, capa y rotación. Luego crea la tarjeta y su iframe a través del Generador del navegador. No se necesita construcción DOM ni registro de estado separado.

Cada tarjeta contiene un iframe. El controlador del navegador compartido establece `src_wrapper: 'data'` en el iframe para que el hijo cargue su Data inicial propia sin repetir las pestañas de galería. Esa página posee su propia Source, Data y Logic de Gramlot; el padre posee solo la disposición de tarjetas. Mover o cambiar el tamaño cambia la presentación de la tarjeta existente, manteniendo el mismo iframe y su página activa. Recargar la bandeja descarta estas páginas; este ejemplo no persiste su contenido.

Los títulos del catálogo y las URLs proporcionadas por el host son valores dinámicos, por lo que utilizan un pequeño `dataSetter`. Los datos de ejemplo ordinarios permanecen en el `_data.tytx`de cada lección elegida. El `gallery_urls`/`galleryUrls` El mapping también permite que el exportador de documentación proporcione sus URL de página independiente.

Use los tres controles a la izquierda del título de una tarjeta para rotación, zoom y capa. La cruz a la derecha elimina esa tarjeta y su entrada de diseño; otras tarjetas mantienen sus contenidos activos. El contador sigue el Bag de diseño. Las tarjetas recién añadidas tienen claves nuevas, por lo que añadir después de eliminar no reemplaza una tarjeta superviviente.

## Etiquetas de campo

`lbl` declara la etiqueta visible y la asocia con la entrada a través de la labelbox compartida. No se necesita una etiqueta HTML separada ni un nombre ARIA repetido.
