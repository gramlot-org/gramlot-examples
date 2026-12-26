# Typst y PDF

**Prueba esto:** Edita el documento de ejemplo e inspecciona su vista previa, luego genera el PDF. La compilación se ejecuta localmente; este ejemplo usa fuentes incluidas y sin importaciones externas.

CodeMirror y `typstPreview` comparten la misma cadena Data. El opcional `typst`
collection incluye un navegador Worker, compilador/renderizador WASM y fuentes locales. Está fuera del conjunto estándar, por lo que esta página lo declara en `gramlots`
(`gramlot.collections.typst` en Python, `@gramlot/gramlot/collections/typst` en JavaScript); las páginas que no lo declaran nunca cargan el compilador. Source y preview se sientan uno al lado del otro en una pantalla ancha y se apilan en una estrecha. SVG y PDF provienen del borrador actual; un error de sintaxis desactiva la descarga y muestra el diagnóstico del compilador. La misma página se puede exportar para uso sin servidor.

El primer puerto admite documentos autónomos, no incluye de sistema de archivos ni paquetes remotos. La compilación del navegador usa Typst 0.14.2; la gramática del editor admite sintaxis 0.15, por lo que una construcción más nueva puede ser resaltada pero rechazada por el compilador. El IDE añade pestañas Code y Preview a `.typ` documentos; guardar sigue escribiendo solo el origen a través de la compuerta de edición remota existente.

**Datos de ejemplo:** `05-typst_data.tytx` suministra el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los bindings manejan ediciones posteriores.
