# Opciones jerárquicas

Abrir **Documentos** y verificar la rama de documentos sin expandirla. En Python y JavaScript, `eagerCheck` carga los elementos secundarios de **catálogo** inmediatamente. Las rutas seleccionadas muestran `documents.catalog.guide` y `documents.catalog.reference` mientras la rama permanece cerrada. Expande la rama para inspeccionar las dos selecciones. **Limpiar** elimina la selección editable. Los elementos fijos y bloqueados mantienen sus estados originales.

La Data Bag inicial contiene los dos elementos deshabilitados y sus atributos marcados. Una rama remota proporciona los elementos secundarios del catálogo. El mismo widget checkBoxText renderiza el árbol, aplica los estados deshabilitados y escribe las rutas seleccionadas en Data. Escape cierra su ventana emergente.

Una jerarquía también puede usar códigos de nodo únicos como identificadores. Los atributos de código y título permiten que los nombres mostrados cambien mientras las selecciones mantienen su identidad almacenada.
