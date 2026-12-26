# checkBoxText

Seleccione varios valores manteniendo sus **codes** en Data y mostrando sus
**descriptions**. Tres groupBoxes separan Inline, Popup e Hierarchy. Un único parent limita la página a `34rem`, con espaciado entre grupos; se reduce en pantallas estrechas. Los grupos organizan los controles sin introducir una nueva ruta Data, por lo que los dos controles de ciudad comparten el mismo valor.

El adyacente `02-checkbox_text_data.tytx` proporciona los códigos de ciudad iniciales y la Bag de opciones vacía; `main` solo declara controles y la carga remota.

## Inline

El primer control omite `popup`: su valor predeterminado es `False`. Solo las casillas de verificación son visibles, sin campo de texto ni chevron. El comboBox Columns compacto ofrece 1, 2 o 3; `columns="^columns"` observa la selección y `cols="==Number(columns)"` convierte su texto al entero requerido por el layout. El control Read only opcional vincula `readonly` en los tres ejemplos.

## Popup y descripciones editables

El segundo control utiliza `popup=True`. Su chevron integrado abre las mismas opciones. Ambos controles de ciudad vinculan `value="^cities"`, por lo que cambiar uno actualiza inmediatamente el outro. El `code` a continuación muestra el valor Data real.

`MI:Milano` empareja un code con una description. Data inicial `MI,TO,CO` por lo tanto lee
`Milano,Torino,Como`. Agregue `,pa`, elija Pavia o termine de escribirlo, y presione Enter: Data se convierte en `MI,TO,CO,PV`. Elimine una description para eliminar su code. Limpie el texto o desmarque cada ciudad para null. Las comprobaciones se confirman inmediatamente; el texto se confirma en Enter o cuando abandona el campo. Escape descarta una edición sin terminar.

Las descriptions desconocidas o ambiguas permanecen como borrador en Source, dejan Data sin cambios, e impiden la aceptación del formulario. La coincidencia ignora mayúsculas. Use casillas de verificación para capciones duplicadas o capciones que contengan comas. `_dv_displayedValue` en el nodo value contiene las descriptions resueltas; no es la selección almacenada.

## Hierarchy

`hierarchical=True` reutiliza el árbol de casillas de verificación de Gramlot en la Bag original. Este ejemplo es inline; agregue `popup=True` para poner el mismo árbol en el popup. Marque **manual** y expándalo: sus children siguen la comprobación, mientras que **fixed** permanece marcado y no puede editarse. `checkChildren=True` es el valor predeterminado.

`dataRemote` carga la Bag de opciones a través del endpoint pequeño. El endpoint construye la hierarchy y declara el nodo deshabilitado; no se necesita código de comprobación de aplicación. El value contiene rutas como `manual.guide`. Use `identifier="code"`
para codes explícitos en cada nodo, y `labelAttribute="caption"` para capciones. Los codes en ramas sin cargar se reconocen después de cargar. Escribir no carga la jearquía completa. Ver **Opciones jerárquicas** para un ejemplo con elementos secundarios perezosos.

## Listas planas remotas

Para opciones de base de datos plana, use `dbtable` o un extremo `method` en lugar de `values`. Se carga la lista completa elegible, incluida cualquier condición configurada. Consulte el ejemplo de casilla de verificación de base de datos; las Bags jerárquicas continúan usando `dataRemote`.
