# HTML y componentes

**Prueba esto:** edita cualquiera de los tres nombres. Comparten `customer` en la Bolsa de Datos. Usa cualquiera **Borrar nombre** botón: ambas declaraciones actualizan ese mismo valor.

## Dos formas de declarar un control

| Etiqueta HTML | Componente Gramlot |
| --- | --- |
| `input(type="text", value="^customer")` | `textbox(value="^customer")` |
| `html_button("Clear", connect_onclick="this.SET('customer', '')")` | `button("Clear", action="this.SET('customer', '')")` |

Una etiqueta HTML expone un elemento del navegador. Un componente agrega una interfaz Gramlot para comportamientos como validación, estado del campo u opciones de comando. Usa el `html_`
prefijo cuando el nombre HTML seleccionaría de otra forma un componente, como con
`html_button` y `button`. `input` ya nombra la etiqueta HTML.

Ambos se crean en Source. Ambos pueden vincularse a Data. Ningún código de aplicación lee el DOM para copiar valores entre controles.

## Las etiquetas y estilos se comparten

Abre **Opciones** y cambia la posición de la etiqueta. La primera entrada HTML y el primer textbox usan el mismo `lbl` y `lbl_position` mecanismo: un labelbox envuelve el control. Las etiquetas no son exclusivas de los componentes.

Los atributos de estilo se pueden escribir por separado: `width="100%"`, `padding="8px"`,
`color="..."`. `lbl_` dirige la etiqueta, `box_` el contenedor, y `box_l_` / `box_c_`
los contenedores de etiqueta/control. Aquí `box_c_width="100%"` permite que el control use su espacio disponible.

Desactiva **Actualizar mientras escribes** , edita un nombre y luego sal del campo. Data cambia en `change` en lugar de cada pulsación de tecla. **Solo lectura** detiene la escritura; no detiene las actualizaciones de Data, por lo que cualquiera de los dos botones Borrar sigue actualizando los campos.

## Lee el código

`main` compone la comparación. `html_controls`, `components` y `options` construyen una parte cada uno. El segundo textbox mantiene la prueba de vinculación de dos componentes original; la entrada HTML agrega la comparación sin crear un segundo registro.

`01-textbox_data.tytx` proporciona el cliente de muestra. `default` inicializa solo las opciones de interfaz. Esta página presenta componentes; las lecciones de validación y botón demuestran su comportamiento más rico por separado.
