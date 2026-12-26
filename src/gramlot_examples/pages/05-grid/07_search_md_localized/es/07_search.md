# Buscar · texto, números y fechas

Un FrameGrid, ocho productos de ejemplo y un control de búsqueda. El campo redondeado contiene el selector de columna, el icono de búsqueda y un botón de borrado interno. El botón de borrado aparece solo cuando hay texto. La etiqueta de columna tiene un fondo sutil separado; el enfoque utiliza un borde neutro sin halo exterior. Haz clic en el icono de información circundado para obtener instrucciones adaptadas a la columna seleccionada.

## Pruébalo

| Elegir | Escribe | Resultado |
| --- | --- | --- |
| Todas las columnas | `lamp` | Lámpara de latón y Lámpara de escritorio |
| Producto | `lamp\|desk` | Lámpara de latón, Escritorio de roble y Lámpara de escritorio |
| Categoría | `^Furniture$` | Los cuatro registros de muebles |
| Cantidad | `> 2` | Cuatro productos con más de dos unidades |
| Cantidad | `= 0` | Luz colgante |
| Precio unitario | `<= 100` | Lámpara de latón, Lámpara de escritorio y Luz de pared |
| Actualizado | `>= 2026-10-15` | Cinco productos actualizados en o después del 15 de octubre |

El texto es una expresión regular sin distinción de mayúsculas y minúsculas. Una palabra simple busca en cualquier lugar;
`^` y `$` ancla su inicio/fin, y `|` significa una u otra alternativa. **Todas las columnas**
buscan su texto mostrado. Una columna de número/fecha seleccionada compara su valor Bag sin procesar, utilizando `=`, `>`, `>=`, `<`, `<=` o `!` (no igual).

Utiliza la puntuación decimal y las fechas locales de tu configuración regional del navegador; también se aceptan fechas ISO. Esta página no fuerza ninguna configuración regional. La entrada permanece visualmente vacía hasta que escribas. Haz clic en **Instrucciones de búsqueda** (la i circundada) para la sintaxis de la columna seleccionada; haz clic fuera o presiona Escape para descartar las instrucciones.

Escribe `>` solo en Cantidad: aparece una explicación y el último resultado válido permanece visible. Completa la comparación para aplicarla. El **×** o **Escape**
interno borra la entrada y restaura todas las filas. Cambiar de columna borra la consulta anterior. Ordenar un encabezado, buscar y luego limpiar conserva la clasificación actual.

## Lee el código

```python
frame = pane.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True, height='330px')
s = frame.grid.struct()
s.column('description', name='Product')
s.column('quantity', name='Quantity', dtype='L')
s.column('price', name='Unit price', dtype='N')
s.column('updated', name='Updated', dtype='D')
```

`searchOn=True` habilita Todas las columnas más las columnas declaradas. Utiliza
`searchOn='Product:description,Stock:quantity'` para un menú restringido con tus propios títulos, o `searchOn='*LRN'` solo para columnas numéricas.

El filtro aceptado y el `filtered` derivado pertenecen a la vista de colección de esta cuadrícula. Los registros Bag originales se comparten y no cambian. La búsqueda es residente y no envía una consulta a un servidor. El `_data.tytx` adyacente almacena los datos de ejemplo; Python y JavaScript crean Source equivalente. La lección no añade filtrado local de aplicación, controladores de eventos o estilos de componentes duplicados.
