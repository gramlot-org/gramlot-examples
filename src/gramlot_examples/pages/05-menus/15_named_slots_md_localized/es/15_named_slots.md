# Espacios nombrados para una lista de empaque

Elegir **Nueva fila** y **Caja de bolígrafos**. Aparece una nueva fila con cantidad 12. Selecciónala para probar **Duplicar** o **Eliminar**. Usar **Filtrar filas** para encontrar Pads, luego borrar el filtro.

Haz doble clic en el **nombre del producto** para abrir su Formulario. Usa las flechas para visitar otra fila. Borra Producto y deja el campo. Haz clic en la luz de estado roja para ver qué campo necesita atención. Ingresa un producto y guarda. La Cuadrícula muestra el cambio hasta que recargues la lección.

## ¿Dónde va cada comando?

| Propietario | Nombres en la barra de herramientas | Resultado |
| --- | --- | --- |
| Página | `heading,*,languageSelector` | `heading_text` proporciona el texto a la `slot_heading`. El selector estándar ofrece los idiomas configurados. |
| Cuadrícula | `addrow,duprow,delrow,\|,*,searchOn` | El menú preestablecido, los comandos de selección y el filtro actúan sobre la lista de empaque. La cantidad también admite edición en línea. |
| Formulario vinculado | `navigation,*,semaphore,\|,formcommands,locker` | Navega la colección, inspecciona validación, edita el registro actual o bloquéalo. |

El Constructor expande los nombres de espacios cuando construye la página. Una barra vertical separa grupos y un asterisco ocupa espacio libre. La Cuadrícula y el Formulario proporcionan los objetivos de comando.

`navigation` se expande a primero, anterior, siguiente y último. `formcommands` se expande a eliminar, agregar, revertir y guardar. El almacén de memoria utiliza `identifier="nodelabel"` para que dos filas puedan tener el mismo nombre de producto y aún abrir registros separados.
