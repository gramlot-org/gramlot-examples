# Edición de clientes entre ventanas

Las páginas iframe directas y anidadas y las ventanas conectadas utilizan sus propias PageStores, con un único WebSocket físico en la galería principal. Cada página puede leer y guardar.

Elige el mismo cliente en **Cliente a cargar** en el marco directo y en una ventana conectada. Cambia su nombre y guarda en la ventana, luego recarga en el marco para ver el valor confirmado. Repite desde el marco anidado. Una página no sobrescribe el borrador de otra página cuando guarda: los cambios de la base de datos se hacen visibles allí al recargar. La última guardación exitosa prevalece; este ejemplo no proporciona sincronización automática ni resolución de conflictos entre borradores. Cerrar un padre cierra las ventanas descendientes conectadas.
