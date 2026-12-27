# Proveedor principal

Elige un proveedor usando la primera columna. **ID seleccionado** muestra el valor almacenado en `product.primary_supplier_id`, inicialmente `SUP02`. Hacer clic en ese botón de opción nuevamente lo mantiene seleccionado. Busca otro proveedor: el ID elegido permanece sin cambios incluso cuando su fila desaparece. Borra la búsqueda para ver su botón de opción seleccionado nuevamente.

## La declaración

- `check="single"` usa un botón de opción en lugar de una casilla de verificación de opción múltiple.
- `checked="^product.primary_supplier_id"` enlaza un ID escalar en el registro del producto.
- `checkedField="supplier_id"` lee la identidad de cada fila de proveedor.
- `primary` nombra la columna de presentación; no añade campos booleanos a los proveedores.

Una actualización externa de Data cambia el botón de opción seleccionado. Un valor vacío significa ninguna elección. Los ID de texto y numéricos conservan su tipo: `12` y `"12"` son diferentes. Los Data de muestra se comparten entre Python y JavaScript; no se necesita un endpoint.

La interacción también funciona en almacenes parciales/con ventanas: las selecciones no cargadas se retienen, y las filas recién cargadas comparan su ID con el mismo valor enlazado. Solo se necesita un ID, por lo que esta operación no requiere cargar todos los proveedores. El ejemplo usa un almacén pequeño completo para búsqueda local. Solo cambia Data; guardar el producto usa el mecanismo ordinario de formulario/guardado de la aplicación.
