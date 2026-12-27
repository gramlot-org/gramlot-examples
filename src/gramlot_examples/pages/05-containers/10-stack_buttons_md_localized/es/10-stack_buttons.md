# Una pila, tres controles

Escribe una nota. Elige **Revisar** en la barra dentro de **Notas**. Esa barra desaparece con su página. Las barras superior e inferior aún muestran **Revisar** como seleccionado. Elige **Inicio** para volver a la misma nota.

Abre **Borrador** desde la barra inferior. Haz clic en su cruz, cancela una vez y luego confirma. Las tres barras pierden el botón Borrador. Inicio y el nombre de la página actual permanecen en su lugar porque son espacios separados.

## ¿Qué widget debo usar?

| Lo que deseas | Qué usar |
| --- | --- |
| Una fila de pestañas adjuntas a los paneles | `tabContainer` |
| Un control deslizante o Data elige la página visible | `stackContainer`, como en la lección del control deslizante |
| Botones de página entre acciones de la barra de herramientas fija | `stackButtons` en la barra de herramientas del marco |
| Navegación dentro de una página | `parentStackButtons` encuentra la pila envolvente más cercana |
| Un segundo control fuera del marco | Pasa el nodo Source de Stack al independiente `stackButtons` |

## Seguir la selección

El menú superior lee `home,|,stackButtons,*,current`. El marco proporciona la pila central. La página proporciona el botón Inicio y la etiqueta de la página actual. El separador y el espacio flexible pertenecen al menú.

Solo la pila vincula `selectedPage` a `^.page`. Los botones siguen los paneles titulados en orden. **Inicio** escribe el nombre de la página `notes` en la misma ruta de Data. Cerrar Borrador elimina su panel. Recarga para restaurar el ejemplo inicial.
