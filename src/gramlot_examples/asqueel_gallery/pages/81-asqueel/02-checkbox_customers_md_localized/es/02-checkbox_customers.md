# Múltiples clientes

Elige un estado y luego abre **Clientes** y marca varias entradas. La ventana emergente permanece abierta y el párrafo muestra sus claves separadas por comas. Escape cierra la ventana emergente.

`dbSelect` elige un estado. `checkBoxText` solicita **todos** los clientes que coinciden
`condition`, pasando el estado actual a través de `condition_state`. Este es un ejemplo de Asqueel: las condiciones SQL son una capacidad de Asqueel. El servidor aplica las reglas de acceso a la base de datos.

La lista completa es apropiada para conjuntos acotados de opciones, no para examinar una tabla grande sin restricciones. No hay búsqueda remota ni paginación en este control.

Cambiar el estado recarga las opciones. Los códigos seleccionados existentes se conservan; los ausentes de las nuevas opciones aparecen como códigos en el resumen. Borra la selección explícitamente si la aplicación requiere borrarlo cuando cambia el estado.

`value` contiene claves, mientras que su `_dv_displayedValue` atributo contiene los títulos disponibles actualmente. Este es el mismo contrato de valor que el grupo de casillas de verificación local. Para un extremo de aplicación en lugar del servicio de base de datos configurado, utiliza
`method`: devuelve `{rows, identifier, caption}` para la lista completa permitida.
