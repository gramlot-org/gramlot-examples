# Organizar campos con formlet

**Prueba esto:** Cambiar entre una y dos columnas. Los mismos campos se mueven sin perder sus valores; la nota mantiene su propia anulación de posición de etiqueta.

Organizar campos en columnas y compartir configuración de etiquetas. Cambiar el diseño preserva cada campo y su borrador.

**Utiliza:** las colecciones 0.3 inputs y layout, labelbox y bindings Source/Data. Sin base de datos, servicio de guardado de formularios o puntos finales.

<details>
<summary>Más detalle</summary>

`formlet` dimensiona automáticamente las etiquetas izquierdas al ancho de la etiqueta más amplia en cada columna renderizada, sin anchos de etiqueta fijos. Suministra una cuadrícula y valores `lbl_*` / `box_*` predeterminados compartidos. La declaración propia de un campo prevalece. Los valores predeterminados que contienen punteros se resuelven en el alcance Data del formlet. Las actualizaciones de diseño preservan los mismos controles, el enfoque y el texto no confirmado. `columns` acepta un número entero o una lista de pistas CSS; `col_min_width` selecciona una cuadrícula receptiva, como se demuestra en GroupBox. Use la configuración de la galería para obtener una vista previa de otras posiciones de etiqueta.

**Datos de muestra:** `02-formlet_data.tytx` suministra el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los bindings manejan las ediciones posteriores.

</details>
