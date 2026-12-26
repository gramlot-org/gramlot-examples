# Botones de radio individuales

**Prueba esto:** Selecciona Estándar, Exprés y Recoger en orden. Sus booleanos son exclusivos dentro de un grupo; la opción independiente pertenece a otro grupo.

Cada radio vincula su propio booleano. Un grupo compartido hace que las opciones sean exclusivas; un grupo separado permanece independiente.

**Utiliza:** la colección de entrada 0.3, labelbox compartida, Source, Data y bindings. Sin llamadas a endpoints, almacenes ni motor de validación.

<details>
<summary>Más detalle</summary>

`radioButton` utiliza un booleano por control; `group` nombra el grupo exclusivo dentro del formulario Source actual (o página). Seleccionar Exprés escribe `express=True` y limpia el elemento seleccionado igual. Usa las teclas de flecha entre opciones o haz clic en los títulos. Compara con w03: `radioButtonText` almacena en su lugar un código seleccionado. Estos son dos contratos de valor diferentes.

Todos los controles utilizan `lbl`, `lbl_position` (TL por defecto; un puntero hace que siga Data) y el `lbl_`/`box_` prefijos de estilo compartidos. Desactiva los controles para comparar su comportamiento común. Las variantes de disposición de etiqueta están en Configuración (⚙) en el pie de página de la galería.

**Datos de ejemplo:** `02-radio_button_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la IU; los bindings manejan ediciones posteriores.

</details>
