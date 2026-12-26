# Mostrar un booleano como interruptor

**Prueba esto:** Haz clic en el interruptor o enfócalo y presiona Espacio. La casilla de verificación ordinaria sigue el mismo booleano; compara el comportamiento de solo lectura y deshabilitado.

Un interruptor y una casilla de verificación comparten un booleano. Compara su apariencia, títulos y estado de solo lectura.

**Utiliza:** las colecciones de inputs y layout 0.3, labelbox y enlaces Source/Data. Sin base de datos, servicio de guardado de formularios o puntos finales.

<details>
<summary>Más detalle</summary>

`checkbox(mode="switch")` retiene el valor booleano existente, labelbox, validación y edición de casilla de verificación nativa. Su entrada interna expone `role="switch"`; Espacio lo alterna. `readonly` y `disabled` previenen cambios. El modo predeterminado permanece `checkbox`. El primer interruptor utiliza `switch_color="^switch_color"`, inicialmente púrpura. Cambia ese valor Data para cambiar el color de pista activa; establécelo en nulo para restaurar el tema. El estado apagado y los otros interruptores mantienen sus colores de tema. De lo contrario, los colores siguen el tema y el modo táctil amplía el área de título que se puede hacer clic.

</details>
