# Eco y respuestas interactivas

Escribe un mensaje y presiona **Enviar**. Tu mensaje y una respuesta vacía aparecen a la vez. El servidor luego escribe el eco palabra por palabra, como un modelo escribe una respuesta larga. La fila de retroalimentación encima de la entrada indica qué hace el servidor. Estas pausas solo facilitan observar la demostración; el eco base es inmediato.

Elige **Ejemplo de Source** dos veces. Cada respuesta es un panel de orden con tres pestañas.

- **Cliente**: nombre (requerido), correo electrónico (validado), fecha de entrega, método de envío y notas.
- **Artículos**: una cuadrícula editable. `total` es la fórmula de columna `quantity * price`. El pie de página muestra el total. **Agregar fila** y **Eliminar** (selecciona una fila primero) cambian las filas.
- **Resumen**: nombre del cliente, número de filas, total, porcentaje de IVA y monto bruto. **Confirmar** marca el panel como confirmado y desactiva sus campos. No envía nada al servidor.

Edita un panel y mira el otro: mantiene sus propios valores. Cada panel tiene su propia ruta Data relativa (`.order` bajo la ruta del mensaje). Enviar otro mensaje preserva ambos paneles, sus valores y su DOM. **Nueva conversación** borra las respuestas y mantiene un borrador sin enviar. Cerrar la página termina esta conversación en memoria.

El **+** botón acepta imágenes, PDF y texto/código UTF-8. Este ejemplo muestra nombres de adjuntos y vistas previas de imágenes; no interpreta archivos. Elige hasta cinco archivos. La carga comienza en la selección y se reanuda en el último bloque confirmado de 256 KiB mientras la página esté abierta.

El compositor envía una solicitud a través de un enlace de datos. El `process_message`
asincrónico del PageStore escribe las partes de la respuesta en `reply_node` a través de `run_sync`. También puede devolver texto sin formato o un panel de Source Gramlot completo como contenido final. La retroalimentación y las respuestas regresan a través del mismo enlace. El panel Source utiliza campos ordinarios, fórmulas y una cuadrícula, para que puedas editarlo en el lugar.

Abre **Código** para comparar cómo cada servidor construye la conversación. Esta lección se ejecuta localmente sin servicio de IA ni credenciales de proveedor.
