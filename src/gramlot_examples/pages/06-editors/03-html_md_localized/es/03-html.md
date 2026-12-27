# Editor HTML

**Prueba esto:** Edita el código, luego cambia a Vista previa y Texto enriquecido. Las tres vistas comparten un borrador; Vista previa muestra el HTML sin ejecutar sus scripts.

`codeMirror`, `htmlPreview` y `htmlEditor` vinculados a la misma cadena HTML en Data. La vista previa utiliza un iframe de espacio aislado sin ejecución de scripts. Jodit edita el body; el contenido head, los atributos del documento y los bloques body protegidos persisten en ediciones visuales. Los bloques protegidos deben cambiarse en Code. Las ediciones enriquecidas utilizan serialización DOM, por lo que el formato de la fuente HTML puede cambiar. Ninguna vista ejecuta Python o JavaScript.

**Datos de ejemplo:** `03-html_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la UI; las vinculaciones manejan ediciones posteriores.
