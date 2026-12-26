# Personalizar etiquetas de árbol y estilos de fila

**Prueba esto:** Selecciona Notes y cambia su nombre. El título cambia mientras su clave de nodo y ruta seleccionada permanecen estables.

Aplica estilos a títulos y filas desde metadatos de Bag, con estados separados abierto, cerrado y seleccionado.

## Pruébalo

`labelAttribute="caption"` utiliza un atributo de nodo; un atributo ausente recurre a la etiqueta del nodo. Los títulos vacíos permanecen vacíos. Las clases de título predeterminadas utilizan `labelClassOpened` o `labelClassClosed` cuando no estén vacíos, en caso contrario `labelClass`. `selectedLabelClass` se añade en la selección. `node_class` aplica estilos al contenedor del nodo. Las clases se exponen como partes CSS, por ejemplo `.styled-tree::part(caption-open)`. Abre Documents, selecciona Meeting notes y cambia su nombre. La ruta seleccionada permanece `documents.notes`.

**Datos de ejemplo:** `02-labels_and_classes_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces de datos controlan ediciones posteriores.
