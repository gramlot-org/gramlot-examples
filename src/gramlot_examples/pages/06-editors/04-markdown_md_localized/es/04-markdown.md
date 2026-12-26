# Editor de Markdown

**Prueba esto:** Edita un encabezado y compara Código, Vista previa y Texto enriquecido. Las vistas comparten el mismo Markdown; usa Código para bloques complejos.

`codeMirror`, `markdownPreview` y `markdownEditor` vincula a una cadena Markdown. ProseMirror edita bloques admitidos y proporciona Negrita, Cursiva, Código, Deshacer y Rehacer. Las tablas, HTML incrustado, tachado y bloques de lista de tareas conservan su fuente como bloques opacos; usa Código para editarlos. Los documentos con frontmatter o definiciones de referencia se conservan como un bloque. La sintaxis admitida se normaliza después de editar en texto enriquecido. Deshacer hasta el estado inicial restaura la fuente original exactamente.

La vista previa renderiza Markdown usando markdown-it con HTML deshabilitado dentro de un iframe aislado. No ejecuta scripts de página. En el IDE, Guardar/Revertir y guardar por teclado operan en el mismo documento, e historial sigue la vista activa.

Habilitar **Permitir HTML incrustado** para renderizar HTML incrustado en la vista previa de Markdown. Está deshabilitado por defecto. La salida habilitada se desinfecta para eliminar scripts y controladores de eventos, y aún usa un iframe aislado. El texto enriquecido preserva el HTML original como bloques de fuente; edita su marcado en Código. Alternar esta opción no cambia el documento ni restablece el historial de deshacer.

**Datos de ejemplo:** `04-markdown_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.
