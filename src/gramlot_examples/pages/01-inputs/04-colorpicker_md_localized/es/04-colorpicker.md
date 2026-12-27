# Elige y vincula un color

**Prueba esto:** Elige un color y compara ambos selectores con la muestra. Los tres leen el mismo valor de color.

Elige un color en cualquiera de los selectores. Ambos controles y la muestra siguen el mismo valor de Data.

**Usa:** la colección de entrada 0.3, labelbox compartido, Source, Data y vinculaciones. Sin llamadas a puntos finales, almacenes ni motor de validación.

<details>
<summary>Más detalles</summary>

`colorpicker` usa el diálogo de color nativo del navegador y una `#rrggbb` cadena. El modo en vivo utiliza los eventos de entrada que proporciona el navegador; de lo contrario, el valor se confirma al cambiar. La muestra utiliza la vinculación de estilo Source ordinaria. La apariencia del diálogo puede variar entre navegadores.

Todos los controles usan `lbl`, `lbl_position` (TL por defecto; un puntero hace que siga Data) y el `lbl_`/`box_` prefijos de estilo compartido. Deshabilita los controles para comparar su comportamiento común. Las variantes de diseño de etiquetas están en Configuración (⚙) en el pie de página de la galería.

</details>
