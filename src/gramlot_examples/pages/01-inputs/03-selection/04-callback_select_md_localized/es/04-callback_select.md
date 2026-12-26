# Cargar opciones con una devolución de llamada del navegador

**Prueba esto:** Busca Sample 02 y elige un resultado. La devolución de llamada del navegador lee una Bag local; el código seleccionado aparece en ambos campos sin una llamada al servidor.

Busca 100 muestras aleatorias generadas una vez en esta página. La devolución de llamada lee una Bag de Data, sin una solicitud al servidor.

**Utiliza:** la colección de entrada 0.3, labelbox compartido, bindings de Source y Data y Logic de navegador nombrado. Sin endpoints ni motor de validación.

<details>
<summary>Más detalles</summary>

Busca `Sample 02` para ver las muestras 020–029, luego elige una. El segundo campo recupera su etiqueta del código seleccionado. Buscar de nuevo no regenera los valores aleatorios: inspecciona `samples` en el inspector de Data para ver los mismos 100 registros.

Python declara el control y nombra su método Logic de navegador:

```python
fields.callbackSelect(value="^choice", callback="searchChoices", lbl="Sample")
```

El método Logic recibe `(node, kw)`. `_querystring` pide coincidencias; `_id` pide el registro de un código ya en Data. Devuelve `{rows, identifier: 'id', caption: 'name'}`. Las filas son objetos con códigos y etiquetas de cadena. El ejemplo los lee de una Bag de Data inicializada por un controlador de inicio ordinario. No se necesita endpoint, código DOM manual ni segundo estado de aplicación.

Una devolución de llamada también puede devolver una Promise. El control muestra estado pendiente y descarta respuestas de búsquedas superadas o controles eliminados. Los errores de devolución de llamada aparecen debajo de la entrada. Las mismas reglas de código/etiqueta, teclado e invalid-draft se aplican como en la selección de Filtrado.

Habilita el modo de solo lectura sin reemplazar la entrada; las variantes de diseño de etiqueta están en Configuración (⚙) en el pie de página de la galería. Ambos campos utilizan el mismo `lbl_` y `box_` contrato que los controles anteriores, con tarjetas compactas y anchos de campo acotados.

</details>
