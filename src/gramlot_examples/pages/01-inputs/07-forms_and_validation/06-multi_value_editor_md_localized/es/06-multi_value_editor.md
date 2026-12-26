# Editar un contador con multiValueEditor

Cambiar **Título** a *Millas recorridas*, establecer **Contador** a *5* y renombrar el botón *Añadir una milla*.
Presionarlo una vez. La vista previa y el editor muestran *6*. Activar **Deshabilitado** para evitar otro incremento.

## Añadir una propiedad

1. En **Atributos del botón**, eliminar **Deshabilitado** con **×**. Puedes presionar el botón de nuevo.
2. Abrir **Nombre de propiedad**, elegir `disabled` de las sugerencias y presionar **+**. La casilla de verificación reaparece porque la descripción del campo aún declara un Booleano.
3. En **Valores del contador**, escribir `goal` como nuevo nombre de propiedad, elegir **Número** y presionar **+**. Intro *20* en la nueva fila. Abre el Inspector para encontrar `counter.score.goal` en Data. La vista previa solo muestra los campos que lee, por lo que añadir un objetivo deja el contador sin cambios.

## Seguir una edición

Los dos editores utilizan diferentes partes del mismo Data Bag.

| Editor | Dónde viven los campos | Binding en la vista previa |
| --- | --- | --- |
| Atributos del botón | Atributos del `.props` nodo | `^.props?variant` |
| Valores del contador | Elementos secundarios del `.score` Bag | `^.score.count` |

Con `rowMode="attributes"`: el botón lee el título, la variante y el estado deshabilitado de un nodo. Con `rowMode="values"`: el contador lee un valor de texto, un número entero y un color de tres nodos secundarios. El botón escribe en el mismo `.score.count` que muestra el segundo editor.

Cada `fields` Bag describe cómo editar los datos. Sus etiquetas de nodo coinciden con los nombres de propiedades. El `label` atributo proporciona el título visible, `dtype` identifica el tipo de valor y
`widget` selecciona un control específico. La variante usa un `filteringSelect` con cuatro opciones. El acento usa un `colorpicker`. Cámbialo para recolorear la franja junto al contador.
