# Espacio de trabajo tipo bandeja

Organiza un pequeño espacio de trabajo sin reconstruir su contenido. Las cuatro tarjetas contienen widgets ordinarios: un diseño de borde con pestañas, dos controles deslizantes, una lista de verificación y un editor de notas. Cada auxiliar construye una tarjeta; un bucle compone el espacio de trabajo.

## Pruébalo

1. Edita la nota y el campo Propietario. Arrastra una tarjeta por su título oscuro, luego redimensiónala con el controlador inferior derecho. Tus ediciones y pestañas activas permanecen en su lugar.
2. Selecciona una tarjeta, luego Mayús+haz clic en otra. El borde muestra la selección. Arrastra un título seleccionado para mover ambos juntos, manteniendo su distancia. Alternativamente, arrastra desde el espacio vacío de la bandeja para encerrar varias tarjetas. Mayús añade a la selección; Escape cancela el rectángulo.
3. Acerca dos tarjetas: en la misma capa se detienen en contacto. Abre el icono de capas en la esquina superior derecha y elige una capa de número entero diferente (−10 a +10). Las tarjetas en diferentes capas pueden superponerse; los números mayores aparecen arriba. Se rechaza un cambio de capa que causaría una superposición.
4. Gira desde el controlador superior izquierdo; cambia el zoom usando el otro icono superior derecho. El contacto utiliza cada rectángulo exterior transformado, excluyendo sombras y esquinas redondeadas. Los campos permanecen interactivos.
5. Establecer **Cuadrícula px** y **Mayús °** en la barra de herramientas. Mantén presionado Mayús mientras mueves, redimensionas o giras para ajustar; suéltalo para movimiento libre. **Cuadrícula** solo muestra la cuadrícula. Un paso de cero desactiva el ajuste.
6. Elige **Guardar diseño**, reorganiza las tarjetas y elige **Restaurar**. La posición, tamaño, capa, rotación, zoom, selección y configuración de la barra de herramientas vuelven a la instantánea. El contenido de las tarjetas no se revierte.
7. **Bloquear diseño** oculta los controladores y desactiva la organización, mientras que los campos, pestañas y botones permanecen utilizables.

El espacio de trabajo intencionalmente se mantiene ancho en pantallas estrechas: desplázate para alcanzar todas las tarjetas, en lugar de comprimir sus controles en columnas ilegibles.

## Qué pertenece dónde

El exterior `framePane` proporciona una región superior para una regular `menu(presentation="bar")` y un centro para la `trayPane`. La bandeja posee la organización; la barra de herramientas utiliza vinculaciones a su configuración. Cada hijo directo tiene un `node_label` y un `lbl`. La pertenencia proporciona cromo de tarjeta y controladores de organización.

`storepath="layout"` señala la Bolsa de datos. Cada hijo utiliza su `node_label` como clave de fila:

| Ruta | Significado |
| --- | --- |
| `layout.workspace.left`, `.top` | Posición en coordenadas de bandeja |
| `layout.workspace.width`, `.height` | Tamaño de tarjeta sin escala |
| `layout.workspace.layer` | Capa de apilamiento y colisión |
| `layout.workspace.rotation` | Ángulo en grados |
| `layout.workspace.scale` | Factor de zoom; 1 significa 100% |
| `layout.workspace.selected` | Estado de selección |

El elemento hermano `07-tray_data.tytx` proporciona la disposición inicial como un Bag. Los contenidos de la tarjeta tienen sus propias rutas de datos (`project`, `mixer`, `checklist`, `memo`). Cambiar la geometría actualiza la presentación DOM de los mismos widgets; no reemplaza su Source ni los recrea.

## Guardar es una operación Data

El ejemplo copia `layout` y `ui` con `deepcopy()` en rutas de snapshot separadas. Restore los copia de vuelta. Esto demuestra un viaje de diseño redondo **dentro de la página actual**: recargar la página descarta el snapshot. Una aplicación puede serializar ese Bag como TYTX y almacenarlo a través de su propia API de servidor. El ejemplo no guarda silenciosamente en almacenamiento del navegador o disco.

Usa la pestaña Code para comparar las versiones de Python y JavaScript. Los helpers son funciones ordinarias: reutiliza uno bajo una ruta de datos diferente para darle datos independientes.
