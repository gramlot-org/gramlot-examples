# Campos de hora

**Prueba esto:** Cambia las horas y minutos, luego sal del campo. Compara la segunda vista; el valor almacenado es una hora civil, no una marca de tiempo.

Edita una hora civil con horas, minutos y segundos opcionales. Los dos campos mantienen el mismo valor escrito.

**Usa:** la colección de entrada 0.3, labelbox, Data tipado, configuración regional de página y formato de Gramlot. Sin llamadas de punto final ni motor de validación.

<details>
<summary>Más detalle</summary>

Tipo `14:35`, `14:35:20` o `14:35:20.125`. La edición utiliza el reloj de 24 horas; la visualización utiliza la configuración regional de la página y `format` (`short` o `medium`). Una pantalla corta puede ocultar segundos, pero no los elimina de Data. Enfoca el campo para ver la hora completa nuevamente.

Python comienza con `datetime.time`; TYTX `H` lleva una hora civil, representada en JavaScript en 1970-01-01 UTC. No se aplica ningún cambio de zona horaria. La medianoche es un valor válido; un campo vacío escribe null. `25:00` se mantiene como un borrador no válido sin sobrescribir Data. Entrar o salir del campo confirma; Escape cancela. Se admite precisión de milisegundos; este editor no proporciona un selector de hora emergente.

Haz que los campos sean de solo lectura; prueba variantes de diseño de etiqueta desde Configuración (⚙) en el pie de página de la galería. Ambos controles mantienen el contrato labelbox compartido (`lbl_` y `box_`). Las tarjetas se mantienen dentro de 24rem.

**Datos de ejemplo:** `02-time_textbox_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>
