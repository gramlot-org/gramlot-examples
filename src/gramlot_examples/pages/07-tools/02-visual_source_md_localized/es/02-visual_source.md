# Editor visual

## Pruébalo

Abrir **Ejemplos → Herramientas → Editor visual**. Esta es una herramienta de página completa.

1. Abrir **Catálogo**, seleccionar **Gramlot**, buscar `tabContainer`y arrastrarlo a `pageRoot` en Source.
   La barra de herramientas busca una raíz a la vez. Selecciona **HTML** o **SVG** para reutilizar la
   consulta allí. Para dibujar un círculo, arrastra `svg` a `pageRoot` y `circle` a ese nodo SVG.
2. Suelta `formlet` en el nuevo contenedor. Ingresa el título de pestaña requerido y elige **Insertar**.
3. Selecciona el formlet. En **Propiedades → Contenedor**, cambia su título o pageName.
   Las otras pestañas de propiedades cubren estilos, comportamiento y validación. Los cambios actualizan Source.
4. Añade un campo de texto. Haz clic en la vista previa para seleccionarlo e introduce texto normalmente;
   los botones de comando y los enlaces se seleccionan sin ejecutar su acción.
5. Desconecta una región de barra lateral usando su icono; cierra su flotante para acoplarlo nuevamente.
   Source, Data, bindings e instancias de entrada permanecen igual.
6. Descarga o Copia Source, elige Nuevo y luego Abre el guardado `.grmlt`.
   Los archivos no válidos dejan intacto el diseño actual.

El árbol Source inspecciona pageRoot; el árbol Data inspecciona el Data real de la página, excluyendo reservados `__editor` estado. Ambos tienen la búsqueda nativa del árbol. Un `data_root` / `dataRoot` no vacío limita el editor a un Data Bag particular.

## Lee el código

Python y JavaScript cada uno componen `VisualEditor` en un método principal y exponen
`SourceImport` a través del contrato de carga compartida. El entorno suministra las colecciones. El comportamiento reutilizable es `VisualEditorLogic`, no código de página duplicado. Los metadatos de widget y padre suministran los formularios de propiedades. Solo los parámetros de inserción requeridos solicitan antes de la creación; los parámetros opcionales permanecen editables después.

Descargar y Copiar Source contienen el mismo `.grmlt` documento: el bloque Source de pageRoot, luego el bloque Data de la página cuando el Data no está vacío. Excluyen estado de IU, colecciones, Logic nombrado y `__editor`. Nuevo limpia el documento editado y su Data mientras retiene los controles del editor. Abrir acepta un `.grmlt` archivo de hasta 5 MiB y reemplaza el Source y el Data de la página. Solo abre Source de confianza porque su comportamiento puede ejecutarse.

## Código y chat opcionales

Un host puede configurar un documento Python o JavaScript y adjuntar el panel Code. Los cambios permanecen como borrador hasta que se guarden explícitamente. Las verificaciones de revisión y sintaxis protegen contra sobrescribir un archivo modificado. Preview ejecuta Page.main guardado; no instala endpoints de destino ni Logic complementario. La galería ordinaria no tiene archivo configurado y no habilita Remote Edit.

El lanzador de chat Python opcional compone el mismo editor con ChatPane. La configuración del proveedor se suministra por separado; chat edita el borrador, nunca guarda implícitamente.

## Límites

Mover una rama Source reconstruye ese control movido; desacoplar un panel solo mueve su DOM. La raíz no puede moverse, los ciclos y destinos incompatibles se rechazan. Los nodos respaldados por Resolver no pueden moverse. Deshacer/rehacer y reordenamiento de hermanos no están implementados. Los editores de propiedades escalares/enum no cubren todos los tipos de objeto/callback. Los valores no compatibles se retienen, no se convierten silenciosamente. Los atributos HTML sin metadatos exponen estilos comunes y contenido textual; esto no es un IDE HTML completo.

El ajuste automático de región inferior de WebKit sigue siendo un defecto de diseño conocido. Las cargas de Worker de origen de archivo también retienen la limitación documentada de lectura de archivos de WebKit. La exportación de archivo de Chromium y WebKit sobre HTTP utilizan el cargador compartido sin respaldo alternativo.
