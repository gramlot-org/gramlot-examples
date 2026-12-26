# FrameGrid

El marco une una cuadrícula de solo lectura a barras de comandos ordinarias. Cambia el tema, los colores o el modo claro/oscuro en la **galería Configuración**: la página sigue la galería sin su propio selector de tema.

## Pruébalo

- Haz clic en un encabezado de columna para ordenar; Mayús+clic añade criterios con prioridades visibles.
- Arrastra una fila para establecer el orden manual. Esto cambia los índices de esta vista y borra la ordenación,
  mientras que el orden del nodo Bag físico permanece sin cambios.

- Desplázate horizontalmente por Detalles del pedido, Entrega y Alternativas. El
  barra de desplazamiento pertenece a las filas, debajo de los encabezados.
- Usa **Actualizar primer precio**: el comando alcanza la cuadrícula central y actualiza
  su primera fila en el Bag de datos. **Eliminar última fila** también actualiza el recuento.
- Reduce la vista previa. La barra de herramientas compartida mueve su grupo de acciones al desbordamiento.
- Arrastra un encabezado de columna para moverlo. Mantiene su grupo original: la banda de color
  se divide en ejecuciones contiguas y se une nuevamente cuando sus columnas se hacen adyacentes.
- Arrastra el borde derecho de un encabezado para cambiar el tamaño; Escape cancela la vista previa. Las teclas de flecha en
  el controlador de cambio de tamaño ajustan el ancho; Alt+Flecha en el encabezado mueve la columna.
- Las notas usan la `white_space='pre-wrap'` propiedad. Grupo `background` y
  `color` usan variables de paleta, por lo que las bandas siguen el tema de la galería.
- Arrastra el borde inferior de un número de fila para ajustar la altura de esa fila individual.
  Haz doble clic o Inicio para restaurar la altura automática; FlechaArriba/Abajo la ajusta y
  Escape cancela un arrastre activo. Otras filas y cuadrículas mantienen sus propias alturas.
- Abre el código para comparar el `main`, la estructura de columnas y las barras.

## Lee el código

`frameGrid(...)` devuelve un marco ordinario. `frame.grid.struct()` declara las columnas; `frame.top` y `frame.bottom` contienen `menu(presentation='bar')`. Los grupos, espaciadores y enrutamiento de comandos son los mismos mecanismos que en las otras lecciones de barra de herramientas.

### Dónde va cada palabra clave

`frameGrid` recibe las palabras clave de dos elementos y las enruta por lista:

- Una palabra clave sin prefijo que la cuadrícula declara como parámetro va a la cuadrícula:
  `storepath`, `rowMode`, `rowHeaders`, `rowResize` y `selfDragRows` aquí.
- Todas las demás palabras clave van al marco: `datapath`, `height`, `id`, `border` y
  los otros atributos de estilo.
- `grid_<name>` fuerza cualquier atributo sobre la cuadrícula y `frame_<name>` sobre el marco;
  el prefijo se elimina. Esta página usa `grid_id` para la id de cuadrícula y
  `grid_selfsubscribe_updateFirst` para suscribir la cuadrícula a los dos comandos;
  `frame_overflow` establece el desbordamiento del marco.
- Dar el mismo nombre dos veces, por ejemplo `rowHeaders` y `grid_rowHeaders`, es un
  error.

La lista sigue los parámetros declarados de la cuadrícula, por lo que un nuevo parámetro de cuadrícula se enruta sin cambiar `frameGrid`. La misma llamada establece la cuadrícula, el marco y los comandos sin un `frame.grid.set_attr(...)`.

El `_data.tytx` contiene doce órdenes de ejemplo como atributos de fila.
`rowMode='attributes'` lo hace explícito. Los importes son campos de ejemplo; `rowHeaders=True` genera los números de fila con el estilo de encabezado compartido y los mantiene en secuencia después de la eliminación. El pequeño controlador de actualización recalcula sus importes de ejemplo manualmente; la lección de fórmulas muestra cómo una columna los calcula.

La estructura es Data ordinaria: `view_0.rows_0` contiene los nodos de celda ordenados y
`info.columnsets` contiene definiciones de grupo. Cada celda retiene su `columnset`
referencia; el cambio de tamaño escribe su `width`. La declaración Python anidada se consume por el establecedor de datos en esta representación heredada. No hay una matriz de orden separada, y los cambios son visibles en el Inspector de galería.

`rowResize=True` habilita estos gestos. Las alturas manuales pertenecen a esta instancia de cuadrícula y se reinician cuando se recarga el ejemplo; los datos compartidos no se modifican.

Los valores de fila no son directamente editables. La selección, las fórmulas y los totales tienen sus propias lecciones; las columnas congeladas y un configurador no forman parte de este ejemplo. Recargar el ejemplo restaura su Data de ejemplo; los botones no guardan en una base de datos.


## Buscar en la colección

`frameGrid(searchOn=True, ...)` añade el control de búsqueda compartido en la barra superior. Elige **Todas las columnas** o una columna de su menú. Las búsquedas de texto no distinguen mayúsculas de minúsculas expresiones regulares: intenta `lamp|desk` bajo Producto. Para Cant o Precio unitario usa una comparación: `> 2`, `<= 100`, `= 4`, `! 0` (también `# 0` y `!= 0`). La puntuación numérica sigue la configuración regional del navegador. Una expresión incompleta muestra un error y mantiene el último resultado aceptado.

La vista de colección de cada cuadrícula es propietaria de su filtro y ordenamiento. La ordenación aún se aplica a la colección completa; limpiar la búsqueda restaura todas las filas en su orden lógico actual. El arrastre de fila retiene las filas ocultas y borra los criterios de ordenación, como lo hace sin un filtro. Cambiar un valor coincidente en Data puede añadir o eliminar esa fila del resultado visible. El filtrado no elimina ni copia registros ni escribe metadatos de ordenamiento en el Bag de negocio.

Para un menú restringido usa `searchOn='Product:product,Quantity:quantity'`; el `searchOn='*LRN'` selecciona columnas numéricas. Las columnas de fecha usan comparaciones como `>= 28/10/2026` en una configuración regional italiana. Un campo de búsqueda completo se puede borrar con su botón de borrado o Escape.
