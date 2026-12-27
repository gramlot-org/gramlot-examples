# Deslizador vertical

**Prueba esto:** Mueve el deslizador vertical de abajo hacia arriba. El deslizador horizontal y la lectura numérica siguen el mismo valor de 0 a 100.

Los deslizadores vertical y horizontal comparten el mismo nivel. El mínimo vertical está en la parte inferior y el máximo en la parte superior.

**Utiliza:** la colección de entrada 0.3, labelbox compartido, Source, Data y bindings. Sin llamadas a puntos finales, almacenes ni motor de validación.

<details>
<summary>Más detalle</summary>

`verticalSlider` comparte el contrato numérico y de edición de `horizontalSlider`. El modo de escritura CSS estándar da al rango nativo su orientación vertical; el valor aumenta hacia arriba. Prueba ArrowUp y ArrowDown, luego mueve la etiqueta. Home/End siguen el comportamiento de modo de escritura nativo del navegador: WebKit y Chromium pueden seleccionar puntos finales opuestos. El acompañante horizontal muestra que la orientación no cambia el valor de Data.

Todos los controles utilizan `lbl`, `lbl_position` (TL de forma predeterminada; un puntero hace que siga Data) y los `lbl_`/`box_` prefijos de estilo compartidos. Desactiva los controles para comparar su comportamiento común. Las variantes de diseño de etiqueta se encuentran en Configuración (⚙) en el pie de galería.

</details>
