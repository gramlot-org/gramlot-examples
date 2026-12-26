# Publicar desde una familia de páginas

La misma lección de cliente se ejecuta en un iframe directo, dentro de un iframe intermedio y en ventanas conectadas abiertas independientemente. La galería es la página principal: posee el único WebSocket físico. Las ventanas abiertas conservan su abridor a través de rel="opener"; pertenecen a la misma familia Gramlot.

1. Cargar cliente 1 en el iframe directo.
2. Cargar cliente 2 en el iframe anidado. El iframe directo sigue mostrando cliente 1.
3. Abrir una ventana de cliente conectada y cargar cliente 2 allí.
4. Usar Abrir una copia conectada dentro del iframe anidado, luego en la nueva ventana,
   para crear otra generación. Cargar cliente 1 e intentar 99.
5. Cerrar una ventana intermedia: sus propias ventanas secundarias se cierran; los marcos hermanos
   permanecen utilizables. Cerrar la galería principal cierra todos los descendientes conectados.

Cada página de cliente tiene un pageId distinto y su propio Bag de PageStore. Su botón usa gramlot.publish({topic: 'load_customer', server: true}, {pkey}') sin cambios. El protocolo familiar compartido enruta la publicación a través de los padres hacia la principal y luego el servidor. Omitir pageId apunta al almacén del remitente, no al de la principal. La aceptación y los cambios de enlace vuelven al hijo correcto.

El PageStore del cliente y su controlador suscrito están en la lección anterior, 02_customer_lookup.py. El contenedor intermedio es 04_nested_branch.py; no agrega código de transporte o mensajería de aplicación. Toda la interfaz es un Source Gramlot ordinario. No se utiliza worker, WebSocket construido manualmente o protocolo postMessage paralelo.

Para inspeccionar el transporte, abre el panel de red del navegador para la principal: hay un WebSocket a gramlot/store. Las páginas secundarias no abren sus propios sockets.
