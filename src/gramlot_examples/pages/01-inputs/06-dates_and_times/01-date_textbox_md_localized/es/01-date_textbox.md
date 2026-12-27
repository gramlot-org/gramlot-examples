# Campos de fecha

**Prueba esto:** Escribe domani y sal del campo. Compara los formatos de fecha italiana largo y corto: representan la misma fecha civil.

Introduce una fecha de calendario o una palabra como oggi o domani. Dos campos comparten una fecha civil.

**Usos:** la colección de entrada 0.3, labelbox, Data tipado, configuración regional de página y formato Gramlot. Sin llamadas a puntos finales ni motor de validación.

<details>
<summary>Más detalles</summary>

La configuración regional de página es `it-IT`. Enfoca un campo para editar su fecha corta; déjalo para ver su `format`. Prueba `18/10/2026`, `oggi` y `domani`. Palabras como `ieri`, `oggi` y `domani` son relativas a hoy en el navegador, independientemente de la fecha ya en el campo. Un `workdate="YYYY-MM-DD"` explícito puede usarse cuando una aplicación deliberadamente necesita un día de referencia diferente.

El valor de Data es un Python `date`, transportado como TYTX `D`; JavaScript lo representa como una Date en UTC medianoche. Sigue siendo una fecha civil, independiente de la zona horaria de la página. `31/02/2026` no es válido y no cambia Data. Las expresiones de período se rechazan: este campo edita una fecha completa. Limpiar escribe null; Escape cancela el borrador. El control es un editor de texto primero; el menú emergente del calendario del primer campo se describe a continuación.

Haz los campos de solo lectura; prueba variantes de diseño de etiqueta desde Configuración (⚙) en el pie de galería. Ambos controles mantienen el contrato labelbox compartido (`lbl_` y `box_`). Las tarjetas permanecen dentro de 24rem.

**Datos de ejemplo:** `01-date_textbox_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de UI; los bindings manejan ediciones posteriores.

</details>

El primer campo también abre un calendario (Alt+Down o su botón). El segundo usa `calendar=False` para mantener solo la edición de texto. Ver **Calendario de fecha** para la vista independiente y binding compartido.
