# Campos de texto multilínea

**Prueba esto:** Edita cualquiera de las notas. Ambos campos multilínea comparten el mismo texto; Opciones te permite comparar la edición en directo con las actualizaciones después de abandonar el campo.

Dos campos multilínea comparten una nota. Cambia la edición en directo o desactiva los controles manteniendo el texto y la selección.

**Utiliza:** la colección de entrada 0.3, labelbox compartido, Source, Data y bindings. Sin llamadas a puntos finales, almacenamiento o motor de validación.

<details>
<summary>Más detalle</summary>

`textBoxArea` envuelve un textarea nativo; `rows` y `cols` establecen su tamaño visible. Con la edición en directo desactivada, abandona el campo para confirmar. Con ella activada, el segundo campo sigue cada edición. El `textarea` nativo permanece disponible en las lecciones HTML anteriores.

Todos los controles usan `lbl`, `lbl_position` (TL de forma predeterminada; un puntero lo hace seguir Data) y el `lbl_`/`box_` prefijos de estilo compartidos. Desactiva los controles para comparar su comportamiento común. Las variantes de disposición de etiquetas se encuentran en Configuración (⚙) en el pie de galería.

**Datos de ejemplo:** `02-text_box_area_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los bindings manejan ediciones posteriores.

</details>
