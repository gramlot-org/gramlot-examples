# Campos de contraseña

**Prueba esto:** Ingresa una contraseña inventada en un campo. El otro se actualiza mientras ambos enmascararon el texto; este es un ejemplo de vinculación, no un formulario de inicio de sesión.

Dos campos de contraseña comparten un valor de muestra. El navegador oculta los caracteres; cambiar cualquier campo actualiza el otro.

**Usos:** la colección de entrada 0.3, caja de etiquetas compartida, Source, Data y vinculaciones. Sin llamadas a puntos finales, almacenes o motor de validación.

<details>
<summary>Más detalle</summary>

`passwordbox` envuelve una entrada de contraseña nativa. El enmascaramiento cambia su visualización, no el valor en Data: esta lección utiliza una muestra, e Inspector puede leerla. Tiene el mismo comportamiento de cadena, edición en vivo y caja de etiquetas que `textbox`.

Todos los controles usan `lbl`, `lbl_position` (TL por defecto; un puntero hace que siga Data) y el `lbl_`/`box_` prefijos de estilo compartidos. Desactiva los controles para comparar su comportamiento común. Las variantes de disposición de etiquetas están en Configuración (⚙) en el pie de página de la galería.

**Datos de muestra:** `03-passwordbox_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; las vinculaciones manejan ediciones posteriores.

</details>
