# Copiar nodos de árbol con arrastrar y soltar

**Prueba esto:** Arrastra un documento sobre Inbox o Projects, luego expande esa carpeta. Una copia aparece allí y el original permanece en su lugar; el archivo bloqueado rechaza la operación.

Arrastra Project brief o Meeting notes sobre Inbox o Projects, luego abre esa carpeta. El archivo bloqueado rechaza la misma carga. Soltar sobre un documento copiado también lo rechaza: solo las dos carpetas escribibles aceptan documentos.

## Datos primero

Python declara los Bags y ambos árboles. `onDrag` añade una `app/document` snapshot; el árbol también proporciona `text/plain`, `nodeattr` y `treenode`. `dropTypes` selecciona la carga de la aplicación, `dropTags` requiere la etiqueta del documento y `dropTargetCb` comprueba el nodo de destino real. La comprobación se ejecuta de nuevo al soltar.

`onDrop` copia en el Bag del nodo de destino con `setItem`. El árbol reacciona a ese cambio de Data. No hay manipulación de DOM ni movimiento/copia automática en el framework. Repetir una copia usa la misma clave de documento y actualiza su entrada existente.

## Finalización

`effectAllowed='copy'` y `dropEffect='copy'` coinciden en la operación del navegador. `onDragEnd` actualiza el estado del gesto; la notificación local de Source `endDrag` sigue incluso si ese callback falla. El efecto del navegador no certifica el éxito de la operación de la aplicación. Una operación aceptada también publica localmente en Source `onDrop` antes de que la acción se complete. Los errores de callback se reportan y la retroalimentación transitoria se limpia; los cambios de Data ya realizados no se revierten.

Este incremento maneja arrastrar de ratón nativo dentro de una página/renderer. Las ventanas del navegador separadas de la misma aplicación, callbacks tipados, vistas previas de Source personalizadas y archivos externos no se implementan aquí. Las interacciones de arrastrar táctil y de teclado no se incluyen. Las cargas deben usar valores TYTX compatibles; los valores JavaScript anidados no compatibles siguen siendo un caso límite de dependencia diferida.

**Datos de ejemplo:** `04-internal_drag_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los bindings manejan ediciones posteriores.
