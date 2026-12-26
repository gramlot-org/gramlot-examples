# groupBox: agrupa campos y copia Data

**Prueba esto:** Edita el cliente, luego utiliza el comando de copia del grupo. Solo se copia esa ruta de datos; la nota en el otro grupo se excluye. TYTX preserva tipos.

Agrupa datos de cliente bajo un encabezado. Copia TYTX con sus tipos o elige JSON simple desde el menú de copia.

**Utiliza:** las colecciones de entrada 0.3 y diseño, labelbox y bindings Source/Data. Sin base de datos, servicio de guardado de formularios ni puntos de acceso.

<details>
<summary>Más detalle</summary>

`groupBox` proporciona un encabezado alrededor de hijos Source ranurarizados. `lbl_variant="underline"` proporciona un encabezado más ligero. `copy=True` lee el Bag actual en el `datapath`explícito del grupo, incluyendo datos anidados. El texto del portapapeles predeterminado es TYTX, preservando tipos soportados y atributos de nodo. La opción JSON del menú utiliza valores de Bag como un objeto ordinario; omite atributos de nodo y puede perder distinciones de tipo. No copia texto renderizado, borradores rechazados o Data no relacionada. El navegador debe permitir escritura en portapapeles; una operación denegada se informa junto a la acción de copia sin cambiar Data.

**Datos de muestra:** `06-group_box_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la UI; los bindings manejan ediciones posteriores.

</details>

## Encabezado seleccionable

Abre el pequeño chevron junto a **Nota interna** y elige **Nota pública**. `lbl_values` proporciona `code:Caption` opciones; `lbl_value="^other.kind"` lee y escribe el código en Data. El encabezado muestra su título. La nota y su widget permanecen sin cambios: seleccionar un encabezado no reemplaza el contenido. El mismo menú Labelbox funciona en componentes HTML e input ordinarios. Un `lbl` permanece como una etiqueta fija.
