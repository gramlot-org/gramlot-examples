# Campos numéricos

**Prueba esto:** Ingresa un decimal, luego prueba texto inválido y abandona el campo. Compara el borrador editable con el valor numérico aceptado y su copia formateada.

Prueba un decimal con coma, un número entero y un Decimal exacto. El texto inválido permanece en el campo sin cambiar Data.

**Utiliza:** la colección de entrada 0.3, labelbox, Data tipado, configuración regional de página y formato Gramlot. Sin llamadas a puntos finales ni motor de validación.

<details>
<summary>Más detalle</summary>

La configuración regional de la página es `it-IT`: ingresa `38,25`, sin separadores de miles. El monto acepta 0–100; el campo entero rechaza fracciones. `dtype="N"` mantiene un Decimal, incluidos dígitos más allá del rango de número seguro de JavaScript. `format="0.00"` controla la visualización, no la precisión almacenada. El campo Decimal exacto comienza en `9007199254740993.25`, y el valor almacenado preserva cada dígito: en Python el valor inicial es un `Decimal`; JavaScript crea el mismo valor con `createDecimal`, importado de `@gramlot/gramlot/page`.

Prueba `38x`: permanece visible con un error mientras el valor de Data anterior se mantiene intacto. Borra un campo para escribir null. Ingresa o abandona el campo para confirmar un borrador válido; Escape restaura el último valor aceptado. Con edición en vivo, cada entrada válida completa actualiza Data. La entrada parcial o inválida nunca escribe un valor de reemplazo.

Haz los campos de solo lectura; prueba variantes de diseño de etiqueta desde Configuración (⚙) en el pie de galería. Todos los campos numéricos mantienen el contrato labelbox compartido (`lbl_` y `box_`). Las tarjetas se mantienen dentro de 24rem.

**Datos de ejemplo:** `03-number_textbox_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de UI; los bindings manejan ediciones posteriores.

</details>
