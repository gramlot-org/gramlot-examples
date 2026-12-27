# Botones de alternancia y estado de selección

**Prueba esto:** Alterna Habilitado y compara su casilla. Luego prueba Solo lectura y Deshabilitado: el estado del comando y si puedes editarlo son preocupaciones separadas.

Un botón de comando y una casilla comparten un booleano. El LED y aria-pressed siguen Data.

**Utiliza:** componentes de comando integrados, Source, Data y el motor de acción compartido; el ejemplo de alternancia también utiliza entradas y diseño. Sin puntos finales ni base de datos.

<details>
<summary>Más detalle</summary>

`toggleButton(value="^enabled")` escribe un booleano a través del adaptador Data compartido. El LED y aria-pressed exponen el estado actual; Espacio e Intro activan el botón interno nativo. El estado cambia antes de su acción opcional; una confirmación de acción no revierte el cambio de estado. Solo lectura y deshabilitado bloquean la alternancia del usuario, mientras que Data externo todavía puede cambiar el estado.

**Datos de ejemplo:** `02-toggle_button_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>
