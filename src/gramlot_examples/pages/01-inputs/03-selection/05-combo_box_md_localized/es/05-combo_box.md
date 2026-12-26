# Combinar texto libre y sugerencias

**Prueba esto:** Elige una ciudad sugerida e introduce una ciudad fuera de la lista. Se aceptan ambas: las sugerencias asisten al texto libre en lugar de restringirlo.

Elige una ciudad sugerida u otra diferente. Dos campos comparten el mismo texto; las sugerencias no restringen lo que puedes escribir.

**Usa:** la colección de entrada 0.3, labelbox, enlaces Source y Data. Sin puntos finales ni motor de validación.

<details>
<summary>Más detalle</summary>

Escribe `Pa` y elige **París** de las sugerencias. Luego escribe una ciudad ausente de la lista y presiona Intro o abandona el campo: el nuevo texto se acepta y aparece en ambos controles.

```python
fields.comboBox(value="^choice", values="Rome,Paris,Berlin", lbl="City")
```

`comboBox` almacena el texto, incluido el título de una sugerencia elegida. Compara **Selección con filtrado**, que acepta solo opciones listadas y almacena sus códigos. Si `values` contiene `code:Caption` pares, comboBox sigue almacenando el título, no el código.

La flecha abre todas las sugerencias. Arriba/Abajo mueve el resalte; Intro o un clic lo elige. Escape cancela un borrador no confirmado. Texto vacío escribe una cadena vacía; un null inicial intacto se mantiene null. `live=True` permite actualizaciones de texto mientras escribes, a través del mismo enlace e IME que textbox.

`values`, `lbl_position` y readonly pueden seguir punteros Data. Cambiar la etiqueta preserva la entrada y el cursor. Las tarjetas y campos permanecen compactos, usando `lbl_` y `box_` contrato de estilos compartido.

**Datos de ejemplo:** `05-combo_box_data.tytx` suministra el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la UI; los enlaces manejan ediciones posteriores.

</details>
