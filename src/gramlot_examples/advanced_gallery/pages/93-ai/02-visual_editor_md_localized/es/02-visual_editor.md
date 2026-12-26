# Editor visual con asistente

El editor visual de la familia Tools, con un chat a la derecha. Describe un cambio con palabras, por ejemplo «añadir un formlet con nombre y correo». El asistente primero evalúa toda la solicitud, lee las secciones pertinentes de los manuales de Gramlot, luego aplica una operación Source a la vez. El editor valida cada operación. El asistente ve el resultado real antes del siguiente paso. Una operación rechazada deja Source sin cambios.

Selecciona un nodo primero para convertirlo en destino predeterminado. Una edición manual durante una solicitud detiene las operaciones siguientes. Cada solicitud permite como máximo doce ediciones y ocho lecturas manuales. El chat acepta solo texto; nunca ejecuta scripts ni guarda archivos.

El panel de chat está junto al editor visual. Su PageStore envía el Source actual, la selección y los metadatos del widget a Anthropic. El editor recibe cada cambio solicitado a través de una ruta Data enlazada. La clave de API permanece en el servidor.

Cuando el servidor establece `GRAMLOT_AI_MODELS`, solo se ofrecen esos modelos y cualquier otro modelo se rechaza. En la galería pública, cada sesión de página tiene un límite de solicitudes. Sin una clave de API, la lección muestra «Los ejemplos de IA no están configurados en este servidor».
